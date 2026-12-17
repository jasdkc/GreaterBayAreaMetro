import { useMemo, useState } from 'react';
import { ArrowRight, Compass, Layers, Rocket } from 'lucide-react';
import { CITY_META, SYSTEM_META } from '../data/geography';
import type { CityId, LineSegment, MapMode, TransitLine } from '../types/transit';

interface DiffMatrixViewProps {
  lines: TransitLine[];
  stats: {
    gba2026Lines: number;
    gba2026Segments: number;
    total2035Lines: number;
    planned2035Segments: number;
    crossCityLines: number;
    crossCity2035New: number;
    stationCount: number;
  };
  onJumpToLineOnMap: (lineId: string, segmentId: string, preferredMode: MapMode) => void;
}

interface DiffEntry {
  line: TransitLine;
  segment: LineSegment;
}

const CHANGE_TEXT: Record<string, string> = {
  new_line: '全新线路',
  extension: '延伸 / 中段贯通',
  cross_city_link: '跨城互联大通道',
  existing: '既有线',
};

/**
 * 差异清单：只保留两个维度的对比 —— 2026 年底线网 → 2035 年+规划新增。
 * 广州 12 号线中段、13 号线二期西段计划 2026-12-30 12:00 开通（补充说明展示在顶部）。
 */
export function DiffMatrixView({ lines, stats, onJumpToLineOnMap }: DiffMatrixViewProps) {
  const [cityGroup, setCityGroup] = useState<'all' | 'cross' | CityId>('all');

  const entries = useMemo(() => {
    const list: DiffEntry[] = [];
    for (const line of lines) {
      for (const seg of line.segments) {
        if (seg.phase === 'planned_2035') list.push({ line, segment: seg });
      }
    }
    return list;
  }, [lines]);

  const openingNotices = useMemo(
    () => lines.map((l) => l.openingNotice).filter((n): n is string => Boolean(n)),
    [lines]
  );

  const activeEntries = entries.filter((item) => {
    if (cityGroup === 'all') return true;
    if (cityGroup === 'cross') return item.line.cities.length >= 2;
    return item.line.cities.includes(cityGroup);
  });

  return (
    <div className="matrix-page">
      <div className="matrix-container">
        {/* Top Summary KPI Cards */}
        <div className="kpi-grid">
          <div className="kpi-card">
            <span className="kpi-card-label">① 2026 年底大湾区线网</span>
            <span className="kpi-card-value" style={{ color: '#10b981' }}>
              {stats.gba2026Lines} 条
            </span>
            <span className="kpi-card-desc">
              {stats.gba2026Segments} 段（12 城；含计划 2026-12-30 12:00 开通的广州 12 号线中段、13 号线二期西段）
            </span>
          </div>

          <div className="kpi-card">
            <span className="kpi-card-label">2026 年底 → 2035+ · 规划新增</span>
            <span className="kpi-card-value" style={{ color: '#8b5cf6' }}>
              +{stats.planned2035Segments} 段
            </span>
            <span className="kpi-card-desc">
              深圳五期、广18南北延、佛穗莞28号线、香港北环/港深西部等
            </span>
          </div>

          <div className="kpi-card">
            <span className="kpi-card-label">② 2035 年+线网总规模</span>
            <span className="kpi-card-value" style={{ color: '#2563eb' }}>
              {stats.total2035Lines} 条
            </span>
            <span className="kpi-card-desc">12 城全量收录 · {stats.stationCount} 站</span>
          </div>

          <div className="kpi-card">
            <span className="kpi-card-label">大湾区跨市直通通道</span>
            <span className="kpi-card-value" style={{ color: '#2563eb' }}>
              {stats.crossCityLines} 条
            </span>
            <span className="kpi-card-desc">
              其中 {stats.crossCity2035New} 条为 2035+ 重磅跨城 / 跨海 / 跨境新通道
            </span>
          </div>
        </div>

        {/* Single 2035 list only + city filter */}
        <div className="matrix-tabs">
          <div className="mode-group">
            <div className="mode-btn active-diff-2035" style={{ cursor: 'default' }}>
              <Rocket size={14} /> 2035 年+规划新增清单（对比 2026 年底）· {entries.length} 项
            </div>
          </div>

          <div className="chip-row">
            {[
              { k: 'all', label: '全部区域' },
              { k: 'cross', label: '跨市通道' },
              { k: 'gz', label: '广州' },
              { k: 'fs', label: '佛山' },
              { k: 'sz', label: '深圳' },
              { k: 'dg', label: '东莞' },
              { k: 'hk', label: '香港' },
              { k: 'mo', label: '澳门' },
              { k: 'zs', label: '中山' },
              { k: 'zh', label: '珠海' },
            ].map((c) => (
              <button
                key={c.k}
                className={`chip ${cityGroup === c.k ? 'active' : ''}`}
                onClick={() => setCityGroup(c.k as 'all' | 'cross' | CityId)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Explanatory Banner */}
        <div
          style={{
            padding: '12px 16px',
            borderRadius: 11,
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
            fontSize: 13,
            color: 'var(--text-secondary)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Layers size={16} color="#8b5cf6" />
            <span>
              对比 <strong>① 2026 年底大湾区线网</strong> 与 <strong>② 2035 年+规划线网</strong>：以下
              <strong> {entries.length} 项</strong>在建中远期及规划工程为 <strong>2035 年新增</strong>，构成未来十年大湾区“1小时轨道生活圈”的核心增量。
            </span>
          </span>
          <span style={{ fontSize: 12, color: 'var(--accent-primary)', fontWeight: 600 }}>
            <Compass size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
            点击任意卡片即刻跳转地图高亮定位
          </span>
        </div>

        {/* Small opening notice for the two Guangzhou lines */}
        {openingNotices.length > 0 && (
          <div
            style={{
              padding: '9px 14px',
              borderRadius: 10,
              background: 'rgba(245, 158, 11, 0.10)',
              border: '1px solid rgba(245, 158, 11, 0.32)',
              fontSize: 12.5,
              lineHeight: 1.65,
              color: 'var(--text-secondary)',
            }}
          >
            <strong style={{ color: '#b45309' }}>📅 开通提示：</strong>
            {openingNotices.join(' ')}{' '}
            <span>上述区段已按 2026 年底口径计入基线，未计入 2035 年新增清单。</span>
          </div>
        )}

        {/* Cards Grid */}
        <div className="diff-card-grid">
          {activeEntries.map(({ line, segment }) => (
            <div
              key={segment.id}
              className="diff-item-card"
              onClick={() => onJumpToLineOnMap(line.id, segment.id, 'diff_2026_to_2035')}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                  <span className="line-badge" style={{ background: line.color }}>
                    {line.code}
                  </span>
                  <span style={{ fontSize: 14, fontWeight: 750, color: 'var(--text-primary)' }}>
                    {line.shortName}
                  </span>
                </div>
                <span className="status-pill planned_2035">{segment.expectedYear}</span>
              </div>

              <div style={{ fontSize: 13, fontWeight: 650, color: 'var(--text-primary)' }}>
                {segment.label}
              </div>

              {segment.note ? (
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {segment.note}
                </div>
              ) : (
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {line.summary}
                </div>
              )}

              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: 8,
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: 11.5,
                  color: 'var(--text-muted)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                  <span>{line.cities.map((c) => CITY_META[c].name).join('·')}</span>
                  <span>·</span>
                  <span>{SYSTEM_META[line.systemType].shortLabel}</span>
                  <span>·</span>
                  <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                    {CHANGE_TEXT[segment.changeKind]}
                  </span>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 3,
                    color: 'var(--accent-primary)',
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  地图定位 <ArrowRight size={12} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
