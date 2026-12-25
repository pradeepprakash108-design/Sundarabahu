"""Measure every drawing with the real fonts and trim its empty edges, so it is larger on a phone."""
import sys,json,re
from playwright.sync_api import sync_playwright
FS='/home/claude/nb/node_modules/@fontsource/'
css=f"@font-face{{font-family:Kalam;src:url(file://{FS}kalam/files/kalam-latin-400-normal.woff2)}}@font-face{{font-family:Myn;src:url(file://{FS}mynerve/files/mynerve-greek-400-normal.woff2)}}@font-face{{font-family:Kalam;src:url(file:///home/claude/nb/build/clear-400.woff2);unicode-range:U+31,U+49,U+5A,U+6C}}@font-face{{font-family:Tam;src:url(file:///home/claude/nb/build/ta/font/kavivanar-tamil-400-normal.woff2);unicode-range:U+B80-BFF}}svg{{font-family:Kalam,Tam,Myn,'DejaVu Sans'}}"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page()
    for f in sys.argv[1:]:
        d=json.load(open(f));n=0
        svgs=[(s,i) for s in d['secs'] for i,x in enumerate(s['b']) if '<svg' in x]
        html=''.join(re.search(r'<svg.*?</svg>',s['b'][i],re.S)[0] for s,i in svgs)
        open('/tmp/crop.html','w').write(f'<meta charset=utf-8><style>{css}</style><p style="font-family:Kalam">a1IZl</p><p style="font-family:Myn">α</p><p style="font-family:Tam">மின்</p>{html}')
        g.goto('file:///tmp/crop.html');g.evaluate('document.fonts.ready')
        r=g.evaluate("""()=>[...document.querySelectorAll('svg')].map(s=>{const v=s.viewBox.baseVal;let b=s.getBBox();
          const x0=b.x-1.5,y0=b.y-1.2,x1=b.x+b.width+1.5,y1=b.y+b.height+1.2;return [x0,y0,x1-x0,y1-y0]})""")
        for (s,i),(x,y,w,h) in zip(svgs,r):
            s['b'][i]=re.sub(r'<svg viewBox="[^"]*" style="[^"]*">',f'<svg viewBox="{x:.1f} {y:.1f} {w:.1f} {h:.1f}" style="--w:{w:.1f}">',s['b'][i]);n+=1
        json.dump(d,open(f,'w'),ensure_ascii=False,separators=(',',':'));print(f,n,'drawings')
    b.close()
