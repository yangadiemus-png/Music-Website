"""Build the site.

  python3 build.py split  <library.json|library.js> <out_dir>   -> Cloudflare site: index.html, app.css, app.js, library.js
  python3 build.py claude <library.json> <out.html>              -> single-file page for the Claude-hosted version

For code-only updates, use:  python3 build.py split-code <out_dir>   (writes index.html, app.css, app.js; never touches library.js)
"""
import json, sys, html, hashlib, os
d = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'src') + '/'
root = os.path.dirname(d[:-1])

def assemble_js():
    js = open(d+'app.js', encoding='utf-8').read()
    js = js.replace('  /*__CONVERT__*/\n', open(d+'convert.js', encoding='utf-8').read())
    js = js.replace('  /*__ZIP__*/\n', open(d+'zip.js', encoding='utf-8').read())
    js = js.replace('  /*__EDITOR__*/\n', open(d+'editor.js', encoding='utf-8').read())
    svg = open(os.path.join(root, 'planet.svg.txt'), encoding='utf-8').read().strip()
    assert '`' not in svg and '${' not in svg
    js = js.replace('/*__INSTR__*/', svg)
    assert '</script' not in js.lower()
    return js

def load_lib(p):
    t = open(p, encoding='utf-8').read()
    if p.endswith('.js'): t = t[t.index('{'): t.rindex('}') + 1]
    lib = json.loads(t); lib.setdefault('site', {}).setdefault('theme', 'gold'); return lib

def esc(s): return html.escape(s, quote=True).replace('&#x27;', '&#39;')

def library_js(lib):
    return ("/* If? ACG in Jazz — song library. Edit it in the Studio (index.html#studio); the Studio rewrites this file. */\n"
            "window.IFJ_LIBRARY = " + json.dumps(lib, indent=1, ensure_ascii=False).replace('<', '\\u003c') + ";\n")

SHELL = '''<!DOCTYPE html>
<html lang="en" data-mode="static" data-theme="gold" data-base="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>If? ACG in Jazz</title>
<meta name="theme-color" content="#050505">
<link rel="stylesheet" href="app.css?v={cv}">
<!-- All songs, albums and site text live in library.js (written by the Studio). -->
<script src="library.js"></script>
<script>(function(){{try{{var s=(window.IFJ_LIBRARY||{{}}).site||{{}},t=s.theme||"gold",c=s.custom||{{}},r=document.documentElement;r.setAttribute("data-theme",t);r.setAttribute("data-base",(t==="lightgold"||t==="lightsilver"||(t==="custom"&&c.base==="light"))?"light":"dark");if(s.title)document.title=s.title;}}catch(e){{}}}})();</script>
</head>
<body>
<script src="app.js?v={jv}"></script>
</body>
</html>
'''

def write_code(out):
    css = open(d+'app.css', encoding='utf-8').read(); js = assemble_js()
    h = lambda s: hashlib.sha1(s.encode()).hexdigest()[:10]
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, 'app.css'), 'w', encoding='utf-8').write(css)
    open(os.path.join(out, 'app.js'), 'w', encoding='utf-8').write(js)
    open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(SHELL.format(cv=h(css), jv=h(js)))

mode = sys.argv[1]
if mode == 'split':
    lib = load_lib(sys.argv[2]); out = sys.argv[3]
    write_code(out)
    open(os.path.join(out, 'library.js'), 'w', encoding='utf-8').write(library_js(lib))
    print('split ->', out, len(lib.get('albums', [])), 'albums')
elif mode == 'split-code':
    write_code(sys.argv[2]); print('code ->', sys.argv[2])
elif mode in ('claude', 'static'):
    css = open(d+'app.css', encoding='utf-8').read(); js = assemble_js()
    lib = load_lib(sys.argv[2]); outp = sys.argv[3]
    data = json.dumps(lib, indent=1, ensure_ascii=False).replace('<', '\\u003c')
    th = lib["site"]["theme"]; c = lib["site"].get("custom") or {}
    light = th in ("lightgold", "lightsilver") or (th == "custom" and c.get("base") == "light")
    out = (f'<!DOCTYPE html>\n<html lang="en" data-mode="{mode}" data-theme="{esc(th)}" data-base="{"light" if light else "dark"}">\n<head>\n<meta charset="utf-8">\n'
           '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
           f'<title>{esc(lib["site"].get("title","If? ACG in Jazz"))}</title>\n<meta name="theme-color" content="#050505">\n'
           f'<style id="app-css">{css}</style>\n</head>\n<body>\n'
           f'<script type="application/json" id="library">{data}</script>\n<script id="app-js">{js}</script>\n</body>\n</html>\n')
    open(outp, 'w', encoding='utf-8').write(out); print(mode, len(out))
else:
    sys.exit(__doc__)
