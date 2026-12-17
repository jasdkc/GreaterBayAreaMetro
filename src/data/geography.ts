import type { CityId, Phase, RegionPreset, SystemType } from '../types/transit';

export const CITY_META: Record<
  CityId,
  {
    name: string;
    en: string;
    color: string;
    badgeBg: string;
    lat: number;
    lng: number;
  }
> = {
  gz: { name: '广州', en: 'GUANGZHOU', color: '#E11D48', badgeBg: '#FFE4E6', lat: 23.13, lng: 113.27 },
  fs: { name: '佛山', en: 'FOSHAN', color: '#EA580C', badgeBg: '#FFEDD5', lat: 23.02, lng: 113.12 },
  sz: { name: '深圳', en: 'SHENZHEN', color: '#0284C7', badgeBg: '#E0F2FE', lat: 22.55, lng: 114.06 },
  dg: { name: '东莞', en: 'DONGGUAN', color: '#059669', badgeBg: '#D1FAE5', lat: 23.02, lng: 113.75 },
  hk: { name: '香港', en: 'HONG KONG', color: '#7C3AED', badgeBg: '#EDE9FE', lat: 22.32, lng: 114.17 },
  mo: { name: '澳门', en: 'MACAU', color: '#0D9488', badgeBg: '#CCFBF1', lat: 22.17, lng: 113.55 },
  zh: { name: '珠海', en: 'ZHUHAI', color: '#2563EB', badgeBg: '#DBEAFE', lat: 22.27, lng: 113.52 },
  zs: { name: '中山', en: 'ZHONGSHAN', color: '#D97706', badgeBg: '#FEF3C7', lat: 22.52, lng: 113.39 },
  hz: { name: '惠州', en: 'HUIZHOU', color: '#16A34A', badgeBg: '#DCFCE7', lat: 23.08, lng: 114.41 },
  jm: { name: '江门', en: 'JIANGMEN', color: '#9333EA', badgeBg: '#F3E8FF', lat: 22.58, lng: 113.08 },
  zq: { name: '肇庆', en: 'ZHAOQING', color: '#4F46E5', badgeBg: '#E0E7FF', lat: 23.08, lng: 112.46 },
  qy: { name: '清远', en: 'QINGYUAN', color: '#0891B2', badgeBg: '#CFFAFE', lat: 23.68, lng: 113.06 },
};

export const PHASE_META: Record<
  Phase,
  {
    label: string;
    shortLabel: string;
    color: string;
    bgLight: string;
    bgDark: string;
    description: string;
  }
> = {
  current_gz: {
    label: '现网已开通（广州现网）',
    shortLabel: '广州现网',
    color: '#10B981',
    bgLight: '#ECFDF5',
    bgDark: 'rgba(16, 185, 129, 0.16)',
    description: '对应①《广州地铁线网示意图》已开通运营线路与广佛城际',
  },
  gba_existing_2026: {
    label: '现网已开通（大湾区既有）',
    shortLabel: '湾区既有',
    color: '#0EA5E9',
    bgLight: '#F0F9FF',
    bgDark: 'rgba(14, 165, 233, 0.16)',
    description: '对应②《2026年底大湾区运营图》涵盖的深莞港澳珠等既有轨交',
  },
  new_2026: {
    label: '2026年底预计新开通/贯通',
    shortLabel: '2026新增',
    color: '#F59E0B',
    bgLight: '#FFFBEB',
    bgDark: 'rgba(245, 158, 11, 0.2)',
    description: '①广州现状 → ②2026年底期间重点新增开通或全线贯通区段',
  },
  planned_2035: {
    label: '2035年+远期规划/在建',
    shortLabel: '2035规划',
    color: '#8B5CF6',
    bgLight: '#F5F3FF',
    bgDark: 'rgba(139, 92, 246, 0.2)',
    description: '②2026年底 → ③2035年+新增规划新线、延伸段及跨城通道',
  },
};

export const SYSTEM_META: Record<SystemType, { label: string; shortLabel: string }> = {
  metro: { label: '城市地铁', shortLabel: '地铁' },
  express: { label: '都市圈快线 (160km/h)', shortLabel: '市域快线' },
  intercity: { label: '大湾区城际 / 高铁', shortLabel: '城际铁路' },
  lightrail: { label: '轻轨 / APM / 磁浮', shortLabel: '轻轨/APM' },
};

// Real-world WGS-84 geographic bounding boxes [[south, west], [north, east]]
export const REGION_PRESETS: RegionPreset[] = [
  { id: 'all', label: '大湾区全景', shortLabel: '全景', bounds: [[21.95, 112.35], [23.82, 114.62]] },
  { id: 'gz_core', label: '广州中心城区', shortLabel: '广州核心', bounds: [[23.02, 113.17], [23.22, 113.45]] },
  { id: 'gz_fs', label: '广佛都市圈', shortLabel: '广佛都市圈', bounds: [[22.72, 112.82], [23.48, 113.68]] },
  { id: 'sz_dg', label: '深莞惠都市圈', shortLabel: '深莞惠', bounds: [[22.46, 113.58], [23.16, 114.58]] },
  { id: 'sz_hk', label: '深港跨境核心', shortLabel: '深港跨境', bounds: [[22.22, 113.76], [22.76, 114.42]] },
  { id: 'zh_mo_zs', label: '珠中江澳西岸', shortLabel: '珠中澳', bounds: [[21.98, 113.00], [22.75, 113.65]] },
];
