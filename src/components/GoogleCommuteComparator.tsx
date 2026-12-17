import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Car,
  Clock,
  ExternalLink,
  Globe,
  Repeat,
  Rocket,
  Route as RouteIcon,
  Train,
  X,
} from 'lucide-react';
import { CITY_META } from '../data/geography';
import { STATION_MAP, STATIONS } from '../data/stations';
import { getGoogleDirectionsUrls, type GoogleTravelMode } from '../utils/googleMapsPublic';
import { estimateRailCommute } from '../utils/railRouter';

interface GoogleCommuteComparatorProps {
  open: boolean;
  onClose: () => void;
}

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
 * 跨城通勤与未来提速对比：
 *  - Google 地图公开路线嵌入（免 API Key）：实时驾车 / 公交路线与耗时由 Google 地图页面展示
 *  - 本地 949 站线网估算：按设计时速 + 站距 + 换乘惩罚，对比 2026 年底与 2035+ 规划轨交
 */
export function GoogleCommuteComparator({ open, onClose }: GoogleCommuteComparatorProps) {
  const [originId, setOriginId] = useState<string>(() => resolvePresetStation('gz', '珠江新城'));
  const [destId, setDestId] = useState<string>(() => resolvePresetStation('zs', '中山兴中'));
  const [originQuery, setOriginQuery] = useState('');
  const [destQuery, setDestQuery] = useState('');
  const [travelMode, setTravelMode] = useState<GoogleTravelMode>('DRIVING');

  const originSt = STATION_MAP[originId];
  const destSt = STATION_MAP[destId];

  // Compute GBA rail shortest-path estimates across the 3 eras
  const rail2026 = useMemo(
    () => (originSt && destSt ? estimateRailCommute(originId, destId, '2026') : null),
    [originId, destId, originSt, destSt]
  );
  const rail2035 = useMemo(
    () => (originSt && destSt ? estimateRailCommute(originId, destId, '2035') : null),
    [originId, destId, originSt, destSt]
  );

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

  const googleUrls = originSt && destSt ? getGoogleDirectionsUrls(originSt, destSt, travelMode) : null;

  const maxMinutes = Math.max(
    rail2026?.reachable ? rail2026.minutes : 0,
    rail2035?.reachable ? rail2035.minutes : 0,
    30
  );

  const saved2035 =
    rail2026?.reachable && rail2035?.reachable ? rail2026.minutes - rail2035.minutes : null;

  return (
    <div className="commute-panel">
      <div className="commute-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <RouteIcon size={16} color="#2563eb" />
          <span style={{ fontSize: 13.5, fontWeight: 750 }}>跨城通勤与未来提速对比</span>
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

        {/* Google 地图公开路线嵌入（免 API Key） */}
        {googleUrls && originSt && destSt && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              <span
                style={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <Globe size={12} color="#2563eb" /> Google 地图实时路线
              </span>
              <div className="chip-row">
                <button
                  className={`chip ${travelMode === 'DRIVING' ? 'active' : ''}`}
                  onClick={() => setTravelMode('DRIVING')}
                >
                  <Car size={12} /> 驾车
                </button>
                <button
                  className={`chip ${travelMode === 'TRANSIT' ? 'active' : ''}`}
                  onClick={() => setTravelMode('TRANSIT')}
                >
                  <Train size={12} /> 公交
                </button>
              </div>
            </div>
            <iframe
              key={`${originId}-${destId}-${travelMode}`}
              title={`Google 地图路线 ${originSt.name} → ${destSt.name}（${travelMode === 'DRIVING' ? '驾车' : '公交'}）`}
              src={googleUrls.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              style={{
                width: '100%',
                height: 200,
                border: '1px solid var(--border-subtle)',
                borderRadius: 10,
                background: 'var(--bg-surface-muted)',
              }}
            />
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
                公开嵌入，无需 API Key · 实时耗时以 Google 地图为准
              </span>
              <a
                href={googleUrls.openUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  fontSize: 11,
                  color: 'var(--accent-primary)',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 3,
                }}
              >
                在 Google 地图打开实时路线 <ExternalLink size={10} />
              </a>
            </div>
          </div>
        )}

        {/* 轨交线网理论耗时对比（本地估算） */}
        <div className="commute-compare-box">
          {/* Row 1: 2026年底 大湾区轨交理论估算 */}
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

          {/* Row 2: 2035+ 规划轨交理论估算 */}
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
              {saved2035 !== null && saved2035 > 0 ? (
                <>
                  对比 2026 年底轨交方案，2035+ 规划新线预计再缩短约{' '}
                  <strong style={{ color: '#7c3aed' }}>{saved2035} 分钟</strong>
                  {rail2026 && rail2035.transfers < rail2026.transfers && (
                    <>，并减少 {rail2026.transfers - rail2035.transfers} 次换乘</>
                  )}
                  。
                </>
              ) : !rail2026?.reachable ? (
                <>
                  2035+ 规划新线将填补该跨城走廊的轨交空白，实现约{' '}
                  <strong style={{ color: '#7c3aed' }}>{rail2035.minutes} 分钟</strong> 轨道直达！
                </>
              ) : (
                <>
                  2026 年底与 2035+ 规划轨交的估算耗时接近，可直接查看上方 Google 地图的实时驾车 / 公交方案作对比。
                </>
              )}
            </span>
          </div>
        )}

        <div style={{ fontSize: 10.5, color: 'var(--text-muted)', lineHeight: 1.5 }}>
          注：2026 / 2035+ 轨交耗时基于线路设计时速、站距与换乘惩罚的理论估算，并非官方时刻表；Google
          地图中的路线与耗时为 Google 公开服务展示的实时结果。
        </div>
      </div>
    </div>
  );
}
