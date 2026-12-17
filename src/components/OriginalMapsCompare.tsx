import React, { useRef, useState } from 'react';
import {
  Columns,
  Layers,
  Maximize2,
  Minus,
  MoveHorizontal,
  Plus,
  Sparkles,
} from 'lucide-react';

type MapAssetKey = 'gz_now' | 'gba_2026' | 'gba_2035';
type CompareLayout = 'swipe' | 'blend' | 'side_by_side';

const BASE_URL = import.meta.env.BASE_URL;

const MAP_ASSETS: Record<
  MapAssetKey,
  { title: string; badge: string; src: string; color: string }
> = {
  gz_now: {
    title: '① 广州地铁现网示意图',
    badge: '① 现状（广州）',
    src: `${BASE_URL}maps/map-gz-current.jpg`,
    color: '#10b981',
  },
  gba_2026: {
    title: '② 粤港澳大湾区线网示意图 (2026.12.31)',
    badge: '② 2026年底大湾区',
    src: `${BASE_URL}maps/map-gba-2026.jpg`,
    color: '#f59e0b',
  },
  gba_2035: {
    title: '③ 粤港澳大湾区地铁线网示意图 (2035年+)',
    badge: '③ 2035+远期规划',
    src: `${BASE_URL}maps/map-gba-2035.jpg`,
    color: '#8b5cf6',
  },
};

export function OriginalMapsCompare() {
  const [leftKey, setLeftKey] = useState<MapAssetKey>('gba_2026');
  const [rightKey, setRightKey] = useState<MapAssetKey>('gba_2035');
  const [layout, setLayout] = useState<CompareLayout>('swipe');
  const [swipePct, setSwipePct] = useState(50);
  const [blendOpacity, setBlendOpacity] = useState(55);
  const [zoom, setZoom] = useState(1.15);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [alignGzMode, setAlignGzMode] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; pan: { x: number; y: number } } | null>(null);
  const draggingDividerRef = useRef(false);

  const applyPreset = (a: MapAssetKey, b: MapAssetKey, focusGz: boolean) => {
    setLeftKey(a);
    setRightKey(b);
    setAlignGzMode(focusGz);
    if (focusGz) {
      setZoom(1.45);
      setPan({ x: 0, y: 0 });
    } else {
      setZoom(1.1);
      setPan({ x: 0, y: 0 });
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.14 : 0.88;
    setZoom((z) => Math.min(5, Math.max(0.7, z * factor)));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (draggingDividerRef.current) return;
    setDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, pan };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (draggingDividerRef.current && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setSwipePct(Math.min(98, Math.max(2, pct)));
      return;
    }
    if (!dragging || !dragStartRef.current) return;
    setPan({
      x: dragStartRef.current.pan.x + (e.clientX - dragStartRef.current.x),
      y: dragStartRef.current.pan.y + (e.clientY - dragStartRef.current.y),
    });
  };

  const handlePointerUp = () => {
    setDragging(false);
    dragStartRef.current = null;
    draggingDividerRef.current = false;
  };

  // Optional auto-calibration transform when aligning Map 1 (GZ only) with Map 2/3 (Full GBA where GZ is top-left!)
  const getImgTransform = (key: MapAssetKey) => {
    if (alignGzMode && key !== 'gz_now') {
      // Shift & scale GBA map so Guangzhou core aligns closely with Map 1's center!
      const extraScale = key === 'gba_2026' ? 2.02 : 2.1;
      const shiftX = key === 'gba_2026' ? 245 : 262;
      const shiftY = key === 'gba_2026' ? 242 : 258;
      return `translate(${pan.x + shiftX * zoom}px, ${pan.y + shiftY * zoom}px) scale(${zoom * extraScale})`;
    }
    return `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`;
  };

  const leftAsset = MAP_ASSETS[leftKey];
  const rightAsset = MAP_ASSETS[rightKey];

  return (
    <div className="original-page">
      <div className="original-toolbar">
        {/* Quick Presets */}
        <div className="original-presets-row">
          <span className="original-presets-label">
            <Sparkles size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} />
            推荐对照组合：
          </span>
          <button
            className={`chip ${leftKey === 'gba_2026' && rightKey === 'gba_2035' ? 'active-purple' : ''}`}
            onClick={() => applyPreset('gba_2026', 'gba_2035', false)}
          >
            2026年底 ↔ 2035+大湾区（同框精准对比）
          </button>
          <button
            className={`chip ${leftKey === 'gz_now' && rightKey === 'gba_2026' ? 'active-amber' : ''}`}
            onClick={() => applyPreset('gz_now', 'gba_2026', true)}
          >
            广州现状 ↔ 2026年底（对齐广州区）
          </button>
          <button
            className={`chip ${leftKey === 'gz_now' && rightKey === 'gba_2035' ? 'active' : ''}`}
            onClick={() => applyPreset('gz_now', 'gba_2035', true)}
          >
            广州现状 ↔ 2035+规划（对齐广州区）
          </button>
        </div>

        {/* Custom Map Pickers + Layout Mode */}
        <div className="original-controls-row">
          <div className="original-pickers-row">
            <select
              className="filter-select"
              value={leftKey}
              onChange={(e) => setLeftKey(e.target.value as MapAssetKey)}
              aria-label="左侧原图"
            >
              {(Object.keys(MAP_ASSETS) as MapAssetKey[]).map((k) => (
                <option key={k} value={k}>
                  左/底图：{MAP_ASSETS[k].badge}
                </option>
              ))}
            </select>

            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>vs</span>

            <select
              className="filter-select"
              value={rightKey}
              onChange={(e) => setRightKey(e.target.value as MapAssetKey)}
              aria-label="右侧原图"
            >
              {(Object.keys(MAP_ASSETS) as MapAssetKey[]).map((k) => (
                <option key={k} value={k}>
                  右/叠图：{MAP_ASSETS[k].badge}
                </option>
              ))}
            </select>
          </div>

          <div className="mode-group original-mode-group" style={{ padding: 2 }}>
            <button
              className={`mode-btn ${layout === 'swipe' ? 'active' : ''}`}
              onClick={() => setLayout('swipe')}
            >
              <MoveHorizontal size={13} /> 卷帘拖拽
            </button>
            <button
              className={`mode-btn ${layout === 'blend' ? 'active' : ''}`}
              onClick={() => setLayout('blend')}
            >
              <Layers size={13} /> 透明叠图
            </button>
            <button
              className={`mode-btn ${layout === 'side_by_side' ? 'active' : ''}`}
              onClick={() => setLayout('side_by_side')}
            >
              <Columns size={13} /> 同步并排
            </button>
          </div>

          {layout === 'blend' && (
            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--text-secondary)',
              }}
            >
              叠图透明度 {blendOpacity}%
              <input
                type="range"
                min={0}
                max={100}
                value={blendOpacity}
                onChange={(e) => setBlendOpacity(Number(e.target.value))}
                style={{ width: 90, accentColor: '#2563eb' }}
              />
            </label>
          )}

          {(leftKey === 'gz_now' || rightKey === 'gz_now') && (
            <label className="layer-toggle" style={{ fontSize: 12 }}>
              <input
                type="checkbox"
                checked={alignGzMode}
                onChange={(e) => setAlignGzMode(e.target.checked)}
              />
              自动放大对齐广州核心区
            </label>
          )}
        </div>
      </div>

      {/* Stage */}
      <div className="original-stage" onWheel={handleWheel}>
        {layout === 'side_by_side' ? (
          <div
            className={`side-by-side-grid`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          >
            {[
              { key: leftKey, asset: leftAsset },
              { key: rightKey, asset: rightAsset },
            ].map(({ key, asset }, idx) => (
              <div key={idx} className="side-pane">
                <div className="compare-corner-tag left" style={{ borderLeft: `4px solid ${asset.color}` }}>
                  {asset.title}
                </div>
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: dragging ? 'grabbing' : 'grab',
                  }}
                >
                  <img
                    src={asset.src}
                    alt={asset.title}
                    draggable={false}
                    style={{
                      maxWidth: '92%',
                      maxHeight: '92%',
                      transform: getImgTransform(key),
                      transition: dragging ? 'none' : 'transform 0.08s ease-out',
                      boxShadow: 'var(--shadow-lg)',
                      borderRadius: 6,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            ref={stageRef}
            className={`compare-viewport ${dragging ? 'dragging' : ''}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          >
            <div className="compare-corner-tag left" style={{ borderLeft: `4px solid ${leftAsset.color}` }}>
              {layout === 'swipe' ? '左侧：' : '底图：'}
              {leftAsset.title}
            </div>
            <div className="compare-corner-tag right" style={{ borderRight: `4px solid ${rightAsset.color}` }}>
              {layout === 'swipe' ? '右侧：' : '叠图：'}
              {rightAsset.title}
            </div>

            {/* Layer 1: Left / Base Image */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none',
              }}
            >
              <img
                src={leftAsset.src}
                alt={leftAsset.title}
                draggable={false}
                style={{
                  maxWidth: '92%',
                  maxHeight: '92%',
                  transform: getImgTransform(leftKey),
                  transition: dragging ? 'none' : 'transform 0.08s ease-out',
                  borderRadius: 6,
                  boxShadow: 'var(--shadow-lg)',
                }}
              />
            </div>

            {/* Layer 2: Right / Overlay Image (clipped in swipe mode or alpha blended) */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none',
                clipPath:
                  layout === 'swipe' ? `inset(0 0 0 ${swipePct}%)` : undefined,
                opacity: layout === 'blend' ? blendOpacity / 100 : 1,
              }}
            >
              <img
                src={rightAsset.src}
                alt={rightAsset.title}
                draggable={false}
                style={{
                  maxWidth: '92%',
                  maxHeight: '92%',
                  transform: getImgTransform(rightKey),
                  transition: dragging ? 'none' : 'transform 0.08s ease-out',
                  borderRadius: 6,
                }}
              />
            </div>

            {/* Swipe Curtain Handle */}
            {layout === 'swipe' && (
            <div
              className="swipe-divider"
              style={{ left: `${swipePct}%`, touchAction: 'none' }}
              onPointerDown={(e) => {
                e.stopPropagation();
                draggingDividerRef.current = true;
                (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
              }}
            >
                <div className="swipe-handle">
                  <MoveHorizontal size={18} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Zoom Controls */}
        <div className="zoom-controls">
          <button className="zoom-btn" onClick={() => setZoom((z) => Math.min(5, z * 1.22))} title="放大原图">
            <Plus size={16} />
          </button>
          <div className="zoom-level-tag">{Math.round(zoom * 100)}%</div>
          <button className="zoom-btn" onClick={() => setZoom((z) => Math.max(0.7, z * 0.82))} title="缩小原图">
            <Minus size={16} />
          </button>
          <button
            className="zoom-btn"
            onClick={() => {
              setZoom(1.1);
              setPan({ x: 0, y: 0 });
            }}
            title="复位原图视野"
          >
            <Maximize2 size={14} />
          </button>
        </div>

        {/* Helpful tip badge */}
        <div
          className="map-legend original-tip-box"
          style={{ maxWidth: 320, fontSize: 11.5, color: 'var(--text-secondary)' }}
        >
          <strong>操作提示：</strong>滚轮缩放、拖拽画面平移。
          {layout === 'swipe'
            ? '拖动中间蓝色手柄左右扫过，直观对比原图新增线路！'
            : layout === 'blend'
              ? '滑动上方透明度滑块，看2035+新线在2026原图上渐显！'
              : '左右双图缩放与平移完全同步，方便精细核对两张图纸。'}
          <div style={{ marginTop: 6, paddingTop: 6, borderTop: '1px solid var(--border-subtle)', fontSize: 10.5 }}>
            注：原图①沿用《广州地铁现网示意图》原始资料；交互矢量图的「① 大湾区现状」已按 2026-12-17 的已开通范围升级为 12 城线网。
          </div>
        </div>
      </div>
    </div>
  );
}
