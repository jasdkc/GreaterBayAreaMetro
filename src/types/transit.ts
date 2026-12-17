export type Phase =
  | 'current'          // ① 大湾区现状：截至 2026-12-17 已开通（12 城全部现网，含 2026 年内已开通段）
  | 'new_2026'         // ② 2026 年底前计划开通、截至 2026-12-17 尚未开通（仅广州 12 号线中段、13 号线二期西段）
  | 'planned_2035';    // ③ 2035 年+远期规划及在建中远期

export type CityId =
  | 'gz'
  | 'fs'
  | 'sz'
  | 'dg'
  | 'hk'
  | 'mo'
  | 'zh'
  | 'zs'
  | 'hz'
  | 'jm'
  | 'zq'
  | 'qy';

export type SystemType =
  | 'metro'      // 城市地铁
  | 'express'    // 市域快线 / 高速地铁 (140-160km/h)
  | 'intercity'  // 粤港澳大湾区城际铁路 / 跨境高铁
  | 'lightrail'; // 轻轨 / APM / 有轨 / 磁浮

export type ChangeKind =
  | 'existing'        // 既有线网
  | 'new_line'        // 全新线路
  | 'extension'       // 既有线延伸/中段贯通
  | 'cross_city_link'; // 跨市互联互通走廊

export type MapMode =
  | 'timeline_gba_now'   // ① 大湾区现状（截至 2026-12-17 已开通）
  | 'timeline_gba_2026'  // ② 2026年底大湾区运营图
  | 'timeline_gba_2035'  // ③ 2035年+大湾区规划图
  | 'diff_now_to_2026'   // 差异透视：大湾区现状 → 2026年底
  | 'diff_2026_to_2035'  // 差异透视：2026年底 → 2035+规划新增
  | 'diff_all_layered';  // 三期全景分层对照

export type AppView = 'vector' | 'matrix' | 'original';

export type LabelAnchor = 'top' | 'bottom' | 'left' | 'right' | 'tr' | 'tl' | 'br' | 'bl';

export interface Station {
  id: string;
  name: string;
  city: CityId;
  lat: number;
  lng: number;
  tier: 'mega' | 'major' | 'interchange' | 'standard';
  phase: Phase;
  hubType?: 'airport' | 'hsr' | 'border' | 'cbd';
  labelPos?: LabelAnchor;
  aliases?: string[];
}

export interface SegmentWaypoint {
  afterIndex: number;
  points: [number, number][];
}

export interface LineSegment {
  id: string;
  label: string;
  phase: Phase;
  changeKind: ChangeKind;
  expectedYear: string;
  stationIds: string[];
  waypoints?: SegmentWaypoint[];
  isLoop?: boolean;
  note?: string;
}

export interface TransitLine {
  id: string;
  code: string;
  name: string;
  shortName: string;
  primaryCity: CityId | 'cross';
  cities: CityId[];
  systemType: SystemType;
  color: string;
  speedKmh?: number;
  summary: string;
  aliases?: string[];
  segments: LineSegment[];
}

export interface RegionPreset {
  id: string;
  label: string;
  shortLabel: string;
  bounds: [[number, number], [number, number]];
}

export interface FilterState {
  search: string;
  phaseFilter: 'all' | 'current' | 'new_2026' | 'planned_2035' | 'evolving';
  cityFilter: 'all' | 'cross' | CityId;
  systemFilter: 'all' | SystemType;
  changeFilter: 'all' | ChangeKind;
  showCurrentLayer: boolean;
  showNew2026Layer: boolean;
  showPlanned2035Layer: boolean;
  onlyNew2026Diff: boolean;
}
