# SITE ARCHITECTURE — If? ACG in Jazz

**[English](#english) | [中文](#中文)**

*Last updated: 2026‑12‑20 (v2.2.0)*

---

<a id="english"></a>

## English

### Versioning
Version numbers follow the site's own scheme, `major.minor.patch`:
- **x.0.0, major:** big changes, such as v2.0.0 (MV, song images, search, gallery, slideshow)
- **0.x.0, minor:** bug fixes and small changes
- **0.0.x, patch:** new songs added

The current version is **v2.2.0** (2026‑12‑20). Earlier releases were Update 1.0.1 – 1.4.1, v2.0.0 and v2.1.0.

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
                          mv, mvCover, covers[], keywords } ] } ],
  gallery: { extra[{id, src, thumb, title{en,zh}, tid}], hide[], thumbs{}, featured }
}
```
- **Ids** are random strings stored in the data. They don't change when a song is renamed or moved, so they are safe keys for the planned play‑count backend.
- **`mv`**: Bilibili video id (`BV…` or `av…`), parsed from whatever link is pasted into the Studio.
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
| `#home` | Discover (hero, album rail, all tracks) |
| `#albums`, `#album-<id>` | Album grid / album page |
| `#song-<trackId>` | Album page with the song panel open |
| `#gallery` | Art Gallery |
| `#search`, `#search-<query>` | Search |
| `#tag-<tag>` | Songs with a tag |
| `#liked`, `#about` | Liked list / About page |
| `#studio` | Studio editor |

### Feature notes
- **Gallery contents:** every song's `covers` and `mvCover`, plus `gallery.extra`. Album covers are excluded on purpose (they are official art). Order: standalone works, then songs in album order; the featured image goes first.
- **Gallery layout:** hero image + 16:9 grid (3 / 2 / 1 columns). The grid uses thumbnails; the viewer loads full images.
- **Slideshow:** static frames (10 / 15 / 30 s each, default 15) on a `<canvas>`, changing with a dip to black (0.65 s fade out, 0.18 s black, 0.75 s fade in; the first image just fades up from black). With music on, images are grouped by song, songs play in gallery order (`Player.playList(refs, i, ordered=true)` ignores shuffle), the show follows the player, and it loops back to the first song after the last one even when repeat is off. With music off, it cycles through all images.
- **MV:** a click‑to‑load iframe (`player.bilibili.com`). MV playback and site audio pause each other.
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

当前版本 **v2.2.0**（2026‑12‑20）。之前的版本为 Update 1.0.1 – 1.4.1、v2.0.0 和 v2.1.0。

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
                          mv, mvCover, covers[], keywords } ] } ],
  gallery: { extra[{id, src, thumb, title{en,zh}, tid}], hide[], thumbs{}, featured }
}
```
- **id** 是存在数据里的随机字符串，歌曲改名或调整顺序都不会变，适合作为计划中的播放量后端的键。
- **`mv`**：B 站视频编号（`BV…` 或 `av…`），由工作室从粘贴的链接中提取。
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
| `#home` | 发现页（首屏、专辑横栏、全部曲目） |
| `#albums`、`#album-<id>` | 专辑网格 / 专辑页 |
| `#song-<曲目id>` | 专辑页并打开歌曲面板 |
| `#gallery` | 画廊 |
| `#search`、`#search-<关键词>` | 搜索 |
| `#tag-<标签>` | 某个标签下的歌曲 |
| `#liked`、`#about` | 喜欢列表 / 关于页 |
| `#studio` | 工作室编辑器 |

### 功能说明
- **画廊内容：** 每首歌的 `covers` 和 `mvCover`，加上 `gallery.extra`。专辑封面是官方图片，特意不收录。顺序：独立作品在前，然后按专辑顺序排列歌曲图片；首图排在最前面。
- **画廊排版：** 大首图 + 16:9 网格（3 / 2 / 1 列）。网格用缩略图，看图器加载原图。
- **放映模式：** 在 `<canvas>` 上静态显示，每张 10 / 15 / 30 秒（默认 15 秒），切换时使用浸入颜色叠化（淡出 0.65 秒、全黑 0.18 秒、淡入 0.75 秒；第一张直接从黑色淡入）。开音乐时按歌曲分组，按画廊顺序播放（`Player.playList(refs, i, ordered=true)` 会忽略随机播放），并跟随播放器进入下一首；最后一首播完即使循环关闭也会回到第一首；关音乐时依次轮播所有图片。
- **MV：** 点击后才加载的 iframe（`player.bilibili.com`）。MV 和网站音乐会互相暂停。
- **搜索：** 在浏览器里直接搜索 `library.js`，不需要服务器。文字经过 NFKC 规范化、转小写并去掉标点。
- **访客数据**（配色、语言、喜欢的歌、设置）只保存在访客自己浏览器的 `localStorage` 里。

### 内容
- MV 画面：1920×1080（16:9）动漫风插画，使用 ComfyUI + Krea 2 生成。

### 后续计划
- **第二期：** 用 Cloudflare Pages Functions + D1 做公开播放量和排行榜。听满约 30 秒算一次播放，后端按 IP 做宽松限流。页面显示总榜、近期榜（7 / 30 天）和首页 Top 5。Functions 代码放在仓库根目录的 `functions/` 文件夹（不是 `if-acg-jazz-site/` 里），D1 数据库需要在 Cloudflare 后台绑定一次。
