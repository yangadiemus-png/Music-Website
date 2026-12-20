# FEATURES — If? ACG in Jazz

**[English](#english) | [中文](#中文)**

---

<a id="english"></a>

## English

A checklist of completed components, with a short note on how each one works.

### ✅ Page Structure & Navigation
A single‑page app built from semantic HTML (`header`, `nav`, `main`, `section`, `footer`). Each view has its own hash route (`#home`, `#albums`, `#album-…`, `#song-…`, `#gallery`, `#search-…`, `#tag-…`, `#liked`, `#about`), so the back button works and any page can be shared by link. Desktop uses vertical side rails; phones get a bottom tab bar.

### ✅ Dark Sci‑Fi Theme
The base background is `#050505`, which `<meta name="theme-color">` also uses, so the browser bar on phones matches. Accents get soft glows from `box-shadow`/`text-shadow`, and a slowly moving wireframe mesh is drawn on a `<canvas>` behind the page.

### ✅ Animated Planet Hero
The hero visual is an animated SVG planet. I tried a saxophone + guitar visual, but it didn't fit the mood as well, so I went back to the planet.

### ✅ Color Themes & Visitor Settings
All colors are CSS custom properties defined on `:root`. Black & gold is the default; black & silver, light gold and light silver are also available, and the Custom theme builds a full palette from any accent color the visitor picks. A settings panel also controls language, background motion, text size and auto‑next. Choices are saved in `localStorage` on the visitor's device.

### ✅ Album Library
Songs are grouped into albums. Album cards use CSS Grid (`repeat(auto-fill, minmax(...))`), so the number of columns adjusts to the screen width. The home page also has a horizontal album rail with arrow buttons, drag‑to‑scroll and a progress bar.

### ✅ Audio Player
Built on the HTML5 `<audio>` element and controlled by JavaScript: play/pause, seek, shuffle, repeat (all / one / off), a play queue, and volume. The Media Session API shows the song and cover on the phone's lock screen. If iPhone Safari can't stream a file directly, the player downloads it and plays it from a local blob instead.

### ✅ Now Playing View
Tapping the player opens a full‑screen view with a spinning vinyl (the song's cover as its label) and two tabs. **Lyrics** scroll in sync when they use LRC timestamps, and clicking a line jumps to it. **About** shows the song notes and credits.

### ✅ Song Details
Clicking a song opens a side panel with its original source, original artist, album, duration, tags, notes and credits, in both languages.

### ✅ MV Embeds (Bilibili)
Each song can have a Bilibili MV. The Studio accepts any video link and extracts the BV id. The song panel first shows a cover with a play button; the Bilibili player only loads when clicked, which keeps the page fast. Starting the MV pauses the site's audio, and playing music again stops the MV. A "Watch on Bilibili" link opens the full‑quality version.

### ✅ Song Images
Each song can have several images. The first becomes the song's own cover, used in the player, the Now Playing vinyl and the lock screen; songs without images use the album cover. The song panel shows a thumbnail strip (with the MV first) and a full‑screen viewer with arrow‑key and swipe navigation. Images keep their original ratio and are saved at up to 1920 px.

### ✅ Art Gallery
A gallery page for the MV artwork. It collects every song's images and MV cover automatically, plus standalone artworks uploaded in the Studio; album covers are excluded because they are official art. Layout: one large hero image, then a 16:9 grid (3 / 2 / 1 columns by screen width). The grid loads 800 px previews, and the viewer loads the full image. Each image's caption links to its song with **Play**, **MV** and **Slideshow** buttons.

### ✅ Slideshow Mode
A full‑screen "screening" of the gallery. Each image is shown as a static frame for 10, 15 or 30 seconds, and images change with a dip to black (like DaVinci Resolve's Dip to Color Dissolve): the current image fades to black, holds for a moment, and the next one fades in, drawn on a `<canvas>`. With music on, the slideshow plays each song in gallery order while that song's images cycle, follows the music to the next song, and returns to the first (latest) song after the last one, whatever the shuffle and repeat settings. With music off, it cycles through all images. Controls hide after a moment of inactivity. The play/pause button (or Space) pauses both the pictures and the music, and pausing from the lock screen or headphones pauses the show too. Keyboard: ←/→ change image, Esc exits. It uses the Fullscreen API on desktop and suggests turning the phone sideways in portrait.

### ✅ Search
A search page (topbar icon or the `/` key) that matches song titles, original works, artists, albums, tags, custom keywords and lyrics. Text is normalized (full‑width/half‑width, case, punctuation), several words narrow the results, and lyric matches show the matching line. The query is kept in the URL (`#search-…`), so results can be shared.

### ✅ Tags & Liked
Songs carry tags; Band / Anime / Games are quick‑jump links, and each tag has its own page with a tag cloud. The ♥ button saves songs to a Liked list stored on the visitor's device.

### ✅ Bilingual Toggle (EN / 中文)
UI strings and all song text are stored in both languages. The toggle swaps the visible text and updates `<html lang>`; if one language is empty, the other is shown. Chinese font fallbacks keep the mixed‑script typography even, and vertical Chinese labels stay upright.

### ✅ Studio Editor
An editor at `index.html#studio`. It edits site text, albums, songs, lyrics, tags, song images, MV links and the gallery. Covers are cropped and resized in the browser. MP3 files are kept as they are, and other audio formats are converted to WebM/Opus to stay under Cloudflare's 25 MB file limit. In Chrome/Edge, **Save to folder** writes `library.js` and new media straight into the site folder (File System Access API); other browsers export a `site.zip`. The Studio never touches the code files, and it can find and remove unused media files.

### ✅ Responsive Design
Media queries change the navigation, grid columns, player layout, gallery and slideshow controls for phone, tablet and desktop. The viewport meta tag is set for mobile scaling, and the search box uses a 16 px font so iPhones don't zoom in.

### ✅ Accessibility & Performance
Buttons have labels, keyboard shortcuts cover playback and viewing, and `prefers-reduced-motion` turns off animations. Fonts load without blocking, images lazy‑load, and the gallery uses small previews.

### ✅ Deployment
- **Cloudflare Pages:** auto‑deploys from the GitHub repo `Music-Website` (output directory `if-acg-jazz-site`) → https://music-website-a13.pages.dev/

### ✅ Version Control (Bonus)
The source code is committed to the GitHub repository `Music-Website`.

### ✅ Documentation
`README.md`, `FEATURES.md`, `SITE_ARCHITECTURE.md` and `PROMPT_LOG.md`, all bilingual.

### 🔜 Planned
- Public play counts and a leaderboard (Cloudflare Pages Functions + D1 database)

---

<a id="中文"></a>

## 中文

已完成组件清单，每项附简短的实现说明。

### ✅ 页面结构与导航
单页应用，使用语义化 HTML（`header`、`nav`、`main`、`section`、`footer`）。每个页面都有自己的网址 #（`#home`、`#albums`、`#album-…`、`#song-…`、`#gallery`、`#search-…`、`#tag-…`、`#liked`、`#about`），所以浏览器的返回键能用，任何页面都能直接分享链接。电脑上是两侧竖排导航，手机上是底部标签栏。

### ✅ 深色科幻主题
底色为 `#050505`，`<meta name="theme-color">` 也设成同一颜色，所以手机浏览器的地址栏会和页面融为一体。强调元素用 `box-shadow` / `text-shadow` 加上柔和的发光效果，页面背后还有一层用 `<canvas>` 绘制、缓慢流动的线框网格。

### ✅ 动态星球首屏
首屏视觉是一颗带动画的 SVG 星球。我曾尝试换成萨克斯 + 吉他的画面，但它和整体氛围不够契合，所以最后换回了星球。

### ✅ 主题配色与访客设置
所有颜色都定义为 `:root` 上的 CSS 自定义属性。默认是黑金，另有黑银、浅金、浅银；"自定义"配色会根据访客选的任意强调色生成一整套配色。设置面板还可以调整语言、背景动效、文字大小和自动播放下一首。这些选择保存在访客设备的 `localStorage` 里。

### ✅ 专辑曲库
歌曲按专辑分组。专辑卡片用 CSS Grid（`repeat(auto-fill, minmax(...))`）排列，列数会随屏幕宽度自动调整。首页还有一条横向专辑栏，支持箭头按钮、鼠标拖动和进度条。

### ✅ 音频播放器
基于 HTML5 `<audio>` 元素，由 JavaScript 控制：播放 / 暂停、进度条、随机播放、循环（全部 / 单曲 / 关闭）、播放队列和音量。通过 Media Session API，手机锁屏界面会显示歌名和封面。如果 iPhone Safari 无法直接串流某个文件，播放器会先下载再从本地播放。

### ✅ 全屏播放页
点击播放器会打开全屏页面：一张旋转的唱片（以歌曲封面为唱片标签）和两个标签页。**歌词**如果带 LRC 时间轴就会同步滚动，点击某一句可以跳转过去；**关于**显示歌曲介绍和制作人员。

### ✅ 歌曲详情
点击歌曲会打开侧边面板，显示原作出处、原唱、专辑、时长、标签、介绍和制作人员，中英文都有。

### ✅ MV 嵌入（B 站）
每首歌都可以关联一个 B 站 MV。工作室里粘贴任意视频链接，会自动提取 BV 号。歌曲面板先显示封面和播放按钮，点击后才加载 B 站播放器，页面因此打开更快。播放 MV 会暂停网站音乐，重新播放音乐则会停止 MV。另有"在 B 站观看"链接，可以看高清版。

### ✅ 单曲图片
每首歌可以有多张图片。第一张是这首歌自己的封面，会显示在播放器、全屏播放页的唱片和手机锁屏上；没有单曲图片的歌使用专辑封面。歌曲面板里有一排缩略图（有 MV 时排在第一个），点大图可以全屏查看，支持方向键和左右滑动。图片保留原比例，最长边保存到 1920 像素。

### ✅ 画廊
展示 MV 画面的页面。它会自动收录每首歌的单曲图片和 MV 封面，再加上在工作室里上传的独立作品；专辑封面是官方图片，所以不收录。排版是一张大首图加 16:9 网格（随屏幕宽度显示 3 / 2 / 1 列）。网格加载 800 像素的缩略图，点开再加载原图。每张图的说明都关联到对应歌曲，有**播放**、**看 MV**和**放映模式**按钮。

### ✅ 放映模式
全屏"放映"画廊作品。每张图静止显示 10、15 或 30 秒，切换时使用浸入颜色叠化（类似达芬奇的 Dip to Color Dissolve）：当前画面先淡出到全黑，稍作停留，再淡入下一张，由 `<canvas>` 绘制。开启音乐时，按画廊顺序播放歌曲并轮播对应的图片，歌曲结束后画面跟着音乐进入下一首，最后一首播完会回到第一首（最新作品），不受随机播放和循环设置影响；关闭音乐时，依次轮播所有图片。一段时间不操作，控制栏会自动隐藏。播放 / 暂停按钮（或空格键）会同时暂停图片和音乐；在锁屏或耳机上暂停音乐，放映也会跟着暂停。键盘：←/→ 切换图片，Esc 退出。电脑上使用 Fullscreen API 全屏；手机竖屏时会提示横过来观看。

### ✅ 搜索
搜索页（顶栏放大镜或按 `/` 键）可以搜歌名、原作、歌手、专辑、标签、自定义关键词和歌词。文字会统一处理（全角 / 半角、大小写、标点），输入多个词可以缩小范围，命中歌词时会显示对应的那一句。搜索词保存在网址里（`#search-…`），可以直接分享结果。

### ✅ 标签与喜欢
歌曲带有标签，其中 Band / Anime / Games 是快速跳转入口，每个标签都有自己的页面和标签云。♥ 按钮把歌曲加入"喜欢"列表，保存在访客自己的设备上。

### ✅ 中英双语切换（EN / 中文）
界面文字和所有歌曲文字都存有中英两种版本。切换按钮会替换页面上显示的文字，并更新 `<html lang>`；某种语言没填时会显示另一种。中文后备字体保证中英混排时版面协调，竖排的中文标签保持正向显示。

### ✅ 工作室编辑器
位于 `index.html#studio` 的编辑器，可以编辑网站文字、专辑、歌曲、歌词、标签、单曲图片、MV 链接和画廊。封面在浏览器里自动裁剪、缩放。MP3 原样保留，其他音频格式会转换成 WebM/Opus，保证每个文件不超过 Cloudflare 的 25 MB 限制。在 Chrome / Edge 里，**Save to folder** 会把 `library.js` 和新媒体文件直接写进网站文件夹（File System Access API）；其他浏览器则导出 `site.zip`。工作室从不改动代码文件，还能找出并删除没用到的媒体文件。

### ✅ 响应式设计
媒体查询会针对手机、平板和电脑调整导航、网格列数、播放器布局、画廊和放映模式的控件。已设置 viewport meta 标签确保移动端正确缩放，搜索框使用 16px 字号，避免 iPhone 自动放大。

### ✅ 无障碍与性能
按钮都有标签，播放和看图都支持键盘快捷键，开启"减少动态效果"时会关闭动画。字体不阻塞加载，图片延迟加载，画廊使用小尺寸缩略图。

### ✅ 部署
- **Cloudflare Pages：** 从 GitHub 仓库 `Music-Website` 自动部署（输出目录 `if-acg-jazz-site`）→ https://music-website-a13.pages.dev/

### ✅ 版本控制（加分项）
源代码已提交到 GitHub 仓库 `Music-Website`。

### ✅ 项目文档
`README.md`、`FEATURES.md`、`SITE_ARCHITECTURE.md` 和 `PROMPT_LOG.md`，全部中英双语。

### 🔜 计划中
- 公开播放量和排行榜（Cloudflare Pages Functions + D1 数据库）
