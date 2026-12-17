import { useEffect, useMemo, useRef, useState } from 'react';
import { useMap, useMapsLibrary } from '@vis.gl/react-google-maps';
import {
  ArrowRight,
  Car,
  Clock,
  RefreshCw,
  Repeat,
  Rocket,
  Route as RouteIcon,
  Train,
  X,
} from 'lucide-react';
import { CITY_META } from '../data/geography';
import { STATION_MAP, STATIONS } from '../data/stations';
import { estimateRailCommute } from '../utils/railRouter';

export interface CommuteEndpoints {
  originId: string;
  destId: string;
}

interface GoogleCommuteComparatorProps {
  open: boolean;
  onClose: () => void;
  hasGoogleKey: boolean;
  onOpenKeyModal: () => void;
  googleActionLabel?: string;
  onEndpointsChange?: (endpoints: CommuteEndpoints | null) => void;
}

interface GoogleRouteSummary {
  distanceMeters: number;
  durationMillis: number;
}

type ComputeRoutesPromise = ReturnType<typeof google.maps.routes.Route.computeRoutes>;

// Find station IDs reliably by city & name
function resolvePresetStation(city: string, name: string): string {
  const exact = STATIONS.find((s) => s.city === city && s.name === name);
  if (exact) return exact.id;
  const fuzzy = STATIONS.find((s) => s.name.includes(name));
  return fuzzy ? fuzzy.id : STATIONS[0].id;
}

const FLAGSHIP_PRESETS = [
  {
    label: '珠江新城 → 中山兴中',
    tag: '18号线南珠中',
    originCity: 'gz',
    originName: '珠江新城',
    destCity: 'zs',
    destName: '中山兴中',
  },
  {
    label: '前海湾 → 香港洪水桥',
    tag: '港深西部铁路',
    originCity: 'sz',
    originName: '前海湾',
    destCity: 'hk',
    destName: '洪水桥',
  },
  {
    label: '佛山祖庙 → 东莞松山湖',
    tag: '佛穗莞/28号线',
    originCity: 'fs',
    originName: '祖庙',
    destCity: 'dg',
    destName: '松山湖',
  },
  {
    label: '深圳机场 → 白云机场',
    tag: '2026穗深直通',
    originCity: 'sz',
    originName: '深圳机场',
    destCity: 'gz',
    destName: '机场北(T2)',
  },
  {
    label: '深圳西丽 → 万顷沙/南沙',
    tag: '深江跨海铁路',
    originCity: 'sz',
    originName: '西丽',
    destCity: 'gz',
    destName: '万顷沙',
  },
];

// Curated major hubs list for fast dropdown selection (plus search filter for all 949 stations!)
const HUB_STATIONS = STATIONS.filter(
  (s) => s.tier === 'mega' || s.tier === 'major' || s.tier === 'interchange'
);

/**
 * SDK-only subcomponent that mounts strictly inside `<APIProvider>` when a Google Maps API Key
 * is configured, invoking `routesLib.Route.computeRoutes()` and rendering native polylines via `useRef`.
 */
function GoogleRoutesFetcher({
  open,
  oLat,
  oLng,
  dLat,
  dLng,
  travelMode,
  retryNonce,
  onStateChange,
}: {
  open: boolean;
  oLat: number;
  oLng: number;
  dLat: number;
  dLng: number;
  travelMode: 'DRIVING' | 'TRANSIT';
  retryNonce: number;
  onStateChange: (state: {
    route: GoogleRouteSummary | null;
    loading: boolean;
    error: string | null;
  }) => void;
}) {
  const map = useMap('gba-google-map');
  const routesLib = useMapsLibrary('routes');

  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: ComputeRoutesPromise } | null>(null);
  const onStateChangeRef = useRef(onStateChange);
  useEffect(() => {
    onStateChangeRef.current = onStateChange;
  });

  useEffect(() => {
    if (!open || !routesLib || !map) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      return;
    }

    const requestKey = `${oLat.toFixed(5)},${oLng.toFixed(5)}->${dLat.toFixed(5)},${dLng.toFixed(5)}:${travelMode}:${retryNonce}`;
    if (lastFetchedKeyRef.current === requestKey) {
      polylinesRef.current.forEach((p) => {
        if (p.getMap() !== map) p.setMap(map);
      });
      return;
    }

    let cancelled = false;
    let activePromise: ComputeRoutesPromise;

    if (inFlightRef.current?.key === requestKey) {
      activePromise = inFlightRef.current.promise;
    } else {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;

      const request: google.maps.routes.ComputeRoutesRequest = {
        origin: { lat: oLat, lng: oLng },
        destination: { lat: dLat, lng: dLng },
        travelMode,
        fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
      };

      activePromise = routesLib.Route.computeRoutes(request);
      inFlightRef.current = { key: requestKey, promise: activePromise };
    }

    onStateChangeRef.current({ route: null, loading: true, error: null });

    activePromise
      .then(({ routes }) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        lastFetchedKeyRef.current = requestKey;

        if (!routes || routes.length === 0) {
          onStateChangeRef.current({
            route: null,
            loading: false,
            error: 'Google Routes 暂未找到该出行方式的可达路线（跨口岸/公交可尝试切换驾车模式）',
          });
          return;
        }

        const primaryRoute = routes[0];
        const newPolylines = primaryRoute.createPolylines();
        newPolylines.forEach((polyline: google.maps.Polyline) => {
          polyline.setOptions({
            strokeColor: travelMode === 'DRIVING' ? '#2563eb' : '#059669',
            strokeOpacity: 0.92,
            strokeWeight: 6,
            zIndex: 45,
          });
          polyline.setMap(map);
        });
        polylinesRef.current = newPolylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport, { top: 130, right: 390, bottom: 70, left: 40 });
        }

        onStateChangeRef.current({
          route: {
            distanceMeters: primaryRoute.distanceMeters ?? 0,
            durationMillis: primaryRoute.durationMillis ?? 0,
          },
          loading: false,
          error: null,
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        // Latch on error — NEVER auto-retry inside catch
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        lastFetchedKeyRef.current = requestKey;
        onStateChangeRef.current({
          route: null,
          loading: false,
          error: err instanceof Error ? err.message : 'Google Routes API 计算失败',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [open, routesLib, map, oLat, oLng, dLat, dLng, travelMode, retryNonce]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  return null;
}

/**
 * Cross-city commute comparator powered by Google Maps Platform Routes API
 * (`google.maps.routes.Route.computeRoutes` via `useMapsLibrary('routes')`)
 * paired with our 949-station GBA 2026 & 2035+ planned rail network ETA estimator.
 * Docs: https://developers.google.com/maps/documentation/javascript/routes?utm_campaign=gmp_git_agentskills_v1
 */
export function GoogleCommuteComparator({
  open,
  onClose,
  hasGoogleKey,
  onOpenKeyModal,
  googleActionLabel = '配置 API Key 启用 ↗',
  onEndpointsChange,
}: GoogleCommuteComparatorProps) {
  const [originId, setOriginId] = useState<string>(() => resolvePresetStation('gz', '珠江新城'));
  const [destId, setDestId] = useState<string>(() => resolvePresetStation('zs', '中山兴中'));
  const [originQuery, setOriginQuery] = useState('');
  const [destQuery, setDestQuery] = useState('');
  const [travelMode, setTravelMode] = useState<'DRIVING' | 'TRANSIT'>('DRIVING');
  const [retryNonce, setRetryNonce] = useState(0);

  const [googleRoute, setGoogleRoute] = useState<GoogleRouteSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onEndpointsChangeRef = useRef(onEndpointsChange);
  useEffect(() => {
    onEndpointsChangeRef.current = onEndpointsChange;
  });

  const originSt = STATION_MAP[originId];
  const destSt = STATION_MAP[destId];

  useEffect(() => {
    if (open && originSt && destSt) {
      onEndpointsChangeRef.current?.({ originId, destId });
    } else {
      onEndpointsChangeRef.current?.(null);
    }
  }, [open, originId, destId, originSt, destSt]);

  // Compute GBA rail shortest-path estimates across the 3 eras
  const rail2026 = useMemo(
    () => (originSt && destSt ? estimateRailCommute(originId, destId, '2026') : null),
    [originId, destId, originSt, destSt]
  );
  const rail2035 = useMemo(
    () => (originSt && destSt ? estimateRailCommute(originId, destId, '2035') : null),
    [originId, destId, originSt, destSt]
  );

  const oLat = originSt?.lat ?? 0;
  const oLng = originSt?.lng ?? 0;
  const dLat = destSt?.lat ?? 0;
  const dLng = destSt?.lng ?? 0;

  if (!open) return null;

  const filterStationOptions = (q: string) => {
    const trimmed = q.trim().toLowerCase();
    if (!trimmed) return HUB_STATIONS.slice(0, 120);
    return STATIONS.filter((s) =>
      `${s.name} ${CITY_META[s.city].name} ${(s.aliases || []).join(' ')}`.toLowerCase().includes(trimmed)
    ).slice(0, 60);
  };

  const originOptions = filterStationOptions(originQuery);
  const destOptions = filterStationOptions(destQuery);

  const googleMinutes = googleRoute ? Math.round(googleRoute.durationMillis / 60000) : null;
  const googleKm = googleRoute ? (googleRoute.distanceMeters / 1000).toFixed(1) : null;

  const maxMinutes = Math.max(
    googleMinutes ?? 0,
    rail2026?.reachable ? rail2026.minutes : 0,
    rail2035?.reachable ? rail2035.minutes : 0,
    30
  );

  const savedVsGoogle =
    googleMinutes && rail2035?.reachable ? googleMinutes - rail2035.minutes : null;

  return (
    <div className="commute-panel">
      {hasGoogleKey && originSt && destSt && (
        <GoogleRoutesFetcher
          open={open}
          oLat={oLat}
          oLng={oLng}
          dLat={dLat}
          dLng={dLng}
          travelMode={travelMode}
          retryNonce={retryNonce}
          onStateChange={(st) => {
            setGoogleRoute(st.route);
            setLoading(st.loading);
            setError(st.error);
          }}
        />
      )}
      <div className="commute-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <RouteIcon size={16} color="#2563eb" />
          <span style={{ fontSize: 13.5, fontWeight: 750 }}>跨城通勤与未来提速对比（Routes API）</span>
        </div>
        <button className="icon-btn" style={{ height: 28, padding: '0 7px' }} onClick={onClose}>
          <X size={14} />
        </button>
      </div>

      <div className="commute-body">
        {/* Flagship GBA Cross-City Presets */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)' }}>
            热门大湾区跨城走廊一键体验：
          </span>
          <div className="chip-row">
            {FLAGSHIP_PRESETS.map((p) => {
              const oId = resolvePresetStation(p.originCity, p.originName);
              const dId = resolvePresetStation(p.destCity, p.destName);
              const isAct = originId === oId && destId === dId;
              return (
                <button
                  key={p.label}
                  className={`chip ${isAct ? 'active' : ''}`}
                  onClick={() => {
                    setOriginId(oId);
                    setDestId(dId);
                    setOriginQuery('');
                    setDestQuery('');
                  }}
                >
                  {p.label}
                  <span style={{ opacity: 0.78, fontSize: 10 }}>· {p.tag}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Station Pair Selectors */}
        <div className="commute-picker-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <input
              type="text"
              className="filter-select"
              style={{ height: 26, fontSize: 11.5 }}
              placeholder="筛选起点站（支持全部949站）"
              value={originQuery}
              onChange={(e) => setOriginQuery(e.target.value)}
            />
            <select
              className="filter-select"
              value={originId}
              onChange={(e) => setOriginId(e.target.value)}
              aria-label="起点站"
            >
              {!originOptions.some((s) => s.id === originId) && originSt && (
                <option value={originSt.id}>
                  [{CITY_META[originSt.city].name}] {originSt.name}
                </option>
              )}
              {originOptions.map((s) => (
                <option key={s.id} value={s.id}>
                  [{CITY_META[s.city].name}] {s.name}
                </option>
              ))}
            </select>
          </div>

          <button
            className="icon-btn"
            style={{ alignSelf: 'center', height: 30, padding: '0 7px' }}
            title="互换起终点"
            onClick={() => {
              setOriginId(destId);
              setDestId(originId);
            }}
          >
            <Repeat size={13} />
          </button>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <input
              type="text"
              className="filter-select"
              style={{ height: 26, fontSize: 11.5 }}
              placeholder="筛选终点站（支持全部949站）"
              value={destQuery}
              onChange={(e) => setDestQuery(e.target.value)}
            />
            <select
              className="filter-select"
              value={destId}
              onChange={(e) => setDestId(e.target.value)}
              aria-label="终点站"
            >
              {!destOptions.some((s) => s.id === destId) && destSt && (
                <option value={destSt.id}>
                  [{CITY_META[destSt.city].name}] {destSt.name}
                </option>
              )}
              {destOptions.map((s) => (
                <option key={s.id} value={s.id}>
                  [{CITY_META[s.city].name}] {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Google Routes API Travel Mode Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <div className="chip-row">
            <button
              className={`chip ${travelMode === 'DRIVING' ? 'active' : ''}`}
              onClick={() => setTravelMode('DRIVING')}
            >
              <Car size={12} /> 实时驾车 (Google Routes)
            </button>
            <button
              className={`chip ${travelMode === 'TRANSIT' ? 'active' : ''}`}
              onClick={() => setTravelMode('TRANSIT')}
            >
              <Train size={12} /> 现有公交 (Google Routes)
            </button>
          </div>
          {hasGoogleKey && (
            <button
              className="reset-link"
              onClick={() => setRetryNonce((n) => n + 1)}
              title="重新计算 Google Routes"
            >
              <RefreshCw size={11} style={{ marginRight: 2, verticalAlign: '-1px' }} /> 刷新
            </button>
          )}
        </div>

        {/* Comparison Bars */}
        <div className="commute-compare-box">
          {/* Row 1: Google Routes Live Road/Transit */}
          <div className="commute-row">
            <div className="commute-row-head">
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                {travelMode === 'DRIVING' ? '🚗 当前驾车（Google Routes 实时）' : '🚌 现有公交（Google Routes 实时）'}
              </span>
              {!hasGoogleKey ? (
                <button className="reset-link" onClick={onOpenKeyModal}>
                  {googleActionLabel}
                </button>
              ) : loading ? (
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>计算中…</span>
              ) : googleMinutes !== null ? (
                <span style={{ fontWeight: 800, color: '#2563eb' }}>
                  约 {googleMinutes} 分钟 · {googleKm} km
                </span>
              ) : (
                <span style={{ fontSize: 11, color: '#ef4444' }}>暂不可达</span>
              )}
            </div>
            <div className="commute-bar-track">
              <div
                className="commute-bar-fill"
                style={{
                  width: googleMinutes ? `${Math.max(10, (googleMinutes / maxMinutes) * 100)}%` : '0%',
                  background: '#2563eb',
                }}
              />
            </div>
            {error && (
              <div style={{ fontSize: 11, color: '#ef4444', marginTop: 3 }}>
                {error}
              </div>
            )}
          </div>

          {/* Row 2: 2026年底 大湾区轨交理论估算 */}
          <div className="commute-row">
            <div className="commute-row-head">
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                ② 2026年底大湾区轨交（线网估算）
              </span>
              {rail2026?.reachable ? (
                <span style={{ fontWeight: 800, color: '#d97706' }}>
                  约 {rail2026.minutes} 分钟 · {rail2026.distanceKm} km（换乘 {rail2026.transfers} 次）
                </span>
              ) : (
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>2026年底尚未直连成网</span>
              )}
            </div>
            <div className="commute-bar-track">
              <div
                className="commute-bar-fill"
                style={{
                  width: rail2026?.reachable ? `${Math.max(10, (rail2026.minutes / maxMinutes) * 100)}%` : '0%',
                  background: '#f59e0b',
                }}
              />
            </div>
            {rail2026?.reachable && rail2026.lineSequence.length > 0 && (
              <div className="transfer-badges" style={{ marginTop: 4 }}>
                {rail2026.lineSequence.map((s, idx) => (
                  <span key={`${s.lineId}-${idx}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    {idx > 0 && <ArrowRight size={10} color="var(--text-muted)" />}
                    <span className="transfer-pill" style={{ background: s.color, cursor: 'default' }}>
                      {s.shortName}
                    </span>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Row 3: 2035+ 规划轨交理论估算 */}
          <div className="commute-row">
            <div className="commute-row-head">
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                <Rocket size={12} style={{ marginRight: 4, verticalAlign: '-1px', color: '#8b5cf6' }} />
                ③ 2035+规划轨交（线网估算）
              </span>
              {rail2035?.reachable ? (
                <span style={{ fontWeight: 800, color: '#7c3aed' }}>
                  约 {rail2035.minutes} 分钟 · {rail2035.distanceKm} km（换乘 {rail2035.transfers} 次）
                </span>
              ) : (
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>未连通</span>
              )}
            </div>
            <div className="commute-bar-track">
              <div
                className="commute-bar-fill"
                style={{
                  width: rail2035?.reachable ? `${Math.max(10, (rail2035.minutes / maxMinutes) * 100)}%` : '0%',
                  background: 'linear-gradient(90deg, #7c3aed, #db2777)',
                }}
              />
            </div>
            {rail2035?.reachable && rail2035.lineSequence.length > 0 && (
              <div className="transfer-badges" style={{ marginTop: 4 }}>
                {rail2035.lineSequence.map((s, idx) => (
                  <span key={`${s.lineId}-${idx}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    {idx > 0 && <ArrowRight size={10} color="var(--text-muted)" />}
                    <span className="transfer-pill" style={{ background: s.color, cursor: 'default' }}>
                      {s.shortName}
                    </span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Highlighted Time-Savings Callout */}
        {rail2035?.reachable && (
          <div
            style={{
              padding: '8px 10px',
              borderRadius: 8,
              background: 'rgba(139, 92, 246, 0.1)',
              border: '1px solid rgba(139, 92, 246, 0.25)',
              fontSize: 11.5,
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Clock size={14} color="#7c3aed" style={{ flexShrink: 0 }} />
            <span>
              {savedVsGoogle !== null && savedVsGoogle > 0 ? (
                <>
                  2035+ 规划新线建成后，预计比当前{travelMode === 'DRIVING' ? '驾车' : '公交'}节省约{' '}
                  <strong style={{ color: '#7c3aed' }}>{savedVsGoogle} 分钟</strong>（提速{' '}
                  <strong>{Math.round((savedVsGoogle / (googleMinutes || 1)) * 100)}%</strong>）！
                </>
              ) : rail2026?.reachable && rail2026.minutes > rail2035.minutes ? (
                <>
                  对比 2026 年底轨交方案，2035+ 规划新线预计再缩短约{' '}
                  <strong style={{ color: '#7c3aed' }}>{rail2026.minutes - rail2035.minutes} 分钟</strong>，减少换乘绕行。
                </>
              ) : !rail2026?.reachable ? (
                <>
                  2035+ 规划新线将彻底填补该跨城走廊轨交空白，实现约{' '}
                  <strong style={{ color: '#7c3aed' }}>{rail2035.minutes} 分钟</strong> 轨道直达！
                </>
              ) : (
                <>
                  规划轨交估算耗时基于各线设计时速与换乘时间理论测算，仅供参考；实时道路耗时由 Google Routes API 提供。
                </>
              )}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
