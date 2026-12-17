import { useEffect, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, RefreshCw, Sparkles, Star } from 'lucide-react';
import type { Station } from '../types/transit';

export interface NearbyPlaceItem {
  id: string;
  name: string;
  address: string;
  primaryType: string;
  rating: number | null;
  ratingCount: number | null;
  lat: number;
  lng: number;
  googleMapsURI: string | null;
}

interface GoogleStationPlacesProps {
  station: Station;
  onPlacesChange?: (places: NearbyPlaceItem[]) => void;
  onFocusPlace?: (place: NearbyPlaceItem) => void;
}

const POI_CATEGORIES: Array<{
  key: string;
  label: string;
  types: string[];
}> = [
  { key: 'all', label: '热门地标', types: ['shopping_mall', 'restaurant', 'tourist_attraction', 'park', 'cafe'] },
  { key: 'mall', label: '商圈购物', types: ['shopping_mall', 'department_store'] },
  { key: 'food', label: '美食餐饮', types: ['restaurant'] },
  { key: 'cafe', label: '咖啡茶饮', types: ['cafe'] },
  { key: 'park', label: '景点公园', types: ['tourist_attraction', 'park', 'museum'] },
  { key: 'hotel', label: '酒店住宿', types: ['lodging'] },
];

type SearchNearbyPromise = ReturnType<typeof google.maps.places.Place.searchNearby>;

/**
 * Queries real-time nearby POIs around a transit station using Google Maps Platform
 * Places API (New) `Place.searchNearby()` via `useMapsLibrary('places')`.
 * Docs: https://developers.google.com/maps/documentation/javascript/nearby-search?utm_campaign=gmp_git_agentskills_v1
 */
export function GoogleStationPlaces({
  station,
  onPlacesChange,
  onFocusPlace,
}: GoogleStationPlacesProps) {
  const placesLib = useMapsLibrary('places');

  const [categoryKey, setCategoryKey] = useState<string>('all');
  const [radiusMeters, setRadiusMeters] = useState<number>(800);
  const [retryNonce, setRetryNonce] = useState<number>(0);

  const [places, setPlaces] = useState<NearbyPlaceItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Store callback props & deduplication latches in refs (prevents infinite useEffect loops)
  const onPlacesChangeRef = useRef(onPlacesChange);
  useEffect(() => {
    onPlacesChangeRef.current = onPlacesChange;
  });

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: SearchNearbyPromise } | null>(null);

  // Extract primitive coordinates for strict dependency tracking
  const stationId = station.id;
  const stationLat = station.lat;
  const stationLng = station.lng;

  useEffect(() => {
    if (!placesLib) return;

    const requestKey = `${stationId}:${stationLat.toFixed(5)},${stationLng.toFixed(5)}:${categoryKey}:${radiusMeters}:${retryNonce}`;
    if (lastFetchedKeyRef.current === requestKey) {
      return;
    }

    let cancelled = false;
    const cat = POI_CATEGORIES.find((c) => c.key === categoryKey) ?? POI_CATEGORIES[0];

    let activePromise: SearchNearbyPromise;
    if (inFlightRef.current?.key === requestKey) {
      activePromise = inFlightRef.current.promise;
    } else {
      const request = {
        fields: [
          'id',
          'displayName',
          'location',
          'formattedAddress',
          'rating',
          'userRatingCount',
          'primaryTypeDisplayName',
          'googleMapsURI',
        ],
        locationRestriction: {
          center: { lat: stationLat, lng: stationLng },
          radius: radiusMeters,
        },
        includedPrimaryTypes: cat.types,
        maxResultCount: 10,
        rankPreference: placesLib.SearchNearbyRankPreference.POPULARITY,
        language: 'zh-CN',
        region: 'HK',
        internalUsageAttributionIds: ['gmp_git_agentskills_v1'],
      } as google.maps.places.SearchNearbyRequest;

      activePromise = placesLib.Place.searchNearby(request);
      inFlightRef.current = { key: requestKey, promise: activePromise };
    }

    setLoading(true);
    setError(null);

    activePromise
      .then((response) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        lastFetchedKeyRef.current = requestKey;
        setLoading(false);

        const items: NearbyPlaceItem[] = (response.places ?? [])
          .filter((p) => p.location != null)
          .map((p, idx) => ({
            id: p.id || `${stationId}-poi-${idx}`,
            name: p.displayName || '未命名地点',
            address: p.formattedAddress || '',
            primaryType: p.primaryTypeDisplayName || '',
            rating: typeof p.rating === 'number' ? p.rating : null,
            ratingCount: typeof p.userRatingCount === 'number' ? p.userRatingCount : null,
            lat: p.location!.lat(),
            lng: p.location!.lng(),
            googleMapsURI: p.googleMapsURI || null,
          }));

        setPlaces(items);
        onPlacesChangeRef.current?.(items);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        // Latch on error — never auto-retry failed/rate-limited Places SDK calls
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        lastFetchedKeyRef.current = requestKey;
        setLoading(false);
        setPlaces([]);
        onPlacesChangeRef.current?.([]);
        const msg = err instanceof Error ? err.message : 'Google Places API (New) 请求失败';
        setError(msg);
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, stationId, stationLat, stationLng, categoryKey, radiusMeters, retryNonce]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div className="section-heading" style={{ justifyContent: 'space-between', marginBottom: 0 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <Sparkles size={12} color="#2563eb" /> Google Places 周边商圈与地标
        </span>
        <select
          className="filter-select"
          style={{ height: 24, fontSize: 11, padding: '0 6px' }}
          value={radiusMeters}
          onChange={(e) => setRadiusMeters(Number(e.target.value))}
          aria-label="周边搜索半径"
        >
          <option value={500}>500m 内</option>
          <option value={800}>800m 内</option>
          <option value={1500}>1.5km 内</option>
        </select>
      </div>

      <div className="chip-row">
        {POI_CATEGORIES.map((c) => (
          <button
            key={c.key}
            className={`chip ${categoryKey === c.key ? 'active' : ''}`}
            onClick={() => setCategoryKey(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {!placesLib && (
        <div style={{ fontSize: 12, color: 'var(--text-muted)', padding: '10px 0' }}>
          正在加载 Google Places API (New) SDK…
        </div>
      )}

      {loading && (
        <div style={{ fontSize: 12, color: 'var(--text-muted)', padding: '10px 0' }}>
          正在实时检索 {station.name} 周边 {radiusMeters}m 热门地点…
        </div>
      )}

      {error && (
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 9,
            background: 'rgba(239, 68, 68, 0.08)',
            border: '1px solid rgba(239, 68, 68, 0.25)',
            fontSize: 11.5,
            color: '#ef4444',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          <span>Places 检索未成功：{error}</span>
          <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>
            请确认您的 Key 已启用 Places API (New) 且网络可访问 Google 服务。
          </span>
          <div>
            <button
              className="icon-btn"
              style={{ height: 26, fontSize: 11 }}
              onClick={() => setRetryNonce((n) => n + 1)}
            >
              <RefreshCw size={12} /> 手动重试
            </button>
          </div>
        </div>
      )}

      {!loading && !error && placesLib && places.length === 0 && (
        <div style={{ fontSize: 12, color: 'var(--text-muted)', padding: '8px 0' }}>
          当前半径内暂无匹配的地点，可尝试扩大搜索半径至 1.5km 或切换分类。
        </div>
      )}

      {!loading && places.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {places.map((p) => (
            <div
              key={p.id}
              className="segment-card"
              onClick={() => onFocusPlace?.(p)}
              style={{ gap: 4 }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 6 }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                  <MapPin size={12} style={{ marginRight: 4, verticalAlign: '-2px', color: '#2563eb' }} />
                  {p.name}
                </div>
                {p.rating !== null && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 2,
                      fontSize: 11,
                      fontWeight: 700,
                      color: '#d97706',
                      flexShrink: 0,
                    }}
                  >
                    <Star size={11} fill="#f59e0b" color="#f59e0b" />
                    {p.rating.toFixed(1)}
                    {p.ratingCount ? (
                      <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>({p.ratingCount})</span>
                    ) : null}
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  {p.primaryType || '周边地点'}
                </span>
                {p.googleMapsURI && (
                  <a
                    href={p.googleMapsURI}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      fontSize: 10.5,
                      color: 'var(--accent-primary)',
                      textDecoration: 'none',
                      fontWeight: 600,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 2,
                    }}
                  >
                    详情 <ExternalLink size={10} />
                  </a>
                )}
              </div>

              {p.address && (
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  {p.address}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
