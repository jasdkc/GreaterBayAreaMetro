# AGENTS.md · 给接手本仓库的 Agent / Antigravity

这个仓库（https://github.com/jasdkc/GreaterBayAreaMetro ，分支 `main`）里同时挂着两个项目，**各自有独立的留痕日志**。先确认你接手的是哪一个：

| 项目 | 线上入口 | 源码 / 本地路径 | 留痕日志 |
| --- | --- | --- | --- |
| 轨道上的大湾区 · 轨交演进地图（仓库根页面） | https://jasdkc.github.io/GreaterBayAreaMetro/ | 仓库根 `src/`、`index.html`、`package.json` 等；本地 `D:\AI\Antigravity\mmm` | [`AGENT_WORKLOG.md`](AGENT_WORKLOG.md) |
| 曜环铁骑：无尽万人无双 3D（子路径 `/game/`） | https://jasdkc.github.io/GreaterBayAreaMetro/game/ | 仓库 `public/game/index.html`；本地唯一源文件 `D:\AI\Antigravity\game\index.html` | [`WORKLOG.md`](WORKLOG.md) |

## 通用留痕规则（两个项目都适用）

- **任何操作都要留痕。** 无论改代码、调参数、调试、发布、同步、改配置，完成后都在对应项目的日志末尾**追加**一条记录（不要删除或改写旧记录），包含：时间、操作者、用户要求、做了什么、改了哪些文件 / 行、关键决策、验证方法与结果、是否同步到 GitHub、遗留事项。
- 轨道上的大湾区 → 追加到 [`AGENT_WORKLOG.md`](AGENT_WORKLOG.md)；曜环铁骑 → 追加到 [`WORKLOG.md`](WORKLOG.md)。**不要写到另一个项目的日志里。**
- 即使某轮没有改代码（只读调研、用户只提了要求），也请简短记录，避免下一位不知道上下文。
- 需要纠正时追加「更正」说明，不要删除历史条目。
- 操作产生的临时测试文件不要放进仓库，可把关键结论写入日志。
- 可以本地 `git commit`，但**未经用户明确要求不要 `git push` / 部署**。push 到 `main` 会触发 GitHub Actions `Deploy GBA Transit Map to GitHub Pages`（`.github/workflows/deploy-pages.yml`），构建整个 Vite 站点（两个项目一起上线）。
- commit message 写清；同步 GitHub 时把更新后的日志一并提交，本文件也保持同步。

## A. 轨道上的大湾区 · 轨交演进地图（仓库根页面）

### 项目速览（更新于 2026-12-17）

- React 19 + TypeScript + Vite，Leaflet 矢量地图；前端纯静态，无后端。
- 三个视图：`vector` 交互矢量地图 / `matrix` 差异演进清单 / `original` 原图卷帘对比。
- 数据：`src/data/lines.ts`（81 线、122 区段）、`src/data/stations.ts`（949 站）、`src/data/geography.ts`（12 城元数据）。
- 数据快照（2026-12-17 核实）：`Phase = 'current' | 'new_2026' | 'planned_2035'`。`current` = 大湾区现状已开通 58 线 / 74 段 / 915 站（含 2026 年内已开通的 5 个区段）；`new_2026` 仅剩广州 12 号线中段、13 号线二期西段（计划 2026-12-30 12:00 开通）；`planned_2035` 46 段。详见 README 与 AGENT_WORKLOG.md 最新条目。
- Google 地图集成已改为**免 API Key 的公开服务**：`src/utils/googleMapsPublic.ts` 统一构造嵌入 iframe 与 Maps URLs（站点详情嵌图、周边搜索、跨城路线）。**不要再用 API Key / `@vis.gl/react-google-maps` / Places API / Routes API。**
- 常用命令：`npm run dev` / `npm run build` / `npm run lint`；无需任何 `.env` 或 API Key。
- 详细历史、坑点（如 Google 大陆底图需 GCJ-02 纠偏）和遗留事项见 [`AGENT_WORKLOG.md`](AGENT_WORKLOG.md) 与 [`README.md`](README.md)。

### 注意

- 根 `index.html`、`src/`、`package.json`、workflow 等是这个项目的文件，与游戏项目共用仓库，**两边都不要互相覆盖**。
- 游戏项目只占 `public/game/index.html`，不要把它当成轨交地图的一部分。

## B. 曜环铁骑：无尽万人无双 3D（`/game/` 子路径）

### 当前状态速览（最后更新：2026-12-17 16:11 +08:00）

- 游戏：《曜环铁骑：无尽万人无双 3D》，本地唯一源文件 `D:\AI\Antigravity\game\index.html`（单文件，约 384 KB；Three.js 0.170.0 走 jsDelivr CDN，需联网）。本地没有 `package.json` / 构建 / 存档。
- 在线游玩：https://jasdkc.github.io/GreaterBayAreaMetro/game/
- GitHub：https://github.com/jasdkc/GreaterBayAreaMetro （`main`）。
- **重要**：这个仓库根页面是另一个正在使用的项目「轨道上的大湾区」轨交地图（React + TS + Vite，https://jasdkc.github.io/GreaterBayAreaMetro/ ）。游戏只是挂在 `public/game/index.html`，经 Vite 复制到 `dist/game/index.html` 发布到子路径 `/game/`。**不要覆盖仓库根 `index.html`、`src/`、`workflow` 等既有文件。**
- 最近一次游戏发布：commit `1da659b`（`public/game/index.html` 与本地 `index.html` SHA-256 一致）；Actions run `50007244307` build+deploy success。
- 最近一次游戏功能改动：PC 鼠标右键/中键拖拽转视角灵敏度 `DRAG_YAW_SENS` 0.0065→0.013（约 2×）、`DRAG_PITCH_SENS` 0.0058→0.008（约 1.4×）。FPS 指针锁定与手机划屏未改。

### 修改并上线的工作流

1. 改本地 `D:\AI\Antigravity\game\index.html`。
2. 验证：可在临时目录起静态服务器（不要往项目区放临时文件），用 Chrome/Edge 无头 + CDP 实跑；至少检查菜单→开始→移动/开火/HUD 无 JS 报错。
3. 把同一份 `index.html` 复制到仓库（clone `https://github.com/jasdkc/GreaterBayAreaMetro.git`，或复用 `%TEMP%\game-review\repo-greater`）的 `public/game/index.html`。
4. commit（作者用仓库既有身份 `jasdkc <jasonxu93@gmail.com>`，凭据用本机 git credential，**不要把 token 写进文件**）→ `git push origin main`。
5. 等 GitHub Actions 工作流 `Deploy GBA Transit Map to GitHub Pages` 成功，再访问 `https://jasdkc.github.io/GreaterBayAreaMetro/game/` 验证（Pages 有缓存，可能稍等）；同时确认根站 https://jasdkc.github.io/GreaterBayAreaMetro/ 仍正常。
6. 最后在 `WORKLOG.md` 追加一条记录，并把 `WORKLOG.md` / `AGENTS.md` 的变化也同步进仓库。
