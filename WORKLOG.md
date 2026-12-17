# WORKLOG · 曜环铁骑项目操作留痕

> 位置：`D:\AI\Antigravity\game\WORKLOG.md`
> 规则：任何 Agent / 人对本项目做操作（改代码、调试、发布、同步、改配置）后，在本文件**末尾追加**一条记录，写清时间、操作者、改了什么、动了哪些文件、怎么验证、有没有同步到线上。**只追加，不删历史。**

## 项目与线上地址

| 项 | 值 |
| --- | --- |
| 游戏 | 《曜环铁骑：无尽万人无双 3D》 |
| 本地入口 | `D:\AI\Antigravity\game\index.html`（唯一游戏源文件，约 6886 行 / 384 KB） |
| 在线游玩 | https://jasdkc.github.io/GreaterBayAreaMetro/game/ |
| GitHub 仓库 | https://github.com/jasdkc/GreaterBayAreaMetro （public，分支 `main`） |
| 部署方式 | push `main` → GitHub Actions 工作流 `Deploy GBA Transit Map to GitHub Pages`（`.github/workflows/deploy-pages.yml`）→ `npm ci` + `npm run build`（Vite）→ 发布 `dist/` 到 GitHub Pages（build_type: workflow） |

**⚠️ 同仓库根路径是另一个项目**：《轨道上的大湾区 · 广州及粤港澳大湾区轨交演进交互地图》（React + TS + Vite）。在线地址 https://jasdkc.github.io/GreaterBayAreaMetro/ 。游戏没有覆盖它，而是放在 **`public/game/index.html`**；Vite 会把它原样复制到 `dist/game/index.html`，所以游戏地址是 `/GreaterBayAreaMetro/game/`。不要动仓库根 `index.html`、`src/`、`package.json`、workflow、README 等既有文件。

**技术备忘**：单文件 HTML，CSS/JS 内联；Three.js 0.170.0 从 jsDelivr CDN 以 ESM import（离线打不开，需联网）；无 `package.json` / 构建 / 外部资产 / 存档。手机触屏自动进 `touch-mode`，也可点 📱 强制切换。完整机制见下方操作记录。

## 操作记录

### 2026-12-17 16:01–16:04 · 接手熟悉 + 首次可运行性检查（只读）
- 操作者：DeepSeek Harness Agent（lead）
- 通读 `index.html` 全文件（当时 6886 行）：`GAME_STATE` 状态机、三主动技能（SPACE 动能冲锋 / Q 火力超载 / E 电磁脉冲）、18 种常规强化、9 个神话选项、20,000 敌人池（typed arrays + 10m 空间哈希 + InstancedMesh）、程序化 Canvas 贴图与 WebAudio、PC/手机双端输入、相机/小地图/HUD。
- 用系统临时目录里的 Node 静态服务器（127.0.0.1:8791，不在项目区）+ 无头 Chrome 159（WebGL2 / SwiftShader）实跑：点开始、按住 W 3.2s、鼠标点射。读到「第 1 关 · 5,500 大军」，击杀由 24 → 266，XP 正常累积；测得 60.5 fps；无 JS 报错，仅 favicon 404。
- **改动文件：无**（纯只读）。
- 相关临时产物（可随时删，不属于项目）：`%TEMP%\game-review\`（server.mjs、截图等）。

### 2026-12-17 16:05–16:08 · 提升鼠标拖拽转视角灵敏度（按用户要求）
- 用户反馈：操作中需要按住画面左右拖拽切换视角，现在太不灵敏。
- 改动文件：仅 `index.html`。
  1. 在 `TOUCH_YAW_SENS` 下方新增具名常量（现第 3041 行）：
     ```js
     // PC 鼠标右键/中键拖拽转视角灵敏度（弧度/像素）：原 0.0065 / 0.0058，横向约 2 倍、纵向约 1.4 倍
     const DRAG_YAW_SENS = 0.013, DRAG_PITCH_SENS = 0.008;
     ```
  2. `window` 的 `mousemove` 里右键/中键拖拽分支（现第 3247–3248 行）：
     - `targetYaw -= dx * 0.0065` → `dx * DRAG_YAW_SENS`（0.013；横向约 **2×**，拖 100px ≈ 74°，原来 ≈ 37°）
     - `targetPitch += dy * 0.0058` → `dy * DRAG_PITCH_SENS`（0.008；纵向约 1.4×），俯仰限位 `clamp(…, 0.18, 1.44)` 不变。
- 生效范围：鼠标**右键或中键**按住拖拽的轨道视角（「固定视角」按钮的提示文案为“自由视角”，以及「跟随鼠标」等非 `follow_cam` 模式）。`follow_cam` 仍不响应横向拖拽；FPS 指针锁定灵敏度（0.0028 / 0.0023）与手机触摸划屏（`TOUCH_YAW_SENS` 0.0165 / `TOUCH_PITCH_SENS` 0.0105）**未改**。
- 验证：无头 Chrome 切到「固定视角」，真实派发右键按下 → 向左拖 200px → 抬起；截图前后视角转动约 149°（= 200px × 0.013 rad），游戏仍在进行、HUD 正常、JS 无报错。改前同拖拽量仅约 74°。
- 改动后文件：384,179 bytes；SHA-256 `738200d9f0b530cb8e3f9abb25860e9a981f945bbbbfae5105ead0e9a517d8a1`。

### 2026-12-17 16:08–16:11 · 发布到 GitHub Pages（按用户要求）
- 用户提供：仓库 https://github.com/jasdkc/GreaterBayAreaMetro ，用户名 `jasdkc`，邮箱 `jasonxu93@gmail.com`。
- 凭据：本机 git credential（GitHub 登录用户 jasdkc，token 类型 `gho_`，具备 repo/workflow 权限）直接用于 git push；**token 未写入任何项目文件**。
- 先检查了仓库：public、默认分支 `main`，已有网站与工作流（根页面是「轨道上的大湾区」轨交地图，最近一次部署成功，commit `f036abe`）。为**不覆盖已有项目**，采用子路径挂载：
  - clone 到临时目录 `%TEMP%\game-review\repo-greater`（不在项目区）；
  - 新增 `public/game/index.html`，内容为本地 `index.html` 的原样拷贝（SHA-256 一致：`738200d9…d8a1`，384,179 bytes）；
  - git 提交作者：`jasdkc <jasonxu93@gmail.com>`；commit `1da659bf8c61153aff7e3903099cafeb5dc6ce1c`（短哈希 `1da659b`，message `feat: add Yaohuan Iron Cavalry endless horde game page under /game/`）；push `main`：`f036abe..1da659b`，成功。
  - 未修改仓库任何既有文件（包括根 index.html、src、package.json、workflow、README）。
- GitHub Actions：run `50007244307`（https://github.com/jasdkc/GreaterBayAreaMetro/actions/runs/50007244307 ）由本次 push 触发，build 与 deploy job 全部 success（16:10 完成）。
- 线上验证（16:10–16:11）：
  - `GET https://jasdkc.github.io/GreaterBayAreaMetro/game/` → 200，title「曜环铁骑 · 无尽万人无双 3D」，页面含 three@0.170.0 import 与 `DRAG_YAW_SENS = 0.013`。
  - 无头 Chrome 打开线上 URL → 菜单显示 → 点开始 → 按住 W 2.2s：第 1 关、击杀 37、存活 5,465、HP 160/160；实测约 57 fps（SwiftShader 软件渲染）；无 JS 异常，仅 favicon 404（无功能影响）。
  - 根地址 `https://jasdkc.github.io/GreaterBayAreaMetro/` 仍返回「轨道上的大湾区…」页面 → 原站未被破坏。

### 2026-12-17 16:11 · 建立项目留痕约定（响应“任何操作都要在项目区留痕”）
- 在项目区新增：`WORKLOG.md`（本文件）、`AGENTS.md`（给后续 Agent 的接手约定：先读 WORKLOG、每次操作追加记录、线上同步链路与禁改范围）。
- 同一内容同步到 GitHub 仓库根目录（提交信息 `docs: add agent handoff worklog`；结果见下方补记）。
- 未改游戏代码。

## 给后续接手者的关键提醒
1. 本地游戏源文件只有 `index.html`；改完若要上线，请把同一份文件复制到仓库 `public/game/index.html` 再 commit + push `main`（否则线上不会更新）。GitHub 仓库根 `index.html` 是轨交地图的 Vite 入口，**绝对不要**用游戏文件覆盖它。
2. 每次 push `main` 都会自动构建整个 Vite 站点（`npm ci && npm run build`，约 1–2 分钟）并重新部署；部署结果看 Actions run 的 build/deploy job，确认成功后再访问 `https://jasdkc.github.io/GreaterBayAreaMetro/game/`（Pages 有缓存，可能稍等）。
3. 要改鼠标拖拽灵敏度：改 `index.html` 的 `DRAG_YAW_SENS` / `DRAG_PITCH_SENS`（16:05 新增）。要改手机划屏：`TOUCH_YAW_SENS` / `TOUCH_PITCH_SENS`。要改 FPS 指针锁定：`mousemove` 里 0.0028 / 0.0023。改完记得同样追加本日志并同步仓库。
4. 目前没有任何自动部署脚本 / 本地测试；验证方式可复用本机临时目录的 CDP 脚本（`%TEMP%\game-review\*.mjs`，不属于项目，会被系统清理）。

### 2026-12-17 16:12 · 留痕文档同步补记
- 文档 commit `df50b9dda97fb0f9afbba735d3f16cc2a17a5853`（`docs: add agent handoff worklog`，新增 `WORKLOG.md` + `AGENTS.md`）已 push `main` 成功（`1da659b..df50b9d`）。
- 它触发 GitHub Actions run `50007597289`：build、deploy 均 success（16:12 完成）。
- 部署后再次验证：游戏页 `https://jasdkc.github.io/GreaterBayAreaMetro/game/` → 200，title「曜环铁骑 · 无尽万人无双 3D」且含 `DRAG_YAW_SENS = 0.013`；根站 → 200，仍是「轨道上的大湾区」；`raw.githubusercontent.com/.../main/WORKLOG.md`、`AGENTS.md`、`public/game/index.html` 均可访问，与本地文件一致。
- 本节补记随后也同步到了仓库根目录 `WORKLOG.md`（commit message `docs: record worklog sync result`）；从此以后线上/本地留痕保持同一份。
