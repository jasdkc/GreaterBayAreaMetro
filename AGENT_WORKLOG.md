# Agent 工作日志（接手记录）

> 本文件是项目区的「接力棒」：记录每位接手 Agent 做过什么、为什么、验证情况、还留下什么坑。
> 新接手请先读最新一条；结束时请追加。建议格式：`## YYYY-MM-DD · <Agent 名称> · <一句话主题>`。
> 更早的提交历史用 `git log` 查看（例如 `f036abe`）。

---

## 2026-12-17 · DeepSeek Harness（lead） · 完成 Google 地图「免 API Key」改造 + 建立交接日志

### 用户要求

1. 先熟悉 Antigravity 留下的「轨道上的大湾区 · 轨交演进地图」项目。
2. Antigravity 额度用完、停了下来；Google Maps API Key 获取不到 → **改用 Google 公开服务，不再用 API Key**。
3. 所有操作必须在项目区留痕，供后续 Antigravity 接手继续。

### 接手时的状态（2026-12-17 约 15:58）

- HEAD：`f036abe` `feat: embed Google Maps into unified map basemap switcher & inline commute tool`（`main`，与 `origin/main` 同步）。
- 工作区有 Antigravity 未提交的半成品（15:56）：
  - `src/App.tsx`、`src/components/DetailDrawer.tsx` 已移除 Google 全屏引擎 / Key 弹窗 / Places 面板，改成站点抽屉里内嵌 `GoogleStationEmbed`；
  - `src/components/GoogleStationEmbed.tsx` 是新增的未跟踪文件；
  - 但 `VectorMapCanvas` 还要求必填 prop `onSwitchToGoogle`、旧 Google 引擎组件也都还在 → 当时 `npm run build` 报 `TS2741` 挂掉；
  - `dist/` 是 15:38 的旧产物；一个 Vite dev server 还跑在 `http://localhost:5173`。
- 更早提交里的 Google 能力全靠 API Key：GoogleMapsCanvas（Maps JS API + AdvancedMarker + Polyline）、GoogleStationPlaces（Places API New）、GoogleCommuteComparator（Routes API）、GoogleKeyModal（localStorage / `VITE_GOOGLE_MAPS_API_KEY`）。

### 本轮由 DeepSeek Harness 实际完成的操作

**新增**

- `src/utils/googleMapsPublic.ts`：免 Key URL 的统一构造出口。
  - `getGoogleStationEmbedUrl`：站点嵌入（标准 `t=m` / 卫星 `t=k`）。
  - `getGoogleStationOpenUrl`：在 Google 地图打开该站。
  - `getGoogleNearbySearchUrl`：周边关键词搜索（「城市 + 站名 + 地铁站 + 关键词」避免同名站点串台）。
  - `getGoogleDirectionsUrls`：返回路线嵌入 `embedUrl` 与官方外链 `openUrl`（驾车 / 公交）。
  - 统一 `wgs84ToGcj02` 后再拼 URL（原因见下）。
- `src/components/GoogleStationEmbed.tsx`（在 Antigravity 新文件基础上补全 / 整理）：免 Key 站点地图嵌入、标准/卫星切换、周边搜索外链、打开 Google 地图、加载失败兜底提示。
- `AGENTS.md`、`AGENT_WORKLOG.md`（本文件）：交接约定与日志。
- `README.md`：从 Vite 模板重写为项目真实文档（功能 / 启动 / 免 Key Google 说明 / 数据 / 部署）。

**修改**

- `src/components/GoogleCommuteComparator.tsx`：重写。去掉 `@vis.gl/react-google-maps` 的 `useMap`/`useMapsLibrary`、`GoogleRoutesFetcher`、`hasGoogleKey`、`onOpenKeyModal`、`googleActionLabel`、`onEndpointsChange` 等 API Key 时代逻辑；改成：
  - Google 公开路线 iframe（驾车 / 公交切换，`dirflg=r` 表示公交）；
  - 「在 Google 地图打开实时路线」官方 Maps URLs 外链；
  - 保留本地 949 站 Dijkstra 的 2026 / 2035+ 轨交耗时条与换乘序列；不再伪造 Google 实时数字。
- `src/components/VectorMapCanvas.tsx`：移除 `onSwitchToGoogle` prop、移动端和桌面端底图菜单里的「Google 地图」入口（免 Key 后不再有整屏 Google 底图引擎）、未用的 `Globe` 图标 import；更新 `GoogleCommuteComparator` 调用参数；更新「跨城耗时」按钮的过时 title 文案。
- `src/components/DetailDrawer.tsx`：保留 Antigravity 的 `GoogleStationEmbed` 接入；站点头部原有 Google 链接改走 `getGoogleStationOpenUrl`（统一 GCJ-02）；更新注释。
- `src/App.tsx`：**本轮未再改**，保留 Antigravity 半成品的改动（已移除 API Key / mapEngine / KeyModal / GoogleMapsCanvas 分支）。
- `package.json` / `package-lock.json`：`npm uninstall @vis.gl/react-google-maps @types/google.maps`（少了 4 个包）。
- `tsconfig.app.json`：`types` 从 `["vite/client", "google.maps"]` 改为 `["vite/client"]`。
- `.env.example`：改为「无需任何环境变量或 API Key」的说明。
- `.github/workflows/deploy-pages.yml`：删掉 Build 步骤的 `VITE_GOOGLE_MAPS_API_KEY: ${{ secrets… }}` env。
- `AGENTS.md`：新增；`README.md`：重写。

**删除（均已无引用，且全是依赖 API Key 的实现）**

- `src/components/GoogleMapsCanvas.tsx`
- `src/components/GoogleKeyModal.tsx`
- `src/components/GoogleStationPlaces.tsx`

### Google 公开服务用法（现状）

| 场景 | 实现 | URL 形态 |
| --- | --- | --- |
| 站点详情嵌图 | Google Maps 公开 iframe | `https://maps.google.com/maps?q=<GCJ-02 lat,lng>&hl=zh-CN&z=16&t=m|k&output=embed` |
| 站点「在 Google 地图打开」 | Maps URLs 搜索 | `https://www.google.com/maps/search/?api=1&query=<GCJ-02 lat,lng>` |
| 站点周边（餐厅/咖啡/商场/公园/酒店/景点） | Maps URLs 搜索 | `https://www.google.com/maps/search/<encoded 城市+站名+地铁站+关键词>/@<GCJ-02>,16z` |
| 跨城驾车 / 公交路线预览 | Google Maps 公开路线 iframe | `https://maps.google.com/maps?saddr=<o>&daddr=<d>&hl=zh-CN&output=embed[&dirflg=r]` |
| 跨城实时路线（新标签页） | Maps URLs 路线 | `https://www.google.com/maps/dir/?api=1&origin=<o>&destination=<d>&travelmode=driving|transit` |

### 关键技术结论（之后改这里务必注意）

- **GCJ-02**：Google 地图在本机 headless 环境里加载到的是中国大陆底图，直接喂 WGS-84 会偏。实测「市民中心」站（WGS-84 `22.544555, 114.055858`）：
  - 直接 WGS-84 → 图钉落在福中路 / 鹏程一路（荣超中心一带），偏约 500 m；
  - 转 GCJ-02（`22.541834, 114.060970`）→ 图钉落在市民广场，与站体吻合。
  - 所以 `googleMapsPublic.ts` 统一 `wgs84ToGcj02` 后再拼 URL；`DetailDrawer` 头部 Google 链接也走同一 helper。别直接拿 `station.lat/lng` 拼 Google URL。
- **免 Key 路线嵌入**：`maps.google.com/maps?saddr=..&daddr=..&output=embed` 会 302 到 `www.google.com/maps/embed?...`，可以在 iframe 渲染并显示路线 / 耗时（实测驾车显示「1 小时 21 分 · 94.8 km」）。`travelmode=transit` 不会被输出；改用旧版 `dirflg=r`（重定向后的 pb 带 `!3e3`）。Google 嵌入页面内部用的是 Google 自己的公开嵌入 key，不是我们的，控制台 / 代码里都没有任何 API Key。
- 路线嵌入显示的是 **Google 地图实时路线**，前端不读取数字；2026 / 2035+ 的轨交耗时仍是本地 Dijkstra 估算，两者不要混为一谈。
- 不抓瓦片、不把 Google 数据叠加到 Leaflet 画布上（合规）。
- 中国大陆访问 Google 需要相应网络条件；加载慢 / 失败时页面有外链兜底。
- Google 嵌入 iframe 在 headless 里首次加载可能要 15–20 s 才出图；测试时别太早截图。

### 验证（本机，2026-12-17 约 16:05–16:10）

- `npm run build` ✅（`tsc -b && vite build`；`dist/assets/index-lXb3WYo5.js` 646.08 kB gzip 179.79 kB，CSS hash 未变）。
- `npm run lint` ✅ 0 errors / 9 warnings（与接手前相同，都是旧 hooks 依赖类警告）。
- 构建产物里检查不到 `AIza` / `VITE_GOOGLE_MAPS_API_KEY` / `vis.gl` / `google.maps.routes` 等字符串。
- Chrome headless + CDP 对 `http://localhost:5173` 实测：
  - 首页正常加载 81 条线路；控制台仅有 1 个既有 `favicon.ico` 404。
  - 搜索「市民中心」→ 命中「市民中心 深圳 / 东莞」→ 点深圳 → 抽屉打开 → iframe src 为 `…q=22.541834,114.060970…` → 地图加载、图钉在市民广场；标准 / 卫星切换按钮存在。
  - 点「跨城耗时」→ 驾车嵌入地图显示路线与耗时；切到「公交」→ iframe src 带 `&dirflg=r`、外链变为 `travelmode=transit`。
  - Mobile 390×844：点「跨城耗时」→ 面板 362×625、iframe 330×198，正常可滚动。
  - 测试截图在 `%TEMP%\gba-test-out\`（临时文件，未入库）；测试脚本 `%TEMP%\cdp_*.mjs`（未入库）。
- 观察（不是报错）：公交嵌入在 headless 里 20 s 后只画出起终点和地图，没画出路线（Google 对中国大陆跨城公交的覆盖 / 计算可能有限）；外链仍可打开完整 Google 地图。

### 遗留 / 后续可做（未做，别误以为已完成）

- `src/styles/theme.css` 仍残留未使用的 `.gmp-*` 样式（约 12 处，行号约 1582–1673 及 2227 的移动端 `.gmp-empty-card`），可择机清理；本轮没动 CSS。
- 没有改 `src/data/*`，没有动 Leaflet / SVG 原生渲染逻辑。
- 本轮改动已 **本地 commit**（见 `git log` 最新一条 `feat: switch Google Maps integration to keyless public embeds`）。**没有 push 到 GitHub**（push main 会触发 Pages 部署，留给用户决定）。
- dev server 是接手前启动的 `vite --port 5173 --strictPort`（没重启）；`dist/` 已重新构建（gitignored）。
- `src/App.tsx`、部分 `DetailDrawer.tsx` / `GoogleStationEmbed.tsx` 的改动来自 Antigravity 半成品，已包含在本轮提交中。

---

## 2026-12-17 · DeepSeek Harness（lead） · 按用户要求 push 到 GitHub

- 用户要求：「直接帮我push上去」。
- 操作：把 `main` 推送到 `origin`（`https://github.com/jasdkc/GreaterBayAreaMetro.git`）。推送内容包含 `e768232`（免 Key Google 改造）以及本条留痕提交。
- 预期副作用：push 到 `main` 会触发 GitHub Actions `Deploy GBA Transit Map to GitHub Pages`（`.github/workflows/deploy-pages.yml`）构建并发布 `dist/`。
- 之后接手的 Agent：可先 `git fetch origin && git status -sb` 确认本地与 `origin/main` 是否同步；需要的话到 GitHub Actions / Pages 查看部署结果。本轮没有改任何代码 / 依赖，只追加本记录。

---

## 2026-12-17 · DeepSeek Harness（lead） · push 遇远端新提交：合并游戏项目改动并统一两份日志

- 首次 `git push origin main` 被 GitHub 拒绝（non-fast-forward：remote contains work that you do not have）。
- `git fetch origin` 后发现 `origin/main` 新进了 3 个 commit（来自同时进行的「曜环铁骑」游戏项目）：
  - `1da659b` `feat: add Yaohuan Iron Cavalry endless horde game page under /game/` → 新增 `public/game/index.html`；
  - `df50b9d` `docs: add agent handoff worklog` → 新增 `WORKLOG.md` + `AGENTS.md`（游戏项目的留痕）；
  - `50fb990` `docs: record worklog sync result`。
- 远端新增的 `AGENTS.md` 与本轮新增的 `AGENTS.md` 发生 add/add 冲突。处理方式（**没有 force push**）：
  - `git merge origin/main --no-edit`；
  - 解决 `AGENTS.md` 冲突：重写为「同仓库两个项目」的总说明 —— 轨交地图日志 = `AGENT_WORKLOG.md`，游戏日志 = `WORKLOG.md`；合并原游戏 AGENTS 的项目状态 / 发布流程 / 注意事项 与 轨交地图的免 Key 规则；
  - 远端新增的 `WORKLOG.md`、`public/game/index.html` 原样保留，未修改；
  - 本条目所在的 merge commit 一并包含以上内容。
- 合并后本地 `main` 的历史：`e768232`（免 Key Google 改造）→ `17810c8`（push 留痕）→ merge commit（合并 `origin/main` 的 `50fb990`）→ 后续补记 commit。
- 未改任何轨交地图源码 / 依赖；`public/game/index.html` 会被 Vite 原样复制到 `dist/game/index.html`（构建时验证）。

---

## 2026-12-17 · DeepSeek Harness（lead） · push 成功 + GitHub Pages 部署验证

- `git push origin main` 成功：`50fb990..7bbdb38`；远端 `refs/heads/main` = `7bbdb3851b11cb1dee2781b7094b2a3df0e1944e`，与本地 HEAD 一致；`git status -sb` 显示 `## main...origin/main`（已同步）。
- 触发 GitHub Actions run `50008005330`（head_sha `7bbdb38`，https://github.com/jasdkc/GreaterBayAreaMetro/actions/runs/50008005330 ）：build ✅ / deploy ✅（completed success，约 16:14 +08）。
- 线上验证（带 cache-buster）：
  - https://jasdkc.github.io/GreaterBayAreaMetro/ → HTTP 200，HTML 引用新 bundle `assets/index-BIEKl-UY.js`（与本地 build 一致）；
  - bundle HTTP 200，646,077 bytes；包含 `output=embed`、`maps.google.com`；**不包含** `VITE_GOOGLE_MAPS_API_KEY` / `vis.gl` / `google.maps.routes`；
  - https://jasdkc.github.io/GreaterBayAreaMetro/game/ → HTTP 200，384,179 bytes，标题仍为「曜环铁骑」（游戏子页面未被破坏）。
- 说明：本条为 push 成功后的留痕补记；提交后会再 push 一次（仅文档变化，会再触发一次 Pages 构建）。

---

## 2026-12-17 · DeepSeek Harness（lead） · 「广州现状」升级为「整个大湾区现状」（截至 2026-12-17 核实）

### 用户要求

- 目前地铁资料有「广州现状」「2026 年底规划」「2035+ 规划」三张图；要把「广州现状」升级成「整个大湾区的现状」。
- 思路：结合 2026 年底规划图，甄别哪些区段是「计划 2026 年底开通但现在还没开通」，做倒推；可借助搜索工具甄别。

### 调研：原 `new_2026` 的 7 个区段逐条核实（DataPro 搜索，日期 Asia/Shanghai）

| 区段 id | 线路 / 区段 | 原 expectedYear | 核实结论（截至 2026-12-17） |
| --- | --- | --- | --- |
| `gz-12-mid` | 广州地铁 12 号线中段 | 2026年底 | **未开通**；计划 **2026-12-30 12:00** 开通（每天 9 站，含柯子岭） |
| `gz-13-west` | 广州地铁 13 号线二期西段 | 2026年底 | **未开通**；计划 **2026-12-30 12:00** 开通（与 12 号线中段同日） |
| `fs-3-mid` | 佛山地铁 3 号线中段 | 2026年底 | **已开通**：2026-06-18 贯通运营 |
| `ic-gz-qy-south` | 广清城际南延段 | 2026年底 | **已开通**：2026-01-28 |
| `ic-ss-xbg` | 穗深城际新白广段（竹料至新塘南） | 2026年 | **已开通**：2026-07-31，穗深城际全线贯通 |
| `sz-13-north` | 深圳地铁 13 号线二期北延段 | 2026年6月 | **已开通**：2026-06-28 |
| `dg-1-p1` | 东莞地铁 1 号线一期 | 2025年底/2026运营 | **已开通**：2025-11-28 开通试运营 |

- 结论：**只有 `gz-12-mid`、`gz-13-west` 两段是「2026 年底计划开通、截至 2026-12-17 尚未开通」**；其余 5 段已开通 → 属于「大湾区现状」。
- DataPro 查询 trace_id（可复查）：广州两段 `fd8ae59a7ef44afeb7686947986edd13`；佛山 `8c4dc64995c847c9a14554b29c822ee6`；广清 `eec2f2cb64814691afa51095d73609af`；穗深 `5f16381404394a8b8e1dfc79b3c60efa`；深13 `69d9c750d7c34783b867e96ea4b85ca3`；东莞 `190cb63ff48c40eebc36835ccac97850`；12 号线 9 站名单 `3eaf25abd4e04460a0d25ece7b9f560a`；13 号线西段站名单 `146857a49a9948e8bccb2a145b444a12`；广清南延站名单 `3abdb3cbc49f44ef8c7a90af3e5d9dc2`；花城街站 `47332f6b46eb495c9fe6adab1bd8ff98`。
- ⚠ 一个宽泛汇总查询「2026年大湾区新开通线路」只返回 2 条（深13北延、穗深城际），明显不全；**以逐条核实结果为准**。
- 另查出与本库旧数据的差异（本轮**不改**站名 / 坐标 / 线路几何，只改状态）：
  - 13 号线二期西段官方站名清单为：鸦岗、庆丰、凰岗、槎龙、松洲、罗冲围、西洲、西场、彩虹桥、仓边路、竹丝岗、梅东路、花城广场北、石牌南、暨大、员村山顶、纪念堂、执信、天河公园（本库仍是旧规划站名：朝阳/槎头/松溪/建设六马路/农林下路/冼村/马场…，共 19 站；`朝阳` 的 aliases 已含「鸦岗」）。
  - 广清南延官方 4 站：广州白云站、白云湖站、江高站、神山站；本库为简化的「广州北站 — 江府 — 广州白云站」，其中 `江府` 站仍为 `planned_2035`。
  - `花城街` 站经核实是既有广州东环城际站（2020-11-30 起运营），不是新站；本轮保持 `current`。

### 数据模型与数据改动

- **Phase 从 4 类合并为 3 类**：`current`（① 大湾区现状：全部 12 城已开通）/ `new_2026`（② 截至 2026-12-17 仍待开通，仅 2 段）/ `planned_2035`（③ 2035+ 规划）。
  - `current_gz`、`gba_existing_2026` → `current`；
  - 原 `new_2026` 中 5 个已开通区段 → `current`；`gz-12-mid`、`gz-13-west` 保留 `new_2026`；
  - `planned_2035` 不动。
- **数量（改造后）**：区段 122 = `current` 74 + `new_2026` 2 + `planned_2035` 46（改造前为 current_gz 29 / gba_existing 40 / new_2026 7 / planned 46）。
- **站点（改造后）**：949 = `current` 915 + `new_2026` 16 + `planned_2035` 18（改造前 377 / 504 / 50 / 18）。`new_2026` 16 站：景泰、柯子岭、麓湖、建设六马路、朝阳、庆丰、凰岗、槎头、松溪、罗冲围、仓边路、农林下路、梅东路、花城广场北、石牌南、马场。
  - 旧 `current_gz` / `gba_existing_2026` 站 → `current`；旧 `new_2026` 站中，仍挂在待开通区段上的 16 站保留 `new_2026`，其余 34 站随已开通区段 → `current`；旧 `planned_2035` 站保持。
  - 注意：`江府`、`古洞` 的 `station.phase` 仍是 `planned_2035`（因为旧数据如此），但 `江府` 所在 `ic-gz-qy-south`、`古洞` 所在 `hk-ear-lmc` 的 segment 已为 `current`（后者原 `expectedYear` 就写着「已开通（古洞2027）」）。这是接手前就存在的数据不一致，本轮未动。
- **线路数**：有 `current` 的线路 **58 条**；`new_2026` 只出现在 `gz-12`、`gz-13` 两条线；纯 `planned_2035` 的 23 条。
- **文字改动**（`src/data/lines.ts`）：
  - 已开通 5 段 `expectedYear`：`fs-3-mid` → 已开通（2026.06.18）；`ic-gz-qy-south` → 已开通（2026.01.28）；`ic-ss-xbg` → 已开通（2026.07.31）；`sz-13-north` → 已开通（2026.06.28）；`dg-1-p1` → 已开通（2025.11.28）；并更新对应 note。
  - 已变更线路名 / 简介的 line：`fs-3`、`sz-13`、`dg-1`（去掉「2026 年底中段贯通！」等计划语气）；`ic-gz-qy`、`ic-ss` 的 summary 更新为已开通表述。
  - 待开通 2 段：`gz-12-mid`、`gz-13-west` 的 expectedYear → `2026.12.30`；note 写明「计划 2026-12-30 12:00 开通（截至 2026-12-17 尚未开通）」；名称/简介改精确日期。
  - `gz-12-mid` 的 label 补上漏掉的 `柯子岭`（其 stationId 一直在序列里）；呼应 DataPro 的 9 站名单。
  - 文件顶部注释更新为 3 阶段说明。

### 代码改动

- `src/types/transit.ts`：`Phase` → `current | new_2026 | planned_2035`；`MapMode` 的 `timeline_gz_now` → **`timeline_gba_now`**；`FilterState`：`showGzCurrentLayer` + `showGbaExistingLayer` → `showCurrentLayer`；`onlyNewOpenedIn2026Diff` → `onlyNew2026Diff`。
- `src/utils/transitHelpers.ts`：
  - `isPhaseVisibleInMode`：now=仅 `current`；2026= `current + new_2026`；diff_now_to_2026=两者（勾选 onlyNew2026Diff 则只留 `new_2026`，`planned_2035` 始终隐藏）；分层模式按 `showCurrentLayer / showNew2026Layer / showPlanned2035Layer`。
  - `getSegmentEmphasis`：`diff_now_to_2026` 下 `new_2026` spotlight、其余 muted（不再有「湾区他城 secondary」）；其余时间线逻辑按新阶段调整。
  - `getLineStatusSummary` 标签改：`已开通运营` / `已开通 → 2035延伸` / `2026年底贯通` / `2026年底新开` / `2035+规划新线`；`getStationConnections` 的 phaseOrder 改成 0/1/2。
  - `computeNetworkStats`：`gzCurrentLines` → `currentLines`，新增 `currentSegments`，移除 `gba2026Lines`。
- `src/utils/railRouter.ts`：`era === 'now'` 用 `phase === 'current'`；2026 仍为 `phase !== 'planned_2035'`。
- `src/data/geography.ts`：`PHASE_META` 改为 3 项（`已开通` / `年底待开` / `2035规划`），描述更新为 2026-12-17 快照。
- `src/App.tsx`：
  - INITIAL_FILTERS / handleResetFilters 用新字段；
  - `timeline_gba_now` 切换时镜头回到大湾区全景；
  - 新增 `pending2026Bounds`（由 `new_2026` 区段站点自动求 bbox，pad 0.022°/0.028°）；进入 `diff_now_to_2026` 时镜头聚焦该范围（2026-12-30 待开通的 2 段都在广州市区，Z 约 12，可看清琥珀虚线）；
  - `ensureLineVisibleInMode` / `handleSelectStation` 用 `current`、`new_2026` 判断；
  - 其余旧字段名同步。
- `src/components/VectorMapCanvas.tsx`：
  - `MODE_DESCRIPTIONS` 全部改写（大湾区现状 / 仅剩 2 段待开通 / 聚焦范围说明等）；
  - 桌面 + 移动端模式按钮文案：`① 大湾区现状`、`现状 → 2026年底`、`✨ →2026年底` 等；
  - 分层开关从 4 个合并为 3 个：`① 大湾区现状` / `② 2026年底待开通` / `③ 2035年+规划`（移动 popover 与桌面 layer-bar 同步）；
  - 差异过滤勾选文案：`仅看 2026 年底待开通区段`；图例改 `已开通运营（大湾区现状）` / `2026年底待开通` / `2035年+规划`；
  - 其余 phase 判断沿用新值。
- `src/components/DetailDrawer.tsx`：站点接入统计/分组与线路三图步骤改用 `current`：`① 大湾区现状`、`已开通接入线路`、`2026年底待开通接入` 等；站 / 线状态显示按新阶段。
- `src/components/DiffMatrixView.tsx`：KPI 与文案改为「大湾区现状 58 条 / 74 段」「①→② 仅剩 +2 段，均 2026-12-30 开通」，列表 tab 改「大湾区现状 → 2026年底 待开通清单」；描述说明 5 段已开通计入现状。
- `src/components/TopBar.tsx`：品牌副标题 `大湾区现状 ↔ 2026年底 ↔ 2035+规划`；KPI 文案 `2026年底待开 2 段`；kpi title 加「现状核实截至 2026-12-17」。
- `src/components/FilterSidebar.tsx`：阶段筛选芯片文案 `已开通` / `2026年底待开`。
- `src/components/OriginalMapsCompare.tsx`：原图①仍是广州旧图（不改其原图标题/组合），但提示框加了一行说明「原图①沿用广州地铁现网示意图；交互矢量图①已按 2026-12-17 升级为 12 城线网」。
- `README.md`：更新三期快照表格、2026 年 7 段核实结果表、阶段合并说明；`AGENTS.md` 项目速览加入新快照数据。
- **未改**：`src/styles/theme.css`（`.gmp-*` 旧样式仍在）；Google 地图嵌入与通勤工具逻辑；其他视图的 Leaflet / SVG 渲染算法。

### 验证（2026-12-17 约 17:00 前）

- `npm run build` ✅（`tsc -b && vite build`；`dist/assets/index-D4O2gSuO.js` 639.68 kB gzip 179.78 kB）。
- `npm run lint` ✅ 0 errors / 9 warnings（与之前相同的旧 hooks warnings）。
- 数据完整性脚本 ✅：81 lines / 949 stations / 122 segments；所有 segment.stationId 都有对应 station；phase 值均合法；计数如上；结构未变（除 phase 与白名单文字）。
- Chrome headless + CDP 对 `http://localhost:5173` 实测（1440×900）：
  - 顶栏显示 `大湾区现状 ↔ 2026年底 ↔ 2035+规划`，KPI `81 条线 · 949 站 | 2026年底待开 2 段 | 2035规划 46 段`；阶段芯片 `已开通 / 2026年底待开 / 2035规划`。
  - 点 `① 大湾区现状`：显示 12 城全量已开通线网（截图可见深圳/东莞/佛山/中山/珠海/香港/澳门等，不再只广州）；横幅说明含 2026 年内已开通的 5 段。
  - 点 `② 2026年底`：现状 + 2 段待开通可见；横幅说明剩下 2 段与 12-30 12:00。
  - 点 `现状 → 2026年底`：自动聚焦到广州待开通范围（Z 约 12），12 号线中段、13 号线二期西段呈琥珀流光虚线；勾选 `仅看 2026 年底待开通区段` 后仅显示该 2 段。
  - 差异演进清单：KPI 卡 `① 大湾区现状线网 58 条` / `①→② +2 段` / `②→③ +46 段`；to2026 tab 文案「大湾区现状 → 2026年底 待开通清单 (2)」，卡片仅 2 张（12 号线中段、13 号线二期西段，2026.12.30）；to2035 仍 46 张。
  - 搜索「敦厚」→ 站点抽屉：① 大湾区现状 1 条线、已开通接入线路 (1) 佛3 中段（已开通（2026.06.18））；搜索「景泰」→ ① 大湾区现状 0 条线、2026年底待开通接入 (1) 广12 中段（2026.12.30）。
  - 移动端 390×844：m-pill 含 `① 大湾区现状 / ✨ →2026年底 / ② 2026年底`；图层面板 3 项正确；点差异透视后聚焦广州待开通范围（截图可见 12 / 13 琥珀线）。
  - 控制台仅 1 个既有 favicon.ico 404，无 JS 异常。
  - 测试截图在 `%TEMP%\gba-test-round2\`（临时，未入库）；脚本 `%TEMP%\cdp_app_test_round2.mjs`、`%TEMP%\cdp_mobile_test2.mjs`。

### 遗留 / 注意

- `江府`、`古洞` 的 station.phase 与所在 segment 的新阶段不一致（见上）；13 号线西段 / 广清南延站名仍是旧库版本；本轮只做状态倒推，未对站名、坐标做数据治理。
- 若之后日期跨过 2026-12-30（两条线开通），需再次把 `gz-12-mid`、`gz-13-west` 归入 `current`，更新 expectedYear / note / 界面硬编码的「2 段」「12-30」数字、`pending2026Bounds` 相关文案，以及 `PHASE_META` 描述。
- 未 push（本轮用户未要求）；本地 commit 见 `git log` 最新一条（`feat: upgrade current snapshot to whole GBA with 2026-12 verification`）。若要上线需用户明确指示，push 后 GitHub Actions 会自动构建部署。

## 2026-12-17 · DeepSeek Harness（lead）· 更正：游戏迁出本仓库，恢复为单项目仓库

- 背景：同日早些时候，另一个并行会话误将《曜环铁骑：无尽万人无双 3D》作为子项目发布到本仓库 `public/game/index.html`（`1da659b`、`df50b9d`、`50fb990`），并在本仓库新增了 `WORKLOG.md` 和游戏版 `AGENTS.md`；轨交地图会话在合并时把两份日志整合进了 `AGENTS.md`。
- 用户更正：「不是在项目下面搞子项目，而是开一个全新的项目」——游戏应当是独立 GitHub 仓库，不应占用本仓库。
- 本轮清理（本条所在 commit，提交信息 `docs: remove game subproject from metro repo (moved to standalone repo)`）：
  - 删除 `public/game/index.html` 与 `WORKLOG.md`（游戏源码 / 日志已迁到独立仓库）；
  - `AGENTS.md` 收敛为只描述本仓库（轨交地图）：移除「两个项目」的表格行与游戏章节，顶部留一条更正说明指向新仓库；
  - **未改**任何轨交地图源码、依赖、`package.json`、workflow、README，也未改写本日志已有的历史条目；`e768232` 等轨交地图工作原样保留。
- 游戏新仓库：https://github.com/jasdkc/yaohuan-tieqi （公开，main；根目录即游戏页面）；在线 https://jasdkc.github.io/yaohuan-tieqi/ 。游戏的操作日志今后只写新仓库的 `WORKLOG.md`，不再写本仓库。
- 验证：本清理提交触发 GitHub Actions Pages 部署成功（run 见 GitHub Actions 该提交记录）；`https://jasdkc.github.io/GreaterBayAreaMetro/game/` → 404 已下线；`https://jasdkc.github.io/GreaterBayAreaMetro/` → 200，轨交地图页面与 `index-BIEKl-UY.js` 等资源正常。

---

## 2026-12-17 19:45 · Antigravity（接手 DSH 未提交改动） · 收敛为两期（2026 年底 / 2035+）+ 原图高清化 + 开通提示 + 直接 push

### 用户要求

1. **内容调整**：
   - (a) 整体移除「广州现状 / 现状」维度，只保留「2026 年底」与「2035 年规划」两个维度；
   - (b) 相关对比只对比「35 年新增」；
   - (c) 「原图对比」去掉「广州」原图；
   - (d) 「差异清单」只保留这两个维度的对比。
2. **问题排查**：「原图对比」图片模糊未加载高清图，排查原因并解决。
3. **补充说明**：在线路详情页与「差异清单」补充说明广州 12 号线中段、13 号线二期西段的计划开通时间。
4. **提交要求**：完成后直接 `git push origin main`。

### 做了什么 / 改动范围（含 DSH 已落盘的未提交改动）

- **移除现状维度，收敛为两期**（`Phase = 'gba_2026' | 'planned_2035'`）：
  - `src/types/transit.ts`：`Phase`、`MapMode`（`timeline_gba_2026 | timeline_gba_2035 | diff_2026_to_2035`）、`FilterState`、`TransitLine.openingNotice`。
  - `src/data/stations.ts`（949 站：`gba_2026` 931 + `planned_2035` 18）、`src/data/lines.ts`（81 线 / 122 段：`gba_2026` 76 + `planned_2035` 46）、`src/data/geography.ts`。
  - `src/utils/transitHelpers.ts`、`src/utils/railRouter.ts`、`src/App.tsx`：移除 `timeline_gba_now` / `diff_now_to_2026` / `diff_all_layered` / `pending2026Bounds` 及多余图层开关，默认进入 `timeline_gba_2026`。
  - `src/components/VectorMapCanvas.tsx`、`src/components/TopBar.tsx`、`src/components/FilterSidebar.tsx`、`src/styles/theme.css`（`.evolution-strip` 改为 `repeat(2, 1fr)`）。
  - **本轮接手补齐**：`index.html` 第 6 行 `<title>` 残留的 `(现状 / 2026 / 2035+)` 改为 `轨道上的大湾区 · 粤港澳大湾区轨交演进交互地图 (2026年底 / 2035+)`。
- **差异清单 & 开通提示**：
  - `src/components/DiffMatrixView.tsx`：仅保留「2035 年+规划新增清单（对比 2026 年底）· 46 项」，顶部展示来自 `line.openingNotice` 的 `📅 开通提示`。
  - `src/components/DetailDrawer.tsx`：改为「两期对比（① 2026 年底 / ② 2035 年+）」，当线路存在 `openingNotice` 时展示琥珀色 `开通提示` 卡片。
  - `src/data/lines.ts`（第 674、744 行）：为广州 12 号线、13 号线写入 `openingNotice`（计划于 **2026-12-30 12:00** 开通，截至 2026-12-17 尚未开通）。
- **原图对比高清化**：
  - **根因**：原 `public/maps/` 内图片仅 1024px 宽压缩缩略图，在 92% 视口 + 1.15× 缩放及高分屏下被拉伸发糊（非懒加载或路径错误）。
  - **解决**：删除 `public/maps/map-gz-current.jpg`；保留/生成 3 档响应式 JPEG：`map-gba-2026.jpg`（8192×8054, 6.88 MB）、`-4096.jpg`（4096×4027, 2.30 MB）、`-2048.jpg`（2048×2013, 0.75 MB）；`map-gba-2035.jpg`（8192×8182, 7.79 MB）、`-4096.jpg`（4096×4091, 2.59 MB）、`-2048.jpg`（2048×2045, 0.83 MB）。
  - `src/components/OriginalMapsCompare.tsx`：仅保留 `gba_2026` / `gba_2035`，使用 `<img srcSet sizes>`（桌面端 `(min-width: 769px) 6000px` 优先选 8192w，小屏按 `92vw` 选 2048/4096w）。
- **文档**：`AGENTS.md`（同步两期快照与「以后都直接 push」授权）、`README.md`（更新两期说明与「原图对比高清化」章节）。

### 验证方法与结果

- `npm run build`（`tsc -b && vite build`）✅ 0 errors（`dist/assets/index-BgMaMEhQ.js` 631.99 kB, gzip 177.87 kB）。
- `npm run lint`（`oxlint`）✅ 0 errors / 9 pre-existing warnings。
- 数据相位计数核验 ✅：站点 `gba_2026` 931 / `planned_2035` 18（共 949）；区段 `gba_2026` 76 / `planned_2035` 46（共 122）。
- `public/maps/*.jpg` 像素尺寸核验 ✅（8192 / 4096 / 2048 三档齐全，无 `map-gz-current.jpg`）。
- 残留文案检索 ✅：UI 中无 `广州现状` / `大湾区现状` / `三期` / `三图` / `new_2026` 残留（`lines.ts` 仅余线路工程「三期」专有名词及 18 号线简介口语；`theme.css` 仍有未使用的 `.status-pill.new_2026` 样式）。
- 浏览器交互复验：本轮 Hub 浏览器窗口不可用（`WINDOW_CLOSED_OR_RELOADED`），未执行在线交互截图；已以静态构建与产物核验兜底。

### 是否同步到 GitHub / 遗留事项

- 随本条留痕一并 `git commit` + `git push origin main`（含此前本地领先 `origin/main` 的 2 个 commit），触发 GitHub Actions Pages 部署。
- 遗留：`src/styles/theme.css` 残留未使用的 `.status-pill.new_2026` 规则，以及 `src/data/lines.ts` 第 837 行 18 号线简介中「现状已通」措辞可后续顺手清理；如 2026-12-30 过后两条线正式开通，可移除 `openingNotice`。

---
