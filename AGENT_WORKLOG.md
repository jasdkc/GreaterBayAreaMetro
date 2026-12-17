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
