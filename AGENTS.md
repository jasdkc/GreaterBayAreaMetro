# 致接手的 AI Agent

本项目由多个 AI Agent 接力开发（Antigravity、DeepSeek Harness 等）。
**接手前请先阅读 [`AGENT_WORKLOG.md`](AGENT_WORKLOG.md)；结束前请把自己的操作追加到该文件，不要删除或改写别人的记录。**

## 留痕规则

1. 只要改动了项目区的文件、配置、依赖、数据，或做了会影响后续判断的调研 / 验证，都要记录。
2. 在 `AGENT_WORKLOG.md` 末尾追加新条目：日期（Asia/Shanghai）、Agent 名称、用户要求、改动文件、关键决策、验证结果、遗留事项 / 下一步。
3. 即使某轮没有改代码（只读调研、用户只提了要求），也请简短记录，避免下一位不知道上下文。
4. 不要删除历史条目；需要纠正时追加「更正」说明。
5. 操作产生的临时测试文件不要放进仓库，可把关键结论写进日志。
6. 可以本地 `git commit`，但未经用户明确要求不要 `git push` / 部署（push 到 `main` 会触发 GitHub Pages）。

## 项目速览（更新于 2026-12-17）

- React 19 + TypeScript + Vite，Leaflet 矢量地图；前端纯静态，无后端。
- 三个视图：`vector` 交互矢量地图 / `matrix` 差异演进清单 / `original` 原图卷帘对比。
- 数据：`src/data/lines.ts`（81 线、122 区段）、`src/data/stations.ts`（949 站）、`src/data/geography.ts`（12 城元数据）。
- Google 地图集成已改为**免 API Key 的公开服务**：`src/utils/googleMapsPublic.ts` 统一构造嵌入 iframe 与 Maps URLs（站点详情嵌图、周边搜索、跨城路线）。
- 常用命令：`npm run dev` / `npm run build` / `npm run lint`；无需任何 `.env` 或 API Key。
- 详细历史、坑点和遗留事项见 [`AGENT_WORKLOG.md`](AGENT_WORKLOG.md) 与 [`README.md`](README.md)。
