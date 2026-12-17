import { GitCompare, Globe, Image as ImageIcon, Map as MapIcon, Moon, Sun, Train } from 'lucide-react';
import type { AppView } from '../types/transit';

interface TopBarProps {
  activeView: AppView;
  onChangeView: (view: AppView) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  stats: {
    total2035Lines: number;
    new2026Segments: number;
    planned2035Segments: number;
    stationCount: number;
  };
}

export function TopBar({
  activeView,
  onChangeView,
  theme,
  onToggleTheme,
  stats,
}: TopBarProps) {
  return (
    <header className="topbar">
      <div className="topbar-row-main">
        <div className="topbar-brand">
          <div className="brand-icon">
            <Train size={17} />
          </div>
          <div className="brand-text">
            <span className="brand-title">轨道上的大湾区 · 轨交演进地图</span>
            <span className="brand-sub">广州现状 ↔ 2026年底大湾区 ↔ 2035+规划</span>
          </div>
        </div>

        <nav className="view-tabs view-tabs-desktop" aria-label="视图切换">
          <button
            className={`view-tab ${activeView === 'vector' ? 'active' : ''}`}
            onClick={() => onChangeView('vector')}
          >
            <MapIcon size={15} />
            交互矢量地图
          </button>
          <button
            className={`view-tab ${activeView === 'google' ? 'active' : ''}`}
            onClick={() => onChangeView('google')}
          >
            <Globe size={15} />
            Google Maps
          </button>
          <button
            className={`view-tab ${activeView === 'matrix' ? 'active' : ''}`}
            onClick={() => onChangeView('matrix')}
          >
            <GitCompare size={15} />
            差异演进清单
          </button>
          <button
            className={`view-tab ${activeView === 'original' ? 'active' : ''}`}
            onClick={() => onChangeView('original')}
          >
            <ImageIcon size={15} />
            原图卷帘对比
          </button>
        </nav>

        <div className="topbar-actions">
          <div className="kpi-pill" title="已收录大湾区12城全量轨交线路、全部换乘与非换乘站点及分期演变区段">
            <span className="kpi-dot" style={{ background: '#10b981' }} />
            <span>{stats.total2035Lines} 条线 · {stats.stationCount} 站</span>
            <span style={{ opacity: 0.4 }}>|</span>
            <span className="kpi-dot" style={{ background: '#f59e0b' }} />
            <span>2026新增 {stats.new2026Segments} 段</span>
            <span style={{ opacity: 0.4 }}>|</span>
            <span className="kpi-dot" style={{ background: '#8b5cf6' }} />
            <span>2035规划 {stats.planned2035Segments} 段</span>
          </div>

          <button
            className="icon-btn theme-toggle-btn"
            onClick={onToggleTheme}
            title={theme === 'light' ? '切换深色雷达主题（差异对比更醒目）' : '切换清透浅色主题'}
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
            <span className="theme-toggle-text">{theme === 'light' ? '夜间雷达' : '浅色纸图'}</span>
          </button>
        </div>
      </div>

      {/* Dedicated mobile 4-tab bar — all 4 tabs fit cleanly in one glance */}
      <nav className="view-tabs-mobile" aria-label="移动端视图切换">
        <button
          className={`view-tab-m ${activeView === 'vector' ? 'active' : ''}`}
          onClick={() => onChangeView('vector')}
        >
          <MapIcon size={13} />
          <span>矢量图</span>
        </button>
        <button
          className={`view-tab-m ${activeView === 'google' ? 'active' : ''}`}
          onClick={() => onChangeView('google')}
        >
          <Globe size={13} />
          <span>Google</span>
        </button>
        <button
          className={`view-tab-m ${activeView === 'matrix' ? 'active' : ''}`}
          onClick={() => onChangeView('matrix')}
        >
          <GitCompare size={13} />
          <span>差异清单</span>
        </button>
        <button
          className={`view-tab-m ${activeView === 'original' ? 'active' : ''}`}
          onClick={() => onChangeView('original')}
        >
          <ImageIcon size={13} />
          <span>原图对比</span>
        </button>
      </nav>
    </header>
  );
}
