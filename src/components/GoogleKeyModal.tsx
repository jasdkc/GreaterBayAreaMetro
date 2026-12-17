import { useState } from 'react';
import { ExternalLink, KeyRound, ShieldCheck, Trash2, X } from 'lucide-react';

interface GoogleKeyModalProps {
  open: boolean;
  currentKey: string;
  isFromEnv: boolean;
  onSaveKey: (key: string) => void;
  onClearKey: () => void;
  onClose: () => void;
}

export function GoogleKeyModal({
  open,
  currentKey,
  isFromEnv,
  onSaveKey,
  onClearKey,
  onClose,
}: GoogleKeyModalProps) {
  const [draft, setDraft] = useState(currentKey);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <KeyRound size={18} color="#2563eb" />
            <h3 style={{ fontSize: 15.5, fontWeight: 750 }}>配置 Google Maps Platform API Key</h3>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="关闭">
            <X size={15} />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ fontSize: 12.5, lineHeight: 1.6, color: 'var(--text-secondary)' }}>
            接入 <strong>Google Maps 原生底图</strong>、<strong>Places API (New) 周边检索</strong> 与{' '}
            <strong>Routes API 跨城耗时对比</strong> 需要提供您的 API Key（仅保存在当前浏览器本地{' '}
            <code>localStorage</code> 或项目 <code>.env</code> 的 <code>VITE_GOOGLE_MAPS_API_KEY</code>，不会硬编码进源码）。
          </p>

          <div className="key-guide-box">
            <div style={{ fontSize: 12, fontWeight: 750, marginBottom: 6, color: 'var(--text-primary)' }}>
              🚀 原型体验推荐：免费获取 Maps Demo Key（无需绑定信用卡 / Cloud 项目）
            </div>
            <ol style={{ paddingLeft: 18, fontSize: 12, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
              <li>
                打开{' '}
                <a
                  href="https://mapsplatform.google.com/maps-demo-key?utm_campaign=gmp_git_agentskills_v1"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: 'var(--accent-primary)', fontWeight: 650 }}
                >
                  Google Maps Demo Key 页面 <ExternalLink size={11} style={{ verticalAlign: '-1px' }} />
                </a>
              </li>
              <li>登录个人 Google 账号（不要求绑定信用卡）</li>
              <li>阅读并同意 Maps Demo Project 条款</li>
              <li>点击生成并显示 Demo Key（有每日重置免费额度，仅限开发与原型测试）</li>
              <li>复制 Key 粘贴至下方输入框（或写入 <code>.env</code> 的 <code>VITE_GOOGLE_MAPS_API_KEY</code>）并保存</li>
            </ol>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}>
              API Key / Maps Demo Key
              {isFromEnv && (
                <span className="status-pill current" style={{ marginLeft: 8 }}>
                  已检测到 .env 环境变量
                </span>
              )}
            </label>
            <input
              type="password"
              className="search-input"
              style={{ paddingLeft: 12, fontFamily: 'var(--font-mono)' }}
              placeholder="粘贴您的 Google Maps API Key 或 Demo Key（如 AIza...）"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
          </div>

          <div
            style={{
              fontSize: 11.5,
              color: 'var(--text-muted)',
              lineHeight: 1.55,
              display: 'flex',
              alignItems: 'flex-start',
              gap: 6,
            }}
          >
            <ShieldCheck size={15} style={{ flexShrink: 0, marginTop: 1, color: '#10b981' }} />
            <span>
              生产环境请在{' '}
              <a
                href="https://console.cloud.google.com/google/maps-apis/credentials?utm_campaign=gmp_git_agentskills_v1"
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--accent-primary)' }}
              >
                Google Cloud Console
              </a>{' '}
              启用 <strong>Maps JavaScript API</strong>、<strong>Places API (New)</strong>、
              <strong>Routes API</strong>，并按 HTTP Referrer 与 API 范围设置密钥限制。
            </span>
          </div>
        </div>

        <div className="modal-footer">
          {currentKey && !isFromEnv && (
            <button
              className="icon-btn"
              onClick={() => {
                setDraft('');
                onClearKey();
              }}
              style={{ color: '#ef4444' }}
            >
              <Trash2 size={14} /> 清除本地 Key
            </button>
          )}
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
            <button className="icon-btn" onClick={onClose}>
              取消
            </button>
            <button
              className="icon-btn primary"
              onClick={() => {
                onSaveKey(draft.trim());
                onClose();
              }}
              disabled={!draft.trim()}
            >
              保存并启用 Google Maps
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
