import re,sys
from lib import *
import importlib
MOD,OUT,TITLE,ANSH=sys.argv[1:5]
importlib.import_module(MOD)
FS='/home/claude/nb/node_modules/@fontsource/'
def ff(n,f,w,u=''):return f"@font-face{{font-family:'{n}';src:url('file://{FS}{f}');font-weight:{w};{u}}}"
css=ff('Kalam','kalam/files/kalam-latin-400-normal.woff2',400)+ff('Kalam','kalam/files/kalam-latin-700-normal.woff2',700)+''.join("@font-face{font-family:'Kalam';src:url('file:///home/claude/nb/build/clear-%d.woff2');font-weight:%d;unicode-range:U+31,U+49,U+5A,U+6C}"%(w,w) for w in(400,700))+ff('Myn','mynerve/files/mynerve-greek-400-normal.woff2',400)+("@font-face{font-family:'Tam';src:url('file:///home/claude/nb/build/ta/font/kavivanar-tamil-400-normal.woff2');unicode-range:U+0B80-0BFF,U+200C,U+200D}" if LANG[0]=='ta' else '')+'''
@page{size:A4;margin:0}*{box-sizing:border-box}html,body{margin:0}
body{font-family:Kalam,Tam,Myn,'DejaVu Sans';font-size:12.6pt;line-height:7.6mm;color:#1f1f3a;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;break-after:page}
.pg>svg.rl{position:absolute;inset:0;width:210mm;height:297mm}
.in{position:absolute;left:41mm;right:11mm;top:15.2mm;height:266mm}
.no{position:absolute;bottom:4.5mm;right:12mm;font-size:10.5pt;line-height:1;opacity:.75}
.b{position:relative}
.b>*{position:relative}
.mn{position:absolute!important;left:-37.5mm;width:32mm;top:.5mm;font-size:9.6pt;line-height:4.6mm;color:var(--hd);text-align:left;font-weight:400}
.h{font-weight:700;font-size:18pt;color:var(--hd);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-align:center;padding-top:7.6mm;line-height:7.6mm}
.t{font-weight:700;font-size:13.6pt;color:var(--hd);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}
.li{padding-left:5mm;text-indent:-4.5mm}.li::before{content:'•';display:inline-block;width:4.5mm;text-indent:0}.li *,.st *,.pr *,.a1 *{text-indent:0}.lim{display:inline-flex;flex-direction:column;vertical-align:middle;font-size:.66em;line-height:3.6mm;margin:0 .8mm 0 .3mm}.lim>span:first-child{margin-bottom:.8mm}.nu{margin:0 .15mm 0 .5mm;text-align:right;line-height:3.3mm}.nu>span:first-child{margin-bottom:.2mm}.br{border-top:.3mm solid currentColor;line-height:1;display:inline-block;margin:0 .25mm;padding:.1mm .15mm 0}.br:has(.br){padding-top:.75mm}
.f{text-align:center}.box>span{border:1.3px solid var(--hd);border-radius:7px;padding:1.2mm 4mm;display:inline-block;background:rgba(255,255,255,.38)}
.sm{font-size:12pt}
.st,.pr{padding-left:9mm;text-indent:-9mm}.n{display:inline-block;padding-right:1.6mm;font-style:normal;font-weight:700;color:var(--hd);width:9mm;text-align:right}
.ff{text-align:center;display:block}
.q{font-weight:700}.ws{display:flex;gap:3mm}.ws .k{width:25mm;flex:none;color:var(--hd);font-weight:400;align-self:center}.ws>span{flex:1;align-self:center}
.an>span{font-weight:700}
.qq::before{content:'? ';color:var(--hd);font-weight:700}.aa{padding-left:5mm;color:#3d3d5c}
.op{display:grid;grid-template-columns:1fr 1fr;padding-left:5mm}.op1{grid-template-columns:1fr}.aw{padding-left:5mm;color:#33335a}.aw .k{color:var(--hd)}
.fig svg text{paint-order:stroke;stroke:var(--bg);stroke-width:.9px;stroke-linejoin:round}
.fig{text-align:center}.fig svg{display:block;margin:0 auto;font-family:Kalam,Tam,Myn,'DejaVu Sans'}.cap{font-size:11pt;color:var(--hd)}
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:5.5mm;margin:.4mm .6mm;font-size:.95em;position:relative;top:-.3mm}
.fr>span{padding:0 1mm;white-space:nowrap}.fr>span:first-child{border-bottom:1.1px solid currentColor;padding-bottom:.2mm}.fr>span:last-child{padding-top:.5mm}
.fr .fr{line-height:4.4mm;font-size:.82em}
sup,sub{font-size:.68em;line-height:0;position:relative;vertical-align:baseline}sup{top:-.52em}sub{top:.28em}
.rt{white-space:nowrap;display:inline-flex;align-items:center;vertical-align:middle;line-height:inherit}.rs{font-family:'DejaVu Sans';font-size:1.02em}.rb{border-top:1.1px solid currentColor;padding:0 .6mm;margin-left:-.25mm;line-height:1.25}
.rt:has(.fr) .rs{transform:scaleY(1.9)}
.vec,.hat{position:relative;white-space:nowrap}.vec::before{content:'→';position:absolute;left:50%;transform:translateX(-50%);top:-.42em;font-size:.72em;font-family:'DejaVu Sans';line-height:1}
.hat::before{content:'^';position:absolute;left:50%;transform:translateX(-50%);top:.08em;font-size:.85em;line-height:1}
table{border-collapse:collapse;width:100%;font-size:11.6pt;line-height:6mm}td,th{border:1px solid #77778c;padding:.7mm 2mm;text-align:left;vertical-align:middle;background:rgba(255,255,255,.3)}th{color:var(--hd)}
.title{text-align:center;color:var(--hd);font-weight:700;font-size:32pt;line-height:15.2mm;padding-top:0}
.subt{text-align:center;font-size:14pt;color:var(--hd)}
.as{columns:2;column-gap:7mm;column-rule:1px solid #9a9aae}
.a1{padding-left:6.5mm;text-indent:-6.5mm;font-size:10.15pt;line-height:4.55mm;break-inside:avoid;margin-bottom:.35mm}
.a1 .n{width:6.5mm;padding-right:1.4mm}.a1 .fr{line-height:3.5mm;font-size:.86em;margin:0 .5mm}.a1 .fr>span:last-child{padding-top:.2mm}
sup{white-space:nowrap}.big .a1{font-size:11.6pt;line-height:5.7mm;margin-bottom:1mm}.big .a1 .fr{line-height:4.4mm}
sup .fr{line-height:2.9mm;font-size:1.08em;top:-.9mm;margin:0 .2mm}.fr>span:last-child:has(sup .fr){padding-top:1.7mm!important}sup .fr>span{padding:0 .3mm!important}
'''
if LANG[0]=='ta':css+='''
body{font-size:12.2pt;word-spacing:.02em}.h{font-size:16.5pt}.t{font-size:12.9pt}.title{font-size:29pt}.subt{font-size:13pt}.ws .k{width:24mm}.mn{font-size:9.2pt}.cap{font-size:10.6pt}table{font-size:11pt}'''
ans='<div class="AQ" hidden>'+''.join(f'<div class="a1"><i class="n">{n}</i>{mm(a)}</div>' for n,a in ANS)+'</div>'
js='''
const L=7.6*96/25.4,PH=35;const C=[['#ffe6d5','#8a2b12'],['#e2f0cf','#2f5a16'],['#fdf3bd','#6b4e00'],['#f3e2c6','#6a3a12']];
let k=0,pg,inn,used;
function np(){const c=C[k%4];pg=document.createElement('div');pg.className='pg';pg.style.background=c[0];pg.style.setProperty('--hd',c[1]);pg.style.setProperty('--bg',c[0]);
let s='';for(let y=15.2;y<292;y+=7.6)s+=`<line x1="0" x2="210" y1="${y+0}" y2="${y}" stroke="#9fb0c4" stroke-width=".22" opacity=".75"/>`;
pg.innerHTML=`<svg class="rl" viewBox="0 0 210 297">${s}<line x1="37.5" x2="37.5" y1="0" y2="297" stroke="#dd6b6b" stroke-width=".45"/></svg><div class="in"></div><div class="no">${k+1}</div>`;
document.getElementById('out').appendChild(pg);inn=pg.querySelector('.in');used=0;k++}
document.fonts.ready.then(async()=>{await Promise.all([...document.fonts].map(f=>f.load()));
document.querySelectorAll('#src .fig svg').forEach(s=>{const v=s.viewBox.baseVal,k=parseFloat(s.style.width)/v.width,b=s.getBBox(),y0=b.y-1.5,h=b.height+3,x0=Math.min(v.x,b.x-1),x1=Math.max(v.x+v.width,b.x+b.width+1);let w=x1-x0,q=Math.min(k,158/w);s.setAttribute('viewBox',`${x0} ${y0} ${w} ${h}`);s.style.width=w*q+'mm';s.style.height=h*q+'mm'});
const src=[...document.querySelectorAll('#src>*')];np();const log=[];
function put(b){inn.appendChild(b);b.style.height='';const h=b.getBoundingClientRect().height;let n=Math.ceil((h-3)/L);const mn=b.querySelector('.mn');if(mn)b.dataset.mh=mn.getBoundingClientRect().height;
 b.style.height=n*L+'px';if(b.matches('.fig,.f,.tb')){b.style.paddingTop=Math.max(0,(n*L-h)/2)+'px'}b.dataset.n=n;return n}
let i=0;while(i<src.length){const b=src[i];if(b.className=='brk'){if(used)np();i++;continue}
 let g=[b],j=i;while(src[j].dataset.keep&&j+1<src.length&&src[j+1].className!='brk'){j++;g.push(src[j])}
 let tot=0;for(const x of g)tot+=put(x);
 if(used+tot>PH&&used){for(const x of g)x.remove();log.push(k+':'+(PH-used));np();for(const x of g){x.style.paddingTop='';}
  if(g[0].classList.contains('h'))g[0].style.paddingTop='0';tot=0;for(const x of g)tot+=put(x)}
 if(tot>PH)log.push('BIG '+g[0].textContent.slice(0,60));
 used+=tot;i=j+1}
// answers
np();const items=[...document.querySelectorAll('.AQ .a1')];
let hd=document.createElement('div');hd.className='b h';hd.style.paddingTop=0;hd.textContent=window.ANSH;inn.appendChild(hd);
let box=document.createElement('div');box.className='as'+(items.length<45?' big':'');inn.appendChild(box);let lim=265;
for(const a of items){box.appendChild(a);if(box.getBoundingClientRect().height>(lim-9)*96/25.4){a.remove();np();box=document.createElement('div');box.className='as'+(items.length<45?' big':'');inn.appendChild(box);lim=272;box.appendChild(a)}}
// checks: overflow
document.querySelectorAll('.pg').forEach((p,pi)=>{const r=p.querySelector('.in').getBoundingClientRect();p.querySelectorAll('.b,.a1').forEach(b=>{[...b.querySelectorAll('.fr,.ff,span')].forEach(e=>{const q=e.getBoundingClientRect();if(q.right>r.right+12)log.push('WIDE p'+(pi+1)+' '+b.textContent.slice(0,50))});if(b.scrollHeight>b.clientHeight+6&&b.classList.contains('b')&&!b.querySelector('.mn'))log.push('TALL p'+(pi+1)+' '+b.textContent.slice(0,50))});
 let last=-1;p.querySelectorAll('.mn').forEach(m=>{const q=m.getBoundingClientRect();if(q.top<last)log.push('MN overlap p'+(pi+1)+' '+m.textContent);last=q.bottom;if(q.bottom>r.bottom+15)log.push('MN low p'+(pi+1))})});
document.getElementById('src').remove();window.LOG=log;window.DONE=k});'''
open(OUT+'.html','w').write(f'<!doctype html><html lang="{LANG[0]}"><meta charset="utf-8"><title>{TITLE}</title><script>window.ANSH={ANSH!r}</script><style>{css}</style><div id="out"></div><div id="src" style="width:158mm;position:absolute;left:0;top:0;visibility:hidden">{"".join(B)}{ans}</div><script>{js}</script></html>'.replace('#src{',''))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page()
    g.on('pageerror',lambda e:print('ERR',e))
    g.goto('file:///home/claude/nb/build/'+OUT+'.html');g.wait_for_function('window.DONE',timeout=60000)
    print(g.evaluate('window.DONE'),'pages');print('\n'.join(map(str,sorted(set(g.evaluate('window.LOG'))))))
    g.pdf(path=OUT+'.pdf',prefer_css_page_size=True,print_background=True);b.close()
