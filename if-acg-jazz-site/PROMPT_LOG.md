# PROMPT_LOG — If? ACG in Jazz

A record of the prompts I gave my coding agent (Claude / Claude Code) while building this site, with a short note on what each one achieved.

> Note: I wrote this log after the site was finished, from my project history, so the prompts are summarized instead of copied word for word.

---

### Prompt 1: Concept
**Prompt:** "I want to make a website where I can upload, edit, and display my music. I want a black color scheme with purple as the focus color. Let's discuss the details before building."
**Result:** We agreed on the concept, a personal music showcase, and set the visual direction: a black background with a purple accent.

### Prompt 2: Requirements
**Prompt:** "Organize songs into albums. Support common audio formats like WAV and MP3. Make it bilingual (English/Chinese) and build it with HTML/CSS."
**Result:** We set up the information structure (album → songs), the audio format support, and a bilingual text system.

### Prompt 3: Identity & Content
**Prompt:** "The site is called 'If? ACG in Jazz.' It will mainly feature my jazz covers of ACG songs. I want a dark, sci‑fi looking interface and an About section for each song."
**Result:** We named the site, wrote the hero copy, built the sci‑fi styling, and added a per‑song About panel.

### Prompt 4: Access & Sharing
**Prompt:** "It's for my own use, but friends should be able to open it from a public link. Keep uploading simple."
**Result:** We chose a static site with no login so anyone with the link can listen, and kept the song data easy to edit.

### Prompt 5: Hosting for China + Themes
**Prompt:** "My friends in mainland China need to open it too. Keep one version on Tencent EdgeOne Pages and one hosted on Claude. Also add a color theme switcher. Not just purple."
**Result:** We deployed two versions. The colors were refactored into CSS custom properties and a theme switcher was added.

### Prompt 6: Hero Visual Iteration
**Prompt:** "Try a saxophone + guitar visual for the hero." → then "Remove it and bring back the planet."
**Result:** We tried the instrument visual, compared it with the planet, and went back to the animated planet, which fit the sci‑fi mood better.

### Prompt 7: Local Version
**Prompt:** "I have a web server called i6. Make a local‑files version I can edit locally and upload myself."
**Result:** We packaged the site as plain local files (HTML/CSS/JS and assets) that run without the hosting platform.

### Prompt 8: GitHub + Cloudflare Pages
**Prompt:** "I'm publishing the site on Cloudflare Pages from a GitHub repo called Music-Website."
**Result:** We committed the source to GitHub (the bonus criterion) and connected Cloudflare Pages for auto‑deploy. It's live at https://music-website-a13.pages.dev/.

### Prompt 9: Final Documentation
**Prompt:** "Check the rubric and help me create the files needed."
**Result:** We checked the site against the grading rubric and wrote `PROMPT_LOG.md`, `FEATURES.md`, and a professional `README.md` with a Getting Started section, a full feature list, and a project summary.
