import { useMemo, useState } from 'react';
import { ArrowRight, Compass, Flame, Layers, Rocket, Sparkles } from 'lucide-react';
import { CITY_META, SYSTEM_META } from '../data/geography';
import type { CityId, LineSegment, MapMode, TransitLine } from '../types/transit';

interface DiffMatrixViewProps {
  lines: TransitLine[];
  stats: {
    currentLines: number;
    currentSegments: number;
    total2035Lines: number;
    new2026Segments: number;
    planned2035Segments: number;
    crossCityLines: number;
    crossCity2035New: number;
  };
  onJumpToLineOnMap: (lineId: string, segmentId: string, preferredMode: MapMode) => void;
}

interface DiffEntry {
  line: TransitLine;
  segment: LineSegment;
}

export function DiffMatrixView({ lines, stats, onJumpToLineOnMap }: DiffMatrixViewProps) {
  const [tab, setTab] = useState<'to2026' | 'to2035'>('to2035');
  const [cityGroup, setCityGroup] = useState<'all' | 'cross' | CityId>('all');

  const { entries2026, entries2035 } = useMemo(() => {
    const e26: DiffEntry[] = [];
    const e35: DiffEntry[] = [];

    for (const line of lines) {
      for (const seg of line.segments) {
        if (seg.phase === 'new_2026') e26.push({ line, segment: seg });
        if (seg.phase === 'planned_2035') e35.push({ line, segment: seg });
      }
    }
    return { entries2026: e26, entries2035: e35 };
  }, [lines]);

  const activeEntries = (tab === 'to2026' ? entries2026 : entries2035).filter((item) => {
    if (cityGroup === 'all') return true;
    if (cityGroup === 'cross') return item.line.cities.length >= 2;
    return item.line.cities.includes(cityGroup);
  });

  const CHANGE_TEXT: Record<string, string> = {
    new_line: '全新线路',
    extension: '延伸 / 中段贯通',
    cross_city_link: '跨城互联大通道',
    existing: '既有线',
  };

  return (
    <div className="matrix-page">
      <div className="matrix-container">
        {/* Top Summary KPI Cards */}
        <div className="kpi-grid">
          <div className="kpi-card">
            <span className="kpi-card-label">① 大湾区现状线网</span>
            <span className="kpi-card-value" style={{ color: '#10b981' }}>
              {stats.currentLines} 条
            </span>
            <span className="kpi-card-desc">
              截至 2026-12-17 已开通 {stats.currentSegments} 段（12 城地铁、城际、有轨 / 磁浮）
            </span>
          </div>

          <div className="kpi-card">
            <span className="kpi-card-label">① → ② · 2026年底待开通/贯通</span>
            <span className="kpi-card-value" style={{ color: '#f59e0b' }}>
              +{stats.new2026Segments} 段
            </span>
            <span className="kpi-card-desc">
              仅剩广州 12 号线中段、13 号线二期西段（计划 12-30 开通）；其余 2026 年新线已开通并计入现状
            </span>
          </div>

          <div className="kpi-card">
            <span className="kpi-card-label">② → ③ · 2035+远期规划新增</span>
            <span className="kpi-card-value" style={{ color: '#8b5cf6' }}>
              +{stats.planned2035Segments} 段
            </span>
            <span className="kpi-card-desc">
              深圳五期、广18南北延、佛穗莞28号线、香港北环/港深西部等
            </span>
          </div>

          <div className="kpi-card">
            <span className="kpi-card-label">大湾区跨市直通通道（2035+）</span>
            <span className="kpi-card-value" style={{ color: '#2563eb' }}>
              {stats.crossCityLines} 条
            </span>
            <span className="kpi-card-desc">
              其中 {stats.crossCity2035New} 条为2035+重磅跨城/跨海/跨境新通道
            </span>
          </div>
        </div>

        {/* Comparison Switcher + City Filter */}
        <div className="matrix-tabs">
          <div className="mode-group">
            <button
              className={`mode-btn ${tab === 'to2026' ? 'active-diff-2026' : ''}`}
              onClick={() => {
                setTab('to2026');
                setCityGroup('all');
              }}
            >
              <Flame size={14} /> 大湾区现状 → 2026年底 待开通清单 ({entries2026.length})
            </button>
            <button
              className={`mode-btn ${tab === 'to2035' ? 'active-diff-2035' : ''}`}
              onClick={() => {
                setTab('to2035');
                setCityGroup('all');
              }}
            >
              <Rocket size={14} /> 2026年底 → 2035+ 未来规划蓝图清单 ({entries2035.length})
            </button>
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
            {tab === 'to2026' ? (
              <>
                <Sparkles size={16} color="#f59e0b" />
                <span>
                  对比<strong>① 大湾区现状图</strong>与<strong>② 2026年底大湾区图</strong>：截至 2026-12-17，仅剩
                  <strong> {entries2026.length} 个区段</strong>计划在年底前开通（广州 12 号线中段、13 号线二期西段 →
                  2026-12-30 12:00）；其余 2026 年规划新线已开通并计入现状。
                </span>
              </>
            ) : (
              <>
                <Layers size={16} color="#8b5cf6" />
                <span>
                  对比<strong>② 2026年底大湾区图</strong>与<strong>③ 2035年+规划图</strong>：以下
                  <strong> {entries2035.length} 项在建中远期及规划工程</strong>构成未来十年大湾区“1小时轨道生活圈”的核心增量。
                </span>
              </>
            )}
          </span>
          <span style={{ fontSize: 12, color: 'var(--accent-primary)', fontWeight: 600 }}>
            <Compass size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
            点击任意卡片即刻跳转地图高亮定位
          </span>
        </div>

        {/* Cards Grid */}
        <div className="diff-card-grid">
          {activeEntries.map(({ line, segment }) => {
            const is2026 = segment.phase === 'new_2026';
            return (
              <div
                key={segment.id}
                className="diff-item-card"
                onClick={() =>
                  onJumpToLineOnMap(
                    line.id,
                    segment.id,
                    is2026 ? 'diff_now_to_2026' : 'diff_2026_to_2035'
                  )
                }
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
                  <span
                    className={`status-pill ${is2026 ? 'new_2026' : 'planned_2035'}`}
                  >
                    {segment.expectedYear}
                  </span>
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
            );
          })}
        </div>
      </div>
    </div>
  );
}
