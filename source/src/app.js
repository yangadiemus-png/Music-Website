(() => {
  "use strict";
  // MODE: "claude" = hosted on claude.ai (in-page Edit tab saves the page itself)
  //       "static" = Cloudflare Pages / any static host (Studio at #studio saves into the site folder)
  const MODE = document.documentElement.getAttribute("data-mode") || "claude";
  // SPLIT: the site is index.html + app.css + app.js + library.js (songs live only in library.js).
  // Not split: everything in one index.html (the Claude-hosted version).
  const SPLIT = !document.getElementById("app-js");

  /*__CONVERT__*/
  /*__ZIP__*/

  const INSTR = `/*__INSTR__*/`;

  // ===================== icons =====================
  const SVG = {
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    heartFill: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6"/></svg>',
    repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>',
    repeat1: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/><text x="12" y="15" font-size="7" text-anchor="middle" fill="currentColor" stroke="none" font-family="monospace">1</text></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
    ext: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  };
  const G = '<span class="glyph"></span>';
  const editHash = MODE === "claude" ? "edit" : "studio";

  // ===================== shell =====================
  const SHELL = `
  <div class="bg-layer"></div>
  <canvas id="mesh" aria-hidden="true"></canvas>
  <header class="topbar">
    <a class="brand" href="#home"><span class="brand-mark">If?</span><span class="brand-sub" data-site-sub>ACG IN JAZZ</span></a>
    <span class="line"></span>
    <span class="handle" data-i18n="handle">ACG × Jazz Covers</span>
    <div class="themes" role="group" aria-label="Theme">
      <button data-theme-btn="gold" title="Gold 黑金"></button><button data-theme-btn="chrome" title="Silver 黑银"></button><button data-theme-btn="lightgold" title="Light gold 浅金"></button><button data-theme-btn="lightsilver" title="Light silver 浅银"></button><button data-theme-btn="custom" title="Custom 自定义"></button>
    </div>
    <div class="lang-toggle" data-lang-toggle><button data-lang="en">EN</button><button data-lang="zh">中</button></div>
    <a class="icon-btn" id="open-search" href="#search" aria-label="Search" title="Search 搜索 ( / )">${SVG.search}</a>
    <button class="icon-btn" id="open-settings" aria-label="Settings" title="Settings 设置"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button>
  </header>
  <nav class="rail left" aria-label="Main">
    <div class="mark">If?</div>
    <a class="vlink" data-nav="discover" href="#home" data-i18n="discover">Discover</a>
    <a class="vlink" data-nav="albums" href="#albums" data-i18n="albums">Albums</a>
    <a class="vlink" data-nav="gallery" href="#gallery" data-i18n="gallery">Gallery</a>
    <a class="vlink" data-nav="search" href="#search" data-i18n="search">Search</a>
    <a class="vlink" data-nav="liked" href="#liked" data-i18n="liked">Liked</a>
    <a class="vlink" data-nav="about" href="#about" data-i18n="about">About</a>
    <a class="vlink" data-nav="edit" href="#${editHash}" data-i18n="${MODE === "claude" ? "edit" : "studio"}">Edit</a>
  </nav>
  <aside class="rail right" aria-hidden="true">
    <span class="vtext">EST. 2026</span>
    <div class="scrollbar"><i id="scroll-ind"></i></div>
    <span class="vtext" data-i18n="railText">ACG × JAZZ — DEEP SPACE</span>
  </aside>
  <main class="main" id="view"></main>
  <nav class="mobile-nav">
    <a data-nav="discover" href="#home" data-i18n="discover">Discover</a>
    <a data-nav="albums" href="#albums" data-i18n="albums">Albums</a>
    <a data-nav="gallery" href="#gallery" data-i18n="gallery">Gallery</a>
    <a data-nav="liked" href="#liked" data-i18n="liked">Liked</a>
    <a data-nav="about" href="#about" data-i18n="about">About</a>
    <a data-nav="edit" href="#${editHash}" data-i18n="${MODE === "claude" ? "edit" : "studio"}">Edit</a>
  </nav>
  <div class="scrim" id="scrim"></div>
  <aside class="drawer" id="drawer" aria-hidden="true"></aside>
  <aside class="drawer settings-panel" id="settings" aria-hidden="true" aria-label="Settings"></aside>
  <section class="np" id="np" aria-hidden="true">
    <div class="np-bg" id="np-bg"></div>
    <button class="icon-btn np-close" id="np-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m6 9 6 6 6-6"/></svg></button>
    <div class="np-left">
      <div class="orbit-wrap" id="orbit-wrap"><div class="orbit o2"></div><div class="orbit o1"></div>
        <div class="vinyl" id="vinyl"><div class="label-art" id="vinyl-art"></div><div class="hole"></div></div></div>
      <div class="np-title" id="np-title"></div>
    </div>
    <div class="np-right">
      <div class="tabs"><button class="tab on" data-tab="lyrics" data-i18n="lyrics">Lyrics</button><button class="tab" data-tab="about" data-i18n="aboutTrack">About</button></div>
      <div class="np-pane" id="np-pane"></div>
    </div>
  </section>
  <div class="queue" id="queue"></div>
  <footer class="player" id="player">
    <div class="p-now" id="p-now">
      <div class="mini" id="p-cover"><div class="cover-ph">If?</div></div>
      <div class="meta"><div class="n" id="p-title">—</div><div class="o" id="p-sub"></div></div>
    </div>
    <div class="p-center">
      <div class="p-controls">
        <button class="icon-btn" id="p-shuffle" aria-label="Shuffle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M16 4h4v4M4 20 20 4M20 16v4h-4M15 15l5 5M4 4l5 5"/></svg></button>
        <button class="icon-btn" id="p-prev" aria-label="Previous"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg></button>
        <button class="icon-btn big" id="p-play" aria-label="Play">${SVG.play}</button>
        <button class="icon-btn" id="p-next" aria-label="Next"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg></button>
        <button class="icon-btn" id="p-repeat" aria-label="Repeat">${SVG.repeat}</button>
      </div>
      <div class="p-seek"><span id="p-cur">0:00</span><input type="range" id="p-bar" min="0" max="1000" value="0" aria-label="Seek"><span id="p-dur">0:00</span></div>
    </div>
    <div class="p-right">
      <canvas id="viz" width="220" height="60" aria-hidden="true"></canvas>
      <button class="icon-btn" id="p-like" aria-label="Like">${SVG.heart}</button>
      <button class="icon-btn" id="p-queue" aria-label="Queue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 6h12M4 12h12M4 18h8M18 14v6l4-3z"/></svg></button>
      <svg class="vol-ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" style="color:var(--muted)"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>
      <input type="range" class="vol" id="p-vol" min="0" max="100" value="85" aria-label="Volume">
    </div>
  </footer>
  <audio id="audio" preload="metadata"></audio>
  <div class="toast" id="toast"></div>
  <div id="dialog-root"></div>`;
  document.body.insertAdjacentHTML("afterbegin", SHELL);

  // Fonts load without blocking (if Google Fonts is unreachable, e.g. in mainland China, system fonts are used)
  try {
    const fl = document.createElement("link"); fl.rel = "stylesheet";
    fl.href = "https://fonts.googleapis.com/css2?family=Michroma&family=Manrope:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap";
    document.head.appendChild(fl);
  } catch {}

  // ===================== i18n =====================
  const I18N = {
    en: {
      discover: "Discover", albums: "Albums", liked: "Liked", about: "About", edit: "Edit", studio: "Studio", handle: "ACG × Jazz Covers", railText: "ACG × JAZZ — INTO THE VOID",
      lyrics: "Lyrics", aboutTrack: "About", idle: "Select a track to begin", settings: "Settings", sTheme: "Color theme", sCustom: "Your custom color", sCustomHint: "Pick any color for the Custom theme. Saved on this device.", sBase: "Background", dark: "Dark", light: "Light", sLang: "Language", sMotion: "Background motion", sMotionHint: "Moving wireframe, orbiting moons and spinning record", on: "On", off: "Off", sText: "Text size", standard: "Standard", large: "Large", sPlay: "Playback", sAutoNext: "Continue to the next track", sReset: "Reset to site defaults", sSaved: "Settings are saved on this device only.", tGold: "Black & gold", tChrome: "Black & silver", tLightgold: "Light gold", tLightsilver: "Light silver", tCustom: "Custom", siteColor: "Use the site\u2019s color", more: "More", tagged: "Tagged", noTagged: "No tracks with this tag yet.", allTags: "All tags", tags: "Tags",
      playAll: "Play all", play: "Play", pause: "Pause", latest: "Latest releases", prevAlbums: "Previous albums", nextAlbums: "More albums", allTracks: "All tracks", tracksCap: "Tracks",
      statement: "Anime, comic & game themes, re-voiced in jazz", inArchive: "albums in the archive", tracksLabel: "tracks reimagined", runtime: "Total runtime", mvArtLabel: "MV illustrations", mvRelLabel: "MVs released", mvListTitle: "Music videos", mvListLead: "Every music video, ready to play right here. The English site plays the YouTube version when there is one.", mvSongPage: "Song page", jumpSongs: "Songs", ytLocal: "YouTube MVs can't play in a local preview (a page opened straight from your computer). They play normally on the live site.",
      tracks: "tracks", album: "Album", original: "Original", originalArtist: "Original artist", duration: "Duration", year: "Year", credits: "Credits",
      like: "Like", unlike: "Unlike", liked_toast: "Added to Liked", unliked_toast: "Removed from Liked",
      noAudio: "Audio for this track hasn't been uploaded yet", loadingAudio: "Loading song…", tapPlay: "Song ready — tap play", noLyrics: "No lyrics for this track.", noAbout: "No notes for this track yet.",
      back: "All albums", emptyAlbums: "No albums in the archive yet.", emptyLiked: "Nothing here yet — tap ♥ on any track to save it on this device.",
      queue: "Play queue", queueEmpty: "Queue is empty.", nowPlaying: "Now playing", explore: "Browse albums", likedSub: "Saved on this device",
      repeatAll: "Repeat: all", repeatOne: "Repeat: one", repeatOff: "Repeat: off", shuffleOn: "Shuffle on", shuffleOff: "Shuffle off",
      notFound: "Not found", ownerOnly: "Only the owner can edit this site.", archive: "Archive", selected: "Selected works",
      search: "Search", searchPh: "Song, anime / game, artist or a lyric…", searchHint: "Search by song title, original work, artist, album, tag or a line of lyrics.", noResults: "No matches. Try another name or a shorter word.", results: "results", inLyrics: "Lyrics", albumsFound: "Albums", clear: "Clear", tryTags: "Or browse a tag",
      playMv: "Play MV", watchOnBili: "Watch on Bilibili", watchOnYt: "Watch on YouTube",
      gallery: "Gallery", latestUpdate: "Latest update", galleryTitle: "Art Gallery", galleryEmpty: "No artworks yet.", works: "works", slideshow: "Slideshow", watchMv: "MV", galleryLead: "Stills and artwork made for the music videos.",
      shPrev: "Previous image", shNext: "Next image", shPause: "Pause", shPlay: "Play", shMusicOn: "Music: on", shMusicOff: "Music: off", shPrevSong: "Previous song", shNextSong: "Next song", shExit: "Exit", shSpeed: "Speed", shFsOn: "Full screen", shFsOff: "Exit full screen", shFsTipT: "Full screen on iPhone", shFsTip: "iPhone Safari can't make web pages full screen. Turn your phone sideways, then swipe up once on the picture: Safari hides its address bar.", shSwipeUp: "Swipe up on the picture to hide the address bar", galSearchPh: "Search the gallery: song, album, anime or game…", galNoMatch: "No artworks match this search.", clear: "Clear", ok: "Got it", shRotate: "Turn your phone sideways for the best view",
    },
    zh: {
      discover: "发现", albums: "专辑", liked: "喜欢", about: "关于", edit: "编辑", studio: "工作室", handle: "ACG × 爵士翻奏", railText: "ACG × 爵士 — 向虚空漂流",
      lyrics: "歌词", aboutTrack: "关于", idle: "选择一首曲目开始播放", settings: "设置", sTheme: "配色", sCustom: "我的自定义颜色", sCustomHint: "任选一种颜色作为「自定义」配色，只保存在本设备上。", sBase: "背景", dark: "深色", light: "浅色", sLang: "语言", sMotion: "背景动效", sMotionHint: "流动的线框、环绕的卫星和旋转的唱片", on: "开", off: "关", sText: "文字大小", standard: "标准", large: "大", sPlay: "播放", sAutoNext: "自动播放下一首", sReset: "恢复网站默认设置", sSaved: "设置只保存在本设备上。", tGold: "黑金", tChrome: "黑银", tLightgold: "浅金", tLightsilver: "浅银", tCustom: "自定义", siteColor: "使用网站默认颜色", more: "更多", tagged: "标签", noTagged: "还没有带这个标签的曲目。", allTags: "全部标签", tags: "标签",
      playAll: "播放全部", play: "播放", pause: "暂停", latest: "最新发布", prevAlbums: "上一组专辑", nextAlbums: "更多专辑", allTracks: "全部曲目", tracksCap: "曲目",
      statement: "把动画、漫画与游戏的旋律，重写成爵士", inArchive: "张专辑收录", tracksLabel: "首曲目重新编排", runtime: "总时长", mvArtLabel: "张 MV 插画", mvRelLabel: "支 MV 发布", mvListTitle: "MV 作品", mvListLead: "所有 MV 都可以直接在这里播放。中文界面优先播放 B 站版本。", mvSongPage: "歌曲页", jumpSongs: "歌曲", ytLocal: "本地预览（直接在电脑上打开的页面）无法播放 YouTube MV，上线后的网站可以正常播放。",
      tracks: "首", album: "专辑", original: "原曲", originalArtist: "原唱 / 原作者", duration: "时长", year: "年份", credits: "制作人员",
      like: "喜欢", unlike: "取消喜欢", liked_toast: "已加入喜欢", unliked_toast: "已从喜欢中移除",
      noAudio: "这首曲目的音频还没有上传", loadingAudio: "正在加载歌曲…", tapPlay: "歌曲已就绪，请点击播放", noLyrics: "这首曲目暂无歌词。", noAbout: "这首曲目暂无介绍。",
      back: "全部专辑", emptyAlbums: "档案库里还没有专辑。", emptyLiked: "这里还是空的——点击任意曲目的 ♥ 即可保存在本设备上。",
      queue: "播放队列", queueEmpty: "队列为空。", nowPlaying: "正在播放", explore: "浏览专辑", likedSub: "保存在本设备上",
      repeatAll: "循环：全部", repeatOne: "循环：单曲", repeatOff: "循环：关闭", shuffleOn: "随机播放：开", shuffleOff: "随机播放：关",
      notFound: "未找到", ownerOnly: "只有站长可以编辑本站。", archive: "档案", selected: "精选作品",
      search: "搜索", searchPh: "歌名、动画 / 游戏、歌手或一句歌词…", searchHint: "可以搜索歌名、原作、歌手、专辑、标签，或者任意一句歌词。", noResults: "没有找到匹配的曲目，换个名字或短一点的关键词试试。", results: "条结果", inLyrics: "歌词", albumsFound: "专辑", clear: "清除", tryTags: "或者按标签浏览",
      playMv: "播放 MV", watchOnBili: "在 B 站观看", watchOnYt: "在 YouTube 观看",
      gallery: "画廊", latestUpdate: "最新作品", galleryTitle: "画廊", galleryEmpty: "还没有作品。", works: "幅作品", slideshow: "放映模式", watchMv: "看 MV", galleryLead: "为每首曲目的 MV 绘制的画面与插图。",
      shPrev: "上一张", shNext: "下一张", shPause: "暂停", shPlay: "播放", shMusicOn: "音乐：开", shMusicOff: "音乐：关", shPrevSong: "上一首", shNextSong: "下一首", shExit: "退出", shSpeed: "速度", shFsOn: "全屏", shFsOff: "退出全屏", shFsTipT: "在 iPhone 上全屏", shFsTip: "iPhone 的 Safari 不支持网页全屏。把手机横过来，在画面上向上轻扫一下，Safari 就会收起地址栏。", shSwipeUp: "在画面上向上轻扫，即可收起地址栏", galSearchPh: "搜索画廊：歌名、专辑、动画或游戏…", galNoMatch: "没有找到匹配的作品。", clear: "清除", ok: "知道了", shRotate: "把手机横过来观看效果更好",
    },
  };
  const store = {
    get(k, d) { try { const v = localStorage.getItem("ifjazz." + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("ifjazz." + k, JSON.stringify(v)); } catch {} },
  };
  let lang = store.get("lang", (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en");
  const T = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
  const L = (v) => { if (v == null) return ""; if (typeof v === "string") return v; const o = lang === "en" ? "zh" : "en"; return (v[lang] || "").trim() ? v[lang] : (v[o] || ""); };
  const LA = (v) => (v && ((v.en || "").trim() || (v.zh || "").trim())) || "";

  // ===================== helpers =====================
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const prose = (s) => esc(s).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
  const pad = (n) => String(n).padStart(2, "0");
  const fmt = (sec) => { if (!isFinite(sec) || sec <= 0) return "--:--"; sec = Math.round(sec); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60; return h ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`; };
  const initials = (s) => (s || "If?").replace(/[^\p{L}\p{N}?]/gu, "").slice(0, 3) || "If?";
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const uid = () => Math.random().toString(36).slice(2, 7) + Date.now().toString(36).slice(-4);
  // Bilibili MV: accepts a full link, a BV id or an av number; stores "BV…" or "av…"
  const parseMv = (v) => { v = String(v || "").trim(); let m = v.match(/BV[0-9A-Za-z]{10}/); if (m) return m[0]; m = v.match(/(?:^|[^a-z0-9])av(\d{1,12})(?![0-9])/i); return m ? "av" + m[1] : ""; };
  const mvLink = (id) => `https://www.bilibili.com/video/${id}/`;
  // YouTube MV: accepts youtu.be / watch?v= / shorts / embed links or a bare 11-character id
  const parseYt = (v) => { v = String(v || "").trim(); let m = v.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/); if (m) return m[1]; return /^[A-Za-z0-9_-]{11}$/.test(v) ? v : ""; };
  const ytLink = (id) => `https://www.youtube.com/watch?v=${id}`;
  const ytEmbed = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
  const hasMv = (t) => !!(t && (t.mv || t.mvYt));
  // Which MV to play: Chinese interface → Bilibili first; English interface → YouTube first (falls back to the other)
  const mvPick = (t) => {
    const bili = t.mv ? { kind: "bili", id: t.mv } : null, yt = t.mvYt ? { kind: "yt", id: t.mvYt } : null;
    return lang === "zh" ? (bili || yt) : (yt || bili);
  };
  const mvOther = (t) => { const p = mvPick(t); if (!p) return null; return p.kind === "bili" ? (t.mvYt ? { kind: "yt", id: t.mvYt } : null) : (t.mv ? { kind: "bili", id: t.mv } : null); };
  const mvUrl = (p) => (p.kind === "yt" ? ytLink(p.id) : mvLink(p.id));
  const mvEmbed = (id) => `https://player.bilibili.com/player.html?${id.startsWith("BV") ? "bvid=" + id : "aid=" + id.slice(2)}&page=1&autoplay=1&high_quality=1&danmaku=0`;
  const setHash = (h) => { try { history.replaceState(null, "", h ? "#" + h : location.pathname + location.search); } catch {} };
  // file reference -> playable URL
  const localFiles = new Map(); // static/studio: path -> { blob, url }
  const blobUrl = (ref) => {
    if (!ref) return "";
    if (window.__IFJ_BLOB) return window.__IFJ_BLOB(ref);
    if (MODE === "claude") return "/_blob/" + encodeURIComponent(ref);
    const lf = localFiles.get(ref); return lf ? lf.url : ref;
  };
  let toastTimer;
  function toast(msg, ms = 2400) { const el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), ms); }
  function dialog(msg, { ok = "OK", cancel = "Cancel", danger = false } = {}) {
    return new Promise((resolve) => {
      const root = $("#dialog-root");
      root.innerHTML = `<div class="modal-back"><div class="modal"><div class="label">// ${lang === "zh" ? "确认" : "Confirm"}</div><p class="dlg-msg">${esc(msg)}</p>
        <div class="actions">${cancel ? `<button class="btn" data-x>${esc(cancel)}</button>` : ""}<button class="btn ${danger ? "danger" : "primary"}" data-ok>${esc(ok)}</button></div></div></div>`;
      const done = (v) => { root.innerHTML = ""; resolve(v); };
      $("[data-ok]", root).onclick = () => done(true);
      const x = $("[data-x]", root); if (x) x.onclick = () => done(false);
    });
  }

  // ===================== data =====================
  // ---- tags: three quick-jump categories + any custom tags ----
  const CATS = [{ key: "band", label: "Band" }, { key: "anime", label: "Anime" }, { key: "games", label: "Games" }];
  const catOf = (t) => CATS.find((c) => c.key === String(t).toLowerCase());
  function cleanTags(v) {
    const arr = Array.isArray(v) ? v : typeof v === "string" ? v.split(/[,，、]/) : [];
    const out = [];
    arr.map((x) => String(x).trim()).filter(Boolean).forEach((x) => { const c = catOf(x); const k = c ? c.key : x; if (!out.some((y) => y.toLowerCase() === k.toLowerCase())) out.push(k); });
    return out;
  }
  const tagLabel = (t) => { const c = catOf(t); return c ? c.label : t; };
  const tagHash = (t) => "tag-" + encodeURIComponent(String(t).toLowerCase());
  const hasTag = (track, tag) => (track.tags || []).some((x) => x.toLowerCase() === String(tag).toLowerCase());
  const tagChips = (track) => (track.tags || []).length ? `<span class="tagchips">${track.tags.map((g) => `<a class="tagchip" href="#${tagHash(g)}">${esc(tagLabel(g))}</a>`).join("")}</span>` : "";
  const THEMES = ["gold", "chrome", "lightgold", "lightsilver", "custom"];
  function normalize(d) {
    d = d || {};
    const s = (d.site = d.site || {});
    s.title = s.title || "If? ACG in Jazz";
    if (s.theme === "purple") { s.theme = "custom"; s.custom = s.custom || { accent: "#a855f7", base: "dark" }; }
    s.theme = THEMES.includes(s.theme) ? s.theme : "gold";
    s.custom = { accent: /^#[0-9a-f]{6}$/i.test((s.custom || {}).accent || "") ? s.custom.accent : "#a855f7", base: (s.custom || {}).base === "light" ? "light" : "dark" };
    ["tagline", "about", "disclaimer", "statement"].forEach((k) => { if (!s[k] || typeof s[k] !== "object") s[k] = { en: s[k] || "", zh: "" }; });
    s.links = Array.isArray(s.links) ? s.links : [];
    const bi = (v) => (v && typeof v === "object" ? { en: v.en || "", zh: v.zh || "" } : { en: v || "", zh: "" });
    d.albums = (d.albums || []).map((a) => ({
      id: a.id || uid(), title: bi(a.title), artist: a.artist || "", year: a.year || "", cover: a.cover || "", description: bi(a.description),
      tracks: (a.tracks || []).map((t) => ({
        id: t.id || uid(), title: bi(t.title), original: bi(t.original), originalArtist: t.originalArtist || "",
        duration: t.duration || 0, audio: t.audio || "", audioName: t.audioName || "", about: bi(t.about), credits: bi(t.credits), lyrics: t.lyrics || "",
        tags: cleanTags(t.tags), mv: parseMv(t.mv), mvYt: parseYt(t.mvYt), mvCover: t.mvCover || "", keywords: t.keywords || "", covers: (Array.isArray(t.covers) ? t.covers : []).filter((x) => typeof x === "string" && x),
      })),
    }));
    // Art Gallery: song images + MV covers are included automatically (album covers are not);
    // extra = standalone artworks, hide = song images kept out of the gallery, thumbs = small preview per image
    const g = d.gallery && typeof d.gallery === "object" ? d.gallery : {};
    const strs = (v) => (Array.isArray(v) ? v : []).filter((x) => typeof x === "string" && x);
    d.gallery = {
      extra: (Array.isArray(g.extra) ? g.extra : []).filter((x) => x && typeof x.src === "string" && x.src).map((x) => ({ id: x.id || uid(), src: x.src, thumb: x.thumb || "", title: bi(x.title), tid: x.tid || "" })),
      hide: strs(g.hide),
      thumbs: Object.fromEntries(Object.entries(g.thumbs && typeof g.thumbs === "object" ? g.thumbs : {}).filter(([k, v]) => typeof v === "string" && v)),
      featured: typeof g.featured === "string" ? g.featured : "",
    };
    return d;
  }
  // Every gallery picture, in order: standalone works first, then songs (album order). Featured goes first.
  function galleryItems(d = DATA, withHidden = false) {
    const g = d.gallery, hide = new Set(g.hide), out = [], seen = new Set();
    const songOf = (tid) => { for (const a of d.albums) { const t = a.tracks.find((x) => x.id === tid); if (t) return { a, t }; } return null; };
    g.extra.forEach((x) => { const s = x.tid ? songOf(x.tid) : null; seen.add(x.src);
      out.push({ key: x.id, src: x.src, thumb: x.thumb || x.src, extra: x, title: x.title, aid: s ? s.a.id : "", tid: s ? s.t.id : "", mv: !!(s && hasMv(s.t)), kind: "extra" }); });
    d.albums.forEach((a) => a.tracks.forEach((t) => {
      [...(t.mvCover ? [[t.mvCover, "mv"]] : []), ...(t.covers || []).map((c) => [c, "song"])].forEach(([src, kind]) => {
        if (seen.has(src)) return; seen.add(src);
        const hidden = hide.has(src); if (hidden && !withHidden) return;
        out.push({ key: src, src, thumb: g.thumbs[src] || src, title: null, aid: a.id, tid: t.id, mv: hasMv(t), kind, hidden });
      });
    }));
    if (!withHidden && g.featured) { const i = out.findIndex((x) => x.key === g.featured || x.src === g.featured); if (i > 0) out.unshift(...out.splice(i, 1)); }
    return out;
  }
  // Drop gallery settings that point at images no longer in the library (run before saving)
  function pruneGallery(d) {
    const used = new Set(); d.gallery.extra.forEach((x) => used.add(x.src));
    d.albums.forEach((a) => a.tracks.forEach((t) => { if (t.mvCover) used.add(t.mvCover); (t.covers || []).forEach((c) => used.add(c)); }));
    d.gallery.thumbs = Object.fromEntries(Object.entries(d.gallery.thumbs).filter(([k]) => used.has(k)));
    d.gallery.hide = d.gallery.hide.filter((k) => used.has(k));
    if (d.gallery.featured && !used.has(d.gallery.featured) && !d.gallery.extra.some((x) => x.id === d.gallery.featured)) d.gallery.featured = "";
  }
  const thumbOf = (src) => (DATA.gallery && DATA.gallery.thumbs[src]) || src;
  let LIB;
  try { LIB = normalize(window.IFJ_LIBRARY ? JSON.parse(JSON.stringify(window.IFJ_LIBRARY)) : JSON.parse($("#library").textContent)); } catch { LIB = normalize({}); }
  let DATA = LIB;
  const findAlbum = (id) => DATA.albums.find((a) => a.id === id);
  const findTrack = (aid, tid) => { const a = findAlbum(aid); return a && a.tracks.find((t) => t.id === tid); };
  const albumOfTrack = (tid) => DATA.albums.find((a) => a.tracks.some((t) => t.id === tid));
  const keyOf = (aid, tid) => `${aid}/${tid}`;
  const allRefs = () => DATA.albums.flatMap((a) => a.tracks.map((t) => ({ aid: a.id, tid: t.id })));
  function coverHTML(album, extra = "") {
    if (album && album.cover) return `<img class="cover ${extra}" src="${esc(blobUrl(album.cover))}" alt="" loading="lazy">`;
    return `<div class="cover-ph ${extra}">${esc(initials(L(album && album.title)))}</div>`;
  }

  // A song's main picture: its own first image, otherwise the album cover
  const artRef = (a, t) => (t && t.covers && t.covers[0]) || (a && a.cover) || "";
  function artHTML(a, t, extra = "") {
    const r = artRef(a, t);
    return r ? `<img class="cover ${extra}" src="${esc(blobUrl(r))}" alt="" loading="lazy">` : coverHTML(a, extra);
  }

  // ===================== theme =====================
  let theme = store.get("theme", null) || LIB.site.theme;
  if (theme === "purple") theme = "custom";
  const CUSTOM_PROPS = ["--accent", "--accent-2", "--accent-3", "--on-accent", "--m1", "--m2", "--m3", "--line", "--line-strong", "--glow"];
  const hexRgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const mix = (a, b, t) => "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("");
  function customVars(c) {
    const A = hexRgb(c.accent), W = [255, 255, 255], K = [0, 0, 0], light = c.base === "light";
    const lum = (0.2126 * A[0] + 0.7152 * A[1] + 0.0722 * A[2]) / 255;
    const acc = light && lum > 0.62 ? mix(A, K, 0.35) : c.accent;          // keep contrast on a light page
    const AA = hexRgb(acc), rgb = AA.join(",");
    return { "--accent": acc, "--accent-2": light ? mix(AA, K, 0.35) : mix(AA, W, 0.4), "--accent-3": light ? mix(AA, W, 0.45) : mix(AA, K, 0.45),
      "--on-accent": ((0.2126 * AA[0] + 0.7152 * AA[1] + 0.0722 * AA[2]) / 255) > 0.55 ? "#111111" : "#ffffff",
      "--m1": mix(A, W, 0.86), "--m2": c.accent, "--m3": mix(A, K, 0.8),
      "--line": `rgba(${rgb},${light ? 0.22 : 0.16})`, "--line-strong": `rgba(${rgb},${light ? 0.5 : 0.42})`, "--glow": `rgba(${rgb},0.35)` };
  }
  function applyTheme(t) {
    theme = THEMES.includes(t) ? t : "gold";
    const root = document.documentElement, c = store.get("custom", null) || (DATA.site && DATA.site.custom) || LIB.site.custom;
    root.setAttribute("data-theme", theme);
    const light = theme === "lightgold" || theme === "lightsilver" || (theme === "custom" && c.base === "light");
    root.setAttribute("data-base", light ? "light" : "dark");
    CUSTOM_PROPS.forEach((p) => root.style.removeProperty(p));
    if (theme === "custom") Object.entries(customVars(c)).forEach(([k, v]) => root.style.setProperty(k, v));
    root.style.setProperty("--custom-dot", c.base === "light" ? `radial-gradient(circle, ${c.accent} 0 38%, #f4f3f0 40%)` : c.accent);
    $$("[data-theme-btn]").forEach((b) => b.classList.toggle("on", b.dataset.themeBtn === theme));
    const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.setAttribute("content", light ? "#f4f2ee" : "#050505");
    if (typeof Mesh !== "undefined" && Mesh && Mesh.recolor) Mesh.recolor();
  }
  $$("[data-theme-btn]").forEach((b) => b.addEventListener("click", () => { store.set("theme", b.dataset.themeBtn); applyTheme(b.dataset.themeBtn); }));

  // ===================== liked =====================
  let liked = new Set(store.get("liked", []));
  function toggleLike(aid, tid) {
    const k = keyOf(aid, tid);
    if (liked.has(k)) { liked.delete(k); toast(T("unliked_toast")); } else { liked.add(k); toast(T("liked_toast")); }
    store.set("liked", [...liked]); syncLikeButtons(); if (route.name === "liked") render();
  }
  function syncLikeButtons() {
    $$("[data-like]").forEach((b) => { const on = liked.has(b.dataset.like); b.classList.toggle("active", on); b.innerHTML = on ? SVG.heartFill : SVG.heart; b.setAttribute("aria-label", on ? T("unlike") : T("like")); });
    const cur = Player.current(); const pl = $("#p-like"); const on = cur && liked.has(keyOf(cur.aid, cur.tid));
    pl.classList.toggle("active", !!on); pl.innerHTML = on ? SVG.heartFill : SVG.heart;
  }

  // ===================== track table =====================
  function trackRow(aid, t, i, opts = {}) {
    const a = findAlbum(aid); const k = keyOf(aid, t.id);
    const sub = [L(t.original), t.originalArtist].filter(Boolean).join(" · ");
    return `<div class="track-row" data-ref="${esc(k)}" tabindex="0">
        <div class="no">${pad(i + 1)}</div>
        <div class="ti"><div class="n"><span class="nt">${esc(L(t.title))}</span>${hasMv(t) ? `<span class="mvchip">MV</span>` : ""}</div>${sub || (t.tags || []).length ? `<div class="o">${esc(sub)}${tagChips(t)}</div>` : ""}${opts.note ? opts.note(t) : ""}</div>
        ${opts.showAlbum ? `<div class="alb">${esc(L(a.title))}</div>` : "<div></div>"}
        <div class="dur">${fmt(t.duration)}</div>
        <div style="display:flex;align-items:center;padding-right:6px">
          <button class="icon-btn" data-like="${esc(k)}" aria-label="${T("like")}">${SVG.heart}</button>
          <button class="icon-btn" data-play="${esc(k)}" aria-label="${T("play")}">${SVG.play}</button>
        </div></div>`;
  }
  const trackList = (refs, opts) => `<div class="tracks">${refs.map((r, i) => trackRow(r.aid, findTrack(r.aid, r.tid), i, opts)).join("")}</div>`;
  // All tracks, grouped by album: a narrow side column shows each album's cover (sticky while its songs scroll by)
  function groupedTrackList(refs) {
    let n = 0; const groups = [];
    refs.forEach((r) => { const g = groups[groups.length - 1]; if (g && g.aid === r.aid) g.refs.push(r); else groups.push({ aid: r.aid, refs: [r] }); });
    return `<div class="tgroups">${groups.map((g) => {
      const a = findAlbum(g.aid), total = g.refs.reduce((s2, r) => s2 + ((findTrack(r.aid, r.tid) || {}).duration || 0), 0);
      return `<div class="tgroup"><a class="tg-side" href="#album-${esc(a.id)}" aria-label="${esc(L(a.title))}">
          <span class="tg-cover">${coverHTML(a)}</span>
          <span class="tg-meta"><span class="tg-name">${esc(L(a.title))}</span><span class="micro dim">${esc(a.year || "----")} · ${g.refs.length} ${lang === "zh" ? "首" : "TRK"} · ${fmt(total)}</span></span></a>
        <div class="tracks">${g.refs.map((r) => trackRow(r.aid, findTrack(r.aid, r.tid), n++, {})).join("")}</div></div>`;
    }).join("")}</div>`;
  }
  function bindTrackList(root, refs) {
    $$(".track-row[data-ref]", root).forEach((row) => {
      const [aid, tid] = row.dataset.ref.split("/");
      row.addEventListener("click", (e) => {
        if (e.target.closest("[data-play]")) {
          const cur = Player.current();
          if (cur && cur.aid === aid && cur.tid === tid) Player.toggle();
          else Player.playList(refs, refs.findIndex((r) => r.aid === aid && r.tid === tid));
          return;
        }
        if (e.target.closest("[data-like]")) { toggleLike(aid, tid); return; }
        if (e.target.closest(".tagchip")) return;
        openDrawer(aid, tid, refs);
      });
      row.addEventListener("keydown", (e) => { if (e.key === "Enter") openDrawer(aid, tid, refs); });
    });
    markPlaying(); syncLikeButtons();
  }
  function markPlaying() {
    const cur = Player.current(); const k = cur ? keyOf(cur.aid, cur.tid) : "";
    $$(".track-row[data-ref]").forEach((r) => {
      const on = r.dataset.ref === k;
      r.classList.toggle("playing", on); r.classList.toggle("paused", on && !Player.isPlaying());
      const no = $(".no", r); if (!no.dataset.n) no.dataset.n = no.textContent;
      no.innerHTML = on ? '<span class="eq"><i></i><i></i><i></i></span>' : no.dataset.n;
      const pb = $("[data-play]", r); if (pb) pb.innerHTML = on && Player.isPlaying() ? SVG.pause : SVG.play;
    });
  }

  // ===================== routing & views =====================
  const view = $("#view");
  let route = { name: "discover" };
  function parseRoute() {
    const h = decodeURIComponent(location.hash.replace(/^#/, ""));
    if (!h || h === "home") return { name: "discover" };
    if (h === "tracks") return { name: "discover", jump: "all-tracks" };
    if (["albums", "liked", "about", "gallery", "mv"].includes(h)) return { name: h };
    if (h === "edit" || h === "studio") return { name: "edit" };
    if (h.startsWith("album-")) return { name: "album", aid: h.slice(6) };
    if (h.startsWith("tag-")) return { name: "tag", tag: h.slice(4) };
    if (h === "search" || h.startsWith("search-")) return { name: "search", q: h.slice(7) };
    if (h.startsWith("song-")) { const tid = h.slice(5); const a = albumOfTrack(tid); return a ? { name: "album", aid: a.id, tid } : { name: "discover" }; }
    return { name: "discover" };
  }
  // Quick-jump row for the visual pages (MV, gallery): songs · gallery · MV, current page highlighted
  const jumprow = (cur, more = true) => `<div class="microrow">${[["tracks", T("jumpSongs")], ["gallery", T("gallery")], ["mv", "MV"]]
      .map(([k, label]) => `<a class="micro ${k === cur ? "on" : ""}" href="#${k}">${esc(label)}</a>`).join("")}
      ${more ? `<a class="micro" href="#about">${T("more")}</a>` : ""}</div>`;
  const microrow = () => {
    const curTag = route.name === "tag" ? String(route.tag).toLowerCase() : "";
    return `<div class="microrow">${CATS.map((c) => `<a class="micro" href="#${tagHash(c.key)}" ${curTag === c.key ? 'style="color:var(--accent)"' : ""}>${c.label}</a>`).join("")}
      <a class="micro" href="#about">${T("more")}</a></div>`;
  };

  // Horizontal album rail: arrow buttons, wheel → sideways, drag to scroll, keyboard, progress bar
  function setupRail(rail) {
    if (!rail) return;
    const wrap = rail.parentElement, prev = $("#rail-prev"), next = $("#rail-next"), thumb = $("#rail-thumb");
    const step = () => { const c = rail.querySelector(".album-card, a, article"); const w = c ? c.getBoundingClientRect().width + 14 : 240; return Math.max(w, Math.floor(rail.clientWidth / w) * w); };
    const go = (dir) => rail.scrollBy({ left: dir * step(), behavior: "smooth" });
    const update = () => {
      const max = rail.scrollWidth - rail.clientWidth, x = rail.scrollLeft, fits = max <= 2;
      wrap.classList.toggle("fits", fits);
      wrap.classList.toggle("at-start", x <= 2); wrap.classList.toggle("at-end", x >= max - 2);
      if (prev) prev.disabled = fits || x <= 2; if (next) next.disabled = fits || x >= max - 2;
      $$(".rail-btn").forEach(b => b.hidden = fits);
      if (thumb) { const r = rail.clientWidth / Math.max(rail.scrollWidth, 1); thumb.style.width = (r * 100) + "%"; thumb.style.left = (max > 0 ? (x / max) * (1 - r) * 100 : 0) + "%"; }
    };
    if (prev) prev.onclick = () => go(-1);
    if (next) next.onclick = () => go(1);
    rail.addEventListener("scroll", update, { passive: true });
    rail.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } });
    rail.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.shiftKey) return;
      const max = rail.scrollWidth - rail.clientWidth; if (max <= 2) return;
      const x = rail.scrollLeft;
      if ((e.deltaY < 0 && x <= 0) || (e.deltaY > 0 && x >= max - 1)) return; // let the page scroll at the ends
      e.preventDefault(); rail.scrollLeft += e.deltaY;
    }, { passive: false });
    // drag to scroll with a mouse (touch already scrolls natively)
    let down = false, sx = 0, sl = 0, moved = false;
    rail.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button !== 0) return; down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; });
    rail.addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; if (!moved && Math.abs(dx) > 5) { moved = true; rail.classList.add("dragging"); try { rail.setPointerCapture(e.pointerId); } catch {} } if (moved) rail.scrollLeft = sl - dx; });
    const end = () => { if (!down) return; down = false; rail.classList.remove("dragging"); };
    rail.addEventListener("pointerup", end); rail.addEventListener("pointercancel", end);
    rail.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    rail.addEventListener("dragstart", (e) => e.preventDefault());
    new ResizeObserver(update).observe(rail);
    update();
  }
  function albumCard(a, i) {
    return `<a class="album-card" href="#album-${encodeURIComponent(a.id)}">
        <div class="cover-wrap">${coverHTML(a)}<button class="icon-btn big play-fab" data-play-album="${esc(a.id)}" aria-label="${T("playAll")}">${SVG.play}</button></div>
        <div class="meta"><span class="micro">No. ${pad(i + 1)}</span><span class="micro dim">${esc(a.year || "----")} · ${a.tracks.length} ${lang === "zh" ? "首" : "TRK"}</span></div>
        <div class="t">${esc(L(a.title))}</div>${a.artist ? `<div class="s">${esc(a.artist)}</div>` : ""}</a>`;
  }
  function bindAlbumCards(root) {
    $$("[data-play-album]", root).forEach((b) => b.addEventListener("click", (e) => {
      e.preventDefault(); e.stopPropagation();
      const a = findAlbum(b.dataset.playAlbum); Player.playList(a.tracks.map((t) => ({ aid: a.id, tid: t.id })), 0);
    }));
  }

  function renderDiscover() {
    const s = DATA.site; const refs = allRefs();
    const total = DATA.albums.reduce((acc, a) => acc + a.tracks.reduce((x, t) => x + (t.duration || 0), 0), 0);
    const titleHTML = esc(s.title).replace(/^If\?/, '<span class="q">If?</span>');
    const statement = L(s.statement) || T("statement");
    view.innerHTML = `
      <section class="block hero">
        ${jumprow("")}
        <div class="art">${INSTR}</div>
        <div class="rule">${G}${G}</div>
        <h1>${titleHTML}</h1>
        <p class="tag">${esc(L(s.tagline))}</p>
        <div class="acts">
          <button class="btn primary" id="hero-play" ${refs.length ? "" : "disabled"}>${SVG.play} ${T("playAll")}</button>
          <a class="btn" href="#albums">${T("explore")} ${SVG.arrow}</a>
        </div>
      </section>
      <section class="block split">
        <div class="statement">
          ${jumprow("")}
          <span class="circle"></span>
          <h2>${esc(statement)}</h2>
          <div class="foot"><div class="rule">${G}</div><p>${esc((L(s.about) || "").slice(0, 220))}${(L(s.about) || "").length > 220 ? "…" : ""}</p></div>
        </div>
        <div class="cols">
          <div class="col g1">
            <a class="stat stat-link" href="#albums"><div class="big">${pad(DATA.albums.length)}</div><div class="rule">${G}</div><p>${T("inArchive")} ${SVG.arrow}</p></a>
            <a class="frame stat-link" href="#home" data-jump="all-tracks"><span class="label">${T("runtime")}</span><div class="big accent" style="font-size:clamp(26px,3vw,40px)">${fmt(total)}</div></a>
          </div>
          <div class="col g2">
            <div class="rule">${G}</div>
            <a class="stat stat-link mid" href="#gallery"><div class="big">${pad(galleryItems().length)}</div><div class="rule">${G}</div><p>${T("mvArtLabel")} ${SVG.arrow}</p></a>
            <a class="stat stat-link" href="#home" data-jump="all-tracks"><div class="big">${pad(refs.length)}</div><div class="rule">${G}</div><p>${T("tracksLabel")} ${SVG.arrow}</p></a>
          </div>
          <div class="col g3">
            <a class="stat stat-link" href="#mv"><div class="big">${pad(DATA.albums.reduce((n, a) => n + a.tracks.filter(hasMv).length, 0))}</div><div class="rule">${G}</div><p>${T("mvRelLabel")} ${SVG.arrow}</p></a>
            <div class="rule">${G}</div>
          </div>
        </div>
      </section>
      ${DATA.albums.length ? `<div class="sect"><h2><span class="idx">01</span>${T("latest")}</h2>
        <div class="rail-ctrl">
          <button class="icon-btn rail-btn" id="rail-prev" aria-label="${T("prevAlbums")}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m15 6-6 6 6 6"/></svg></button>
          <button class="icon-btn rail-btn" id="rail-next" aria-label="${T("nextAlbums")}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m9 6 6 6-6 6"/></svg></button>
          <a class="btn ghost" href="#albums">${T("albums")} ${SVG.arrow}</a>
        </div></div>
      <div class="album-rail-wrap"><div class="album-rail" id="album-rail" tabindex="0" aria-label="${T("latest")}">${DATA.albums.map(albumCard).join("")}</div>
        <div class="rail-bar" aria-hidden="true"><i id="rail-thumb"></i></div></div>` : ""}
      <section class="block ttable" id="all-tracks" style="margin-top:26px">
        <div class="lead">${jumprow("tracks", false)}<span class="micro">03 <span class="dim">· ${T("tracksCap")}</span></span><h2>${T("allTracks")}</h2>
          ${refs.length ? `<div><button class="btn primary" id="all-play">${SVG.play} ${T("playAll")}</button></div>` : ""}</div>
        <div class="rows">${refs.length ? groupedTrackList(refs) : `<div class="empty">${T("emptyAlbums")}</div>`}</div>
      </section>`;
    setupRail($("#album-rail"));
    const hp = $("#hero-play"); if (hp) hp.onclick = () => Player.playList(refs, 0);
    const ap = $("#all-play"); if (ap) ap.onclick = () => Player.playList(refs, 0);
    bindAlbumCards(view); bindTrackList(view, refs);
  }
  function renderAlbums() {
    view.innerHTML = `<section class="block block-pad">${jumprow("")}
        <div class="sect" style="margin:40px 0 0"><h2><span class="idx">//</span>${T("archive")}</h2><span class="micro dim">${DATA.albums.length} ${lang === "zh" ? "张" : "albums"}</span></div></section>
      ${DATA.albums.length ? `<div class="album-grid">${DATA.albums.map(albumCard).join("")}</div>` : `<div class="block empty">${T("emptyAlbums")}</div>`}`;
    bindAlbumCards(view);
  }
  function renderAlbum(aid) {
    const a = findAlbum(aid);
    if (!a) { view.innerHTML = `<div class="block empty">${T("notFound")}</div>`; return; }
    const i = DATA.albums.indexOf(a);
    const refs = a.tracks.map((t) => ({ aid: a.id, tid: t.id }));
    const total = a.tracks.reduce((x, t) => x + (t.duration || 0), 0);
    view.innerHTML = `
      <a class="back-link" href="#albums">${SVG.back} ${T("back")}</a>
      <section class="block block-pad">${jumprow("")}
        <div class="album-head" style="margin-top:26px">${coverHTML(a)}
          <div>
            <div class="micro">No. ${pad(i + 1)} <span class="dim">· ${esc(a.year || "----")} · ${a.tracks.length} ${T("tracks")} · ${fmt(total)}</span></div>
            <h1>${esc(L(a.title))}</h1>
            ${a.artist ? `<div class="muted" style="font-weight:600;letter-spacing:.04em">${esc(a.artist)}</div>` : ""}
            ${L(a.description) ? `<p class="desc">${prose(L(a.description))}</p>` : ""}
            <div class="rule" style="margin:18px 0">${G}${G}</div>
            <button class="btn primary" id="alb-play" ${refs.length ? "" : "disabled"}>${SVG.play} ${T("playAll")}</button>
          </div>
        </div>
      </section>
      <section class="block block-pad">${refs.length ? trackList(refs) : `<div class="empty">—</div>`}</section>`;
    $("#alb-play").onclick = () => Player.playList(refs, 0);
    bindTrackList(view, refs);
  }
  function renderLiked() {
    const refs = [...liked].map((k) => { const [aid, tid] = k.split("/"); return { aid, tid }; }).filter((r) => findTrack(r.aid, r.tid));
    view.innerHTML = `<section class="block ttable">
        <div class="lead"><span class="micro">♥ <span class="dim">· ${T("liked")}</span></span><h2>♥ ${T("liked")}</h2><span class="micro dim">${T("likedSub")}</span>
          ${refs.length ? `<div><button class="btn primary" id="liked-play">${SVG.play} ${T("playAll")}</button></div>` : ""}</div>
        <div class="rows">${refs.length ? trackList(refs, { showAlbum: true }) : `<div class="empty">${T("emptyLiked")}</div>`}</div></section>`;
    const lp = $("#liked-play"); if (lp) lp.onclick = () => Player.playList(refs, 0);
    bindTrackList(view, refs);
  }
  function renderTag(tag) {
    const refs = DATA.albums.flatMap((a) => a.tracks.filter((t) => hasTag(t, tag)).map((t) => ({ aid: a.id, tid: t.id })));
    const all = new Map();
    DATA.albums.forEach((a) => a.tracks.forEach((t) => (t.tags || []).forEach((g) => { const k = g.toLowerCase(); all.set(k, { g, n: ((all.get(k) || {}).n || 0) + 1 }); })));
    CATS.forEach((c) => { if (!all.has(c.key)) all.set(c.key, { g: c.key, n: 0 }); });
    const cloud = [...all.values()].sort((x, y) => (catOf(y.g) ? 1 : 0) - (catOf(x.g) ? 1 : 0) || y.n - x.n)
      .map(({ g, n }) => `<a class="tagchip big ${g.toLowerCase() === String(tag).toLowerCase() ? "on" : ""}" href="#${tagHash(g)}">${esc(tagLabel(g))} <span class="dim">${n}</span></a>`).join("");
    view.innerHTML = `<section class="block ttable">
        <div class="lead">${microrow()}<span class="micro">${T("tagged")} <span class="dim">· ${refs.length} ${T("tracks")}</span></span>
          <h2>${esc(tagLabel(tag))}</h2>
          ${refs.length ? `<div><button class="btn primary" id="tag-play">${SVG.play} ${T("playAll")}</button></div>` : ""}
          <div><div class="micro dim" style="margin-bottom:10px">${T("allTags")}</div><div class="tagcloud">${cloud}</div></div></div>
        <div class="rows">${refs.length ? trackList(refs, { showAlbum: true }) : `<div class="empty">${T("noTagged")}</div>`}</div></section>`;
    const tp = $("#tag-play"); if (tp) tp.onclick = () => Player.playList(refs, 0);
    bindTrackList(view, refs);
  }
  // MV wall: every song with an MV as a 16:9 card that plays in place (Bilibili or YouTube, by interface language)
  function renderMvList() {
    const list = DATA.albums.flatMap((a) => a.tracks.filter(hasMv).map((t) => ({ a, t })));
    const plats = (t) => [t.mv ? "Bilibili" : "", t.mvYt ? "YouTube" : ""].filter(Boolean);
    const card = ({ a, t }, n) => `<article class="mv-card">
        ${mvBlock(a, t)}
        <div class="mv-cap">
          <div class="mv-cap-t"><span class="micro dim">No. ${pad(n + 1)}</span><b>${esc(L(t.title))}</b>
            <span class="o">${esc([L(t.original), t.originalArtist].filter(Boolean).join(" · "))}</span></div>
          <div class="mv-cap-r"><span class="mv-plats">${plats(t).map((x) => `<span class="mvchip">${x}</span>`).join("")}</span>
            <a class="btn ghost mv-song" href="#song-${esc(t.id)}">${T("mvSongPage")} ${SVG.arrow}</a></div>
        </div></article>`;
    view.innerHTML = `<section class="block block-pad">${jumprow("mv")}
        <div class="sect gal-head" style="margin:40px 0 0"><h2><span class="idx">//</span>${T("mvListTitle")}</h2>
          <span class="micro dim">${list.length} MV</span></div>
        <p class="muted gal-lead">${T("mvListLead")}</p></section>
      ${list.length ? `<section class="mv-wall ${list.length === 1 ? "solo" : ""}">${list.map(card).join("")}</section>` : `<div class="block empty">${T("galleryEmpty")}</div>`}`;
  }
  // Home stats that jump to a section of the home page
  document.addEventListener("click", (e) => {
    // already on the home page: "Songs" (#tracks) scrolls smoothly instead of re-rendering
    const t = e.target.closest('a[href="#tracks"]');
    if (t && route.name === "discover" && document.getElementById("all-tracks")) { e.preventDefault(); document.getElementById("all-tracks").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    const j = e.target.closest("[data-jump]"); if (!j) return;
    const el = document.getElementById(j.dataset.jump); if (!el) return;
    e.preventDefault(); el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  // ===================== search =====================
  // Folds full-width / case / punctuation so "killkiss", "ＭｙＧＯ" or "迷星叫" all match.
  const fold = (v) => String(v || "").normalize("NFKC").toLowerCase().replace(/[\s·・\-_:：'’"“”!！?？.,，、。()（）\[\]【】「」『』~〜/|]+/g, " ").trim();
  const stripLrc = (v) => String(v || "").replace(/\[\d{1,2}:\d{1,2}(?:[.:]\d{1,3})?\]/g, "");
  function searchLib(q) {
    const terms = fold(q).split(" ").filter(Boolean);
    if (!terms.length) return { terms, tracks: [], albums: [] };
    const both = (v) => v && typeof v === "object" ? [v.en, v.zh] : [v];
    const tracks = [];
    DATA.albums.forEach((a) => a.tracks.forEach((t) => {
      const groups = [
        [10, [...both(t.title)]],
        [5, [...both(t.original), t.originalArtist, t.keywords, ...(t.tags || [])]],
        [3, [...both(a.title), a.artist]],
      ].map(([w, xs]) => [w, xs.map(fold).join(" | ")]);
      const lyr = stripLrc(t.lyrics);
      const lyrF = fold(lyr);
      let score = 0, lyricHit = null;
      for (const term of terms) {
        const g = groups.find(([, txt]) => txt.includes(term));
        if (g) { score += g[0]; continue; }
        if (lyrF.includes(term)) { score += 1; if (lyricHit == null) lyricHit = term; continue; }
        return;
      }
      const tt = fold(L(t.title));
      if (tt.startsWith(fold(q))) score += 6;
      let snip = "";
      if (lyricHit != null) {
        const line = lyr.split(/\r?\n/).map((x) => x.trim()).find((x) => fold(x).includes(lyricHit)) || "";
        const at = line.toLowerCase().indexOf(lyricHit);
        snip = at >= 0 ? esc(line.slice(0, at)) + "<mark>" + esc(line.slice(at, at + lyricHit.length)) + "</mark>" + esc(line.slice(at + lyricHit.length)) : esc(line);
      }
      tracks.push({ ref: { aid: a.id, tid: t.id }, score, snip });
    }));
    tracks.sort((x, y) => y.score - x.score);
    const albums = DATA.albums.filter((a) => { const txt = [a.title.en, a.title.zh, a.artist].map(fold).join(" | "); return terms.every((x) => txt.includes(x)); });
    return { terms, tracks, albums };
  }
  function renderSearch(q) {
    view.innerHTML = `<section class="block block-pad search-page">${jumprow("")}
        <div class="sect" style="margin:40px 0 18px"><h2><span class="idx">//</span>${T("search")}</h2></div>
        <div class="search-box">${SVG.search}<input type="search" id="search-in" value="${esc(q)}" placeholder="${esc(T("searchPh"))}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="${T("search")}">
          <button class="icon-btn" id="search-clear" aria-label="${T("clear")}" ${q ? "" : "hidden"}>${SVG.close}</button></div>
        <div class="micro dim" id="search-meta" style="margin-top:12px"></div></section>
      <section class="block block-pad" id="search-res"></section>`;
    const inp = $("#search-in"), clr = $("#search-clear"); let tmr;
    const run = () => {
      const v = inp.value; clr.hidden = !v;
      setHash(v.trim() ? "search-" + encodeURIComponent(v) : "search");
      showResults(v);
    };
    inp.addEventListener("input", () => { clearTimeout(tmr); tmr = setTimeout(run, 90); });
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") inp.blur(); if (e.key === "Escape" && inp.value) { e.stopPropagation(); inp.value = ""; run(); } });
    clr.onclick = () => { inp.value = ""; run(); inp.focus(); };
    showResults(q);
    if (!q) setTimeout(() => { try { inp.focus({ preventScroll: true }); } catch {} }, 30);
  }
  function showResults(q) {
    const box = $("#search-res"), meta = $("#search-meta"); if (!box) return;
    const r = searchLib(q);
    if (!r.terms.length) {
      const all = new Map(); DATA.albums.forEach((a) => a.tracks.forEach((t) => (t.tags || []).forEach((g) => { const k = g.toLowerCase(); all.set(k, { g, n: ((all.get(k) || {}).n || 0) + 1 }); })));
      const cloud = [...all.values()].sort((x, y) => (catOf(y.g) ? 1 : 0) - (catOf(x.g) ? 1 : 0) || y.n - x.n).map(({ g, n }) => `<a class="tagchip big" href="#${tagHash(g)}">${esc(tagLabel(g))} <span class="dim">${n}</span></a>`).join("");
      meta.textContent = T("searchHint");
      box.innerHTML = cloud ? `<div class="micro dim" style="margin-bottom:12px">${T("tryTags")}</div><div class="tagcloud">${cloud}</div>` : "";
      return;
    }
    meta.textContent = `${r.tracks.length} ${T("results")}`;
    if (!r.tracks.length && !r.albums.length) { box.innerHTML = `<div class="empty">${T("noResults")}</div>`; return; }
    const refs = r.tracks.map((x) => x.ref);
    const snips = new Map(r.tracks.map((x) => [x.ref.tid, x.snip]));
    box.innerHTML = (r.albums.length ? `<div class="micro" style="margin-bottom:10px">${T("albumsFound")}</div>
        <div class="search-albums">${r.albums.map((a) => `<a class="search-album" href="#album-${encodeURIComponent(a.id)}">${coverHTML(a)}<span><b>${esc(L(a.title))}</b><span class="dim">${esc(a.artist)}${a.year ? " · " + esc(a.year) : ""}</span></span></a>`).join("")}</div>` : "")
      + (refs.length ? trackList(refs, { showAlbum: true, note: (t) => snips.get(t.id) ? `<div class="o hit"><span class="micro">${T("inLyrics")}</span> ${snips.get(t.id)}</div>` : "" }) : "");
    bindTrackList(box, refs);
  }

  // ===================== art gallery =====================
  const Gallery = {
    refs() { const seen = new Set(), out = []; galleryItems().forEach((it) => { if (it.tid && !seen.has(it.tid)) { seen.add(it.tid); out.push({ aid: it.aid, tid: it.tid }); } }); return out; },
    play(it) {
      if (!it || !it.tid) return;
      const cur = Player.current(); if (cur && cur.tid === it.tid) { Player.toggle(); return; }
      const refs = this.refs(); Player.playList(refs, Math.max(0, refs.findIndex((r) => r.tid === it.tid)));
    },
  };
  function galCaption(it) {
    const t = it.tid ? findTrack(it.aid, it.tid) : null;
    const title = (it.title && L(it.title)) || (t ? L(t.title) : "");
    return { title, sub: t ? L(t.original) : "" };
  }
  // Gallery search: matches song / artwork titles (both languages), album, original work, artist, tags and keywords
  let galQuery = "";
  function galText(it) {
    const a = it.aid ? findAlbum(it.aid) : null, t = it.tid ? findTrack(it.aid, it.tid) : null;
    const bits = [];
    if (it.title) bits.push(it.title.en, it.title.zh);
    if (t) bits.push(t.title.en, t.title.zh, t.original.en, t.original.zh, t.originalArtist, t.keywords, ...(t.tags || []));
    if (a) bits.push(a.title.en, a.title.zh, a.artist);
    if (it.mv) bits.push("mv");
    return fold(bits.filter(Boolean).join(" "));
  }
  function renderGallery() {
    const all = galleryItems(), q = fold(galQuery);
    const items = q ? all.filter((it) => q.split(" ").every((w) => galText(it).includes(w))) : all;
    const hero = q ? null : items[0], rest = q ? items : items.slice(1);
    const tile = (it, n) => { const c = galCaption(it);
      return `<button class="gal-tile" data-gi="${n}" aria-label="${esc(c.title || "Artwork")}"><img src="${esc(blobUrl(it.thumb))}" alt="" loading="lazy">
        <span class="gal-cap"><b>${esc(c.title)}</b>${c.sub ? `<span>${esc(c.sub)}</span>` : ""}</span>${it.mv ? `<span class="mvchip gal-mv">MV</span>` : ""}</button>`; };
    view.innerHTML = `<section class="block block-pad">${jumprow("gallery")}
        <div class="sect gal-head" style="margin:40px 0 0"><h2><span class="idx">//</span>${T("galleryTitle")}</h2>
          <span class="micro dim" id="gal-count">${q ? `${items.length} / ${all.length}` : all.length} ${T("works")}</span>
          ${all.length ? `<button class="btn primary" id="gal-show">${SVG.play} ${T("slideshow")}</button>` : ""}</div>
        <p class="muted gal-lead">${T("galleryLead")}</p>
        ${all.length ? `<label class="gal-search">${SVG.search || ""}<input type="search" id="gal-q" value="${esc(galQuery)}" placeholder="${T("galSearchPh")}" autocomplete="off" spellcheck="false">
          <button class="gal-clear" id="gal-clear" ${galQuery ? "" : "hidden"} aria-label="${T("clear")}">${SVG.close}</button></label>` : ""}</section>
      ${!all.length ? `<div class="block empty">${T("galleryEmpty")}</div>` : !items.length ? `<div class="block empty gal-none">${T("galNoMatch")}</div>` : `
      ${hero ? `<section class="gal-hero-wrap"><button class="gal-hero" data-gi="0">
          <img src="${esc(blobUrl(hero.src))}" alt="">
          <span class="gal-hero-cap"><span class="micro">${T("latestUpdate")}</span><b>${esc(galCaption(hero).title)}</b>${galCaption(hero).sub ? `<span>${esc(galCaption(hero).sub)}</span>` : ""}</span></button></section>` : ""}
      ${rest.length ? `<section class="gal-grid">${rest.map((it, k) => tile(it, k + (hero ? 1 : 0))).join("")}</section>` : ""}`}`;
    $$("[data-gi]", view).forEach((b) => b.addEventListener("click", () => Lightbox.open(items, +b.dataset.gi, { caption: true, slideshow: true })));
    // the slideshow plays the search results when a search is active
    const gs = $("#gal-show"); if (gs) gs.onclick = () => Show.open(undefined, q && items.length ? items.map((x) => x.key) : null);
    const gq = $("#gal-q");
    if (gq) {
      let tmr = 0;
      gq.addEventListener("input", () => { clearTimeout(tmr); tmr = setTimeout(() => { galQuery = gq.value; const pos = gq.selectionStart; renderGallery(); const n = $("#gal-q"); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch {} } }, 180); });
      gq.addEventListener("keydown", (e) => { if (e.key === "Escape" && gq.value) { e.stopPropagation(); galQuery = ""; renderGallery(); const n = $("#gal-q"); if (n) n.focus(); } });
    }
    const gc = $("#gal-clear"); if (gc) gc.onclick = (e) => { e.preventDefault(); galQuery = ""; renderGallery(); const n = $("#gal-q"); if (n) n.focus(); };
  }

  // ---- Slideshow ("放映模式"): full screen, cross-fading stills. With music on, each song's images
  // play while that song plays, and the show moves on with the music. ----
  const Show = (() => {
    let el = null, items = [], groups = [], music = true, gi = 0, ii = 0, idx = 0, timer = null, poll = null, paused = false, idleT = null, lastTid = "";
    const SPEEDS = [10, 15, 30];
    let speed = store.get("showSpeed", 15); if (!SPEEDS.includes(speed)) speed = 15;
    const songGroups = () => groups.filter((g) => g.ref);
    const cur = () => music ? songGroups()[gi].imgs[ii % songGroups()[gi].imgs.length] : items[idx];
    let only = null;
    function build() {
      items = galleryItems(); if (only) { const keep = new Set(only); items = items.filter((x) => keep.has(x.key)); } groups = []; const m = new Map();
      items.forEach((it) => { const k = it.tid || ""; if (!m.has(k)) { const g = { ref: it.tid ? { aid: it.aid, tid: it.tid } : null, imgs: [] }; m.set(k, g); groups.push(g); } m.get(k).imgs.push(it); });
    }
    const ico = {
      prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m15 6-6 6 6 6"/></svg>',
      next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m9 6 6 6-6 6"/></svg>',
      note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
      noteOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path d="M3 3l18 18"/></svg>',
      prevSong: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',
      nextSong: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg>',
      fsOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
      fsOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',
    };
    // Fullscreen: real fullscreen where the browser allows it (computers, Android, iPad).
    // iPhone Safari only allows it for videos, so there the button explains "Add to Home Screen" instead.
    const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
    const fsOk = () => !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
    const standalone = () => { try { return matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches || navigator.standalone === true; } catch { return false; } };
    function fsEnter() {
      const f = el.requestFullscreen || el.webkitRequestFullscreen; if (!f) return;
      try { const r = f.call(el); if (r && r.then) r.then(() => { if (el) el.dataset.fs = "1"; syncUI(); }).catch(() => {}); else { el.dataset.fs = "1"; } } catch {}
    }
    function fsExit() { if (!el) return; el.dataset.fsBtn = "1"; try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch {} }
    // iPhone landscape with Safari's bars still showing → suggest the swipe (once per rotation)
    let freeScroll = false, savedY = 0, hintedFor = "";
    function barsShowing() { const short = Math.min(screen.width, screen.height); return innerWidth > innerHeight && short - innerHeight > 30; }
    // iPhone: pin the slideshow to exactly the area on screen, even if the page underneath is wider or scrolled
    function fitView() {
      if (!el || !freeScroll || !window.visualViewport) return;
      const v = visualViewport, st = el.style;
      st.left = v.offsetLeft + "px"; st.top = v.offsetTop + "px"; st.width = v.width + "px"; st.height = v.height + "px"; st.right = st.bottom = "auto";
      if (cv && curImg) onResize();
    }
    function barHint() {
      if (!el || !freeScroll) return;
      const o = innerWidth > innerHeight ? "land" : "port";
      if (o === "land" && barsShowing() && hintedFor !== o) { hintedFor = o; toast(T("shSwipeUp"), 3500); }
      if (o === "port") hintedFor = "";
    }
    function fsToggle() {
      if (fsOk()) { if (fsEl()) fsExit(); else fsEnter(); return; }
      const tip = $(".sh-tip", el); if (tip) { tip.hidden = !tip.hidden; return; }
    }
    function frame() {
      el.innerHTML = `<canvas class="sh-canvas"></canvas>
        <div class="sh-bar"><i></i></div>
        <div class="sh-ui">
          <div class="sh-cap"><div class="micro sh-n"></div><b class="sh-t"></b><span class="sh-s"></span></div>
          <div class="sh-ctl">
            <button class="icon-btn" data-sh="prevSong" title="${T("shPrevSong")}">${ico.prevSong}</button>
            <button class="icon-btn" data-sh="prev" title="${T("shPrev")}">${ico.prev}</button>
            <button class="icon-btn big" data-sh="pause" title="${T("shPause")}">${SVG.pause}</button>
            <button class="icon-btn" data-sh="next" title="${T("shNext")}">${ico.next}</button>
            <button class="icon-btn" data-sh="nextSong" title="${T("shNextSong")}">${ico.nextSong}</button>
          </div>
          <div class="sh-opt">
            <button class="icon-btn" data-sh="music"></button>
            <button class="btn ghost sh-speed" data-sh="speed" title="${T("shSpeed")}"></button>
            <button class="icon-btn" data-sh="fs"></button>
            <button class="icon-btn" data-sh="exit" title="${T("shExit")}">${SVG.close}</button>
          </div>
        </div>
        <div class="sh-tip" hidden><b>${T("shFsTipT")}</b><p>${T("shFsTip")}</p><button class="btn" data-sh="tipClose">${T("ok")}</button></div>`;
    }
    function syncUI() {
      if (!el) return;
      const mb = $('[data-sh="music"]', el); mb.innerHTML = music ? ico.note : ico.noteOff; mb.title = T(music ? "shMusicOn" : "shMusicOff"); mb.classList.toggle("active", music);
      mb.disabled = !songGroups().length;
      $$('[data-sh="prevSong"], [data-sh="nextSong"]', el).forEach((b) => (b.hidden = !music));
      const pb = $('[data-sh="pause"]', el); pb.innerHTML = paused ? SVG.play : SVG.pause; pb.title = T(paused ? "shPlay" : "shPause");
      $('[data-sh="speed"]', el).textContent = speed + "s";
      const fb = $('[data-sh="fs"]', el), on = !!fsEl();
      fb.innerHTML = on ? ico.fsOff : ico.fsOn; fb.title = T(on ? "shFsOff" : "shFsOn"); fb.hidden = standalone() && !fsOk();
      el.classList.toggle("paused", paused);
    }
    // ---- canvas renderer: each slide is drawn once into a "frame" (blurred backdrop + whole image),
    // and slides change with a Dip to Black: fade out to black, hold briefly, fade the next image in ----
    let cv = null, cx = null, W = 0, H = 0, curFrame = null, curImg = null, anim = 0, seq = 0;
    const FADE_OUT = 650, HOLD = 180, FADE_IN = 750;
    function sizeCanvas() {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      W = Math.max(2, Math.round(innerWidth * dpr)); H = Math.max(2, Math.round(innerHeight * dpr));
      cv.width = W; cv.height = H;
    }
    function makeFrame(img) {
      const f = document.createElement("canvas"); f.width = W; f.height = H;
      const g = f.getContext("2d"); g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
      if (img) {
        const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
        // blurred backdrop: shrink to a tiny image, then scale it up smoothly (works in every browser)
        const s1 = document.createElement("canvas"); s1.width = 32; s1.height = 18; s1.getContext("2d").drawImage(img, 0, 0, 32, 18);
        const s2 = document.createElement("canvas"); s2.width = 128; s2.height = 72; const g2 = s2.getContext("2d"); g2.imageSmoothingQuality = "high"; g2.drawImage(s1, 0, 0, 128, 72);
        const cover = Math.max(W / 128, H / 72) * 1.08;
        g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
        g.drawImage(s2, (W - 128 * cover) / 2, (H - 72 * cover) / 2, 128 * cover, 72 * cover);
        g.fillStyle = "rgba(0,0,0,.55)"; g.fillRect(0, 0, W, H);
        const k = Math.min(W / iw, H / ih), dw = iw * k, dh = ih * k;
        g.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
      }
      return f;
    }
    const ease = (t) => t * t * (3 - 2 * t);
    function paint(frame, dark) {
      cx.globalCompositeOperation = "copy";
      if (frame) cx.drawImage(frame, 0, 0); else { cx.fillStyle = "#000"; cx.fillRect(0, 0, W, H); }
      if (dark > 0) { cx.globalCompositeOperation = "source-over"; cx.fillStyle = `rgba(0,0,0,${dark})`; cx.fillRect(0, 0, W, H); }
    }
    function dissolve(to) {
      cancelAnimationFrame(anim);
      const from = curFrame; curFrame = to;
      // first slide: no fade-out, just come up from black
      const out = from ? FADE_OUT : 0, hold = from ? HOLD : 0, total = out + hold + FADE_IN;
      const t0 = performance.now();
      const tick = (now) => {
        if (!el) return;
        const t = now - t0;
        if (t < out) paint(from, ease(t / out));
        else if (t < out + hold) paint(null, 1);
        else if (t < total) paint(to, 1 - ease((t - out - hold) / FADE_IN));
        else { paint(to, 0); return; }
        anim = requestAnimationFrame(tick);
      };
      anim = requestAnimationFrame(tick);
    }
    const loadImg = (src) => new Promise((ok) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = src; });
    function onResize() {
      if (!el) return;
      cancelAnimationFrame(anim); sizeCanvas();
      curFrame = makeFrame(curImg); cx.globalCompositeOperation = "copy"; cx.drawImage(curFrame, 0, 0);
    }
    async function show() {
      const it = cur(); if (!it) return;
      const my = ++seq;
      const c = galCaption(it);
      $(".sh-t", el).textContent = c.title; $(".sh-s", el).textContent = c.sub;
      $(".sh-n", el).textContent = music ? `${pad((ii % songGroups()[gi].imgs.length) + 1)} / ${pad(songGroups()[gi].imgs.length)}` : `${pad(idx + 1)} / ${pad(items.length)}`;
      const bar = $(".sh-bar i", el); bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = `shbar ${speed}s linear forwards`;
      arm();
      const img = await loadImg(blobUrl(it.src));
      if (!el || my !== seq) return;
      curImg = img; dissolve(makeFrame(img));
      const nx = music ? songGroups()[gi].imgs[(ii + 1) % songGroups()[gi].imgs.length] : items[(idx + 1) % items.length];
      if (nx) { const im = new Image(); im.src = blobUrl(nx.src); }
    }
    function arm() { clearTimeout(timer); if (!paused) timer = setTimeout(() => step(1), speed * 1000); }
    // One pause/play for both the pictures and the music
    function setPaused(v) {
      paused = v; syncUI(); arm();
      if (!music) return;
      if (v) Player.audio.pause(); else if (!Player.isPlaying()) { if (Player.current()) Player.audio.play().catch(() => {}); else startSong(); }
    }
    // Pausing from the lock screen / headphones pauses the show too (and the other way round)
    function onAudioPause() { if (el && music && !paused && !Player.audio.ended) { paused = true; syncUI(); arm(); } }
    function onAudioPlay() { if (el && music && paused) { paused = false; syncUI(); arm(); } }
    function step(d) {
      if (music) { const n = songGroups()[gi].imgs.length; ii = (ii + d + n) % n; }
      else idx = (idx + d + items.length) % items.length;
      show();
    }
    function startSong() {
      const sg = songGroups(); if (!sg.length) return;
      const refs = sg.map((g) => g.ref), c = Player.current();
      lastTid = refs[gi].tid;
      if (!c || c.tid !== refs[gi].tid || !Player.ordered) Player.playList(refs, gi, true);
      else if (!Player.isPlaying()) Player.toggle();
    }
    function checkTrack() {
      if (!el || !music) return;
      const c = Player.current(); if (!c || c.tid === lastTid) return;
      lastTid = c.tid;
      const j = songGroups().findIndex((g) => g.ref.tid === c.tid);
      if (j >= 0 && j !== gi) { gi = j; ii = 0; show(); }
    }
    function setMusic(on) {
      const it = cur(); music = on && songGroups().length > 0; store.set("showMusic", music);
      if (music) { gi = Math.max(0, songGroups().findIndex((g) => g.ref.tid === (it && it.tid))); ii = Math.max(0, songGroups()[gi].imgs.indexOf(it)); if (!paused) startSong(); }
      else { idx = Math.max(0, items.indexOf(it)); Player.audio.pause(); }
      syncUI(); show();
    }
    function wake() { if (!el) return; el.classList.remove("idle"); clearTimeout(idleT); idleT = setTimeout(() => el && el.classList.add("idle"), 2600); }
    function onKey(e) {
      if (!el) return;
      const k = e.key;
      if (k === "Escape") close();
      else if (k === "ArrowRight") step(1);
      else if (k === "ArrowLeft") step(-1);
      else if (k === " ") setPaused(!paused);
      else return;
      e.preventDefault(); e.stopImmediatePropagation(); wake();
    }
    function onFs() {
      if (!el) return;
      if (!fsEl()) {
        // leaving fullscreen with the button keeps the slideshow open; leaving it with Esc / Back closes it as before
        if (el.dataset.fsBtn === "1") { el.dataset.fsBtn = ""; el.dataset.fs = ""; }
        else if (el.dataset.fs === "1") return close();
      }
      syncUI();
    }
    function open(startKey, subset) {
      only = subset && subset.length ? subset : null;
      build(); if (!items.length) return;
      close();
      music = store.get("showMusic", true) && songGroups().length > 0;
      paused = false; gi = 0; ii = 0; idx = 0;
      if (startKey) {
        const it = items.find((x) => x.key === startKey);
        if (it) { idx = items.indexOf(it); if (music) { if (it.tid) { gi = songGroups().findIndex((g) => g.ref.tid === it.tid); ii = songGroups()[gi].imgs.indexOf(it); } else music = false; } }
      }
      el = document.createElement("div"); el.className = "slideshow"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", T("slideshow"));
      document.body.appendChild(el); document.documentElement.classList.add("slideshow-open");
      // iPhone (no fullscreen API): Safari only tucks its address bar away when the page itself is scrolled.
      // So the page underneath stays scrollable here, and one upward swipe on the picture hides the bar in landscape.
      freeScroll = !fsOk() && ("ontouchstart" in window || navigator.maxTouchPoints > 0);
      if (freeScroll) {
        savedY = scrollY; document.documentElement.classList.add("sh-free"); barHint();
        if (window.visualViewport) { visualViewport.addEventListener("resize", fitView); visualViewport.addEventListener("scroll", fitView); fitView(); }
      }
      frame(); syncUI();
      cv = $(".sh-canvas", el); cx = cv.getContext("2d"); curFrame = null; curImg = null; sizeCanvas();
      addEventListener("resize", onResize); addEventListener("resize", barHint);
      Player.audio.addEventListener("pause", onAudioPause); Player.audio.addEventListener("play", onAudioPlay);
      el.addEventListener("click", (e) => {
        const b = e.target.closest("[data-sh]");
        if (!b) { if (e.pointerType === "touch" || "ontouchstart" in window) { el.classList.toggle("idle"); clearTimeout(idleT); } return; }
        const a = b.dataset.sh;
        if (a === "prev") step(-1); else if (a === "next") step(1);
        else if (a === "pause") setPaused(!paused);
        else if (a === "prevSong") Player.prev(); else if (a === "nextSong") Player.next();
        else if (a === "music") setMusic(!music);
        else if (a === "speed") { speed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]; store.set("showSpeed", speed); syncUI(); show(); }
        else if (a === "fs") fsToggle();
        else if (a === "tipClose") { const tip = $(".sh-tip", el); if (tip) tip.hidden = true; }
        else if (a === "exit") return close();
        wake();
      });
      el.addEventListener("mousemove", wake);
      document.addEventListener("keydown", onKey, true);
      document.addEventListener("fullscreenchange", onFs); document.addEventListener("webkitfullscreenchange", onFs);
      try { if (el.requestFullscreen && !matchMedia("(hover: none)").matches) el.requestFullscreen().then(() => { if (el) el.dataset.fs = "1"; }).catch(() => {}); } catch {}
      if (music) startSong();
      show(); wake();
      try { if (matchMedia("(orientation: portrait) and (max-width: 700px)").matches) toast(T("shRotate"), 3500); } catch {}
      poll = setInterval(checkTrack, 400);
    }
    function close() {
      if (!el) return;
      clearTimeout(timer); clearTimeout(idleT); clearInterval(poll); cancelAnimationFrame(anim); seq++;
      removeEventListener("resize", onResize); removeEventListener("resize", barHint); curFrame = curImg = null;
      Player.audio.removeEventListener("pause", onAudioPause); Player.audio.removeEventListener("play", onAudioPlay);
      document.removeEventListener("keydown", onKey, true); document.removeEventListener("fullscreenchange", onFs); document.removeEventListener("webkitfullscreenchange", onFs);
      const node = el; el = null; node.remove(); document.documentElement.classList.remove("slideshow-open", "sh-free");
      if (freeScroll) {
        freeScroll = false; scrollTo(0, savedY);
        if (window.visualViewport) { visualViewport.removeEventListener("resize", fitView); visualViewport.removeEventListener("scroll", fitView); }
      }
      try { if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch {}
    }
    return { open, close, isOpen: () => !!el, musicOn: () => !!el && music };
  })();

  function renderAbout() {
    const s = DATA.site; const links = s.links.filter((l) => l && /^https?:\/\//.test(l.url || ""));
    view.innerHTML = `<section class="block block-pad about-page">${jumprow("")}
        <h1>${esc(s.title)}</h1><div class="rule" style="margin-bottom:22px">${G}${G}</div>
        <div class="prose">${prose(L(s.about))}</div>
        ${links.length ? `<div class="links">${links.map((l) => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label || l.url)} ${SVG.arrow}</a>`).join("")}</div>` : ""}
        ${L(s.disclaimer) ? `<div class="disclaimer">${prose(L(s.disclaimer))}</div>` : ""}</section>`;
  }

  function render() {
    route = parseRoute();
    if (route.name !== "edit") DATA = LIB;
    $$("[data-nav]").forEach((n) => n.classList.toggle("active", n.dataset.nav === route.name || (route.name === "album" && n.dataset.nav === "albums")));
    if (route.name === "edit") { Editor.render(); return; }
    if (route.name === "discover") { renderDiscover(); if (route.jump) requestAnimationFrame(() => { const el = document.getElementById(route.jump); if (el) el.scrollIntoView({ block: "start" }); }); }
    else if (route.name === "albums") renderAlbums();
    else if (route.name === "album") renderAlbum(route.aid);
    else if (route.name === "liked") renderLiked();
    else if (route.name === "about") renderAbout();
    else if (route.name === "tag") renderTag(route.tag);
    else if (route.name === "search") renderSearch(route.q);
    else if (route.name === "gallery") renderGallery();
    else if (route.name === "mv") renderMvList();
    if (route.name === "album" && route.tid && findTrack(route.aid, route.tid)) openDrawer(route.aid, route.tid, null, true);
    else closeDrawer(true);
    applySiteTitle();
    Settings.applyPrefs();
    window.scrollTo(0, 0);
  }
  function applySiteTitle() {
    const t = LIB.site.title || "If? ACG in Jazz";
    const sub = t.replace(/^If\?\s*/, "").toUpperCase() || "ACG IN JAZZ";
    $$("[data-site-sub]").forEach((e) => (e.textContent = sub));
    if (!Player.current()) document.title = t;
  }
  addEventListener("scroll", () => {
    const i = $("#scroll-ind"); if (!i) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    i.style.top = (max > 0 ? (scrollY / max) * 82 : 0) + "%";
  }, { passive: true });

  // ===================== drawer =====================
  let drawerRef = null;
  // ---- MV (Bilibili embed): shows a cover first; the player loads only when clicked ----
  function mvBlock(a, t) {
    const cr = (t.covers && t.covers[0]) || a.cover; const cov = cr ? esc(blobUrl(cr)) : "";
    const art = t.mvCover ? `<img class="mv-img" src="${esc(blobUrl(t.mvCover))}" alt="">`
      : cov ? `<img class="mv-blur" src="${cov}" alt=""><img class="mv-sq" src="${cov}" alt="" onload="if(Math.abs(this.naturalWidth/this.naturalHeight-16/9)<0.12)this.classList.add('fill')">` : "";
    const p = mvPick(t), o = mvOther(t), lbl = (x) => T(x.kind === "yt" ? "watchOnYt" : "watchOnBili");
    return `<div class="mv-block"><div class="mv-frame" data-mv="${esc(p.kind + ":" + p.id)}">${art}
        <button class="mv-play" data-mvplay><span class="mv-btn">${SVG.play}</span><span class="micro">${T("playMv")}</span></button></div>
      <div class="mv-links"><a class="mv-link" href="${esc(mvUrl(p))}" target="_blank" rel="noopener">${lbl(p)} ${SVG.ext}</a>${o ? `<a class="mv-link alt" href="${esc(mvUrl(o))}" target="_blank" rel="noopener">${lbl(o)} ${SVG.ext}</a>` : ""}</div></div>`;
  }
  // Drawer media: MV (if any) + the song's images, with a thumbnail strip and a full-screen viewer
  function mediaItems(t) { return [...(hasMv(t) ? [{ mv: true }] : []), ...(t.covers || []).map((src) => ({ src }))]; }
  function mediaMain(a, t, it) {
    if (it.mv) return mvBlock(a, t);
    const u = esc(blobUrl(it.src)), zi = (t.covers || []).indexOf(it.src);
    return `<button class="art-main" data-zoom="${zi}" aria-label="View image"><img class="art-bg" src="${u}" alt=""><img class="art-img" src="${u}" alt=""></button>`;
  }
  function mediaBlock(a, t) {
    const items = mediaItems(t);
    if (!items.length) return coverHTML(a);
    const thumbs = items.length > 1 ? `<div class="art-thumbs">${items.map((it, i) => `<button class="art-thumb ${i ? "" : "on"}" data-thumb="${i}" aria-label="${it.mv ? "MV" : "Image " + i}">${it.mv
      ? `<span class="mv-tile">${SVG.play}<b>MV</b></span>` : `<img src="${esc(blobUrl(thumbOf(it.src)))}" alt="" loading="lazy">`}</button>`).join("")}</div>` : "";
    return `<div class="art-gallery"><div class="art-stage">${mediaMain(a, t, items[0])}</div>${thumbs}</div>`;
  }
  document.addEventListener("click", (e) => {
    const th = e.target.closest("[data-thumb]");
    if (th && drawerRef) {
      const a = findAlbum(drawerRef.aid), t = findTrack(drawerRef.aid, drawerRef.tid); if (!a || !t) return;
      const it = mediaItems(t)[+th.dataset.thumb]; if (!it) return;
      MV.stop(); $("#drawer .art-stage").innerHTML = mediaMain(a, t, it);
      $$("#drawer .art-thumb").forEach((b) => b.classList.toggle("on", b === th));
      return;
    }
    const z = e.target.closest("[data-zoom]");
    if (z && drawerRef) { const t = findTrack(drawerRef.aid, drawerRef.tid); if (t) Lightbox.open((t.covers || []).map((src) => ({ src })), +z.dataset.zoom); }
  });
  // Full-screen image viewer. Items: { src, aid?, tid?, title?, mv? } — songs get a caption with Play / MV / Slideshow.
  const Lightbox = (() => {
    let list = [], i = 0, el = null, opts = {};
    const capOf = (it) => {
      const t = it.tid ? findTrack(it.aid, it.tid) : null;
      const title = (it.title && L(it.title)) || (t ? L(t.title) : "");
      const sub = t ? [it.title && L(it.title) ? L(t.title) : "", L(t.original)].filter(Boolean).join(" · ") : "";
      return { title, sub, t };
    };
    function draw() {
      const it = list[i], c = opts.caption ? capOf(it) : null;
      el.innerHTML = `<img class="lb-img" src="${esc(blobUrl(it.src))}" alt="">
        <button class="icon-btn lb-close" data-lbx aria-label="Close">${SVG.close}</button>
        ${list.length > 1 ? `<button class="icon-btn lb-nav prev" data-lbp aria-label="${T("shPrev")}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m15 6-6 6 6 6"/></svg></button>
        <button class="icon-btn lb-nav next" data-lbn aria-label="${T("shNext")}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m9 6 6 6-6 6"/></svg></button>` : ""}
        ${c && (c.title || opts.slideshow) ? `<div class="lb-cap"><div class="lb-t"><div class="micro">${list.length > 1 ? `${pad(i + 1)} / ${pad(list.length)}` : ""}</div><b>${esc(c.title)}</b>${c.sub ? `<span>${esc(c.sub)}</span>` : ""}</div>
          <div class="lb-acts">${c.t ? `<button class="btn primary" data-lbplay></button>` : ""}${c.t && hasMv(c.t) ? `<button class="btn" data-lbmv>${T("watchMv")}</button>` : ""}${opts.slideshow ? `<button class="btn" data-lbshow>${T("slideshow")}</button>` : ""}</div></div>`
          : list.length > 1 ? `<div class="lb-count micro">${i + 1} / ${list.length}</div>` : ""}`;
      [list[i + 1], list[i - 1]].forEach((n) => { if (n) { const im = new Image(); im.src = blobUrl(n.src); } });
      syncPlay();
    }
    function syncPlay() {
      const b = el && $("[data-lbplay]", el); if (!b) return;
      const it = list[i], cur = Player.current(), on = !!(cur && it && cur.tid === it.tid && Player.isPlaying());
      b.innerHTML = on ? `${SVG.pause} ${T("pause")}` : `${SVG.play} ${T("play")}`;
    }
    const go = (d) => { if (!el || list.length < 2) return; i = (i + d + list.length) % list.length; draw(); };
    function open(l, at, o = {}) {
      if (!l.length) return; close(); list = l; opts = o; i = Math.max(0, Math.min(at || 0, l.length - 1));
      el = document.createElement("div"); el.className = "lightbox"; document.body.appendChild(el); draw();
      Player.audio.addEventListener("play", syncPlay); Player.audio.addEventListener("pause", syncPlay);
      let sx = null;
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-lbp]")) return go(-1);
        if (e.target.closest("[data-lbn]")) return go(1);
        if (e.target.closest("[data-lbplay]")) return Gallery.play(list[i]);
        if (e.target.closest("[data-lbmv]")) { const it = list[i]; close(); return openMv(it.tid); }
        if (e.target.closest("[data-lbshow]")) { const k = list[i].key; close(); return Show.open(k); }
        if (e.target === el || e.target.closest("[data-lbx]")) close();
      });
      el.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
      el.addEventListener("touchend", (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); sx = null; });
    }
    function close() { if (el) { el.remove(); el = null; Player.audio.removeEventListener("play", syncPlay); Player.audio.removeEventListener("pause", syncPlay); } }
    document.addEventListener("keydown", (e) => { if (!el) return; if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); if (e.key === "Escape") { e.stopImmediatePropagation(); close(); } }, true);
    return { open, close, isOpen: () => !!el };
  })();
  // Open a song's page and start its MV
  function openMv(tid) {
    if (!tid) return;
    const h = "#song-" + tid;
    if (location.hash === h) render(); else location.hash = h;
    setTimeout(() => MV.start($("#drawer .mv-frame")), 80);
  }
  const MV = {
    start(f) {
      if (!f || f.classList.contains("live")) return;
      this.stop();
      f._idle = f.innerHTML; f.classList.add("live");
      Player.audio.pause();
      const v = f.dataset.mv, yt = v.startsWith("yt:"), id = v.replace(/^(yt|bili):/, "");
      // YouTube refuses to play inside a page opened straight from the computer (file://, no referrer → "Error 153")
      if (yt && location.protocol === "file:") {
        f.innerHTML = `<div class="mv-local"><p>${T("ytLocal")}</p><a class="btn primary" href="${esc(ytLink(id))}" target="_blank" rel="noopener">${T("watchOnYt")} ${SVG.ext}</a></div>`;
        return;
      }
      f.innerHTML = `<iframe src="${esc(yt ? ytEmbed(id) : mvEmbed(id))}" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen scrolling="no" frameborder="0" referrerpolicy="strict-origin-when-cross-origin" title="MV"></iframe>`;
    },
    stop() { $$(".mv-frame.live").forEach((f) => { f.classList.remove("live"); f.innerHTML = f._idle || ""; }); },
  };
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-mvplay]"); if (b) MV.start(b.closest(".mv-frame")); });
  function openDrawer(aid, tid, refs, fromRoute) {
    drawerRef = { aid, tid, refs };
    const d0 = $("#drawer .mv-frame.live"); if (d0) MV.stop();
    const a = findAlbum(aid), t = findTrack(aid, tid), idx = a.tracks.indexOf(t), k = keyOf(aid, tid);
    const cur = Player.current(); const isCur = cur && cur.aid === aid && cur.tid === tid && Player.isPlaying();
    const d = $("#drawer");
    d.innerHTML = `
      <button class="icon-btn close" data-close aria-label="Close">${SVG.close}</button>
      <div class="micro">${T("tracksCap")} ${pad(idx + 1)} <span class="dim">· ${esc(L(a.title))}</span></div>
      <h2>${esc(L(t.title))}</h2>
      ${L(t.original) ? `<div class="muted">${T("original")}: ${esc(L(t.original))}</div>` : ""}
      ${mediaBlock(a, t)}
      <div class="drawer-actions">
        <button class="btn primary" data-dplay>${isCur ? SVG.pause + " " + T("pause") : SVG.play + " " + T("play")}</button>
        <button class="icon-btn" data-like="${esc(k)}">${SVG.heart}</button>
      </div>
      <dl class="kv">
        ${L(t.original) ? `<dt>${T("original")}</dt><dd>${esc(L(t.original))}</dd>` : ""}
        ${t.originalArtist ? `<dt>${T("originalArtist")}</dt><dd>${esc(t.originalArtist)}</dd>` : ""}
        <dt>${T("album")}</dt><dd><a href="#album-${encodeURIComponent(a.id)}">${esc(L(a.title))}</a></dd>
        <dt>${T("duration")}</dt><dd class="mono">${fmt(t.duration)}</dd>
        ${a.year ? `<dt>${T("year")}</dt><dd class="mono">${esc(a.year)}</dd>` : ""}
        ${(t.tags || []).length ? `<dt>${T("tags")}</dt><dd>${tagChips(t)}</dd>` : ""}
      </dl>
      <div class="blockline"><div class="label">// ${T("aboutTrack")}</div>
        <div class="prose">${L(t.about) ? prose(L(t.about)) : `<span class="dim">${T("noAbout")}</span>`}</div></div>
      ${L(t.credits) ? `<div class="blockline"><div class="label">// ${T("credits")}</div><div class="prose">${prose(L(t.credits))}</div></div>` : ""}`;
    d.classList.add("open"); d.setAttribute("aria-hidden", "false"); $("#scrim").classList.add("open");
    $("[data-close]", d).onclick = () => closeDrawer();
    $("[data-dplay]", d).onclick = () => {
      const c = Player.current();
      if (c && c.aid === aid && c.tid === tid) return Player.toggle();
      const list = refs || a.tracks.map((x) => ({ aid, tid: x.id }));
      Player.playList(list, Math.max(0, list.findIndex((r) => r.aid === aid && r.tid === tid)));
    };
    $("[data-like]", d).onclick = () => toggleLike(aid, tid);
    $$(".tagchip", d).forEach((c) => c.addEventListener("click", () => closeDrawer(true)));
    syncLikeButtons();
    if (!fromRoute && route.name === "album") setHash("song-" + tid);
  }
  function closeDrawer(silent) {
    drawerRef = null; MV.stop();
    const d = $("#drawer"); d.classList.remove("open"); d.setAttribute("aria-hidden", "true"); $("#scrim").classList.remove("open");
    if (!silent && route.name === "album") setHash("album-" + route.aid);
  }
  $("#scrim").addEventListener("click", () => { closeDrawer(); Settings.close(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeDrawer(); Settings.close(); NP.close(); $("#queue").classList.remove("open"); }
    if (e.key === " " && !/INPUT|TEXTAREA|BUTTON|A|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); Player.toggle(); }
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && route.name !== "edit") {
      e.preventDefault(); const si = $("#search-in"); if (si) si.focus(); else location.hash = "#search";
    }
  });

  // ===================== lyrics / now playing =====================
  function parseLyrics(src) {
    if (!src || !src.trim()) return null;
    const lines = []; const re = /\[(\d{1,2}):(\d{1,2}(?:[.:]\d{1,3})?)\]/g; let timed = false;
    src.split(/\r?\n/).forEach((raw) => {
      const stamps = [...raw.matchAll(re)]; const text = raw.replace(re, "").trim();
      if (stamps.length) { timed = true; stamps.forEach((m) => lines.push({ t: parseInt(m[1], 10) * 60 + parseFloat(m[2].replace(":", ".")), text })); }
    });
    if (timed) return { timed: true, lines: lines.filter((l) => l.text).sort((a, b) => a.t - b.t) };
    return { timed: false, text: src };
  }
  const NP = {
    tab: "lyrics", lyr: null, lastIdx: -1,
    open() { if (!Player.current()) return; document.documentElement.classList.add("np-open"); $("#np").classList.add("open"); $("#np").setAttribute("aria-hidden", "false"); this.render(); },
    close() { document.documentElement.classList.remove("np-open"); const n = $("#np"); if (!n) return; n.classList.remove("open"); n.setAttribute("aria-hidden", "true"); },
    isOpen() { const n = $("#np"); return !!n && n.classList.contains("open"); },
    render() {
      const cur = Player.current(); if (!cur) return;
      const a = Player.album(cur), t = Player.track(cur); if (!a || !t) return;
      const art = artRef(a, t);
      $("#np-bg").style.backgroundImage = art ? `url("${blobUrl(art)}")` : "none";
      $("#vinyl-art").innerHTML = art ? `<img src="${esc(blobUrl(art))}" alt="">` : `<div class="cover-ph">${esc(initials(L(a.title)))}</div>`;
      $("#np-title").innerHTML = `<div class="micro">${T("nowPlaying")} <span class="dim">· ${esc(L(a.title))}</span></div>
        <h2>${esc(L(t.title))}</h2><div class="o">${esc([L(t.original), t.originalArtist].filter(Boolean).join(" · "))}</div>`;
      $$(".tab", $("#np")).forEach((b) => b.classList.toggle("on", b.dataset.tab === this.tab));
      const pane = $("#np-pane"); this.lastIdx = -1;
      if (this.tab === "lyrics") {
        this.lyr = parseLyrics(t.lyrics);
        if (!this.lyr) pane.innerHTML = `<div class="lyrics plain"><p class="dim">${T("noLyrics")}</p></div>`;
        else if (this.lyr.timed) {
          pane.innerHTML = `<div class="lyrics">${this.lyr.lines.map((l, i) => `<p data-i="${i}">${esc(l.text)}</p>`).join("")}</div>`;
          $$(".lyrics p", pane).forEach((p) => p.addEventListener("click", () => Player.seek(this.lyr.lines[+p.dataset.i].t)));
          this.sync(true);
        } else pane.innerHTML = `<div class="lyrics plain"><p>${esc(this.lyr.text)}</p></div>`;
      } else {
        this.lyr = null;
        pane.innerHTML = `<div class="prose">${L(t.about) ? prose(L(t.about)) : `<span class="dim">${T("noAbout")}</span>`}</div>
          <dl class="kv">${L(t.original) ? `<dt>${T("original")}</dt><dd>${esc(L(t.original))}</dd>` : ""}${t.originalArtist ? `<dt>${T("originalArtist")}</dt><dd>${esc(t.originalArtist)}</dd>` : ""}</dl>
          ${L(t.credits) ? `<div class="blockline"><div class="label">// ${T("credits")}</div><div class="prose">${prose(L(t.credits))}</div></div>` : ""}`;
      }
      $("#vinyl").classList.toggle("spinning", Player.isPlaying());
    },
    sync(force) {
      if (!this.isOpen() || !this.lyr || !this.lyr.timed) return;
      const time = Player.audio.currentTime + 0.15; let idx = -1;
      for (let i = 0; i < this.lyr.lines.length; i++) { if (this.lyr.lines[i].t <= time) idx = i; else break; }
      if (idx === this.lastIdx && !force) return;
      this.lastIdx = idx;
      const ps = $$("#np-pane .lyrics p"); ps.forEach((p, i) => p.classList.toggle("on", i === idx));
      const el = ps[Math.max(idx, 0)];
      if (el) { const pane = $("#np-pane"); pane.scrollTo({ top: el.offsetTop - pane.clientHeight / 2 + el.clientHeight / 2, behavior: force ? "auto" : "smooth" }); }
    },
  };
  $("#np-close").onclick = () => NP.close();
  $("#p-now").onclick = () => (NP.isOpen() ? NP.close() : NP.open());
  $$("#np .tab").forEach((b) => b.addEventListener("click", () => { NP.tab = b.dataset.tab; NP.render(); }));

  // ===================== player =====================
  // Fallback for iPhone/iPad Safari: when the browser can't stream a hosted file directly,
  // download it with fetch() and play it from a local blob: URL instead.
  const MediaFB = {
    cache: new Map(), busy: null,
    remember(ref, url) { this.cache.set(ref, url); while (this.cache.size > 4) { const k = this.cache.keys().next().value; try { URL.revokeObjectURL(this.cache.get(k)); } catch {} this.cache.delete(k); } },
    async recover(A) {
      const ref = A.dataset.ref; if (!ref || A.dataset.fb || this.busy === ref) return false;
      this.busy = ref; A.dataset.fb = "1";
      toast(T("loadingAudio"), 8000);
      try {
        const r = await fetch(blobUrl(ref), { credentials: "include" });
        if (!r.ok) throw new Error("HTTP " + r.status);
        let b = await r.blob();
        if (!b.type || b.type === "application/octet-stream") b = new Blob([b], { type: "audio/mp4" });
        const url = URL.createObjectURL(b); this.remember(ref, url);
        if (A.dataset.ref !== ref) return true; // user moved on
        A.src = url;
        try { await A.play(); toast(""); $("#toast").classList.remove("show"); } catch { toast(T("tapPlay"), 4000); }
        return true;
      } catch (e) { toast(T("noAudio")); return false; }
      finally { if (this.busy === ref) this.busy = null; }
    },
  };
  const Player = {
    audio: $("#audio"), list: [], order: [], pos: -1, source: null,
    shuffle: store.get("shuffle", false), repeat: store.get("repeat", "all"),
    current() { return this.pos >= 0 ? this.list[this.order[this.pos]] : null; },
    album(r) { return (this.source || DATA).albums.find((a) => a.id === r.aid); },
    track(r) { const a = this.album(r); return a && a.tracks.find((t) => t.id === r.tid); },
    isPlaying() { return !this.audio.paused && !this.audio.ended; },
    buildOrder(startIdx) {
      this.order = this.list.map((_, i) => i);
      if (this.shuffle && !this.ordered) {
        for (let i = this.order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [this.order[i], this.order[j]] = [this.order[j], this.order[i]]; }
        const at = this.order.indexOf(startIdx); if (at > 0) { this.order.splice(at, 1); this.order.unshift(startIdx); }
        return 0;
      }
      return startIdx;
    },
    playList(refs, idx, ordered = false) { if (!refs.length) return; this.ordered = ordered; this.source = DATA; this.list = refs.slice(); this.pos = this.buildOrder(Math.max(0, idx)); this.load(true); },
    load(autoplay, dir = 1, tries = 0) {
      const cur = this.current(); if (!cur) return;
      const t = this.track(cur);
      if (!t || !t.audio) { toast(T("noAudio")); if (tries < this.list.length - 1) this.step(dir, autoplay, tries + 1); this.updateUI(); return; }
      this.audio.dataset.ref = t.audio; this.audio.dataset.fb = "";
      const cached = MediaFB.cache.get(t.audio);
      this.audio.src = cached || blobUrl(t.audio);
      if (cached) this.audio.dataset.fb = "1";
      if (autoplay) this.audio.play().catch(() => {});
      this.updateUI(); this.mediaSession(t);
    },
    step(dir, autoplay = true, tries = 0) {
      if (!this.list.length) return;
      let p = this.pos + dir;
      if (p >= this.order.length) { if (this.repeat === "off" && tries === 0 && !Show.musicOn()) { this.audio.pause(); return; } p = 0; }
      if (p < 0) p = this.order.length - 1;
      this.pos = p; this.load(autoplay, dir, tries);
    },
    next() { this.step(1); },
    prev() { if (this.audio.currentTime > 3) { this.audio.currentTime = 0; return; } this.step(-1); },
    toggle() {
      if (!this.current()) { const r = allRefs(); if (r.length) this.playList(r, 0); return; }
      if (!this.audio.src) { this.load(true); return; }
      if (this.audio.paused) this.audio.play().catch(() => {}); else this.audio.pause();
    },
    seek(sec) { if (isFinite(sec)) { this.audio.currentTime = sec; if (this.audio.paused) this.audio.play().catch(() => {}); } },
    updateUI() {
      const cur = this.current(); const playing = this.isPlaying();
      $("#p-play").innerHTML = playing ? SVG.pause : SVG.play;
      $("#p-play").setAttribute("aria-label", playing ? T("pause") : T("play"));
      const a = cur && this.album(cur), t = cur && this.track(cur);
      if (a && t) { $("#p-cover").innerHTML = artHTML(a, t); $("#p-title").textContent = L(t.title); $("#p-sub").textContent = L(t.original) || L(a.title); document.title = `${L(t.title)} — ${LIB.site.title}`; }
      else $("#p-sub").textContent = T("idle");
      $("#p-shuffle").classList.toggle("active", this.shuffle);
      $("#p-repeat").classList.toggle("active", this.repeat !== "off");
      $("#p-repeat").innerHTML = this.repeat === "one" ? SVG.repeat1 : SVG.repeat;
      $("#vinyl").classList.toggle("spinning", playing);
      $("#orbit-wrap").classList.toggle("live", playing);
      markPlaying(); syncLikeButtons(); renderQueue();
      if (drawerRef) {
        const btn = $("#drawer [data-dplay]"); const isCur = cur && cur.aid === drawerRef.aid && cur.tid === drawerRef.tid && playing;
        if (btn) btn.innerHTML = isCur ? SVG.pause + " " + T("pause") : SVG.play + " " + T("play");
      }
      if (NP.isOpen() && t) { const shown = $("#np-title h2"); if (shown && shown.textContent !== L(t.title)) NP.render(); }
    },
    mediaSession(t) {
      if (!("mediaSession" in navigator)) return;
      const a = this.album(this.current());
      try {
        navigator.mediaSession.metadata = new MediaMetadata({ title: L(t.title), artist: a.artist || LIB.site.title, album: L(a.title),
          artwork: artRef(a, t) ? [{ src: new URL(blobUrl(artRef(a, t)), location.href).href }] : [] });
        navigator.mediaSession.setActionHandler("play", () => this.audio.play());
        navigator.mediaSession.setActionHandler("pause", () => this.audio.pause());
        navigator.mediaSession.setActionHandler("previoustrack", () => this.prev());
        navigator.mediaSession.setActionHandler("nexttrack", () => this.next());
      } catch {}
    },
  };
  const A = Player.audio;
  A.volume = store.get("vol", 85) / 100;
  const vol = $("#p-vol"); vol.value = Math.round(A.volume * 100); vol.style.setProperty("--pct", vol.value + "%");
  vol.addEventListener("input", () => { A.volume = vol.value / 100; store.set("vol", +vol.value); vol.style.setProperty("--pct", vol.value + "%"); });
  $("#p-play").onclick = () => Player.toggle();
  $("#p-next").onclick = () => Player.next();
  $("#p-prev").onclick = () => Player.prev();
  $("#p-shuffle").onclick = () => { Player.shuffle = !Player.shuffle; Player.ordered = false; store.set("shuffle", Player.shuffle); if (Player.list.length) { const ci = Player.order[Player.pos]; Player.pos = Player.buildOrder(ci); } toast(T(Player.shuffle ? "shuffleOn" : "shuffleOff")); Player.updateUI(); };
  $("#p-repeat").onclick = () => { Player.repeat = { off: "all", all: "one", one: "off" }[Player.repeat]; store.set("repeat", Player.repeat); toast(T({ off: "repeatOff", all: "repeatAll", one: "repeatOne" }[Player.repeat])); Player.updateUI(); };
  $("#p-like").onclick = () => { const c = Player.current(); if (c) toggleLike(c.aid, c.tid); };
  $("#p-queue").onclick = (e) => { e.stopPropagation(); $("#queue").classList.toggle("open"); renderQueue(); };
  document.addEventListener("click", (e) => { if (!e.target.closest("#queue") && !e.target.closest("#p-queue")) $("#queue").classList.remove("open"); });
  const bar = $("#p-bar"); let seeking = false;
  bar.addEventListener("input", () => { seeking = true; bar.style.setProperty("--pct", bar.value / 10 + "%"); $("#p-cur").textContent = fmt((bar.value / 1000) * (A.duration || 0)); });
  bar.addEventListener("change", () => { seeking = false; if (A.duration) A.currentTime = (bar.value / 1000) * A.duration; });
  A.addEventListener("timeupdate", () => { if (!seeking && A.duration) { const v = (A.currentTime / A.duration) * 1000; bar.value = v; bar.style.setProperty("--pct", v / 10 + "%"); $("#p-cur").textContent = A.currentTime < 1 ? "0:00" : fmt(A.currentTime); } });
  A.addEventListener("loadedmetadata", () => { $("#p-dur").textContent = fmt(A.duration); });
  A.addEventListener("play", () => { MV.stop(); Player.updateUI(); });
  A.addEventListener("pause", () => Player.updateUI());
  A.addEventListener("ended", () => { if (Player.repeat === "one") { A.currentTime = 0; A.play().catch(() => {}); } else if (store.get("autoNext", true) || Show.musicOn()) Player.next(); else Player.updateUI(); });
  A.addEventListener("error", () => {
    if (!A.getAttribute("src")) return;
    if (!A.dataset.fb && A.dataset.ref) { MediaFB.recover(A); return; }
    toast(T("noAudio"));
  });
  function renderQueue() {
    const q = $("#queue"); if (!q.classList.contains("open")) return;
    if (!Player.list.length) { q.innerHTML = `<div class="label">// ${T("queue")}</div><div class="empty">${T("queueEmpty")}</div>`; return; }
    q.innerHTML = `<div class="label" style="margin-bottom:10px">// ${T("queue")} <span class="dim">${Player.order.length}</span></div><div class="tracks">` +
      Player.order.map((li, p) => { const r = Player.list[li]; const t = Player.track(r); const a = Player.album(r); if (!t) return "";
        return `<div class="track-row ${p === Player.pos ? "playing" : ""}" data-qpos="${p}"><div class="no">${pad(p + 1)}</div><div class="ti"><div class="n">${esc(L(t.title))}</div><div class="o">${esc(L(a.title))}</div></div><div class="dur" style="padding-right:8px">${fmt(t.duration)}</div></div>`; }).join("") + "</div>";
    $$("[data-qpos]", q).forEach((row) => row.addEventListener("click", () => { Player.pos = +row.dataset.qpos; Player.load(true); }));
  }

  // ===================== mini visualizer (decorative) =====================
  const Viz = {
    canvas: $("#viz"), level: new Array(22).fill(0.06),
    loop() {
      const c = this.canvas, g = c.getContext("2d"), W = c.width, H = c.height, N = 22, bw = W / N;
      g.clearRect(0, 0, W, H);
      const playing = Player.isPlaying(), now = performance.now() / 1000;
      const col = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#c9a86a";
      g.fillStyle = col;
      for (let i = 0; i < N; i++) {
        const target = playing ? 0.18 + 0.62 * Math.abs(Math.sin(now * (1.3 + (i % 5) * 0.37) + i * 0.9)) * (0.55 + 0.45 * Math.sin(now * 0.7 + i)) * (1 - i / (N * 1.6)) : 0.05;
        this.level[i] += (target - this.level[i]) * 0.18;
        const h = Math.max(2, this.level[i] * H); g.fillRect(i * bw + 1, H - h, bw - 4, h);
      }
      NP.sync();
      requestAnimationFrame(() => this.loop());
    },
  };

  // ===================== wireframe mesh background =====================
  const Mesh = (() => {
    const c = $("#mesh"); const g = c.getContext("2d");
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, t = 0, rgb = "201,168,106", speed = 0.004, lastDraw = 0;
    function recolor() {
      const v = getComputedStyle(document.documentElement).getPropertyValue("--mesh").trim() || getComputedStyle(document.documentElement).getPropertyValue("--m1").trim();
      const m = /^#?([0-9a-f]{6})$/i.exec(v); if (m) { const n = parseInt(m[1], 16); rgb = `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`; }
      if (reduce) draw();
    }
    function resize() { const dpr = Math.min(1.5, devicePixelRatio || 1); W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; c.style.width = W + "px"; c.style.height = H + "px"; g.setTransform(dpr, 0, 0, dpr, 0, 0); if (reduce) draw(); }
    function surface(ox, oy, sw, sh, rot, phase, rows, cols, alpha) {
      const pts = [];
      for (let i = 0; i <= rows; i++) {
        const row = []; const v = i / rows;
        for (let j = 0; j <= cols; j++) {
          const u = j / cols;
          const wave = Math.sin(u * 5.2 + t + phase) * 0.5 + Math.sin(v * 3.1 + u * 2.3 - t * 0.7 + phase) * 0.35;
          const x = u * sw, y = v * sh * (0.45 + 0.55 * Math.sin(u * Math.PI)) + wave * sh * 0.18;
          row.push([ox + x * Math.cos(rot) - y * Math.sin(rot), oy + x * Math.sin(rot) + y * Math.cos(rot)]);
        }
        pts.push(row);
      }
      g.lineWidth = 0.7;
      for (let i = 0; i <= rows; i++) {
        g.strokeStyle = `rgba(${rgb},${alpha * (0.35 + 0.65 * Math.sin((i / rows) * Math.PI))})`;
        g.beginPath(); pts[i].forEach(([x, y], j) => (j ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
      }
      g.strokeStyle = `rgba(${rgb},${alpha * 0.45})`;
      for (let j = 0; j <= cols; j += 2) { g.beginPath(); for (let i = 0; i <= rows; i++) { const [x, y] = pts[i][j]; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    }
    function draw() {
      g.clearRect(0, 0, W, H);
      surface(-W * 0.08, H * 0.62, W * 0.62, H * 0.42, -0.32, 0, 22, 44, 0.16);
      surface(W * 0.62, -H * 0.05, W * 0.48, H * 0.3, 0.38, 2.1, 16, 34, 0.1);
    }
    function loop(now) {
      const target = NP.isOpen() && Player.isPlaying() ? 0.03 : Player.isPlaying() ? 0.012 : 0.004;
      speed += (target - speed) * 0.05;
      if (document.documentElement.classList.contains("calm")) { if (!lastDraw) { draw(); lastDraw = now; } requestAnimationFrame(loop); return; }
      if (now - lastDraw > 33 && !document.hidden) { t += speed * ((now - lastDraw) / 16.7); lastDraw = now; draw(); }
      requestAnimationFrame(loop);
    }
    addEventListener("resize", resize);
    resize(); recolor();
    if (!reduce) requestAnimationFrame(loop); else draw();
    return { recolor };
  })();

  /*__EDITOR__*/

  // ===================== visitor settings panel =====================
  const Settings = (() => {
    const el = $("#settings");
    const isOpen = () => el.classList.contains("open");
    function applyPrefs() {
      const root = document.documentElement;
      root.classList.toggle("calm", store.get("motion", "on") === "off");
      root.classList.toggle("big-text", store.get("textSize", "m") === "l");
      $$(".planet-art").forEach((svg) => { try { root.classList.contains("calm") ? svg.pauseAnimations() : svg.unpauseAnimations(); } catch {} });
    }
    const seg = (name, opts, cur) => `<div class="seg" data-seg="${name}">${opts.map(([v, l]) => `<button type="button" data-v="${v}" class="${String(cur) === String(v) ? "on" : ""}">${l}</button>`).join("")}</div>`;
    function render() {
      const vc = store.get("custom", null); const c = vc || LIB.site.custom;
      const themes = [["gold", T("tGold")], ["chrome", T("tChrome")], ["lightgold", T("tLightgold")], ["lightsilver", T("tLightsilver")], ["custom", T("tCustom")]];
      el.innerHTML = `
        <button class="icon-btn close" data-sclose aria-label="Close">${SVG.close}</button>
        <div class="micro">// ${T("settings")}</div><h2>${T("settings")}</h2>
        <div class="sgroup"><div class="label">${T("sTheme")}</div>
          <div class="theme-grid">${themes.map(([k, l]) => `<button type="button" class="theme-card ${theme === k ? "on" : ""}" data-pick-theme="${k}"><span class="sw" data-sw="${k}"></span><span>${l}</span></button>`).join("")}</div></div>
        <div class="sgroup"><div class="label">${T("sCustom")}</div>
          <div class="hint">${T("sCustomHint")}</div>
          <div style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap">
            <input type="color" id="s-cc" value="${esc(c.accent)}"><input type="text" id="s-hex" value="${esc(c.accent)}" maxlength="7" style="max-width:120px">
            ${seg("base", [["dark", T("dark")], ["light", T("light")]], c.base)}
          </div>
          <div class="tagpick" style="margin-top:10px">${["#a855f7", "#e11d48", "#0ea5e9", "#10b981", "#f97316", "#d4af37", "#94a3b8"].map((x) => `<button type="button" class="swatch" data-swatch="${x}" style="background:${x}" title="${x}"></button>`).join("")}
            ${vc ? `<button type="button" class="btn ghost" id="s-sitecolor" style="padding:4px 8px">${T("siteColor")}</button>` : ""}</div></div>
        <div class="sgroup"><div class="label">${T("sLang")}</div>${seg("lang", [["en", "English"], ["zh", "中文"]], lang)}</div>
        <div class="sgroup"><div class="label">${T("sMotion")}</div><div class="hint">${T("sMotionHint")}</div>${seg("motion", [["on", T("on")], ["off", T("off")]], store.get("motion", "on"))}</div>
        <div class="sgroup"><div class="label">${T("sText")}</div>${seg("textSize", [["m", T("standard")], ["l", T("large")]], store.get("textSize", "m"))}</div>
        <div class="sgroup"><div class="label">${T("sPlay")}</div>
          <div class="srow"><span>${T("sAutoNext")}</span>${seg("autoNext", [["true", T("on")], ["false", T("off")]], store.get("autoNext", true))}</div></div>
        <div class="sgroup"><button class="btn" id="s-reset">${T("sReset")}</button><p class="hint" style="margin-top:10px">${T("sSaved")}</p></div>`;
      $("[data-sclose]", el).onclick = close;
      $$("[data-pick-theme]", el).forEach((b) => b.onclick = () => { store.set("theme", b.dataset.pickTheme); applyTheme(b.dataset.pickTheme); render(); });
      const setCustom = (hex, base) => {
        const cur = store.get("custom", null) || { ...LIB.site.custom };
        if (hex) { if (!/^#[0-9a-f]{6}$/i.test(hex)) return; cur.accent = hex.toLowerCase(); }
        if (base) cur.base = base;
        store.set("custom", cur); store.set("theme", "custom"); applyTheme("custom"); render();
      };
      $("#s-cc").addEventListener("change", (e) => setCustom(e.target.value));
      $("#s-cc").addEventListener("input", (e) => { const cur = store.get("custom", null) || { ...LIB.site.custom }; cur.accent = e.target.value; store.set("custom", cur); store.set("theme", "custom"); applyTheme("custom"); $("#s-hex").value = e.target.value; $$(".theme-card", el).forEach((x) => x.classList.toggle("on", x.dataset.pickTheme === "custom")); });
      $("#s-hex").addEventListener("change", (e) => { const v = e.target.value.trim(); setCustom(v.startsWith("#") ? v : "#" + v); });
      $$("[data-swatch]", el).forEach((b) => b.onclick = () => setCustom(b.dataset.swatch));
      const sc = $("#s-sitecolor"); if (sc) sc.onclick = () => { store.set("custom", null); applyTheme(theme); render(); };
      $$("[data-seg]", el).forEach((g) => $$("button", g).forEach((b) => b.onclick = () => {
        const k = g.dataset.seg, v = b.dataset.v;
        if (k === "base") return setCustom(null, v);
        if (k === "lang") { $(`.topbar [data-lang="${v}"]`).click(); return render(); }
        store.set(k, k === "autoNext" ? v === "true" : v); applyPrefs(); render();
      }));
      $("#s-reset").onclick = () => { ["theme", "custom", "motion", "textSize", "autoNext"].forEach((k) => { try { localStorage.removeItem("ifjazz." + k); } catch {} }); applyTheme(LIB.site.theme); applyPrefs(); render(); };
    }
    function open() { closeDrawer(true); render(); el.classList.add("open"); el.setAttribute("aria-hidden", "false"); $("#scrim").classList.add("open"); }
    function close() { if (!isOpen()) return; el.classList.remove("open"); el.setAttribute("aria-hidden", "true"); if (!$("#drawer").classList.contains("open")) $("#scrim").classList.remove("open"); }
    $("#open-settings").onclick = () => (isOpen() ? close() : open());
    return { open, close, isOpen, applyPrefs, render };
  })();

  // ===================== page builder (Claude save & Studio export) =====================
  function buildHtml(lib) {
    const css = $("#app-css").textContent, js = $("#app-js").textContent;
    const json = JSON.stringify(lib, null, 1).replace(/</g, "\\u003c");
    return "<!DOCTYPE html>\n<html lang=\"en\" data-mode=\"" + MODE + "\" data-theme=\"" + esc(lib.site.theme || "gold") + "\" data-base=\"" + ((lib.site.theme === "lightgold" || lib.site.theme === "lightsilver" || (lib.site.theme === "custom" && lib.site.custom && lib.site.custom.base === "light")) ? "light" : "dark") + "\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n" +
      "<title>" + esc(lib.site.title || "If? ACG in Jazz") + "</title>\n<meta name=\"theme-color\" content=\"#050505\">\n" +
      "<style id=\"app-css\">" + css + "</style>\n</head>\n<body>\n" +
      "<script type=\"application/json\" id=\"library\">" + json + "<\/script>\n<script id=\"app-js\">" + js + "<\/script>\n</body>\n</html>\n";
  }
  // library.js — the only file the Studio writes besides media (code files are never touched)
  function buildLibraryJs(lib) {
    return "/* If? ACG in Jazz — song library. Edit it in the Studio (index.html#studio); the Studio rewrites this file. */\n" +
      "window.IFJ_LIBRARY = " + JSON.stringify(lib, null, 1).replace(/</g, "\\u003c") + ";\n";
  }
  function parseLibraryJs(text) {
    const i = text.indexOf("{"), j = text.lastIndexOf("}");
    if (i < 0 || j < i) throw new Error("library.js has no data 未找到曲库数据");
    return JSON.parse(text.slice(i, j + 1));
  }
  window.__IFJ_build = () => (SPLIT ? buildLibraryJs(LIB) : buildHtml(LIB));

  // ===================== language & boot =====================
  function applyLang() {
    document.documentElement.lang = lang === "zh" ? "zh" : "en";
    $$("[data-i18n]").forEach((el) => { el.textContent = T(el.dataset.i18n); });
    $$("[data-lang-toggle] button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  }
  $$("[data-lang-toggle] button").forEach((b) => b.addEventListener("click", () => {
    lang = b.dataset.lang; store.set("lang", lang); applyLang(); if (Settings.isOpen()) Settings.render();
    if (route.name === "edit") { Player.updateUI(); return; }
    render(); if (drawerRef) openDrawer(drawerRef.aid, drawerRef.tid, drawerRef.refs, true);
    Player.updateUI(); if (NP.isOpen()) NP.render();
  }));
  window.addEventListener("hashchange", render);
  applyTheme(theme);
  Settings.applyPrefs();
  applyLang();
  render();
  Player.updateUI();
  Viz.loop();
  Editor.boot();
})();
