import { useState } from 'react';
import { ExternalLink, Globe, Search } from 'lucide-react';
import type { Station } from '../types/transit';
import {
  getGoogleNearbySearchUrl,
  getGoogleStationEmbedUrl,
  getGoogleStationOpenUrl,
  type GoogleEmbedKind,
} from '../utils/googleMapsPublic';

const NEARBY_QUERIES = ['餐厅', '咖啡', '商场', '公园', '酒店', '景点'];

/**
 * 免 API Key 的 Google 地图集成：
 *  - Google Maps 公开嵌入 iframe（Google「分享 → 嵌入地图」的 output=embed 形式）
 *  - Google Maps 官方通用链接（Maps URLs）用于打开地图与周边搜索
 * 不抓取瓦片，也不把 Google 数据叠加到高德 / Leaflet 画布上。
 */
export function GoogleStationEmbed({ station }: { station: Station }) {
  const [kind, setKind] = useState<GoogleEmbedKind>('m');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div className="section-heading" style={{ justifyContent: 'space-between' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <Globe size={12} /> Google 地图 · {station.name}
        </span>
        <span style={{ display: 'inline-flex', gap: 4 }}>
          <button
            className={`region-pill ${kind === 'm' ? 'active' : ''}`}
            onClick={() => setKind('m')}
          >
            标准
          </button>
          <button
            className={`region-pill ${kind === 'k' ? 'active' : ''}`}
            onClick={() => setKind('k')}
          >
            卫星
          </button>
        </span>
      </div>
      <iframe
        key={`${station.id}-${kind}`}
        title={`Google 地图 ${station.name}`}
        src={getGoogleStationEmbedUrl(station, kind)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        style={{
          width: '100%',
          height: 210,
          border: '1px solid var(--border-subtle)',
          borderRadius: 10,
          background: 'var(--bg-surface-muted)',
        }}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'center' }}>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
          <Search size={11} /> 周边：
        </span>
        {NEARBY_QUERIES.map((q) => (
          <a
            key={q}
            className="transfer-pill"
            style={{ background: '#2563eb', textDecoration: 'none' }}
            href={getGoogleNearbySearchUrl(station, q)}
            target="_blank"
            rel="noreferrer"
          >
            {q}
          </a>
        ))}
        <a
          href={getGoogleStationOpenUrl(station)}
          target="_blank"
          rel="noreferrer"
          style={{ fontSize: 11, color: 'var(--accent-primary)', fontWeight: 600, marginLeft: 'auto', textDecoration: 'none' }}
        >
          在 Google 地图打开 <ExternalLink size={10} style={{ verticalAlign: '-1px' }} />
        </a>
      </div>
      <div style={{ fontSize: 10.5, color: 'var(--text-muted)', lineHeight: 1.45 }}>
        公开嵌入服务，无需 API Key；如嵌入地图加载较慢，可点击上方链接在 Google 地图查看。
      </div>
    </div>
  );
}
