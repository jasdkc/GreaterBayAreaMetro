import { CITY_META } from '../data/geography';
import type { Station } from '../types/transit';
import { wgs84ToGcj02 } from './geoCoords';

/**
 * Google 地图公开服务（免 API Key）URL 构造。
 *
 * 只使用两类 Google 公开入口：
 *  1. Google Maps 公开嵌入 iframe（google.com/maps?…&output=embed）
 *  2. Google Maps 官方通用链接（Maps URLs，api=1）：搜索 / 周边 / 路线
 *
 * 不调用需要密钥的 Maps JavaScript API / Places API (New) / Routes API。
 *
 * 坐标说明：Google 地图在中国大陆的地图数据为 GCJ-02，而本项目站点数据为 WGS-84。
 * 交给 Google 前统一转换为 GCJ-02，图钉才会落在站点真实位置（与高德底图一致）。
 */
export type GoogleEmbedKind = 'm' | 'k';
export type GoogleTravelMode = 'DRIVING' | 'TRANSIT';

function toGoogleLatLng(lat: number, lng: number): [number, number] {
  return wgs84ToGcj02(lat, lng);
}

function toLatLngParam(lat: number, lng: number): string {
  const [gLat, gLng] = toGoogleLatLng(lat, lng);
  return `${gLat.toFixed(6)},${gLng.toFixed(6)}`;
}

/** 站点详情里的 Google 地图嵌入（标准地图 m / 卫星影像 k）。 */
export function getGoogleStationEmbedUrl(station: Station, kind: GoogleEmbedKind): string {
  const latLng = toLatLngParam(station.lat, station.lng);
  return `https://maps.google.com/maps?q=${latLng}&hl=zh-CN&z=16&t=${kind}&output=embed`;
}

/** 在 Google 地图中打开该站点。 */
export function getGoogleStationOpenUrl(station: Station): string {
  return `https://www.google.com/maps/search/?api=1&query=${toLatLngParam(station.lat, station.lng)}`;
}

/** 以站点为视野中心检索周边关键词（按“城市 + 站名”限定，避免同名站点串台）。 */
export function getGoogleNearbySearchUrl(station: Station, keyword: string): string {
  const [gLat, gLng] = toGoogleLatLng(station.lat, station.lng);
  const query = `${CITY_META[station.city].name}${station.name}地铁站 ${keyword}`;
  return `https://www.google.com/maps/search/${encodeURIComponent(query)}/@${gLat.toFixed(6)},${gLng.toFixed(6)},16z`;
}

/**
 * 两个站点之间的 Google 地图路线：
 *  - embedUrl：公开路线嵌入 iframe（驾车默认；公交用旧版 dirflg=r 参数，Google 会转成路线嵌入）
 *  - openUrl：官方 Maps URLs，带 travelmode，在新标签页打开完整路线与实时耗时
 */
export function getGoogleDirectionsUrls(
  origin: Station,
  destination: Station,
  mode: GoogleTravelMode
): { embedUrl: string; openUrl: string } {
  const originParam = toLatLngParam(origin.lat, origin.lng);
  const destParam = toLatLngParam(destination.lat, destination.lng);
  const travelMode = mode === 'TRANSIT' ? 'transit' : 'driving';

  return {
    embedUrl:
      `https://maps.google.com/maps?saddr=${originParam}&daddr=${destParam}&hl=zh-CN&output=embed` +
      (mode === 'TRANSIT' ? '&dirflg=r' : ''),
    openUrl:
      `https://www.google.com/maps/dir/?api=1&origin=${originParam}` +
      `&destination=${destParam}&travelmode=${travelMode}`,
  };
}
