import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Crosshair,
  Eye,
  EyeOff,
  Gauge,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  MapPin,
  Train,
  X,
} from 'lucide-react';
import { CITY_META, PHASE_META, SYSTEM_META } from '../data/geography';
import { STATION_MAP } from '../data/stations';
import type { Phase, Station, TransitLine } from '../types/transit';
import { getLinePhases, getStationConnections } from '../utils/transitHelpers';
import { GoogleStationPlaces, type NearbyPlaceItem } from './GoogleStationPlaces';

interface DetailDrawerProps {
  selectedLine: TransitLine | null;
  selectedSegmentId: string | null;
  isLineIsolated: boolean;
  onToggleIsolateLine: () => void;
  selectedStation: Station | null;
  onClose: () => void;
  onSelectLine: (lineId: string, segmentId?: string | null) => void;
  onSelectSegment: (segmentId: string | null) => void;
  onSelectStation: (stationId: string) => void;
  onZoomToLine: (line: TransitLine) => void;
  onZoomToStation: (station: Station) => void;
  isGoogleMode?: boolean;
  hasGoogleKey?: boolean;
  onSwitchToGoogleMode?: () => void;
  onOpenGoogleKeyModal?: () => void;
  onPlacesChange?: (places: NearbyPlaceItem[]) => void;
  onFocusPlace?: (place: NearbyPlaceItem) => void;
}

const CHANGE_LABEL: Record<string, string> = {
  existing: '既有运营段',
  new_line: '全新规划/新开线路',
  extension: '延伸段 / 中段贯通',
  cross_city_link: '跨市直通走廊',
};

export function DetailDrawer({
  selectedLine,
  selectedSegmentId,
  isLineIsolated,
  onToggleIsolateLine,
  selectedStation,
  onClose,
  onSelectLine,
  onSelectSegment,
  onSelectStation,
  onZoomToLine,
  onZoomToStation,
  isGoogleMode = false,
  hasGoogleKey = false,
  onSwitchToGoogleMode,
  onOpenGoogleKeyModal,
  onPlacesChange,
  onFocusPlace,
}: DetailDrawerProps) {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  if (!selectedLine && !selectedStation) return null;

  // ==================== STATION INSPECTOR ====================
  if (selectedStation && !selectedLine) {
    const connections = getStationConnections(selectedStation.id);
    const countGzNow = connections.filter((c) => c.earliestPhase === 'current_gz').length;
    const count2026 = connections.filter(
      (c) =>
        c.earliestPhase === 'current_gz' ||
        c.earliestPhase === 'gba_existing_2026' ||
        c.earliestPhase === 'new_2026'
    ).length;
    const count2035 = connections.length;

    const groups: Array<{ title: string; phases: Phase[]; accent: string }> = [
      { title: '现网已接入线路', phases: ['current_gz', 'gba_existing_2026'], accent: '#10b981' },
      { title: '2026年底新增接入', phases: ['new_2026'], accent: '#f59e0b' },
      { title: '2035年+规划新增接入', phases: ['planned_2035'], accent: '#8b5cf6' },
    ];

    return (
      <aside className={`detail-drawer ${mobileExpanded ? 'mobile-expanded' : ''}`} aria-label="站点详情面板">
        <div className="sheet-grab-bar" onClick={() => setMobileExpanded((v) => !v)}>
          <span className="sheet-grab-pill" />
          <span className="sheet-grab-hint">
            {mobileExpanded ? <><ChevronDown size={12} /> 收起半屏</> : <><ChevronUp size={12} /> 展开详情</>}
          </span>
        </div>
        <div
          className="drawer-color-bar"
          style={{ background: CITY_META[selectedStation.city].color }}
        />
        <div className="drawer-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <span
                className="status-pill"
                style={{
                  background: CITY_META[selectedStation.city].badgeBg,
                  color: CITY_META[selectedStation.city].color,
                }}
              >
                {CITY_META[selectedStation.city].name}
              </span>
              {selectedStation.hubType && (
                <span className="status-pill current">
                  {selectedStation.hubType === 'airport'
                    ? '✈ 国际机场枢纽'
                    : selectedStation.hubType === 'hsr'
                      ? '🚄 铁路/高铁枢纽'
                      : selectedStation.hubType === 'border'
                        ? '⇄ 跨境口岸'
                        : '🏙 核心商务区'}
                </span>
              )}
            </div>
            <h2 className="drawer-title">{selectedStation.name}</h2>
            <div
              style={{
                fontSize: 11,
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-muted)',
                marginTop: 4,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              <span>
                WGS-84: {selectedStation.lat.toFixed(5)}°N, {selectedStation.lng.toFixed(5)}°E
              </span>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${selectedStation.lat},${selectedStation.lng}`}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--accent-primary)', textDecoration: 'none', fontFamily: 'var(--font-sans)', fontWeight: 600 }}
              >
                Google地图查看 ↗
              </a>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 4 }}>
            <button
              className="icon-btn"
              onClick={() => onZoomToStation(selectedStation)}
              title="地图居中聚焦"
            >
              <Crosshair size={14} />
            </button>
            <button className="icon-btn" onClick={onClose} aria-label="关闭详情">
              <X size={15} />
            </button>
          </div>
        </div>

        <div className="drawer-body">
          {/* Hub Connectivity Growth */}
          <div>
            <div className="section-heading">
              <Layers size={12} /> 枢纽接入线路数量演进（三图对比）
            </div>
            <div className="evolution-strip">
              <div className="evo-step">
                <span className="evo-step-year">① 广州现状</span>
                <span className="evo-step-val" style={{ color: countGzNow > 0 ? '#10b981' : 'var(--text-muted)' }}>
                  {countGzNow} 条线
                </span>
              </div>
              <div className="evo-step">
                <span className="evo-step-year">② 2026年底</span>
                <span className="evo-step-val" style={{ color: '#0ea5e9' }}>
                  {count2026} 条线
                </span>
              </div>
              <div className="evo-step active">
                <span className="evo-step-year">③ 2035年+</span>
                <span className="evo-step-val" style={{ color: '#8b5cf6' }}>
                  {count2035} 条线
                  {count2035 > count2026 && (
                    <span style={{ fontSize: 10, marginLeft: 4 }}>+{count2035 - count2026}</span>
                  )}
                </span>
              </div>
            </div>
          </div>

          {groups.map((grp) => {
            const list = connections.filter((c) => grp.phases.includes(c.earliestPhase));
            if (list.length === 0) return null;
            return (
              <div key={grp.title}>
                <div className="section-heading">
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: grp.accent,
                    }}
                  />
                  {grp.title} ({list.length})
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {list.map(({ line, segments }) => (
                    <button
                      key={line.id}
                      className="segment-card"
                      style={{ textAlign: 'left', width: '100%' }}
                      onClick={() => onSelectLine(line.id, segments[0]?.id ?? null)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                          <span className="line-badge" style={{ background: line.color }}>
                            {line.code}
                          </span>
                          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>
                            {line.shortName}
                          </span>
                        </div>
                        <ArrowRight size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                        {segments.map((s) => `${s.label}（${s.expectedYear}）`).join(' / ')}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Google Places API (New) Nearby POI Explorer — strictly displayed on Google Maps mode per ToS */}
          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 14 }}>
            {isGoogleMode && hasGoogleKey ? (
              <GoogleStationPlaces
                station={selectedStation}
                onPlacesChange={onPlacesChange}
                onFocusPlace={onFocusPlace}
              />
            ) : isGoogleMode && !hasGoogleKey ? (
              <div className="segment-card" style={{ gap: 8, cursor: 'default' }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <KeyRound size={14} color="#2563eb" /> Google Places 周边商圈与地标
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  配置 Google Maps API Key 或免费 Maps Demo Key 后，即可实时检索 {selectedStation.name} 周边商圈、餐饮、公园与 Google 评分。
                </div>
                <div>
                  <button
                    className="icon-btn primary"
                    style={{ height: 28, fontSize: 11.5 }}
                    onClick={onOpenGoogleKeyModal}
                  >
                    <KeyRound size={12} /> 立即配置 Key
                  </button>
                </div>
              </div>
            ) : (
              <div className="segment-card" style={{ gap: 8, cursor: 'default' }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Globe size={14} color="#2563eb" /> 探索周边 POI 与跨城通勤对比
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  在当前地图切换至 <strong>Google 地图底图</strong> 后，即可调用 Google Places API (New) 实时查看 {selectedStation.name} 周边商圈地标，以及 Routes API 跨城驾车对比。
                </div>
                <div>
                  <button
                    className="icon-btn"
                    style={{ height: 28, fontSize: 11.5 }}
                    onClick={onSwitchToGoogleMode}
                  >
                    <Globe size={12} /> 切至 Google 底图查看 →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>
    );
  }

  // ==================== LINE INSPECTOR ====================
  if (!selectedLine) return null;

  const phases = getLinePhases(selectedLine);
  const inGzNow = phases.has('current_gz');
  const in2026 = phases.has('current_gz') || phases.has('gba_existing_2026') || phases.has('new_2026');
  const hasNew2026 = phases.has('new_2026');
  const hasPlanned2035 = phases.has('planned_2035');

  // Collect ordered unique stations across segments (preserving opening phase of first appearance)
  const orderedStations: Array<{ station: Station; segPhase: Phase; segYear: string }> = [];
  const seen = new Set<string>();
  const activeSegments = selectedSegmentId
    ? selectedLine.segments.filter((s) => s.id === selectedSegmentId)
    : selectedLine.segments;

  for (const seg of activeSegments) {
    for (const sid of seg.stationIds) {
      if (!seen.has(sid) && STATION_MAP[sid]) {
        seen.add(sid);
        orderedStations.push({
          station: STATION_MAP[sid],
          segPhase: seg.phase,
          segYear: seg.expectedYear,
        });
      }
    }
  }

  return (
    <aside className={`detail-drawer ${mobileExpanded ? 'mobile-expanded' : ''}`} aria-label="线路演进详情面板">
      <div className="sheet-grab-bar" onClick={() => setMobileExpanded((v) => !v)}>
        <span className="sheet-grab-pill" />
        <span className="sheet-grab-hint">
          {mobileExpanded ? <><ChevronDown size={12} /> 收起半屏</> : <><ChevronUp size={12} /> 展开详情</>}
        </span>
      </div>
      <div className="drawer-color-bar" style={{ background: selectedLine.color }} />

      <div className="drawer-header">
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
            <span className="line-badge" style={{ background: selectedLine.color }}>
              {selectedLine.code}
            </span>
            <span className="status-pill current">{SYSTEM_META[selectedLine.systemType].shortLabel}</span>
            {selectedLine.speedKmh && (
              <span
                className="status-pill"
                style={{ background: 'var(--bg-surface-muted)', color: 'var(--text-secondary)' }}
              >
                <Gauge size={10} style={{ marginRight: 3, verticalAlign: '-1px' }} />
                {selectedLine.speedKmh} km/h
              </span>
            )}
          </div>
          <h2 className="drawer-title">{selectedLine.name}</h2>
          <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 4 }}>
            途经城市：{selectedLine.cities.map((c) => CITY_META[c].name).join(' → ')}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
          <button
            className={`icon-btn ${isLineIsolated ? 'primary' : ''}`}
            onClick={onToggleIsolateLine}
            title={isLineIsolated ? '退出独显，恢复显示全部线路' : '隐藏其他线路，仅看当前线路（或再次点击该线路）'}
          >
            {isLineIsolated ? <Eye size={14} /> : <EyeOff size={14} />}
            <span>{isLineIsolated ? '显示全网' : '仅看此线'}</span>
          </button>
          <button
            className="icon-btn"
            onClick={() => onZoomToLine(selectedLine)}
            title="地图聚焦整条线路"
          >
            <Crosshair size={14} />
          </button>
          <button className="icon-btn" onClick={onClose} aria-label="关闭详情">
            <X size={15} />
          </button>
        </div>
      </div>

      <div className="drawer-body">
        <p style={{ fontSize: 12.5, lineHeight: 1.6, color: 'var(--text-secondary)' }}>
          {selectedLine.summary}
        </p>

        {/* Three-Map Comparison Strip */}
        <div>
          <div className="section-heading">
            <Layers size={12} /> 三张图纸差异对照
          </div>
          <div className="evolution-strip">
            <div className={`evo-step ${inGzNow ? 'active' : ''}`}>
              <span className="evo-step-year">① 广州现状</span>
              <span
                className="evo-step-val"
                style={{ color: inGzNow ? '#10b981' : 'var(--text-muted)' }}
              >
                {inGzNow ? '✓ 已运营' : '未收录/未通'}
              </span>
            </div>
            <div className={`evo-step ${hasNew2026 ? 'active' : ''}`}>
              <span className="evo-step-year">② 2026年底</span>
              <span
                className="evo-step-val"
                style={{
                  color: hasNew2026 ? '#f59e0b' : in2026 ? '#0ea5e9' : 'var(--text-muted)',
                }}
              >
                {hasNew2026 ? '★ 新增/贯通' : in2026 ? '✓ 既有运营' : '未开通'}
              </span>
            </div>
            <div className={`evo-step ${hasPlanned2035 ? 'active' : ''}`}>
              <span className="evo-step-year">③ 2035年+</span>
              <span
                className="evo-step-val"
                style={{ color: hasPlanned2035 ? '#8b5cf6' : '#10b981' }}
              >
                {hasPlanned2035 ? (in2026 ? '🚀 延伸扩容' : '🚀 全新规划') : '✓ 稳定运营'}
              </span>
            </div>
          </div>
        </div>

        {/* Segment Breakdown */}
        <div>
          <div className="section-heading" style={{ justifyContent: 'space-between' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <GitBranch size={12} /> 分期区段拆解 ({selectedLine.segments.length})
            </span>
            {selectedSegmentId && (
              <button className="reset-link" onClick={() => onSelectSegment(null)}>
                显示全线区段
              </button>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {selectedLine.segments.map((seg) => {
              const pMeta = PHASE_META[seg.phase];
              const isFocused = selectedSegmentId === seg.id;
              return (
                <div
                  key={seg.id}
                  className={`segment-card ${isFocused ? 'focused' : ''}`}
                  onClick={() => onSelectSegment(isFocused ? null : seg.id)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                    <span
                      className="status-pill"
                      style={{
                        background: `${pMeta.color}22`,
                        color: pMeta.color,
                      }}
                    >
                      {pMeta.shortLabel} · {seg.expectedYear}
                    </span>
                    <span style={{ fontSize: 10.5, color: 'var(--text-muted)', fontWeight: 600 }}>
                      {CHANGE_LABEL[seg.changeKind]}
                    </span>
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                    {seg.label}
                  </div>
                  {seg.note && (
                    <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      {seg.note}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Key Stations & Transfers */}
        <div>
          <div className="section-heading">
            <MapPin size={12} /> 核心枢纽与换乘拓扑 ({orderedStations.length} 站)
          </div>
          <div className="station-timeline" style={{ ['--rail-color' as string]: selectedLine.color }}>
            {orderedStations.map(({ station, segPhase, segYear }) => {
              const transfers = getStationConnections(station.id).filter(
                (c) => c.line.id !== selectedLine.id
              );
              const phaseColor = PHASE_META[segPhase].color;

              return (
                <div key={station.id} className="station-row">
                  <div className="station-rail">
                    <span
                      className="station-dot"
                      style={{
                        borderColor:
                          segPhase === 'new_2026' || segPhase === 'planned_2035'
                            ? phaseColor
                            : selectedLine.color,
                      }}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <button
                        className="station-row-btn"
                        onClick={() => onSelectStation(station.id)}
                      >
                        {station.name}
                      </button>
                      <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                        {CITY_META[station.city].name}
                      </span>
                      {(segPhase === 'new_2026' || segPhase === 'planned_2035') && (
                        <span
                          className="status-pill"
                          style={{
                            background: `${phaseColor}20`,
                            color: phaseColor,
                            fontSize: 9.5,
                          }}
                        >
                          {segYear}
                        </span>
                      )}
                    </div>

                    {transfers.length > 0 && (
                      <div className="transfer-badges">
                        {transfers.slice(0, 7).map((t) => (
                          <button
                            key={t.line.id}
                            className="transfer-pill"
                            style={{ background: t.line.color }}
                            title={`点击切换查看 ${t.line.name}（${PHASE_META[t.earliestPhase].shortLabel}）`}
                            onClick={() => onSelectLine(t.line.id, null)}
                          >
                            {t.line.code}
                            {t.earliestPhase === 'planned_2035' ? '·规' : t.earliestPhase === 'new_2026' ? '·26' : ''}
                          </button>
                        ))}
                        {transfers.length > 7 && (
                          <span style={{ fontSize: 10, color: 'var(--text-muted)', alignSelf: 'center' }}>
                            +{transfers.length - 7}线
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div
          style={{
            padding: '10px 12px',
            borderRadius: 9,
            background: 'var(--bg-surface-muted)',
            fontSize: 11,
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Train size={13} />
          <span>点击任意站点名称可查看该站三期接入线路数变化。</span>
        </div>
      </div>
    </aside>
  );
}
