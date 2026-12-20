# If? ACG in Jazz

**[English](#english) | [中文](#中文)**

> *What if your favorite anime and game songs had been written for a smoky jazz club?*
> *如果你喜欢的动漫和游戏歌曲，原本就是为深夜爵士酒吧而写的呢？*

🎷 **Live site / 在线访问：** https://music-website-a13.pages.dev/

---

<a id="english"></a>

## English

**If? ACG in Jazz** is a personal music showcase for my own jazz arrangements of ACG (Anime, Comic & Game) songs. It's a dark, sci‑fi style listening room: you browse songs by album, play them in the browser, read the story behind each arrangement, watch the MVs, explore the artwork in the gallery, and read everything in English or Chinese.

I built it as the final project for my web design course, working with Claude Code as my coding agent. The whole process is recorded in [`PROMPT_LOG.md`](PROMPT_LOG.md), [`FEATURES.md`](FEATURES.md) lists each finished component, and [`SITE_ARCHITECTURE.md`](SITE_ARCHITECTURE.md) explains how the files and data fit together.

### Project Summary

|                |                                                                     |
| -------------- | ------------------------------------------------------------------- |
| **Type**       | Original idea / personal portfolio (music)                          |
| **Audience**   | Friends, ACG fans and jazz listeners                                |
| **Stack**      | HTML5, CSS3 (Flexbox + Grid, custom properties), vanilla JavaScript |
| **Hosting**    | Cloudflare Pages (deployed automatically from GitHub)               |
| **Pages**      | Single‑page app with hash routes (Discover, Albums, Gallery, Search, Liked, About) |
| **Built with** | Claude Code (vibe coded)                                            |
| **Artwork**    | MV images generated with ComfyUI + Krea 2                           |

### Design Decisions
- **Color:** The base is near‑black (`#050505`) so the cover art and accent color stand out. Black & gold is the default; visitors can switch to black & silver, light gold, light silver, or pick any custom accent color. All accents are tuned to keep text readable.
- **Typography:** Michroma for display headings gives the sci‑fi mood, Manrope for body text, and JetBrains Mono for numbers and times. Chinese fallbacks keep bilingual text on the same rhythm. Fonts load without blocking, so the site still works where Google Fonts is unreachable.
- **Layout:** Album cards and the gallery use CSS Grid that reflows by screen width; the nav, player and controls use Flexbox. Vertical side rails and numbered sections give the "control panel" feel.
- **Visual identity:** An animated planet in the hero and a slowly moving wireframe background tie together "deep space" and "late‑night jazz."
- **Cinematic artwork:** The MV art is 16:9, so the gallery uses a large hero image and a 16:9 grid, and the slideshow shows each still as a static frame, switching with a dip to black like a film edit.

### Getting Started

#### View it online
Open **https://music-website-a13.pages.dev/** in any modern browser, on desktop or mobile.

#### Run it locally
No build step and no dependencies are needed to run the site.

```bash
git clone https://github.com/yangadiemus-png/Music-Website.git
cd Music-Website/if-acg-jazz-site
python3 -m http.server 8000
# then visit http://localhost:8000
```

#### Add or edit songs (the Studio)
1. Open `index.html#studio` in Chrome or Edge and click **Open site folder** (choose the `if-acg-jazz-site` folder).
2. Add an album or song: title, original anime/game, audio (MP3 recommended), lyrics (plain or timed LRC), tags, and English/Chinese "About" text.
3. Optional per song: **song images** (several; the first is the song's own cover), a **Bilibili MV link**, an **MV cover**, and **search keywords**.
4. Use the **Art Gallery** panel to hide images, choose the hero image, or upload standalone artworks.
5. Click **Save to folder**. The Studio writes files into `media/` and the song info into `library.js`; it never changes the page's code.
6. Commit and push in GitHub Desktop. Cloudflare Pages redeploys on its own.

#### Deploy
- **Cloudflare Pages:** connect the GitHub repo `Music-Website`, leave the build command empty, and set the output directory to `if-acg-jazz-site`.

### Full Feature List

- ✅ **Album‑based library**: songs grouped into albums, shown as a responsive card grid and a scrolling album rail
- ✅ **In‑browser audio player**: play/pause, seek, shuffle, repeat, queue, volume, and lock‑screen controls
- ✅ **Now Playing view**: a spinning vinyl, synced lyrics (LRC), and song notes
- ✅ **Song details**: original source, credits, tags, and the story behind each arrangement
- ✅ **MV embeds**: Bilibili MVs play inside the song page, and the site audio pauses automatically
- ✅ **Song images**: several images per song, a thumbnail strip, and a full‑screen viewer
- ✅ **Art Gallery**: a hero image and 16:9 grid of the MV artwork, with play / MV links for each image
- ✅ **Slideshow mode**: full‑screen stills with a dip‑to‑black transition, following the music song by song and looping
- ✅ **Search**: titles, original works, artists, albums, tags, keywords and lyrics
- ✅ **Tags & Liked**: quick‑jump tags (Band / Anime / Games) and a Liked list saved on the device
- ✅ **Bilingual interface (EN / 中文)**: one toggle switches all UI text and song notes
- ✅ **Themes & visitor settings**: four preset themes plus a custom accent color, motion on/off, text size, auto‑next
- ✅ **Studio editor**: add and edit everything in the browser, then save straight into the site folder
- ✅ **Responsive design**: layouts for phone, tablet and desktop
- ✅ **Public, shareable links**: every song, tag and search has its own URL
- ✅ **Version control**: the source is committed to GitHub (bonus criterion)

See [`FEATURES.md`](FEATURES.md) for how each feature works.

### Project Structure

```
Music-Website/
├── if-acg-jazz-site/        # The published site (Cloudflare output directory)
│   ├── index.html           # Page shell (loads the files below)
│   ├── app.css              # Styles, theme variables, media queries
│   ├── app.js               # Player, views, gallery, slideshow, search, Studio
│   ├── library.js           # ALL content: albums, tracks, lyrics, gallery, site text (written by the Studio)
│   ├── studio.html          # Shortcut to index.html#studio
│   ├── media/audio/         # Song files (.mp3)
│   ├── media/covers/        # Album covers, song images, MV covers, gallery art
│   ├── media/thumbs/        # Small previews for the gallery
│   ├── README.md · FEATURES.md · SITE_ARCHITECTURE.md · PROMPT_LOG.md
└── source/                  # Source code (not served)
    ├── src/                 # app.js, app.css, editor.js, convert.js, zip.js
    ├── planet.svg.txt       # Hero planet artwork
    └── build.py             # Builds app.js / app.css / index.html into the site folder
```

### Rubric Checklist

| Criterion | Where it's addressed |
|---|---|
| Harmonious colors (1) | Black base with one accent color at a time; four preset themes plus a custom color |
| Layout & composition (1) | Grid album cards and gallery, Flexbox nav and player, clear visual hierarchy |
| Typography (2) | Display + body + mono fonts, with bilingual fallbacks |
| Real, relevant content (2) | My own jazz arrangements, lyrics, notes and MV artwork |
| Responsive design (1) | Media queries and fluid grids; tested on mobile |
| Polished presentation (1) | Consistent sci‑fi theme, animations, cinematic slideshow |
| Clean code (1) | Separate HTML/CSS/JS files, CSS variables, commented sections, data kept apart from code |
| Published online (1) | https://music-website-a13.pages.dev/ |
| **Bonus:** GitHub | `Music-Website` repository |

### Credits

- Arrangements and recordings: **Pollaris**
- MV artwork: **Pollaris**, generated with **ComfyUI + Krea 2**
- The original songs and characters belong to their respective anime and game rights holders. These covers and artworks are non‑commercial fan works.
- Album covers are official artwork and are not shown in the gallery.
- Built with assistance from Claude Code (Anthropic).

---

<a id="中文"></a>

## 中文

**If? ACG in Jazz** 是我的个人音乐展示网站，收录我用爵士风格重新编曲的 ACG（动画、漫画、游戏）歌曲。网站是一间深色科幻风的"试听室"：可以按专辑浏览歌曲、在浏览器里直接播放、阅读每首编曲背后的故事、观看 MV、在画廊里欣赏作品，全站内容都有中英文两种版本。

这是我网页设计课程的期末项目，用 Claude Code 作为编程助手完成。整个开发过程记录在 [`PROMPT_LOG.md`](PROMPT_LOG.md)，已完成的各个组件列在 [`FEATURES.md`](FEATURES.md)，文件和数据的组织方式写在 [`SITE_ARCHITECTURE.md`](SITE_ARCHITECTURE.md)。

### 项目概览

|          |                                                    |
| -------- | -------------------------------------------------- |
| **类型**   | 原创项目 / 个人作品集（音乐）                                   |
| **目标受众** | 朋友、ACG 爱好者和爵士乐听众                                   |
| **技术栈**  | HTML5、CSS3（Flexbox + Grid、CSS 自定义属性）、原生 JavaScript |
| **部署**   | Cloudflare Pages（从 GitHub 自动部署）                     |
| **页面**   | 单页应用，用网址 # 切换页面（发现、专辑、画廊、搜索、喜欢、关于）            |
| **开发方式** | Claude Code（Vibe Coding）                           |
| **图片**   | MV 图片使用 ComfyUI + Krea 2 生成                          |

### 设计思路
- **配色：** 以接近纯黑的 `#050505` 为底色，让封面和强调色更醒目。默认是黑金配色，访客还可以切换黑银、浅金、浅银，或自选任意强调色。每种配色都保证文字清晰可读。
- **字体：** 标题用 Michroma 营造科幻感，正文用 Manrope，数字和时间用 JetBrains Mono，并设置中文后备字体，让中英文排版节奏一致。字体不阻塞加载，即使访问不了 Google Fonts，网站也能正常使用。
- **布局：** 专辑卡片和画廊用 CSS Grid 排列，会随屏幕宽度自动调整；导航栏、播放器和控件用 Flexbox。两侧的竖排导航和带编号的区块营造"控制台"的感觉。
- **视觉标识：** 首屏的动态星球和缓慢流动的线框背景，把"深空"和"深夜爵士"两个意象连在一起。
- **电影感画面：** MV 图片都是 16:9，所以画廊用大首图加 16:9 网格，放映模式用静态画面展示，并像剪辑一样以浸入颜色叠化（先变黑再显示下一张）切换。

### 快速开始

#### 在线访问
用任意现代浏览器（电脑或手机）打开 **https://music-website-a13.pages.dev/** 。

#### 本地运行
运行网站无需构建，也无需安装依赖。

```bash
git clone https://github.com/yangadiemus-png/Music-Website.git
cd Music-Website/if-acg-jazz-site
python3 -m http.server 8000
# 然后访问 http://localhost:8000
```

#### 添加或编辑歌曲（工作室）
1. 用 Chrome 或 Edge 打开 `index.html#studio`，点击 **Open site folder**（选择 `if-acg-jazz-site` 文件夹）。
2. 添加专辑或歌曲：歌名、原作（动画 / 游戏）、音频（推荐 MP3）、歌词（普通文字或带时间轴的 LRC）、标签和中英文"关于"介绍。
3. 每首歌还可以选填：**单曲图片**（可多张，第一张是这首歌的封面）、**B 站 MV 链接**、**MV 封面**和**搜索关键词**。
4. 在 **Art Gallery 画廊** 面板里隐藏图片、选择首图，或上传独立作品。
5. 点击 **Save to folder**。工作室会把文件写入 `media/`，曲目信息写入 `library.js`，不会改动网站代码。
6. 在 GitHub Desktop 提交并推送，Cloudflare Pages 会自动重新部署。

#### 部署
- **Cloudflare Pages：** 连接 GitHub 仓库 `Music-Website`，不填构建命令，输出目录设为 `if-acg-jazz-site`。

### 完整功能列表

- ✅ **专辑曲库**：歌曲按专辑分组，以响应式卡片网格和横向专辑栏展示
- ✅ **网页音频播放器**：播放 / 暂停、进度条、随机、循环、播放队列、音量，以及手机锁屏控制
- ✅ **全屏播放页**：旋转的唱片、同步滚动的歌词（LRC）和歌曲介绍
- ✅ **歌曲详情**：原作出处、制作人员、标签和编曲背后的故事
- ✅ **MV 嵌入**：B 站 MV 直接在歌曲页里播放，网站音乐会自动暂停
- ✅ **单曲图片**：每首歌可放多张图，有缩略图切换和全屏看图
- ✅ **画廊**：MV 画面以大首图加 16:9 网格展示，每张图都能直接播放对应歌曲或观看 MV
- ✅ **放映模式**：全屏静态画面，以浸入颜色叠化（先变黑再显示下一张）转场，跟随音乐一首接一首循环播放
- ✅ **搜索**：可搜歌名、原作、歌手、专辑、标签、关键词和歌词
- ✅ **标签与喜欢**：快速跳转标签（Band / Anime / Games）和保存在本设备上的"喜欢"列表
- ✅ **中英双语界面**：一键切换全部界面文字和歌曲介绍
- ✅ **主题与访客设置**：四种预设配色加自定义强调色、背景动效开关、文字大小、自动播放下一首
- ✅ **工作室编辑器**：在浏览器里添加和修改所有内容，直接保存到网站文件夹
- ✅ **响应式设计**：布局适配手机、平板和电脑
- ✅ **公开分享链接**：每首歌、每个标签、每次搜索都有自己的网址
- ✅ **版本控制**：源代码已提交到 GitHub（加分项）

各功能的实现方式详见 [`FEATURES.md`](FEATURES.md)。

### 项目结构

```
Music-Website/
├── if-acg-jazz-site/        # 发布的网站（Cloudflare 输出目录）
│   ├── index.html           # 页面外壳（加载下面的文件）
│   ├── app.css              # 样式、主题变量、媒体查询
│   ├── app.js               # 播放器、各页面、画廊、放映模式、搜索、工作室
│   ├── library.js           # 全部内容：专辑、曲目、歌词、画廊、网站文字（由工作室写入）
│   ├── studio.html          # index.html#studio 的快捷入口
│   ├── media/audio/         # 歌曲文件（.mp3）
│   ├── media/covers/        # 专辑封面、单曲图片、MV 封面、画廊作品
│   ├── media/thumbs/        # 画廊用的缩略图
│   ├── README.md · FEATURES.md · SITE_ARCHITECTURE.md · PROMPT_LOG.md
└── source/                  # 源代码（不对外发布）
    ├── src/                 # app.js、app.css、editor.js、convert.js、zip.js
    ├── planet.svg.txt       # 首屏星球图形
    └── build.py             # 把源代码构建成网站文件夹里的 app.js / app.css / index.html
```

### 评分标准对照

| 评分项 | 对应实现 |
|---|---|
| 配色和谐（1 分） | 黑色底色，每次只用一种强调色；四种预设配色加自定义颜色 |
| 布局与构图（1 分） | Grid 专辑卡片和画廊、Flexbox 导航栏和播放器，视觉层次清晰 |
| 字体排版（2 分） | 展示字体、正文字体和等宽字体搭配，并设置中英文后备字体 |
| 真实相关的内容（2 分） | 我自己的爵士编曲、歌词、介绍和 MV 画面 |
| 响应式设计（1 分） | 媒体查询加弹性网格，已在手机上测试 |
| 精致专业的呈现（1 分） | 统一的科幻主题、动画效果和电影感放映模式 |
| 代码整洁（1 分） | HTML / CSS / JS 分文件，使用 CSS 变量，分段注释，内容数据与代码分离 |
| 已发布上线（1 分） | https://music-website-a13.pages.dev/ |
| **加分项：** GitHub | `Music-Website` 仓库 |

### 致谢

- 编曲与录音：**Pollaris**
- MV 画面：**Pollaris**，使用 **ComfyUI + Krea 2** 生成
- 原曲及角色版权归各动画和游戏的版权方所有，本站翻奏与图片均为非商业性质的同人作品。
- 专辑封面为官方图片，不在画廊中展示。
- 网站在 Claude Code（Anthropic）的协助下完成。
