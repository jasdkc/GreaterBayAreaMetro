export type Phase =
  | 'gba_2026'        // ① 2026 年底大湾区线网（含计划 2026-12-30 12:00 开通的广州 12 号线中段、13 号线二期西段）
  | 'planned_2035';   // ② 2035 年+远期规划及在建中远期（相对 2026 年底的新增）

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
  | 'timeline_gba_2026'  // ① 2026 年底大湾区线网
  | 'timeline_gba_2035'  // ② 2035 年+大湾区规划线网
  | 'diff_2026_to_2035'; // 差异透视：只对比 2035 年新增（2026 年底 → 2035+）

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
  /** 线路详情与差异清单里的小补充说明（如：计划开通时间）。 */
  openingNotice?: string;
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
  phaseFilter: 'all' | 'gba_2026' | 'planned_2035' | 'evolving';
  cityFilter: 'all' | 'cross' | CityId;
  systemFilter: 'all' | SystemType;
  changeFilter: 'all' | ChangeKind;
}
