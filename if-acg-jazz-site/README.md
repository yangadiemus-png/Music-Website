# If? ACG in Jazz

**[English](#english) | [中文](#中文)**

> *What if your favorite anime and game songs had been written for a smoky jazz club?*
> *如果你喜欢的动漫和游戏歌曲，原本就是为深夜爵士酒吧而写的呢？*

🎷 **Live site / 在线访问：** https://music-website-a13.pages.dev/

---

<a id="english"></a>

## English

**If? ACG in Jazz** is a personal music showcase for my own jazz arrangements of ACG (Anime, Comic & Game) songs. It's a dark, sci‑fi style listening room: you browse songs by album, play them in the browser, read the story behind each arrangement, and read everything in English or Chinese.

I built it as the final project for my web design course, working with Claude Code as my coding agent. The whole process is recorded in [`PROMPT_LOG.md`](PROMPT_LOG.md), and [`FEATURES.md`](FEATURES.md) lists each finished component.

### Project Summary

|                |                                                                     |
| -------------- | ------------------------------------------------------------------- |
| **Type**       | Original idea / personal portfolio (music)                          |
| **Audience**   | Friends, ACG fans and jazz listeners                                |
| **Stack**      | HTML5, CSS3 (Flexbox + Grid, custom properties), vanilla JavaScript |
| **Hosting**    | Cloudflare Pages (main, deployed from GitHub)                       |
| **Pages**      | 1–3 (within the assignment limit)                                   |
| **Built with** | Claude Code (vibe coded)                                            |

### Design Decisions
- **Color:** The base is near‑black (`#050505`) so the cover art and accent color stand out. Purple is the default accent, and a theme switcher offers other accent palettes. All accents are tuned to keep text readable on black.
- **Typography:** A display face for headings gives the sci‑fi mood. Body text uses a clean, highly readable font, with Chinese fallbacks so bilingual text keeps the same rhythm.
- **Layout:** Albums sit in a CSS Grid that reflows by screen width. The nav bar and player controls use Flexbox.
- **Visual identity:** An animated planet in the hero section ties together "space" and "late‑night jazz."

### Getting Started

#### View it online
Open **https://music-website-a13.pages.dev/** in any modern browser, on desktop or mobile.

#### Run it locally
No build step and no dependencies.

```bash
git clone https://github.com/<your-username>/Music-Website.git
cd Music-Website
# Option A: just open the file
open index.html            # macOS  (or double-click it)
# Option B: serve it (recommended, so audio loads reliably)
python3 -m http.server 8000
# then visit http://localhost:8000
```

#### Add a new song
1. Put the audio file (`.mp3` or `.wav`) and its cover image in the project's audio/image folders.
2. Add an entry to the song data with the title, album, source anime/game, file path, and English/Chinese "About" text.
3. Commit and push. Cloudflare Pages redeploys on its own.

#### Deploy
- **Cloudflare Pages:** connect the GitHub repo `Music-Website`. Use no build command and set the output directory to `/`.
- **EdgeOne Pages (China mirror):** upload the same folder to Tencent EdgeOne Pages.

### Full Feature List

- ✅ **Album‑based library**: songs are grouped into albums and shown as a responsive card grid
- ✅ **In‑browser audio player**: play/pause, seek bar, and time display, with MP3 and WAV support
- ✅ **Per‑song About section**: the original source and the story behind each jazz arrangement
- ✅ **Bilingual interface (EN / 中文)**: one toggle switches all the UI text and song notes
- ✅ **Color theme switcher**: purple is the default, and other accent themes are available; the whole site recolors through CSS custom properties
- ✅ **Dark sci‑fi aesthetic**: a near‑black base, glow accents, and an animated planet hero
- ✅ **Responsive design**: the layout reflows for phone, tablet, and desktop
- ✅ **Public, shareable link**: anyone with the URL can listen, and no login is needed
- ✅ **Multi‑host deployment**: Cloudflare Pages plus an EdgeOne Pages mirror for China
- ✅ **Version control**: the source is committed to GitHub (bonus criterion)

See [`FEATURES.md`](FEATURES.md) for how each feature works.

### Project Structure

```
Music-Website/
├── index.html        # Main page
├── css/              # Styles, theme variables, media queries
├── js/               # Player, language toggle, theme switcher, song data
├── audio/            # Song files (.mp3 / .wav)
├── images/           # Album covers & visuals
├── PROMPT_LOG.md     # Every prompt given to the coding agent + results
├── FEATURES.md       # Completed components checklist
└── README.md         # This file
```

### Rubric Checklist

| Criterion | Where it's addressed |
|---|---|
| Harmonious colors (1) | Black base with one accent color at a time, via the theme switcher |
| Layout & composition (1) | Grid album cards, Flexbox nav and player, clear visual hierarchy |
| Typography (2) | A display font paired with a body font, plus bilingual font fallbacks |
| Real, relevant content (2) | My own jazz arrangements with real "About" notes |
| Responsive design (1) | Media queries and fluid grid; tested on mobile |
| Polished presentation (1) | A consistent sci‑fi theme and animations |
| Clean code (1) | Separate HTML/CSS/JS files, CSS variables, commented sections |
| Published online (1) | https://music-website-a13.pages.dev/ |
| **Bonus:** GitHub | `Music-Website` repository |

### Credits

- Arrangements and recordings: **Pollaris**
- The original songs belong to their respective anime and game rights holders. These covers are non‑commercial fan arrangements.
- Built with assistance from Claude Code (Anthropic).

---

<a id="中文"></a>

## 中文

**If? ACG in Jazz** 是我的个人音乐展示网站，收录我用爵士风格重新编曲的 ACG（动画、漫画、游戏）歌曲。网站是一间深色科幻风的"试听室"：可以按专辑浏览歌曲、在浏览器里直接播放、阅读每首编曲背后的故事，全站内容都有中英文两种版本。

这是我网页设计课程的期末项目，用 Claude Code 作为编程助手完成。整个开发过程记录在 [`PROMPT_LOG.md`](PROMPT_LOG.md)，已完成的各个组件列在 [`FEATURES.md`](FEATURES.md)。

### 项目概览

|          |                                                    |
| -------- | -------------------------------------------------- |
| **类型**   | 原创项目 / 个人作品集（音乐）                                   |
| **目标受众** | 朋友、ACG 爱好者和爵士乐听众                                   |
| **技术栈**  | HTML5、CSS3（Flexbox + Grid、CSS 自定义属性）、原生 JavaScript |
| **部署**   | Cloudflare Pages（主站，从 GitHub 自动部署）                 |
| **页数**   | 1–3 页（符合作业要求）                                      |
| **开发方式** | Claude Code（Vibe Coding）                           |

### 设计思路
- **配色：** 以接近纯黑的 `#050505` 为底色，让封面和强调色更醒目。默认强调色是紫色，主题切换器还提供其他配色，每种配色都保证文字在黑底上清晰可读。
- **字体：** 标题用展示型字体营造科幻感，正文用简洁易读的字体，并设置中文后备字体，让中英文排版节奏一致。
- **布局：** 专辑卡片用 CSS Grid 排列，会随屏幕宽度自动调整；导航栏和播放器控件用 Flexbox。
- **视觉标识：** 首屏的动态星球把"宇宙"和"深夜爵士"两个意象连在一起。

### 快速开始

#### 在线访问
用任意现代浏览器（电脑或手机）打开 **https://music-website-a13.pages.dev/** 。

#### 本地运行
无需构建，无需安装依赖。

```bash
git clone https://github.com/<your-username>/Music-Website.git
cd Music-Website
# 方法 A：直接打开文件
open index.html            # macOS（或直接双击文件）
# 方法 B：启动本地服务器（推荐，音频加载更稳定）
python3 -m http.server 8000
# 然后访问 http://localhost:8000
```

#### 添加新歌曲
1. 把音频文件（`.mp3` 或 `.wav`）和封面图片放进项目的音频 / 图片文件夹。
2. 在歌曲数据中新增一条，包括歌名、专辑、原作出处（动画 / 游戏）、文件路径和中英文"关于"介绍。
3. 提交并推送，Cloudflare Pages 会自动重新部署。

#### 部署
- **Cloudflare Pages：** 连接 GitHub 仓库 `Music-Website`，不填构建命令，输出目录设为 `/`。
- **EdgeOne Pages（中国大陆镜像）：** 把同一个文件夹上传到腾讯 EdgeOne Pages。

### 完整功能列表

- ✅ **专辑曲库**：歌曲按专辑分组，以响应式卡片网格展示
- ✅ **网页音频播放器**：播放 / 暂停、进度条、时间显示，支持 MP3 和 WAV
- ✅ **歌曲介绍**：每首歌都有原作出处和爵士编曲背后的故事
- ✅ **中英双语界面**：一键切换全部界面文字和歌曲介绍
- ✅ **主题配色切换**：默认紫色，还有其他强调色可选，通过 CSS 自定义属性让全站同步变色
- ✅ **深色科幻风格**：近黑底色、发光效果、动态星球首屏
- ✅ **响应式设计**：布局适配手机、平板和电脑
- ✅ **公开分享链接**：任何人打开链接即可收听，无需登录
- ✅ **多平台部署**：Cloudflare Pages 主站，加上面向中国大陆的 EdgeOne Pages 镜像
- ✅ **版本控制**：源代码已提交到 GitHub（加分项）

各功能的实现方式详见 [`FEATURES.md`](FEATURES.md)。

### 项目结构

```
Music-Website/
├── index.html        # 主页面
├── css/              # 样式、主题变量、媒体查询
├── js/               # 播放器、语言切换、主题切换、歌曲数据
├── audio/            # 歌曲文件（.mp3 / .wav）
├── images/           # 专辑封面和视觉素材
├── PROMPT_LOG.md     # 给编程助手的每条提示词及完成内容
├── FEATURES.md       # 已完成组件清单
└── README.md         # 本文件
```

### 评分标准对照

| 评分项 | 对应实现 |
|---|---|
| 配色和谐（1 分） | 黑色底色，每次只用一种强调色，可通过主题切换器更换 |
| 布局与构图（1 分） | Grid 专辑卡片、Flexbox 导航栏和播放器，视觉层次清晰 |
| 字体排版（2 分） | 展示字体搭配正文字体，并设置中英文后备字体 |
| 真实相关的内容（2 分） | 我自己的爵士编曲作品，配有真实的"关于"介绍 |
| 响应式设计（1 分） | 媒体查询加弹性网格，已在手机上测试 |
| 精致专业的呈现（1 分） | 统一的科幻主题和动画效果 |
| 代码整洁（1 分） | HTML / CSS / JS 分文件，使用 CSS 变量，分段注释 |
| 已发布上线（1 分） | https://music-website-a13.pages.dev/ |
| **加分项：** GitHub | `Music-Website` 仓库 |

### 致谢

- 编曲与录音：**Pollaris**
- 原曲版权归各动画和游戏的版权方所有，本站翻奏均为非商业性质的同人编曲。
- 网站在 Claude Code（Anthropic）的协助下完成。
