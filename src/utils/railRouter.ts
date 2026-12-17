import { TRANSIT_LINES } from '../data/lines';
import { STATION_MAP } from '../data/stations';
import type { Phase, TransitLine } from '../types/transit';

export interface RailCommuteEstimate {
  reachable: boolean;
  minutes: number;
  distanceKm: number;
  transfers: number;
  lineSequence: Array<{ lineId: string; code: string; shortName: string; color: string; stops: number }>;
  stationIds: string[];
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function phaseAllowedForEra(phase: Phase, era: 'now' | '2026' | '2035'): boolean {
  if (era === 'now') return phase === 'current_gz' || phase === 'gba_existing_2026';
  if (era === '2026') return phase !== 'planned_2035';
  return true;
}

interface Edge {
  to: string;
  line: TransitLine;
  minutes: number;
  distKm: number;
}

/**
 * Estimates rail transit time between any two GBA stations under a specific era
 * ('now' | '2026' | '2035') using Dijkstra over our 949-station graph with
 * realistic cruising speed (0.62 * design speed), 0.7 min dwell per stop, and 5 min transfer penalty.
 */
export function estimateRailCommute(
  originStationId: string,
  destStationId: string,
  era: 'now' | '2026' | '2035'
): RailCommuteEstimate {
  if (originStationId === destStationId) {
    return {
      reachable: true,
      minutes: 0,
      distanceKm: 0,
      transfers: 0,
      lineSequence: [],
      stationIds: [originStationId],
    };
  }

  // Build adjacency graph for this era using plain Record (avoids any Map shadowing issues)
  const adj: Record<string, Edge[]> = {};

  for (const line of TRANSIT_LINES) {
    const cruiseKmh = (line.speedKmh ?? 80) * (line.systemType === 'intercity' ? 0.72 : 0.58);
    for (const seg of line.segments) {
      if (!phaseAllowedForEra(seg.phase, era)) continue;
      const ids = seg.isLoop ? [...seg.stationIds, seg.stationIds[0]] : seg.stationIds;
      for (let i = 0; i < ids.length - 1; i++) {
        const aId = ids[i];
        const bId = ids[i + 1];
        const stA = STATION_MAP[aId];
        const stB = STATION_MAP[bId];
        if (!stA || !stB) continue;
        // Account for mild real track sinuosity (~1.12x straight line)
        const distKm = Math.max(0.6, haversineKm(stA.lat, stA.lng, stB.lat, stB.lng) * 1.12);
        const minutes = (distKm / cruiseKmh) * 60 + 0.65;
        if (!adj[aId]) adj[aId] = [];
        if (!adj[bId]) adj[bId] = [];
        adj[aId].push({ to: bId, line, minutes, distKm });
        adj[bId].push({ to: aId, line, minutes, distKm });
      }
    }
  }

  // State key: `${stationId}|${lineId}` to accurately charge transfer penalty
  interface NodeState {
    key: string;
    stationId: string;
    lineId: string;
    cost: number;
    distKm: number;
    transfers: number;
  }

  const bestCost: Record<string, number> = {};
  const prevState: Record<string, { prevKey: string | null; stationId: string; line: TransitLine | null }> = {};
  const queue: NodeState[] = [
    { key: `${originStationId}|START`, stationId: originStationId, lineId: 'START', cost: 0, distKm: 0, transfers: 0 },
  ];
  bestCost[`${originStationId}|START`] = 0;
  prevState[`${originStationId}|START`] = { prevKey: null, stationId: originStationId, line: null };

  let bestGoal: NodeState | null = null;

  while (queue.length > 0) {
    // Pop lowest-cost node (graph has ~950 nodes so simple scan is < 3ms!)
    let minIdx = 0;
    for (let i = 1; i < queue.length; i++) {
      if (queue[i].cost < queue[minIdx].cost) minIdx = i;
    }
    const cur = queue.splice(minIdx, 1)[0];
    if (cur.cost > (bestCost[cur.key] ?? Infinity)) continue;

    if (cur.stationId === destStationId) {
      bestGoal = cur;
      break;
    }

    const edges = adj[cur.stationId] || [];
    for (const e of edges) {
      const isTransfer = cur.lineId !== 'START' && cur.lineId !== e.line.id;
      const transferPenalty = isTransfer ? 5.5 : 0;
      const nextCost = cur.cost + e.minutes + transferPenalty;
      const nextKey = `${e.to}|${e.line.id}`;
      if (nextCost < (bestCost[nextKey] ?? Infinity)) {
        bestCost[nextKey] = nextCost;
        prevState[nextKey] = { prevKey: cur.key, stationId: e.to, line: e.line };
        queue.push({
          key: nextKey,
          stationId: e.to,
          lineId: e.line.id,
          cost: nextCost,
          distKm: cur.distKm + e.distKm,
          transfers: cur.transfers + (isTransfer ? 1 : 0),
        });
      }
    }
  }

  if (!bestGoal) {
    return {
      reachable: false,
      minutes: 0,
      distanceKm: 0,
      transfers: 0,
      lineSequence: [],
      stationIds: [],
    };
  }

  // Reconstruct path & line sequence
  const stationIds: string[] = [];
  const rawSteps: TransitLine[] = [];
  let k: string | null = bestGoal.key;
  while (k) {
    const p: { prevKey: string | null; stationId: string; line: TransitLine | null } | undefined =
      prevState[k];
    if (!p) break;
    stationIds.unshift(p.stationId);
    if (p.line) rawSteps.unshift(p.line);
    k = p.prevKey;
  }

  const lineSequence: RailCommuteEstimate['lineSequence'] = [];
  for (const l of rawSteps) {
    const last = lineSequence[lineSequence.length - 1];
    if (last && last.lineId === l.id) {
      last.stops += 1;
    } else {
      lineSequence.push({
        lineId: l.id,
        code: l.code,
        shortName: l.shortName,
        color: l.color,
        stops: 1,
      });
    }
  }

  return {
    reachable: true,
    minutes: Math.round(bestGoal.cost + 4), // +4 min entry/wait overhead
    distanceKm: Number(bestGoal.distKm.toFixed(1)),
    transfers: bestGoal.transfers,
    lineSequence,
    stationIds,
  };
}
