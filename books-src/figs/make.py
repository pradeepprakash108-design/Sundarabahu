"""python3 make.py            draws every figure (English and Tamil) into figs/out and a contact sheet /tmp/figs.png"""
import os, sys, io, base64, json
from playwright.sync_api import sync_playwright
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from lib import Fig; from draw import F
O = sys.argv[1] if len(sys.argv) > 1 else '/tmp/figs'; os.makedirs(O, exist_ok=True)
b64 = lambda f: base64.b64encode(open(os.path.join(H, f), 'rb').read()).decode()
CSS = ''.join(f"@font-face{{font-family:{n};src:url(data:font/woff2;base64,{b64(f)}) format('woff2');font-style:{st}{';unicode-range:'+u if u else ''}}}" for n, f, st, u in (
    ('NS', 'ns.woff2', 'normal', ''), ('NS', 'nsg.woff2', 'normal', 'U+370-3FF'), ('NST', 'nst.woff2', 'normal', 'U+B80-BFF,U+200C-200D'), ('SI', 'si.woff2', 'italic', ''), ('SI', 'sig.woff2', 'italic', 'U+370-3FF')))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); pg = b.new_page(viewport={'width': 760, 'height': 720}, device_scale_factor=2)
    pg.set_content(f'<style>{CSS}body{{margin:0;background:#fff}}svg{{display:block}}</style><div id=h></div>')
    for k, (w, h, f) in F.items():
        done = {}
        for L in ('en', 'ta'):
            s = Fig(w, h, L); f(s); x = s.svg()
            if L == 'ta' and x == done.get('en'): break       # no words in the figure: one picture for both
            done[L] = x; pg.evaluate("x=>{document.getElementById('h').innerHTML=x;return document.fonts.ready.then(()=>new Promise(r=>setTimeout(r,60)))}", x)
            out = pg.evaluate("""()=>{var s=document.querySelector('svg'),R=s.getBoundingClientRect(),o=[],T=[].map.call(s.querySelectorAll('text'),t=>[t.textContent.replace(/\\u200b/g,''),t.getBoundingClientRect()]).filter(t=>t[0].trim());
              T.forEach(t=>{if(t[1].left<R.left+1||t[1].right>R.right-1||t[1].top<R.top-4||t[1].bottom>R.bottom+3)o.push('OUT '+t[0])});
              T.forEach((a,i)=>T.forEach((b,j)=>{if(j>i){var w=Math.min(a[1].right,b[1].right)-Math.max(a[1].left,b[1].left),h=Math.min(a[1].bottom,b[1].bottom)-Math.max(a[1].top,b[1].top);if(w>3&&h>11)o.push('HIT '+a[0]+' / '+b[0])}}));return o}""")
            if out: print(k, L, out)
            Image.open(io.BytesIO(pg.screenshot(clip={'x': 0, 'y': 0, 'width': w, 'height': h}))).convert('RGB').save(f'{O}/{k}-{L}.png')
    b.close()
print(len(F), 'figures', len([f for f in os.listdir(O) if f.endswith('.png')]), 'pictures')
