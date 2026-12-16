---
version: "1.0"
name: "Zhao Yunzhe Personal Site / Zyz"
updated: "2026-12-06"
scope:
  - "React 主站：src/"
  - "静态笔记与案例页：public/*.html + public/*.css"
  - "首屏粒子动画：public/lab/keep-learning.html"
sourceOfTruth:
  visual: "src/styles/global.css"
  content: "src/data/site.tsx + public/notes.json"
  noteShell: "public/legacy-v1.css + public/notes.css + public/book-shell.css"
  heroMotion: "public/lab/keep-learning.html"
colors:
  paper: "#f4f1ec"
  paper-alt: "#ece6db"
  surface: "#fbf8f2"
  ink: "#1a1a18"
  ink-soft: "#46423b"
  ink-faint: "#6f675b"
  line: "#ddd5c7"
  line-strong: "#cbc2b0"
  accent: "#7a5a34"
  accent-warm: "#9c7a4e"
  accent-soft: "#e7dcc8"
  accent-dark: "#5f4526"
  status: "#5b7a52"
  note-paper: "#faf7f1"
  note-paper-alt: "#f2ece3"
  note-ink: "#211d19"
  note-accent: "#a84027"
typography:
  display:
    family: "serif"
    size: "clamp(2.4rem, 5.4vw, 4.2rem)"
    weight: 500
    lineHeight: 1.16
    letterSpacing: "-0.01em"
  hero-sub:
    family: "sans"
    size: "clamp(1rem, 1.6vw, 1.15rem)"
    weight: 400
    lineHeight: 1.75
  section-zh:
    family: "sans"
    size: "1.05rem"
    weight: 600
  section-en:
    family: "mono"
    size: "0.72rem"
    letterSpacing: "0.14em"
  card-title:
    family: "serif"
    size: "1.25rem–1.3rem"
    weight: 500
    lineHeight: 1.2
  body:
    family: "sans"
    size: "0.9rem–1rem"
    weight: 400
    lineHeight: 1.75
  meta:
    family: "mono"
    size: "0.68rem–0.82rem"
    letterSpacing: "0.06em–0.16em"
spacing:
  base: "4px"
  xxs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  xxl: "48px"
  section: "66px"
  section-mobile: "52px"
  container: "min(1200px, 92%)"
rounded:
  card: "8px"
  dialog: "12px"
  pill: "999px"
  circle: "50%"
shadows:
  sm: "0 1px 2px rgba(60, 45, 25, 0.05)"
  md: "0 2px 8px rgba(60, 45, 25, 0.06), 0 18px 40px rgba(60, 45, 25, 0.08)"
  lg: "0 30px 80px rgba(30, 22, 10, 0.28)"
breakpoints:
  hero-overlay-min: "1000px"
  work-collapse: "980px"
  nav-collapse: "860px"
  single-column: "640px"
  about-single: "560px"
  note-rail: "1180px"
components:
  nav:
    height: "64px"
    background: "rgba(244, 241, 236, 0.82)"
    blur: "12px"
    border: "1px solid #ddd5c7"
  button-primary:
    background: "#1a1a18"
    color: "#f4f1ec"
    padding: "11px 24px"
    rounded: "999px"
    fontSize: "0.92rem"
    fontWeight: 600
  button-ghost:
    border: "1px solid #cbc2b0"
    color: "#1a1a18"
    padding: "11px 24px"
    rounded: "999px"
  section:
    padding: "66px 0"
    borderTop: "1px solid #ddd5c7"
  work-card:
    aspectRatio: "4 / 3"
    border: "1px solid #ddd5c7"
    rounded: "8px"
    hoverLift: "-4px"
  dialog:
    width: "min(640px, calc(100vw - 40px))"
    maxHeight: "90vh"
    rounded: "12px"
  note-article:
    bodyWidth: "800px"
    shellWidth: "min(1052px, 94%)"
---

# Zyz 个人网站 DESIGN.md

## Overview

这是一个**编辑式暖纸个人站**，不是 SaaS 落地页。页面像一张有细线的纸：暖纸底、近黑墨字、克制的棕色强调、衬线大标题、等宽索引字。唯一“活”的元素是首屏的粒子流向动画，它负责把“课程 / 推导 / 实验 / 写作”汇聚成 `keep learning`，再喷向“笔记 / 项目 / 研究 / 关于”。

设计目标不是“看起来像模板”，而是：

- 安静，但有明确的排版性格。
- 信息密度可以高，但分组靠留白和 1px 细线，不靠大阴影和重卡片。
- 中文负责表达，英文和数字只做索引、标签、元信息。
- 所有内容必须真实：日期、指标、荣誉、项目结果都不能编造。

### Key Characteristics

- 暖纸 `#f4f1ec` + 墨黑 `#1a1a18` + 棕 `#7a5a34`；绿色只用于“在线/状态”。
- 衬线负责“读”，无衬线负责“用”，等宽负责“索引”。
- 卡片圆角只有 8px，弹窗 12px，按钮/标签是胶囊；不要出现 16–24px 的大圆角卡片。
- 分组优先使用 `border-top: 1px solid var(--line)`，而不是投影。
- 首屏在桌面是整屏叠层：文字在左，动画在右；窄屏回退为“横幅 + 下方文字”。
- 滚动是自然的，不做整屏吸附或滚动劫持。
- 笔记文章页与 React 主站共享气质，但使用独立的 `legacy-v1.css` 外壳，并有自己的砖红强调色。

## Colors

主站颜色全部来自 `src/styles/global.css` 的 `:root`。新增颜色前先问：现有 token 是否已经能表达？

| Token | Hex | Role |
|---|---|---|
| `--bg` / paper | `#f4f1ec` | 页面底色 |
| `--bg-alt` | `#ece6db` | 展开行、次级底 |
| `--surface` | `#fbf8f2` | 卡片、弹窗面 |
| `--ink` | `#1a1a18` | 标题、正文、主按钮底 |
| `--ink-soft` | `#46423b` | 正文次要、导航链接 |
| `--ink-faint` | `#6f675b` | 日期、英文标签、元信息 |
| `--line` | `#ddd5c7` | 细分隔线、卡片描边 |
| `--line-strong` | `#cbc2b0` | 胶囊描边、聚焦边框 |
| `--accent` | `#7a5a34` | 棕色强调、链接、章节编号 |
| `--accent-warm` | `#9c7a4e` | 仅大号显示字/装饰 |
| `--accent-soft` | `#e7dcc8` | 棕色浅底、选中态 |
| `--accent-dark` | `#5f4526` | 主按钮 hover |
| `--ok` | `#5b7a52` | 状态点绿 |

### Rules

- 棕色是强调色，不是背景色；大面积棕色只允许出现在浅底 `--accent-soft` 或小面积选中态。
- 绿色只用于在线状态点，不做第二强调色。
- 作品预览里的终端琥珀、EEG 薄荷绿属于**预览插画内部颜色**，不能外溢到按钮、链接或正文。
- 笔记文章页有意使用另一套值：纸 `#faf7f1`、墨 `#211d19`、强调砖红 `#a84027`。不要为了“统一”把主站棕色直接写进笔记页，反之亦然；要改就两套一起评估。

## Typography

### Families

```css
--serif: Georgia, "Times New Roman", "STSong", "Source Han Serif SC",
  "Noto Serif SC", "Songti SC", "SimSun", serif;
--sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
  "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
--mono: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
```

站点不加载 Web Font。不要为了某种“品牌感”引入新字体；系统衬线 + 系统无衬线 + 系统等宽已经是这套设计的一部分。

### Hierarchy

| Role | Family | Size | Weight | Notes |
|---|---|---|---|---|
| Hero 标题 | serif | `clamp(2.4rem, 5.4vw, 4.2rem)` | 500 | 行高 1.16，字距 -0.01em |
| Hero 副文 | sans | `clamp(1rem, 1.6vw, 1.15rem)` | 400 | 行高 1.75，最多 34em |
| 章节中文 | sans | `1.05rem` | 600 | 与编号、英文标签同一基线 |
| 章节编号 | mono | `0.82rem` | 600 | 棕色，tabular-nums |
| 章节英文 | mono | `0.72rem` | 400 | 大写，字距 0.14em，ink-faint |
| 卡片标题 | serif | `1.25rem–1.3rem` | 500 | 作品卡/书卡/关于卡 |
| 弹窗标题 | serif | `clamp(1.6rem, 3vw, 2.1rem)` | 500 | 行高 1.15 |
| 正文 | sans | `0.9rem–1rem` | 400 | 行高 1.75 |
| 小型正文 | sans | `0.82rem–0.95rem` | 400 | 侧栏、卡片描述 |
| 标签/元信息 | mono | `0.68rem–0.82rem` | 400–600 | 日期、英文、计数、按钮小标签 |
| 代码/数值 | mono | 继承 | 400 | 使用 `font-variant-numeric: tabular-nums` |

### Rules

- 衬线只用于“被阅读的标题/正文”，不要用于按钮、导航、标签或元信息。
- 等宽只用于“索引性文字”：英文标签、日期、编号、计数、公式外的数字。不要把整段中文正文设成等宽。
- 英文标签统一大写；中文标签不加字距。
- 数字需要按列对齐时（表格、计数、年份）开启 `tabular-nums`。
- Hero 标题中的 `Zyz 的主页` 带 `white-space: nowrap`，避免手机上把“主页”拆成两行；改动前先看 390px。
- 不使用彩色渐变文字、描边文字、超大行距来制造“设计感”。

## Layout & Spacing

### Page Shell

- 主容器：`width: min(1200px, 92%)`，水平居中。
- 导航：吸顶，高 64px，背景 `rgba(244, 241, 236, 0.82)` + 12px 模糊，底部 1px 细线；滚过 8px 后加轻阴影。
- 页面滚动：`scroll-behavior: smooth`，`scroll-padding-top: 84px`。
- 首屏：桌面 `min-height: calc(100svh - 65px)`；文字左栏最大 `min(44%, 720px)`；动画铺满并偏右；底部一条三栏信息带，用 1px 顶线与上方分开。
- 章节：`padding: 66px 0`，顶部 1px 细线；手机 52px。
- 不使用居中大标题 + 三列 feature 图标的通用 SaaS 布局。

### Grids

- 作品区：`grid-template-columns: minmax(0, 1.7fr) minmax(280px, 1fr)`，间距 48px；右侧栏 sticky，`top: 88px`。
- 作品卡：两列，间距 20px；卡片 `aspect-ratio: 4 / 3`。
- 关于卡：三列，间距 20px。
- 笔记：书卡纵向堆叠，间距 18px；章节行是 `2.1rem / 1fr / auto` 三列。
- 笔记文章页：宽屏 `208px 目录 + 44px 间距 + 800px 正文`，总宽 `min(1052px, 94%)`；1180px 以下目录收进正文开头的折叠块。

### Spacing Scale

以 4px 为基数：4 / 8 / 12 / 16 / 24 / 32 / 48。章节级间距 66px（手机 52px）。不要随手写 13px、27px、53px 这类破坏节奏的值；现有 CSS 里的小数值只用于视觉微调，不要扩散。

## Motion

动效是“纸上的墨在动”，不是 UI 炫技。

- 首屏文字：`heroRise`，0.6–0.8s，位移 18px，按 eyebrow → title → sub → actions → aside 依次延迟 0.08–0.36s。
- 滚动渐入：`Reveal` 包装容器，透明度 0 → 1、位移 18px → 0，0.6s；触发阈值 12%，只触发一次。
- 卡片 hover：上移 4px，阴影从 `--shadow-sm` 到 `--shadow`，预览 SVG 放大 1.045；0.25–0.5s。
- 弹窗：0.28s，上移 16px + 缩放 0.98 → 1。
- 首屏粒子动画：7.2s 一个循环，GATHER → SNAP → HOLD → DIVERGE → RESET；滚出视口暂停，滚回继续。
- 宽屏动画构图：整体偏右，源节点约 48% 宽、螺旋约 69%、卡片约 91%；纵向中心落在“信息带以上”的可用区域，底部预留 150px 作为 `bottomBand`。
- 不允许滚动劫持、整屏吸附、鼠标跟随光斑、持续漂浮的装饰元素。
- `prefers-reduced-motion: reduce` 时：关闭 heroRise/reveal/hover 过渡；粒子动画停在 HOLD 或暂停，不能继续循环。

## Components

### Nav

- 左侧：衬线斜体姓名 + 等宽小字副标；右侧：导航链接 + 描边胶囊“简历 ↗”。
- 链接默认 `--ink-soft`，hover 棕色；当前区块用 `data-active="true"`，底部 1.5px 棕色线。
- 手机 860px 以下折叠为三横线菜单；展开后整行可点，Esc/点外部关闭，关闭后焦点回到按钮。
- 不要在导航里加大面积底色或彩色按钮。

### Buttons

- 胶囊形，`padding: 11px 24px`，`font-size: 0.92rem`，`font-weight: 600`。
- 主按钮：墨黑底 + 纸色字；hover 变成深棕 `--accent-dark`，上移 1px。
- 次按钮：透明底 + `--line-strong` 描边；hover 棕色描边 + `--accent-soft` 浅底。
- 小按钮（复制、章节展开）用等宽 0.7–0.76rem，胶囊描边。
- 所有按钮都必须有 `:focus-visible`；不要只靠 hover 表达可交互。

### Section Head

结构：

```text
[01] 精选作品  SELECTED WORK  ─────────────────────────  2025 — 2026
```

- 编号：mono、棕色、两位数字。
- 中文标题：sans 600，1.05rem。
- 英文标签：mono 大写，ink-faint。
- 中间一条 `flex: 1` 的 1px 细线。
- 右侧元信息：mono，ink-faint，tabular-nums。
- 这是全站最重要的“编辑式”识别元素，不要换成居中标题或大号 hero。

### Work Card

- 整张卡是 `<button>`，点击打开原生 `<dialog>` 详情。
- 预览画面铺满 4:3 卡面；底部渐变遮罩承托标题/标签/指标。
- 标题：衬线 1.3rem；类别与指标：mono 0.7rem。
- hover/focus 时右上角出现“查看 →”胶囊。
- 深色预览（terminal / EEG）用浅字 + 深遮罩；浅色预览（CPU / DL）用深字 + 浅遮罩。
- 卡片圆角 8px，描边 1px；不要加粗边框或彩色描边。

### Project Modal

- 原生 `<dialog>`，宽 `min(640px, calc(100vw - 40px))`，最大高 90vh，圆角 12px。
- 顶部 16:7 预览；内容区可滚动；关闭按钮 36px 圆形，hover 旋转 90°。
- 背景 `rgba(26, 22, 16, 0.5)` + 4px 模糊。
- 手机 640px 以下全屏：100vw × 100dvh，无圆角。
- 内容顺序固定：kicker（类别 · 指标）→ 标题 → 一句话 → 背景 → 我做了什么 → 结果 → 链接。

### Sidebar

- 三个 block：路径 / 能力 / 联系，编号 02–04。
- 时间线：左侧 1px 竖线 + 10px 圆点；当前项用棕色实心点 + `accent-soft` 光晕。
- 能力：胶囊标签；核心能力用墨黑底反白。
- 联系：邮箱用衬线斜体 + 下划线；复制按钮为小胶囊；状态用墨黑胶囊 + 绿色点。
- 侧栏在桌面 sticky，980px 以下变静态。

### Notes

- 搜索：胶囊输入框，左侧放大镜；focus 时棕色描边 + 3px `accent-soft` 光晕。
- 筛选：胶囊 chip；选中态棕色底 + 纸色字。
- 书卡：卡面 `--surface`，顶部书信息 + 1px 分隔线；章节行 hover 变 `--bg-alt`。
- 默认只展开 4 章；搜索/筛选时全部展开，避免命中项被折叠。
- 空结果用 `notes-empty`，不要留一排“0 篇”。

### Note Article Pages

- 这些是 `public/` 下的静态 HTML，不是 React 组件；共享气质，但用独立 CSS。
- 外壳：`legacy-v1.css` + `notes.css` + `book-shell.css`。
- 砖红 `#a84027` 是文章页强调色，纸底 `#faf7f1`；不要拿主站棕色直接替换。
- 文章正文约 800px；1180px 以上左侧固定书目录；以下折叠目录。
- 表格/概率/计数使用 tabular-nums；视频 transcript 用 `<details>` 折叠。

### Footer

- 1px 顶线，34px 上下内边距。
- 左侧：衬线斜体姓名 + mono 版权/技术说明；右侧：mono 链接（联系 / GitHub ↗ / 回到顶部 ↑）。
- 保持低存在感，不要做成多列大页脚。

## Responsive Behavior

| Width | Behavior |
|---|---|
| `≥ 1000px` | 首屏整屏叠层；动画偏右；底部三栏信息带；作品区左右分栏 |
| `≤ 999px` | 首屏改为“动画横幅 + 下方文字”；不再叠层 |
| `≤ 980px` | 作品区单列；侧栏取消 sticky |
| `≤ 860px` | 导航折叠为三横线；关于卡两列 |
| `≤ 640px` | 作品卡/关于卡单列；笔记工具纵向；弹窗全屏；首屏 padding 调整 |
| `≤ 560px` | 关于卡单列；首屏按钮等宽拉伸 |
| `≤ 1179px`（笔记页） | 书目录从左侧栏收进正文开头的折叠块 |

- 触屏设备（`pointer: coarse`）下，复制按钮、chip、关闭按钮、菜单按钮、搜索框最小高度 44px。
- 任何改动至少检查：1440×900、1366×768、1024×768、390×844。
- 首屏还必须检查 1432×678 这类“宽而矮”的窗口：动画第四张卡不能压到信息带横线。

## Accessibility

- 第一站是“跳到主要内容” skip link；获得焦点时从顶部滑入。
- 全站 `:focus-visible`：2px 棕色描边，offset 3px；不要移除。
- 纯装饰元素加 `aria-hidden="true"`；交互元素必须有可读的 `aria-label` 或可见文字。
- 当前导航项用 `aria-current="true"`；当前章节用 `data-active`。
- 弹窗使用原生 `<dialog>`，保留焦点限制、Esc 关闭、关闭后焦点归还；Safari 用点外关闭兜底。
- 动效尊重 `prefers-reduced-motion`；不要用动画承载唯一信息。
- 颜色不能是唯一状态信号：选中 chip 同时有底色和 `aria-pressed`，当前时间线同时有实心点和位置。
- 小字优先用 `--ink-faint`；棕色只用于短标签/链接，不用于长正文。

## Do's and Don'ts

### Do

- 先复用 `:root` token，再考虑新颜色。
- 用 1px 细线、留白、字重和字号建立层级。
- 中文为主，英文标签大写，数字用 mono + tabular-nums。
- 内容改动优先改 `src/data/site.tsx` 或 `public/notes.json`，不要在组件里硬编码。
- 尊重两套纸色：主站暖纸 + 棕，文章页浅纸 + 砖红。
- 动画保持在右侧；文字在左侧安全区；底部信息带预留空间。
- 所有指标、日期、荣誉、项目结果必须来自真实记录。
- 改动视觉 token 时，同步更新本文件。

### Don't

- 不要引入紫色/蓝色渐变、玻璃拟态、彩色光晕、霓虹描边。
- 不要把卡片圆角加到 16–24px，或给卡片加厚重投影。
- 不要把衬线用于按钮/导航/标签，也不要把整段正文设成等宽。
- 不要把动画螺旋或卡片放到左侧文字下面。
- 不要做滚动吸附、滚动劫持、鼠标跟随光斑。
- 不要直接套用某个品牌（Anthropic/OpenAI 等）的 `DESIGN.md`；可以参考结构，但 token 必须来自本文件。
- 不要让笔记页和主站的强调色互相污染。
- 不要编造“提升 X%”“服务 Y 用户”这类无出处的指标。
- 不要用 emoji 或营销式感叹句替代具体信息。

## Agent Prompt Guide

### 文件地图

| 想改什么 | 改哪里 |
|---|---|
| 首屏文案、按钮、关注/现在/荣誉 | `src/data/site.tsx` 的 `hero` / `focus` |
| 项目列表、详情、指标 | `src/data/site.tsx` 的 `projects` |
| 时间线、能力、联系方式 | `src/data/site.tsx` 的 `timeline` / `capabilities` / `contact` |
| 笔记书目与章节 | `public/notes.json` + 对应静态 HTML |
| 全站颜色/字体/间距/组件样式 | `src/styles/global.css` |
| 首屏粒子动画 | `public/lab/keep-learning.html` |
| 文章页外壳 | `public/legacy-v1.css` / `public/notes.css` / `public/book-shell.css` |
| 简历页 | `resume.html` / `resume-en.html` / `resume.css`（独立体系，不归本文件管） |

### 常用命令

```bash
npm run dev
npm run build
```

`npm run build` 会同时构建主站、简历、笔记页、sitemap、feed 和内联资源。新增依赖前先征得同意。

### 改首屏动画时

- 保持 iframe 的 `embed=1&layout=hero` 入口；不要恢复 HUD、背景纸或指针/键盘全局事件。
- 左侧文字安全区：`max-width: min(44%, 720px)`；动画源节点约在 48% 宽，卡片约在 91% 宽。
- 纵向中心必须落在信息带以上的可用区域（`bottomBand = 150`），不是整块 Hero 的中点。
- 滚出视口要暂停，滚回要继续；`prefers-reduced-motion` 下停在 HOLD。
- 改完至少看 1440×900、1024×768、1432×678、390×844。

### 验收清单

- [ ] `npm run build` 通过。
- [ ] 1440×900、1366×768、1024×768、390×844 首屏不裁切、不重叠。
- [ ] 1432×678 下第四张动画卡与信息带横线有间距。
- [ ] 键盘 Tab 能走完导航 → 首屏按钮 → 作品卡 → 弹窗关闭 → 页脚。
- [ ] 弹窗 Esc 可关，关闭后焦点回到触发卡片。
- [ ] `prefers-reduced-motion` 下没有持续动画。
- [ ] 新增文案没有编造指标、日期或荣誉。
- [ ] 如果改了 token，`DESIGN.md` 与 `global.css` 一致。

## Maintenance

- `DESIGN.md` 记录“意图和约束”，`global.css` 记录“最终数值”。两者冲突时，以代码为准，并在同一次改动里修正文档。
- 主站与笔记文章页是两套外壳：共享气质，不共享全部 token。改一套之前先确认另一套是否需要同步。
- 如果未来加暗色模式，不要逐条覆盖颜色；先定义完整的纸/墨/线/强调四组暗色 token，再统一替换。
