# AGENTS.md · 给接手本仓库的 Agent / Antigravity

这个仓库（https://github.com/jasdkc/GreaterBayAreaMetro ，分支 `main`）是「**轨道上的大湾区 · 轨交演进地图**」项目。本地工作目录：`D:\AI\Antigravity\mmm`。

> **更正（2026-12-17）**：此前《曜环铁骑：无尽万人无双 3D》曾误挂在本仓库的 `public/game/` 子路径下。用户澄清游戏应当是独立项目——游戏源码、日志与文档已全部迁出到独立仓库 https://github.com/jasdkc/yaohuan-tieqi （在线游玩 https://jasdkc.github.io/yaohuan-tieqi/ ）。本仓库不再包含任何游戏文件，`/game/` 子路径已下线。详见 [`AGENT_WORKLOG.md`](AGENT_WORKLOG.md) 末尾的更正记录。

| 项目 | 线上入口 | 源码 / 本地路径 | 留痕日志 |
| --- | --- | --- | --- |
| 轨道上的大湾区 · 轨交演进地图 | https://jasdkc.github.io/GreaterBayAreaMetro/ | 仓库根 `src/`、`index.html`、`package.json` 等；本地 `D:\AI\Antigravity\mmm` | [`AGENT_WORKLOG.md`](AGENT_WORKLOG.md) |

## 通用留痕规则

- **任何操作都要留痕。** 无论改代码、调参数、调试、发布、同步、改配置，完成后都在 [`AGENT_WORKLOG.md`](AGENT_WORKLOG.md) 末尾**追加**一条记录（不要删除或改写旧记录），包含：时间、操作者、用户要求、做了什么、改了哪些文件 / 行、关键决策、验证方法与结果、是否同步到 GitHub、遗留事项。
- 即使某轮没有改代码（只读调研、用户只提了要求），也请简短记录，避免下一位不知道上下文。
- 需要纠正时追加「更正」说明，不要删除历史条目。
- 操作产生的临时测试文件不要放进仓库，可把关键结论写入日志。
- **用户已授权（2026-12-17）：「以后都直接push吧」——每轮完成并验证后直接 `git commit` + `git push origin main`，无需再询问。** push 会触发 GitHub Actions `Deploy GBA Transit Map to GitHub Pages`（`.github/workflows/deploy-pages.yml`）构建并部署整个 Vite 站点。若 push 被拒（远端有新提交），先 `git fetch origin` → merge / rebase 解决冲突 → 再 push；**不要 force push**。
- commit message 写清；同步 GitHub 时把更新后的日志一并提交，本文件也保持同步。

## 项目速览（更新于 2026-12-17）

- React 19 + TypeScript + Vite，Leaflet 矢量地图；前端纯静态，无后端。
- 三个视图：`vector` 交互矢量地图 / `matrix` 差异演进清单 / `original` 原图卷帘对比。
- 数据：`src/data/lines.ts`（81 线、122 区段）、`src/data/stations.ts`（949 站）、`src/data/geography.ts`（12 城元数据）。
- 数据快照（2026-12-17 核实）：只保留两个维度 `Phase = 'gba_2026' | 'planned_2035'`。`gba_2026` = 2026 年底线网 58 线 / 76 段 / 931 站（含计划 2026-12-30 12:00 开通的广州 12 号线中段、13 号线二期西段，见 `line.openingNotice`）；`planned_2035` = 相对 2026 年底 +46 段 / +18 站 → 总规模 81 线 / 122 段 / 949 站。**「广州现状 / 大湾区现状」维度、相关模式与广州原图均已按用户要求移除**；差异透视 / 差异清单只保留「2035 年新增」。原图对比用 8192 / 4096 / 2048 响应式高清图（见 README「原图对比高清化」）。详见 README 与 AGENT_WORKLOG.md 最新条目。
- Google 地图集成已改为**免 API Key 的公开服务**：`src/utils/googleMapsPublic.ts` 统一构造嵌入 iframe 与 Maps URLs（站点详情嵌图、周边搜索、跨城路线）。**不要再用 API Key / `@vis.gl/react-google-maps` / Places API / Routes API。**
- 常用命令：`npm run dev` / `npm run build` / `npm run lint`；无需任何 `.env` 或 API Key。
- 详细历史、坑点（如 Google 大陆底图需 GCJ-02 纠偏）和遗留事项见 [`AGENT_WORKLOG.md`](AGENT_WORKLOG.md) 与 [`README.md`](README.md)。

## 注意

- 根 `index.html`、`src/`、`package.json`、workflow、README 等都是这个项目的文件，不要互相覆盖。
- 这里只放轨交地图项目；《曜环铁骑》游戏请到独立仓库 https://github.com/jasdkc/yaohuan-tieqi 。
