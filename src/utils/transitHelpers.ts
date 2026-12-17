import { TRANSIT_LINES } from '../data/lines';
import { STATION_MAP, STATIONS } from '../data/stations';
import type {
  FilterState,
  LineSegment,
  MapMode,
  Phase,
  Station,
  TransitLine,
} from '../types/transit';

export interface IndexedSegment {
  line: TransitLine;
  segment: LineSegment;
}

/**
 * Determine whether a phase belongs to a given map snapshot
 */
export function isPhaseVisibleInMode(
  phase: Phase,
  mode: MapMode,
  filters: FilterState
): boolean {
  if (mode === 'timeline_gz_now') {
    return phase === 'current_gz';
  }
  if (mode === 'timeline_gba_2026') {
    return phase === 'current_gz' || phase === 'gba_existing_2026' || phase === 'new_2026';
  }
  if (mode === 'timeline_gba_2035') {
    return true;
  }
  if (mode === 'diff_now_to_2026') {
    if (phase === 'planned_2035') return false;
    if (filters.onlyNewOpenedIn2026Diff && phase === 'gba_existing_2026') return false;
    return true;
  }
  if (mode === 'diff_2026_to_2035') {
    return true;
  }
  if (phase === 'current_gz') return filters.showGzCurrentLayer;
  if (phase === 'gba_existing_2026') return filters.showGbaExistingLayer;
  if (phase === 'new_2026') return filters.showNew2026Layer;
  if (phase === 'planned_2035') return filters.showPlanned2035Layer;
  return true;
}

/**
 * Determine visual prominence ("spotlight" | "secondary" | "normal" | "muted") for a segment phase
 */
export function getSegmentEmphasis(
  phase: Phase,
  mode: MapMode
): 'spotlight' | 'secondary' | 'normal' | 'muted' {
  switch (mode) {
    case 'timeline_gz_now':
      return 'normal';
    case 'timeline_gba_2026':
      return phase === 'new_2026' ? 'spotlight' : 'normal';
    case 'timeline_gba_2035':
      return phase === 'planned_2035' ? 'secondary' : phase === 'new_2026' ? 'spotlight' : 'normal';
    case 'diff_now_to_2026':
      if (phase === 'new_2026') return 'spotlight';
      if (phase === 'gba_existing_2026') return 'secondary';
      return 'muted';
    case 'diff_2026_to_2035':
      if (phase === 'planned_2035') return 'spotlight';
      return 'muted';
    case 'diff_all_layered':
      if (phase === 'new_2026') return 'spotlight';
      if (phase === 'planned_2035') return 'secondary';
      return 'normal';
  }
}

export function getLinePhases(line: TransitLine): Set<Phase> {
  return new Set(line.segments.map((s) => s.phase));
}

export function getLineStatusSummary(line: TransitLine): {
  tag: string;
  tone: 'current' | 'new_2026' | 'planned_2035' | 'evolving';
  hasCurrent: boolean;
  hasNew2026: boolean;
  hasPlanned2035: boolean;
} {
  const phases = getLinePhases(line);
  const hasCurrent = phases.has('current_gz') || phases.has('gba_existing_2026');
  const hasNew2026 = phases.has('new_2026');
  const hasPlanned2035 = phases.has('planned_2035');

  if (hasNew2026 && hasPlanned2035) {
    return { tag: '2026贯通 · 2035延伸', tone: 'evolving', hasCurrent, hasNew2026, hasPlanned2035 };
  }
  if (hasCurrent && hasNew2026) {
    return { tag: '2026年底贯通', tone: 'new_2026', hasCurrent, hasNew2026, hasPlanned2035 };
  }
  if (hasCurrent && hasPlanned2035) {
    return { tag: '现网 → 2035延伸', tone: 'evolving', hasCurrent, hasNew2026, hasPlanned2035 };
  }
  if (hasNew2026) {
    return { tag: '2026新线开通', tone: 'new_2026', hasCurrent, hasNew2026, hasPlanned2035 };
  }
  if (hasPlanned2035) {
    return { tag: '2035+规划新线', tone: 'planned_2035', hasCurrent, hasNew2026, hasPlanned2035 };
  }
  if (phases.has('current_gz')) {
    return { tag: '广州现网已通', tone: 'current', hasCurrent, hasNew2026, hasPlanned2035 };
  }
  return { tag: '大湾区现网已通', tone: 'current', hasCurrent, hasNew2026, hasPlanned2035 };
}

export function filterTransitLines(lines: TransitLine[], filters: FilterState): TransitLine[] {
  const q = filters.search.trim().toLowerCase();

  return lines.filter((line) => {
    if (filters.phaseFilter !== 'all') {
      const st = getLineStatusSummary(line);
      if (filters.phaseFilter === 'current' && !st.hasCurrent) return false;
      if (filters.phaseFilter === 'new_2026' && !st.hasNew2026) return false;
      if (filters.phaseFilter === 'planned_2035' && !st.hasPlanned2035) return false;
      if (filters.phaseFilter === 'evolving' && !(st.hasCurrent && (st.hasNew2026 || st.hasPlanned2035))) {
        return false;
      }
    }

    if (filters.cityFilter !== 'all') {
      if (filters.cityFilter === 'cross') {
        if (line.cities.length < 2) return false;
      } else {
        if (!line.cities.includes(filters.cityFilter)) return false;
      }
    }

    if (filters.systemFilter !== 'all' && line.systemType !== filters.systemFilter) {
      return false;
    }

    if (filters.changeFilter !== 'all') {
      if (!line.segments.some((s) => s.changeKind === filters.changeFilter)) {
        return false;
      }
    }

    if (q) {
      const stationNames = line.segments
        .flatMap((s) => s.stationIds)
        .map((id) => STATION_MAP[id]?.name || '')
        .join(' ');
      const segLabels = line.segments.map((s) => `${s.label} ${s.note || ''}`).join(' ');
      const haystack = `${line.name} ${line.shortName} ${line.code} ${line.summary} ${(line.aliases || []).join(' ')} ${segLabels} ${stationNames}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });
}

export function searchStations(query: string): Station[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return STATIONS.filter((st) => {
    const hay = `${st.name} ${(st.aliases || []).join(' ')}`.toLowerCase();
    return hay.includes(q);
  }).slice(0, 14);
}

export function getStationConnections(stationId: string): Array<{
  line: TransitLine;
  segments: LineSegment[];
  earliestPhase: Phase;
}> {
  const phaseOrder: Record<Phase, number> = {
    current_gz: 0,
    gba_existing_2026: 1,
    new_2026: 2,
    planned_2035: 3,
  };

  const results: Array<{ line: TransitLine; segments: LineSegment[]; earliestPhase: Phase }> = [];

  for (const line of TRANSIT_LINES) {
    const matchedSegments = line.segments.filter((seg) => seg.stationIds.includes(stationId));
    if (matchedSegments.length > 0) {
      const earliestPhase = matchedSegments
        .map((s) => s.phase)
        .sort((a, b) => phaseOrder[a] - phaseOrder[b])[0];
      results.push({ line, segments: matchedSegments, earliestPhase });
    }
  }

  return results.sort((a, b) => phaseOrder[a.earliestPhase] - phaseOrder[b.earliestPhase]);
}

/**
 * Compute real-world geographic LatLng bounds [[south, west], [north, east]] for a line
 */
export function getLineGeoBounds(line: TransitLine): [[number, number], [number, number]] {
  const pts = line.segments
    .flatMap((s) => s.stationIds)
    .map((id) => STATION_MAP[id])
    .filter(Boolean);

  if (pts.length === 0) return [[21.95, 112.35], [23.82, 114.62]];

  let minLat = Infinity;
  let maxLat = -Infinity;
  let minLng = Infinity;
  let maxLng = -Infinity;
  for (const p of pts) {
    if (p.lat < minLat) minLat = p.lat;
    if (p.lat > maxLat) maxLat = p.lat;
    if (p.lng < minLng) minLng = p.lng;
    if (p.lng > maxLng) maxLng = p.lng;
  }

  const padLat = Math.max(0.035, (maxLat - minLat) * 0.18);
  const padLng = Math.max(0.045, (maxLng - minLng) * 0.18);
  return [
    [minLat - padLat, minLng - padLng],
    [maxLat + padLat, maxLng + padLng],
  ];
}

export interface SegmentPathData {
  lineId: string;
  segmentId: string;
  d: string;
  midPoint: { x: number; y: number };
}

function makeEdgeKey(a: string, b: string): string {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

export interface PixelRect {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

function clipEdgeToRect(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  rect: PixelRect
): [{ x: number; y: number }, { x: number; y: number }] | null {
  const dx = x1 - x0;
  const dy = y1 - y0;
  let t0 = 0;
  let t1 = 1;

  const checks: Array<[number, number]> = [
    [-dx, x0 - rect.minX],
    [dx, rect.maxX - x0],
    [-dy, y0 - rect.minY],
    [dy, rect.maxY - y0],
  ];

  for (const [p, q] of checks) {
    if (p === 0) {
      if (q < 0) return null;
    } else {
      const t = q / p;
      if (p < 0) {
        if (t > t1) return null;
        if (t > t0) t0 = t;
      } else {
        if (t < t0) return null;
        if (t < t1) t1 = t;
      }
    }
  }

  return [
    { x: x0 + t0 * dx, y: y0 + t0 * dy },
    { x: x0 + t1 * dx, y: y0 + t1 * dy },
  ];
}

function buildRoundedSubPath(pts: Array<{ x: number; y: number }>, cornerRadius: number): string {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;

  for (let i = 1; i < pts.length - 1; i++) {
    const p0 = pts[i - 1];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const v1x = p0.x - p1.x;
    const v1y = p0.y - p1.y;
    const v2x = p2.x - p1.x;
    const v2y = p2.y - p1.y;
    const d1 = Math.hypot(v1x, v1y);
    const d2 = Math.hypot(v2x, v2y);
    if (d1 < 0.5 || d2 < 0.5) continue;

    const r = Math.min(cornerRadius, d1 * 0.35, d2 * 0.35);
    if (r < 0.8) {
      d += ` L ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
      continue;
    }

    const q1x = p1.x + (v1x / d1) * r;
    const q1y = p1.y + (v1y / d1) * r;
    const q2x = p1.x + (v2x / d2) * r;
    const q2y = p1.y + (v2y / d2) * r;

    d += ` L ${q1x.toFixed(1)} ${q1y.toFixed(1)} Q ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} ${q2x.toFixed(1)} ${q2y.toFixed(1)}`;
  }

  const last = pts[pts.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

/**
 * Given a screen/pixel coordinate map of station positions (projected from Leaflet at current zoom),
 * build crisp parallel-offset rounded SVG paths for every visible segment, cleanly clipped to
 * `clipBounds` so huge off-screen coordinates never bloat mobile Chromium/Skia GPU raster layers!
 */
export function buildProjectedSegmentPaths(
  lines: TransitLine[],
  projectedStations: Record<string, { x: number; y: number }>,
  spacingPx = 4.6,
  clipBounds?: PixelRect
): Record<string, SegmentPathData> {
  const edgeUsers = new Map<string, string[]>();

  for (const line of lines) {
    for (const seg of line.segments) {
      const ids = seg.isLoop ? [...seg.stationIds, seg.stationIds[0]] : seg.stationIds;
      for (let i = 0; i < ids.length - 1; i++) {
        const key = makeEdgeKey(ids[i], ids[i + 1]);
        const list = edgeUsers.get(key) || [];
        const token = `${line.id}::${seg.id}`;
        if (!list.includes(token)) list.push(token);
        edgeUsers.set(key, list);
      }
    }
  }

  const result: Record<string, SegmentPathData> = {};

  for (const line of lines) {
    for (const seg of line.segments) {
      const ids = seg.isLoop ? [...seg.stationIds, seg.stationIds[0]] : seg.stationIds;
      const token = `${line.id}::${seg.id}`;
      const rawPts: Array<{ x: number; y: number }> = [];

      for (let i = 0; i < ids.length - 1; i++) {
        const aId = ids[i];
        const bId = ids[i + 1];
        const stA = projectedStations[aId];
        const stB = projectedStations[bId];
        if (!stA || !stB) continue;

        const key = makeEdgeKey(aId, bId);
        const users = edgeUsers.get(key) || [token];
        const slot = users.indexOf(token);
        const offsetMag = (slot - (users.length - 1) / 2) * spacingPx;

        const canonicalA = aId < bId ? stA : stB;
        const canonicalB = aId < bId ? stB : stA;
        const dx = canonicalB.x - canonicalA.x;
        const dy = canonicalB.y - canonicalA.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = (-dy / len) * offsetMag;
        const ny = (dx / len) * offsetMag;

        const pStart = { x: stA.x + nx, y: stA.y + ny };
        const pEnd = { x: stB.x + nx, y: stB.y + ny };

        if (i === 0) {
          rawPts.push(pStart);
        } else {
          const prev = rawPts[rawPts.length - 1];
          rawPts[rawPts.length - 1] = {
            x: (prev.x + pStart.x) / 2,
            y: (prev.y + pStart.y) / 2,
          };
        }
        rawPts.push(pEnd);
      }

      if (rawPts.length < 2) continue;

      // Deduplicate near-coincident points (< 0.5px) to avoid degenerate Skia Bézier tangents
      const cleanPts: Array<{ x: number; y: number }> = [rawPts[0]];
      for (let i = 1; i < rawPts.length; i++) {
        const prev = cleanPts[cleanPts.length - 1];
        if (Math.hypot(rawPts[i].x - prev.x, rawPts[i].y - prev.y) >= 0.5 || i === rawPts.length - 1) {
          cleanPts.push(rawPts[i]);
        }
      }
      if (cleanPts.length < 2) continue;

      // Clip edges to viewport clipBounds (when provided) to keep SVG path bounds compact on mobile GPUs
      const subPaths: Array<Array<{ x: number; y: number }>> = [];
      let wasClipped = false;

      if (!clipBounds) {
        subPaths.push(cleanPts);
      } else {
        let currentSub: Array<{ x: number; y: number }> = [];
        for (let i = 0; i < cleanPts.length - 1; i++) {
          const a = cleanPts[i];
          const b = cleanPts[i + 1];
          const clipped = clipEdgeToRect(a.x, a.y, b.x, b.y, clipBounds);
          if (!clipped) {
            wasClipped = true;
            if (currentSub.length >= 2) subPaths.push(currentSub);
            currentSub = [];
            continue;
          }
          const [cStart, cEnd] = clipped;
          if (
            Math.abs(cStart.x - a.x) > 0.01 ||
            Math.abs(cStart.y - a.y) > 0.01 ||
            Math.abs(cEnd.x - b.x) > 0.01 ||
            Math.abs(cEnd.y - b.y) > 0.01
          ) {
            wasClipped = true;
          }
          if (Math.hypot(cEnd.x - cStart.x, cEnd.y - cStart.y) < 0.4) continue;

          if (currentSub.length === 0) {
            currentSub = [cStart, cEnd];
          } else {
            const last = currentSub[currentSub.length - 1];
            if (Math.hypot(last.x - cStart.x, last.y - cStart.y) < 0.8) {
              currentSub.push(cEnd);
            } else {
              if (currentSub.length >= 2) subPaths.push(currentSub);
              currentSub = [cStart, cEnd];
            }
          }
        }
        if (currentSub.length >= 2) subPaths.push(currentSub);
      }

      if (subPaths.length === 0) continue;

      const cornerRadius = 9;
      const dParts: string[] = [];
      let bestMid = subPaths[0][0];
      let bestLen = -1;

      for (const sp of subPaths) {
        const part = buildRoundedSubPath(sp, cornerRadius);
        if (part) dParts.push(part);

        for (let i = 0; i < sp.length - 1; i++) {
          const segLen = Math.hypot(sp[i + 1].x - sp[i].x, sp[i + 1].y - sp[i].y);
          if (segLen > bestLen) {
            bestLen = segLen;
            bestMid = {
              x: (sp[i].x + sp[i + 1].x) / 2,
              y: (sp[i].y + sp[i + 1].y) / 2,
            };
          }
        }
      }

      if (dParts.length === 0) continue;
      let d = dParts.join(' ');
      if (seg.isLoop && !wasClipped && subPaths.length === 1) d += ' Z';

      result[seg.id] = {
        lineId: line.id,
        segmentId: seg.id,
        d,
        midPoint: bestMid,
      };
    }
  }

  return result;
}

export function computeNetworkStats(lines: TransitLine[]) {
  let gzCurrentLines = 0;
  let gba2026Lines = 0;
  const total2035Lines = lines.length;
  let new2026Segments = 0;
  let planned2035Segments = 0;
  let crossCityLines = 0;
  let crossCity2035New = 0;

  for (const line of lines) {
    const phases = getLinePhases(line);
    if (phases.has('current_gz')) gzCurrentLines++;
    if (phases.has('current_gz') || phases.has('gba_existing_2026') || phases.has('new_2026')) {
      gba2026Lines++;
    }
    if (line.cities.length >= 2) {
      crossCityLines++;
      if (line.segments.some((s) => s.phase === 'planned_2035' && s.changeKind === 'cross_city_link')) {
        crossCity2035New++;
      }
    }
    for (const seg of line.segments) {
      if (seg.phase === 'new_2026') new2026Segments++;
      if (seg.phase === 'planned_2035') planned2035Segments++;
    }
  }

  return {
    gzCurrentLines,
    gba2026Lines,
    total2035Lines,
    new2026Segments,
    planned2035Segments,
    crossCityLines,
    crossCity2035New,
    stationCount: STATIONS.length,
  };
}
