import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Eye,
  Globe,
  Layers,
  Map as MapIcon,
  Maximize2,
  Minus,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Route as RouteIcon,
  Search,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { CITY_META, PHASE_META, REGION_PRESETS } from '../data/geography';
import { STATIONS } from '../data/stations';
import type {
  FilterState,
  LabelAnchor,
  LineSegment,
  MapMode,
  Station,
  TransitLine,
} from '../types/transit';
import { type BasemapStyle, projectStationLatLng } from '../utils/geoCoords';
import {
  buildProjectedSegmentPaths,
  getSegmentEmphasis,
  isPhaseVisibleInMode,
} from '../utils/transitHelpers';
import { GoogleCommuteComparator } from './GoogleCommuteComparator';

export interface GeoCameraTarget {
  type: 'bounds' | 'point';
  bounds?: [[number, number], [number, number]];
  lat?: number;
  lng?: number;
  zoom?: number;
  nonce: number;
}

interface VectorMapCanvasProps {
  allLines: TransitLine[];
  filteredLineIds: Set<string>;
  hasActiveSearchOrFilter: boolean;
  mapMode: MapMode;
  onChangeMapMode: (mode: MapMode) => void;
  filters: FilterState;
  onChangeFilters: (next: Partial<FilterState>) => void;
  selectedLineId: string | null;
  selectedSegmentId: string | null;
  isolatedLineId: string | null;
  selectedStationId: string | null;
  hoveredLineId: string | null;
  onSelectLine: (lineId: string | null, segmentId?: string | null) => void;
  onExitIsolate: () => void;
  onSelectStation: (stationId: string | null) => void;
  onHoverLine: (lineId: string | null) => void;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  cameraTarget: GeoCameraTarget | null;
  activeRegionId: string;
  onSelectRegion: (regionId: string) => void;
  theme: 'light' | 'dark';
  isMobile: boolean;
  onSwitchToGoogle: () => void;
  commuteOpen: boolean;
  onToggleCommute: () => void;
}

interface OverlayBoundsInfo {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  width: number;
  height: number;
  center: L.LatLng;
  zoom: number;
  tick: number;
}

const OVERLAY_PADDING_DESKTOP = 0.4;
const OVERLAY_PADDING_MOBILE = 0.25;

/**
 * Custom native Leaflet Layer mounted directly inside `.leaflet-overlay-pane`.
 * Replicates Leaflet's own `L.Renderer` transform math (`_onAnimZoom` + `_onZoom`)
 * and commits `viewBox` + `setTransform(..., 1)` atomically inside React's `useLayoutEffect`
 * right after React updates SVG path coordinates — yielding literally 0-frame flash,
 * 0-pixel drift, and native GPU lockstep during drag, rapid wheel-zoom, and fly animations!
 */
class NativeSvgTransitLayer extends L.Layer {
  svg: SVGSVGElement;
  private drawnCenter: L.LatLng | null = null;
  private drawnZoom: number | null = null;
  private lastBoxSig = '';
  private padding: number;
  private onResetCb: (info: OverlayBoundsInfo) => void;
  private tickCounter = 0;

  constructor(onResetCb: (info: OverlayBoundsInfo) => void, padding: number) {
    super();
    this.onResetCb = onResetCb;
    this.padding = padding;
    this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.svg.setAttribute('class', 'leaflet-zoom-animated transit-native-svg');
    this.svg.style.pointerEvents = 'none';
    this.svg.style.overflow = 'hidden';
  }

  onAdd(map: L.Map): this {
    map.getPanes().overlayPane.appendChild(this.svg);
    map.on('zoomanim', this.onAnimZoom, this);
    map.on('zoom', this.onZoom, this);
    map.on('zoomend viewreset moveend resize', this.handleMapReset, this);
    this.resetViewport(true);
    return this;
  }

  onRemove(map: L.Map): this {
    map.off('zoomanim', this.onAnimZoom, this);
    map.off('zoom', this.onZoom, this);
    map.off('zoomend viewreset moveend resize', this.handleMapReset, this);
    this.svg.remove();
    return this;
  }

  private handleMapReset = () => {
    this.resetViewport(false);
  };

  private updateTransform(center: L.LatLng, zoom: number) {
    const map = this._map as L.Map & {
      _getNewPixelOrigin: (center: L.LatLng, zoom: number) => L.Point;
    };
    if (!map || !this.drawnCenter || this.drawnZoom === null) return;

    const scale = map.getZoomScale(zoom, this.drawnZoom);
    const viewHalf = map.getSize().multiplyBy(0.5 + this.padding);
    const currentCenterPoint = map.project(this.drawnCenter, zoom);
    const topLeftOffset = viewHalf
      .multiplyBy(-scale)
      .add(currentCenterPoint)
      .subtract(map._getNewPixelOrigin(center, zoom));

    L.DomUtil.setTransform(this.svg as unknown as HTMLElement, topLeftOffset, scale);
  }

  private onAnimZoom(e: L.ZoomAnimEvent) {
    this.updateTransform(e.center, e.zoom);
  }

  private onZoom() {
    if (!this._map) return;
    this.updateTransform(this._map.getCenter(), this._map.getZoom());
  }

  /**
   * Called synchronously from React's `useLayoutEffect` right after new path geometry
   * is committed to the DOM, atomically swapping viewBox + resetting scale to 1.
   */
  public commitGeometryBox(info: OverlayBoundsInfo) {
    this.drawnCenter = info.center;
    this.drawnZoom = info.zoom;
    this.svg.setAttribute('width', String(info.width));
    this.svg.setAttribute('height', String(info.height));
    this.svg.setAttribute('viewBox', `${info.minX} ${info.minY} ${info.width} ${info.height}`);
    L.DomUtil.setTransform(this.svg as unknown as HTMLElement, L.point(info.minX, info.minY), 1);
  }

  public setPadding(padding: number) {
    if (this.padding === padding) return;
    this.padding = padding;
    this.resetViewport(true);
  }

  public resetViewport = (force = false) => {
    const map = this._map;
    if (!map) return;

    const size = map.getSize();
    if (size.x === 0 || size.y === 0) return;

    const pad = size.multiplyBy(this.padding);
    const topLeft = map.containerPointToLayerPoint(pad.multiplyBy(-1)).round();
    const bottomRight = map.containerPointToLayerPoint(size.add(pad)).round();
    const width = Math.max(1, bottomRight.x - topLeft.x);
    const height = Math.max(1, bottomRight.y - topLeft.y);
    const zoom = map.getZoom();
    const center = map.getCenter();

    const sig = `${topLeft.x}|${topLeft.y}|${width}|${height}|${zoom.toFixed(3)}|${center.lat.toFixed(5)}|${center.lng.toFixed(5)}`;
    if (!force && sig === this.lastBoxSig) return;
    this.lastBoxSig = sig;

    this.tickCounter += 1;
    this.onResetCb({
      minX: topLeft.x,
      minY: topLeft.y,
      maxX: bottomRight.x,
      maxY: bottomRight.y,
      width,
      height,
      center,
      zoom,
      tick: this.tickCounter,
    });
  };
}

function getLabelOffset(anchor: LabelAnchor = 'top'): {
  dx: number;
  dy: number;
  textAnchor: 'start' | 'middle' | 'end';
} {
  switch (anchor) {
    case 'top':
      return { dx: 0, dy: -10, textAnchor: 'middle' };
    case 'bottom':
      return { dx: 0, dy: 16, textAnchor: 'middle' };
    case 'left':
      return { dx: -9, dy: 4, textAnchor: 'end' };
    case 'right':
      return { dx: 9, dy: 4, textAnchor: 'start' };
    case 'tl':
      return { dx: -8, dy: -8, textAnchor: 'end' };
    case 'tr':
      return { dx: 8, dy: -8, textAnchor: 'start' };
    case 'bl':
      return { dx: -8, dy: 14, textAnchor: 'end' };
    case 'br':
      return { dx: 8, dy: 14, textAnchor: 'start' };
  }
}

const MODE_DESCRIPTIONS: Record<MapMode, string> = {
  timeline_gz_now: '当前展示【① 广州现状线网】：完整收录广州及广佛全部现网地铁站（含非换乘站）与城际。',
  timeline_gba_2026: '当前展示【② 2026年底大湾区运营图】：覆盖12城全量运营站网，琥珀流光标出2026年底新增/贯通区段。',
  timeline_gba_2035: '当前展示【③ 2035年+规划图】：实线为已运营、流光为2026新增、虚线为2035+远期规划。',
  diff_now_to_2026: '差异透视【① 现状 → ② 2026年底】：广州现网淡化为底图，流光高亮2026年底新增开通/贯通区段。',
  diff_2026_to_2035: '差异透视【② 2026年底 → ③ 2035+规划】：2026已成网线路淡化为灰底，所有未来新线与跨城通道高亮发光！',
  diff_all_layered: '三期全景叠层对照：完整收录 949 座真实站点，放大地图即可查看每一座非换乘站与街道细节。',
};

const BASEMAP_TILES: Record<
  Exclude<BasemapStyle, 'clean_canvas'>,
  { url: string; subdomains: string[]; attribution: string; className: string }
> = {
  amap_light: {
    url: 'https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}',
    subdomains: ['1', '2', '3', '4'],
    attribution: '高德中文地图 (GCJ-02 精准贴合)',
    className: 'tile-amap-soft',
  },
  arcgis_light: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    subdomains: ['a'],
    attribution: 'Esri World Light Gray Canvas (WGS-84)',
    className: 'tile-arcgis-light',
  },
  amap_dark: {
    url: 'https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}',
    subdomains: ['1', '2', '3', '4'],
    attribution: '高德夜间雷达底图 (GCJ-02 精准贴合)',
    className: 'tile-amap-dark',
  },
  amap_sat: {
    url: 'https://webst0{s}.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}',
    subdomains: ['1', '2', '3', '4'],
    attribution: '高德卫星影像 (GCJ-02 精准贴合)',
    className: 'tile-amap-sat',
  },
};

export function VectorMapCanvas({
  allLines,
  filteredLineIds,
  hasActiveSearchOrFilter,
  mapMode,
  onChangeMapMode,
  filters,
  onChangeFilters,
  selectedLineId,
  selectedSegmentId,
  isolatedLineId,
  selectedStationId,
  hoveredLineId,
  onSelectLine,
  onExitIsolate,
  onSelectStation,
  onHoverLine,
  sidebarCollapsed,
  onToggleSidebar,
  cameraTarget,
  activeRegionId,
  onSelectRegion,
  theme,
  isMobile,
  onSwitchToGoogle,
  commuteOpen,
  onToggleCommute,
}: VectorMapCanvasProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const overlayLayerRef = useRef<NativeSvgTransitLayer | null>(null);
  const pointerDownPosRef = useRef<{ x: number; y: number } | null>(null);

  const [portalSvgEl, setPortalSvgEl] = useState<SVGSVGElement | null>(null);
  const [overlayInfo, setOverlayInfo] = useState<OverlayBoundsInfo>({
    minX: 0,
    minY: 0,
    maxX: 1200,
    maxY: 900,
    width: 1200,
    height: 900,
    center: L.latLng(22.88, 113.52),
    zoom: 9,
    tick: 0,
  });

  // Atomically sync SVG viewBox & scale=1 right after React commits new projected paths (0-frame flash!)
  useLayoutEffect(() => {
    if (overlayInfo.tick > 0) {
      overlayLayerRef.current?.commitGeometryBox(overlayInfo);
    }
  }, [overlayInfo]);

  const [basemap, setBasemap] = useState<BasemapStyle>('amap_light');
  const [userPickedBasemap, setUserPickedBasemap] = useState(false);
  const [legendCollapsed, setLegendCollapsed] = useState(() => isMobile);
  const [userToggledLegend, setUserToggledLegend] = useState(false);
  const [mobileLayersOpen, setMobileLayersOpen] = useState(false);
  const [mobileBasemapOpen, setMobileBasemapOpen] = useState(false);

  // Auto-collapse legend on mobile OR when Detail Drawer opens so controls never overlap
  useEffect(() => {
    if (userToggledLegend) return;
    const shouldCollapse = isMobile || Boolean(selectedLineId || selectedStationId);
    setLegendCollapsed(shouldCollapse);
  }, [isMobile, selectedLineId, selectedStationId, userToggledLegend]);

  const [hoveredSegment, setHoveredSegment] = useState<{
    line: TransitLine;
    segment: LineSegment;
    x: number;
    y: number;
  } | null>(null);

  const [hoveredStation, setHoveredStation] = useState<{
    station: Station;
    x: number;
    y: number;
  } | null>(null);

  // Sync dark/light theme with basemap automatically
  useEffect(() => {
    if (basemap === 'clean_canvas' || basemap === 'amap_sat') return;
    if (theme === 'dark') {
      setBasemap('amap_dark');
    } else if (!userPickedBasemap || basemap === 'amap_dark') {
      setBasemap('amap_light');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  const handleOverlayReset = useCallback((info: OverlayBoundsInfo) => {
    setOverlayInfo(info);
  }, []);

  // Initialize Leaflet Map + Native Overlay Layer inside `.leaflet-overlay-pane`
  useEffect(() => {
    if (!mapContainerRef.current || leafletMapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [22.88, 113.52],
      zoom: 9,
      minZoom: 8,
      maxZoom: 16,
      zoomSnap: 0.5,
      zoomDelta: 1,
      wheelDebounceTime: 35,
      wheelPxPerZoomLevel: 70,
      zoomAnimation: true,
      fadeAnimation: true,
      markerZoomAnimation: true,
      zoomControl: false,
      attributionControl: false,
    });

    leafletMapRef.current = map;

    const overlay = new NativeSvgTransitLayer(
      handleOverlayReset,
      isMobile ? OVERLAY_PADDING_MOBILE : OVERLAY_PADDING_DESKTOP
    );
    overlay.addTo(map);
    overlayLayerRef.current = overlay;
    setPortalSvgEl(overlay.svg);

    const allBounds = REGION_PRESETS[0].bounds;
    map.fitBounds(allBounds, {
      paddingTopLeft: isMobile ? [12, 92] : [24, 118],
      paddingBottomRight: isMobile ? [12, 64] : [24, 28],
      animate: false,
    });
    overlay.resetViewport(true);

    map.on('click', () => {
      onSelectLine(null, null);
      onSelectStation(null);
    });

    const ro = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
      overlay.resetViewport(false);
    });
    ro.observe(mapContainerRef.current);

    return () => {
      ro.disconnect();
      overlay.remove();
      overlayLayerRef.current = null;
      setPortalSvgEl(null);
      map.remove();
      leafletMapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swap tile layer whenever basemap style changes
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }

    if (basemap !== 'clean_canvas') {
      const cfg = BASEMAP_TILES[basemap];
      const layer = L.tileLayer(cfg.url, {
        subdomains: cfg.subdomains,
        maxZoom: 18,
        className: cfg.className,
        keepBuffer: 4,
      });
      layer.addTo(map);
      tileLayerRef.current = layer;
    }

    overlayLayerRef.current?.resetViewport(true);
  }, [basemap]);

  useEffect(() => {
    overlayLayerRef.current?.setPadding(
      isMobile ? OVERLAY_PADDING_MOBILE : OVERLAY_PADDING_DESKTOP
    );
  }, [isMobile]);

  // Execute synchronized animated fitBounds / setView (uses Leaflet's lockstep zoomanim!)
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map || !cameraTarget) return;

    if (cameraTarget.type === 'bounds' && cameraTarget.bounds) {
      const [[s, w], [n, e]] = cameraTarget.bounds;
      const p1 = projectStationLatLng(s, w, basemap);
      const p2 = projectStationLatLng(n, e, basemap);
      map.fitBounds([p1, p2], {
        paddingTopLeft: isMobile ? [16, 96] : [36, 128],
        paddingBottomRight: isMobile ? [16, 120] : [36, 48],
        maxZoom: 14,
        animate: true,
        duration: 0.45,
      });
    } else if (
      cameraTarget.type === 'point' &&
      cameraTarget.lat !== undefined &&
      cameraTarget.lng !== undefined
    ) {
      const p = projectStationLatLng(cameraTarget.lat, cameraTarget.lng, basemap);
      map.setView(p, cameraTarget.zoom ?? 14, {
        animate: true,
        duration: 0.45,
      });
    }
  }, [cameraTarget, basemap]);

  const mapZoom = overlayInfo.zoom;

  // Project all 949 stations into Leaflet's native layer-point coordinate space
  const projectedStations = useMemo(() => {
    const map = leafletMapRef.current;
    const out: Record<string, { x: number; y: number }> = {};
    if (!map) return out;

    for (const st of STATIONS) {
      const [lat, lng] = projectStationLatLng(st.lat, st.lng, basemap);
      const pt = map.latLngToLayerPoint([lat, lng]);
      out[st.id] = { x: pt.x, y: pt.y };
    }
    return out;
    // overlayInfo.tick refreshes coordinates on zoomend/moveend/resize
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overlayInfo.tick, basemap]);

  // Parallel track offset spacing adapts cleanly to zoom level; clip to padded overlay box so
  // off-screen GBA polylines never bloat Chromium/Skia GPU raster layers when zoomed in!
  const spacingPx = mapZoom >= 13 ? 5.6 : mapZoom >= 11 ? 4.4 : 3.2;
  const clipBounds = useMemo(
    () => ({
      minX: overlayInfo.minX - 160,
      minY: overlayInfo.minY - 160,
      maxX: overlayInfo.maxX + 160,
      maxY: overlayInfo.maxY + 160,
    }),
    [overlayInfo.minX, overlayInfo.minY, overlayInfo.maxX, overlayInfo.maxY]
  );
  const segmentPaths = useMemo(
    () => buildProjectedSegmentPaths(allLines, projectedStations, spacingPx, clipBounds),
    [allLines, projectedStations, spacingPx, clipBounds]
  );

  // Partition segments into muted background vs active foreground
  // Rule:
  // 1) Hover or first-click ONLY highlights that line on top — NEVER dims or hides other lines!
  // 2) Second click (`isolatedLineId`) hides all other lines so ONLY that line & its stations display.
  const { bgSegments, fgSegments, visibleStationIds, activeLineStationIds } = useMemo(() => {
    const bg: Array<{
      line: TransitLine;
      segment: LineSegment;
      emphasis: ReturnType<typeof getSegmentEmphasis>;
    }> = [];
    const fg: Array<{
      line: TransitLine;
      segment: LineSegment;
      emphasis: ReturnType<typeof getSegmentEmphasis>;
    }> = [];
    const visStations = new Set<string>();
    const activeStations = new Set<string>();

    for (const line of allLines) {
      // Solo isolate mode: hide all other lines completely!
      if (isolatedLineId && line.id !== isolatedLineId) continue;

      const matchesFilter = !hasActiveSearchOrFilter || filteredLineIds.has(line.id);

      for (const seg of line.segments) {
        if (!isPhaseVisibleInMode(seg.phase, mapMode, filters)) continue;

        const baseEmphasis = getSegmentEmphasis(seg.phase, mapMode);
        const isHovered = hoveredLineId === line.id;
        const isSelected =
          selectedLineId === line.id && (!selectedSegmentId || selectedSegmentId === seg.id);
        const isLineBoosted = isHovered || isSelected;
        const isDimmedByFilter = !isolatedLineId && !matchesFilter;

        const finalEmphasis = isLineBoosted
          ? 'spotlight'
          : isDimmedByFilter
            ? 'muted'
            : baseEmphasis;

        const item = { line, segment: seg, emphasis: finalEmphasis };
        if (finalEmphasis === 'muted') {
          bg.push(item);
        } else {
          fg.push(item);
        }

        for (const sid of seg.stationIds) {
          visStations.add(sid);
          if (isLineBoosted) activeStations.add(sid);
        }
      }
    }

    fg.sort((a, b) => {
      const rank = (item: typeof a) => {
        if (item.line.id === hoveredLineId) return 5;
        if (item.line.id === selectedLineId) return 4;
        return item.emphasis === 'spotlight' ? 3 : item.emphasis === 'secondary' ? 2 : 1;
      };
      return rank(a) - rank(b);
    });

    return {
      bgSegments: bg,
      fgSegments: fg,
      visibleStationIds: visStations,
      activeLineStationIds: activeStations,
    };
  }, [
    allLines,
    filteredLineIds,
    hasActiveSearchOrFilter,
    mapMode,
    filters,
    hoveredLineId,
    selectedLineId,
    selectedSegmentId,
    isolatedLineId,
  ]);

  // Filter stations inside the padded overlay bounds (keeps DOM fast even with 949 stations!)
  const renderedStations = useMemo(() => {
    const list: Station[] = [];
    for (const st of STATIONS) {
      if (!visibleStationIds.has(st.id)) continue;
      const pt = projectedStations[st.id];
      if (!pt) continue;
      if (
        pt.x < overlayInfo.minX ||
        pt.x > overlayInfo.maxX ||
        pt.y < overlayInfo.minY ||
        pt.y > overlayInfo.maxY
      ) {
        continue;
      }

      const isImportant =
        st.id === selectedStationId ||
        st.id === hoveredStation?.station.id ||
        activeLineStationIds.has(st.id);

      // Show ALL non-interchange stations (农讲所/淘金/烈士陵园/...) as soon as user zooms to city level (Z >= 10.5)!
      if (!isImportant) {
        if (mapZoom < 9.8 && st.tier === 'standard') continue;
        if (mapZoom < 9.2 && st.tier === 'interchange') continue;
      }
      list.push(st);
    }
    return list;
  }, [
    visibleStationIds,
    projectedStations,
    overlayInfo,
    selectedStationId,
    hoveredStation,
    activeLineStationIds,
    mapZoom,
  ]);

  // Collision-free station label placement across the padded overlay area
  const visibleLabelStationIds = useMemo(() => {
    const allowed = new Set<string>();
    const placedBoxes: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];

    const candidates = renderedStations.filter((st) => {
      if (
        st.id === selectedStationId ||
        st.id === hoveredStation?.station.id ||
        activeLineStationIds.has(st.id)
      ) {
        return true;
      }
      if (st.tier === 'mega') return true;
      if (st.tier === 'major' && mapZoom >= 10.5) return true;
      if (st.tier === 'interchange' && mapZoom >= 11.5) return true;
      // Non-interchange stations (农讲所, 淘金, 烈士陵园, 猎德...) show labels cleanly from Z >= 12.0!
      if (st.tier === 'standard' && mapZoom >= 12.0) return true;
      return false;
    });

    const priority = (st: Station) => {
      if (st.id === selectedStationId || st.id === hoveredStation?.station.id) return 0;
      if (activeLineStationIds.has(st.id)) return 1;
      if (st.tier === 'mega') return 2;
      if (st.tier === 'major') return 3;
      if (st.tier === 'interchange') return 4;
      return 5;
    };

    candidates.sort((a, b) => priority(a) - priority(b));

    for (const st of candidates) {
      const pt = projectedStations[st.id];
      const off = getLabelOffset(st.labelPos);
      const labelLen = st.name.length * 10.2 + (st.hubType ? 14 : 4);
      const boxH = 14.5;
      const lx =
        off.textAnchor === 'middle'
          ? pt.x + off.dx - labelLen / 2
          : off.textAnchor === 'end'
            ? pt.x + off.dx - labelLen
            : pt.x + off.dx;
      const ly = pt.y + off.dy - 10;
      const box = { x1: lx - 3, y1: ly - 2, x2: lx + labelLen + 3, y2: ly + boxH + 2 };

      const mustShow =
        st.id === selectedStationId ||
        st.id === hoveredStation?.station.id;

      const collides =
        !mustShow &&
        placedBoxes.some(
          (b) => !(box.x2 < b.x1 || box.x1 > b.x2 || box.y2 < b.y1 || box.y1 > b.y2)
        );

      if (!collides) {
        allowed.add(st.id);
        placedBoxes.push(box);
      }
    }

    return allowed;
  }, [
    renderedStations,
    projectedStations,
    selectedStationId,
    hoveredStation,
    activeLineStationIds,
    mapZoom,
  ]);

  // Line code pills
  const visibleCodeBadges = useMemo(() => {
    const badges: Array<{
      key: string;
      line: TransitLine;
      segment: LineSegment;
      x: number;
      y: number;
    }> = [];
    const occupied: Array<{ x: number; y: number }> = [];

    for (const { line, segment, emphasis } of fgSegments) {
      const pathInfo = segmentPaths[segment.id];
      if (!pathInfo) continue;
      const { x, y } = pathInfo.midPoint;
      if (
        x < overlayInfo.minX + 20 ||
        x > overlayInfo.maxX - 20 ||
        y < overlayInfo.minY + 20 ||
        y > overlayInfo.maxY - 20
      ) {
        continue;
      }

      const isSelected = selectedLineId === line.id;
      const isDiffSpotlight =
        (mapMode === 'diff_now_to_2026' && segment.phase === 'new_2026') ||
        (mapMode === 'diff_2026_to_2035' && segment.phase === 'planned_2035') ||
        (mapMode === 'timeline_gba_2026' && segment.phase === 'new_2026');

      if (!(isSelected || isDiffSpotlight || (mapZoom >= 12.0 && emphasis !== 'muted'))) {
        continue;
      }

      const tooClose =
        !isSelected && occupied.some((o) => Math.hypot(o.x - x, o.y - y) < 42);
      if (tooClose) continue;

      occupied.push({ x, y });
      badges.push({ key: segment.id, line, segment, x, y });
    }
    return badges;
  }, [fgSegments, segmentPaths, overlayInfo, selectedLineId, mapMode, mapZoom]);

  const updatePointerTooltipPos = (e: React.MouseEvent) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: Math.min(rect.width - 290, Math.max(12, e.clientX - rect.left + 16)),
      y: Math.min(rect.height - 125, Math.max(12, e.clientY - rect.top + 16)),
    };
  };

  const wasCleanClick = (e: React.MouseEvent) => {
    if (!pointerDownPosRef.current) return true;
    const dist = Math.hypot(
      e.clientX - pointerDownPosRef.current.x,
      e.clientY - pointerDownPosRef.current.y
    );
    return dist < 5;
  };

  const renderSegmentStroke = (
    line: TransitLine,
    seg: LineSegment,
    emphasis: ReturnType<typeof getSegmentEmphasis>
  ) => {
    const pathInfo = segmentPaths[seg.id];
    if (!pathInfo) return null;

    const isMuted = emphasis === 'muted';
    const isSpotlight = emphasis === 'spotlight';
    const isIntercity = line.systemType === 'intercity';
    const isExpress = line.systemType === 'express';
    const isSelected =
      selectedLineId === line.id && (!selectedSegmentId || selectedSegmentId === seg.id);
    const isHoveredLine = hoveredLineId === line.id;

    const zoomBoost = mapZoom >= 13 ? 1.2 : mapZoom >= 11 ? 0.55 : 0;
    const baseWidth = (isIntercity ? 4.2 : isExpress ? 4.8 : 3.8) + zoomBoost;
    const strokeWidth =
      isSelected || isHoveredLine
        ? baseWidth + 2.4
        : isSpotlight
          ? baseWidth + 1.0
          : isMuted
            ? 2.3
            : baseWidth;

    const isNew2026 = seg.phase === 'new_2026';
    const isPlanned2035 = seg.phase === 'planned_2035';

    const strokeColor = isMuted ? 'var(--map-muted-line)' : line.color;
    const opacity = isMuted ? 0.34 : emphasis === 'secondary' ? 0.94 : 1;

    // Both 12+6=18 and 10+8=18 divide dashFlow's -36 evenly for seamless cycles
    const dashArray = isMuted
      ? isPlanned2035
        ? '6 5'
        : undefined
      : isNew2026
        ? '12 6'
        : isPlanned2035
          ? '10 8'
          : undefined;

    const showGlowHalo = !isMuted && (isSpotlight || isSelected || isHoveredLine);
    const glowColor = isSelected || isHoveredLine ? line.color : isNew2026 ? '#F59E0B' : line.color;

    // Never run 46 simultaneous 60fps stroke-dashoffset CSS animations on mobile or bulk 2035 view —
    // continuous SVG stroke-dashoffset invalidation overflows Chromium Android Skia GPU tile caches!
    const dashAnimClass = isMobile
      ? undefined
      : !isMuted && isNew2026
        ? 'svg-dash-flow'
        : !isMuted && isPlanned2035 && (isSelected || isHoveredLine)
          ? 'svg-dash-flow-slow'
          : undefined;

    return (
      <g key={seg.id} style={{ opacity }}>
        {showGlowHalo && (
          <path
            d={pathInfo.d}
            fill="none"
            stroke={glowColor}
            strokeWidth={strokeWidth + 7.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={isSelected ? 0.34 : 0.25}
          />
        )}

        {!isMuted && (
          <path
            d={pathInfo.d}
            fill="none"
            stroke="var(--map-halo)"
            strokeWidth={strokeWidth + 2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.9}
          />
        )}

        {!isMuted && (isNew2026 || isPlanned2035) && (
          <path
            d={pathInfo.d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.28}
          />
        )}

        <path
          d={pathInfo.d}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={dashArray}
          className={dashAnimClass}
        />

        {!isMuted && isIntercity && !isNew2026 && !isPlanned2035 && (
          <path
            d={pathInfo.d}
            fill="none"
            stroke="var(--map-halo)"
            strokeWidth={1.6}
            strokeDasharray="5 7"
            opacity={0.86}
          />
        )}

        <path
          d={pathInfo.d}
          fill="none"
          stroke="transparent"
          strokeWidth={15}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ cursor: 'pointer', pointerEvents: 'stroke' }}
          onPointerDown={(e) => {
            pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
          }}
          onMouseEnter={(e) => {
            onHoverLine(line.id);
            const pos = updatePointerTooltipPos(e);
            setHoveredSegment({ line, segment: seg, x: pos.x, y: pos.y });
          }}
          onMouseMove={(e) => {
            const pos = updatePointerTooltipPos(e);
            setHoveredSegment({ line, segment: seg, x: pos.x, y: pos.y });
          }}
          onMouseLeave={() => {
            onHoverLine(null);
            setHoveredSegment(null);
          }}
          onClick={(e) => {
            if (!wasCleanClick(e)) return;
            e.stopPropagation();
            onSelectLine(line.id, seg.id);
          }}
        />
      </g>
    );
  };

  // SVG contents rendered natively INSIDE Leaflet's `.leaflet-overlay-pane > svg` via React Portal!
  const svgOverlayContent = (
    <>
      <g>{bgSegments.map(({ line, segment, emphasis }) => renderSegmentStroke(line, segment, emphasis))}</g>
      <g>{fgSegments.map(({ line, segment, emphasis }) => renderSegmentStroke(line, segment, emphasis))}</g>

      <g style={{ pointerEvents: 'none' }}>
        {visibleCodeBadges.map((b) => {
          const label = b.line.code;
          const pillW = Math.max(28, label.length * 8.5 + 11);
          const pillH = 17;
          return (
            <g key={b.key} transform={`translate(${b.x}, ${b.y})`}>
              <rect
                x={-pillW / 2}
                y={-pillH / 2}
                width={pillW}
                height={pillH}
                rx={4.5}
                fill={b.line.color}
                stroke="var(--map-halo)"
                strokeWidth={2}
              />
              <text
                x={0}
                y={3.8}
                textAnchor="middle"
                fill="#ffffff"
                fontSize={9.5}
                fontWeight={800}
              >
                {label}
              </text>
            </g>
          );
        })}
      </g>

      <g>
        {renderedStations.map((st) => {
          const pt = projectedStations[st.id];
          if (!pt) return null;

          const isSelected = selectedStationId === st.id;
          const isOnFocusedLine = activeLineStationIds.has(st.id);
          const isHovered = hoveredStation?.station.id === st.id;
          const showLabel = visibleLabelStationIds.has(st.id);

          const zoomScaleR = mapZoom >= 13 ? 1.15 : mapZoom >= 11 ? 1 : 0.88;
          const radius =
            (isSelected || isHovered
              ? 6.8
              : st.tier === 'mega'
                ? 5.2
                : st.tier === 'major'
                  ? 4.4
                  : st.tier === 'interchange'
                    ? 3.8
                    : 2.9) * zoomScaleR;

          const phaseColor =
            st.phase === 'new_2026'
              ? '#F59E0B'
              : st.phase === 'planned_2035'
                ? '#8B5CF6'
                : CITY_META[st.city].color;

          const offset = getLabelOffset(st.labelPos);
          const fontSize =
            isSelected || isHovered
              ? 13
              : st.tier === 'mega'
                ? 11.8
                : st.tier === 'major'
                  ? 11
                  : st.tier === 'interchange'
                    ? 10.5
                    : 10;

          const hubIcon =
            st.hubType === 'airport' ? '✈' : st.hubType === 'border' ? '⇄' : '';

          return (
            <g
              key={st.id}
              transform={`translate(${pt.x}, ${pt.y})`}
              style={{ cursor: 'pointer', pointerEvents: 'all' }}
              onPointerDown={(e) => {
                pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
              }}
              onMouseEnter={(e) => {
                const pos = updatePointerTooltipPos(e);
                setHoveredStation({ station: st, x: pos.x, y: pos.y });
              }}
              onMouseMove={(e) => {
                const pos = updatePointerTooltipPos(e);
                setHoveredStation({ station: st, x: pos.x, y: pos.y });
              }}
              onMouseLeave={() => setHoveredStation(null)}
              onClick={(e) => {
                if (!wasCleanClick(e)) return;
                e.stopPropagation();
                onSelectStation(st.id);
              }}
            >
              {isSelected && (
                <circle
                  r={10}
                  fill="none"
                  stroke={phaseColor}
                  strokeWidth={2.5}
                  className="svg-pulse-ring"
                />
              )}

              {(st.tier === 'mega' || isSelected || isOnFocusedLine) && (
                <circle r={radius + 2.2} fill="var(--map-halo)" opacity={0.95} />
              )}

              <circle
                r={radius}
                fill="var(--map-station-fill)"
                stroke={
                  isSelected || isOnFocusedLine
                    ? phaseColor
                    : st.tier === 'standard'
                      ? 'var(--text-secondary)'
                      : 'var(--text-primary)'
                }
                strokeWidth={st.tier === 'mega' || isSelected ? 2.4 : st.tier === 'standard' ? 1.5 : 2.0}
              />

              {(st.phase === 'new_2026' || st.phase === 'planned_2035') && (
                <circle r={Math.max(1.5, radius * 0.45)} fill={phaseColor} />
              )}

              {showLabel && (
                <text
                  x={offset.dx}
                  y={offset.dy}
                  textAnchor={offset.textAnchor}
                  fontSize={fontSize}
                  fontWeight={
                    st.tier === 'mega' || isSelected || isOnFocusedLine
                      ? 750
                      : st.tier === 'standard'
                        ? 550
                        : 650
                  }
                  fill="var(--text-primary)"
                  stroke="var(--map-halo)"
                  strokeWidth={3.6}
                  paintOrder="stroke"
                  style={{ pointerEvents: 'none' }}
                >
                  {hubIcon ? `${hubIcon} ${st.name}` : st.name}
                </text>
              )}
            </g>
          );
        })}
      </g>
    </>
  );

  return (
    <div className="map-stage" ref={stageRef}>
      {/* Real Geographic Interactive Leaflet Map Container */}
      <div ref={mapContainerRef} className="leaflet-host" />

      {/* Portal renders transit SVG directly inside Leaflet's native `.leaflet-overlay-pane` */}
      {portalSvgEl && createPortal(svgOverlayContent, portalSvgEl)}

      {/* Sidebar Toggle FAB (desktop only; mobile uses integrated Search button in compact top strip) */}
      {!isMobile && (
        <button
          className="sidebar-toggle-fab"
          onClick={onToggleSidebar}
          title={sidebarCollapsed ? '展开分类检索面板' : '收起左侧面板'}
        >
          {sidebarCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
        </button>
      )}

      {/* Top Floating Mode & Diff Control Dock — ultra-compact 2-strip scroll bar on mobile! */}
      {isMobile ? (
        <div className="mobile-map-dock">
          {/* Strip 1: Search Trigger + 6 Mode Pills + Layer Switch Trigger */}
          <div className="mobile-pill-strip">
            <button
              className={`m-pill m-pill-search ${hasActiveSearchOrFilter ? 'has-filter' : ''}`}
              onClick={onToggleSidebar}
            >
              <Search size={13} />
              <span>{hasActiveSearchOrFilter ? '已筛选' : '搜站/筛选'}</span>
            </button>
            <button
              className={`m-pill ${mapMode === 'diff_all_layered' ? 'active-layered' : ''}`}
              onClick={() => onChangeMapMode('diff_all_layered')}
            >
              三期叠层
            </button>
            <button
              className={`m-pill ${mapMode === 'diff_now_to_2026' ? 'active-diff-2026' : ''}`}
              onClick={() => onChangeMapMode('diff_now_to_2026')}
            >
              ✨ →2026新增
            </button>
            <button
              className={`m-pill ${mapMode === 'diff_2026_to_2035' ? 'active-diff-2035' : ''}`}
              onClick={() => onChangeMapMode('diff_2026_to_2035')}
            >
              🚀 →2035规划
            </button>
            <button
              className={`m-pill ${mapMode === 'timeline_gz_now' ? 'active' : ''}`}
              onClick={() => onChangeMapMode('timeline_gz_now')}
            >
              ① 广州现状
            </button>
            <button
              className={`m-pill ${mapMode === 'timeline_gba_2026' ? 'active' : ''}`}
              onClick={() => onChangeMapMode('timeline_gba_2026')}
            >
              ② 2026年底
            </button>
            <button
              className={`m-pill ${mapMode === 'timeline_gba_2035' ? 'active' : ''}`}
              onClick={() => onChangeMapMode('timeline_gba_2035')}
            >
              ③ 2035+
            </button>
            {(mapMode === 'diff_all_layered' || mapMode === 'diff_now_to_2026') && (
              <button
                className={`m-pill ${mobileLayersOpen ? 'active' : ''}`}
                onClick={() => setMobileLayersOpen((v) => !v)}
              >
                <SlidersHorizontal size={12} /> 图层
              </button>
            )}
            <button
              className={`m-pill ${commuteOpen ? 'active' : ''}`}
              onClick={onToggleCommute}
            >
              <RouteIcon size={12} /> 跨城耗时
            </button>
          </div>

          {/* Strip 2: Region Quick-Jump Pills */}
          <div className="mobile-pill-strip mobile-region-strip">
            {REGION_PRESETS.map((r) => (
              <button
                key={r.id}
                className={`m-region-pill ${activeRegionId === r.id ? 'active' : ''}`}
                onClick={() => onSelectRegion(r.id)}
              >
                {r.shortLabel}
              </button>
            ))}
          </div>

          {/* Compact Solo Isolate Banner on Mobile */}
          {isolatedLineId && (
            <div className="mobile-solo-bar">
              <span>
                独显：<strong>{allLines.find((l) => l.id === isolatedLineId)?.shortName}</strong>
              </span>
              <button
                className="icon-btn primary"
                style={{ height: 24, padding: '0 8px', fontSize: 11 }}
                onClick={onExitIsolate}
              >
                恢复全网
              </button>
            </div>
          )}

          {/* Optional Popover for Layer Toggles */}
          {mobileLayersOpen && (
            <div className="mobile-popover-card">
              {mapMode === 'diff_now_to_2026' ? (
                <label className="layer-toggle">
                  <input
                    type="checkbox"
                    checked={filters.onlyNewOpenedIn2026Diff}
                    onChange={(e) =>
                      onChangeFilters({ onlyNewOpenedIn2026Diff: e.target.checked })
                    }
                  />
                  仅看 2026 新开通/贯通区段
                </label>
              ) : (
                <>
                  <label className="layer-toggle">
                    <input
                      type="checkbox"
                      checked={filters.showGzCurrentLayer}
                      onChange={(e) => onChangeFilters({ showGzCurrentLayer: e.target.checked })}
                    />
                    <span className="kpi-dot" style={{ background: '#10b981' }} /> ① 广州现网
                  </label>
                  <label className="layer-toggle">
                    <input
                      type="checkbox"
                      checked={filters.showGbaExistingLayer}
                      onChange={(e) => onChangeFilters({ showGbaExistingLayer: e.target.checked })}
                    />
                    <span className="kpi-dot" style={{ background: '#0ea5e9' }} /> 湾区他城既有网
                  </label>
                  <label className="layer-toggle">
                    <input
                      type="checkbox"
                      checked={filters.showNew2026Layer}
                      onChange={(e) => onChangeFilters({ showNew2026Layer: e.target.checked })}
                    />
                    <span className="kpi-dot" style={{ background: '#f59e0b' }} /> 2026年底新增
                  </label>
                  <label className="layer-toggle">
                    <input
                      type="checkbox"
                      checked={filters.showPlanned2035Layer}
                      onChange={(e) => onChangeFilters({ showPlanned2035Layer: e.target.checked })}
                    />
                    <span className="kpi-dot" style={{ background: '#8b5cf6' }} /> 2035年+规划
                  </label>
                </>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="mode-dock">
          <div className="mode-dock-row">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <div className="mode-group">
                <span className="mode-group-label">三图时期</span>
                <button
                  className={`mode-btn ${mapMode === 'timeline_gz_now' ? 'active' : ''}`}
                  onClick={() => onChangeMapMode('timeline_gz_now')}
                >
                  ① 广州现状
                </button>
                <button
                  className={`mode-btn ${mapMode === 'timeline_gba_2026' ? 'active' : ''}`}
                  onClick={() => onChangeMapMode('timeline_gba_2026')}
                >
                  ② 2026年底
                </button>
                <button
                  className={`mode-btn ${mapMode === 'timeline_gba_2035' ? 'active' : ''}`}
                  onClick={() => onChangeMapMode('timeline_gba_2035')}
                >
                  ③ 2035+规划
                </button>
              </div>

              <div className="mode-group">
                <span className="mode-group-label">
                  <Sparkles size={11} style={{ marginRight: 3, verticalAlign: '-1px' }} />
                  差异透视
                </span>
                <button
                  className={`mode-btn ${mapMode === 'diff_now_to_2026' ? 'active-diff-2026' : ''}`}
                  onClick={() => onChangeMapMode('diff_now_to_2026')}
                >
                  现状 → 2026新增
                </button>
                <button
                  className={`mode-btn ${mapMode === 'diff_2026_to_2035' ? 'active-diff-2035' : ''}`}
                  onClick={() => onChangeMapMode('diff_2026_to_2035')}
                >
                  2026 → 2035规划
                </button>
                <button
                  className={`mode-btn ${mapMode === 'diff_all_layered' ? 'active-layered' : ''}`}
                  onClick={() => onChangeMapMode('diff_all_layered')}
                >
                  <Layers size={12} /> 三期全景叠层
                </button>
              </div>
            </div>

            <div className="region-pills">
              {REGION_PRESETS.map((r) => (
                <button
                  key={r.id}
                  className={`region-pill ${activeRegionId === r.id ? 'active' : ''}`}
                  onClick={() => onSelectRegion(r.id)}
                >
                  {r.shortLabel}
                </button>
              ))}
              <button
                className={`region-pill ${commuteOpen ? 'active' : ''}`}
                onClick={onToggleCommute}
                title="对比 2026 / 2035+ 跨城轨交规划耗时（切至 Google 底图可叠加实测驾车/公交对比）"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 3, marginLeft: 2, borderLeft: '1px solid var(--border-subtle)', paddingLeft: 8 }}
              >
                <RouteIcon size={11} /> 跨城耗时
              </button>
            </div>
          </div>

          <div className="mode-dock-row">
            {isolatedLineId ? (
              <div
                className="mode-banner-hint"
                style={{
                  borderColor: 'var(--accent-primary)',
                  background: 'var(--bg-surface-elevated)',
                  color: 'var(--text-primary)',
                  fontWeight: 650,
                }}
              >
                <span
                  className="line-badge"
                  style={{
                    background: allLines.find((l) => l.id === isolatedLineId)?.color || '#2563eb',
                    minWidth: 32,
                    height: 20,
                  }}
                >
                  {allLines.find((l) => l.id === isolatedLineId)?.code}
                </span>
                <span>
                  独显模式：当前仅显示【{allLines.find((l) => l.id === isolatedLineId)?.shortName}】
                </span>
                <button
                  className="icon-btn primary"
                  style={{ height: 24, padding: '0 8px', fontSize: 11 }}
                  onClick={onExitIsolate}
                >
                  恢复显示全部线路
                </button>
              </div>
            ) : mapMode === 'diff_all_layered' ? (
              <div className="layer-bar">
                <span style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Eye size={13} /> 图层开关：
                </span>
                <label className="layer-toggle">
                  <input
                    type="checkbox"
                    checked={filters.showGzCurrentLayer}
                    onChange={(e) => onChangeFilters({ showGzCurrentLayer: e.target.checked })}
                  />
                  <span className="kpi-dot" style={{ background: '#10b981' }} />
                  ① 广州现网
                </label>
                <label className="layer-toggle">
                  <input
                    type="checkbox"
                    checked={filters.showGbaExistingLayer}
                    onChange={(e) => onChangeFilters({ showGbaExistingLayer: e.target.checked })}
                  />
                  <span className="kpi-dot" style={{ background: '#0ea5e9' }} />
                  大湾区他城既有网
                </label>
                <label className="layer-toggle">
                  <input
                    type="checkbox"
                    checked={filters.showNew2026Layer}
                    onChange={(e) => onChangeFilters({ showNew2026Layer: e.target.checked })}
                  />
                  <span className="kpi-dot" style={{ background: '#f59e0b' }} />
                  2026年底新增/贯通
                </label>
                <label className="layer-toggle">
                  <input
                    type="checkbox"
                    checked={filters.showPlanned2035Layer}
                    onChange={(e) => onChangeFilters({ showPlanned2035Layer: e.target.checked })}
                  />
                  <span className="kpi-dot" style={{ background: '#8b5cf6' }} />
                  2035年+远期规划
                </label>
              </div>
            ) : (
              <div className="mode-banner-hint">
                <span>{MODE_DESCRIPTIONS[mapMode]}</span>
                {mapMode === 'diff_now_to_2026' && (
                  <label
                    className="layer-toggle"
                    style={{
                      marginLeft: 8,
                      paddingLeft: 10,
                      borderLeft: '1px solid var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={filters.onlyNewOpenedIn2026Diff}
                      onChange={(e) =>
                        onChangeFilters({ onlyNewOpenedIn2026Diff: e.target.checked })
                      }
                    />
                    仅看 2026 新开通/贯通区段
                  </label>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Hover Tooltip */}
      {(hoveredSegment || hoveredStation) && (
        <div
          className="map-tooltip"
          style={{
            left: (hoveredStation || hoveredSegment)!.x,
            top: (hoveredStation || hoveredSegment)!.y,
          }}
        >
          {hoveredStation ? (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <span
                  className="status-pill"
                  style={{
                    background: CITY_META[hoveredStation.station.city].badgeBg,
                    color: CITY_META[hoveredStation.station.city].color,
                  }}
                >
                  {CITY_META[hoveredStation.station.city].name}
                </span>
                <span
                  className="status-pill"
                  style={{
                    background: `${PHASE_META[hoveredStation.station.phase].color}20`,
                    color: PHASE_META[hoveredStation.station.phase].color,
                  }}
                >
                  {PHASE_META[hoveredStation.station.phase].shortLabel}
                </span>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 750 }}>
                {hoveredStation.station.name}
              </div>
              <div
                style={{
                  fontSize: 10.5,
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-muted)',
                  marginTop: 2,
                }}
              >
                {hoveredStation.station.lat.toFixed(4)}°N, {hoveredStation.station.lng.toFixed(4)}°E
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>
                点击查看该站接入线路与三期演进 →
              </div>
            </div>
          ) : hoveredSegment ? (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 5 }}>
                <span
                  className="line-badge"
                  style={{ background: hoveredSegment.line.color, minWidth: 36, height: 20 }}
                >
                  {hoveredSegment.line.code}
                </span>
                <span
                  className="status-pill"
                  style={{
                    background: `${PHASE_META[hoveredSegment.segment.phase].color}22`,
                    color: PHASE_META[hoveredSegment.segment.phase].color,
                  }}
                >
                  {PHASE_META[hoveredSegment.segment.phase].shortLabel} ·{' '}
                  {hoveredSegment.segment.expectedYear}
                </span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 750, color: 'var(--text-primary)' }}>
                {hoveredSegment.line.shortName}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 2 }}>
                {hoveredSegment.segment.label}
              </div>
              <div style={{ fontSize: 10.5, color: 'var(--accent-primary)', fontWeight: 600, marginTop: 4 }}>
                {isolatedLineId === hoveredSegment.line.id
                  ? '再次点击 → 恢复显示全部线路'
                  : selectedLineId === hoveredSegment.line.id
                    ? '再次点击 → 隐藏其他线路，仅看此线'
                    : '点击查看详情 · 再次点击可隐藏其他线路'}
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* Bottom-Left Zoom Controls + Basemap Switcher (compact popover on mobile!) */}
      <div className="bottom-left-dock">
        <div className="zoom-controls-inline">
          <button
            className="zoom-btn"
            onClick={() => leafletMapRef.current?.zoomIn(1)}
            title="放大地图"
          >
            <Plus size={16} />
          </button>
          <div className="zoom-level-tag">Z{mapZoom.toFixed(1)}</div>
          <button
            className="zoom-btn"
            onClick={() => leafletMapRef.current?.zoomOut(1)}
            title="缩小地图"
          >
            <Minus size={16} />
          </button>
          <button
            className="zoom-btn"
            onClick={() => onSelectRegion('all')}
            title="重置大湾区全景"
          >
            <Maximize2 size={14} />
          </button>
        </div>

        {isMobile ? (
          <div style={{ position: 'relative' }}>
            {mobileBasemapOpen && (
              <div className="mobile-basemap-popover">
                {(
                  [
                    ['amap_light', '高德中文'],
                    ['arcgis_light', '极简浅灰'],
                    ['amap_dark', '夜间雷达'],
                    ['amap_sat', '卫星影像'],
                    ['clean_canvas', '纯净线网'],
                  ] as Array<[BasemapStyle, string]>
                ).map(([k, label]) => (
                  <button
                    key={k}
                    className={`region-pill ${basemap === k ? 'active' : ''}`}
                    style={{ textAlign: 'left', width: '100%', padding: '6px 10px' }}
                    onClick={() => {
                      setUserPickedBasemap(true);
                      setBasemap(k);
                      setMobileBasemapOpen(false);
                    }}
                  >
                    {label}
                  </button>
                ))}
                <button
                  className="region-pill"
                  style={{
                    textAlign: 'left',
                    width: '100%',
                    padding: '6px 10px',
                    borderTop: '1px solid var(--border-subtle)',
                    marginTop: 2,
                    paddingTop: 7,
                    color: '#2563eb',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                  onClick={() => {
                    setMobileBasemapOpen(false);
                    onSwitchToGoogle();
                  }}
                >
                  <Globe size={12} /> Google 地图
                </button>
              </div>
            )}
            <button
              className="basemap-dock"
              style={{ cursor: 'pointer', padding: '7px 11px', fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}
              onClick={() => setMobileBasemapOpen((v) => !v)}
            >
              <MapIcon size={13} color="#2563eb" />
              <span>
                {basemap === 'amap_light'
                  ? '高德中文'
                  : basemap === 'arcgis_light'
                    ? '极简浅灰'
                    : basemap === 'amap_dark'
                      ? '夜间雷达'
                      : basemap === 'amap_sat'
                        ? '卫星影像'
                        : '纯净线网'}
              </span>
            </button>
          </div>
        ) : (
          <div className="basemap-dock" title="切换真实地理底图（自动 WGS-84 / GCJ-02 纠偏）">
            <span
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                color: 'var(--text-muted)',
                padding: '0 5px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 3,
              }}
            >
              <MapIcon size={11} /> 底图
            </span>
            {(
              [
                ['amap_light', '高德中文'],
                ['arcgis_light', '极简浅灰'],
                ['amap_dark', '夜间雷达'],
                ['amap_sat', '卫星影像'],
                ['clean_canvas', '纯净线网'],
              ] as Array<[BasemapStyle, string]>
            ).map(([k, label]) => (
              <button
                key={k}
                className={`region-pill ${basemap === k ? 'active' : ''}`}
                onClick={() => {
                  setUserPickedBasemap(true);
                  setBasemap(k);
                }}
              >
                {label}
              </button>
            ))}
            <button
              className="region-pill"
              onClick={onSwitchToGoogle}
              title="切换为内嵌 Google Maps 底图（支持站点周边商圈 POI 与 Routes 实时驾车对比）"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                borderLeft: '1px solid var(--border-subtle)',
                paddingLeft: 9,
                marginLeft: 2,
                color: '#2563eb',
              }}
            >
              <Globe size={11} /> Google 地图
            </button>
          </div>
        )}
      </div>

      {/* Inline 2026 vs 2035 Rail Commute Estimator (zero Google data on non-Google basemaps per ToS) */}
      <GoogleCommuteComparator
        open={commuteOpen}
        onClose={onToggleCommute}
        hasGoogleKey={false}
        onOpenKeyModal={onSwitchToGoogle}
        googleActionLabel="切至 Google 底图启用实时对比 ↗"
      />

      {/* Bottom-Right Collapsible Legend */}
      <div className={`map-legend ${legendCollapsed ? 'is-collapsed' : ''}`}>
        <div className="legend-title">
          <span>{isMobile && legendCollapsed ? '图例' : '图例 · 949站真实地理图'}</span>
          <button
            className="reset-link"
            style={{ fontSize: 10.5, marginLeft: 8 }}
            onClick={() => {
              setUserToggledLegend(true);
              setLegendCollapsed((v) => !v);
            }}
          >
            {legendCollapsed ? '展开' : '收起'}
          </button>
        </div>
        {!legendCollapsed && (
          <>
            <div className="legend-item">
              <span className="legend-swatch">
                <svg width="28" height="10">
                  <line x1="0" y1="5" x2="28" y2="5" stroke="#10b981" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
              <span>
                <strong>实线</strong> · 现网已开通运营
              </span>
            </div>
            <div className="legend-item">
              <span className="legend-swatch">
                <svg width="28" height="10">
                  <line x1="0" y1="5" x2="28" y2="5" stroke="#f59e0b" strokeWidth="7" opacity="0.28" strokeLinecap="round" />
                  <line x1="0" y1="5" x2="28" y2="5" stroke="#f59e0b" strokeWidth="4" strokeDasharray="8 4" strokeLinecap="round" />
                </svg>
              </span>
              <span>
                <strong>流光虚线</strong> · 2026年底新增/贯通
              </span>
            </div>
            <div className="legend-item">
              <span className="legend-swatch">
                <svg width="28" height="10">
                  <line x1="0" y1="5" x2="28" y2="5" stroke="#8b5cf6" strokeWidth="4" opacity="0.25" strokeLinecap="round" />
                  <line x1="0" y1="5" x2="28" y2="5" stroke="#8b5cf6" strokeWidth="4" strokeDasharray="6 5" strokeLinecap="round" />
                </svg>
              </span>
              <span>
                <strong>规划虚线</strong> · 2035年+远期规划
              </span>
            </div>
            <div className="legend-item">
              <span className="legend-swatch">
                <svg width="28" height="10">
                  <line x1="0" y1="5" x2="28" y2="5" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
                  <line x1="0" y1="5" x2="28" y2="5" stroke="#ffffff" strokeWidth="1.6" strokeDasharray="4 5" />
                </svg>
              </span>
              <span>
                <strong>黑白枕轨</strong> · 粤港澳城际/高铁
              </span>
            </div>
            <div
              style={{
                fontSize: 9.5,
                color: 'var(--text-muted)',
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: 4,
                marginTop: 2,
              }}
            >
              {basemap === 'clean_canvas'
                ? '纯净地理投影模式 (WGS-84) · 放大显示全部非换乘站'
                : `${BASEMAP_TILES[basemap].attribution} · 放大显示全部站名`}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
