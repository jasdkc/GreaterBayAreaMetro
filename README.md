# 轨道上的大湾区 · 轨交演进地图

覆盖粤港澳大湾区 12 城、广州现状 → 2026 年底 → 2035+ 规划三期的交互式轨交演进地图。

- **交互矢量地图**：基于 Leaflet + 自研原生 SVG 图层，支持 6 种时间线 / 差异透视 / 三层叠图模式
- **差异演进清单**：按城市、系统、变更类型筛选线路与区段演变
- **原图卷帘对比**：三张原图的滑动对比
- **通勤与提速对比**：本地 949 站线网估算 2026 / 2035+ 轨交耗时，并嵌入 Google 地图实时路线
- **响应式**：桌面端与移动端布局、浅色 / 夜间雷达主题

## 快速开始

```bash
npm install
npm run dev      # 本地开发（Vite）
npm run build    # 类型检查 + 生产构建，输出到 dist/
npm run preview  # 预览生产构建
npm run lint     # oxlint
```

**无需任何 API Key 或环境变量**，也不需要 `.env` 文件。

## Google 地图（免 API Key）

Google 相关能力全部改用公开服务，不再依赖 Google Maps Platform 的密钥、Places API (New) 或 Routes API：

| 能力 | 实现方式 |
| --- | --- |
| 站点详情地图（标准 / 卫星切换） | Google Maps 公开嵌入 iframe（`output=embed`） |
| 站点周边：餐厅 / 咖啡 / 商场 / 公园 / 酒店 / 景点 | Google Maps 官方搜索链接（Maps URLs） |
| 站点“在 Google 地图打开” | `https://www.google.com/maps/search/?api=1&query=…` |
| 通勤面板：驾车 / 公交路线 | Google Maps 公开路线嵌入 iframe，以及 `https://www.google.com/maps/dir/?api=1&…&travelmode=…` 官方链接 |

实现集中在 [`src/utils/googleMapsPublic.ts`](src/utils/googleMapsPublic.ts) 与 `src/components/GoogleStationEmbed.tsx`、`GoogleCommuteComparator.tsx`。

说明：

- 嵌入的是 Google 自己的页面，不会把 Google 瓦片或数据叠加到高德 / Leaflet 画布上。
- Google 地图在中国大陆采用 GCJ-02，项目站点数据为 WGS-84；发送给 Google 前会统一纠偏（`wgs84ToGcj02`）。
- Google 实时路线与耗时只在其嵌入页面 / 新标签页中展示，页面本身不读取或伪造这些数值；本地轨交耗时是基于设计时速、站距、换乘惩罚的理论估算。
- 如当前网络无法访问 Google，嵌入地图可能加载较慢或失败，页面中的外链仍可在可访问 Google 的网络环境打开。

## 数据

数据硬编码在 TypeScript 中（无后端）：

- `src/data/lines.ts` — 81 条线路、122 个区段（广州现网 / 湾区既有 / 2026 新增 / 2035+ 规划）
- `src/data/stations.ts` — 949 个站点（WGS-84）
- `src/data/geography.ts` — 12 城与分期 / 系统元数据
- `src/utils/transitHelpers.ts` — 筛选、搜索、投影、统计
- `src/utils/railRouter.ts` — 分期线网 Dijkstra 通勤估算

## 部署

推送到 `main` 后由 GitHub Actions（`.github/workflows/deploy-pages.yml`）构建并发布到 GitHub Pages，无需配置任何 Secrets。

## 协作与接手记录

本项目由多个 AI Agent 接力开发。接手前请先读 [`AGENTS.md`](AGENTS.md) 与 [`AGENT_WORKLOG.md`](AGENT_WORKLOG.md)；每次操作结束后，请把改动、关键决策、验证结果与遗留事项追加到工作日志里。
