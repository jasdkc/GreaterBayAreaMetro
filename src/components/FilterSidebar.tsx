import { MapPin, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { CITY_META, SYSTEM_META } from '../data/geography';
import type { CityId, FilterState, Station, SystemType, TransitLine } from '../types/transit';
import { getLineStatusSummary } from '../utils/transitHelpers';

interface FilterSidebarProps {
  collapsed: boolean;
  onCloseMobile?: () => void;
  filters: FilterState;
  onChangeFilters: (next: Partial<FilterState>) => void;
  onResetFilters: () => void;
  filteredLines: TransitLine[];
  totalLinesCount: number;
  stationHits: Station[];
  selectedLineId: string | null;
  hoveredLineId: string | null;
  onSelectLine: (lineId: string) => void;
  onHoverLine: (lineId: string | null) => void;
  onSelectStation: (stationId: string) => void;
}

const PHASE_CHIPS: Array<{
  key: FilterState['phaseFilter'];
  label: string;
  activeClass: string;
}> = [
  { key: 'all', label: '全部', activeClass: 'active' },
  { key: 'current', label: '已开通', activeClass: 'active-green' },
  { key: 'new_2026', label: '2026年底待开', activeClass: 'active-amber' },
  { key: 'planned_2035', label: '2035规划', activeClass: 'active-purple' },
  { key: 'evolving', label: '分期延伸', activeClass: 'active' },
];

const CITY_OPTIONS: Array<{ value: FilterState['cityFilter']; label: string }> = [
  { value: 'all', label: '全部城市 (12城)' },
  { value: 'cross', label: '跨市互联通道' },
  ...(Object.keys(CITY_META) as CityId[]).map((id) => ({
    value: id,
    label: CITY_META[id].name,
  })),
];

export function FilterSidebar({
  collapsed,
  onCloseMobile,
  filters,
  onChangeFilters,
  onResetFilters,
  filteredLines,
  totalLinesCount,
  stationHits,
  selectedLineId,
  hoveredLineId,
  onSelectLine,
  onHoverLine,
  onSelectStation,
}: FilterSidebarProps) {
  const hasActiveFilter =
    filters.search.trim() !== '' ||
    filters.phaseFilter !== 'all' ||
    filters.cityFilter !== 'all' ||
    filters.systemFilter !== 'all' ||
    filters.changeFilter !== 'all';

  return (
    <>
      {!collapsed && onCloseMobile && (
        <div className="mobile-drawer-scrim" onClick={onCloseMobile} aria-hidden="true" />
      )}
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`} aria-label="分类检索与线路目录">
        <div className="sidebar-mobile-top">
          <span style={{ fontSize: 14, fontWeight: 750 }}>线路与站点检索（{filteredLines.length} 条）</span>
          {onCloseMobile && (
            <button className="icon-btn" style={{ height: 30, padding: '0 8px' }} onClick={onCloseMobile}>
              <X size={15} /> 完成
            </button>
          )}
        </div>
        <div className="sidebar-header">
        <div className="search-box">
          <Search size={15} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="搜线路/站点（如 18、佛穗莞、前海）"
            value={filters.search}
            onChange={(e) => onChangeFilters({ search: e.target.value })}
          />
          {filters.search && (
            <button
              className="search-clear"
              onClick={() => onChangeFilters({ search: '' })}
              aria-label="清空搜索"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Phase Filter Chips */}
        <div className="filter-section">
          <div className="filter-label-row">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <SlidersHorizontal size={11} /> 开通阶段筛选
            </span>
            {hasActiveFilter && (
              <button className="reset-link" onClick={onResetFilters}>
                <RotateCcw size={10} style={{ marginRight: 2, verticalAlign: 'middle' }} />
                重置筛选
              </button>
            )}
          </div>
          <div className="chip-row">
            {PHASE_CHIPS.map((c) => (
              <button
                key={c.key}
                className={`chip ${filters.phaseFilter === c.key ? c.activeClass : ''}`}
                onClick={() => onChangeFilters({ phaseFilter: c.key })}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* City & System & Change Selectors */}
        <div className="select-row">
          <select
            className="filter-select"
            value={filters.cityFilter}
            onChange={(e) => onChangeFilters({ cityFilter: e.target.value as FilterState['cityFilter'] })}
            aria-label="按城市筛选"
          >
            {CITY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={filters.systemFilter}
            onChange={(e) => onChangeFilters({ systemFilter: e.target.value as 'all' | SystemType })}
            aria-label="按轨交制式筛选"
          >
            <option value="all">全部制式</option>
            {(Object.keys(SYSTEM_META) as SystemType[]).map((k) => (
              <option key={k} value={k}>
                {SYSTEM_META[k].label}
              </option>
            ))}
          </select>
        </div>

        <div className="chip-row">
          {[
            { k: 'all', label: '全部变更' },
            { k: 'new_line', label: '全新线路' },
            { k: 'extension', label: '延长/贯通' },
            { k: 'cross_city_link', label: '跨城直通' },
          ].map((item) => (
            <button
              key={item.k}
              className={`chip ${filters.changeFilter === item.k ? 'active' : ''}`}
              onClick={() => onChangeFilters({ changeFilter: item.k as FilterState['changeFilter'] })}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-stats">
        <span>
          匹配 <strong>{filteredLines.length}</strong> / {totalLinesCount} 条线路
        </span>
        <span style={{ opacity: 0.75 }}>悬停高亮 · 再次点击独显</span>
      </div>

      <div className="sidebar-list">
        {/* Matching Station Quick Hits */}
        {stationHits.length > 0 && (
          <div className="station-hits-box">
            <div className="station-hits-title">
              <MapPin size={12} /> 匹配枢纽/站点 ({stationHits.length}) — 点击直达
            </div>
            <div className="station-hit-chips">
              {stationHits.map((st) => (
                <button
                  key={st.id}
                  className="station-hit-btn"
                  onClick={() => onSelectStation(st.id)}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: CITY_META[st.city].color,
                    }}
                  />
                  {st.name}
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                    {CITY_META[st.city].name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {filteredLines.length === 0 ? (
          <div
            style={{
              padding: '32px 16px',
              textAlign: 'center',
              color: 'var(--text-muted)',
              fontSize: 13,
            }}
          >
            没有符合当前条件的线路
            <div style={{ marginTop: 10 }}>
              <button className="icon-btn" onClick={onResetFilters}>
                重置全部条件
              </button>
            </div>
          </div>
        ) : (
          filteredLines.map((line) => {
            const st = getLineStatusSummary(line);
            const isSelected = selectedLineId === line.id;
            const isHovered = hoveredLineId === line.id;
            const cityLabel =
              line.cities.length > 1
                ? line.cities.map((c) => CITY_META[c].name).join('·')
                : CITY_META[line.cities[0]].name;

            return (
              <button
                key={line.id}
                className={`line-card ${isSelected ? 'selected' : ''}`}
                style={
                  isHovered && !isSelected
                    ? { background: 'var(--bg-hover)', borderColor: 'var(--border-strong)' }
                    : undefined
                }
                onMouseEnter={() => onHoverLine(line.id)}
                onMouseLeave={() => onHoverLine(null)}
                onClick={() => onSelectLine(line.id)}
              >
                <span className="line-badge" style={{ background: line.color }}>
                  {line.code}
                </span>
                <div className="line-card-body">
                  <div className="line-card-title">{line.name}</div>
                  <div className="line-card-meta">
                    <span className={`status-pill ${st.tone}`}>{st.tag}</span>
                    <span className="city-mini-tag">{cityLabel}</span>
                    {line.speedKmh && (
                      <span className="city-mini-tag" style={{ opacity: 0.75 }}>
                        {line.speedKmh}km/h
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
      </aside>
    </>
  );
}
