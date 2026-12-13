# FEATURES — If? ACG in Jazz

**[English](#english) | [中文](#中文)**

---

<a id="english"></a>

## English

A checklist of completed components, with a short note on how each one works.

### ✅ Page Structure & Navigation
A single‑page layout built from semantic HTML (`header`, `nav`, `main`, `section`, `footer`). The fixed nav bar is laid out with Flexbox, and its links scroll smoothly to each section.

### ✅ Dark Sci‑Fi Theme
The base background is `#050505`, which `<meta name="theme-color">` also uses, so the browser bar on phones matches. Accents get soft glows from `box-shadow`/`text-shadow`, which gives the "control panel in space" feel.

### ✅ Animated Planet Hero
The hero visual is a planet animated with CSS. I tried a saxophone + guitar visual, but it didn't fit the mood as well, so I went back to the planet.

### ✅ Color Theme Switcher
All colors are CSS custom properties (for example `--accent`) defined on `:root`. Picking a theme swaps a class or data attribute on `<html>`, which redefines those variables, so the whole site recolors at once with no reload. Purple is the default.

### ✅ Album Library (Grid)
Songs are grouped into albums. The album and song cards use CSS Grid (`repeat(auto-fill, minmax(...))`), so the number of columns adjusts to the screen width.

### ✅ Audio Player
Built on the HTML5 `<audio>` element and controlled by JavaScript. It has play/pause, a seek/progress bar, and current/total time. It supports `.mp3` and `.wav`. Starting one song pauses whatever else is playing.

### ✅ Per‑Song "About" Section
Each song has a details panel with the original anime/game source and notes on the jazz arrangement, in both languages.

### ✅ Bilingual Toggle (EN / 中文)
UI strings and song notes are stored in both languages. The toggle swaps the visible text and updates `<html lang>`. Chinese font fallbacks keep the mixed‑script typography even.

### ✅ Responsive Design
Media queries change the nav, the grid columns, the player size, and the type scale for phone, tablet, and desktop. The viewport meta tag is set for mobile scaling.

### ✅ Deployment
- **Cloudflare Pages:** auto‑deploys from the GitHub repo `Music-Website` → https://music-website-a13.pages.dev/


### ✅ Version Control (Bonus)
The source code is committed to the GitHub repository `Music-Website`.

### ✅ Documentation
`PROMPT_LOG.md`, `FEATURES.md`, and `README.md` are written as the assignment requires.

---

<a id="中文"></a>

## 中文

已完成组件清单，每项附简短的实现说明。

### ✅ 页面结构与导航
单页布局，使用语义化 HTML（`header`、`nav`、`main`、`section`、`footer`）。固定导航栏用 Flexbox 排版，点击链接会平滑滚动到对应区块。

### ✅ 深色科幻主题
底色为 `#050505`，`<meta name="theme-color">` 也设成同一颜色，所以手机浏览器的地址栏会和页面融为一体。强调元素用 `box-shadow` / `text-shadow` 加上柔和的发光效果，营造"太空控制台"的感觉。

### ✅ 动态星球首屏
首屏视觉是一颗用 CSS 实现动画的星球。我曾尝试换成萨克斯 + 吉他的画面，但它和整体氛围不够契合，所以最后换回了星球。

### ✅ 主题配色切换
所有颜色都定义为 `:root` 上的 CSS 自定义属性（例如 `--accent`）。选择主题时，会在 `<html>` 上切换 class 或 data 属性，重新定义这些变量，全站无需刷新即可同步变色。默认是紫色。

### ✅ 专辑曲库（Grid）
歌曲按专辑分组。专辑和歌曲卡片用 CSS Grid（`repeat(auto-fill, minmax(...))`）排列，列数会随屏幕宽度自动调整。

### ✅ 音频播放器
基于 HTML5 `<audio>` 元素，由 JavaScript 控制。具备播放 / 暂停、进度条、当前时间 / 总时长显示，支持 `.mp3` 和 `.wav`。播放一首歌时，其他正在播放的歌曲会自动暂停。

### ✅ 歌曲"关于"介绍
每首歌都有详情面板，写明原作出处（动画 / 游戏）以及爵士编曲的思路，中英文都有。

### ✅ 中英双语切换（EN / 中文）
界面文字和歌曲介绍都存有中英两种版本。切换按钮会替换页面上显示的文字，并更新 `<html lang>`。中文后备字体保证中英混排时版面协调。

### ✅ 响应式设计
媒体查询会针对手机、平板和电脑调整导航栏、网格列数、播放器尺寸和字号。已设置 viewport meta 标签，确保移动端正确缩放。

### ✅ 部署
- **Cloudflare Pages：** 从 GitHub 仓库 `Music-Website` 自动部署 → https://music-website-a13.pages.dev/


### ✅ 版本控制（加分项）
源代码已提交到 GitHub 仓库 `Music-Website`。

### ✅ 项目文档
按作业要求编写了 `PROMPT_LOG.md`、`FEATURES.md` 和 `README.md`。
