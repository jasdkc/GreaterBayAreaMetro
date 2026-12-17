import { useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  Map as GoogleMap,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  ArrowLeft,
  Eye,
  ExternalLink,
  Globe,
  KeyRound,
  Layers,
  Map as MapIcon,
  PanelLeftClose,
  PanelLeftOpen,
  Route as RouteIcon,
  Search,
  Sparkles,
} from 'lucide-react';
import { CITY_META, REGION_PRESETS } from '../data/geography';
import { STATION_MAP, STATIONS } from '../data/stations';
import type {
  FilterState,
  MapMode,
  Station,
  TransitLine,
} from '../types/transit';
import { getSegmentEmphasis, isPhaseVisibleInMode } from '../utils/transitHelpers';
import { type CommuteEndpoints, GoogleCommuteComparator } from './GoogleCommuteComparator';
import type { NearbyPlaceItem } from './GoogleStationPlaces';
import type { GeoCameraTarget } from './VectorMapCanvas';

interface GoogleMapsCanvasProps {
  apiKey: string;
  onOpenKeyModal: () => void;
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
  nearbyPlaces: NearbyPlaceItem[];
  focusedPlace: NearbyPlaceItem | null;
  commuteOpen: boolean;
  onToggleCommute: () => void;
  onSwitchToLeaflet: () => void;
}

type GoogleMapTypeId = 'roadmap' | 'satellite' | 'hybrid' | 'terrain';

/**
 * Inner overlay manager that draws GBA transit lines as native `google.maps.Polyline`
 * instances stored strictly in `useRef` (never `useState`, per GMP React Guardrail #6)
 * and handles camera bounds/center animations cleanly.
 */
function GoogleTransitPolylinesLayer({
  allLines,
  filteredLineIds,
  hasActiveSearchOrFilter,
  mapMode,
  filters,
  selectedLineId,
  selectedSegmentId,
  isolatedLineId,
  hoveredLineId,
  onSelectLine,
  onHoverLine,
  cameraTarget,
  focusedPlace,
}: Pick<
  GoogleMapsCanvasProps,
  | 'allLines'
  | 'filteredLineIds'
  | 'hasActiveSearchOrFilter'
  | 'mapMode'
  | 'filters'
  | 'selectedLineId'
  | 'selectedSegmentId'
  | 'isolatedLineId'
  | 'hoveredLineId'
  | 'onSelectLine'
  | 'onHoverLine'
  | 'cameraTarget'
  | 'focusedPlace'
>) {
  const map = useMap();
  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const onSelectLineRef = useRef(onSelectLine);
  const onHoverLineRef = useRef(onHoverLine);
  useEffect(() => {
    onSelectLineRef.current = onSelectLine;
    onHoverLineRef.current = onHoverLine;
  });

  // Sync camera bounds / point focus on Google Map
  useEffect(() => {
    if (!map || !cameraTarget) return;
    if (cameraTarget.type === 'bounds' && cameraTarget.bounds) {
      const [[s, w], [n, e]] = cameraTarget.bounds;
      map.fitBounds(
        { south: s, west: w, north: n, east: e },
        { top: 120, right: 40, bottom: 50, left: 40 }
      );
    } else if (
      cameraTarget.type === 'point' &&
      cameraTarget.lat !== undefined &&
      cameraTarget.lng !== undefined
    ) {
      map.panTo({ lat: cameraTarget.lat, lng: cameraTarget.lng });
      map.setZoom(Math.round(cameraTarget.zoom ?? 14));
    }
  }, [map, cameraTarget]);

  // Pan cleanly when user clicks a Google Places nearby POI card
  const focusedPlaceLat = focusedPlace?.lat ?? null;
  const focusedPlaceLng = focusedPlace?.lng ?? null;
  useEffect(() => {
    if (!map || focusedPlaceLat === null || focusedPlaceLng === null) return;
    map.panTo({ lat: focusedPlaceLat, lng: focusedPlaceLng });
    if ((map.getZoom() ?? 10) < 15) map.setZoom(15);
  }, [map, focusedPlaceLat, focusedPlaceLng]);

  // Draw native Google Polylines for all visible GBA segments
  useEffect(() => {
    if (!map || typeof google === 'undefined' || !google.maps?.Polyline) return;

    // Cleanup old polylines
    polylinesRef.current.forEach((p) => p.setMap(null));
    polylinesRef.current = [];

    const created: google.maps.Polyline[] = [];

    for (const line of allLines) {
      if (isolatedLineId && line.id !== isolatedLineId) continue;

      const matchesFilter = !hasActiveSearchOrFilter || filteredLineIds.has(line.id);

      for (const seg of line.segments) {
        if (!isPhaseVisibleInMode(seg.phase, mapMode, filters)) continue;

        const pts = (seg.isLoop ? [...seg.stationIds, seg.stationIds[0]] : seg.stationIds)
          .map((sid) => STATION_MAP[sid])
          .filter(Boolean)
          .map((st) => ({ lat: st.lat, lng: st.lng }));
        if (pts.length < 2) continue;

        const baseEmphasis = getSegmentEmphasis(seg.phase, mapMode);
        const isHovered = hoveredLineId === line.id;
        const isSelected =
          selectedLineId === line.id && (!selectedSegmentId || selectedSegmentId === seg.id);
        const isBoosted = isHovered || isSelected;
        const isMuted = (!isolatedLineId && !matchesFilter) || (!isBoosted && baseEmphasis === 'muted');

        const isNew2026 = seg.phase === 'new_2026';
        const isPlanned2035 = seg.phase === 'planned_2035';

        const strokeColor = isMuted ? '#94a3b8' : line.color;
        const strokeWeight = isBoosted ? 6.5 : baseEmphasis === 'spotlight' ? 5 : isMuted ? 2.5 : 4;
        const strokeOpacity = isMuted ? 0.35 : isNew2026 || isPlanned2035 ? 0.25 : 0.92;
        const zIndex = isHovered ? 35 : isSelected ? 30 : baseEmphasis === 'spotlight' ? 20 : isMuted ? 5 : 12;

        // Dashed symbol sequence for 2026 / 2035 planned lines
        const dashedIcons: google.maps.IconSequence[] | undefined =
          !isMuted && (isNew2026 || isPlanned2035)
            ? [
                {
                  icon: {
                    path: 'M 0,-1 0,1',
                    strokeOpacity: 1,
                    strokeColor: isNew2026 ? '#f59e0b' : line.color,
                    strokeWeight: strokeWeight,
                    scale: 3.2,
                  },
                  offset: '0',
                  repeat: isNew2026 ? '16px' : '18px',
                },
              ]
            : undefined;

        const poly = new google.maps.Polyline({
          path: pts,
          geodesic: false,
          strokeColor,
          strokeOpacity,
          strokeWeight,
          icons: dashedIcons,
          zIndex,
          clickable: true,
          map,
        });

        poly.addListener('mouseover', () => onHoverLineRef.current(line.id));
        poly.addListener('mouseout', () => onHoverLineRef.current(null));
        poly.addListener('click', () => onSelectLineRef.current(line.id, seg.id));
        created.push(poly);
      }
    }

    polylinesRef.current = created;

    return () => {
      created.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, [
    map,
    allLines,
    filteredLineIds,
    hasActiveSearchOrFilter,
    mapMode,
    filters,
    selectedLineId,
    selectedSegmentId,
    isolatedLineId,
    hoveredLineId,
  ]);

  return null;
}

/**
 * Native Google Maps Platform interactive canvas using `@vis.gl/react-google-maps`
 * with `AdvancedMarker`, Places API (New) POI markers, and Routes API comparator.
 */
export function GoogleMapsCanvas(props: GoogleMapsCanvasProps) {
  const {
    apiKey,
    onOpenKeyModal,
    allLines,
    mapMode,
    onChangeMapMode,
    filters,
    onChangeFilters,
    selectedLineId,
    isolatedLineId,
    selectedStationId,
    onSelectStation,
    onExitIsolate,
    sidebarCollapsed,
    onToggleSidebar,
    activeRegionId,
    onSelectRegion,
    theme,
    isMobile,
    nearbyPlaces,
    focusedPlace,
    commuteOpen,
    onToggleCommute,
    onSwitchToLeaflet,
  } = props;

  const [mapTypeId, setMapTypeId] = useState<GoogleMapTypeId>('roadmap');
  const [mobileBasemapOpen, setMobileBasemapOpen] = useState(false);
  const [commuteEndpoints, setCommuteEndpoints] = useState<CommuteEndpoints | null>(null);

  // Markers to render via AdvancedMarkerElement (kept focused for ultra-smooth DOM performance):
  // - Mega hubs (always)
  // - All stations of the currently selected / isolated line
  // - The currently selected station
  const visibleMarkers = useMemo(() => {
    const mapById: Record<string, Station> = {};

    if (isolatedLineId) {
      const line = allLines.find((l) => l.id === isolatedLineId);
      if (line) {
        for (const seg of line.segments) {
          if (!isPhaseVisibleInMode(seg.phase, mapMode, filters)) continue;
          for (const sid of seg.stationIds) {
            if (STATION_MAP[sid]) mapById[sid] = STATION_MAP[sid];
          }
        }
      }
    } else {
      for (const st of STATIONS) {
        if (st.tier === 'mega' && isPhaseVisibleInMode(st.phase, mapMode, filters)) {
          mapById[st.id] = st;
        }
      }
      if (selectedLineId) {
        const line = allLines.find((l) => l.id === selectedLineId);
        if (line) {
          for (const seg of line.segments) {
            if (!isPhaseVisibleInMode(seg.phase, mapMode, filters)) continue;
            for (const sid of seg.stationIds) {
              if (STATION_MAP[sid]) mapById[sid] = STATION_MAP[sid];
            }
          }
        }
      }
    }

    if (selectedStationId && STATION_MAP[selectedStationId]) {
      mapById[selectedStationId] = STATION_MAP[selectedStationId];
    }

    return Object.values(mapById);
  }, [allLines, isolatedLineId, selectedLineId, selectedStationId, mapMode, filters]);

  // Empty-Key Onboarding State (graceful, clear, never shows a broken Google error tile!)
  if (!apiKey) {
    return (
      <div className="map-stage" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: isMobile ? 12 : 24 }}>
        {!isMobile && (
          <button
            className="sidebar-toggle-fab"
            onClick={onToggleSidebar}
            title={sidebarCollapsed ? '展开分类检索面板' : '收起左侧面板'}
          >
            {sidebarCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </button>
        )}

        {!commuteOpen && (
          <div className="gmp-empty-card">
            <div className="brand-icon" style={{ width: 48, height: 48, borderRadius: 14, margin: '0 auto 14px' }}>
              <KeyRound size={24} />
            </div>
            <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8 }}>
              启用内嵌 Google 地图底图
            </h2>
            <p style={{ fontSize: 13, lineHeight: 1.65, color: 'var(--text-secondary)', marginBottom: 16 }}>
              当前已切至 <strong>Google Maps</strong> 底图模式（基于官方 <code>@vis.gl/react-google-maps</code>），配置密钥后可直接使用以下 3 项原生能力：
            </p>
            <ul className="gmp-feature-list">
              <li>
                <strong>① Google Maps 原生交互底图</strong>（标准 / 卫星 / 混合 / 地形 + 81条大湾区轨交与差异透视 + AdvancedMarker）
              </li>
              <li>
                <strong>② 站点周边 POI 检索（Places API New）</strong>：选中任意站点实时探索周边商圈、餐饮、公园与 Google 评分
              </li>
              <li>
                <strong>③ 跨城通勤耗时对比（Routes API）</strong>：实测当前驾车/公交耗时与道路轨迹，对比 2026 / 2035+ 规划轨交提速
              </li>
            </ul>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 18, flexWrap: 'wrap' }}>
              <button className="icon-btn primary" style={{ height: 36, padding: '0 14px' }} onClick={onOpenKeyModal}>
                <KeyRound size={14} /> 输入 API Key / Maps Demo Key
              </button>
              <button
                className="icon-btn"
                style={{ height: 36, padding: '0 13px' }}
                onClick={onSwitchToLeaflet}
              >
                <ArrowLeft size={14} /> 返回高德中文底图
              </button>
              <button
                className="icon-btn"
                style={{ height: 36, padding: '0 13px' }}
                onClick={onToggleCommute}
              >
                <RouteIcon size={14} /> 2026 / 2035 轨交耗时对比
              </button>
              <a
                className="icon-btn"
                style={{ height: 36, padding: '0 13px', textDecoration: 'none' }}
                href="https://mapsplatform.google.com/maps-demo-key?utm_campaign=gmp_git_agentskills_v1"
                target="_blank"
                rel="noreferrer"
              >
                免费领取 Maps Demo Key <ExternalLink size={13} />
              </a>
            </div>
            <p style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 14 }}>
              提示：也可以在项目根目录创建 <code>.env</code> 文件并填入 <code>VITE_GOOGLE_MAPS_API_KEY=...</code> 后重启服务。
            </p>
          </div>
        )}

        {/* Allow previewing the 2026 vs 2035 rail estimator even before entering a Google Key */}
        <GoogleCommuteComparator
          open={commuteOpen}
          onClose={onToggleCommute}
          hasGoogleKey={false}
          onOpenKeyModal={onOpenKeyModal}
        />
      </div>
    );
  }

  const originSt = commuteEndpoints ? STATION_MAP[commuteEndpoints.originId] : null;
  const destSt = commuteEndpoints ? STATION_MAP[commuteEndpoints.destId] : null;

  return (
    <div className="map-stage">
      {/* Sidebar Toggle FAB (desktop only; mobile uses integrated Search pill) */}
      {!isMobile && (
        <button
          className="sidebar-toggle-fab"
          onClick={onToggleSidebar}
          title={sidebarCollapsed ? '展开分类检索面板' : '收起左侧面板'}
        >
          {sidebarCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
        </button>
      )}

      {/* Top Floating Mode & Diff Control Dock */}
      {isMobile ? (
        <div className="mobile-map-dock">
          <div className="mobile-pill-strip">
            <button className="m-pill m-pill-search" onClick={onToggleSidebar}>
              <Search size={13} /> 搜站/筛选
            </button>
            <button
              className={`m-pill ${commuteOpen ? 'active' : ''}`}
              onClick={onToggleCommute}
            >
              <RouteIcon size={12} /> 跨城耗时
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
              →2026差异
            </button>
            <button
              className={`m-pill ${mapMode === 'diff_2026_to_2035' ? 'active-diff-2035' : ''}`}
              onClick={() => onChangeMapMode('diff_2026_to_2035')}
            >
              →2035规划
            </button>
            <button
              className={`m-pill ${mapMode === 'timeline_gz_now' ? 'active' : ''}`}
              onClick={() => onChangeMapMode('timeline_gz_now')}
            >
              ①现状
            </button>
            <button
              className={`m-pill ${mapMode === 'timeline_gba_2026' ? 'active' : ''}`}
              onClick={() => onChangeMapMode('timeline_gba_2026')}
            >
              ②2026
            </button>
            <button
              className={`m-pill ${mapMode === 'timeline_gba_2035' ? 'active' : ''}`}
              onClick={() => onChangeMapMode('timeline_gba_2035')}
            >
              ③2035+
            </button>
            <button className="m-pill" onClick={onOpenKeyModal}>
              <KeyRound size={12} /> Key
            </button>
          </div>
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
          {isolatedLineId && (
            <div className="mobile-solo-bar">
              <span>独显：{allLines.find((l) => l.id === isolatedLineId)?.shortName}</span>
              <button className="icon-btn primary" style={{ height: 24, padding: '0 8px', fontSize: 11 }} onClick={onExitIsolate}>
                恢复全网
              </button>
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

          <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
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
            </div>

            <button
              className={`icon-btn ${commuteOpen ? 'primary' : ''}`}
              style={{ pointerEvents: 'auto', height: 32 }}
              onClick={onToggleCommute}
            >
              <RouteIcon size={14} /> 跨城耗时对比
            </button>

            <button
              className="icon-btn"
              style={{ pointerEvents: 'auto', height: 32 }}
              onClick={onOpenKeyModal}
              title="管理 Google Maps API Key"
            >
              <KeyRound size={13} /> Key
            </button>
          </div>
        </div>

        <div className="mode-dock-row">
          {isolatedLineId ? (
            <div
              className="mode-banner-hint"
              style={{ borderColor: 'var(--accent-primary)', color: 'var(--text-primary)', fontWeight: 650 }}
            >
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
                <span className="kpi-dot" style={{ background: '#10b981' }} /> ① 广州现网
              </label>
              <label className="layer-toggle">
                <input
                  type="checkbox"
                  checked={filters.showGbaExistingLayer}
                  onChange={(e) => onChangeFilters({ showGbaExistingLayer: e.target.checked })}
                />
                <span className="kpi-dot" style={{ background: '#0ea5e9' }} /> 湾区既有
              </label>
              <label className="layer-toggle">
                <input
                  type="checkbox"
                  checked={filters.showNew2026Layer}
                  onChange={(e) => onChangeFilters({ showNew2026Layer: e.target.checked })}
                />
                <span className="kpi-dot" style={{ background: '#f59e0b' }} /> 2026新增
              </label>
              <label className="layer-toggle">
                <input
                  type="checkbox"
                  checked={filters.showPlanned2035Layer}
                  onChange={(e) => onChangeFilters({ showPlanned2035Layer: e.target.checked })}
                />
                <span className="kpi-dot" style={{ background: '#8b5cf6' }} /> 2035规划
              </label>
            </div>
          ) : null}
        </div>
      </div>
      )}

      {/* Official @vis.gl/react-google-maps Map Container (explicit 100% height per CF2!) */}
      <div style={{ width: '100%', height: '100%', position: 'relative' }}>
        <GoogleMap
          id="gba-google-map"
          style={{ width: '100%', height: '100%' }}
          defaultCenter={{ lat: 22.88, lng: 113.52 }}
          defaultZoom={9}
          mapId="DEMO_MAP_ID"
          mapTypeId={mapTypeId}
          colorScheme={theme === 'dark' ? 'DARK' : 'LIGHT'}
          gestureHandling="greedy"
          disableDefaultUI={false}
          streetViewControl={false}
          fullscreenControl={false}
          mapTypeControl={false}
          internalUsageAttributionIds={['gmp_git_agentskills_v1']}
          onClick={() => {
            props.onSelectLine(null, null);
            onSelectStation(null);
          }}
        >
          <GoogleTransitPolylinesLayer
            allLines={props.allLines}
            filteredLineIds={props.filteredLineIds}
            hasActiveSearchOrFilter={props.hasActiveSearchOrFilter}
            mapMode={props.mapMode}
            filters={props.filters}
            selectedLineId={props.selectedLineId}
            selectedSegmentId={props.selectedSegmentId}
            isolatedLineId={props.isolatedLineId}
            hoveredLineId={props.hoveredLineId}
            onSelectLine={props.onSelectLine}
            onHoverLine={props.onHoverLine}
            cameraTarget={props.cameraTarget}
            focusedPlace={props.focusedPlace}
          />

          {/* Modern AdvancedMarkerElement pins for key hubs & selected line stations */}
          {visibleMarkers.map((st) => {
            const isSel = selectedStationId === st.id;
            const cityColor = CITY_META[st.city].color;
            return (
              <AdvancedMarker
                key={st.id}
                position={{ lat: st.lat, lng: st.lng }}
                title={st.name}
                zIndex={isSel ? 50 : st.tier === 'mega' ? 25 : 15}
                onClick={() => onSelectStation(st.id)}
              >
                <div className={`gmp-station-pin ${isSel ? 'selected' : ''}`}>
                  <span
                    className="gmp-station-dot"
                    style={{
                      borderColor: isSel ? '#2563eb' : cityColor,
                      width: isSel ? 13 : st.tier === 'mega' ? 10 : 8,
                      height: isSel ? 13 : st.tier === 'mega' ? 10 : 8,
                    }}
                  />
                  {(isSel || st.tier === 'mega' || Boolean(isolatedLineId)) && (
                    <span className="gmp-station-label">{st.name}</span>
                  )}
                </div>
              </AdvancedMarker>
            );
          })}

          {/* Google Places API (New) Nearby POI Markers */}
          {nearbyPlaces.map((p) => {
            const isFocused = focusedPlace?.id === p.id;
            return (
              <AdvancedMarker
                key={p.id}
                position={{ lat: p.lat, lng: p.lng }}
                title={`${p.name}${p.rating ? ` ★${p.rating}` : ''}`}
                zIndex={isFocused ? 60 : 40}
              >
                <div className={`gmp-poi-pin ${isFocused ? 'focused' : ''}`}>
                  <span>{p.name}</span>
                  {p.rating ? <span style={{ color: '#fbbf24', marginLeft: 3 }}>★{p.rating.toFixed(1)}</span> : null}
                </div>
              </AdvancedMarker>
            );
          })}

          {/* Commute Comparator Origin / Destination Pins */}
          {originSt && (
            <AdvancedMarker
              position={{ lat: originSt.lat, lng: originSt.lng }}
              title={`起点：${originSt.name}`}
              zIndex={70}
            >
              <div className="gmp-route-pin origin">起 · {originSt.name}</div>
            </AdvancedMarker>
          )}
          {destSt && (
            <AdvancedMarker
              position={{ lat: destSt.lat, lng: destSt.lng }}
              title={`终点：${destSt.name}`}
              zIndex={70}
            >
              <div className="gmp-route-pin dest">终 · {destSt.name}</div>
            </AdvancedMarker>
          )}
        </GoogleMap>

        {/* Floating Commute Comparator (inside APIProvider + map context so useMapsLibrary('routes') works!) */}
        <GoogleCommuteComparator
          open={commuteOpen}
          onClose={onToggleCommute}
          hasGoogleKey={Boolean(apiKey)}
          onOpenKeyModal={onOpenKeyModal}
          onEndpointsChange={setCommuteEndpoints}
        />

        {/* Bottom-Left Unified Basemap Switcher (compact popover on mobile!) */}
        <div className="bottom-left-dock">
          {isMobile ? (
            <div style={{ position: 'relative' }}>
              {mobileBasemapOpen && (
                <div className="mobile-basemap-popover">
                  {(
                    [
                      ['roadmap', 'Google 标准'],
                      ['satellite', 'Google 卫星'],
                      ['hybrid', 'Google 混合'],
                      ['terrain', 'Google 地形'],
                    ] as Array<[GoogleMapTypeId, string]>
                  ).map(([k, label]) => (
                    <button
                      key={k}
                      className={`region-pill ${mapTypeId === k ? 'active' : ''}`}
                      style={{ textAlign: 'left', width: '100%', padding: '6px 10px' }}
                      onClick={() => {
                        setMapTypeId(k);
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
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                    }}
                    onClick={() => {
                      setMobileBasemapOpen(false);
                      onSwitchToLeaflet();
                    }}
                  >
                    <ArrowLeft size={12} /> 切回高德底图
                  </button>
                </div>
              )}
              <button
                className="basemap-dock"
                style={{ cursor: 'pointer', padding: '7px 11px', fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}
                onClick={() => setMobileBasemapOpen((v) => !v)}
              >
                <Globe size={13} color="#2563eb" />
                <span>
                  {mapTypeId === 'roadmap'
                    ? 'Google 地图'
                    : mapTypeId === 'satellite'
                      ? 'Google 卫星'
                      : mapTypeId === 'hybrid'
                        ? 'Google 混合'
                        : 'Google 地形'}
                </span>
              </button>
            </div>
          ) : (
            <div className="basemap-dock">
              <button
                className="region-pill"
                onClick={onSwitchToLeaflet}
                title="切回高德中文 / 极简浅灰 / 夜间雷达等本地矢量底图"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  borderRight: '1px solid var(--border-subtle)',
                  paddingRight: 9,
                  marginRight: 2,
                }}
              >
                <ArrowLeft size={11} /> 高德/矢量底图
              </button>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  color: '#2563eb',
                  padding: '0 4px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 3,
                }}
              >
                <MapIcon size={11} /> Google
              </span>
              {(
                [
                  ['roadmap', '标准街道'],
                  ['satellite', '卫星影像'],
                  ['hybrid', '混合路网'],
                  ['terrain', '地形图'],
                ] as Array<[GoogleMapTypeId, string]>
              ).map(([k, label]) => (
                <button
                  key={k}
                  className={`region-pill ${mapTypeId === k ? 'active' : ''}`}
                  onClick={() => setMapTypeId(k)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Top-level wrapper that provides the `@vis.gl/react-google-maps` `<APIProvider>` context
 * so both `GoogleMapsCanvas`, `GoogleCommuteComparator`, and `GoogleStationPlaces` inside
 * `DetailDrawer` share a single Maps JavaScript API session.
 */
export function GoogleMapsWorkspaceProvider({
  apiKey,
  children,
}: {
  apiKey: string;
  children: React.ReactNode;
}) {
  if (!apiKey) return <>{children}</>;
  return (
    <APIProvider
      apiKey={apiKey}
      language="zh-CN"
      region="HK"
      libraries={['maps', 'marker', 'places', 'routes', 'core']}
    >
      {children}
    </APIProvider>
  );
}
