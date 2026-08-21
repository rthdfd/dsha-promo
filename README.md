# DSHA Beta 宣传片工程 · 交接文档

> 本文档是 `dsha-promo` 工程的**唯一交接入口**。任何接手本工程的人（人或 AI 代理），请先完整阅读本文档，再开始操作。
> 关联上游项目：[qiannianhuanxiang/DSHA](https://github.com/qiannianhuanxiang/DSHA)（DSHA = DeepSeek Harness 安卓启动器）。

---

## 1. 工程是什么

这是一个用 **Remotion**（用 React/TypeScript 写视频）程序化生成的 **35 秒 B 站宣传片工程**。

目标是给 DSHA（把 `proot + Ubuntu 24.04 + Node.js 24 + deepseek-harness` 装进 Android、免 Root 免 Termux 的启动器）拍一支 **Beta 预告片**。

视频不是静态演示文案，而是一支真正可逐帧渲染输出的 MP4：

- 画幅：**1920×1080（16:9 横屏），30 帧/秒**
- 时长：**35 秒（1050 帧）**
- 编码：H.264 + AAC（通过 Remotion + ffmpeg 封装）
- 渲染环境：优先 **GitHub Actions 云端**，也可本地渲染

工程中有**两种成片**，两种都基于同一画幅、同一布局、同一时间轴，只差“审片标记 / 素材来源”：

| Composition | 用途 | 是否可发布 | 说明 |
|---|---|---|---|
| `DSHA-Beta-Review` | **审片版** | 否 | 带 DRAFT、时间码、镜头编号、录屏占位框；缺真实录屏也能渲染 |
| `DSHA-Beta-Master` | **母版** | 是 | 干净 1080p；**必须集齐 6 段已审录屏**才能渲染，否则脚本主动报错 |

> 「审片版」与「母版」都输出 1920×1080。审片版不是降分辨率，而是「草稿 + 占位 + 时间码」的可评审版本，防止把未完成的草稿当成品发布。

---

## 2. 当前状态（2026-08 交接时）

- ✅ 仓库已建立：`rthdfd/dsha-promo`（公开）
- ✅ 整体工程骨架（package.json / tsconfig / 脚本 / 工作流）已完成
- ✅ 35 秒时间轴（6 个场景）已写定，使用 DSHA 真实信息：
  - S01 开场「不是聊天套壳」
  - S02 Android 五层运行栈拆解
  - S03 环境安装（六步安装）
  - S04 启动 Web UI
  - S05 Agent 能力链（终端 / 插件 / 工作区）
  - S06 Beta 结尾卡 + 二维码
- ✅ **临时中文女声**（edge-tts `zh-CN-XiaoxiaoNeural`）+ 声音设计（低音床/转场/层叠/成功音）已接入
- ✅ **手机录屏占位界面**已内置，与真实录屏文件一一对应（`01`…`06`）
- ✅ 已用 **GitHub Actions 实际渲染通过**一次（审片版，Artifact：`dsha-beta-review`）
- ✅ 本地集成：`typecheck`、`npm audit`、脚本语法检查、3帧烟测、完整 1050 帧渲染全部通过
- ⏳ **下一步（必须由你/真人完成）**：把 6 段真实手机录屏交给工程，替换占位，输出母版

---

## 3. 目录结构

```
.
├── .github/
│   └── workflows/
│       └── render.yml          # GitHub Actions 渲染工作流（核心）
├── docs/
│   └── 录屏清单.md              # 给真人看的 6 段手机录屏拍摄规范
├── public/                     # Remotion 静态资源目录
│   ├── recordings/             # （缺失状态）6 段真实录屏放这里，约定文件名
│   └── （运行脚本后自动生成）
│       ├── logo.png            # 从 DSHA 仓库抓取的图标
│       └── qr.svg              # 指向 DSHA 仓库的二维码
├── scripts/
│   ├── prepare-assets.mjs      # 生成 logo / 二维码 / 媒体清单
│   ├── generate_sfx.py         # 程序化生成音效（bed/impact/layer/…）
│   ├── generate_voice.py       # 用 edge-tts 生成临时中文女声
│   ├── render.mjs              # 调 Remotion CLI 渲染（固定参数包装）
│   ├── validate-master.mjs     # 母版前置门禁：检查 6 段录屏是否齐
│   └── node-network-fallback.cjs  # 受限系统环境兼容层（网络接口枚举失败时自动兜底）
├── src/
│   ├── index.ts                # 入口
│   ├── Root.tsx                # 注册 Review/Master 两个 Composition
│   ├── timeline.ts             # ★全局时间轴（帧数/场景/旁白/文案）唯一真源
│   ├── theme.ts                # 色彩板 / 字体
│   ├── Promo.tsx               # 总装：Sequence + 音频 + 字幕 + 审片层
│   ├── Scenes.tsx              # 6 个场景实现
│   ├── PhoneFrame.tsx          # ★手机帧：占位界面 OR 真实录屏 + 手机外壳
│   ├── CaptionTrack.tsx        # 旁白字幕
│   ├── ReviewOverlay.tsx       # 审片层：DRAFT / 时间码 / 镜头编号
│   └── media-manifest.ts       # ★【生成文件】媒体存在与否标记（勿手改）
├── remotion.config.ts          # Remotion 配置
├── package.json                # 脚本/依赖
├── requirements.txt            # edge-tts
└── tsconfig.json
```

> **唯一真源：`src/timeline.ts`**
> 帧数、镜头起止、旁白文案、每条旁白对应文件、联动 captions / shots，全部集中在 one place。想调整时长/文案/顺序，先改这里，不要在别处散改。

---

## 4. 时间轴速查（35 秒 / 1050 帧）

```text
镜头   帧区间         秒区        内容                         对应配音
S01 0 – 135        0.0–4.5    开场确立定位            narration-01
S02 120 – 359      4.0–12.0   五层运行栈拆解          narration-02
S03 345 – 599      11.5–20.0  环境安装                 narration-03
S04 585 – 794      19.5–26.5  启动 Web UI             narration-04
S05 780 – 959      26.0–32.0  能力链(终端/插件/工作区)  narration-05
S06 960 – 1049     32.0–35.0  Beta 结尾卡             narration-06
```

- `premountFor` 只是为了淡入；真正的镜头帧由 `Sequence from/duration` 决定。

---

## 5. 渲染（两个入口）

### 入口 A：GitHub Actions（推荐，零本地依赖、可手机出片)

1. 打开仓库 **Actions 页**；
2. 左侧选「**Render DSHA promo**」，右侧 **Run workflow**；
3. 选择 `target`：
   - `review`：渲染审片版（无需任何录屏素材）
   - `master`：渲染母版（缺失录屏会主动失败，见第 9 节门禁）
4. 出片后，到该 Run 的 **Artifacts** 下载 `dsha-beta-<target>.zip`（内含 mp4）。

> 该工作流本身包含完整链路：checkout → Node → Python → `npm install` → edge-tts + 中文字体 → 生成 logo/二维码/音效 → 类型检查 → 渲染 → 上传 Artifact。

### 入口 B：本机渲染（本地有 Node22 + Python3.12 时）

```bash
npm install              # 首次
npm run prepare:media    # 生成 logo/二维码/音效/临时女声
npm run typecheck        # 可选，静态检查
npm run render:review    # 审片版 → out/dsha-beta-review.mp4
npm run render:master    # 母版（需先有 6 段录屏 + 门禁通过）
```

产物默认写到 `out/`（已被 .gitignore 忽略）。

---

## 6. 如何接「真实录屏」而产出母版（重要流程）

母版门禁是**严格**的，任何一项缺失都会拒绝渲染：

| 顺序 | 文件名 | 对应场景 | 音频 |
|---|---|---|---|
| 01 | `01-install.mp4` | S03 环境安装 | narration-03 |
| 02 | `02-launch.mp4` | S04 启动 | narration-04 |
| 03 | `03-webui.mp4` | S04 WebUI | narration-04 |
| 04 | `04-terminal.mp4` | S05 终端 | narration-05 |
| 05 | `05-plugins.mp4` | S05 插件 | narration-05 |
| 06 | `06-workspace.mp4` | S05 工作区 | narration-05 |

如何拍、拍什么、哪些敏感信息要打码，**全部在 `docs/录屏清单.md`**。

流程：

1. 把 6 段文件放进 `public/recordings/`；
2. 运行 `npm run prepare:media` 重新生成媒体清单；
3. Run workflow 并选 `master`。

> `src/media-manifest.ts` 是运行期自动生成的（`prepare-assets.mjs` 写回），表示当前哪些素材存在。**永远不要手改**，每次修改都会建立 coverage 索引。

---

## 7. 音频系统

### 临时旁白（评审用途）
- `scripts/generate_voice.py` → edge-tts `zh-CN-XiaoxiaoNeural`
- 每条旁白单独出一个 mp3，文件名与 timeline 的 `file` 字段一一对应；
- `narration-xx.mp3` 在 .gitignore 中（运行期生成）。
- 想换真人/其他语气：改 `generate_voice.py` 的 `LINES`，或把成品语音同名放入 `public/audio/`。

### 音效/背景（程序化合成）
- `scripts/generate_sfx.py` -> `bed.wav`（低音床）+ `impact` / `layer` / `transition` / `success`
- `Promo.tsx` 里已挂到关键帧（`Sequence from=1 / 135 / …`）；想调音量在 `Promo.tsx` 的 `volume/from` 处改。

### 音频时序关系
- `timeline.ts` `narration[i].from/to` 决定旁白开始/结束；同时是旁白字幕显示窗口（`CaptionTrack.tsx`）。
- 若某句太长压到下一句或顶到 1050 帧边界（如 narration-06 曾贴近末尾），把它 `from` 前移、`to` 缩至安全值，或缩短文案。

---

## 8. 视觉 / 主题

- 调色：`src/theme.ts`（`palette`）
- 字体：`fontSans`（中文正文）+ `fontMono`（终端/代码）
- 每个场景用 `SceneShell`（网格背景 + 标题 + 入场动画）统一外壳
- 手机框：`PhoneFrame.tsx`（状态栏+顶部 DSHA 标题，占位界面或真实视频二选一）
- 审片层：`ReviewOverlay.tsx`（仅对 `Review` 显示）

调颜色/动画优先改 `theme.ts`（全局）与 `Scenes.tsx`（单场景）。

---

## 9. 母版门禁（防止误发布)

- `scripts/validate-master.mjs` 在渲染母版前**硬校验** 6 个录屏文件；
- 缺任何一个 → 脚本主动退出，绝不静默用占位代替；
- 因此母版阶段不会出现「把占位当成品发布」。

---

## 10. 常见问题

| 症状 | 处理 |
|---|---|
| Actions 卡在 Render 很久 | 正常，无 GPU runner 编码 1050 帧需数分钟 |
| 母版报「Missing approved…」 | 6 段录屏未齐，补齐再跑 |
| media-manifest 显示为 false 却想用真实录 | 先把 mp4 放 `public/recordings`，再跑 `prepare:media` |
| 中文字体乱码/豆腐块 | CI 需 `fonts-noto-cjk`（工作流已装）；本机若乱请装中文字体 |
| `npm ci` 报错 | 本仓库不提交锁文件，改用 `npm install`（见 workflow） |
| 音轨无声/异常 | 检查 `public/audio/*` 是否生成 + `Promo.tsx` 的 volume/from |
| 想要逐帧预览 | `npm run studio` 打开 Remotion Studio |

---

## 11. 不要提交什么

`.gitignore` 已忽略：`node_modules/`、`out/`、`public/audio/*`、生成的 `logo.png/qr.svg`、`public/recordings/*.mp4`（除 `.gitkeep`）等。

生成物（MP4、png、二维码、音频）不入库，靠工作流/本机 `prepare:media` 重新产出即可。

未来你若上传真实录屏到公开仓库，务必确认不含：API Key 明文、个人路径、真实手机号/邮箱、密码、会话密钥等（`docs/录屏清单.md` 有打码规范）。

---

## 12. 已验证基线（安心参考）

截至 2026-08-20：

- `npm run typecheck` 通过
- `npm audit --audit-level=high`：0 漏洞
- 全部 `node --check` / `python -m py_compile` 通过
- 3 帧烟测渲染成功
- 完整 1050 帧渲染成功（`35.05s`，`1920×1080/30fps`）
- GitHub Actions 云端完整跑通一次并产出 Artifact

---

## 13. 参考

- [qiannianhuanxiang/DSHA](https://github.com/qiannianhuanxiang/DSHA)（上游）
- Remotion 文档：<https://www.remotion.dev/docs>
- 配色/UI 参考 DSHA `app/src/main/res`（colors/layout）统一还原，保证“很 DSHA”

---

*本文档由 dsha-promo 工程维护。Review vs Master、如何接录屏、如何出母版，以本文为准。*