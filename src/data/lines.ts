import type { TransitLine } from '../types/transit';

// Complete GBA Transit Lines (81 lines with full station-by-station routing)
// Two snapshots only: gba_2026 = 2026 年底大湾区线网（含计划 2026-12-30 12:00 开通的广州 12 号线中段、13 号线二期西段）; planned_2035 = 2035 年+规划新增
export const TRANSIT_LINES: TransitLine[] = [
  {
    "id": "gz-1",
    "code": "1",
    "name": "广州地铁 1 号线",
    "shortName": "广1号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "metro",
    "color": "#F3D03E",
    "speedKmh": 80,
    "summary": "广州东西向老牌干线，完整覆盖西塱、芳村、陈家祠、公园前、农讲所、烈士陵园、体育西路至广州东站全16座车站。",
    "segments": [
      {
        "id": "gz-1-main",
        "label": "全线（西塱 — 农讲所 — 体育西路 — 广州东站，16站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-1",
          "gz-2",
          "gz-3",
          "gz-4",
          "gz-5",
          "gz-6",
          "gz-7",
          "gz-8",
          "gz-9",
          "gz-10",
          "gz-11",
          "gz-12",
          "gz-13",
          "gz-14",
          "gz-15",
          "gz-16"
        ]
      }
    ]
  },
  {
    "id": "gz-2",
    "code": "2",
    "name": "广州地铁 2 号线",
    "shortName": "广2号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "metro",
    "color": "#00629B",
    "speedKmh": 80,
    "summary": "南北核心脊梁，串联广州南站、昌岗、海珠广场、公园前、广州火车站至嘉禾望岗全24站。",
    "segments": [
      {
        "id": "gz-2-main",
        "label": "全线（广州南站 — 公园前 — 嘉禾望岗，24站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-17",
          "gz-18",
          "gz-19",
          "gz-20",
          "gz-21",
          "gz-22",
          "gz-23",
          "gz-24",
          "gz-25",
          "gz-26",
          "gz-27",
          "gz-28",
          "gz-9",
          "gz-29",
          "gz-30",
          "gz-31",
          "gz-32",
          "gz-33",
          "gz-34",
          "gz-35",
          "gz-36",
          "gz-37",
          "gz-38",
          "gz-39"
        ]
      }
    ]
  },
  {
    "id": "gz-3",
    "code": "3",
    "name": "广州地铁 3 号线（含北延及东延海傍）",
    "shortName": "广3号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "metro",
    "color": "#ECA154",
    "speedKmh": 120,
    "summary": "南北超级客流大动脉，串联白云机场、嘉禾望岗、体育西路、珠江新城、客村、番禺广场至海傍，及天河客运站支线（全34站）。",
    "segments": [
      {
        "id": "gz-3-main",
        "label": "主线与北延/东延（机场北T2 — 珠江新城 — 番禺广场 — 海傍，29站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-40",
          "gz-41",
          "gz-42",
          "gz-43",
          "gz-44",
          "gz-39",
          "gz-45",
          "gz-46",
          "gz-47",
          "gz-48",
          "gz-49",
          "gz-50",
          "gz-16",
          "gz-51",
          "gz-14",
          "gz-52",
          "gz-53",
          "gz-54",
          "gz-55",
          "gz-56",
          "gz-57",
          "gz-58",
          "gz-59",
          "gz-60",
          "gz-61",
          "gz-62",
          "gz-63",
          "gz-64",
          "gz-65"
        ]
      },
      {
        "id": "gz-3-branch",
        "label": "天河客运站支线（体育西路 — 岗顶 — 华师 — 天河客运站，6站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-14",
          "gz-66",
          "gz-67",
          "gz-68",
          "gz-69",
          "gz-70"
        ]
      }
    ]
  },
  {
    "id": "gz-4",
    "code": "4",
    "name": "广州地铁 4 号线",
    "shortName": "广4号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "metro",
    "color": "#00843D",
    "speedKmh": 90,
    "summary": "东部纵贯线，串联黄村、车陂南、万胜围、大学城、海傍、庆盛至南沙客运港全23站。",
    "segments": [
      {
        "id": "gz-4-main",
        "label": "全线（黄村 — 大学城 — 庆盛 — 南沙客运港，23站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-71",
          "gz-72",
          "gz-73",
          "gz-74",
          "gz-75",
          "gz-76",
          "gz-77",
          "gz-78",
          "gz-79",
          "gz-65",
          "gz-80",
          "gz-81",
          "gz-82",
          "gz-83",
          "gz-84",
          "gz-85",
          "gz-86",
          "gz-87",
          "gz-88",
          "gz-89",
          "gz-90",
          "gz-91",
          "gz-92"
        ]
      }
    ]
  },
  {
    "id": "gz-5",
    "code": "5",
    "name": "广州地铁 5 号线（含东延黄埔新港）",
    "shortName": "广5号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "metro",
    "color": "#C5003E",
    "speedKmh": 90,
    "summary": "东西向通勤主干线，全线覆盖滘口、广州火车站、淘金、区庄、珠江新城、猎德、员村、鱼珠至黄埔新港共30站。",
    "segments": [
      {
        "id": "gz-5-main",
        "label": "全线（滘口 — 淘金 — 珠江新城 — 鱼珠 — 黄埔新港，30站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-93",
          "gz-94",
          "gz-95",
          "gz-96",
          "gz-97",
          "gz-31",
          "gz-98",
          "gz-99",
          "gz-100",
          "gz-101",
          "gz-13",
          "gz-102",
          "gz-52",
          "gz-103",
          "gz-104",
          "gz-105",
          "gz-106",
          "gz-73",
          "gz-107",
          "gz-108",
          "gz-109",
          "gz-110",
          "gz-111",
          "gz-112",
          "gz-113",
          "gz-114",
          "gz-115",
          "gz-116",
          "gz-117",
          "gz-118"
        ]
      }
    ]
  },
  {
    "id": "gz-6",
    "code": "6",
    "name": "广州地铁 6 号线",
    "shortName": "广6号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "metro",
    "color": "#80225F",
    "speedKmh": 80,
    "summary": "串联金沙洲浔峰岗、老城北京路、东湖、区庄、天河客运站至科学城香雪全32站。",
    "segments": [
      {
        "id": "gz-6-main",
        "label": "全线（香雪 — 天河客运站 — 北京路 — 浔峰岗，32站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-119",
          "gz-120",
          "gz-121",
          "gz-122",
          "gz-123",
          "gz-124",
          "gz-125",
          "gz-126",
          "gz-127",
          "gz-128",
          "gz-129",
          "gz-70",
          "gz-50",
          "gz-130",
          "gz-131",
          "gz-132",
          "gz-133",
          "gz-100",
          "gz-12",
          "gz-134",
          "gz-135",
          "gz-136",
          "gz-28",
          "gz-137",
          "gz-138",
          "gz-5",
          "gz-139",
          "gz-94",
          "gz-140",
          "gz-141",
          "gz-142",
          "gz-143"
        ]
      }
    ]
  },
  {
    "id": "gz-7",
    "code": "7",
    "name": "广州地铁 7 号线（广佛跨市线）",
    "shortName": "广7号线",
    "primaryCity": "cross",
    "cities": [
      "gz",
      "fs"
    ],
    "systemType": "metro",
    "color": "#86B81C",
    "speedKmh": 80,
    "summary": "跨市外围骨干线，串联佛山顺德美的大道、广州南站、汉溪长隆、大学城南、萝岗至黄埔燕山全27站。",
    "segments": [
      {
        "id": "gz-7-main",
        "label": "全线（燕山 — 大学城南 — 广州南站 — 美的大道，27站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-144",
          "gz-145",
          "gz-120",
          "gz-146",
          "gz-147",
          "gz-148",
          "gz-111",
          "gz-149",
          "gz-150",
          "gz-151",
          "gz-77",
          "gz-152",
          "gz-153",
          "gz-154",
          "gz-59",
          "gz-155",
          "gz-156",
          "gz-18",
          "gz-17",
          "gz-157",
          "gz-158",
          "gz-159",
          "gz-160",
          "gz-161",
          "fs-162",
          "fs-163",
          "fs-164"
        ]
      }
    ]
  },
  {
    "id": "gz-8",
    "code": "8",
    "name": "广州地铁 8 号线（含北延及东延规划）",
    "shortName": "广8号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "metro",
    "color": "#008C95",
    "speedKmh": 80,
    "summary": "现网贯通滘心、彩虹桥、陈家祠、昌岗、客村、琶洲至万胜围全28站；2035+北延江府并东延莲花。",
    "segments": [
      {
        "id": "gz-8-main",
        "label": "现网段（滘心 — 彩虹桥 — 昌岗 — 琶洲 — 万胜围，28站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-165",
          "gz-166",
          "gz-167",
          "gz-168",
          "gz-169",
          "gz-170",
          "gz-171",
          "gz-172",
          "gz-173",
          "gz-97",
          "gz-174",
          "gz-7",
          "gz-175",
          "gz-138",
          "gz-176",
          "gz-177",
          "gz-178",
          "gz-179",
          "gz-25",
          "gz-180",
          "gz-181",
          "gz-182",
          "gz-54",
          "gz-183",
          "gz-184",
          "gz-185",
          "gz-186",
          "gz-74"
        ]
      },
      {
        "id": "gz-8-north",
        "label": "北延段（江府 — 滘心）",
        "phase": "planned_2035",
        "changeKind": "extension",
        "expectedYear": "2027-2029年",
        "stationIds": [
          "gz-jiangfu",
          "gz-165"
        ],
        "note": "江府以北规划拆解独立为24号线直通广州北站。"
      },
      {
        "id": "gz-8-east",
        "label": "东延段（万胜围 — 广州莲花山）",
        "phase": "planned_2035",
        "changeKind": "extension",
        "expectedYear": "2028-2030年",
        "stationIds": [
          "gz-74",
          "gz-lianhua"
        ],
        "note": "打通琶洲东向至番禺莲花湾、化龙的跨江通道。"
      }
    ]
  },
  {
    "id": "gz-9",
    "code": "9",
    "name": "广州地铁 9 号线",
    "shortName": "广9号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "metro",
    "color": "#71CC98",
    "speedKmh": 120,
    "summary": "花都东西向主轴，串联飞鹅岭、广州北站、花都广场至高增全11站。",
    "segments": [
      {
        "id": "gz-9-main",
        "label": "全线（高增 — 广州北站 — 飞鹅岭，11站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-42",
          "gz-187",
          "gz-188",
          "gz-189",
          "gz-190",
          "gz-191",
          "gz-192",
          "gz-193",
          "gz-194",
          "gz-195",
          "gz-196"
        ]
      }
    ]
  },
  {
    "id": "gz-10",
    "code": "10",
    "name": "广州地铁 10 号线（含东延规划）",
    "shortName": "广10号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "metro",
    "color": "#52A8C9",
    "speedKmh": 80,
    "summary": "斜穿中心城区的全自动无人驾驶对角线：西塱—东湖—五羊邨—杨箕东（12站）已通；远期规划东延天河客运站/高塘石。",
    "segments": [
      {
        "id": "gz-10-main",
        "label": "首通段（西塱 — 东晓南 — 东湖 — 五羊邨 — 杨箕东，12站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通（2025.06）",
        "stationIds": [
          "gz-1",
          "gz-197",
          "gz-198",
          "gz-199",
          "gz-200",
          "gz-23",
          "gz-201",
          "gz-202",
          "gz-203",
          "gz-134",
          "gz-102",
          "gz-204"
        ]
      },
      {
        "id": "gz-10-east",
        "label": "东延/支线拆解段（杨箕东 — 体育西路 — 天河客运站）",
        "phase": "planned_2035",
        "changeKind": "extension",
        "expectedYear": "2030-2035年",
        "stationIds": [
          "gz-204",
          "gz-14",
          "gz-66",
          "gz-67",
          "gz-68",
          "gz-69",
          "gz-70"
        ]
      }
    ]
  },
  {
    "id": "gz-11",
    "code": "11",
    "name": "广州地铁 11 号线（市区大环线）",
    "shortName": "广11号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "metro",
    "color": "#F2A900",
    "speedKmh": 80,
    "summary": "广州首条地铁大环线，完整收录全部30座环线车站，8节A型车串联天河、越秀、荔湾、海珠、白云五大中心区。",
    "aliases": [
      "大环线",
      "换乘之王"
    ],
    "segments": [
      {
        "id": "gz-11-loop",
        "label": "全环（30站闭合大环线）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "isLoop": true,
        "stationIds": [
          "gz-205",
          "gz-206",
          "gz-186",
          "gz-105",
          "gz-207",
          "gz-208",
          "gz-68",
          "gz-209",
          "gz-16",
          "gz-131",
          "gz-210",
          "gz-211",
          "gz-212",
          "gz-213",
          "gz-214",
          "gz-174",
          "gz-95",
          "gz-139",
          "gz-215",
          "gz-4",
          "gz-216",
          "gz-217",
          "gz-218",
          "gz-219",
          "gz-220",
          "gz-24",
          "gz-201",
          "gz-221",
          "gz-222",
          "gz-55"
        ]
      }
    ]
  },
  {
    "id": "gz-12",
    "code": "12",
    "name": "广州地铁 12 号线（2026.12.30 中段贯通）",
    "shortName": "广12号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "metro",
    "color": "#0F4524",
    "speedKmh": 80,
    "summary": "西北-东南对角线骨干：东西两段共18站已通，中段（广州体育馆—景泰—柯子岭—麓湖—建设六马路—烈士陵园—东湖—二沙岛）计划 2026-12-30 12:00 开通，届时全线合龙！",
    "segments": [
      {
        "id": "gz-12-west",
        "label": "西段（浔峰岗 — 广州白云站 — 广州体育馆，9站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通（2025.06）",
        "stationIds": [
          "gz-143",
          "gz-223",
          "gz-224",
          "gz-170",
          "gz-225",
          "gz-226",
          "gz-227",
          "gz-35",
          "gz-228"
        ]
      },
      {
        "id": "gz-12-mid",
        "label": "中段贯通（广州体育馆 — 景泰 — 柯子岭 — 中医药大学 — 麓湖 — 建设六马路 — 烈士陵园 — 东湖 — 二沙岛）",
        "phase": "gba_2026",
        "changeKind": "extension",
        "expectedYear": "2026.12.30",
        "stationIds": [
          "gz-228",
          "gz-12-jingtai",
          "gz-12-keziling",
          "gz-212",
          "gz-12-luhu",
          "gz-jianshe6",
          "gz-11",
          "gz-134",
          "gz-229"
        ],
        "note": "★ 计划 2026-12-30 12:00 开通（截至 2026-12-17 尚未开通）。打通越秀老城与二沙岛，12号线东西两段正式合龙。"
      },
      {
        "id": "gz-12-east",
        "label": "东段（二沙岛 — 赤岗 — 官洲 — 大学城南，9站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通（2025.06）",
        "stationIds": [
          "gz-229",
          "gz-230",
          "gz-183",
          "gz-231",
          "gz-206",
          "gz-232",
          "gz-75",
          "gz-76",
          "gz-77"
        ]
      }
    ],
    "openingNotice": "广州地铁 12 号线中段计划于 2026-12-30 12:00 开通（截至 2026-12-17 尚未开通）。"
  },
  {
    "id": "gz-13",
    "code": "13",
    "name": "广州地铁 13 号线（2026.12.30 西段贯通）",
    "shortName": "广13号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "metro",
    "color": "#818530",
    "speedKmh": 100,
    "summary": "东西向8节A型车大运量快线：一期及二期东段（天河公园—鱼珠—新沙，15站）已通，二期西段计划 2026-12-30 12:00 开通，届时全线贯通！",
    "segments": [
      {
        "id": "gz-13-west",
        "label": "二期西段（朝阳 — 槎头 — 西洲 — 罗冲围 — 西场 — 彩虹桥 — 纪念堂 — 建设六马路 — 冼村 — 天河公园）",
        "phase": "gba_2026",
        "changeKind": "extension",
        "expectedYear": "2026.12.30",
        "stationIds": [
          "gz-13-chaoyang",
          "gz-13-qingfeng",
          "gz-13-huanggang",
          "gz-13-chatou",
          "gz-224",
          "gz-13-songxi",
          "gz-13-luochongwei",
          "gz-96",
          "gz-174",
          "gz-29",
          "gz-13-cangbian",
          "gz-jianshe6",
          "gz-13-nonglin",
          "gz-13-meidong",
          "gz-13-huachengn",
          "gz-270",
          "gz-13-shipais",
          "gz-13-machang",
          "gz-207"
        ],
        "note": "★ 计划 2026-12-30 12:00 开通（截至 2026-12-17 尚未开通）。横贯白云西、越秀与珠江新城北翼，强力分流5号线。"
      },
      {
        "id": "gz-13-east",
        "label": "一期及二期东段（天河公园 — 鱼珠 — 新塘 — 新沙，15站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-207",
          "gz-233",
          "gz-72",
          "gz-234",
          "gz-109",
          "gz-149",
          "gz-235",
          "gz-236",
          "gz-115",
          "gz-237",
          "gz-238",
          "gz-239",
          "gz-240",
          "gz-241",
          "gz-242"
        ]
      }
    ],
    "openingNotice": "广州地铁 13 号线二期西段计划于 2026-12-30 12:00 开通（截至 2026-12-17 尚未开通）。"
  },
  {
    "id": "gz-14",
    "code": "14",
    "name": "广州地铁 14 号线（含知识城支线及二期南段）",
    "shortName": "广14号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "metro",
    "color": "#871C2A",
    "speedKmh": 120,
    "summary": "北部快慢车干线，完整覆盖东风、从化客运站、新和、嘉禾望岗至乐嘉路20站及知识城支线10站；远期南延进广州火车站。",
    "segments": [
      {
        "id": "gz-14-main",
        "label": "主线与二期北段（乐嘉路 — 嘉禾望岗 — 新和 — 从化东风，20站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-243",
          "gz-244",
          "gz-227",
          "gz-245",
          "gz-246",
          "gz-247",
          "gz-248",
          "gz-39",
          "gz-249",
          "gz-250",
          "gz-251",
          "gz-252",
          "gz-253",
          "gz-254",
          "gz-255",
          "gz-256",
          "gz-257",
          "gz-258",
          "gz-259",
          "gz-260"
        ]
      },
      {
        "id": "gz-14-branch",
        "label": "知识城支线（新和 — 知识城 — 镇龙，10站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-255",
          "gz-261",
          "gz-262",
          "gz-263",
          "gz-264",
          "gz-265",
          "gz-266",
          "gz-267",
          "gz-268",
          "gz-269"
        ]
      },
      {
        "id": "gz-14-south",
        "label": "二期南段（广州火车站 — 岗贝 — 乐嘉路）",
        "phase": "planned_2035",
        "changeKind": "extension",
        "expectedYear": "2027-2028年",
        "stationIds": [
          "gz-31",
          "gz-14-gangbei",
          "gz-243"
        ],
        "note": "待广州火车站高铁改造完成后贯通入站。"
      }
    ]
  },
  {
    "id": "gz-18",
    "code": "18",
    "name": "广州地铁 18 号线（南北超级快线 · 含广花/南珠中）",
    "shortName": "广18号线",
    "primaryCity": "cross",
    "cities": [
      "gz",
      "zs",
      "zh"
    ],
    "systemType": "express",
    "color": "#0047BA",
    "speedKmh": 160,
    "summary": "时速160km湾区南北中轴！现状已通冼村—磨碟沙—番禺广场—横沥—万顷沙（8站）；2035+北延广花城际至花城街，南延南珠中城际贯通中山与珠海！",
    "aliases": [
      "广花城际",
      "南珠中城际",
      "南中珠城际"
    ],
    "segments": [
      {
        "id": "gz-18-north",
        "label": "北延段 · 广花城际（花城街 — 白云东平 — 广州东站）",
        "phase": "planned_2035",
        "changeKind": "extension",
        "expectedYear": "2027-2028年",
        "stationIds": [
          "gz-huachengjie",
          "gz-249",
          "gz-48",
          "gz-16"
        ],
        "note": "实现花都至珠江新城30分钟直达。"
      },
      {
        "id": "gz-18-mid",
        "label": "后通段（广州东站 — 冼村）",
        "phase": "planned_2035",
        "changeKind": "extension",
        "expectedYear": "2027年",
        "stationIds": [
          "gz-16",
          "gz-270"
        ],
        "note": "打通18号线进入广州东站枢纽的最后一段。"
      },
      {
        "id": "gz-18-main",
        "label": "首通段（冼村 — 磨碟沙 — 龙潭 — 南村万博 — 番禺广场 — 万顷沙，8站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-270",
          "gz-184",
          "gz-205",
          "gz-271",
          "gz-154",
          "gz-61",
          "gz-272",
          "gz-273"
        ]
      },
      {
        "id": "gz-18-south-zs",
        "label": "南延段 · 南珠中城际（万顷沙 — 翠亨新区 — 中山兴中）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2027-2029年",
        "stationIds": [
          "gz-273",
          "zs-cuiheng",
          "zs-xingzhong"
        ],
        "note": "★ 2035+ 标志性跨市工程！中山市中心首次接入广州160km/h地铁快线网。"
      },
      {
        "id": "gz-18-south-zh",
        "label": "南延珠海段（翠亨新区 — 珠海北 — 香洲 — 珠海站）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2030-2035年",
        "stationIds": [
          "zs-cuiheng",
          "zh-zhnorth",
          "zh-xiangzhou",
          "zh-zhuhai"
        ]
      }
    ]
  },
  {
    "id": "gz-21",
    "code": "21",
    "name": "广州地铁 21 号线",
    "shortName": "广21号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "metro",
    "color": "#201747",
    "speedKmh": 120,
    "summary": "天河至增城快慢车干线，完整覆盖天河公园、黄村、苏元、镇龙至增城广场全20站。",
    "segments": [
      {
        "id": "gz-21-main",
        "label": "全线（天河公园 — 镇龙 — 增城广场，20站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-207",
          "gz-274",
          "gz-71",
          "gz-275",
          "gz-276",
          "gz-277",
          "gz-278",
          "gz-121",
          "gz-145",
          "gz-279",
          "gz-280",
          "gz-281",
          "gz-269",
          "gz-282",
          "gz-283",
          "gz-284",
          "gz-285",
          "gz-286",
          "gz-287",
          "gz-288"
        ]
      }
    ]
  },
  {
    "id": "gz-22",
    "code": "22",
    "name": "广州地铁 22 号线（含芳白城际及南延莞深）",
    "shortName": "广22号线",
    "primaryCity": "cross",
    "cities": [
      "gz",
      "dg",
      "sz"
    ],
    "systemType": "express",
    "color": "#CD5228",
    "speedKmh": 160,
    "summary": "时速160km空铁快线！芳村—西塱—广州南站—番禺广场（8站）已全通；2035+北延芳白城际直达白云机场，南延跨越珠江口衔接东莞滨海湾与深圳光明！",
    "aliases": [
      "芳白城际",
      "南站快线"
    ],
    "segments": [
      {
        "id": "gz-22-north",
        "label": "北延段 · 芳白城际（机场北T2 — 机场南T1 — 嘉禾望岗 — 广州白云站 — 广州火车站 — 彩虹桥 — 芳村）",
        "phase": "planned_2035",
        "changeKind": "extension",
        "expectedYear": "2027-2029年",
        "stationIds": [
          "gz-40",
          "gz-41",
          "gz-43",
          "gz-250",
          "gz-225",
          "gz-31",
          "gz-174",
          "gz-4"
        ]
      },
      {
        "id": "gz-22-main",
        "label": "现网全线（芳村 — 西塱 — 陈头岗 — 广州南站 — 番禺广场，8站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通（2025.12全通）",
        "stationIds": [
          "gz-4",
          "gz-1",
          "gz-289",
          "gz-290",
          "gz-291",
          "gz-17",
          "gz-292",
          "gz-61"
        ]
      },
      {
        "id": "gz-22-south",
        "label": "南延莞深段（番禺广场 — 庆盛 — 东莞滨海湾 — 长安 — 深圳光明城）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2030-2035年",
        "stationIds": [
          "gz-61",
          "gz-82",
          "dg-binhaiwan",
          "dg-changan",
          "sz-559"
        ],
        "note": "★ 广深地铁直连超级通道！经南沙、东莞滨海湾跨狮子洋直入深圳光明科学城。"
      }
    ]
  },
  {
    "id": "gz-24",
    "code": "24",
    "name": "广州地铁 24 号线（8号线北延拆解线）",
    "shortName": "广24号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "metro",
    "color": "#00A398",
    "speedKmh": 100,
    "summary": "2035+规划南北主干线：起于广州北站，经江府、广州白云站直达市区纪念堂。",
    "segments": [
      {
        "id": "gz-24-main",
        "label": "规划全线（广州北站 — 江府 — 广州白云站 — 广州火车站 — 纪念堂）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2029-2032年",
        "stationIds": [
          "gz-194",
          "gz-jiangfu",
          "gz-225",
          "gz-31",
          "gz-29"
        ]
      }
    ]
  },
  {
    "id": "gz-26",
    "code": "26",
    "name": "广州地铁 26 号线（南北中轴加密快线）",
    "shortName": "广26号线",
    "primaryCity": "cross",
    "cities": [
      "gz",
      "fs"
    ],
    "systemType": "express",
    "color": "#D946EF",
    "speedKmh": 120,
    "summary": "2035+规划3号线超级分流线：由白云太和南下经沙河、员村、琶洲、大石直达佛山顺德容桂。",
    "segments": [
      {
        "id": "gz-26-main",
        "label": "规划全线（太和 — 沙河 — 员村 — 琶洲 — 大石 — 顺德容桂）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2030-2035年",
        "stationIds": [
          "gz-251",
          "gz-131",
          "gz-105",
          "gz-186",
          "gz-58",
          "fs-ronggui"
        ]
      }
    ]
  },
  {
    "id": "gz-28",
    "code": "28/佛穗莞",
    "name": "广州 28 号线 · 佛穗莞城际（东西向超级动脉）",
    "shortName": "佛穗莞/28",
    "primaryCity": "cross",
    "cities": [
      "fs",
      "gz",
      "dg"
    ],
    "systemType": "express",
    "color": "#B45309",
    "speedKmh": 160,
    "summary": "★ 2035+大湾区最核心的东西向160km/h大动脉！横贯佛山新城东平、祖庙、广州白鹅潭、磨碟沙/琶洲、鱼珠、新塘直达东莞鸿福路与松山湖！",
    "aliases": [
      "佛穗莞城际",
      "28号线",
      "东西快线"
    ],
    "segments": [
      {
        "id": "gz-28-main",
        "label": "主线（佛山新城东平 — 祖庙 — 芳村 — 琶洲 — 鱼珠 — 新塘 — 东莞西 — 鸿福路 — 松山湖）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2030-2033年",
        "stationIds": [
          "fs-350",
          "fs-311",
          "gz-4",
          "gz-184",
          "gz-186",
          "gz-109",
          "gz-240",
          "dg-743",
          "dg-751",
          "dg-760"
        ]
      }
    ]
  },
  {
    "id": "gz-37",
    "code": "37",
    "name": "广州地铁 37 号线（东北高速快线）",
    "shortName": "广37号线",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "express",
    "color": "#4F46E5",
    "speedKmh": 160,
    "summary": "2035+远期规划：广州东站直通黄埔知识城与从化的高速市域快线。",
    "segments": [
      {
        "id": "gz-37-main",
        "label": "规划全线（广州东站 — 黄村 — 知识城 — 从化东风）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2032-2035年",
        "stationIds": [
          "gz-16",
          "gz-71",
          "gz-264",
          "gz-260"
        ]
      }
    ]
  },
  {
    "id": "gz-apm",
    "code": "APM",
    "name": "广州珠江新城 APM 线",
    "shortName": "广州APM",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "lightrail",
    "color": "#00B5E2",
    "speedKmh": 60,
    "summary": "贯穿林和西、天河南、花城大道、大剧院与广州塔的全自动旅客捷运系统（全9站）。",
    "segments": [
      {
        "id": "gz-apm-main",
        "label": "全线（广州塔 — 海心沙 — 花城大道 — 林和西，9站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-53",
          "gz-293",
          "gz-294",
          "gz-295",
          "gz-296",
          "gz-297",
          "gz-298",
          "gz-299",
          "gz-51"
        ]
      }
    ]
  },
  {
    "id": "fs-gf",
    "code": "广佛",
    "name": "广佛地铁（广佛线）",
    "shortName": "广佛线",
    "primaryCity": "cross",
    "cities": [
      "fs",
      "gz"
    ],
    "systemType": "metro",
    "color": "#B8D201",
    "speedKmh": 80,
    "summary": "全国首条跨城地铁，完整收录新城东、东平、祖庙、千灯湖、西塱、沙园至沥滘全25站。",
    "segments": [
      {
        "id": "fs-gf-main",
        "label": "全线（沥滘 — 沙园 — 西塱 — 祖庙 — 新城东，25站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-56",
          "gz-22",
          "gz-300",
          "gz-220",
          "gz-178",
          "gz-217",
          "gz-301",
          "gz-1",
          "fs-302",
          "fs-303",
          "fs-304",
          "fs-305",
          "fs-306",
          "fs-307",
          "fs-308",
          "fs-309",
          "fs-310",
          "fs-311",
          "fs-312",
          "fs-313",
          "fs-314",
          "fs-315",
          "fs-316",
          "fs-317",
          "fs-318"
        ]
      }
    ]
  },
  {
    "id": "fs-2",
    "code": "佛2",
    "name": "佛山地铁 2 号线（含二期高明延线）",
    "shortName": "佛2号线",
    "primaryCity": "cross",
    "cities": [
      "fs",
      "gz"
    ],
    "systemType": "metro",
    "color": "#E31837",
    "speedKmh": 100,
    "summary": "现网贯通南庄、魁奇路、林岳西至广州南站全17站；2035+二期西延至高明西安。",
    "segments": [
      {
        "id": "fs-2-ext",
        "label": "二期规划（高明西安 — 南庄）",
        "phase": "planned_2035",
        "changeKind": "extension",
        "expectedYear": "2030-2035年",
        "stationIds": [
          "fs-gaoming",
          "fs-319"
        ]
      },
      {
        "id": "fs-2-main",
        "label": "一期现网（南庄 — 魁奇路 — 林岳西 — 广州南站，17站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "fs-319",
          "fs-320",
          "fs-321",
          "fs-322",
          "fs-323",
          "fs-324",
          "fs-325",
          "fs-314",
          "fs-326",
          "fs-327",
          "fs-328",
          "fs-329",
          "fs-330",
          "fs-331",
          "fs-332",
          "fs-333",
          "gz-17"
        ]
      }
    ]
  },
  {
    "id": "fs-3",
    "code": "佛3",
    "name": "佛山地铁 3 号线（全线贯通）",
    "shortName": "佛3号线",
    "primaryCity": "fs",
    "cities": [
      "fs"
    ],
    "systemType": "metro",
    "color": "#004B97",
    "speedKmh": 100,
    "summary": "佛山南北脊梁全37站！2026年6月18日中段（中山公园—敦厚—佛山站—联和）开通后已全线贯通，顺德可直达佛山西站与佛山大学。",
    "segments": [
      {
        "id": "fs-3-south",
        "label": "南段（顺德学院站 — 大良 — 东平 — 桂城 — 中山公园，26站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "fs-334",
          "fs-335",
          "fs-336",
          "fs-337",
          "fs-338",
          "fs-339",
          "fs-340",
          "fs-341",
          "fs-342",
          "fs-343",
          "fs-344",
          "fs-163",
          "fs-345",
          "fs-346",
          "fs-347",
          "fs-348",
          "fs-349",
          "fs-350",
          "fs-327",
          "fs-351",
          "fs-352",
          "fs-353",
          "fs-308",
          "fs-354",
          "fs-355",
          "fs-356"
        ]
      },
      {
        "id": "fs-3-mid",
        "label": "中段贯通（中山公园 — 敦厚 — 佛山站 — 联和）",
        "phase": "gba_2026",
        "changeKind": "extension",
        "expectedYear": "已开通（2026.06.18）",
        "stationIds": [
          "fs-356",
          "fs-357",
          "fs-358",
          "fs-359"
        ],
        "note": "2026-06-18 中段开通，告别南北两段脱网运行，佛山3号线实现全线贯通。"
      },
      {
        "id": "fs-3-north",
        "label": "北段（联和 — 佛山西站 — 狮山 — 佛山大学，9站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "fs-359",
          "fs-360",
          "fs-361",
          "fs-362",
          "fs-363",
          "fs-364",
          "fs-365",
          "fs-366",
          "fs-367"
        ]
      }
    ]
  },
  {
    "id": "fs-tram1",
    "code": "南海有轨",
    "name": "南海有轨电车 1 号线",
    "shortName": "南海有轨1",
    "primaryCity": "fs",
    "cities": [
      "fs"
    ],
    "systemType": "lightrail",
    "color": "#01A2E2",
    "speedKmh": 70,
    "summary": "串联广佛线礌岗站与三山新城、林岳西、林岳东的现代有轨电车骨干（全15站）。",
    "segments": [
      {
        "id": "fs-tram1-main",
        "label": "全线（礌岗 — 三山新城 — 林岳东，15站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "fs-306",
          "fs-368",
          "fs-369",
          "fs-370",
          "fs-371",
          "fs-372",
          "fs-373",
          "fs-374",
          "fs-375",
          "fs-376",
          "fs-377",
          "fs-378",
          "fs-379",
          "fs-332",
          "fs-380"
        ]
      }
    ]
  },
  {
    "id": "fs-4",
    "code": "佛4",
    "name": "佛山地铁 4 号线（东西骨干 · 远期东延广州）",
    "shortName": "佛4号线",
    "primaryCity": "cross",
    "cities": [
      "fs",
      "gz"
    ],
    "systemType": "metro",
    "color": "#9333EA",
    "speedKmh": 100,
    "summary": "2035+在建及规划骨干线：横贯三水北、佛山西站、季华路、三山港口路，远期东延至广州番禺。",
    "segments": [
      {
        "id": "fs-4-main",
        "label": "一期（三水北 — 佛山西站 — 绿岛湖 — 季华六路 — 林岳西）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2027-2029年",
        "stationIds": [
          "fs-sanshui",
          "fs-362",
          "fs-321",
          "fs-352",
          "fs-332"
        ]
      },
      {
        "id": "fs-4-east",
        "label": "远期东延段（林岳西 — 番禺广场）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2032-2035年",
        "stationIds": [
          "fs-332",
          "gz-61"
        ]
      }
    ]
  },
  {
    "id": "fs-11",
    "code": "佛11",
    "name": "佛山地铁 11 号线（广佛南北中轴）",
    "shortName": "佛11号线",
    "primaryCity": "cross",
    "cities": [
      "fs",
      "gz"
    ],
    "systemType": "metro",
    "color": "#0D9488",
    "speedKmh": 100,
    "summary": "2035+广佛同城核心新线：起于顺德容桂，经顺德大良、林岳西直抵广州荔湾鹤洞东。",
    "segments": [
      {
        "id": "fs-11-main",
        "label": "规划全线（容桂 — 顺德学院站 — 林岳西 — 鹤洞东）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2030-2034年",
        "stationIds": [
          "fs-ronggui",
          "fs-334",
          "fs-332",
          "gz-218"
        ]
      }
    ]
  },
  {
    "id": "ic-gz-zq",
    "code": "广肇",
    "name": "广肇城际（肇庆 — 佛山西 — 广州南/番禺）",
    "shortName": "广肇城际",
    "primaryCity": "cross",
    "cities": [
      "zq",
      "fs",
      "gz"
    ],
    "systemType": "intercity",
    "color": "#475569",
    "speedKmh": 200,
    "summary": "大湾区东西向最长公交化城际西段，与广惠城际贯通，串联肇庆、三水、佛山西站与广州南站。",
    "segments": [
      {
        "id": "ic-gz-zq-main",
        "label": "现网贯通段（肇庆站 — 鼎湖东 — 三水北 — 佛山西站 — 广州南站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "zq-zhaoqing",
          "zq-dinghu",
          "fs-sanshui",
          "fs-362",
          "gz-17"
        ]
      }
    ]
  },
  {
    "id": "ic-gz-hz",
    "code": "广惠",
    "name": "广惠城际（番禺 — 东莞西 — 惠州小金口）",
    "shortName": "广惠城际",
    "primaryCity": "cross",
    "cities": [
      "gz",
      "dg",
      "hz"
    ],
    "systemType": "intercity",
    "color": "#334155",
    "speedKmh": 200,
    "summary": "横贯广州南站、番禺莲花山、东莞西、松山湖、常平与惠州中心城区的公交化城际大动脉。",
    "aliases": [
      "佛莞城际",
      "莞惠城际"
    ],
    "segments": [
      {
        "id": "ic-gz-hz-main",
        "label": "全线贯通（广州南站 — 海傍 — 东莞西站 — 松山湖 — 常平 — 沥林北 — 陈江南 — 西湖东 — 小金口）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-17",
          "gz-65",
          "dg-743",
          "dg-760",
          "dg-changping",
          "hz-lilinbei",
          "hz-zhongkai",
          "hz-xihu",
          "hz-xiaojinkou"
        ]
      }
    ]
  },
  {
    "id": "ic-gz-qy",
    "code": "广清",
    "name": "广清城际（飞霞 — 清城 — 花都 — 广州白云站）",
    "shortName": "广清城际",
    "primaryCity": "cross",
    "cities": [
      "qy",
      "gz"
    ],
    "systemType": "intercity",
    "color": "#0F766E",
    "speedKmh": 200,
    "summary": "广清一体化骨干城际：南延段已于2026年1月28日开通，飞霞—清城—花都可直通广州中心城区广州白云站。",
    "segments": [
      {
        "id": "ic-gz-qy-main",
        "label": "现网段（飞霞 — 清城 — 银盏 — 广州北站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "qy-feixia",
          "qy-qingcheng",
          "qy-yinzhan",
          "gz-194"
        ]
      },
      {
        "id": "ic-gz-qy-south",
        "label": "南延段（广州北站 — 江府 — 广州白云站）",
        "phase": "gba_2026",
        "changeKind": "extension",
        "expectedYear": "已开通（2026.01.28）",
        "stationIds": [
          "gz-194",
          "gz-jiangfu",
          "gz-225"
        ],
        "note": "2026-01-28 南延段开通，清远直通广州中心城区枢纽。"
      }
    ]
  },
  {
    "id": "ic-qy-maglev",
    "code": "清远磁浮",
    "name": "清远磁浮旅游专线",
    "shortName": "清远磁浮",
    "primaryCity": "qy",
    "cities": [
      "qy"
    ],
    "systemType": "lightrail",
    "color": "#06B6D4",
    "speedKmh": 100,
    "summary": "广东首条中低速磁浮专线，串联广清城际银盏站与清远长隆。",
    "segments": [
      {
        "id": "ic-qy-maglev-main",
        "label": "首期（银盏 — 清远长隆）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "qy-yinzhan",
          "qy-changlong"
        ]
      }
    ]
  },
  {
    "id": "ic-gz-eastloop",
    "code": "广佛东环",
    "name": "广州东环 / 广佛东环城际",
    "shortName": "广佛东环",
    "primaryCity": "gz",
    "cities": [
      "gz"
    ],
    "systemType": "intercity",
    "color": "#2563EB",
    "speedKmh": 160,
    "summary": "串联花都、白云机场、竹料、科韵路金融城、琶洲与广州南站的城际大动脉，实现城际铁路直入广州CBD。",
    "segments": [
      {
        "id": "ic-gz-eastloop-main",
        "label": "已通段（广州北站 — 机场北T2 — 竹料 — 科韵路 — 琶洲 — 广州南站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通（2025.09）",
        "stationIds": [
          "gz-194",
          "gz-40",
          "gz-252",
          "gz-106",
          "gz-186",
          "gz-17"
        ]
      }
    ]
  },
  {
    "id": "ic-gf-westloop",
    "code": "广佛西环",
    "name": "广佛西环城际（闭合广佛大环线！）",
    "shortName": "广佛西环",
    "primaryCity": "cross",
    "cities": [
      "fs",
      "gz"
    ],
    "systemType": "intercity",
    "color": "#1D4ED8",
    "speedKmh": 160,
    "summary": "2035+近期冲刺工程：连接佛山西站、狮山、和桂至广州北站，彻底闭合广佛环线城际大环！",
    "segments": [
      {
        "id": "ic-gf-westloop-main",
        "label": "建设段（佛山西站 — 博爱中路 — 和桂 — 广州北站）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2027年",
        "stationIds": [
          "fs-362",
          "fs-365",
          "fs-hegui",
          "gz-194"
        ]
      }
    ]
  },
  {
    "id": "ic-ss",
    "code": "穗深",
    "name": "穗深城际（含新白广双机场贯通 & 前皇南延）",
    "shortName": "穗深城际",
    "primaryCity": "cross",
    "cities": [
      "gz",
      "dg",
      "sz"
    ],
    "systemType": "intercity",
    "color": "#0369A1",
    "speedKmh": 140,
    "summary": "串联广州白云机场、新塘南、东莞西、虎门与深圳机场！2026年7月31日新白广段（竹料至新塘南）开通后穗深城际全线贯通，实现“双机场直连”；2035+前皇段南延入前海与皇岗口岸！",
    "aliases": [
      "新白广城际",
      "穗莞深城际",
      "前皇段"
    ],
    "segments": [
      {
        "id": "ic-ss-xbg",
        "label": "新白广贯通段（竹料 — 知识城 — 镇龙 — 新塘）",
        "phase": "gba_2026",
        "changeKind": "cross_city_link",
        "expectedYear": "已开通（2026.07.31）",
        "stationIds": [
          "gz-252",
          "gz-264",
          "gz-269",
          "gz-240"
        ],
        "note": "2026-07-31 竹料至新塘南段开通，穗深城际全线贯通，广州白云机场与深圳宝安机场实现城际直通。"
      },
      {
        "id": "ic-ss-main",
        "label": "既有段（新塘 — 东莞西站 — 虎门火车站 — 会展城 — 深圳机场）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-240",
          "dg-743",
          "dg-781",
          "sz-731",
          "sz-634"
        ]
      },
      {
        "id": "ic-ss-qh",
        "label": "前皇段（深圳机场 — 宝安中心 — 前海湾 — 皇岗口岸）",
        "phase": "planned_2035",
        "changeKind": "extension",
        "expectedYear": "2027-2028年",
        "stationIds": [
          "sz-634",
          "sz-404",
          "sz-402",
          "sz-577"
        ]
      }
    ]
  },
  {
    "id": "ic-gz-zh",
    "code": "广珠",
    "name": "广珠城际（含江门支线）",
    "shortName": "广珠城际",
    "primaryCity": "cross",
    "cities": [
      "gz",
      "fs",
      "zs",
      "zh",
      "jm"
    ],
    "systemType": "intercity",
    "color": "#0284C7",
    "speedKmh": 200,
    "summary": "珠江口西岸城际脊梁，串联广州南站、顺德、容桂、小榄、中山北、珠海北至珠海拱北，并设支线往江门。",
    "segments": [
      {
        "id": "ic-gz-zh-main",
        "label": "主线（广州南站 — 顺德学院站 — 容桂 — 小榄 — 中山北 — 珠海北 — 珠海站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-17",
          "fs-334",
          "fs-ronggui",
          "zs-xiaolan",
          "zs-zsnorth",
          "zh-zhnorth",
          "zh-zhuhai"
        ]
      },
      {
        "id": "ic-gz-zh-jm",
        "label": "江门支线（小榄 — 江门东 — 江门站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "zs-xiaolan",
          "jm-jiangmendong",
          "jm-xinhui"
        ]
      }
    ]
  },
  {
    "id": "ic-zhuji",
    "code": "珠机",
    "name": "珠机城际（珠海 — 横琴 — 珠海机场）",
    "shortName": "珠机城际",
    "primaryCity": "zh",
    "cities": [
      "zh"
    ],
    "systemType": "intercity",
    "color": "#3B82F6",
    "speedKmh": 160,
    "summary": "串联珠海拱北口岸、横琴粤澳深度合作区与珠海金湾机场，在横琴口岸无缝换乘澳门轻轨。",
    "segments": [
      {
        "id": "ic-zhuji-main",
        "label": "全线（珠海站 — 横琴 — 珠海机场）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "zh-zhuhai",
          "mo-892",
          "zh-airport"
        ]
      }
    ]
  },
  {
    "id": "ic-sz-dy",
    "code": "深大城际",
    "name": "深大城际（深圳机场 — 坪山 — 大亚湾）",
    "shortName": "深大城际",
    "primaryCity": "cross",
    "cities": [
      "sz",
      "hz"
    ],
    "systemType": "intercity",
    "color": "#0EA5E9",
    "speedKmh": 160,
    "summary": "2035+深圳东西向超级城际：自深圳宝安机场横贯石岩、龙华五和、龙岗大运、坪山直达惠州大亚湾。",
    "segments": [
      {
        "id": "ic-sz-dy-main",
        "label": "建设及规划全线（深圳机场 — 石岩 — 五和 — 大运 — 坪山高铁站 — 沙田 — 大亚湾）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2027-2030年",
        "stationIds": [
          "sz-634",
          "sz-678",
          "sz-525",
          "sz-474",
          "sz-742",
          "sz-700",
          "hz-dayawan"
        ]
      }
    ]
  },
  {
    "id": "ic-sz-hz",
    "code": "深惠城际",
    "name": "深惠城际（含大鹏支线）",
    "shortName": "深惠城际",
    "primaryCity": "cross",
    "cities": [
      "sz",
      "dg",
      "hz"
    ],
    "systemType": "intercity",
    "color": "#10B981",
    "speedKmh": 160,
    "summary": "2035+深莞惠都市圈骨架城际：前海—西丽—五和—东莞凤岗—大运—坪地—惠州沥林北，并设大鹏支线。",
    "aliases": [
      "大鹏支线"
    ],
    "segments": [
      {
        "id": "ic-sz-hz-main",
        "label": "主线（前海湾 — 西丽 — 五和 — 凤岗 — 双龙 — 坪地六联 — 沥林北）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2027-2029年",
        "stationIds": [
          "sz-402",
          "sz-520",
          "sz-525",
          "dg-fenggang",
          "sz-479",
          "sz-486",
          "hz-lilinbei"
        ]
      },
      {
        "id": "ic-sz-hz-dp",
        "label": "大鹏支线（双龙 — 坪山高铁站 — 大鹏新大）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2027-2028年",
        "stationIds": [
          "sz-479",
          "sz-742",
          "sz-dapeng"
        ]
      }
    ]
  },
  {
    "id": "ic-sz-jm",
    "code": "深江铁路",
    "name": "深江铁路 · 珠江口跨海大通道",
    "shortName": "深江铁路",
    "primaryCity": "cross",
    "cities": [
      "sz",
      "dg",
      "gz",
      "zs",
      "jm"
    ],
    "systemType": "intercity",
    "color": "#6366F1",
    "speedKmh": 250,
    "summary": "★ 2035+打破珠江口东西岸地理阻隔的超级跨海铁路！串联深圳西丽、深圳机场、东莞滨海湾、广州南沙万顷沙、中山北至江门站。",
    "segments": [
      {
        "id": "ic-sz-jm-main",
        "label": "在建全线（西丽 — 深圳机场 — 东莞滨海湾 — 万顷沙 — 中山北 — 江门站）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2028年",
        "stationIds": [
          "sz-520",
          "sz-634",
          "dg-binhaiwan",
          "gz-273",
          "zs-zsnorth",
          "jm-xinhui"
        ]
      }
    ]
  },
  {
    "id": "ic-gsh",
    "code": "广深港",
    "name": "广深港高铁（大湾区核心高速轴）",
    "shortName": "广深港高铁",
    "primaryCity": "cross",
    "cities": [
      "gz",
      "dg",
      "sz",
      "hk"
    ],
    "systemType": "intercity",
    "color": "#DC2626",
    "speedKmh": 350,
    "summary": "公交化跨境高速大动脉，串联广州南站、庆盛、虎门、光明城、深圳北、福田与香港西九龙。",
    "segments": [
      {
        "id": "ic-gsh-main",
        "label": "全线（广州南站 — 庆盛 — 虎门火车站 — 光明城 — 深圳北站 — 福田 — 香港西九龙）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "gz-17",
          "gz-82",
          "dg-781",
          "sz-559",
          "sz-493",
          "sz-430",
          "hk-westkowloon"
        ]
      }
    ]
  },
  {
    "id": "sz-1",
    "code": "深1",
    "name": "深圳地铁 1 号线（罗宝线）",
    "shortName": "深1号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "metro",
    "color": "#00AB4F",
    "speedKmh": 80,
    "summary": "深圳客流冠军东西干线，完整覆盖罗湖、国贸、老街、大剧院、华强路、会展中心、车公庙、世界之窗、高新园、前海湾至机场东全30站。",
    "segments": [
      {
        "id": "sz-1-main",
        "label": "全线（罗湖 — 老街 — 车公庙 — 前海湾 — 机场东，30站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "sz-381",
          "sz-382",
          "sz-383",
          "sz-384",
          "sz-385",
          "sz-386",
          "sz-387",
          "sz-388",
          "sz-389",
          "sz-390",
          "sz-391",
          "sz-392",
          "sz-393",
          "sz-394",
          "sz-395",
          "sz-396",
          "sz-397",
          "sz-398",
          "sz-399",
          "sz-400",
          "sz-401",
          "sz-402",
          "sz-403",
          "sz-404",
          "sz-405",
          "sz-406",
          "sz-407",
          "sz-408",
          "sz-409",
          "sz-410"
        ]
      }
    ]
  },
  {
    "id": "sz-2-8",
    "code": "深2/8",
    "name": "深圳地铁 2/8 号线（含8号线三期溪涌）",
    "shortName": "深2/8号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "metro",
    "color": "#DB6015",
    "speedKmh": 80,
    "summary": "贯通蛇口赤湾、后海、福田、大剧院、盐田港、大梅沙、小梅沙至大鹏溪涌全43站。",
    "segments": [
      {
        "id": "sz-2-8-main",
        "label": "贯通全线（赤湾 — 后海 — 福田 — 盐田 — 溪涌，43站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通（含2025.12溪涌段）",
        "stationIds": [
          "sz-411",
          "sz-412",
          "sz-413",
          "sz-414",
          "sz-415",
          "sz-416",
          "sz-417",
          "sz-418",
          "sz-419",
          "sz-420",
          "sz-421",
          "sz-395",
          "sz-422",
          "sz-423",
          "sz-424",
          "sz-425",
          "sz-426",
          "sz-427",
          "sz-428",
          "sz-429",
          "sz-430",
          "sz-431",
          "sz-432",
          "sz-433",
          "sz-434",
          "sz-384",
          "sz-435",
          "sz-436",
          "sz-437",
          "sz-438",
          "sz-439",
          "sz-440",
          "sz-441",
          "sz-442",
          "sz-443",
          "sz-444",
          "sz-445",
          "sz-446",
          "sz-447",
          "sz-448",
          "sz-449",
          "sz-450",
          "sz-451"
        ]
      }
    ]
  },
  {
    "id": "sz-3",
    "code": "深3",
    "name": "深圳地铁 3 号线（龙岗线）",
    "shortName": "深3号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "metro",
    "color": "#01A2E2",
    "speedKmh": 100,
    "summary": "串联福保、福田CBD、老街、布吉、大运、龙岗双龙至坪地六联全38站。",
    "segments": [
      {
        "id": "sz-3-main",
        "label": "全线（福保 — 福田 — 布吉 — 大运 — 坪地六联，38站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "sz-452",
          "sz-453",
          "sz-454",
          "sz-389",
          "sz-430",
          "sz-455",
          "sz-456",
          "sz-457",
          "sz-458",
          "sz-459",
          "sz-383",
          "sz-460",
          "sz-461",
          "sz-462",
          "sz-463",
          "sz-464",
          "sz-465",
          "sz-466",
          "sz-467",
          "sz-468",
          "sz-469",
          "sz-470",
          "sz-471",
          "sz-472",
          "sz-473",
          "sz-474",
          "sz-475",
          "sz-476",
          "sz-477",
          "sz-478",
          "sz-479",
          "sz-480",
          "sz-481",
          "sz-482",
          "sz-483",
          "sz-484",
          "sz-485",
          "sz-486"
        ]
      }
    ]
  },
  {
    "id": "sz-4",
    "code": "深4",
    "name": "深圳地铁 4 号线（龙华线）",
    "shortName": "深4号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "metro",
    "color": "#CC0000",
    "speedKmh": 80,
    "summary": "南北中轴线，串联福田口岸、会展中心、深圳北站、龙华至观澜牛湖全23站。",
    "segments": [
      {
        "id": "sz-4-main",
        "label": "全线（福田口岸 — 深圳北站 — 观澜 — 牛湖，23站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "sz-487",
          "sz-488",
          "sz-388",
          "sz-431",
          "sz-455",
          "sz-489",
          "sz-490",
          "sz-491",
          "sz-492",
          "sz-493",
          "sz-494",
          "sz-495",
          "sz-496",
          "sz-497",
          "sz-498",
          "sz-499",
          "sz-500",
          "sz-501",
          "sz-502",
          "sz-503",
          "sz-504",
          "sz-505",
          "sz-506"
        ]
      }
    ]
  },
  {
    "id": "sz-5",
    "code": "深5",
    "name": "深圳地铁 5 号线（环中线 · 含西延大剧院）",
    "shortName": "深5号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "metro",
    "color": "#96499A",
    "speedKmh": 80,
    "summary": "半环形核心骨干线：赤湾—前海湾—宝安中心—西丽—深圳北—五和—布吉—大剧院全37站。",
    "segments": [
      {
        "id": "sz-5-main",
        "label": "全线（赤湾 — 前海湾 — 西丽 — 深圳北 — 大剧院，37站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通（含2025.12西延段）",
        "stationIds": [
          "sz-411",
          "sz-507",
          "sz-508",
          "sz-509",
          "sz-510",
          "sz-511",
          "sz-512",
          "sz-402",
          "sz-513",
          "sz-514",
          "sz-404",
          "sz-515",
          "sz-516",
          "sz-517",
          "sz-518",
          "sz-519",
          "sz-520",
          "sz-521",
          "sz-522",
          "sz-523",
          "sz-493",
          "sz-524",
          "sz-525",
          "sz-526",
          "sz-527",
          "sz-528",
          "sz-529",
          "sz-530",
          "sz-465",
          "sz-531",
          "sz-532",
          "sz-533",
          "sz-534",
          "sz-436",
          "sz-435",
          "sz-535",
          "sz-384"
        ]
      }
    ]
  },
  {
    "id": "sz-6",
    "code": "深6",
    "name": "深圳地铁 6 号线（含支线二期光明城）",
    "shortName": "深6号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "metro",
    "color": "#00AD8E",
    "speedKmh": 100,
    "summary": "连接松岗、公明、光明、深圳北站与科学馆（27站）及光明城—深理工支线（7站）。",
    "segments": [
      {
        "id": "sz-6-main",
        "label": "主线（松岗 — 光明 — 深圳北 — 科学馆，27站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "sz-536",
          "sz-537",
          "sz-538",
          "sz-539",
          "sz-540",
          "sz-541",
          "sz-542",
          "sz-543",
          "sz-544",
          "sz-545",
          "sz-546",
          "sz-547",
          "sz-548",
          "sz-549",
          "sz-550",
          "sz-551",
          "sz-552",
          "sz-553",
          "sz-494",
          "sz-493",
          "sz-554",
          "sz-555",
          "sz-556",
          "sz-557",
          "sz-558",
          "sz-458",
          "sz-385"
        ]
      },
      {
        "id": "sz-6-branch",
        "label": "支线（光明城 — 光明 — 深理工，7站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "sz-559",
          "sz-560",
          "sz-561",
          "sz-545",
          "sz-562",
          "sz-563",
          "sz-564"
        ]
      }
    ]
  },
  {
    "id": "sz-7",
    "code": "深7",
    "name": "深圳地铁 7 号线（西丽线）",
    "shortName": "深7号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "metro",
    "color": "#0033A0",
    "speedKmh": 80,
    "summary": "服务西丽、桃源村、车公庙、皇岗口岸、华强北至太安全29站。",
    "segments": [
      {
        "id": "sz-7-main",
        "label": "全线（深大丽湖 — 西丽 — 车公庙 — 皇岗口岸 — 太安，29站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "sz-565",
          "sz-566",
          "sz-567",
          "sz-520",
          "sz-568",
          "sz-569",
          "sz-570",
          "sz-571",
          "sz-572",
          "sz-424",
          "sz-573",
          "sz-391",
          "sz-574",
          "sz-575",
          "sz-454",
          "sz-576",
          "sz-488",
          "sz-577",
          "sz-578",
          "sz-579",
          "sz-433",
          "sz-457",
          "sz-580",
          "sz-557",
          "sz-581",
          "sz-582",
          "sz-583",
          "sz-462",
          "sz-533"
        ]
      }
    ]
  },
  {
    "id": "sz-9",
    "code": "深9",
    "name": "深圳地铁 9 号线（梅林线）",
    "shortName": "深9号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "metro",
    "color": "#86656D",
    "speedKmh": 80,
    "summary": "串联前湾、南山书城、红树湾南、车公庙、红岭至文锦全32站。",
    "segments": [
      {
        "id": "sz-9-main",
        "label": "全线（前湾 — 红树湾南 — 车公庙 — 文锦，32站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "sz-511",
          "sz-584",
          "sz-585",
          "sz-586",
          "sz-587",
          "sz-588",
          "sz-589",
          "sz-590",
          "sz-591",
          "sz-592",
          "sz-593",
          "sz-594",
          "sz-595",
          "sz-596",
          "sz-391",
          "sz-597",
          "sz-428",
          "sz-598",
          "sz-599",
          "sz-600",
          "sz-490",
          "sz-601",
          "sz-556",
          "sz-602",
          "sz-581",
          "sz-603",
          "sz-459",
          "sz-604",
          "sz-605",
          "sz-606",
          "sz-607",
          "sz-608"
        ]
      }
    ]
  },
  {
    "id": "sz-10",
    "code": "深10",
    "name": "深圳地铁 10 号线（含东延东莞凤岗规划）",
    "shortName": "深10号线",
    "primaryCity": "cross",
    "cities": [
      "sz",
      "dg"
    ],
    "systemType": "metro",
    "color": "#EA6183",
    "speedKmh": 80,
    "summary": "福田口岸—岗厦北—五和—平湖双拥街全24站；2035+规划东延穿过东莞凤岗衔接龙岗中心城！",
    "segments": [
      {
        "id": "sz-10-main",
        "label": "现网段（双拥街 — 平湖 — 五和 — 岗厦北 — 福田口岸，24站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "sz-609",
          "sz-610",
          "sz-611",
          "sz-612",
          "sz-613",
          "sz-614",
          "sz-615",
          "sz-616",
          "sz-617",
          "sz-618",
          "sz-619",
          "sz-620",
          "sz-621",
          "sz-525",
          "sz-622",
          "sz-623",
          "sz-624",
          "sz-601",
          "sz-625",
          "sz-456",
          "sz-432",
          "sz-387",
          "sz-488",
          "sz-487"
        ]
      },
      {
        "id": "sz-10-dg",
        "label": "东延东莞段（双拥街 — 东莞凤岗 — 双龙）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2030-2035年",
        "stationIds": [
          "sz-609",
          "dg-fenggang",
          "sz-479"
        ]
      }
    ]
  },
  {
    "id": "sz-11",
    "code": "深11",
    "name": "深圳地铁 11 号线（机场快线 · 含二期红岭南）",
    "shortName": "深11号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "express",
    "color": "#741D51",
    "speedKmh": 120,
    "summary": "西部120km/h机场快线：碧头—深圳机场—前海湾—后海—车公庙—岗厦北—红岭南全22站。",
    "segments": [
      {
        "id": "sz-11-main",
        "label": "全线（碧头 — 深圳机场 — 前海湾 — 岗厦北 — 红岭南，22站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通（含2025.12二期）",
        "stationIds": [
          "sz-626",
          "sz-536",
          "sz-627",
          "sz-628",
          "sz-629",
          "sz-630",
          "sz-631",
          "sz-632",
          "sz-633",
          "sz-634",
          "sz-635",
          "sz-636",
          "sz-402",
          "sz-637",
          "sz-419",
          "sz-593",
          "sz-391",
          "sz-430",
          "sz-432",
          "sz-638",
          "sz-579",
          "sz-604"
        ]
      }
    ]
  },
  {
    "id": "sz-12",
    "code": "深12",
    "name": "深圳地铁 12 号线（南宝线）",
    "shortName": "深12号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "metro",
    "color": "#A49ABD",
    "speedKmh": 80,
    "summary": "贯穿左炮台东、南山、宝安中心、会展城至松岗全39站。",
    "segments": [
      {
        "id": "sz-12-main",
        "label": "全线（松岗 — 会展城 — 宝安中心 — 左炮台东，39站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "sz-536",
          "sz-639",
          "sz-640",
          "sz-641",
          "sz-642",
          "sz-643",
          "sz-644",
          "sz-645",
          "sz-646",
          "sz-647",
          "sz-648",
          "sz-649",
          "sz-632",
          "sz-650",
          "sz-651",
          "sz-410",
          "sz-652",
          "sz-653",
          "sz-654",
          "sz-655",
          "sz-656",
          "sz-657",
          "sz-658",
          "sz-659",
          "sz-660",
          "sz-516",
          "sz-661",
          "sz-662",
          "sz-663",
          "sz-664",
          "sz-399",
          "sz-637",
          "sz-665",
          "sz-588",
          "sz-666",
          "sz-667",
          "sz-413",
          "sz-668",
          "sz-669"
        ]
      }
    ]
  },
  {
    "id": "sz-13",
    "code": "深13",
    "name": "深圳地铁 13 号线（全线贯通）",
    "shortName": "深13号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "express",
    "color": "#EE782E",
    "speedKmh": 100,
    "summary": "西部纵向科创走廊全26站！一期（深圳湾口岸—上屋，15站）已通；2026年6月28日二期北延段（上屋—光明城—公明广场—李松蓢）开通后全线贯通，光明至南山高新园约45分钟。",
    "segments": [
      {
        "id": "sz-13-south",
        "label": "一期（深圳湾口岸 — 后海 — 高新中 — 留仙洞 — 上屋，15站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "sz-670",
          "sz-671",
          "sz-419",
          "sz-420",
          "sz-591",
          "sz-398",
          "sz-672",
          "sz-673",
          "sz-674",
          "sz-519",
          "sz-675",
          "sz-676",
          "sz-677",
          "sz-678",
          "sz-549"
        ]
      },
      {
        "id": "sz-13-north",
        "label": "二期北延段（上屋 — 光明城 — 凤凰城 — 公明广场 — 李松蓢，12站）",
        "phase": "gba_2026",
        "changeKind": "extension",
        "expectedYear": "已开通（2026.06.28）",
        "stationIds": [
          "sz-549",
          "sz-679",
          "sz-559",
          "sz-680",
          "sz-547",
          "sz-681",
          "sz-682",
          "sz-683",
          "sz-541",
          "sz-684",
          "sz-685",
          "sz-686"
        ],
        "note": "2026-06-28 二期北延段开通，光明至南山高新园约45分钟。"
      }
    ]
  },
  {
    "id": "sz-14",
    "code": "深14",
    "name": "深圳地铁 14 号线（东部快线 · 含远期惠州段）",
    "shortName": "深14号线",
    "primaryCity": "cross",
    "cities": [
      "sz",
      "hz"
    ],
    "systemType": "express",
    "color": "#DAC17D",
    "speedKmh": 120,
    "summary": "时速120km东部超级快线：岗厦北—布吉—大运—坪山沙田（18站）已通；2035+规划东延惠州惠阳站！",
    "segments": [
      {
        "id": "sz-14-main",
        "label": "现网段（岗厦北 — 布吉 — 大运 — 沙田，18站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "sz-432",
          "sz-580",
          "sz-687",
          "sz-465",
          "sz-688",
          "sz-689",
          "sz-690",
          "sz-691",
          "sz-474",
          "sz-692",
          "sz-693",
          "sz-694",
          "sz-695",
          "sz-696",
          "sz-697",
          "sz-698",
          "sz-699",
          "sz-700"
        ]
      },
      {
        "id": "sz-14-hz",
        "label": "惠州延伸段（沙田 — 惠阳站）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2030-2035年",
        "stationIds": [
          "sz-700",
          "hz-huiyang"
        ]
      }
    ]
  },
  {
    "id": "sz-15",
    "code": "深15",
    "name": "深圳地铁 15 号线（前海宝安南山大环线）",
    "shortName": "深15号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "metro",
    "color": "#84CC16",
    "speedKmh": 80,
    "summary": "★ 深圳五期首条环线（2035+）：环形串联前海湾、宝安中心、西丽、留仙洞、高新园与后海。",
    "segments": [
      {
        "id": "sz-15-loop",
        "label": "五期在建全环（前海湾 — 宝安中心 — 留仙洞 — 西丽 — 后海）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2028年",
        "isLoop": true,
        "stationIds": [
          "sz-402",
          "sz-404",
          "sz-519",
          "sz-520",
          "sz-419"
        ]
      }
    ]
  },
  {
    "id": "sz-16",
    "code": "深16",
    "name": "深圳地铁 16 号线（含二期园山西坑）",
    "shortName": "深16号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "metro",
    "color": "#1C24A4",
    "speedKmh": 80,
    "summary": "服务园山西坑、大运、龙岗中心城、坪山至田心全32站。",
    "segments": [
      {
        "id": "sz-16-main",
        "label": "全线（园山西坑 — 大运 — 双龙 — 坪山 — 田心，32站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "sz-701",
          "sz-702",
          "sz-703",
          "sz-704",
          "sz-705",
          "sz-706",
          "sz-707",
          "sz-708",
          "sz-474",
          "sz-709",
          "sz-710",
          "sz-711",
          "sz-712",
          "sz-713",
          "sz-714",
          "sz-715",
          "sz-716",
          "sz-479",
          "sz-717",
          "sz-718",
          "sz-719",
          "sz-720",
          "sz-721",
          "sz-722",
          "sz-696",
          "sz-723",
          "sz-724",
          "sz-725",
          "sz-726",
          "sz-727",
          "sz-728",
          "sz-729"
        ]
      }
    ]
  },
  {
    "id": "sz-17",
    "code": "深17",
    "name": "深圳地铁 17 号线（罗湖 — 布吉 — 平湖）",
    "shortName": "深17号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "metro",
    "color": "#EC4899",
    "speedKmh": 80,
    "summary": "深圳五期在建新线（2035+）：连接罗湖、布吉、上李朗与平湖枢纽。",
    "segments": [
      {
        "id": "sz-17-main",
        "label": "五期在建（罗湖 — 布吉 — 平湖）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2028-2029年",
        "stationIds": [
          "sz-381",
          "sz-465",
          "sz-610"
        ]
      }
    ]
  },
  {
    "id": "sz-18",
    "code": "深18",
    "name": "深圳地铁 18 号线（外环东西高速快线）",
    "shortName": "深18号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "express",
    "color": "#0891B2",
    "speedKmh": 140,
    "summary": "2035+远期东西向外围快线：会展城—光明—观澜—平湖—盐田海山。",
    "segments": [
      {
        "id": "sz-18-main",
        "label": "规划全线（会展城 — 光明 — 观澜 — 平湖 — 海山）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2030-2035年",
        "stationIds": [
          "sz-731",
          "sz-545",
          "sz-503",
          "sz-610",
          "sz-443"
        ]
      }
    ]
  },
  {
    "id": "sz-19",
    "code": "深19",
    "name": "深圳地铁 19 号线（坪山东西轴）",
    "shortName": "深19号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "metro",
    "color": "#A855F7",
    "speedKmh": 80,
    "summary": "深圳五期在建新线（2035+）：串联坪山中心、坪山高铁站与沙田聚龙。",
    "segments": [
      {
        "id": "sz-19-main",
        "label": "五期在建（大运 — 坪山高铁站 — 沙田）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2028-2029年",
        "stationIds": [
          "sz-474",
          "sz-742",
          "sz-700"
        ]
      }
    ]
  },
  {
    "id": "sz-20",
    "code": "深20",
    "name": "深圳地铁 20 号线（含二期南延至皇岗口岸）",
    "shortName": "深20号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "express",
    "color": "#019AC3",
    "speedKmh": 120,
    "summary": "深圳首条全自动120km/h快线：一期（机场北—会展城，5站）已通；五期二期南延经宝安中心、后海、车公庙至皇岗口岸！",
    "segments": [
      {
        "id": "sz-20-p1",
        "label": "一期现网（机场北 — 国展 — 会展城，5站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "sz-633",
          "sz-730",
          "sz-647",
          "sz-646",
          "sz-731"
        ]
      },
      {
        "id": "sz-20-p2",
        "label": "二期在建（机场北 — 宝安中心 — 后海 — 车公庙 — 皇岗口岸）",
        "phase": "planned_2035",
        "changeKind": "extension",
        "expectedYear": "2028-2029年",
        "stationIds": [
          "sz-633",
          "sz-404",
          "sz-419",
          "sz-391",
          "sz-577"
        ]
      }
    ]
  },
  {
    "id": "sz-21",
    "code": "深21",
    "name": "深圳地铁 21 号线（前海 — 龙岗坪地快线）",
    "shortName": "深21号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "express",
    "color": "#E11D48",
    "speedKmh": 140,
    "summary": "2035+东西向超级快线：前海湾—西丽—五和—大运—双龙—坪地六联。",
    "segments": [
      {
        "id": "sz-21-main",
        "label": "规划全线（前海湾 — 西丽 — 五和 — 大运 — 双龙 — 坪地六联）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2030-2035年",
        "stationIds": [
          "sz-402",
          "sz-520",
          "sz-525",
          "sz-474",
          "sz-479",
          "sz-486"
        ]
      }
    ]
  },
  {
    "id": "sz-22",
    "code": "深22",
    "name": "深圳地铁 22 号线（中轴高速快线）",
    "shortName": "深22号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "express",
    "color": "#F59E0B",
    "speedKmh": 100,
    "summary": "深圳五期在建新线（2035+）：福保/皇岗—车公庙—深圳北—观澜黎光，强力分流4号线。",
    "segments": [
      {
        "id": "sz-22-main",
        "label": "五期在建（福保 — 车公庙 — 深圳北站 — 观澜）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2028-2029年",
        "stationIds": [
          "sz-452",
          "sz-391",
          "sz-493",
          "sz-503"
        ]
      }
    ]
  },
  {
    "id": "sz-25-27",
    "code": "深25/27",
    "name": "深圳地铁 25 / 27 号线（龙华科技园走廊）",
    "shortName": "深25/27线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "metro",
    "color": "#6366F1",
    "speedKmh": 80,
    "summary": "深圳五期在建组团加密线（2035+）：27号线打通后海—西丽—深圳北—五和，25号线串联石岩—观澜—五和—布吉。",
    "segments": [
      {
        "id": "sz-27-main",
        "label": "27号线五期（后海 — 西丽 — 深圳北站 — 五和）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2028-2029年",
        "stationIds": [
          "sz-419",
          "sz-520",
          "sz-493",
          "sz-525"
        ]
      },
      {
        "id": "sz-25-main",
        "label": "25号线五期（石岩 — 观澜 — 五和 — 布吉）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2028-2029年",
        "stationIds": [
          "sz-678",
          "sz-503",
          "sz-525",
          "sz-465"
        ]
      }
    ]
  },
  {
    "id": "sz-32",
    "code": "深32",
    "name": "深圳地铁 32 号线（大鹏滨海线）",
    "shortName": "深32号线",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "metro",
    "color": "#14B8A6",
    "speedKmh": 80,
    "summary": "深圳五期在建新线（2035+）：自溪涌东延至大鹏新大。",
    "segments": [
      {
        "id": "sz-32-main",
        "label": "五期在建（溪涌 — 大鹏新大）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2028-2029年",
        "stationIds": [
          "sz-451",
          "sz-dapeng"
        ]
      }
    ]
  },
  {
    "id": "sz-yunba",
    "code": "坪山云巴",
    "name": "深圳坪山云巴 1 号线",
    "shortName": "坪山云巴1",
    "primaryCity": "sz",
    "cities": [
      "sz"
    ],
    "systemType": "lightrail",
    "color": "#2249A3",
    "speedKmh": 60,
    "summary": "坪山区全自动胶轮低运量轨交，串联坪山高铁站与比亚迪工业园（全11站）。",
    "segments": [
      {
        "id": "sz-yunba-main",
        "label": "全线（比亚迪北 — 坪山高铁站，11站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "sz-732",
          "sz-733",
          "sz-734",
          "sz-735",
          "sz-736",
          "sz-737",
          "sz-738",
          "sz-739",
          "sz-740",
          "sz-741",
          "sz-742"
        ]
      }
    ]
  },
  {
    "id": "dg-1",
    "code": "莞1",
    "name": "东莞地铁 1 号线（一期已开通 · 2035广深直连！）",
    "shortName": "莞1号线",
    "primaryCity": "cross",
    "cities": [
      "dg",
      "gz",
      "sz"
    ],
    "systemType": "metro",
    "color": "#3080B7",
    "speedKmh": 120,
    "summary": "东莞西北-东南120km/h超级骨架！一期全25站（东莞西站—市民中心—松山湖—梅塘）已于2025年11月28日开通试运营；2035+二期西接广州5号线黄埔新港，三期南接深圳6号线支线！",
    "segments": [
      {
        "id": "dg-1-p2",
        "label": "二期规划（广州黄埔新港 — 东莞西站）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2030-2034年",
        "stationIds": [
          "gz-118",
          "dg-743"
        ],
        "note": "★ 穗莞地铁直接接驳！"
      },
      {
        "id": "dg-1-p1",
        "label": "一期全线（东莞西站 — 市民中心 — 松山湖 — 梅塘，25站）",
        "phase": "gba_2026",
        "changeKind": "new_line",
        "expectedYear": "已开通（2025.11.28）",
        "stationIds": [
          "dg-743",
          "dg-744",
          "dg-745",
          "dg-746",
          "dg-747",
          "dg-748",
          "dg-749",
          "dg-750",
          "dg-751",
          "dg-752",
          "dg-753",
          "dg-754",
          "dg-755",
          "dg-756",
          "dg-757",
          "dg-758",
          "dg-759",
          "dg-760",
          "dg-761",
          "dg-762",
          "dg-763",
          "dg-764",
          "dg-765",
          "dg-766",
          "dg-767"
        ],
        "note": "2025-11-28 一期开通试运营，东莞正式告别单线时代。"
      },
      {
        "id": "dg-1-p3",
        "label": "三期规划（梅塘 — 深圳深理工）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2030-2034年",
        "stationIds": [
          "dg-767",
          "sz-564"
        ],
        "note": "★ 莞深地铁无缝衔接！"
      }
    ]
  },
  {
    "id": "dg-2",
    "code": "莞2",
    "name": "东莞地铁 2 号线（含三期滨海湾延伸）",
    "shortName": "莞2号线",
    "primaryCity": "cross",
    "cities": [
      "dg",
      "sz"
    ],
    "systemType": "metro",
    "color": "#DC2626",
    "speedKmh": 120,
    "summary": "东莞首条地铁全15站（东莞火车站—鸿福路—虎门火车站）；2035+三期南延至滨海湾并规划衔接深圳20号线。",
    "segments": [
      {
        "id": "dg-2-main",
        "label": "一二期现网（东莞火车站 — 鸿福路 — 虎门火车站，15站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "dg-768",
          "dg-769",
          "dg-770",
          "dg-771",
          "dg-772",
          "dg-773",
          "dg-774",
          "dg-751",
          "dg-775",
          "dg-776",
          "dg-777",
          "dg-778",
          "dg-779",
          "dg-780",
          "dg-781"
        ]
      },
      {
        "id": "dg-2-p3",
        "label": "三期在建及南延（虎门火车站 — 滨海湾 — 深圳会展城）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2027-2032年",
        "stationIds": [
          "dg-781",
          "dg-binhaiwan",
          "sz-731"
        ]
      }
    ]
  },
  {
    "id": "dg-3",
    "code": "莞3",
    "name": "东莞地铁 3 号线（西南-东北大动脉）",
    "shortName": "莞3号线",
    "primaryCity": "dg",
    "cities": [
      "dg"
    ],
    "systemType": "metro",
    "color": "#F59E0B",
    "speedKmh": 120,
    "summary": "2035+东莞核心新线：由滨海湾、长安北上经松山湖至常平东莞东站。",
    "segments": [
      {
        "id": "dg-3-main",
        "label": "规划全线（滨海湾 — 长安 — 松山湖 — 常平）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2030-2035年",
        "stationIds": [
          "dg-binhaiwan",
          "dg-changan",
          "dg-760",
          "dg-changping"
        ]
      }
    ]
  },
  {
    "id": "hk-ear",
    "code": "东铁",
    "name": "港铁 东铁线（金钟 — 罗湖 / 落马洲）",
    "shortName": "港铁东铁线",
    "primaryCity": "hk",
    "cities": [
      "hk"
    ],
    "systemType": "metro",
    "color": "#53B7E8",
    "speedKmh": 120,
    "summary": "香港南北跨境主力干线，完整覆盖金钟、会展、红磡、九龙塘、沙田、大埔墟、上水至罗湖/落马洲全16站。",
    "segments": [
      {
        "id": "hk-ear-main",
        "label": "主线（金钟 — 红磡 — 九龙塘 — 沙田 — 上水 — 罗湖，14站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "hk-787",
          "hk-868",
          "hk-854",
          "hk-869",
          "hk-816",
          "hk-859",
          "hk-870",
          "hk-871",
          "hk-872",
          "hk-873",
          "hk-874",
          "hk-875",
          "hk-876",
          "hk-877"
        ]
      },
      {
        "id": "hk-ear-lmc",
        "label": "落马洲支线（上水 — 古洞 — 落马洲）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通（古洞2027）",
        "stationIds": [
          "hk-876",
          "hk-kwutung",
          "hk-878"
        ]
      }
    ]
  },
  {
    "id": "hk-tml",
    "code": "屯马",
    "name": "港铁 屯马线（屯门 — 乌溪沙全27站）",
    "shortName": "港铁屯马线",
    "primaryCity": "hk",
    "cities": [
      "hk"
    ],
    "systemType": "metro",
    "color": "#9A3B26",
    "speedKmh": 130,
    "summary": "全港最长重铁线，完整收录屯门、元朗、锦上路、荃湾西、美孚、柯士甸、红磡、启德、大围至乌溪沙全27站。",
    "segments": [
      {
        "id": "hk-tml-main",
        "label": "全线（屯门 — 锦上路 — 美孚 — 红磡 — 启德 — 乌溪沙，27站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通（屯门南/洪水桥2030）",
        "stationIds": [
          "hk-845",
          "hk-846",
          "hk-847",
          "hk-848",
          "hk-849",
          "hk-850",
          "hk-851",
          "hk-804",
          "hk-834",
          "hk-852",
          "hk-853",
          "hk-854",
          "hk-814",
          "hk-855",
          "hk-856",
          "hk-857",
          "hk-819",
          "hk-858",
          "hk-859",
          "hk-860",
          "hk-861",
          "hk-862",
          "hk-863",
          "hk-864",
          "hk-865",
          "hk-866",
          "hk-867"
        ]
      }
    ]
  },
  {
    "id": "hk-isl",
    "code": "港岛",
    "name": "港铁 港岛线（全17站）",
    "shortName": "港铁港岛线",
    "primaryCity": "hk",
    "cities": [
      "hk"
    ],
    "systemType": "metro",
    "color": "#0075C2",
    "speedKmh": 80,
    "summary": "贯穿港岛北岸核心东西干线：坚尼地城、香港大学、中环、金钟、湾仔、铜锣湾、北角、太古至柴湾全17站。",
    "segments": [
      {
        "id": "hk-isl-main",
        "label": "全线（坚尼地城 — 中环 — 金钟 — 铜锣湾 — 柴湾，17站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "hk-782",
          "hk-783",
          "hk-784",
          "hk-785",
          "hk-786",
          "hk-787",
          "hk-788",
          "hk-789",
          "hk-790",
          "hk-791",
          "hk-792",
          "hk-793",
          "hk-794",
          "hk-795",
          "hk-796",
          "hk-797",
          "hk-798"
        ]
      }
    ]
  },
  {
    "id": "hk-twl",
    "code": "荃湾",
    "name": "港铁 荃湾线（全16站）",
    "shortName": "港铁荃湾线",
    "primaryCity": "hk",
    "cities": [
      "hk"
    ],
    "systemType": "metro",
    "color": "#E2231A",
    "speedKmh": 80,
    "summary": "中环、金钟、尖沙咀、佐敦、油麻地、旺角、太子、深水埗、美孚至荃湾全16站。",
    "segments": [
      {
        "id": "hk-twl-main",
        "label": "全线（荃湾 — 美孚 — 旺角 — 尖沙咀 — 中环，16站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "hk-799",
          "hk-800",
          "hk-801",
          "hk-802",
          "hk-803",
          "hk-804",
          "hk-805",
          "hk-806",
          "hk-807",
          "hk-808",
          "hk-809",
          "hk-810",
          "hk-811",
          "hk-812",
          "hk-787",
          "hk-786"
        ]
      }
    ]
  },
  {
    "id": "hk-ktl",
    "code": "观塘",
    "name": "港铁 观塘线（全17站）",
    "shortName": "港铁观塘线",
    "primaryCity": "hk",
    "cities": [
      "hk"
    ],
    "systemType": "metro",
    "color": "#00AB4E",
    "speedKmh": 80,
    "summary": "黄埔、何文田、油麻地、旺角、太子、九龙塘、九龙湾、观塘至调景岭全17站。",
    "segments": [
      {
        "id": "hk-ktl-main",
        "label": "全线（黄埔 — 旺角 — 九龙塘 — 观塘 — 调景岭，17站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "hk-813",
          "hk-814",
          "hk-810",
          "hk-809",
          "hk-808",
          "hk-815",
          "hk-816",
          "hk-817",
          "hk-818",
          "hk-819",
          "hk-820",
          "hk-821",
          "hk-822",
          "hk-823",
          "hk-824",
          "hk-825",
          "hk-826"
        ]
      }
    ]
  },
  {
    "id": "hk-tkl",
    "code": "将军澳",
    "name": "港铁 将军澳线（含康城支线）",
    "shortName": "将军澳线",
    "primaryCity": "hk",
    "cities": [
      "hk"
    ],
    "systemType": "metro",
    "color": "#793E8C",
    "speedKmh": 80,
    "summary": "北角、鲗鱼涌、油塘、调景岭、将军澳、坑口至宝琳及康城全8站。",
    "segments": [
      {
        "id": "hk-tkl-main",
        "label": "主线（北角 — 调景岭 — 将军澳 — 宝琳，7站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "hk-792",
          "hk-793",
          "hk-825",
          "hk-826",
          "hk-827",
          "hk-828",
          "hk-829"
        ]
      },
      {
        "id": "hk-tkl-branch",
        "label": "康城支线（将军澳 — 康城）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "hk-830",
          "hk-827"
        ]
      }
    ]
  },
  {
    "id": "hk-tcl-ael",
    "code": "东涌/机铁",
    "name": "港铁 东涌线 · 机场快线 · 迪士尼线",
    "shortName": "东涌/机铁",
    "primaryCity": "hk",
    "cities": [
      "hk"
    ],
    "systemType": "express",
    "color": "#F7943E",
    "speedKmh": 135,
    "summary": "连接香港机场、博览馆、东涌、迪士尼、欣澳、青衣、九龙与香港站的高速机场及大屿山通道。",
    "segments": [
      {
        "id": "hk-tcl-main",
        "label": "东涌线（东涌 — 欣澳 — 青衣 — 南昌 — 九龙 — 香港，8站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通（延线2029）",
        "stationIds": [
          "hk-831",
          "hk-832",
          "hk-833",
          "hk-803",
          "hk-834",
          "hk-835",
          "hk-836",
          "hk-837"
        ]
      },
      {
        "id": "hk-ael-main",
        "label": "机场快线（香港 — 九龙 — 青衣 — 香港机场 — 博览馆，5站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "hk-837",
          "hk-836",
          "hk-833",
          "hk-838",
          "hk-839"
        ]
      },
      {
        "id": "hk-dis-main",
        "label": "迪士尼线（欣澳 — 迪士尼）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "hk-840",
          "hk-832"
        ]
      }
    ]
  },
  {
    "id": "hk-sil",
    "code": "南港岛",
    "name": "港铁 南港岛线（含西段规划）",
    "shortName": "南港岛线",
    "primaryCity": "hk",
    "cities": [
      "hk"
    ],
    "systemType": "metro",
    "color": "#B5BD00",
    "speedKmh": 80,
    "summary": "金钟—海洋公园—黄竹坑—利东—海怡半岛全5站已运营；2035+规划西段接驳香港大学。",
    "segments": [
      {
        "id": "hk-sil-east",
        "label": "东段现网（金钟 — 海洋公园 — 黄竹坑 — 海怡半岛，5站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "hk-787",
          "hk-841",
          "hk-842",
          "hk-843",
          "hk-844"
        ]
      },
      {
        "id": "hk-sil-west",
        "label": "西段规划（黄竹坑 — 香港大学）",
        "phase": "planned_2035",
        "changeKind": "extension",
        "expectedYear": "2032-2035年",
        "stationIds": [
          "hk-842",
          "hk-783"
        ]
      }
    ]
  },
  {
    "id": "hk-nol",
    "code": "北环线",
    "name": "香港 北环线（主线 + 皇岗口岸跨境支线）",
    "shortName": "香港北环线",
    "primaryCity": "cross",
    "cities": [
      "hk",
      "sz"
    ],
    "systemType": "metro",
    "color": "#9333EA",
    "speedKmh": 120,
    "summary": "★ 2035+香港北部都会区核心新线！主线打通锦上路至古洞，支线经河套直通深圳新皇岗口岸（目标2034年同步通车）！",
    "segments": [
      {
        "id": "hk-nol-main",
        "label": "主线（锦上路 — 落马洲/新田 — 古洞）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2034年",
        "stationIds": [
          "hk-850",
          "hk-878",
          "hk-kwutung"
        ]
      },
      {
        "id": "hk-nol-branch",
        "label": "皇岗口岸支线（落马洲/河套 — 深圳新皇岗口岸）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2034年",
        "stationIds": [
          "hk-878",
          "sz-577"
        ],
        "note": "深港河套合作区与皇岗口岸“一地两检”跨境直达！"
      }
    ]
  },
  {
    "id": "hk-sz-west",
    "code": "港深西部",
    "name": "港深西部铁路（洪水桥 — 深圳湾 — 前海）",
    "shortName": "港深西部铁路",
    "primaryCity": "cross",
    "cities": [
      "hk",
      "sz"
    ],
    "systemType": "express",
    "color": "#D946EF",
    "speedKmh": 140,
    "summary": "★ 2035+国家重点跨境铁路！香港洪水桥跨过深圳湾口岸直抵深圳前海湾，15分钟深港西岸互达！",
    "segments": [
      {
        "id": "hk-sz-west-main",
        "label": "跨境全线（香港洪水桥 — 深圳湾口岸 — 深圳前海湾）",
        "phase": "planned_2035",
        "changeKind": "cross_city_link",
        "expectedYear": "2035年",
        "stationIds": [
          "hk-hungshuikiu",
          "sz-670",
          "sz-402"
        ]
      }
    ]
  },
  {
    "id": "hk-ctrl",
    "code": "中铁线",
    "name": "香港 中铁线（锦上路 — 荃湾 — 九龙塘）",
    "shortName": "香港中铁线",
    "primaryCity": "hk",
    "cities": [
      "hk"
    ],
    "systemType": "metro",
    "color": "#EC4899",
    "speedKmh": 100,
    "summary": "2035+香港策略性南北铁路走廊，连接锦上路、葵涌/荃湾与九龙塘，分流屯马线与东铁线。",
    "segments": [
      {
        "id": "hk-ctrl-main",
        "label": "远期规划（锦上路 — 荃湾 — 九龙塘）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2035年+",
        "stationIds": [
          "hk-850",
          "hk-799",
          "hk-816"
        ]
      }
    ]
  },
  {
    "id": "mo-taipa",
    "code": "氹仔/横琴",
    "name": "澳门轻轨（氹仔线 · 横琴线 · 石排湾线）",
    "shortName": "澳门轻轨现网",
    "primaryCity": "cross",
    "cities": [
      "mo",
      "zh"
    ],
    "systemType": "lightrail",
    "color": "#008187",
    "speedKmh": 60,
    "summary": "澳门现网轻轨完整16站：妈阁—海洋—马会—排角—路氹西—莲花—机场—氹仔码头，并分叉通往横琴口岸与石排湾。",
    "segments": [
      {
        "id": "mo-taipa-main",
        "label": "氹仔线（氹仔码头 — 机场 — 莲花 — 排角 — 妈阁，13站）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "mo-879",
          "mo-880",
          "mo-881",
          "mo-882",
          "mo-883",
          "mo-884",
          "mo-885",
          "mo-886",
          "mo-887",
          "mo-888",
          "mo-889",
          "mo-890",
          "mo-891"
        ]
      },
      {
        "id": "mo-hengqin",
        "label": "横琴线（莲花 — 横琴）",
        "phase": "gba_2026",
        "changeKind": "cross_city_link",
        "expectedYear": "已开通",
        "stationIds": [
          "mo-885",
          "mo-892"
        ]
      },
      {
        "id": "mo-spv",
        "label": "石排湾线（协和医院 — 石排湾）",
        "phase": "gba_2026",
        "changeKind": "existing",
        "expectedYear": "已开通",
        "stationIds": [
          "mo-884",
          "mo-893"
        ]
      }
    ]
  },
  {
    "id": "mo-east",
    "code": "澳门东线",
    "name": "澳门轻轨 东线（关闸 — 新城A区 — 氹仔码头）",
    "shortName": "澳门轻轨东线",
    "primaryCity": "mo",
    "cities": [
      "mo"
    ],
    "systemType": "lightrail",
    "color": "#F97316",
    "speedKmh": 70,
    "summary": "★ 2035+澳门核心在建海底隧道轻轨！由关闸经新城A区跨海直达氹仔码头，目标2029年通车！",
    "segments": [
      {
        "id": "mo-east-main",
        "label": "在建东线（关闸 — 新城A区 — 氹仔码头）",
        "phase": "planned_2035",
        "changeKind": "new_line",
        "expectedYear": "2029年",
        "stationIds": [
          "mo-guanzha",
          "mo-zona",
          "mo-879"
        ]
      }
    ]
  }
];
