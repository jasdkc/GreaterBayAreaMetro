import type { Station } from '../types/transit';

// Complete GBA Transit Stations (949 verified real-world WGS-84 stations)
// Sourced from official AMap subway networks (GCJ-02 -> WGS-84 exact inverse) + Wikipedia/OSM intercity & 2035+ hubs
export const STATIONS: Station[] = [
  {
    "id": "gz-1",
    "name": "西塱",
    "city": "gz",
    "lat": 23.067759,
    "lng": 113.226185,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-2",
    "name": "坑口",
    "city": "gz",
    "lat": 23.081569,
    "lng": 113.227169,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-3",
    "name": "花地湾",
    "city": "gz",
    "lat": 23.089744,
    "lng": 113.228702,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-4",
    "name": "芳村",
    "city": "gz",
    "lat": 23.101255,
    "lng": 113.230542,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-5",
    "name": "黄沙",
    "city": "gz",
    "lat": 23.113207,
    "lng": 113.23453,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-6",
    "name": "长寿路",
    "city": "gz",
    "lat": 23.121083,
    "lng": 113.236945,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-7",
    "name": "陈家祠",
    "city": "gz",
    "lat": 23.128407,
    "lng": 113.241114,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-8",
    "name": "西门口",
    "city": "gz",
    "lat": 23.1279,
    "lng": 113.250506,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-9",
    "name": "公园前",
    "city": "gz",
    "lat": 23.128125,
    "lng": 113.258989,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-10",
    "name": "农讲所",
    "city": "gz",
    "lat": 23.129296,
    "lng": 113.270268,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-11",
    "name": "烈士陵园",
    "city": "gz",
    "lat": 23.129367,
    "lng": 113.280318,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-12",
    "name": "东山口",
    "city": "gz",
    "lat": 23.126633,
    "lng": 113.290015,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-13",
    "name": "杨箕",
    "city": "gz",
    "lat": 23.130767,
    "lng": 113.303496,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-14",
    "name": "体育西路",
    "city": "gz",
    "lat": 23.133745,
    "lng": 113.316097,
    "tier": "mega",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-15",
    "name": "体育中心",
    "city": "gz",
    "lat": 23.137562,
    "lng": 113.322956,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-16",
    "name": "广州东站",
    "city": "gz",
    "lat": 23.15367,
    "lng": 113.31908,
    "tier": "mega",
    "phase": "current_gz",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "gz-17",
    "name": "广州南站",
    "city": "gz",
    "lat": 22.991508,
    "lng": 113.264495,
    "tier": "mega",
    "phase": "current_gz",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "gz-18",
    "name": "石壁",
    "city": "gz",
    "lat": 22.996863,
    "lng": 113.272636,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-19",
    "name": "会江",
    "city": "gz",
    "lat": 23.015757,
    "lng": 113.281056,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-20",
    "name": "南浦",
    "city": "gz",
    "lat": 23.035623,
    "lng": 113.287805,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-21",
    "name": "洛溪",
    "city": "gz",
    "lat": 23.045578,
    "lng": 113.293307,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-22",
    "name": "南洲",
    "city": "gz",
    "lat": 23.067406,
    "lng": 113.292092,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-23",
    "name": "东晓南",
    "city": "gz",
    "lat": 23.074009,
    "lng": 113.288821,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-24",
    "name": "江泰路",
    "city": "gz",
    "lat": 23.084918,
    "lng": 113.275234,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-25",
    "name": "昌岗",
    "city": "gz",
    "lat": 23.09334,
    "lng": 113.271552,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-26",
    "name": "江南西",
    "city": "gz",
    "lat": 23.0999,
    "lng": 113.268587,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-27",
    "name": "市二宫",
    "city": "gz",
    "lat": 23.108681,
    "lng": 113.264562,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-28",
    "name": "海珠广场",
    "city": "gz",
    "lat": 23.117479,
    "lng": 113.260018,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-29",
    "name": "纪念堂",
    "city": "gz",
    "lat": 23.134856,
    "lng": 113.258104,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-30",
    "name": "越秀公园",
    "city": "gz",
    "lat": 23.142716,
    "lng": 113.25604,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-31",
    "name": "广州火车站",
    "city": "gz",
    "lat": 23.150815,
    "lng": 113.251277,
    "tier": "mega",
    "phase": "current_gz",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "gz-32",
    "name": "三元里",
    "city": "gz",
    "lat": 23.16207,
    "lng": 113.251525,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-33",
    "name": "飞翔公园",
    "city": "gz",
    "lat": 23.171578,
    "lng": 113.258423,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-34",
    "name": "白云公园",
    "city": "gz",
    "lat": 23.184268,
    "lng": 113.265632,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-35",
    "name": "白云文化广场",
    "city": "gz",
    "lat": 23.192223,
    "lng": 113.270264,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-36",
    "name": "萧岗",
    "city": "gz",
    "lat": 23.201221,
    "lng": 113.275353,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-37",
    "name": "江夏",
    "city": "gz",
    "lat": 23.213935,
    "lng": 113.278103,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-38",
    "name": "黄边",
    "city": "gz",
    "lat": 23.224271,
    "lng": 113.282023,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-39",
    "name": "嘉禾望岗",
    "city": "gz",
    "lat": 23.240079,
    "lng": 113.283886,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-40",
    "name": "机场北(T2)",
    "city": "gz",
    "lat": 23.398086,
    "lng": 113.299747,
    "tier": "mega",
    "phase": "current_gz",
    "hubType": "airport",
    "aliases": []
  },
  {
    "id": "gz-41",
    "name": "机场南(1号航站楼)",
    "city": "gz",
    "lat": 23.388977,
    "lng": 113.297633,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-42",
    "name": "高增",
    "city": "gz",
    "lat": 23.357741,
    "lng": 113.29013,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-43",
    "name": "人和",
    "city": "gz",
    "lat": 23.337806,
    "lng": 113.290622,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-44",
    "name": "龙归",
    "city": "gz",
    "lat": 23.291323,
    "lng": 113.295456,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-45",
    "name": "白云大道北",
    "city": "gz",
    "lat": 23.224762,
    "lng": 113.292112,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-46",
    "name": "永泰",
    "city": "gz",
    "lat": 23.222481,
    "lng": 113.300852,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-47",
    "name": "同和",
    "city": "gz",
    "lat": 23.199633,
    "lng": 113.320844,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-48",
    "name": "京溪南方医院",
    "city": "gz",
    "lat": 23.187802,
    "lng": 113.320707,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-49",
    "name": "梅花园",
    "city": "gz",
    "lat": 23.17769,
    "lng": 113.315001,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-50",
    "name": "燕塘",
    "city": "gz",
    "lat": 23.162842,
    "lng": 113.321639,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-51",
    "name": "林和西",
    "city": "gz",
    "lat": 23.143961,
    "lng": 113.318491,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-52",
    "name": "珠江新城",
    "city": "gz",
    "lat": 23.121978,
    "lng": 113.315797,
    "tier": "mega",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-53",
    "name": "广州塔",
    "city": "gz",
    "lat": 23.109096,
    "lng": 113.318056,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-54",
    "name": "客村",
    "city": "gz",
    "lat": 23.09882,
    "lng": 113.31493,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-55",
    "name": "大塘",
    "city": "gz",
    "lat": 23.080647,
    "lng": 113.316273,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-56",
    "name": "沥滘",
    "city": "gz",
    "lat": 23.05744,
    "lng": 113.313832,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-57",
    "name": "厦滘",
    "city": "gz",
    "lat": 23.040654,
    "lng": 113.315439,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-58",
    "name": "大石",
    "city": "gz",
    "lat": 23.020415,
    "lng": 113.316345,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-59",
    "name": "汉溪长隆",
    "city": "gz",
    "lat": 22.995461,
    "lng": 113.324541,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-60",
    "name": "市桥",
    "city": "gz",
    "lat": 22.952353,
    "lng": 113.356254,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-61",
    "name": "番禺广场",
    "city": "gz",
    "lat": 22.938068,
    "lng": 113.380139,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-62",
    "name": "傍江",
    "city": "gz",
    "lat": 22.939357,
    "lng": 113.404125,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-63",
    "name": "石碁南",
    "city": "gz",
    "lat": 22.940706,
    "lng": 113.434398,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-64",
    "name": "海涌路",
    "city": "gz",
    "lat": 22.944641,
    "lng": 113.45229,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-65",
    "name": "海傍",
    "city": "gz",
    "lat": 22.942224,
    "lng": 113.469956,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-66",
    "name": "石牌桥",
    "city": "gz",
    "lat": 23.135721,
    "lng": 113.326696,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-67",
    "name": "岗顶",
    "city": "gz",
    "lat": 23.137451,
    "lng": 113.334158,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-68",
    "name": "华师",
    "city": "gz",
    "lat": 23.142848,
    "lng": 113.339875,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-69",
    "name": "五山",
    "city": "gz",
    "lat": 23.155374,
    "lng": 113.346344,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-70",
    "name": "天河客运站",
    "city": "gz",
    "lat": 23.173724,
    "lng": 113.338532,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-71",
    "name": "黄村",
    "city": "gz",
    "lat": 23.134306,
    "lng": 113.401749,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-72",
    "name": "车陂",
    "city": "gz",
    "lat": 23.127202,
    "lng": 113.390966,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-73",
    "name": "车陂南",
    "city": "gz",
    "lat": 23.118435,
    "lng": 113.384043,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-74",
    "name": "万胜围",
    "city": "gz",
    "lat": 23.100229,
    "lng": 113.379283,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-75",
    "name": "官洲",
    "city": "gz",
    "lat": 23.070301,
    "lng": 113.371457,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-76",
    "name": "大学城北",
    "city": "gz",
    "lat": 23.06047,
    "lng": 113.380284,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-77",
    "name": "大学城南",
    "city": "gz",
    "lat": 23.045938,
    "lng": 113.394959,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-78",
    "name": "新造",
    "city": "gz",
    "lat": 23.030719,
    "lng": 113.410198,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-79",
    "name": "石碁",
    "city": "gz",
    "lat": 22.9599,
    "lng": 113.459771,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-80",
    "name": "低涌",
    "city": "gz",
    "lat": 22.922263,
    "lng": 113.479445,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-81",
    "name": "东涌",
    "city": "gz",
    "lat": 22.888338,
    "lng": 113.473547,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-82",
    "name": "庆盛",
    "city": "gz",
    "lat": 22.869743,
    "lng": 113.485114,
    "tier": "major",
    "phase": "current_gz",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "gz-83",
    "name": "黄阁汽车城",
    "city": "gz",
    "lat": 22.838625,
    "lng": 113.504447,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-84",
    "name": "黄阁",
    "city": "gz",
    "lat": 22.827581,
    "lng": 113.513528,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-85",
    "name": "蕉门",
    "city": "gz",
    "lat": 22.803583,
    "lng": 113.522293,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-86",
    "name": "金洲",
    "city": "gz",
    "lat": 22.79509,
    "lng": 113.533714,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-87",
    "name": "飞沙角",
    "city": "gz",
    "lat": 22.784775,
    "lng": 113.535593,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-88",
    "name": "广隆",
    "city": "gz",
    "lat": 22.775067,
    "lng": 113.535563,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-89",
    "name": "大涌",
    "city": "gz",
    "lat": 22.762039,
    "lng": 113.550854,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-90",
    "name": "塘坑",
    "city": "gz",
    "lat": 22.756091,
    "lng": 113.56798,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-91",
    "name": "南横",
    "city": "gz",
    "lat": 22.750898,
    "lng": 113.589325,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-92",
    "name": "南沙客运港",
    "city": "gz",
    "lat": 22.769995,
    "lng": 113.605917,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-93",
    "name": "滘口",
    "city": "gz",
    "lat": 23.116443,
    "lng": 113.203081,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-94",
    "name": "坦尾",
    "city": "gz",
    "lat": 23.127891,
    "lng": 113.213041,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-95",
    "name": "中山八",
    "city": "gz",
    "lat": 23.128979,
    "lng": 113.228026,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-96",
    "name": "西场",
    "city": "gz",
    "lat": 23.140052,
    "lng": 113.232727,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-97",
    "name": "西村",
    "city": "gz",
    "lat": 23.144893,
    "lng": 113.236798,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-98",
    "name": "小北",
    "city": "gz",
    "lat": 23.142091,
    "lng": 113.271569,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-99",
    "name": "淘金",
    "city": "gz",
    "lat": 23.139024,
    "lng": 113.281202,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-100",
    "name": "区庄",
    "city": "gz",
    "lat": 23.137129,
    "lng": 113.291364,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-101",
    "name": "动物园",
    "city": "gz",
    "lat": 23.137133,
    "lng": 113.301912,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-102",
    "name": "五羊邨",
    "city": "gz",
    "lat": 23.122391,
    "lng": 113.306255,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-103",
    "name": "猎德",
    "city": "gz",
    "lat": 23.121131,
    "lng": 113.326678,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-104",
    "name": "潭村",
    "city": "gz",
    "lat": 23.119932,
    "lng": 113.340494,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-105",
    "name": "员村",
    "city": "gz",
    "lat": 23.118051,
    "lng": 113.358269,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-106",
    "name": "科韵路",
    "city": "gz",
    "lat": 23.121796,
    "lng": 113.371708,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-107",
    "name": "东圃",
    "city": "gz",
    "lat": 23.111894,
    "lng": 113.396039,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-108",
    "name": "三溪",
    "city": "gz",
    "lat": 23.106603,
    "lng": 113.410263,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-109",
    "name": "鱼珠",
    "city": "gz",
    "lat": 23.102949,
    "lng": 113.426756,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-110",
    "name": "大沙地",
    "city": "gz",
    "lat": 23.105763,
    "lng": 113.440591,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-111",
    "name": "大沙东",
    "city": "gz",
    "lat": 23.108775,
    "lng": 113.45306,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-112",
    "name": "文冲",
    "city": "gz",
    "lat": 23.106381,
    "lng": 113.463578,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-113",
    "name": "双沙",
    "city": "gz",
    "lat": 23.100505,
    "lng": 113.478911,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-114",
    "name": "庙头",
    "city": "gz",
    "lat": 23.087419,
    "lng": 113.497412,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-115",
    "name": "夏园",
    "city": "gz",
    "lat": 23.085637,
    "lng": 113.513117,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-116",
    "name": "保盈大道",
    "city": "gz",
    "lat": 23.077041,
    "lng": 113.520824,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-117",
    "name": "夏港",
    "city": "gz",
    "lat": 23.066305,
    "lng": 113.520044,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-118",
    "name": "黄埔新港",
    "city": "gz",
    "lat": 23.055115,
    "lng": 113.519585,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-119",
    "name": "香雪",
    "city": "gz",
    "lat": 23.17503,
    "lng": 113.495899,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-120",
    "name": "萝岗",
    "city": "gz",
    "lat": 23.178177,
    "lng": 113.475705,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-121",
    "name": "苏元",
    "city": "gz",
    "lat": 23.173527,
    "lng": 113.46305,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-122",
    "name": "暹岗",
    "city": "gz",
    "lat": 23.174833,
    "lng": 113.454722,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-123",
    "name": "金峰",
    "city": "gz",
    "lat": 23.183983,
    "lng": 113.445705,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-124",
    "name": "黄陂",
    "city": "gz",
    "lat": 23.190865,
    "lng": 113.428229,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-125",
    "name": "高塘石",
    "city": "gz",
    "lat": 23.193527,
    "lng": 113.404879,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-126",
    "name": "柯木塱",
    "city": "gz",
    "lat": 23.195933,
    "lng": 113.390464,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-127",
    "name": "龙洞",
    "city": "gz",
    "lat": 23.193448,
    "lng": 113.372008,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-128",
    "name": "植物园",
    "city": "gz",
    "lat": 23.192668,
    "lng": 113.360191,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-129",
    "name": "长湴",
    "city": "gz",
    "lat": 23.181038,
    "lng": 113.343969,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-130",
    "name": "天平架",
    "city": "gz",
    "lat": 23.162121,
    "lng": 113.315945,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-131",
    "name": "沙河",
    "city": "gz",
    "lat": 23.155043,
    "lng": 113.307363,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-132",
    "name": "沙河顶",
    "city": "gz",
    "lat": 23.149902,
    "lng": 113.301588,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-133",
    "name": "黄花岗",
    "city": "gz",
    "lat": 23.143767,
    "lng": 113.29454,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-134",
    "name": "东湖",
    "city": "gz",
    "lat": 23.117767,
    "lng": 113.283235,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-135",
    "name": "团一大广场",
    "city": "gz",
    "lat": 23.120785,
    "lng": 113.27293,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-136",
    "name": "北京路",
    "city": "gz",
    "lat": 23.121409,
    "lng": 113.264939,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-137",
    "name": "一德路",
    "city": "gz",
    "lat": 23.115722,
    "lng": 113.251877,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-138",
    "name": "文化公园",
    "city": "gz",
    "lat": 23.111873,
    "lng": 113.243653,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-139",
    "name": "如意坊",
    "city": "gz",
    "lat": 23.117838,
    "lng": 113.225778,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-140",
    "name": "河沙",
    "city": "gz",
    "lat": 23.138227,
    "lng": 113.212057,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-141",
    "name": "沙贝",
    "city": "gz",
    "lat": 23.155066,
    "lng": 113.20604,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-142",
    "name": "横沙",
    "city": "gz",
    "lat": 23.160814,
    "lng": 113.201426,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-143",
    "name": "浔峰岗",
    "city": "gz",
    "lat": 23.166727,
    "lng": 113.196568,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-144",
    "name": "燕山",
    "city": "gz",
    "lat": 23.197745,
    "lng": 113.469606,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-145",
    "name": "水西",
    "city": "gz",
    "lat": 23.190067,
    "lng": 113.473378,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-146",
    "name": "科丰路",
    "city": "gz",
    "lat": 23.165411,
    "lng": 113.460673,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-147",
    "name": "加庄",
    "city": "gz",
    "lat": 23.150376,
    "lng": 113.454653,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-148",
    "name": "姬堂",
    "city": "gz",
    "lat": 23.134669,
    "lng": 113.450451,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-149",
    "name": "裕丰围",
    "city": "gz",
    "lat": 23.097402,
    "lng": 113.450335,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-150",
    "name": "长洲",
    "city": "gz",
    "lat": 23.078723,
    "lng": 113.423876,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-151",
    "name": "深井",
    "city": "gz",
    "lat": 23.071229,
    "lng": 113.404038,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-152",
    "name": "板桥",
    "city": "gz",
    "lat": 23.019393,
    "lng": 113.382628,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-153",
    "name": "员岗",
    "city": "gz",
    "lat": 23.018537,
    "lng": 113.360158,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-154",
    "name": "南村万博",
    "city": "gz",
    "lat": 23.0074,
    "lng": 113.342105,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-155",
    "name": "钟村",
    "city": "gz",
    "lat": 22.989113,
    "lng": 113.311593,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-156",
    "name": "谢村",
    "city": "gz",
    "lat": 22.993287,
    "lng": 113.290482,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-157",
    "name": "大洲",
    "city": "gz",
    "lat": 22.986535,
    "lng": 113.25198,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-158",
    "name": "陈村北",
    "city": "gz",
    "lat": 22.978866,
    "lng": 113.239929,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-159",
    "name": "陈村",
    "city": "gz",
    "lat": 22.970733,
    "lng": 113.231551,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-160",
    "name": "锦龙",
    "city": "gz",
    "lat": 22.955888,
    "lng": 113.236185,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-161",
    "name": "南涌",
    "city": "gz",
    "lat": 22.942076,
    "lng": 113.232856,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-162",
    "name": "美的",
    "city": "fs",
    "lat": 22.936254,
    "lng": 113.221543,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-163",
    "name": "北滘公园",
    "city": "fs",
    "lat": 22.932689,
    "lng": 113.206577,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-164",
    "name": "美的大道",
    "city": "fs",
    "lat": 22.947484,
    "lng": 113.202418,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-165",
    "name": "滘心",
    "city": "gz",
    "lat": 23.239502,
    "lng": 113.211626,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-166",
    "name": "亭岗",
    "city": "gz",
    "lat": 23.225238,
    "lng": 113.214611,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-167",
    "name": "石井",
    "city": "gz",
    "lat": 23.21374,
    "lng": 113.226461,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-168",
    "name": "小坪",
    "city": "gz",
    "lat": 23.203168,
    "lng": 113.237721,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-169",
    "name": "石潭",
    "city": "gz",
    "lat": 23.190496,
    "lng": 113.235679,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-170",
    "name": "聚龙",
    "city": "gz",
    "lat": 23.183765,
    "lng": 113.233392,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-171",
    "name": "上步",
    "city": "gz",
    "lat": 23.173634,
    "lng": 113.230426,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-172",
    "name": "同德",
    "city": "gz",
    "lat": 23.166183,
    "lng": 113.229372,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-173",
    "name": "鹅掌坦",
    "city": "gz",
    "lat": 23.159025,
    "lng": 113.230517,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-174",
    "name": "彩虹桥",
    "city": "gz",
    "lat": 23.137578,
    "lng": 113.241199,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-175",
    "name": "华林寺",
    "city": "gz",
    "lat": 23.120359,
    "lng": 113.242008,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-176",
    "name": "同福西",
    "city": "gz",
    "lat": 23.10438,
    "lng": 113.24705,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-177",
    "name": "凤凰新村",
    "city": "gz",
    "lat": 23.097399,
    "lng": 113.250672,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-178",
    "name": "沙园",
    "city": "gz",
    "lat": 23.091321,
    "lng": 113.255261,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-179",
    "name": "宝岗大道",
    "city": "gz",
    "lat": 23.08872,
    "lng": 113.264373,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-180",
    "name": "晓港",
    "city": "gz",
    "lat": 23.095747,
    "lng": 113.276545,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-181",
    "name": "中大",
    "city": "gz",
    "lat": 23.094793,
    "lng": 113.287511,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-182",
    "name": "鹭江",
    "city": "gz",
    "lat": 23.097976,
    "lng": 113.302841,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-183",
    "name": "赤岗",
    "city": "gz",
    "lat": 23.099044,
    "lng": 113.329152,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-184",
    "name": "磨碟沙",
    "city": "gz",
    "lat": 23.101271,
    "lng": 113.335841,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-185",
    "name": "新港东",
    "city": "gz",
    "lat": 23.101276,
    "lng": 113.351536,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-186",
    "name": "琶洲",
    "city": "gz",
    "lat": 23.101055,
    "lng": 113.361209,
    "tier": "mega",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-187",
    "name": "清塘",
    "city": "gz",
    "lat": 23.374809,
    "lng": 113.257516,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-188",
    "name": "清布",
    "city": "gz",
    "lat": 23.380725,
    "lng": 113.245648,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-189",
    "name": "莲塘",
    "city": "gz",
    "lat": 23.391701,
    "lng": 113.239806,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-190",
    "name": "马鞍山公园",
    "city": "gz",
    "lat": 23.402293,
    "lng": 113.232499,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-191",
    "name": "花都广场",
    "city": "gz",
    "lat": 23.403887,
    "lng": 113.217268,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-192",
    "name": "花果山公园",
    "city": "gz",
    "lat": 23.389696,
    "lng": 113.213025,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-193",
    "name": "花城路",
    "city": "gz",
    "lat": 23.382193,
    "lng": 113.207369,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-194",
    "name": "广州北站",
    "city": "gz",
    "lat": 23.378973,
    "lng": 113.19618,
    "tier": "mega",
    "phase": "current_gz",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "gz-195",
    "name": "花都汽车城",
    "city": "gz",
    "lat": 23.382186,
    "lng": 113.174941,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-196",
    "name": "飞鹅岭",
    "city": "gz",
    "lat": 23.380814,
    "lng": 113.149655,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-197",
    "name": "花围",
    "city": "gz",
    "lat": 23.060256,
    "lng": 113.239772,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-198",
    "name": "东沙",
    "city": "gz",
    "lat": 23.059749,
    "lng": 113.258805,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-199",
    "name": "大干围",
    "city": "gz",
    "lat": 23.063218,
    "lng": 113.2782,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-200",
    "name": "工业大道南",
    "city": "gz",
    "lat": 23.07054,
    "lng": 113.283502,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-201",
    "name": "五凤",
    "city": "gz",
    "lat": 23.084675,
    "lng": 113.290714,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-202",
    "name": "中大南门",
    "city": "gz",
    "lat": 23.091618,
    "lng": 113.29096,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-203",
    "name": "滨江东路",
    "city": "gz",
    "lat": 23.106749,
    "lng": 113.286496,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-204",
    "name": "杨箕东",
    "city": "gz",
    "lat": 23.127039,
    "lng": 113.310447,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-205",
    "name": "龙潭",
    "city": "gz",
    "lat": 23.081828,
    "lng": 113.33546,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-206",
    "name": "赤沙",
    "city": "gz",
    "lat": 23.087296,
    "lng": 113.358027,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-207",
    "name": "天河公园",
    "city": "gz",
    "lat": 23.127435,
    "lng": 113.358537,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-208",
    "name": "华景路",
    "city": "gz",
    "lat": 23.136803,
    "lng": 113.354618,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-209",
    "name": "龙口西",
    "city": "gz",
    "lat": 23.144043,
    "lng": 113.332229,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-210",
    "name": "云台花园",
    "city": "gz",
    "lat": 23.156546,
    "lng": 113.287194,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-211",
    "name": "大金钟路",
    "city": "gz",
    "lat": 23.164392,
    "lng": 113.271572,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-212",
    "name": "中医药大学",
    "city": "gz",
    "lat": 23.160029,
    "lng": 113.26376,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-213",
    "name": "梓元岗",
    "city": "gz",
    "lat": 23.156126,
    "lng": 113.257751,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-214",
    "name": "流花",
    "city": "gz",
    "lat": 23.142559,
    "lng": 113.25187,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-215",
    "name": "石围塘",
    "city": "gz",
    "lat": 23.106443,
    "lng": 113.21951,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-216",
    "name": "大冲口",
    "city": "gz",
    "lat": 23.091697,
    "lng": 113.239228,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-217",
    "name": "沙涌",
    "city": "gz",
    "lat": 23.085794,
    "lng": 113.241433,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-218",
    "name": "鹤洞东",
    "city": "gz",
    "lat": 23.073968,
    "lng": 113.245863,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-219",
    "name": "棣园",
    "city": "gz",
    "lat": 23.075609,
    "lng": 113.258945,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-220",
    "name": "燕岗",
    "city": "gz",
    "lat": 23.077838,
    "lng": 113.26666,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-221",
    "name": "逸景路",
    "city": "gz",
    "lat": 23.084648,
    "lng": 113.299728,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-222",
    "name": "上涌",
    "city": "gz",
    "lat": 23.082487,
    "lng": 113.307487,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-223",
    "name": "浔峰岗北",
    "city": "gz",
    "lat": 23.175388,
    "lng": 113.201708,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-224",
    "name": "西洲",
    "city": "gz",
    "lat": 23.187253,
    "lng": 113.218762,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-225",
    "name": "广州白云站",
    "city": "gz",
    "lat": 23.193638,
    "lng": 113.242315,
    "tier": "mega",
    "phase": "current_gz",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "gz-226",
    "name": "棠涌",
    "city": "gz",
    "lat": 23.198635,
    "lng": 113.248943,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-227",
    "name": "新市墟",
    "city": "gz",
    "lat": 23.197055,
    "lng": 113.259948,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-228",
    "name": "广州体育馆",
    "city": "gz",
    "lat": 23.183301,
    "lng": 113.273048,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-229",
    "name": "二沙岛",
    "city": "gz",
    "lat": 23.112504,
    "lng": 113.298595,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-230",
    "name": "赤岗塔",
    "city": "gz",
    "lat": 23.104746,
    "lng": 113.319249,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-231",
    "name": "赤沙北",
    "city": "gz",
    "lat": 23.09275,
    "lng": 113.341399,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-232",
    "name": "北山",
    "city": "gz",
    "lat": 23.087758,
    "lng": 113.369788,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-233",
    "name": "棠下",
    "city": "gz",
    "lat": 23.128114,
    "lng": 113.376139,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-234",
    "name": "天河珠村",
    "city": "gz",
    "lat": 23.119155,
    "lng": 113.415154,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-235",
    "name": "双岗",
    "city": "gz",
    "lat": 23.09707,
    "lng": 113.468922,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-236",
    "name": "南海神庙",
    "city": "gz",
    "lat": 23.086391,
    "lng": 113.492102,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-237",
    "name": "南岗",
    "city": "gz",
    "lat": 23.098047,
    "lng": 113.536254,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-238",
    "name": "沙村",
    "city": "gz",
    "lat": 23.113436,
    "lng": 113.565287,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-239",
    "name": "白江",
    "city": "gz",
    "lat": 23.126098,
    "lng": 113.590547,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-240",
    "name": "新塘",
    "city": "gz",
    "lat": 23.134592,
    "lng": 113.599397,
    "tier": "mega",
    "phase": "current_gz",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "gz-241",
    "name": "官湖",
    "city": "gz",
    "lat": 23.140062,
    "lng": 113.631482,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-242",
    "name": "新沙",
    "city": "gz",
    "lat": 23.13968,
    "lng": 113.644316,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-243",
    "name": "乐嘉路",
    "city": "gz",
    "lat": 23.173836,
    "lng": 113.254963,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-244",
    "name": "云霄路",
    "city": "gz",
    "lat": 23.186207,
    "lng": 113.255386,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-245",
    "name": "马务",
    "city": "gz",
    "lat": 23.204642,
    "lng": 113.258457,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-246",
    "name": "鹤边",
    "city": "gz",
    "lat": 23.21565,
    "lng": 113.261278,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-247",
    "name": "鹤龙",
    "city": "gz",
    "lat": 23.225214,
    "lng": 113.266906,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-248",
    "name": "彭边",
    "city": "gz",
    "lat": 23.229824,
    "lng": 113.27623,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-249",
    "name": "白云东平",
    "city": "gz",
    "lat": 23.25374,
    "lng": 113.312434,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-250",
    "name": "夏良",
    "city": "gz",
    "lat": 23.280255,
    "lng": 113.318085,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-251",
    "name": "太和",
    "city": "gz",
    "lat": 23.301785,
    "lng": 113.341727,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-252",
    "name": "竹料",
    "city": "gz",
    "lat": 23.35095,
    "lng": 113.362822,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-253",
    "name": "钟落潭",
    "city": "gz",
    "lat": 23.378067,
    "lng": 113.395144,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-254",
    "name": "马沥",
    "city": "gz",
    "lat": 23.396332,
    "lng": 113.444895,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-255",
    "name": "新和",
    "city": "gz",
    "lat": 23.415747,
    "lng": 113.461607,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-256",
    "name": "太平",
    "city": "gz",
    "lat": 23.454641,
    "lng": 113.486579,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-257",
    "name": "神岗",
    "city": "gz",
    "lat": 23.477727,
    "lng": 113.512108,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-258",
    "name": "赤草",
    "city": "gz",
    "lat": 23.503952,
    "lng": 113.555096,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-259",
    "name": "从化客运站",
    "city": "gz",
    "lat": 23.53454,
    "lng": 113.589614,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-260",
    "name": "东风(从化)",
    "city": "gz",
    "lat": 23.569006,
    "lng": 113.595695,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": [
      "东风"
    ]
  },
  {
    "id": "gz-261",
    "name": "红卫",
    "city": "gz",
    "lat": 23.401805,
    "lng": 113.482027,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-262",
    "name": "新南",
    "city": "gz",
    "lat": 23.379803,
    "lng": 113.489868,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-263",
    "name": "枫下",
    "city": "gz",
    "lat": 23.365672,
    "lng": 113.503009,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-264",
    "name": "知识城",
    "city": "gz",
    "lat": 23.352043,
    "lng": 113.519945,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-265",
    "name": "何棠下",
    "city": "gz",
    "lat": 23.33391,
    "lng": 113.538495,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-266",
    "name": "旺村",
    "city": "gz",
    "lat": 23.325996,
    "lng": 113.546579,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-267",
    "name": "汤村",
    "city": "gz",
    "lat": 23.310151,
    "lng": 113.559549,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-268",
    "name": "镇龙北",
    "city": "gz",
    "lat": 23.292375,
    "lng": 113.571832,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-269",
    "name": "镇龙",
    "city": "gz",
    "lat": 23.28732,
    "lng": 113.587908,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-270",
    "name": "冼村",
    "city": "gz",
    "lat": 23.128318,
    "lng": 113.322738,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-271",
    "name": "沙溪",
    "city": "gz",
    "lat": 23.038067,
    "lng": 113.332746,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-272",
    "name": "横沥(南沙)",
    "city": "gz",
    "lat": 22.756165,
    "lng": 113.505826,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": [
      "横沥"
    ]
  },
  {
    "id": "gz-273",
    "name": "万顷沙",
    "city": "gz",
    "lat": 22.701381,
    "lng": 113.551928,
    "tier": "mega",
    "phase": "current_gz",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "gz-274",
    "name": "棠东",
    "city": "gz",
    "lat": 23.133479,
    "lng": 113.38381,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-275",
    "name": "大观南路",
    "city": "gz",
    "lat": 23.147062,
    "lng": 113.401421,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-276",
    "name": "天河智慧城",
    "city": "gz",
    "lat": 23.165755,
    "lng": 113.397657,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-277",
    "name": "神舟路",
    "city": "gz",
    "lat": 23.167706,
    "lng": 113.425823,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-278",
    "name": "科学城",
    "city": "gz",
    "lat": 23.168168,
    "lng": 113.44377,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-279",
    "name": "长平",
    "city": "gz",
    "lat": 23.212941,
    "lng": 113.484337,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-280",
    "name": "金坑",
    "city": "gz",
    "lat": 23.252025,
    "lng": 113.521486,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-281",
    "name": "镇龙西",
    "city": "gz",
    "lat": 23.280879,
    "lng": 113.568676,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-282",
    "name": "中新",
    "city": "gz",
    "lat": 23.288108,
    "lng": 113.608047,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-283",
    "name": "坑贝",
    "city": "gz",
    "lat": 23.281547,
    "lng": 113.637504,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-284",
    "name": "凤岗",
    "city": "gz",
    "lat": 23.278692,
    "lng": 113.665493,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-285",
    "name": "朱村",
    "city": "gz",
    "lat": 23.274991,
    "lng": 113.696228,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-286",
    "name": "山田",
    "city": "gz",
    "lat": 23.279054,
    "lng": 113.739328,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-287",
    "name": "钟岗",
    "city": "gz",
    "lat": 23.281964,
    "lng": 113.786884,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-288",
    "name": "增城广场",
    "city": "gz",
    "lat": 23.280706,
    "lng": 113.809361,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-289",
    "name": "南漖",
    "city": "gz",
    "lat": 23.053409,
    "lng": 113.243633,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-290",
    "name": "南浦西",
    "city": "gz",
    "lat": 23.04114,
    "lng": 113.255194,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-291",
    "name": "陈头岗",
    "city": "gz",
    "lat": 23.015944,
    "lng": 113.260316,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-292",
    "name": "市广路",
    "city": "gz",
    "lat": 22.974014,
    "lng": 113.331571,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-293",
    "name": "海心沙",
    "city": "gz",
    "lat": 23.113988,
    "lng": 113.318653,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-294",
    "name": "大剧院",
    "city": "gz",
    "lat": 23.118411,
    "lng": 113.319017,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-295",
    "name": "花城大道",
    "city": "gz",
    "lat": 23.121833,
    "lng": 113.31911,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-296",
    "name": "妇儿中心",
    "city": "gz",
    "lat": 23.125157,
    "lng": 113.319146,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-297",
    "name": "黄埔大道",
    "city": "gz",
    "lat": 23.129657,
    "lng": 113.319078,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-298",
    "name": "天河南",
    "city": "gz",
    "lat": 23.134177,
    "lng": 113.319067,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-299",
    "name": "体育中心南",
    "city": "gz",
    "lat": 23.136876,
    "lng": 113.318465,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-300",
    "name": "石溪",
    "city": "gz",
    "lat": 23.070624,
    "lng": 113.28061,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-301",
    "name": "鹤洞",
    "city": "gz",
    "lat": 23.075194,
    "lng": 113.23483,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-302",
    "name": "菊树",
    "city": "fs",
    "lat": 23.068542,
    "lng": 113.207513,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-303",
    "name": "龙溪",
    "city": "fs",
    "lat": 23.068669,
    "lng": 113.187008,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-304",
    "name": "金融高新区",
    "city": "fs",
    "lat": 23.068391,
    "lng": 113.153103,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-305",
    "name": "千灯湖",
    "city": "fs",
    "lat": 23.057395,
    "lng": 113.149907,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-306",
    "name": "礌岗",
    "city": "fs",
    "lat": 23.045189,
    "lng": 113.149978,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-307",
    "name": "南桂路",
    "city": "fs",
    "lat": 23.03675,
    "lng": 113.148689,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-308",
    "name": "桂城",
    "city": "fs",
    "lat": 23.034239,
    "lng": 113.135964,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-309",
    "name": "朝安",
    "city": "fs",
    "lat": 23.030232,
    "lng": 113.12806,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-310",
    "name": "普君北路",
    "city": "fs",
    "lat": 23.030223,
    "lng": 113.116753,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-311",
    "name": "祖庙",
    "city": "fs",
    "lat": 23.029613,
    "lng": 113.106608,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-312",
    "name": "同济路",
    "city": "fs",
    "lat": 23.021764,
    "lng": 113.103013,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-313",
    "name": "季华园",
    "city": "fs",
    "lat": 23.009651,
    "lng": 113.103057,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-314",
    "name": "魁奇路",
    "city": "fs",
    "lat": 22.996517,
    "lng": 113.103123,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-315",
    "name": "澜石",
    "city": "fs",
    "lat": 22.986542,
    "lng": 113.101619,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-316",
    "name": "世纪莲",
    "city": "fs",
    "lat": 22.967715,
    "lng": 113.109431,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-317",
    "name": "东平",
    "city": "fs",
    "lat": 22.967844,
    "lng": 113.123713,
    "tier": "mega",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-318",
    "name": "新城东",
    "city": "fs",
    "lat": 22.961247,
    "lng": 113.134543,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-319",
    "name": "南庄",
    "city": "fs",
    "lat": 22.985691,
    "lng": 113.001285,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-320",
    "name": "湖涌",
    "city": "fs",
    "lat": 23.005686,
    "lng": 113.006105,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-321",
    "name": "绿岛湖",
    "city": "fs",
    "lat": 23.004633,
    "lng": 113.028878,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-322",
    "name": "智慧新城",
    "city": "fs",
    "lat": 23.013759,
    "lng": 113.049996,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-323",
    "name": "张槎",
    "city": "fs",
    "lat": 23.013611,
    "lng": 113.062299,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-324",
    "name": "石湾",
    "city": "fs",
    "lat": 23.007855,
    "lng": 113.077812,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-325",
    "name": "沙岗",
    "city": "fs",
    "lat": 22.999071,
    "lng": 113.088763,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-326",
    "name": "石梁",
    "city": "fs",
    "lat": 22.995249,
    "lng": 113.113261,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-327",
    "name": "湾华",
    "city": "fs",
    "lat": 22.994646,
    "lng": 113.12629,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-328",
    "name": "登洲",
    "city": "fs",
    "lat": 22.981894,
    "lng": 113.143409,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-329",
    "name": "花卉世界",
    "city": "fs",
    "lat": 22.97601,
    "lng": 113.155916,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-330",
    "name": "仙涌",
    "city": "fs",
    "lat": 22.985692,
    "lng": 113.192887,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-331",
    "name": "石洲",
    "city": "fs",
    "lat": 22.993304,
    "lng": 113.210791,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-332",
    "name": "林岳西",
    "city": "fs",
    "lat": 22.996475,
    "lng": 113.231841,
    "tier": "major",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-333",
    "name": "林岳东(2号线)",
    "city": "fs",
    "lat": 22.996645,
    "lng": 113.244378,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-334",
    "name": "顺德学院站",
    "city": "fs",
    "lat": 22.821339,
    "lng": 113.312955,
    "tier": "major",
    "phase": "current_gz",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "fs-335",
    "name": "顺德欢乐海岸",
    "city": "fs",
    "lat": 22.821536,
    "lng": 113.301684,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-336",
    "name": "顺德一中",
    "city": "fs",
    "lat": 22.835613,
    "lng": 113.288172,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-337",
    "name": "驹荣北路",
    "city": "fs",
    "lat": 22.837698,
    "lng": 113.272149,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-338",
    "name": "东乐路",
    "city": "fs",
    "lat": 22.837656,
    "lng": 113.259218,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-339",
    "name": "大良钟楼",
    "city": "fs",
    "lat": 22.842231,
    "lng": 113.247751,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-340",
    "name": "环市北",
    "city": "fs",
    "lat": 22.855299,
    "lng": 113.23865,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-341",
    "name": "顺德人民医院",
    "city": "fs",
    "lat": 22.87045,
    "lng": 113.237082,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-342",
    "name": "荔村",
    "city": "fs",
    "lat": 22.87491,
    "lng": 113.226107,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-343",
    "name": "伦教",
    "city": "fs",
    "lat": 22.883094,
    "lng": 113.208851,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-344",
    "name": "广教",
    "city": "fs",
    "lat": 22.912041,
    "lng": 113.207202,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-345",
    "name": "高村",
    "city": "fs",
    "lat": 22.947508,
    "lng": 113.188901,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-346",
    "name": "北滘西站",
    "city": "fs",
    "lat": 22.95476,
    "lng": 113.172741,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-347",
    "name": "潭洲会展",
    "city": "fs",
    "lat": 22.951246,
    "lng": 113.15896,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-348",
    "name": "岳步",
    "city": "fs",
    "lat": 22.945617,
    "lng": 113.139224,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-349",
    "name": "大墩",
    "city": "fs",
    "lat": 22.956344,
    "lng": 113.123952,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-350",
    "name": "东平(佛山)",
    "city": "fs",
    "lat": 22.967844,
    "lng": 113.123713,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": [
      "东平"
    ]
  },
  {
    "id": "fs-351",
    "name": "亚艺公园",
    "city": "fs",
    "lat": 23.00444,
    "lng": 113.123877,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-352",
    "name": "季华六路",
    "city": "fs",
    "lat": 23.01464,
    "lng": 113.131294,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-353",
    "name": "镇安",
    "city": "fs",
    "lat": 23.019073,
    "lng": 113.138925,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-354",
    "name": "西约",
    "city": "fs",
    "lat": 23.043029,
    "lng": 113.134796,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-355",
    "name": "叠滘",
    "city": "fs",
    "lat": 23.050813,
    "lng": 113.121884,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-356",
    "name": "中山公园",
    "city": "fs",
    "lat": 23.050658,
    "lng": 113.110669,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-357",
    "name": "敦厚",
    "city": "fs",
    "lat": 23.051143,
    "lng": 113.098658,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "fs-358",
    "name": "佛山站",
    "city": "fs",
    "lat": 23.05193,
    "lng": 113.092145,
    "tier": "mega",
    "phase": "new_2026",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "fs-359",
    "name": "联和",
    "city": "fs",
    "lat": 23.062875,
    "lng": 113.079452,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-360",
    "name": "孝德东",
    "city": "fs",
    "lat": 23.069752,
    "lng": 113.063826,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-361",
    "name": "罗村",
    "city": "fs",
    "lat": 23.069567,
    "lng": 113.046582,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-362",
    "name": "佛山西站",
    "city": "fs",
    "lat": 23.081931,
    "lng": 113.028445,
    "tier": "mega",
    "phase": "current_gz",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "fs-363",
    "name": "兴业东路",
    "city": "fs",
    "lat": 23.09245,
    "lng": 113.022527,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-364",
    "name": "科盛路",
    "city": "fs",
    "lat": 23.110033,
    "lng": 113.018615,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-365",
    "name": "博爱中路",
    "city": "fs",
    "lat": 23.119515,
    "lng": 113.020285,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-366",
    "name": "南海大学城",
    "city": "fs",
    "lat": 23.142864,
    "lng": 113.026838,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-367",
    "name": "佛山大学",
    "city": "fs",
    "lat": 23.148251,
    "lng": 113.049743,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-368",
    "name": "华翠路",
    "city": "fs",
    "lat": 23.039547,
    "lng": 113.158777,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "fs-369",
    "name": "夏西",
    "city": "fs",
    "lat": 23.038447,
    "lng": 113.166633,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "fs-370",
    "name": "夏东",
    "city": "fs",
    "lat": 23.037299,
    "lng": 113.176119,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "fs-371",
    "name": "康怡公园",
    "city": "fs",
    "lat": 23.035811,
    "lng": 113.184601,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "fs-372",
    "name": "平西",
    "city": "fs",
    "lat": 23.030785,
    "lng": 113.190373,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "fs-373",
    "name": "平南",
    "city": "fs",
    "lat": 23.023219,
    "lng": 113.196414,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "fs-374",
    "name": "玉器街",
    "city": "fs",
    "lat": 23.024349,
    "lng": 113.204612,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "fs-375",
    "name": "中区",
    "city": "fs",
    "lat": 23.028309,
    "lng": 113.221,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "fs-376",
    "name": "三山新城北",
    "city": "fs",
    "lat": 23.025741,
    "lng": 113.229452,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "fs-377",
    "name": "文翰湖公园(季华实验室)",
    "city": "fs",
    "lat": 23.021733,
    "lng": 113.23049,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "fs-378",
    "name": "三山新城南",
    "city": "fs",
    "lat": 23.009141,
    "lng": 113.228956,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "fs-379",
    "name": "林岳北",
    "city": "fs",
    "lat": 23.00613,
    "lng": 113.228324,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "fs-380",
    "name": "林岳东",
    "city": "fs",
    "lat": 22.99691,
    "lng": 113.242037,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-381",
    "name": "罗湖",
    "city": "sz",
    "lat": 22.53477,
    "lng": 114.113559,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "border",
    "aliases": []
  },
  {
    "id": "sz-382",
    "name": "国贸",
    "city": "sz",
    "lat": 22.542366,
    "lng": 114.113802,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-383",
    "name": "老街",
    "city": "sz",
    "lat": 22.546917,
    "lng": 114.111829,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-384",
    "name": "大剧院",
    "city": "sz",
    "lat": 22.544482,
    "lng": 114.102691,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-385",
    "name": "科学馆",
    "city": "sz",
    "lat": 22.543301,
    "lng": 114.090045,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-386",
    "name": "华强路",
    "city": "sz",
    "lat": 22.543148,
    "lng": 114.080004,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-387",
    "name": "岗厦",
    "city": "sz",
    "lat": 22.537563,
    "lng": 114.063071,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-388",
    "name": "会展中心",
    "city": "sz",
    "lat": 22.53749,
    "lng": 114.05599,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-389",
    "name": "购物公园",
    "city": "sz",
    "lat": 22.537389,
    "lng": 114.049479,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-390",
    "name": "香蜜湖",
    "city": "sz",
    "lat": 22.541658,
    "lng": 114.033563,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-391",
    "name": "车公庙",
    "city": "sz",
    "lat": 22.539053,
    "lng": 114.020784,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-392",
    "name": "竹子林",
    "city": "sz",
    "lat": 22.536198,
    "lng": 114.0089,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-393",
    "name": "侨城东",
    "city": "sz",
    "lat": 22.535299,
    "lng": 113.991678,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-394",
    "name": "华侨城",
    "city": "sz",
    "lat": 22.536415,
    "lng": 113.980423,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-395",
    "name": "世界之窗",
    "city": "sz",
    "lat": 22.539857,
    "lng": 113.969295,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-396",
    "name": "白石洲",
    "city": "sz",
    "lat": 22.542579,
    "lng": 113.962141,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-397",
    "name": "高新园",
    "city": "sz",
    "lat": 22.54324,
    "lng": 113.948958,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-398",
    "name": "深大",
    "city": "sz",
    "lat": 22.541689,
    "lng": 113.939301,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-399",
    "name": "桃园",
    "city": "sz",
    "lat": 22.534553,
    "lng": 113.919921,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-400",
    "name": "大新",
    "city": "sz",
    "lat": 22.535284,
    "lng": 113.910212,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-401",
    "name": "鲤鱼门",
    "city": "sz",
    "lat": 22.535059,
    "lng": 113.898211,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-402",
    "name": "前海湾",
    "city": "sz",
    "lat": 22.540173,
    "lng": 113.893059,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-403",
    "name": "新安",
    "city": "sz",
    "lat": 22.550518,
    "lng": 113.889747,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-404",
    "name": "宝安中心",
    "city": "sz",
    "lat": 22.557619,
    "lng": 113.882345,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-405",
    "name": "宝体",
    "city": "sz",
    "lat": 22.563779,
    "lng": 113.875741,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-406",
    "name": "坪洲",
    "city": "sz",
    "lat": 22.571933,
    "lng": 113.865791,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-407",
    "name": "西乡",
    "city": "sz",
    "lat": 22.578162,
    "lng": 113.85811,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-408",
    "name": "固戍",
    "city": "sz",
    "lat": 22.604345,
    "lng": 113.841812,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-409",
    "name": "后瑞",
    "city": "sz",
    "lat": 22.631791,
    "lng": 113.830437,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-410",
    "name": "机场东",
    "city": "sz",
    "lat": 22.649929,
    "lng": 113.817586,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "hubType": "airport",
    "aliases": []
  },
  {
    "id": "sz-411",
    "name": "赤湾",
    "city": "sz",
    "lat": 22.48228,
    "lng": 113.892655,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-412",
    "name": "蛇口港",
    "city": "sz",
    "lat": 22.47968,
    "lng": 113.907473,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-413",
    "name": "海上世界",
    "city": "sz",
    "lat": 22.488155,
    "lng": 113.910253,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-414",
    "name": "水湾",
    "city": "sz",
    "lat": 22.49144,
    "lng": 113.914829,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-415",
    "name": "东角头",
    "city": "sz",
    "lat": 22.489367,
    "lng": 113.92629,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-416",
    "name": "湾厦",
    "city": "sz",
    "lat": 22.496385,
    "lng": 113.93374,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-417",
    "name": "海月",
    "city": "sz",
    "lat": 22.503443,
    "lng": 113.932851,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-418",
    "name": "登良",
    "city": "sz",
    "lat": 22.51218,
    "lng": 113.932738,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-419",
    "name": "后海",
    "city": "sz",
    "lat": 22.521196,
    "lng": 113.938633,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-420",
    "name": "科苑",
    "city": "sz",
    "lat": 22.530038,
    "lng": 113.941321,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-421",
    "name": "红树湾",
    "city": "sz",
    "lat": 22.528114,
    "lng": 113.963524,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-422",
    "name": "侨城北",
    "city": "sz",
    "lat": 22.546906,
    "lng": 113.984192,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-423",
    "name": "深康",
    "city": "sz",
    "lat": 22.549341,
    "lng": 113.993866,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-424",
    "name": "安托山",
    "city": "sz",
    "lat": 22.551648,
    "lng": 114.001238,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-425",
    "name": "侨香",
    "city": "sz",
    "lat": 22.552622,
    "lng": 114.009359,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-426",
    "name": "香蜜",
    "city": "sz",
    "lat": 22.555582,
    "lng": 114.018809,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-427",
    "name": "香梅北",
    "city": "sz",
    "lat": 22.556645,
    "lng": 114.027653,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-428",
    "name": "景田",
    "city": "sz",
    "lat": 22.556177,
    "lng": 114.038259,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-429",
    "name": "莲花西",
    "city": "sz",
    "lat": 22.549411,
    "lng": 114.044938,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-430",
    "name": "福田",
    "city": "sz",
    "lat": 22.542824,
    "lng": 114.047779,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "sz-431",
    "name": "市民中心",
    "city": "sz",
    "lat": 22.544555,
    "lng": 114.055858,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-432",
    "name": "岗厦北",
    "city": "sz",
    "lat": 22.541029,
    "lng": 114.062845,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-433",
    "name": "华强北",
    "city": "sz",
    "lat": 22.547129,
    "lng": 114.080284,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-434",
    "name": "燕南",
    "city": "sz",
    "lat": 22.547224,
    "lng": 114.087432,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-435",
    "name": "湖贝",
    "city": "sz",
    "lat": 22.546977,
    "lng": 114.120342,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-436",
    "name": "黄贝岭",
    "city": "sz",
    "lat": 22.548798,
    "lng": 114.131255,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-437",
    "name": "新秀",
    "city": "sz",
    "lat": 22.550409,
    "lng": 114.143716,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-438",
    "name": "莲塘口岸",
    "city": "sz",
    "lat": 22.556256,
    "lng": 114.150553,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-439",
    "name": "仙湖路",
    "city": "sz",
    "lat": 22.566815,
    "lng": 114.1614,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-440",
    "name": "莲塘",
    "city": "sz",
    "lat": 22.566883,
    "lng": 114.169308,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-441",
    "name": "梧桐山南",
    "city": "sz",
    "lat": 22.560632,
    "lng": 114.178249,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-442",
    "name": "沙头角",
    "city": "sz",
    "lat": 22.557078,
    "lng": 114.218332,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-443",
    "name": "海山",
    "city": "sz",
    "lat": 22.558396,
    "lng": 114.232871,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-444",
    "name": "盐田港西",
    "city": "sz",
    "lat": 22.565399,
    "lng": 114.242069,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-445",
    "name": "深外高中",
    "city": "sz",
    "lat": 22.58689,
    "lng": 114.239725,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-446",
    "name": "盐田路",
    "city": "sz",
    "lat": 22.592581,
    "lng": 114.251496,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-447",
    "name": "鸿安围",
    "city": "sz",
    "lat": 22.593403,
    "lng": 114.259403,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-448",
    "name": "盐田墟",
    "city": "sz",
    "lat": 22.590173,
    "lng": 114.271551,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-449",
    "name": "大梅沙",
    "city": "sz",
    "lat": 22.596906,
    "lng": 114.302977,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-450",
    "name": "小梅沙",
    "city": "sz",
    "lat": 22.605002,
    "lng": 114.321627,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-451",
    "name": "溪涌",
    "city": "sz",
    "lat": 22.614823,
    "lng": 114.355332,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-452",
    "name": "福保",
    "city": "sz",
    "lat": 22.510617,
    "lng": 114.050484,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-453",
    "name": "益田",
    "city": "sz",
    "lat": 22.519029,
    "lng": 114.045892,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-454",
    "name": "石厦",
    "city": "sz",
    "lat": 22.526444,
    "lng": 114.048516,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-455",
    "name": "少年宫",
    "city": "sz",
    "lat": 22.551349,
    "lng": 114.055059,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-456",
    "name": "莲花村",
    "city": "sz",
    "lat": 22.551355,
    "lng": 114.062709,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-457",
    "name": "华新",
    "city": "sz",
    "lat": 22.551668,
    "lng": 114.081524,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-458",
    "name": "通新岭",
    "city": "sz",
    "lat": 22.551808,
    "lng": 114.091145,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-459",
    "name": "红岭",
    "city": "sz",
    "lat": 22.551061,
    "lng": 114.099461,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-460",
    "name": "晒布",
    "city": "sz",
    "lat": 22.551927,
    "lng": 114.117562,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-461",
    "name": "翠竹",
    "city": "sz",
    "lat": 22.558883,
    "lng": 114.124793,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-462",
    "name": "田贝",
    "city": "sz",
    "lat": 22.569974,
    "lng": 114.124962,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-463",
    "name": "水贝",
    "city": "sz",
    "lat": 22.576676,
    "lng": 114.119874,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-464",
    "name": "草埔",
    "city": "sz",
    "lat": 22.587128,
    "lng": 114.111387,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-465",
    "name": "布吉",
    "city": "sz",
    "lat": 22.605011,
    "lng": 114.116051,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "sz-466",
    "name": "木棉湾",
    "city": "sz",
    "lat": 22.609686,
    "lng": 114.125201,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-467",
    "name": "大芬",
    "city": "sz",
    "lat": 22.616888,
    "lng": 114.133287,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-468",
    "name": "丹竹头",
    "city": "sz",
    "lat": 22.622463,
    "lng": 114.142999,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-469",
    "name": "六约",
    "city": "sz",
    "lat": 22.637089,
    "lng": 114.175676,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-470",
    "name": "塘坑",
    "city": "sz",
    "lat": 22.641967,
    "lng": 114.187787,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-471",
    "name": "横岗",
    "city": "sz",
    "lat": 22.651256,
    "lng": 114.204095,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-472",
    "name": "永湖",
    "city": "sz",
    "lat": 22.661819,
    "lng": 114.213162,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-473",
    "name": "荷坳",
    "city": "sz",
    "lat": 22.675907,
    "lng": 114.219441,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-474",
    "name": "大运",
    "city": "sz",
    "lat": 22.688549,
    "lng": 114.2233,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-475",
    "name": "爱联",
    "city": "sz",
    "lat": 22.700327,
    "lng": 114.229569,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-476",
    "name": "吉祥",
    "city": "sz",
    "lat": 22.712322,
    "lng": 114.239476,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-477",
    "name": "龙城广场",
    "city": "sz",
    "lat": 22.719749,
    "lng": 114.249758,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-478",
    "name": "南联",
    "city": "sz",
    "lat": 22.724797,
    "lng": 114.260701,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-479",
    "name": "双龙",
    "city": "sz",
    "lat": 22.731627,
    "lng": 114.272591,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-480",
    "name": "梨园",
    "city": "sz",
    "lat": 22.737648,
    "lng": 114.276903,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-481",
    "name": "新生",
    "city": "sz",
    "lat": 22.750798,
    "lng": 114.278189,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-482",
    "name": "坪西",
    "city": "sz",
    "lat": 22.766232,
    "lng": 114.277404,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-483",
    "name": "低碳城",
    "city": "sz",
    "lat": 22.773806,
    "lng": 114.284515,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-484",
    "name": "白石塘",
    "city": "sz",
    "lat": 22.777899,
    "lng": 114.298015,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-485",
    "name": "富坪",
    "city": "sz",
    "lat": 22.782915,
    "lng": 114.306045,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-486",
    "name": "坪地六联",
    "city": "sz",
    "lat": 22.789721,
    "lng": 114.31718,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-487",
    "name": "福田口岸",
    "city": "sz",
    "lat": 22.517887,
    "lng": 114.062614,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "border",
    "aliases": []
  },
  {
    "id": "sz-488",
    "name": "福民",
    "city": "sz",
    "lat": 22.525939,
    "lng": 114.060799,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-489",
    "name": "莲花北",
    "city": "sz",
    "lat": 22.56326,
    "lng": 114.054291,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-490",
    "name": "上梅林",
    "city": "sz",
    "lat": 22.57318,
    "lng": 114.054304,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-491",
    "name": "民乐",
    "city": "sz",
    "lat": 22.596884,
    "lng": 114.043712,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-492",
    "name": "白石龙",
    "city": "sz",
    "lat": 22.604259,
    "lng": 114.037345,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-493",
    "name": "深圳北站",
    "city": "sz",
    "lat": 22.613598,
    "lng": 114.025803,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "sz-494",
    "name": "红山",
    "city": "sz",
    "lat": 22.62451,
    "lng": 114.018354,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-495",
    "name": "上塘",
    "city": "sz",
    "lat": 22.639887,
    "lng": 114.007817,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-496",
    "name": "龙胜",
    "city": "sz",
    "lat": 22.647571,
    "lng": 114.006991,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-497",
    "name": "龙华",
    "city": "sz",
    "lat": 22.654429,
    "lng": 114.017374,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-498",
    "name": "清湖",
    "city": "sz",
    "lat": 22.666843,
    "lng": 114.03146,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-499",
    "name": "清湖北",
    "city": "sz",
    "lat": 22.674833,
    "lng": 114.035331,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-500",
    "name": "竹村",
    "city": "sz",
    "lat": 22.689471,
    "lng": 114.035222,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-501",
    "name": "茜坑",
    "city": "sz",
    "lat": 22.699994,
    "lng": 114.035998,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-502",
    "name": "长湖",
    "city": "sz",
    "lat": 22.71349,
    "lng": 114.039699,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-503",
    "name": "观澜",
    "city": "sz",
    "lat": 22.717874,
    "lng": 114.049657,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-504",
    "name": "松元厦",
    "city": "sz",
    "lat": 22.723835,
    "lng": 114.059639,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-505",
    "name": "观澜湖",
    "city": "sz",
    "lat": 22.724281,
    "lng": 114.071134,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-506",
    "name": "牛湖",
    "city": "sz",
    "lat": 22.72726,
    "lng": 114.084113,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-507",
    "name": "荔湾",
    "city": "sz",
    "lat": 22.500872,
    "lng": 113.888609,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-508",
    "name": "铁路公园",
    "city": "sz",
    "lat": 22.505957,
    "lng": 113.885088,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-509",
    "name": "妈湾",
    "city": "sz",
    "lat": 22.51095,
    "lng": 113.881041,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-510",
    "name": "前湾公园",
    "city": "sz",
    "lat": 22.519156,
    "lng": 113.884669,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-511",
    "name": "前湾",
    "city": "sz",
    "lat": 22.524872,
    "lng": 113.89058,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-512",
    "name": "桂湾",
    "city": "sz",
    "lat": 22.53541,
    "lng": 113.893071,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-513",
    "name": "临海",
    "city": "sz",
    "lat": 22.547207,
    "lng": 113.884438,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-514",
    "name": "宝华",
    "city": "sz",
    "lat": 22.552678,
    "lng": 113.880198,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-515",
    "name": "翻身",
    "city": "sz",
    "lat": 22.562738,
    "lng": 113.888352,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-516",
    "name": "灵芝",
    "city": "sz",
    "lat": 22.572015,
    "lng": 113.899289,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-517",
    "name": "洪浪北",
    "city": "sz",
    "lat": 22.577593,
    "lng": 113.90572,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-518",
    "name": "兴东",
    "city": "sz",
    "lat": 22.584868,
    "lng": 113.91415,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-519",
    "name": "留仙洞",
    "city": "sz",
    "lat": 22.583553,
    "lng": 113.938669,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-520",
    "name": "西丽",
    "city": "sz",
    "lat": 22.583676,
    "lng": 113.949508,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "sz-521",
    "name": "大学城",
    "city": "sz",
    "lat": 22.584921,
    "lng": 113.960401,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-522",
    "name": "塘朗",
    "city": "sz",
    "lat": 22.592975,
    "lng": 113.994682,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-523",
    "name": "长岭陂",
    "city": "sz",
    "lat": 22.60224,
    "lng": 114.005263,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-524",
    "name": "民治",
    "city": "sz",
    "lat": 22.620301,
    "lng": 114.035766,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-525",
    "name": "五和",
    "city": "sz",
    "lat": 22.629544,
    "lng": 114.055564,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-526",
    "name": "坂田",
    "city": "sz",
    "lat": 22.630177,
    "lng": 114.065725,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-527",
    "name": "杨美",
    "city": "sz",
    "lat": 22.62946,
    "lng": 114.074842,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-528",
    "name": "上水径",
    "city": "sz",
    "lat": 22.624717,
    "lng": 114.10021,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-529",
    "name": "下水径",
    "city": "sz",
    "lat": 22.617507,
    "lng": 114.10554,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-530",
    "name": "长龙",
    "city": "sz",
    "lat": 22.610729,
    "lng": 114.108707,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-531",
    "name": "百鸽笼",
    "city": "sz",
    "lat": 22.598133,
    "lng": 114.125288,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-532",
    "name": "布心",
    "city": "sz",
    "lat": 22.583688,
    "lng": 114.13297,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-533",
    "name": "太安",
    "city": "sz",
    "lat": 22.576167,
    "lng": 114.132042,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-534",
    "name": "怡景",
    "city": "sz",
    "lat": 22.558563,
    "lng": 114.135046,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-535",
    "name": "东门",
    "city": "sz",
    "lat": 22.545631,
    "lng": 114.111969,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-536",
    "name": "松岗",
    "city": "sz",
    "lat": 22.774643,
    "lng": 113.82265,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-537",
    "name": "溪头",
    "city": "sz",
    "lat": 22.77757,
    "lng": 113.832634,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-538",
    "name": "松岗公园",
    "city": "sz",
    "lat": 22.780861,
    "lng": 113.843322,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-539",
    "name": "薯田埔",
    "city": "sz",
    "lat": 22.7839,
    "lng": 113.862754,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-540",
    "name": "合水口",
    "city": "sz",
    "lat": 22.784598,
    "lng": 113.876014,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-541",
    "name": "公明广场",
    "city": "sz",
    "lat": 22.780426,
    "lng": 113.886511,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-542",
    "name": "红花山",
    "city": "sz",
    "lat": 22.780687,
    "lng": 113.902412,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-543",
    "name": "楼村",
    "city": "sz",
    "lat": 22.778908,
    "lng": 113.918532,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-544",
    "name": "科学公园",
    "city": "sz",
    "lat": 22.780455,
    "lng": 113.929236,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-545",
    "name": "光明",
    "city": "sz",
    "lat": 22.774679,
    "lng": 113.940353,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-546",
    "name": "光明大街",
    "city": "sz",
    "lat": 22.764944,
    "lng": 113.937829,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-547",
    "name": "凤凰城",
    "city": "sz",
    "lat": 22.750431,
    "lng": 113.927955,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-548",
    "name": "长圳",
    "city": "sz",
    "lat": 22.729338,
    "lng": 113.926052,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-549",
    "name": "上屋",
    "city": "sz",
    "lat": 22.69186,
    "lng": 113.934918,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-550",
    "name": "官田",
    "city": "sz",
    "lat": 22.686243,
    "lng": 113.944775,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-551",
    "name": "阳台山东",
    "city": "sz",
    "lat": 22.670782,
    "lng": 113.986631,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-552",
    "name": "元芬",
    "city": "sz",
    "lat": 22.659177,
    "lng": 114.000135,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-553",
    "name": "上芬",
    "city": "sz",
    "lat": 22.643213,
    "lng": 114.011607,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-554",
    "name": "梅林关",
    "city": "sz",
    "lat": 22.596396,
    "lng": 114.048635,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-555",
    "name": "翰岭",
    "city": "sz",
    "lat": 22.576883,
    "lng": 114.063772,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-556",
    "name": "银湖",
    "city": "sz",
    "lat": 22.570991,
    "lng": 114.08472,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-557",
    "name": "八卦岭",
    "city": "sz",
    "lat": 22.564622,
    "lng": 114.08952,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-558",
    "name": "体育中心",
    "city": "sz",
    "lat": 22.557354,
    "lng": 114.090975,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-559",
    "name": "光明城",
    "city": "sz",
    "lat": 22.735993,
    "lng": 113.948673,
    "tier": "major",
    "phase": "gba_existing_2026",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "sz-560",
    "name": "虹桥公园",
    "city": "sz",
    "lat": 22.752938,
    "lng": 113.945273,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-561",
    "name": "碧眼",
    "city": "sz",
    "lat": 22.760954,
    "lng": 113.946177,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-562",
    "name": "圳美",
    "city": "sz",
    "lat": 22.790774,
    "lng": 113.944381,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-563",
    "name": "中大",
    "city": "sz",
    "lat": 22.799766,
    "lng": 113.948646,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-564",
    "name": "深理工",
    "city": "sz",
    "lat": 22.809289,
    "lng": 113.963668,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-565",
    "name": "深大丽湖",
    "city": "sz",
    "lat": 22.595815,
    "lng": 113.983424,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-566",
    "name": "北大",
    "city": "sz",
    "lat": 22.596938,
    "lng": 113.97338,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-567",
    "name": "西丽湖",
    "city": "sz",
    "lat": 22.59654,
    "lng": 113.960741,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-568",
    "name": "茶光",
    "city": "sz",
    "lat": 22.577138,
    "lng": 113.949424,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-569",
    "name": "珠光",
    "city": "sz",
    "lat": 22.571258,
    "lng": 113.955662,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-570",
    "name": "龙井",
    "city": "sz",
    "lat": 22.566963,
    "lng": 113.969763,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-571",
    "name": "桃源村",
    "city": "sz",
    "lat": 22.562834,
    "lng": 113.977022,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-572",
    "name": "深云",
    "city": "sz",
    "lat": 22.559437,
    "lng": 113.988759,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-573",
    "name": "农林",
    "city": "sz",
    "lat": 22.543239,
    "lng": 114.013107,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-574",
    "name": "上沙",
    "city": "sz",
    "lat": 22.527392,
    "lng": 114.030437,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-575",
    "name": "沙尾",
    "city": "sz",
    "lat": 22.52356,
    "lng": 114.037498,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-576",
    "name": "皇岗村",
    "city": "sz",
    "lat": 22.525862,
    "lng": 114.054714,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-577",
    "name": "皇岗口岸",
    "city": "sz",
    "lat": 22.5245,
    "lng": 114.068849,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "border",
    "aliases": []
  },
  {
    "id": "sz-578",
    "name": "赤尾",
    "city": "sz",
    "lat": 22.534064,
    "lng": 114.07847,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-579",
    "name": "华强南",
    "city": "sz",
    "lat": 22.539901,
    "lng": 114.081696,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-580",
    "name": "黄木岗",
    "city": "sz",
    "lat": 22.558385,
    "lng": 114.082104,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-581",
    "name": "红岭北",
    "city": "sz",
    "lat": 22.564709,
    "lng": 114.099191,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-582",
    "name": "笋岗",
    "city": "sz",
    "lat": 22.566087,
    "lng": 114.106177,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-583",
    "name": "洪湖",
    "city": "sz",
    "lat": 22.568743,
    "lng": 114.117362,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-584",
    "name": "梦海",
    "city": "sz",
    "lat": 22.521978,
    "lng": 113.893935,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-585",
    "name": "怡海",
    "city": "sz",
    "lat": 22.517987,
    "lng": 113.898892,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-586",
    "name": "荔林",
    "city": "sz",
    "lat": 22.514957,
    "lng": 113.908268,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-587",
    "name": "南油西",
    "city": "sz",
    "lat": 22.512126,
    "lng": 113.913544,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-588",
    "name": "南油",
    "city": "sz",
    "lat": 22.513285,
    "lng": 113.920907,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-589",
    "name": "南山书城",
    "city": "sz",
    "lat": 22.522399,
    "lng": 113.923797,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-590",
    "name": "深大南",
    "city": "sz",
    "lat": 22.529051,
    "lng": 113.930811,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-591",
    "name": "粤海门",
    "city": "sz",
    "lat": 22.535715,
    "lng": 113.940658,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-592",
    "name": "高新南",
    "city": "sz",
    "lat": 22.535809,
    "lng": 113.9452,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-593",
    "name": "红树湾南",
    "city": "sz",
    "lat": 22.525988,
    "lng": 113.966519,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-594",
    "name": "深湾",
    "city": "sz",
    "lat": 22.526024,
    "lng": 113.97369,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-595",
    "name": "深圳湾公园",
    "city": "sz",
    "lat": 22.524495,
    "lng": 113.98815,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-596",
    "name": "下沙",
    "city": "sz",
    "lat": 22.53171,
    "lng": 114.019292,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-597",
    "name": "香梅",
    "city": "sz",
    "lat": 22.548124,
    "lng": 114.034606,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-598",
    "name": "梅景",
    "city": "sz",
    "lat": 22.563799,
    "lng": 114.03286,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-599",
    "name": "下梅林",
    "city": "sz",
    "lat": 22.568433,
    "lng": 114.036686,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-600",
    "name": "梅村",
    "city": "sz",
    "lat": 22.571179,
    "lng": 114.047322,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-601",
    "name": "孖岭",
    "city": "sz",
    "lat": 22.571165,
    "lng": 114.062657,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-602",
    "name": "泥岗",
    "city": "sz",
    "lat": 22.570484,
    "lng": 114.092505,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-603",
    "name": "园岭",
    "city": "sz",
    "lat": 22.558968,
    "lng": 114.099373,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-604",
    "name": "红岭南",
    "city": "sz",
    "lat": 22.541172,
    "lng": 114.10114,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-605",
    "name": "鹿丹村",
    "city": "sz",
    "lat": 22.53839,
    "lng": 114.103506,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-606",
    "name": "人民南",
    "city": "sz",
    "lat": 22.5382,
    "lng": 114.113046,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-607",
    "name": "向西村",
    "city": "sz",
    "lat": 22.542484,
    "lng": 114.120671,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-608",
    "name": "文锦",
    "city": "sz",
    "lat": 22.544956,
    "lng": 114.125875,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-609",
    "name": "双拥街",
    "city": "sz",
    "lat": 22.701321,
    "lng": 114.127885,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-610",
    "name": "平湖",
    "city": "sz",
    "lat": 22.696337,
    "lng": 114.120699,
    "tier": "major",
    "phase": "gba_existing_2026",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "sz-611",
    "name": "禾花",
    "city": "sz",
    "lat": 22.688693,
    "lng": 114.115951,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-612",
    "name": "华南城",
    "city": "sz",
    "lat": 22.678642,
    "lng": 114.117139,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-613",
    "name": "木古",
    "city": "sz",
    "lat": 22.671998,
    "lng": 114.117392,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-614",
    "name": "上李朗",
    "city": "sz",
    "lat": 22.656725,
    "lng": 114.12197,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-615",
    "name": "凉帽山",
    "city": "sz",
    "lat": 22.648995,
    "lng": 114.11385,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-616",
    "name": "甘坑",
    "city": "sz",
    "lat": 22.650495,
    "lng": 114.100697,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-617",
    "name": "雪象",
    "city": "sz",
    "lat": 22.659587,
    "lng": 114.073829,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-618",
    "name": "岗头",
    "city": "sz",
    "lat": 22.659754,
    "lng": 114.066765,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-619",
    "name": "华为",
    "city": "sz",
    "lat": 22.65314,
    "lng": 114.062045,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-620",
    "name": "贝尔路",
    "city": "sz",
    "lat": 22.644417,
    "lng": 114.061242,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-621",
    "name": "坂田北",
    "city": "sz",
    "lat": 22.637623,
    "lng": 114.058248,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-622",
    "name": "光雅园",
    "city": "sz",
    "lat": 22.619109,
    "lng": 114.055776,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-623",
    "name": "南坑",
    "city": "sz",
    "lat": 22.613608,
    "lng": 114.05543,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-624",
    "name": "雅宝",
    "city": "sz",
    "lat": 22.607256,
    "lng": 114.055194,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-625",
    "name": "冬瓜岭",
    "city": "sz",
    "lat": 22.563145,
    "lng": 114.062472,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-626",
    "name": "碧头",
    "city": "sz",
    "lat": 22.78693,
    "lng": 113.814894,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-627",
    "name": "后亭",
    "city": "sz",
    "lat": 22.755534,
    "lng": 113.82183,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-628",
    "name": "沙井",
    "city": "sz",
    "lat": 22.73376,
    "lng": 113.819385,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-629",
    "name": "马安山",
    "city": "sz",
    "lat": 22.719899,
    "lng": 113.811938,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-630",
    "name": "塘尾",
    "city": "sz",
    "lat": 22.704982,
    "lng": 113.812814,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-631",
    "name": "桥头",
    "city": "sz",
    "lat": 22.691031,
    "lng": 113.80592,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-632",
    "name": "福永",
    "city": "sz",
    "lat": 22.676456,
    "lng": 113.800984,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-633",
    "name": "机场北",
    "city": "sz",
    "lat": 22.654015,
    "lng": 113.793071,
    "tier": "major",
    "phase": "gba_existing_2026",
    "hubType": "airport",
    "aliases": []
  },
  {
    "id": "sz-634",
    "name": "深圳机场",
    "city": "sz",
    "lat": 22.626943,
    "lng": 113.808593,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": [
      "机场"
    ]
  },
  {
    "id": "sz-635",
    "name": "碧海湾",
    "city": "sz",
    "lat": 22.578075,
    "lng": 113.851138,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-636",
    "name": "宝安",
    "city": "sz",
    "lat": 22.557628,
    "lng": 113.875496,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-637",
    "name": "南山",
    "city": "sz",
    "lat": 22.527085,
    "lng": 113.918624,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-638",
    "name": "福星",
    "city": "sz",
    "lat": 22.54008,
    "lng": 114.07641,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-639",
    "name": "朗下",
    "city": "sz",
    "lat": 22.770801,
    "lng": 113.813047,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-640",
    "name": "步涌",
    "city": "sz",
    "lat": 22.760206,
    "lng": 113.807099,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-641",
    "name": "沙井古墟",
    "city": "sz",
    "lat": 22.746983,
    "lng": 113.803464,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-642",
    "name": "沙蚝",
    "city": "sz",
    "lat": 22.742476,
    "lng": 113.796484,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-643",
    "name": "蚝乡",
    "city": "sz",
    "lat": 22.743398,
    "lng": 113.785018,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-644",
    "name": "海上田园东",
    "city": "sz",
    "lat": 22.734039,
    "lng": 113.776089,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-645",
    "name": "海上田园南",
    "city": "sz",
    "lat": 22.721119,
    "lng": 113.76925,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-646",
    "name": "国展北",
    "city": "sz",
    "lat": 22.705979,
    "lng": 113.771748,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-647",
    "name": "国展",
    "city": "sz",
    "lat": 22.698812,
    "lng": 113.772808,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-648",
    "name": "福海西",
    "city": "sz",
    "lat": 22.691251,
    "lng": 113.784346,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-649",
    "name": "桥头西",
    "city": "sz",
    "lat": 22.685975,
    "lng": 113.792317,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-650",
    "name": "怀德",
    "city": "sz",
    "lat": 22.669574,
    "lng": 113.813835,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-651",
    "name": "福围",
    "city": "sz",
    "lat": 22.659764,
    "lng": 113.816127,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-652",
    "name": "兴围",
    "city": "sz",
    "lat": 22.645817,
    "lng": 113.82947,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-653",
    "name": "黄田",
    "city": "sz",
    "lat": 22.63318,
    "lng": 113.840698,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-654",
    "name": "钟屋南",
    "city": "sz",
    "lat": 22.621543,
    "lng": 113.854277,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-655",
    "name": "西乡桃源",
    "city": "sz",
    "lat": 22.614026,
    "lng": 113.857406,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-656",
    "name": "平峦山",
    "city": "sz",
    "lat": 22.606202,
    "lng": 113.864847,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-657",
    "name": "宝田一路",
    "city": "sz",
    "lat": 22.597554,
    "lng": 113.873571,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-658",
    "name": "宝安客运站",
    "city": "sz",
    "lat": 22.592369,
    "lng": 113.878778,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-659",
    "name": "流塘",
    "city": "sz",
    "lat": 22.586772,
    "lng": 113.884405,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-660",
    "name": "上川",
    "city": "sz",
    "lat": 22.580885,
    "lng": 113.89025,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-661",
    "name": "新安公园",
    "city": "sz",
    "lat": 22.565354,
    "lng": 113.906019,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-662",
    "name": "同乐南",
    "city": "sz",
    "lat": 22.55941,
    "lng": 113.913877,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-663",
    "name": "中山公园",
    "city": "sz",
    "lat": 22.550068,
    "lng": 113.918365,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-664",
    "name": "南头古城",
    "city": "sz",
    "lat": 22.541512,
    "lng": 113.919285,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-665",
    "name": "南光",
    "city": "sz",
    "lat": 22.519762,
    "lng": 113.919463,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-666",
    "name": "四海",
    "city": "sz",
    "lat": 22.503388,
    "lng": 113.917121,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-667",
    "name": "花果山",
    "city": "sz",
    "lat": 22.497404,
    "lng": 113.914189,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-668",
    "name": "太子湾",
    "city": "sz",
    "lat": 22.47586,
    "lng": 113.906259,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-669",
    "name": "左炮台东",
    "city": "sz",
    "lat": 22.472567,
    "lng": 113.893024,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-670",
    "name": "深圳湾口岸",
    "city": "sz",
    "lat": 22.50599,
    "lng": 113.945375,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "border",
    "aliases": []
  },
  {
    "id": "sz-671",
    "name": "人才公园",
    "city": "sz",
    "lat": 22.515103,
    "lng": 113.938257,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-672",
    "name": "高新中",
    "city": "sz",
    "lat": 22.550032,
    "lng": 113.940445,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-673",
    "name": "高新北",
    "city": "sz",
    "lat": 22.559841,
    "lng": 113.940622,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-674",
    "name": "石鼓",
    "city": "sz",
    "lat": 22.577448,
    "lng": 113.939134,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-675",
    "name": "百旺",
    "city": "sz",
    "lat": 22.625093,
    "lng": 113.93432,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-676",
    "name": "应人石",
    "city": "sz",
    "lat": 22.647502,
    "lng": 113.921602,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-677",
    "name": "罗租",
    "city": "sz",
    "lat": 22.671196,
    "lng": 113.928947,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-678",
    "name": "石岩",
    "city": "sz",
    "lat": 22.683151,
    "lng": 113.933342,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-679",
    "name": "红坳公园",
    "city": "sz",
    "lat": 22.726609,
    "lng": 113.94147,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "sz-680",
    "name": "德雅路",
    "city": "sz",
    "lat": 22.741821,
    "lng": 113.942586,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "sz-681",
    "name": "月亮路",
    "city": "sz",
    "lat": 22.74926,
    "lng": 113.906184,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "sz-682",
    "name": "将围",
    "city": "sz",
    "lat": 22.76098,
    "lng": 113.900554,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "sz-683",
    "name": "新庄",
    "city": "sz",
    "lat": 22.768859,
    "lng": 113.897747,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "sz-684",
    "name": "上村",
    "city": "sz",
    "lat": 22.787693,
    "lng": 113.889506,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "sz-685",
    "name": "下村",
    "city": "sz",
    "lat": 22.796671,
    "lng": 113.889561,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "sz-686",
    "name": "李松蓢",
    "city": "sz",
    "lat": 22.808101,
    "lng": 113.889371,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "sz-687",
    "name": "罗湖北",
    "city": "sz",
    "lat": 22.583429,
    "lng": 114.107899,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-688",
    "name": "石芽岭",
    "city": "sz",
    "lat": 22.631143,
    "lng": 114.132936,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-689",
    "name": "六约北",
    "city": "sz",
    "lat": 22.645292,
    "lng": 114.170744,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-690",
    "name": "四联",
    "city": "sz",
    "lat": 22.651211,
    "lng": 114.187919,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-691",
    "name": "坳背",
    "city": "sz",
    "lat": 22.671529,
    "lng": 114.208628,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-692",
    "name": "嶂背",
    "city": "sz",
    "lat": 22.695136,
    "lng": 114.244711,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-693",
    "name": "南约",
    "city": "sz",
    "lat": 22.690938,
    "lng": 114.273246,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-694",
    "name": "宝龙",
    "city": "sz",
    "lat": 22.691133,
    "lng": 114.292984,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-695",
    "name": "锦龙",
    "city": "sz",
    "lat": 22.68293,
    "lng": 114.328957,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-696",
    "name": "坪山围",
    "city": "sz",
    "lat": 22.694124,
    "lng": 114.338755,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-697",
    "name": "坪山广场",
    "city": "sz",
    "lat": 22.703301,
    "lng": 114.34385,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-698",
    "name": "坪山中心",
    "city": "sz",
    "lat": 22.709605,
    "lng": 114.346695,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-699",
    "name": "坑梓",
    "city": "sz",
    "lat": 22.74805,
    "lng": 114.366012,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-700",
    "name": "沙田(深)",
    "city": "sz",
    "lat": 22.758787,
    "lng": 114.395631,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": [
      "沙田"
    ]
  },
  {
    "id": "sz-701",
    "name": "园山西坑",
    "city": "sz",
    "lat": 22.619589,
    "lng": 114.219568,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-702",
    "name": "安良",
    "city": "sz",
    "lat": 22.630114,
    "lng": 114.214836,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-703",
    "name": "福坑",
    "city": "sz",
    "lat": 22.638498,
    "lng": 114.217262,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-704",
    "name": "大康",
    "city": "sz",
    "lat": 22.641718,
    "lng": 114.223997,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-705",
    "name": "园山",
    "city": "sz",
    "lat": 22.648008,
    "lng": 114.23323,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-706",
    "name": "大安",
    "city": "sz",
    "lat": 22.657487,
    "lng": 114.23109,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-707",
    "name": "吉溪",
    "city": "sz",
    "lat": 22.66307,
    "lng": 114.227958,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-708",
    "name": "金源",
    "city": "sz",
    "lat": 22.676853,
    "lng": 114.22553,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-709",
    "name": "大运中心",
    "city": "sz",
    "lat": 22.69806,
    "lng": 114.21592,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-710",
    "name": "龙城公园",
    "city": "sz",
    "lat": 22.707288,
    "lng": 114.213491,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-711",
    "name": "黄阁坑",
    "city": "sz",
    "lat": 22.721887,
    "lng": 114.213251,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-712",
    "name": "愉园",
    "city": "sz",
    "lat": 22.731088,
    "lng": 114.2185,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-713",
    "name": "回龙埔",
    "city": "sz",
    "lat": 22.732016,
    "lng": 114.231007,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-714",
    "name": "尚景",
    "city": "sz",
    "lat": 22.732187,
    "lng": 114.238743,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-715",
    "name": "盛平",
    "city": "sz",
    "lat": 22.734454,
    "lng": 114.247846,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-716",
    "name": "龙园",
    "city": "sz",
    "lat": 22.733832,
    "lng": 114.261505,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-717",
    "name": "新塘围",
    "city": "sz",
    "lat": 22.728245,
    "lng": 114.281592,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-718",
    "name": "龙东",
    "city": "sz",
    "lat": 22.724321,
    "lng": 114.291555,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-719",
    "name": "宝龙同乐",
    "city": "sz",
    "lat": 22.711976,
    "lng": 114.307416,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-720",
    "name": "坪山",
    "city": "sz",
    "lat": 22.708468,
    "lng": 114.32255,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-721",
    "name": "新和",
    "city": "sz",
    "lat": 22.705879,
    "lng": 114.330584,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-722",
    "name": "六和",
    "city": "sz",
    "lat": 22.698749,
    "lng": 114.33284,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-723",
    "name": "坪环",
    "city": "sz",
    "lat": 22.688068,
    "lng": 114.341722,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-724",
    "name": "东纵纪念馆",
    "city": "sz",
    "lat": 22.688687,
    "lng": 114.350208,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-725",
    "name": "沙壆",
    "city": "sz",
    "lat": 22.689171,
    "lng": 114.359996,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-726",
    "name": "燕子湖",
    "city": "sz",
    "lat": 22.691149,
    "lng": 114.370393,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-727",
    "name": "石井",
    "city": "sz",
    "lat": 22.69452,
    "lng": 114.378097,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-728",
    "name": "技术大学",
    "city": "sz",
    "lat": 22.701032,
    "lng": 114.396214,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-729",
    "name": "田心",
    "city": "sz",
    "lat": 22.696395,
    "lng": 114.409274,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-730",
    "name": "国展南",
    "city": "sz",
    "lat": 22.686611,
    "lng": 113.773279,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-731",
    "name": "会展城",
    "city": "sz",
    "lat": 22.714978,
    "lng": 113.764616,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-732",
    "name": "比亚迪北",
    "city": "sz",
    "lat": 22.684829,
    "lng": 114.356156,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-733",
    "name": "龙背",
    "city": "sz",
    "lat": 22.690012,
    "lng": 114.354563,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-734",
    "name": "自然博物馆西",
    "city": "sz",
    "lat": 22.694626,
    "lng": 114.35328,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-735",
    "name": "未来城",
    "city": "sz",
    "lat": 22.701112,
    "lng": 114.347677,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-736",
    "name": "燕子岭",
    "city": "sz",
    "lat": 22.705544,
    "lng": 114.356598,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-737",
    "name": "综合保税区",
    "city": "sz",
    "lat": 22.711988,
    "lng": 114.35626,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-738",
    "name": "中芯国际",
    "city": "sz",
    "lat": 22.714228,
    "lng": 114.350865,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-739",
    "name": "坪山中心(云巴1号线)",
    "city": "sz",
    "lat": 22.713674,
    "lng": 114.346691,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-740",
    "name": "文化聚落",
    "city": "sz",
    "lat": 22.712881,
    "lng": 114.340622,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-741",
    "name": "站前路东",
    "city": "sz",
    "lat": 22.711207,
    "lng": 114.335588,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "sz-742",
    "name": "坪山高铁站",
    "city": "sz",
    "lat": 22.708226,
    "lng": 114.32258,
    "tier": "major",
    "phase": "gba_existing_2026",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "dg-743",
    "name": "东莞西站",
    "city": "dg",
    "lat": 23.012513,
    "lng": 113.622249,
    "tier": "mega",
    "phase": "new_2026",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "dg-744",
    "name": "厚德",
    "city": "dg",
    "lat": 23.012351,
    "lng": 113.656327,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-745",
    "name": "昌平",
    "city": "dg",
    "lat": 23.019653,
    "lng": 113.682523,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-746",
    "name": "人民医院",
    "city": "dg",
    "lat": 23.029172,
    "lng": 113.693718,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-747",
    "name": "曲海",
    "city": "dg",
    "lat": 23.034663,
    "lng": 113.712106,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-748",
    "name": "坝头",
    "city": "dg",
    "lat": 23.025166,
    "lng": 113.721299,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-749",
    "name": "元美",
    "city": "dg",
    "lat": 23.019625,
    "lng": 113.735542,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-750",
    "name": "中心广场",
    "city": "dg",
    "lat": 23.017076,
    "lng": 113.747795,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-751",
    "name": "市民中心",
    "city": "dg",
    "lat": 23.0131,
    "lng": 113.753975,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "aliases": [
      "鸿福路"
    ]
  },
  {
    "id": "dg-752",
    "name": "立新",
    "city": "dg",
    "lat": 23.006524,
    "lng": 113.76769,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-753",
    "name": "东城南站",
    "city": "dg",
    "lat": 22.989597,
    "lng": 113.770236,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-754",
    "name": "同沙公园",
    "city": "dg",
    "lat": 22.973571,
    "lng": 113.769713,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-755",
    "name": "牛山",
    "city": "dg",
    "lat": 22.96288,
    "lng": 113.770376,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-756",
    "name": "连平",
    "city": "dg",
    "lat": 22.931995,
    "lng": 113.800863,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-757",
    "name": "大岭山",
    "city": "dg",
    "lat": 22.916645,
    "lng": 113.828015,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-758",
    "name": "金桔",
    "city": "dg",
    "lat": 22.914074,
    "lng": 113.847038,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-759",
    "name": "广东医大",
    "city": "dg",
    "lat": 22.924088,
    "lng": 113.862162,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-760",
    "name": "松山湖",
    "city": "dg",
    "lat": 22.931823,
    "lng": 113.868834,
    "tier": "mega",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-761",
    "name": "松佛",
    "city": "dg",
    "lat": 22.935892,
    "lng": 113.896398,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-762",
    "name": "大朗",
    "city": "dg",
    "lat": 22.930942,
    "lng": 113.921935,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-763",
    "name": "荔香公园",
    "city": "dg",
    "lat": 22.92072,
    "lng": 113.946412,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-764",
    "name": "凤山",
    "city": "dg",
    "lat": 22.911798,
    "lng": 113.966156,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-765",
    "name": "黄江",
    "city": "dg",
    "lat": 22.896577,
    "lng": 113.993347,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-766",
    "name": "黄牛埔",
    "city": "dg",
    "lat": 22.875613,
    "lng": 113.991663,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-767",
    "name": "梅塘",
    "city": "dg",
    "lat": 22.845977,
    "lng": 113.980121,
    "tier": "interchange",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "dg-768",
    "name": "东莞火车站",
    "city": "dg",
    "lat": 23.091435,
    "lng": 113.855022,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "dg-769",
    "name": "茶山",
    "city": "dg",
    "lat": 23.08231,
    "lng": 113.838981,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "dg-770",
    "name": "榴花公园",
    "city": "dg",
    "lat": 23.083054,
    "lng": 113.808901,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "dg-771",
    "name": "下桥",
    "city": "dg",
    "lat": 23.065523,
    "lng": 113.782844,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "dg-772",
    "name": "天宝",
    "city": "dg",
    "lat": 23.05002,
    "lng": 113.773829,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "dg-773",
    "name": "东城",
    "city": "dg",
    "lat": 23.035424,
    "lng": 113.770826,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "dg-774",
    "name": "旗峰公园",
    "city": "dg",
    "lat": 23.022725,
    "lng": 113.762817,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "dg-775",
    "name": "西平",
    "city": "dg",
    "lat": 22.996634,
    "lng": 113.741804,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "dg-776",
    "name": "蛤地",
    "city": "dg",
    "lat": 22.980853,
    "lng": 113.723807,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "dg-777",
    "name": "陈屋",
    "city": "dg",
    "lat": 22.960519,
    "lng": 113.68485,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "dg-778",
    "name": "寮厦",
    "city": "dg",
    "lat": 22.943856,
    "lng": 113.668876,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "dg-779",
    "name": "珊美",
    "city": "dg",
    "lat": 22.929081,
    "lng": 113.658892,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "dg-780",
    "name": "展览中心",
    "city": "dg",
    "lat": 22.905295,
    "lng": 113.656897,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "dg-781",
    "name": "虎门火车站",
    "city": "dg",
    "lat": 22.862194,
    "lng": 113.666884,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "hk-782",
    "name": "坚尼地城",
    "city": "hk",
    "lat": 22.28124,
    "lng": 114.128805,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-783",
    "name": "香港大学",
    "city": "hk",
    "lat": 22.28408,
    "lng": 114.135753,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-784",
    "name": "西营盘",
    "city": "hk",
    "lat": 22.285359,
    "lng": 114.142537,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-785",
    "name": "上环",
    "city": "hk",
    "lat": 22.286368,
    "lng": 114.152729,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-786",
    "name": "中环",
    "city": "hk",
    "lat": 22.28169,
    "lng": 114.159069,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-787",
    "name": "金钟",
    "city": "hk",
    "lat": 22.27918,
    "lng": 114.165519,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-788",
    "name": "湾仔",
    "city": "hk",
    "lat": 22.277132,
    "lng": 114.172949,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-789",
    "name": "铜锣湾",
    "city": "hk",
    "lat": 22.280259,
    "lng": 114.183621,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-790",
    "name": "天后",
    "city": "hk",
    "lat": 22.282766,
    "lng": 114.191863,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-791",
    "name": "炮台山",
    "city": "hk",
    "lat": 22.288475,
    "lng": 114.194048,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-792",
    "name": "北角",
    "city": "hk",
    "lat": 22.291018,
    "lng": 114.200583,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-793",
    "name": "鲗鱼涌",
    "city": "hk",
    "lat": 22.287804,
    "lng": 114.209817,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-794",
    "name": "太古",
    "city": "hk",
    "lat": 22.284626,
    "lng": 114.216143,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-795",
    "name": "西湾河",
    "city": "hk",
    "lat": 22.282119,
    "lng": 114.222384,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-796",
    "name": "筲箕湾",
    "city": "hk",
    "lat": 22.279067,
    "lng": 114.229005,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-797",
    "name": "杏花邨",
    "city": "hk",
    "lat": 22.276643,
    "lng": 114.23973,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-798",
    "name": "柴湾",
    "city": "hk",
    "lat": 22.264595,
    "lng": 114.237165,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-799",
    "name": "荃湾",
    "city": "hk",
    "lat": 22.373766,
    "lng": 114.11765,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-800",
    "name": "大窝口",
    "city": "hk",
    "lat": 22.370941,
    "lng": 114.124924,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-801",
    "name": "葵兴",
    "city": "hk",
    "lat": 22.363281,
    "lng": 114.131202,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-802",
    "name": "葵芳",
    "city": "hk",
    "lat": 22.357008,
    "lng": 114.127979,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-803",
    "name": "荔景",
    "city": "hk",
    "lat": 22.348655,
    "lng": 114.126031,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-804",
    "name": "美孚",
    "city": "hk",
    "lat": 22.337884,
    "lng": 114.137767,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-805",
    "name": "荔枝角",
    "city": "hk",
    "lat": 22.33737,
    "lng": 114.14821,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-806",
    "name": "长沙湾",
    "city": "hk",
    "lat": 22.335403,
    "lng": 114.156323,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-807",
    "name": "深水埗",
    "city": "hk",
    "lat": 22.330811,
    "lng": 114.162355,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-808",
    "name": "太子",
    "city": "hk",
    "lat": 22.324685,
    "lng": 114.168248,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-809",
    "name": "旺角",
    "city": "hk",
    "lat": 22.319591,
    "lng": 114.169313,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-810",
    "name": "油麻地",
    "city": "hk",
    "lat": 22.313014,
    "lng": 114.170695,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-811",
    "name": "佐敦",
    "city": "hk",
    "lat": 22.304873,
    "lng": 114.171667,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-812",
    "name": "尖沙咀",
    "city": "hk",
    "lat": 22.297427,
    "lng": 114.172232,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-813",
    "name": "黄埔",
    "city": "hk",
    "lat": 22.304983,
    "lng": 114.189714,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-814",
    "name": "何文田",
    "city": "hk",
    "lat": 22.3094,
    "lng": 114.182821,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-815",
    "name": "石硖尾",
    "city": "hk",
    "lat": 22.331896,
    "lng": 114.16872,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-816",
    "name": "九龙塘",
    "city": "hk",
    "lat": 22.336972,
    "lng": 114.175869,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-817",
    "name": "乐富",
    "city": "hk",
    "lat": 22.337838,
    "lng": 114.18726,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-818",
    "name": "黄大仙",
    "city": "hk",
    "lat": 22.341701,
    "lng": 114.194043,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-819",
    "name": "钻石山",
    "city": "hk",
    "lat": 22.340196,
    "lng": 114.201335,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-820",
    "name": "彩虹",
    "city": "hk",
    "lat": 22.334713,
    "lng": 114.208993,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-821",
    "name": "九龙湾",
    "city": "hk",
    "lat": 22.323624,
    "lng": 114.214021,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-822",
    "name": "牛头角",
    "city": "hk",
    "lat": 22.315459,
    "lng": 114.21917,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-823",
    "name": "观塘",
    "city": "hk",
    "lat": 22.312266,
    "lng": 114.226434,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-824",
    "name": "蓝田",
    "city": "hk",
    "lat": 22.306572,
    "lng": 114.232984,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-825",
    "name": "油塘",
    "city": "hk",
    "lat": 22.297906,
    "lng": 114.237116,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-826",
    "name": "调景岭",
    "city": "hk",
    "lat": 22.304141,
    "lng": 114.252338,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-827",
    "name": "将军澳",
    "city": "hk",
    "lat": 22.307426,
    "lng": 114.259917,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-828",
    "name": "坑口",
    "city": "hk",
    "lat": 22.31542,
    "lng": 114.264376,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-829",
    "name": "宝琳",
    "city": "hk",
    "lat": 22.322612,
    "lng": 114.257785,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-830",
    "name": "康城",
    "city": "hk",
    "lat": 22.295319,
    "lng": 114.269282,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-831",
    "name": "东涌",
    "city": "hk",
    "lat": 22.289201,
    "lng": 113.941384,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-832",
    "name": "欣澳",
    "city": "hk",
    "lat": 22.332889,
    "lng": 114.029248,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-833",
    "name": "青衣",
    "city": "hk",
    "lat": 22.358436,
    "lng": 114.10746,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-834",
    "name": "南昌",
    "city": "hk",
    "lat": 22.326643,
    "lng": 114.153531,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-835",
    "name": "奥运",
    "city": "hk",
    "lat": 22.318011,
    "lng": 114.159997,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-836",
    "name": "九龙",
    "city": "hk",
    "lat": 22.305067,
    "lng": 114.161591,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-837",
    "name": "香港",
    "city": "hk",
    "lat": 22.284787,
    "lng": 114.157956,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-838",
    "name": "香港机场",
    "city": "hk",
    "lat": 22.315872,
    "lng": 113.936625,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "hubType": "airport",
    "aliases": [
      "机场"
    ]
  },
  {
    "id": "hk-839",
    "name": "博览馆",
    "city": "hk",
    "lat": 22.322281,
    "lng": 113.943142,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-840",
    "name": "迪士尼",
    "city": "hk",
    "lat": 22.31574,
    "lng": 114.044779,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-841",
    "name": "海洋公园",
    "city": "hk",
    "lat": 22.24873,
    "lng": 114.174493,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-842",
    "name": "黄竹坑",
    "city": "hk",
    "lat": 22.248032,
    "lng": 114.168126,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-843",
    "name": "利东",
    "city": "hk",
    "lat": 22.242663,
    "lng": 114.156539,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-844",
    "name": "海怡半岛",
    "city": "hk",
    "lat": 22.242725,
    "lng": 114.148922,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-845",
    "name": "屯门",
    "city": "hk",
    "lat": 22.395218,
    "lng": 113.973213,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-846",
    "name": "兆康",
    "city": "hk",
    "lat": 22.412001,
    "lng": 113.978933,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-847",
    "name": "天水围",
    "city": "hk",
    "lat": 22.447643,
    "lng": 114.004293,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-848",
    "name": "朗屏",
    "city": "hk",
    "lat": 22.447587,
    "lng": 114.02529,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-849",
    "name": "元朗",
    "city": "hk",
    "lat": 22.44612,
    "lng": 114.035337,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-850",
    "name": "锦上路",
    "city": "hk",
    "lat": 22.434938,
    "lng": 114.063304,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-851",
    "name": "荃湾西",
    "city": "hk",
    "lat": 22.368229,
    "lng": 114.110113,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-852",
    "name": "柯士甸",
    "city": "hk",
    "lat": 22.304774,
    "lng": 114.166482,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-853",
    "name": "尖东",
    "city": "hk",
    "lat": 22.295443,
    "lng": 114.174897,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-854",
    "name": "红磡",
    "city": "hk",
    "lat": 22.302886,
    "lng": 114.181765,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-855",
    "name": "土瓜湾",
    "city": "hk",
    "lat": 22.316234,
    "lng": 114.187978,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-856",
    "name": "宋皇台",
    "city": "hk",
    "lat": 22.325767,
    "lng": 114.191045,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-857",
    "name": "启德",
    "city": "hk",
    "lat": 22.330492,
    "lng": 114.19941,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-858",
    "name": "显径",
    "city": "hk",
    "lat": 22.36411,
    "lng": 114.170794,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-859",
    "name": "大围",
    "city": "hk",
    "lat": 22.37291,
    "lng": 114.178495,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-860",
    "name": "车公庙",
    "city": "hk",
    "lat": 22.37479,
    "lng": 114.186432,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-861",
    "name": "沙田围",
    "city": "hk",
    "lat": 22.377037,
    "lng": 114.194925,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-862",
    "name": "第一城",
    "city": "hk",
    "lat": 22.383019,
    "lng": 114.203515,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-863",
    "name": "石门",
    "city": "hk",
    "lat": 22.387775,
    "lng": 114.208438,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-864",
    "name": "大水坑",
    "city": "hk",
    "lat": 22.408481,
    "lng": 114.222741,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-865",
    "name": "恒安",
    "city": "hk",
    "lat": 22.418118,
    "lng": 114.225954,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-866",
    "name": "马鞍山",
    "city": "hk",
    "lat": 22.424878,
    "lng": 114.231795,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-867",
    "name": "乌溪沙",
    "city": "hk",
    "lat": 22.429124,
    "lng": 114.24377,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-868",
    "name": "会展",
    "city": "hk",
    "lat": 22.281644,
    "lng": 114.17547,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-869",
    "name": "旺角东",
    "city": "hk",
    "lat": 22.322162,
    "lng": 114.172593,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-870",
    "name": "沙田(港)",
    "city": "hk",
    "lat": 22.38255,
    "lng": 114.187533,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": [
      "沙田"
    ]
  },
  {
    "id": "hk-871",
    "name": "火炭",
    "city": "hk",
    "lat": 22.395249,
    "lng": 114.198219,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-872",
    "name": "大学",
    "city": "hk",
    "lat": 22.413865,
    "lng": 114.210129,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-873",
    "name": "大埔墟",
    "city": "hk",
    "lat": 22.444685,
    "lng": 114.170245,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-874",
    "name": "太和",
    "city": "hk",
    "lat": 22.45099,
    "lng": 114.161198,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-875",
    "name": "粉岭",
    "city": "hk",
    "lat": 22.492184,
    "lng": 114.13859,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-876",
    "name": "上水",
    "city": "hk",
    "lat": 22.501563,
    "lng": 114.127697,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "hk-877",
    "name": "罗湖(港)",
    "city": "hk",
    "lat": 22.528804,
    "lng": 114.113224,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "border",
    "aliases": [
      "罗湖"
    ]
  },
  {
    "id": "hk-878",
    "name": "落马洲",
    "city": "hk",
    "lat": 22.514567,
    "lng": 114.065769,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "border",
    "aliases": []
  },
  {
    "id": "mo-879",
    "name": "氹仔码头",
    "city": "mo",
    "lat": 22.163051,
    "lng": 113.57384,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "mo-880",
    "name": "机场",
    "city": "mo",
    "lat": 22.159425,
    "lng": 113.574626,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "airport",
    "aliases": []
  },
  {
    "id": "mo-881",
    "name": "科大",
    "city": "mo",
    "lat": 22.153081,
    "lng": 113.570584,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "mo-882",
    "name": "路氹东",
    "city": "mo",
    "lat": 22.148256,
    "lng": 113.569099,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "mo-883",
    "name": "东亚运",
    "city": "mo",
    "lat": 22.142419,
    "lng": 113.568586,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "mo-884",
    "name": "协和医院",
    "city": "mo",
    "lat": 22.138733,
    "lng": 113.563274,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "mo-885",
    "name": "莲花",
    "city": "mo",
    "lat": 22.13955,
    "lng": 113.559769,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "mo-886",
    "name": "路氹西",
    "city": "mo",
    "lat": 22.14507,
    "lng": 113.557805,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "mo-887",
    "name": "排角",
    "city": "mo",
    "lat": 22.1509,
    "lng": 113.554471,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "mo-888",
    "name": "运动场",
    "city": "mo",
    "lat": 22.154365,
    "lng": 113.551818,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "mo-889",
    "name": "马会",
    "city": "mo",
    "lat": 22.157121,
    "lng": 113.547208,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "mo-890",
    "name": "海洋",
    "city": "mo",
    "lat": 22.157809,
    "lng": 113.541293,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "mo-891",
    "name": "妈阁",
    "city": "mo",
    "lat": 22.18344,
    "lng": 113.529759,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "mo-892",
    "name": "横琴",
    "city": "mo",
    "lat": 22.139897,
    "lng": 113.545358,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "border",
    "aliases": []
  },
  {
    "id": "mo-893",
    "name": "石排湾",
    "city": "mo",
    "lat": 22.131436,
    "lng": 113.561652,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "qy-feixia",
    "name": "飞霞",
    "city": "qy",
    "lat": 23.744027,
    "lng": 113.079412,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "qy-qingcheng",
    "name": "清城",
    "city": "qy",
    "lat": 23.696285,
    "lng": 113.129463,
    "tier": "mega",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "qy-changlong",
    "name": "清远长隆",
    "city": "qy",
    "lat": 23.5625,
    "lng": 113.1795,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "qy-yinzhan",
    "name": "银盏",
    "city": "qy",
    "lat": 23.55204,
    "lng": 113.124596,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "zq-zhaoqing",
    "name": "肇庆站",
    "city": "zq",
    "lat": 23.084444,
    "lng": 112.444444,
    "tier": "mega",
    "phase": "current_gz",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "zq-dinghu",
    "name": "鼎湖东",
    "city": "zq",
    "lat": 23.216679,
    "lng": 112.655132,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-sanshui",
    "name": "三水北",
    "city": "fs",
    "lat": 23.187548,
    "lng": 112.912642,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "fs-hegui",
    "name": "和桂",
    "city": "fs",
    "lat": 23.258834,
    "lng": 113.127679,
    "tier": "standard",
    "phase": "planned_2035",
    "aliases": []
  },
  {
    "id": "fs-gaoming",
    "name": "高明西安",
    "city": "fs",
    "lat": 22.887853,
    "lng": 112.801822,
    "tier": "standard",
    "phase": "planned_2035",
    "aliases": []
  },
  {
    "id": "fs-ronggui",
    "name": "容桂",
    "city": "fs",
    "lat": 22.753989,
    "lng": 113.30695,
    "tier": "major",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "gz-12-jingtai",
    "name": "景泰",
    "city": "gz",
    "lat": 23.1682,
    "lng": 113.2745,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "gz-12-keziling",
    "name": "柯子岭",
    "city": "gz",
    "lat": 23.1605,
    "lng": 113.2775,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "gz-12-luhu",
    "name": "麓湖",
    "city": "gz",
    "lat": 23.1445,
    "lng": 113.2801,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "gz-jianshe6",
    "name": "建设六马路",
    "city": "gz",
    "lat": 23.134352,
    "lng": 113.279872,
    "tier": "interchange",
    "phase": "new_2026",
    "aliases": [
      "淘金"
    ]
  },
  {
    "id": "gz-13-chaoyang",
    "name": "朝阳",
    "city": "gz",
    "lat": 23.227672,
    "lng": 113.194899,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": [
      "鸦岗"
    ]
  },
  {
    "id": "gz-13-qingfeng",
    "name": "庆丰",
    "city": "gz",
    "lat": 23.2145,
    "lng": 113.2045,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "gz-13-huanggang",
    "name": "凰岗",
    "city": "gz",
    "lat": 23.2015,
    "lng": 113.2115,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "gz-13-chatou",
    "name": "槎头",
    "city": "gz",
    "lat": 23.1862,
    "lng": 113.2128,
    "tier": "interchange",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "gz-13-songxi",
    "name": "松溪",
    "city": "gz",
    "lat": 23.1628,
    "lng": 113.2192,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "gz-13-luochongwei",
    "name": "罗冲围",
    "city": "gz",
    "lat": 23.152,
    "lng": 113.2255,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "gz-13-cangbian",
    "name": "仓边路",
    "city": "gz",
    "lat": 23.1338,
    "lng": 113.2685,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "gz-13-nonglin",
    "name": "农林下路",
    "city": "gz",
    "lat": 23.1335,
    "lng": 113.2925,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "gz-13-meidong",
    "name": "梅东路",
    "city": "gz",
    "lat": 23.1322,
    "lng": 113.3042,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "gz-13-huachengn",
    "name": "花城广场北",
    "city": "gz",
    "lat": 23.1288,
    "lng": 113.3182,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "gz-13-shipais",
    "name": "石牌南",
    "city": "gz",
    "lat": 23.1292,
    "lng": 113.3345,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "gz-13-machang",
    "name": "马场",
    "city": "gz",
    "lat": 23.1286,
    "lng": 113.346,
    "tier": "standard",
    "phase": "new_2026",
    "aliases": []
  },
  {
    "id": "gz-huachengjie",
    "name": "花城街",
    "city": "gz",
    "lat": 23.41507,
    "lng": 113.214374,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "gz-jiangfu",
    "name": "江府",
    "city": "gz",
    "lat": 23.286162,
    "lng": 113.221203,
    "tier": "major",
    "phase": "planned_2035",
    "aliases": []
  },
  {
    "id": "gz-14-gangbei",
    "name": "岗贝",
    "city": "gz",
    "lat": 23.1685,
    "lng": 113.2582,
    "tier": "standard",
    "phase": "planned_2035",
    "aliases": []
  },
  {
    "id": "gz-lianhua",
    "name": "广州莲花山",
    "city": "gz",
    "lat": 22.97788,
    "lng": 113.471874,
    "tier": "interchange",
    "phase": "planned_2035",
    "aliases": []
  },
  {
    "id": "jm-xinhui",
    "name": "江门站",
    "city": "jm",
    "lat": 22.491001,
    "lng": 113.065335,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "hsr",
    "aliases": [
      "新会"
    ]
  },
  {
    "id": "jm-jiangmendong",
    "name": "江门东",
    "city": "jm",
    "lat": 22.563661,
    "lng": 113.097739,
    "tier": "standard",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "zs-xiaolan",
    "name": "小榄",
    "city": "zs",
    "lat": 22.650559,
    "lng": 113.264583,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "zs-zsnorth",
    "name": "中山北",
    "city": "zs",
    "lat": 22.557778,
    "lng": 113.381944,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "zs-xingzhong",
    "name": "中山兴中",
    "city": "zs",
    "lat": 22.526256,
    "lng": 113.386491,
    "tier": "interchange",
    "phase": "planned_2035",
    "aliases": []
  },
  {
    "id": "zs-cuiheng",
    "name": "翠亨新区",
    "city": "zs",
    "lat": 22.556111,
    "lng": 113.596014,
    "tier": "interchange",
    "phase": "planned_2035",
    "aliases": []
  },
  {
    "id": "zh-zhnorth",
    "name": "珠海北",
    "city": "zh",
    "lat": 22.405833,
    "lng": 113.545278,
    "tier": "interchange",
    "phase": "gba_existing_2026",
    "aliases": []
  },
  {
    "id": "zh-xiangzhou",
    "name": "香洲",
    "city": "zh",
    "lat": 22.2884,
    "lng": 113.567627,
    "tier": "standard",
    "phase": "planned_2035",
    "aliases": []
  },
  {
    "id": "zh-zhuhai",
    "name": "珠海站",
    "city": "zh",
    "lat": 22.217961,
    "lng": 113.543881,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "border",
    "aliases": [
      "拱北口岸"
    ]
  },
  {
    "id": "zh-airport",
    "name": "珠海机场",
    "city": "zh",
    "lat": 22.008376,
    "lng": 113.374669,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "airport",
    "aliases": []
  },
  {
    "id": "mo-guanzha",
    "name": "关闸",
    "city": "mo",
    "lat": 22.214667,
    "lng": 113.548933,
    "tier": "mega",
    "phase": "planned_2035",
    "hubType": "border",
    "aliases": [
      "青茂口岸"
    ]
  },
  {
    "id": "mo-zona",
    "name": "新城A区",
    "city": "mo",
    "lat": 22.200427,
    "lng": 113.567329,
    "tier": "standard",
    "phase": "planned_2035",
    "aliases": []
  },
  {
    "id": "dg-binhaiwan",
    "name": "滨海湾",
    "city": "dg",
    "lat": 22.733688,
    "lng": 113.734399,
    "tier": "major",
    "phase": "planned_2035",
    "aliases": [
      "交椅湾"
    ]
  },
  {
    "id": "dg-changan",
    "name": "长安",
    "city": "dg",
    "lat": 22.80674,
    "lng": 113.8033,
    "tier": "interchange",
    "phase": "planned_2035",
    "aliases": []
  },
  {
    "id": "dg-changping",
    "name": "常平",
    "city": "dg",
    "lat": 22.986156,
    "lng": 114.000596,
    "tier": "interchange",
    "phase": "current_gz",
    "hubType": "hsr",
    "aliases": [
      "东莞东"
    ]
  },
  {
    "id": "dg-fenggang",
    "name": "凤岗",
    "city": "dg",
    "lat": 22.749978,
    "lng": 114.131805,
    "tier": "interchange",
    "phase": "planned_2035",
    "aliases": []
  },
  {
    "id": "hz-lilinbei",
    "name": "沥林北",
    "city": "hz",
    "lat": 22.98177,
    "lng": 114.224855,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "hz-zhongkai",
    "name": "陈江南",
    "city": "hz",
    "lat": 23.008751,
    "lng": 114.321864,
    "tier": "standard",
    "phase": "current_gz",
    "aliases": [
      "仲恺"
    ]
  },
  {
    "id": "hz-xihu",
    "name": "西湖东",
    "city": "hz",
    "lat": 23.089052,
    "lng": 114.395837,
    "tier": "interchange",
    "phase": "current_gz",
    "aliases": []
  },
  {
    "id": "hz-xiaojinkou",
    "name": "小金口",
    "city": "hz",
    "lat": 23.154346,
    "lng": 114.413205,
    "tier": "mega",
    "phase": "current_gz",
    "hubType": "hsr",
    "aliases": [
      "惠州北"
    ]
  },
  {
    "id": "hz-huiyang",
    "name": "惠阳站",
    "city": "hz",
    "lat": 22.787185,
    "lng": 114.487446,
    "tier": "interchange",
    "phase": "planned_2035",
    "hubType": "hsr",
    "aliases": []
  },
  {
    "id": "hz-dayawan",
    "name": "大亚湾",
    "city": "hz",
    "lat": 22.758256,
    "lng": 114.541681,
    "tier": "standard",
    "phase": "planned_2035",
    "aliases": []
  },
  {
    "id": "sz-dapeng",
    "name": "大鹏新大",
    "city": "sz",
    "lat": 22.597874,
    "lng": 114.507692,
    "tier": "interchange",
    "phase": "planned_2035",
    "aliases": [
      "葵涌"
    ]
  },
  {
    "id": "hk-hungshuikiu",
    "name": "洪水桥",
    "city": "hk",
    "lat": 22.431833,
    "lng": 113.988514,
    "tier": "interchange",
    "phase": "planned_2035",
    "hubType": "border",
    "aliases": []
  },
  {
    "id": "hk-kwutung",
    "name": "古洞",
    "city": "hk",
    "lat": 22.50752,
    "lng": 114.09962,
    "tier": "interchange",
    "phase": "planned_2035",
    "aliases": []
  },
  {
    "id": "hk-westkowloon",
    "name": "香港西九龙",
    "city": "hk",
    "lat": 22.302778,
    "lng": 114.165,
    "tier": "mega",
    "phase": "gba_existing_2026",
    "hubType": "hsr",
    "aliases": []
  }
];

export const STATION_MAP: Record<string, Station> = Object.fromEntries(
  STATIONS.map((s) => [s.id, s])
);
