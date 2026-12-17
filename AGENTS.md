# AGENTS.md · 给接手本项目的 Agent / Antigravity

## 必读：操作留痕
- 接手第一步先读 [WORKLOG.md](WORKLOG.md)，那里有全部操作历史、当前线上地址和改动细节。
- **本项目要求：任何操作都要留痕。** 无论改代码、调参数、调试、发布、同步、改配置，完成后都在 `WORKLOG.md` 末尾**追加**一条记录（不要删除或改写旧记录），包含：时间、操作者、做了什么、改了哪些文件/行、验证方法与结果、是否同步到 GitHub。文档同步到 GitHub 仓库时，commit message 也请写清。
- 同步 GitHub 时建议把更新后的 `WORKLOG.md` 一并提交到仓库根目录；本文件（`AGENTS.md`）也保持同步。

## 当前状态速览（最后更新：2026-12-17 16:11 +08:00）
- 游戏：《曜环铁骑：无尽万人无双 3D》，本地唯一源文件 `D:\AI\Antigravity\game\index.html`（单文件，约 384 KB；Three.js 0.170.0 走 jsDelivr CDN，需联网）。本地没有 `package.json` / 构建 / 存档。
- 在线游玩：https://jasdkc.github.io/GreaterBayAreaMetro/game/
- GitHub：https://github.com/jasdkc/GreaterBayAreaMetro （`main`）。
- **重要**：这个仓库根页面是另一个正在使用的项目「轨道上的大湾区」轨交地图（React + TS + Vite，https://jasdkc.github.io/GreaterBayAreaMetro/ ）。游戏只是挂在 `public/game/index.html`，经 Vite 复制到 `dist/game/index.html` 发布到子路径 `/game/`。**不要覆盖仓库根 `index.html`、`src/`、`workflow` 等既有文件。**
- 最近一次游戏发布：commit `1da659b`（`public/game/index.html` 与本地 `index.html` SHA-256 一致）；Actions run `50007244307` build+deploy success。
- 最近一次功能改动：PC 鼠标右键/中键拖拽转视角灵敏度 `DRAG_YAW_SENS` 0.0065→0.013（约 2×）、`DRAG_PITCH_SENS` 0.0058→0.008（约 1.4×）。FPS 指针锁定与手机划屏未改。

## 修改并上线的工作流
1. 改本地 `D:\AI\Antigravity\game\index.html`。
2. 验证：可在临时目录起静态服务器（不要往项目区放临时文件），用 Chrome/Edge 无头 + CDP 实跑；至少检查菜单→开始→移动/开火/HUD 无 JS 报错。
3. 把同一份 `index.html` 复制到仓库（clone `https://github.com/jasdkc/GreaterBayAreaMetro.git`，或复用 `%TEMP%\game-review\repo-greater`）的 `public/game/index.html`。
4. commit（作者用仓库既有身份 `jasdkc <jasonxu93@gmail.com>`，凭据用本机 git credential，**不要把 token 写进文件**）→ `git push origin main`。
5. 等 GitHub Actions 工作流 `Deploy GBA Transit Map to GitHub Pages` 成功，再访问 `https://jasdkc.github.io/GreaterBayAreaMetro/game/` 验证（Pages 有缓存，可能稍等）；同时确认根站 https://jasdkc.github.io/GreaterBayAreaMetro/ 仍正常。
6. 最后在 `WORKLOG.md` 追加一条记录，并把 `WORKLOG.md` / `AGENTS.md` 的变化也同步进仓库。
