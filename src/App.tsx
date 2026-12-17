import { useEffect, useMemo, useRef, useState } from 'react';
import { DetailDrawer } from './components/DetailDrawer';
import { DiffMatrixView } from './components/DiffMatrixView';
import { FilterSidebar } from './components/FilterSidebar';
import { GoogleKeyModal } from './components/GoogleKeyModal';
import {
  GoogleMapsCanvas,
  GoogleMapsWorkspaceProvider,
} from './components/GoogleMapsCanvas';
import type { NearbyPlaceItem } from './components/GoogleStationPlaces';
import { OriginalMapsCompare } from './components/OriginalMapsCompare';
import { TopBar } from './components/TopBar';
import { type GeoCameraTarget, VectorMapCanvas } from './components/VectorMapCanvas';
import { useIsMobile } from './hooks/useIsMobile';
import { REGION_PRESETS } from './data/geography';
import { TRANSIT_LINES } from './data/lines';
import { STATION_MAP } from './data/stations';
import type { AppView, FilterState, MapMode, Station, TransitLine } from './types/transit';
import {
  computeNetworkStats,
  filterTransitLines,
  getLineGeoBounds,
  getLinePhases,
  searchStations,
} from './utils/transitHelpers';

const INITIAL_FILTERS: FilterState = {
  search: '',
  phaseFilter: 'all',
  cityFilter: 'all',
  systemFilter: 'all',
  changeFilter: 'all',
  showGzCurrentLayer: true,
  showGbaExistingLayer: true,
  showNew2026Layer: true,
  showPlanned2035Layer: true,
  onlyNewOpenedIn2026Diff: false,
};

const STORAGE_GMP_KEY = 'gba_transit_google_maps_api_key';

export function App() {
  const isMobile = useIsMobile(768);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeView, setActiveView] = useState<AppView>('vector');
  const [mapEngine, setMapEngine] = useState<'leaflet' | 'google'>('leaflet');
  const [mapMode, setMapMode] = useState<MapMode>('diff_all_layered');
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  // Sync default sidebar collapsed state when crossing mobile/desktop breakpoint
  useEffect(() => {
    setSidebarCollapsed(isMobile);
  }, [isMobile]);

  const [selectedLineId, setSelectedLineId] = useState<string | null>(null);
  const [selectedSegmentId, setSelectedSegmentId] = useState<string | null>(null);
  const [isolatedLineId, setIsolatedLineId] = useState<string | null>(null);
  const [selectedStationId, setSelectedStationId] = useState<string | null>(null);
  const [hoveredLineId, setHoveredLineId] = useState<string | null>(null);

  // Google Maps Platform key (from .env VITE_GOOGLE_MAPS_API_KEY or user localStorage)
  const envKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';
  const [storedKey, setStoredKey] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_GMP_KEY) || '';
    } catch {
      return '';
    }
  });
  const googleApiKey = storedKey || envKey;
  const [keyModalOpen, setKeyModalOpen] = useState(false);

  // Google Places & Routes states
  const [nearbyPlaces, setNearbyPlaces] = useState<NearbyPlaceItem[]>([]);
  const [focusedPlace, setFocusedPlace] = useState<NearbyPlaceItem | null>(null);
  const [commuteOpen, setCommuteOpen] = useState(false);

  const cameraNonceRef = useRef(1);
  const [cameraTarget, setCameraTarget] = useState<GeoCameraTarget | null>(null);
  const [activeRegionId, setActiveRegionId] = useState<string>('all');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Clear stale POI markers whenever selected station changes or leaves Google basemap
  useEffect(() => {
    if (!selectedStationId || activeView !== 'vector' || mapEngine !== 'google') {
      setNearbyPlaces([]);
      setFocusedPlace(null);
    }
  }, [selectedStationId, activeView, mapEngine]);

  const handleSaveGoogleKey = (key: string) => {
    setStoredKey(key);
    try {
      localStorage.setItem(STORAGE_GMP_KEY, key);
    } catch {
      // ignore
    }
  };

  const handleClearGoogleKey = () => {
    setStoredKey('');
    try {
      localStorage.removeItem(STORAGE_GMP_KEY);
    } catch {
      // ignore
    }
  };

  const stats = useMemo(() => computeNetworkStats(TRANSIT_LINES), []);

  const filteredLines = useMemo(
    () => filterTransitLines(TRANSIT_LINES, filters),
    [filters]
  );

  const filteredLineIds = useMemo(
    () => new Set(filteredLines.map((l) => l.id)),
    [filteredLines]
  );

  const hasActiveSearchOrFilter =
    filters.search.trim() !== '' ||
    filters.phaseFilter !== 'all' ||
    filters.cityFilter !== 'all' ||
    filters.systemFilter !== 'all' ||
    filters.changeFilter !== 'all';

  const stationHits = useMemo(
    () => searchStations(filters.search),
    [filters.search]
  );

  const selectedLine = useMemo(
    () => TRANSIT_LINES.find((l) => l.id === selectedLineId) ?? null,
    [selectedLineId]
  );

  const selectedStation = useMemo(
    () => (selectedStationId ? STATION_MAP[selectedStationId] ?? null : null),
    [selectedStationId]
  );

  const handleChangeFilters = (next: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...next }));
  };

  const handleResetFilters = () => {
    setFilters((prev) => ({
      ...INITIAL_FILTERS,
      showGzCurrentLayer: prev.showGzCurrentLayer,
      showGbaExistingLayer: prev.showGbaExistingLayer,
      showNew2026Layer: prev.showNew2026Layer,
      showPlanned2035Layer: prev.showPlanned2035Layer,
      onlyNewOpenedIn2026Diff: prev.onlyNewOpenedIn2026Diff,
    }));
  };

  const handleSelectRegion = (regionId: string) => {
    const preset = REGION_PRESETS.find((r) => r.id === regionId);
    if (!preset) return;
    setActiveRegionId(regionId);
    cameraNonceRef.current += 1;
    setCameraTarget({
      type: 'bounds',
      bounds: preset.bounds,
      nonce: cameraNonceRef.current,
    });
  };

  const handleChangeMapMode = (nextMode: MapMode) => {
    setMapMode(nextMode);
    if (nextMode === 'timeline_gz_now') {
      handleSelectRegion('gz_fs');
    } else if (activeRegionId === 'gz_fs' && nextMode !== 'diff_now_to_2026') {
      handleSelectRegion('all');
    }
  };

  const zoomToLine = (line: TransitLine) => {
    setActiveRegionId('');
    cameraNonceRef.current += 1;
    setCameraTarget({
      type: 'bounds',
      bounds: getLineGeoBounds(line),
      nonce: cameraNonceRef.current,
    });
  };

  const zoomToStation = (station: Station) => {
    setActiveRegionId('');
    cameraNonceRef.current += 1;
    setCameraTarget({
      type: 'point',
      lat: station.lat,
      lng: station.lng,
      zoom: 13.5,
      nonce: cameraNonceRef.current,
    });
  };

  const ensureLineVisibleInMode = (line: TransitLine) => {
    const phases = getLinePhases(line);
    if (mapMode === 'timeline_gz_now' && !phases.has('current_gz')) {
      setMapMode(phases.has('planned_2035') ? 'diff_2026_to_2035' : 'timeline_gba_2026');
    } else if (
      (mapMode === 'timeline_gba_2026' || mapMode === 'diff_now_to_2026') &&
      !phases.has('current_gz') &&
      !phases.has('gba_existing_2026') &&
      !phases.has('new_2026')
    ) {
      setMapMode('diff_2026_to_2035');
    }
  };

  const handleSelectLine = (
    lineId: string | null,
    segmentId: string | null = null,
    autoZoom = true,
    allowToggleIsolate = false
  ) => {
    if (!lineId) {
      setSelectedLineId(null);
      setSelectedSegmentId(null);
      setIsolatedLineId(null);
      return;
    }

    if (allowToggleIsolate && lineId === selectedLineId) {
      setIsolatedLineId((prev) => (prev === lineId ? null : lineId));
      return;
    }

    setSelectedLineId(lineId);
    setSelectedSegmentId(segmentId);
    setIsolatedLineId(null);
    setSelectedStationId(null);
    const line = TRANSIT_LINES.find((l) => l.id === lineId);
    if (line) {
      ensureLineVisibleInMode(line);
      if (autoZoom) zoomToLine(line);
    }
  };

  const handleSelectStation = (stationId: string | null, autoZoom = true) => {
    setSelectedStationId(stationId);
    if (stationId) {
      setSelectedLineId(null);
      setSelectedSegmentId(null);
      setIsolatedLineId(null);
      const st = STATION_MAP[stationId];
      if (st) {
        if (mapMode === 'timeline_gz_now' && st.phase !== 'current_gz') {
          setMapMode(st.phase === 'planned_2035' ? 'timeline_gba_2035' : 'timeline_gba_2026');
        }
        if (autoZoom) zoomToStation(st);
      }
    }
  };

  const handleJumpToLineFromMatrix = (
    lineId: string,
    segmentId: string,
    preferredMode: MapMode
  ) => {
    setActiveView('vector');
    setMapMode(preferredMode);
    setSelectedStationId(null);
    setSelectedLineId(lineId);
    setSelectedSegmentId(segmentId);
    setIsolatedLineId(null);
    const line = TRANSIT_LINES.find((l) => l.id === lineId);
    if (line) {
      setTimeout(() => zoomToLine(line), 120);
    }
  };

  const renderSharedSidebar = () => (
    <FilterSidebar
      collapsed={sidebarCollapsed}
      onCloseMobile={isMobile ? () => setSidebarCollapsed(true) : undefined}
      filters={filters}
      onChangeFilters={handleChangeFilters}
      onResetFilters={handleResetFilters}
      filteredLines={filteredLines}
      totalLinesCount={TRANSIT_LINES.length}
      stationHits={stationHits}
      selectedLineId={selectedLineId}
      hoveredLineId={hoveredLineId}
      onSelectLine={(id) => {
        handleSelectLine(id, null, true, true);
        if (isMobile) setSidebarCollapsed(true);
      }}
      onHoverLine={setHoveredLineId}
      onSelectStation={(sid) => {
        handleSelectStation(sid, true);
        if (isMobile) setSidebarCollapsed(true);
      }}
    />
  );

  const renderSharedDrawer = (isGoogleMode: boolean) => (
    <DetailDrawer
      selectedLine={selectedLine}
      selectedSegmentId={selectedSegmentId}
      isLineIsolated={Boolean(selectedLineId && isolatedLineId === selectedLineId)}
      onToggleIsolateLine={() => {
        if (!selectedLineId) return;
        setIsolatedLineId((prev) => (prev === selectedLineId ? null : selectedLineId));
      }}
      selectedStation={selectedStation}
      onClose={() => {
        setSelectedLineId(null);
        setSelectedSegmentId(null);
        setIsolatedLineId(null);
        setSelectedStationId(null);
      }}
      onSelectLine={(id, segId) => handleSelectLine(id, segId ?? null, true, false)}
      onSelectSegment={setSelectedSegmentId}
      onSelectStation={(sid) => handleSelectStation(sid, true)}
      onZoomToLine={zoomToLine}
      onZoomToStation={zoomToStation}
      isGoogleMode={isGoogleMode}
      hasGoogleKey={Boolean(googleApiKey)}
      onSwitchToGoogleMode={() => setMapEngine('google')}
      onOpenGoogleKeyModal={() => setKeyModalOpen(true)}
      onPlacesChange={setNearbyPlaces}
      onFocusPlace={setFocusedPlace}
    />
  );

  return (
    <div className="app-shell">
      <TopBar
        activeView={activeView}
        onChangeView={setActiveView}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        stats={stats}
      />

      {activeView === 'vector' && mapEngine === 'leaflet' && (
        <div className="workspace-body">
          {renderSharedSidebar()}

          <VectorMapCanvas
            allLines={TRANSIT_LINES}
            filteredLineIds={filteredLineIds}
            hasActiveSearchOrFilter={hasActiveSearchOrFilter}
            mapMode={mapMode}
            onChangeMapMode={handleChangeMapMode}
            filters={filters}
            onChangeFilters={handleChangeFilters}
            selectedLineId={selectedLineId}
            selectedSegmentId={selectedSegmentId}
            isolatedLineId={isolatedLineId}
            selectedStationId={selectedStationId}
            hoveredLineId={hoveredLineId}
            onSelectLine={(id, segId) => handleSelectLine(id, segId ?? null, false, true)}
            onExitIsolate={() => setIsolatedLineId(null)}
            onSelectStation={(sid) => handleSelectStation(sid, false)}
            onHoverLine={setHoveredLineId}
            sidebarCollapsed={sidebarCollapsed}
            onToggleSidebar={() => setSidebarCollapsed((c) => !c)}
            cameraTarget={cameraTarget}
            activeRegionId={activeRegionId}
            onSelectRegion={handleSelectRegion}
            theme={theme}
            isMobile={isMobile}
            onSwitchToGoogle={() => setMapEngine('google')}
            commuteOpen={commuteOpen}
            onToggleCommute={() => setCommuteOpen((v) => !v)}
          />

          {renderSharedDrawer(false)}
        </div>
      )}

      {activeView === 'vector' && mapEngine === 'google' && (
        <GoogleMapsWorkspaceProvider apiKey={googleApiKey}>
          <div className="workspace-body">
            {renderSharedSidebar()}

            <GoogleMapsCanvas
              apiKey={googleApiKey}
              onOpenKeyModal={() => setKeyModalOpen(true)}
              allLines={TRANSIT_LINES}
              filteredLineIds={filteredLineIds}
              hasActiveSearchOrFilter={hasActiveSearchOrFilter}
              mapMode={mapMode}
              onChangeMapMode={handleChangeMapMode}
              filters={filters}
              onChangeFilters={handleChangeFilters}
              selectedLineId={selectedLineId}
              selectedSegmentId={selectedSegmentId}
              isolatedLineId={isolatedLineId}
              selectedStationId={selectedStationId}
              hoveredLineId={hoveredLineId}
              onSelectLine={(id, segId) => handleSelectLine(id, segId ?? null, false, true)}
              onExitIsolate={() => setIsolatedLineId(null)}
              onSelectStation={(sid) => handleSelectStation(sid, false)}
              onHoverLine={setHoveredLineId}
              sidebarCollapsed={sidebarCollapsed}
              onToggleSidebar={() => setSidebarCollapsed((c) => !c)}
              cameraTarget={cameraTarget}
              activeRegionId={activeRegionId}
              onSelectRegion={handleSelectRegion}
              theme={theme}
              isMobile={isMobile}
              nearbyPlaces={nearbyPlaces}
              focusedPlace={focusedPlace}
              commuteOpen={commuteOpen}
              onToggleCommute={() => setCommuteOpen((v) => !v)}
              onSwitchToLeaflet={() => setMapEngine('leaflet')}
            />

            {renderSharedDrawer(true)}
          </div>
        </GoogleMapsWorkspaceProvider>
      )}

      {activeView === 'matrix' && (
        <DiffMatrixView
          lines={TRANSIT_LINES}
          stats={stats}
          onJumpToLineOnMap={handleJumpToLineFromMatrix}
        />
      )}

      {activeView === 'original' && <OriginalMapsCompare />}

      <GoogleKeyModal
        open={keyModalOpen}
        currentKey={storedKey || envKey}
        isFromEnv={Boolean(envKey && !storedKey)}
        onSaveKey={handleSaveGoogleKey}
        onClearKey={handleClearGoogleKey}
        onClose={() => setKeyModalOpen(false)}
      />
    </div>
  );
}

export default App;
