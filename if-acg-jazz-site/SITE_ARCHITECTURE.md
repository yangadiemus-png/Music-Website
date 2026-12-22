# SITE ARCHITECTURE — If? ACG in Jazz

**[English](#english) | [中文](#中文)**

*Last updated: 2026‑12‑22 (v2.4.0)*

---

<a id="english"></a>

## English

### Versioning
Version numbers follow the site's own scheme, `major.minor.patch`:
- **x.0.0, major:** big changes, such as v2.0.0 (MV, song images, search, gallery, slideshow)
- **0.x.0, minor:** bug fixes and small changes
- **0.0.x, patch:** new songs added

The current version is **v2.4.0** (2026‑12‑22). Earlier releases were Update 1.0.1 – 1.4.1, v2.0.0 – v2.3.1.

### Hosting
- **Main site:** GitHub repo `yangadiemus-png/Music-Website` → Cloudflare Pages, output directory `if-acg-jazz-site`, no build command. Pushing to GitHub redeploys automatically.
- **Live URL:** https://music-website-a13.pages.dev/
- The i6 and EdgeOne versions are retired. A separate Claude‑hosted single‑file copy exists and is only updated on request.

### Repository layout
| Path | What it holds | Who changes it |
|---|---|---|
| `if-acg-jazz-site/index.html` | Small shell that loads the files below | Code updates only |
| `if-acg-jazz-site/app.css`, `app.js` | All styling and behaviour (player, views, gallery, slideshow, search, Studio) | Code updates only |
| `if-acg-jazz-site/library.js` | ALL content: site text, albums, tracks, lyrics, gallery (`window.IFJ_LIBRARY = {...}`) | The Studio ("Save to folder") |
| `if-acg-jazz-site/media/audio/` | Song files (MP3) | The Studio |
| `if-acg-jazz-site/media/covers/` | Album covers, song images, MV covers, standalone artworks | The Studio |
| `if-acg-jazz-site/media/thumbs/` | 800 px previews for the gallery and thumbnail strips | The Studio |
| `source/src/` | Source: `app.js`, `app.css`, `editor.js` (Studio), `convert.js` (audio → WebM), `zip.js` | Code updates |
| `source/build.py` | Builds the site's code files from `source/src/` | — |

### Rules for code updates
- Build with `python3 source/build.py split-code if-acg-jazz-site`. This replaces only `index.html`, `app.css` and `app.js` (with cache‑busting hashes in `index.html`). It never touches `library.js` or `media/`, so no content migration is needed.
- `python3 source/build.py claude <library.json> <out.html>` still builds the single‑file Claude version.
- New data fields must be added to `normalize()` in `app.js`, or they are dropped when the Studio saves.
- Songs should be MP3 (plays on iPhone Safari). The Studio converts other formats to WebM, which iPhones may not play.
- When storage grows (about 50–80 songs, or approaching 1 GB in git), consider moving audio to Cloudflare R2.

### Data model (`library.js`)
```
{
  site:   { title, tagline{en,zh}, statement{en,zh}, about{en,zh}, disclaimer{en,zh},
            links[{label,url}], theme, custom{accent,base} },
  albums: [ { id, title{en,zh}, artist, year, cover, description{en,zh},
              tracks: [ { id, title{en,zh}, original{en,zh}, originalArtist, duration,
                          audio, audioName, about{en,zh}, credits{en,zh}, lyrics, tags[],
                          mv, mvYt, mvCover, covers[], keywords } ] } ],
  gallery: { extra[{id, src, thumb, title{en,zh}, tid}], hide[], thumbs{}, featured }
}
```
- **Ids** are random strings stored in the data. They don't change when a song is renamed or moved, so they are safe keys for the planned play‑count backend.
- **`mv`**: Bilibili video id (`BV…` or `av…`), parsed from whatever link is pasted into the Studio.
- **`mvYt`**: YouTube video id (11 characters), parsed from a youtu.be / watch?v= / shorts link pasted into the Studio.
- **`mvCover`**: optional 16:9 image shown before the MV loads. It falls back to the song's first image, then the album cover.
- **`covers`**: the song's images (original ratio, up to 1920 px). `covers[0]` is the song's own cover in the player, the Now Playing view and the lock screen.
- **`keywords`**: extra search terms (other names, translations).
- **`gallery.extra`**: standalone artworks, optionally linked to a song by `tid`.
- **`gallery.hide`**: song image paths kept out of the gallery.
- **`gallery.thumbs`**: `{ imagePath: thumbPath }` previews for song images and MV covers.
- **`gallery.featured`**: the key of the hero image (an image path or a standalone artwork's id).
- The Studio prunes stale gallery entries (hide / thumbs / featured pointing at deleted images) when it saves.

### Routes (hash URLs)
| Route | View |
|---|---|
| `#home` | Discover (hero, stats, album rail, all tracks grouped by album) |
| `#tracks` | Discover, scrolled to All tracks |
| `#albums`, `#album-<id>` | Album grid / album page |
| `#song-<trackId>` | Album page with the song panel open |
| `#gallery` | Art Gallery |
| `#mv` | MV wall: every MV as a 16:9 card that plays in place |
| `#search`, `#search-<query>` | Search |
| `#tag-<tag>` | Songs with a tag |
| `#liked`, `#about` | Liked list / About page |
| `#studio` | Studio editor |

### Feature notes
- **Gallery contents:** every song's `covers` and `mvCover`, plus `gallery.extra`. Album covers are excluded on purpose (they are official art). Order: standalone works, then songs in album order; the featured image goes first.
- **Gallery layout:** hero image + 16:9 grid (3 / 2 / 1 columns). The grid uses thumbnails; the viewer loads full images.
- **Slideshow:** static frames (10 / 15 / 30 s each, default 15) on a `<canvas>`, changing with a dip to black (0.65 s fade out, 0.18 s black, 0.75 s fade in; the first image just fades up from black). With music on, images are grouped by song, songs play in gallery order (`Player.playList(refs, i, ordered=true)` ignores shuffle), the show follows the player, and it loops back to the first song after the last one even when repeat is off. With music off, it cycles through all images.
- **MV:** a click‑to‑load iframe. The Chinese interface plays the Bilibili version (`player.bilibili.com`), the English interface plays the YouTube version (`youtube-nocookie.com`); a song with only one uses it in both. When both exist, a link to the other platform is shown too. MV playback and site audio pause each other, and only one MV plays at a time. YouTube needs the page's address as a referrer (otherwise "Error 153"): `if-acg-jazz-site/_headers` sets `Referrer-Policy: strict-origin-when-cross-origin` on Cloudflare, and a page opened straight from the computer (`file://`) shows a note with a YouTube link instead of the player. Without an `mvCover`, the song's first image is shown at its real shape (near‑16:9 images fill the frame; square or tall ones sit on a blurred background).
- **MV wall (`#mv`):** one 16:9 card per MV (2–3 per row on desktop, 1 on phones; a single MV gets one narrower card). Each card plays in place and shows the title, original work, platform tags and a link to the song page.
- **Quick‑jump row:** every page header (home hero, home statement, All tracks, albums, album page, gallery, MV, search, about) shows Songs (`#tracks`) · Gallery · MV, highlighting the current section. On the home page, Songs scrolls smoothly to All tracks. Only tag pages (`#tag-…`) keep BAND / ANIME / GAMES, for moving between tags.
- **Home stats:** albums, total runtime, MV illustrations (= gallery items, links to `#gallery`), tracks, and MVs released (songs with `mv` or `mvYt`). Three staggered columns; the MV column uses the theme accent colour. Every stat is a link with a hover glow: albums → `#albums`, runtime and tracks → scroll to `#all-tracks`, MV illustrations → `#gallery`, MVs → `#mv`.
- **All tracks:** grouped by album. Each album is a panel (`--gray-1`) with a cover column (`--gray-2`) on the left that links to the album; groups are spaced apart. Numbering stays continuous (01–n). Each album's first song keeps the dark number block (softened in light themes with `color-mix`). On phones the cover column becomes a header row above the songs.
- **Slideshow fullscreen button** (bottom right): real fullscreen where the browser supports it (computers, Android, iPad); leaving fullscreen with the button keeps the show running, Esc / Back still closes it. iPhone Safari has no fullscreen for web pages, so there the page underneath stays scrollable during the show (`html.sh-free`) — one upward swipe on the picture makes Safari hide its address bar in landscape — and the site shows that hint when the phone is turned sideways with the bar visible. The slideshow is pinned to the visible area (`visualViewport`) and horizontal overflow is blocked, so the controls stay on screen even if Safari widens the page. The scroll position is restored when the show closes.
- **Gallery search:** a search box under the gallery heading filters artworks by song title, artwork title, album, original work, artist, tags and keywords (both languages, same text folding as site search). While searching, the hero image is hidden and results fill the grid; the slideshow plays only the results.
- **Studio folder memory:** after the site folder is chosen once, the Studio stores the folder handle in IndexedDB (`ifj-studio` → `siteDir`). On the next visit it reconnects automatically when Chrome still grants access, or with one "Reconnect" click / on Save (a permission prompt, no folder picker). "Change" picks a different folder.
- **Search:** runs in the browser over `library.js` (no server). Text is normalized with NFKC, lowercased and stripped of punctuation.
- **Visitor data** (theme, language, liked songs, settings) lives in the visitor's `localStorage` only.

### Content
- MV artwork: 1920×1080 (16:9) anime‑style illustrations, generated with ComfyUI + Krea 2.

### Roadmap
- **Phase 2:** public play counts and a leaderboard on Cloudflare Pages Functions + D1. A play counts after about 30 s of listening, with a loose per‑IP rate limit. The site shows a total chart, a recent (7/30‑day) chart and a Top 5 on the home page. Functions code goes in a `functions/` folder at the repository root (not inside `if-acg-jazz-site/`), and the D1 database is bound once in the Cloudflare dashboard.

---

<a id="中文"></a>

## 中文

### 版本号规则
版本号采用本站自己的规则，格式为 `大版本.小版本.补丁`：
- **x.0.0 大版本：** 大改动，例如 v2.0.0（MV、单曲图片、搜索、画廊、放映模式）
- **0.x.0 小版本：** 修复 bug 和小改动
- **0.0.x 补丁：** 添加曲目

当前版本 **v2.4.0**（2026‑12‑22）。之前的版本为 Update 1.0.1 – 1.4.1、v2.0.0 – v2.3.1。

### 托管
- **主站：** GitHub 仓库 `yangadiemus-png/Music-Website` → Cloudflare Pages，输出目录 `if-acg-jazz-site`，不填构建命令。推送到 GitHub 后自动重新部署。
- **网址：** https://music-website-a13.pages.dev/
- i6 和 EdgeOne 版本已停用。另有一个托管在 Claude 上的单文件版本，只在需要时才更新。

### 仓库结构
| 路径 | 内容 | 由谁修改 |
|---|---|---|
| `if-acg-jazz-site/index.html` | 加载下面各文件的页面外壳 | 仅代码更新 |
| `if-acg-jazz-site/app.css`、`app.js` | 全部样式和功能（播放器、各页面、画廊、放映模式、搜索、工作室） | 仅代码更新 |
| `if-acg-jazz-site/library.js` | 全部内容：网站文字、专辑、曲目、歌词、画廊（`window.IFJ_LIBRARY = {...}`） | 工作室（"Save to folder"） |
| `if-acg-jazz-site/media/audio/` | 歌曲文件（MP3） | 工作室 |
| `if-acg-jazz-site/media/covers/` | 专辑封面、单曲图片、MV 封面、独立作品 | 工作室 |
| `if-acg-jazz-site/media/thumbs/` | 画廊和缩略图条使用的 800 像素预览图 | 工作室 |
| `source/src/` | 源代码：`app.js`、`app.css`、`editor.js`（工作室）、`convert.js`（音频转 WebM）、`zip.js` | 代码更新 |
| `source/build.py` | 从 `source/src/` 构建网站代码文件 | — |

### 代码更新规则
- 用 `python3 source/build.py split-code if-acg-jazz-site` 构建。它只替换 `index.html`、`app.css` 和 `app.js`（`index.html` 里带防缓存的哈希值），从不改动 `library.js` 和 `media/`，所以不需要迁移内容。
- `python3 source/build.py claude <library.json> <out.html>` 仍可构建 Claude 单文件版本。
- 新增的数据字段必须加进 `app.js` 的 `normalize()`，否则工作室保存时会被丢掉。
- 歌曲应使用 MP3（iPhone Safari 能播放）。工作室会把其他格式转成 WebM，iPhone 可能无法播放。
- 存储变大时（大约 50–80 首歌，或 git 仓库接近 1 GB），考虑把音频迁移到 Cloudflare R2。

### 数据结构（`library.js`）
```
{
  site:   { title, tagline{en,zh}, statement{en,zh}, about{en,zh}, disclaimer{en,zh},
            links[{label,url}], theme, custom{accent,base} },
  albums: [ { id, title{en,zh}, artist, year, cover, description{en,zh},
              tracks: [ { id, title{en,zh}, original{en,zh}, originalArtist, duration,
                          audio, audioName, about{en,zh}, credits{en,zh}, lyrics, tags[],
                          mv, mvYt, mvCover, covers[], keywords } ] } ],
  gallery: { extra[{id, src, thumb, title{en,zh}, tid}], hide[], thumbs{}, featured }
}
```
- **id** 是存在数据里的随机字符串，歌曲改名或调整顺序都不会变，适合作为计划中的播放量后端的键。
- **`mv`**：B 站视频编号（`BV…` 或 `av…`），由工作室从粘贴的链接中提取。
- **`mvYt`**：YouTube 视频编号（11 位），由工作室从粘贴的 youtu.be / watch?v= / shorts 链接中提取。
- **`mvCover`**：MV 加载前显示的 16:9 封面，可选；没有时依次使用歌曲的第一张图、专辑封面。
- **`covers`**：歌曲的图片（保留原比例，最长边 1920 像素）。`covers[0]` 是这首歌自己的封面，用于播放器、全屏播放页和手机锁屏。
- **`keywords`**：额外的搜索关键词（别名、译名）。
- **`gallery.extra`**：独立作品，可以通过 `tid` 关联某首歌。
- **`gallery.hide`**：不在画廊显示的单曲图片路径。
- **`gallery.thumbs`**：单曲图片和 MV 封面的缩略图，格式为 `{ 图片路径: 缩略图路径 }`。
- **`gallery.featured`**：首图的键（图片路径，或独立作品的 id）。
- 工作室保存时会清理失效的画廊记录（指向已删除图片的 hide / thumbs / featured）。

### 页面路由（网址 #）
| 路由 | 页面 |
|---|---|
| `#home` | 发现页（首屏、统计、专辑横栏、按专辑分组的全部曲目） |
| `#tracks` | 发现页，直接滚动到全部曲目 |
| `#albums`、`#album-<id>` | 专辑网格 / 专辑页 |
| `#song-<曲目id>` | 专辑页并打开歌曲面板 |
| `#gallery` | 画廊 |
| `#mv` | MV 作品墙：每支 MV 一张 16:9 卡片，可直接播放 |
| `#search`、`#search-<关键词>` | 搜索 |
| `#tag-<标签>` | 某个标签下的歌曲 |
| `#liked`、`#about` | 喜欢列表 / 关于页 |
| `#studio` | 工作室编辑器 |

### 功能说明
- **画廊内容：** 每首歌的 `covers` 和 `mvCover`，加上 `gallery.extra`。专辑封面是官方图片，特意不收录。顺序：独立作品在前，然后按专辑顺序排列歌曲图片；首图排在最前面。
- **画廊排版：** 大首图 + 16:9 网格（3 / 2 / 1 列）。网格用缩略图，看图器加载原图。
- **放映模式：** 在 `<canvas>` 上静态显示，每张 10 / 15 / 30 秒（默认 15 秒），切换时使用浸入颜色叠化（淡出 0.65 秒、全黑 0.18 秒、淡入 0.75 秒；第一张直接从黑色淡入）。开音乐时按歌曲分组，按画廊顺序播放（`Player.playList(refs, i, ordered=true)` 会忽略随机播放），并跟随播放器进入下一首；最后一首播完即使循环关闭也会回到第一首；关音乐时依次轮播所有图片。
- **MV：** 点击后才加载的 iframe。中文界面播放 B 站版（`player.bilibili.com`），英文界面播放 YouTube 版（`youtube-nocookie.com`）；只有一个版本时两种界面都播放它。两个都有时，会同时显示另一平台的链接。MV 和网站音乐会互相暂停，同一时间只播一支 MV。YouTube 需要网页地址作为来源（referrer），否则会显示「错误 153」：`if-acg-jazz-site/_headers` 在 Cloudflare 上设置 `Referrer-Policy: strict-origin-when-cross-origin`；直接在电脑上打开的页面（`file://`）会显示提示和 YouTube 链接，而不是播放器。没有 `mvCover` 时，用歌曲第一张图并保持原比例（接近 16:9 的铺满画面，正方形或竖图放在模糊背景上）。
- **MV 作品墙（`#mv`）：** 每支 MV 一张 16:9 卡片（电脑一行 2–3 张，手机一行一张；只有一支时卡片会窄一些）。卡片可直接播放，显示歌名、原作、平台标签和歌曲页链接。
- **快速跳转栏：** 所有页面顶部（主页首屏、主页介绍区、全部曲目、专辑列表、专辑页、画廊、MV、搜索、关于）都显示 歌曲（`#tracks`）· 画廊 · MV，当前所在的部分会高亮。在主页点「歌曲」会平滑滚动到全部曲目。只有标签页（`#tag-…`）保留 BAND / ANIME / GAMES，方便在标签之间切换。
- **主页统计：** 专辑数、总时长、MV 插画（= 画廊图片数，点击进入画廊）、曲目数、MV 发布数（有 `mv` 或 `mvYt` 的歌曲）。三栏错落排列，MV 那一栏使用主题强调色。每项统计都可以点击，鼠标移上去数字会发光：专辑 → `#albums`，总时长和曲目 → 滚动到 `#all-tracks`，MV 插画 → `#gallery`，MV 发布 → `#mv`。
- **全部曲目：** 按专辑分组。每张专辑是一块面板（`--gray-1`），左侧是封面栏（`--gray-2`），点击进入专辑；专辑之间留出间隔。编号连续（01–n）。每张专辑第一首的编号保持深色（浅色主题下用 `color-mix` 调淡）。手机上封面栏变成歌曲上方的一行标题。
- **放映模式全屏按钮**（右下角）：浏览器支持时（电脑、安卓、iPad）是真正的全屏；用按钮退出全屏时放映继续，按 Esc / 返回键仍会关闭放映。iPhone 的 Safari 不支持网页全屏，所以放映时下面的页面保持可滚动（`html.sh-free`），横屏时在画面上向上轻扫一下，Safari 就会收起地址栏；手机横过来且地址栏还在时，网站会提示这个操作。放映画面会固定在屏幕可见区域（`visualViewport`）内，并禁止横向溢出，即使 Safari 把页面撑宽，控制按钮也不会跑出屏幕。关闭放映后恢复原来的滚动位置。
- **画廊搜索：** 画廊标题下的搜索框，可按歌名、作品名、专辑、原作、原唱、标签和关键词筛选（中英文都可以，文字处理方式和全站搜索相同）。搜索时隐藏首图，结果直接排成网格；此时放映模式只放映搜索结果。
- **工作室记住文件夹：** 第一次选择网站文件夹后，工作室会把文件夹句柄存在 IndexedDB（`ifj-studio` → `siteDir`）。下次打开时，如果 Chrome 仍保留权限会自动连接；否则点一下「重新连接」或直接点保存，确认一次权限即可，不用再选文件夹。「更换」可以选别的文件夹。
- **搜索：** 在浏览器里直接搜索 `library.js`，不需要服务器。文字经过 NFKC 规范化、转小写并去掉标点。
- **访客数据**（配色、语言、喜欢的歌、设置）只保存在访客自己浏览器的 `localStorage` 里。

### 内容
- MV 画面：1920×1080（16:9）动漫风插画，使用 ComfyUI + Krea 2 生成。

### 后续计划
- **第二期：** 用 Cloudflare Pages Functions + D1 做公开播放量和排行榜。听满约 30 秒算一次播放，后端按 IP 做宽松限流。页面显示总榜、近期榜（7 / 30 天）和首页 Top 5。Functions 代码放在仓库根目录的 `functions/` 文件夹（不是 `if-acg-jazz-site/` 里），D1 数据库需要在 Cloudflare 后台绑定一次。
