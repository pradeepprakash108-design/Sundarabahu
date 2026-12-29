"""All revision notes for a black and white printer: one PDF for each medium. No contents page. python3 books-src/rev_book_bw.py [groups]  -> /tmp/"""
import sys,os,json,io
import rev_pdf as V, five_film as F, pikepdf
from pikepdf import Pdf,OutlineItem,Name
from PIL import Image
from playwright.sync_api import sync_playwright
want=sys.argv[1:];G=[g for g in json.load(open(F.R+'books/rev/index.json')) if not want or g['id'] in want];M=dict(top='11mm',bottom='13mm',left='10mm',right='10mm')
T={'en':('Physics – Revision Notes – English medium','{} marks','Physics - Revision Notes - English medium - black and white.pdf'),'ta':('Physics – Revision Notes – Tamil medium','{} மதிப்பெண்கள்','Physics - Revision Notes - Tamil medium - black and white.pdf')}
BW=r"""()=>{
 function rgb(c){var m=/rgba?\(([^)]+)\)/.exec(c);if(!m)return null;m=m[1].split(/[ ,\/]+/).map(Number);return m.length<4?[m[0],m[1],m[2],1]:m}
 function lum(m){return (.299*m[0]+.587*m[1]+.114*m[2])/255}
 function out(v,a){v=Math.round(Math.max(0,Math.min(1,v))*255);return 'rgba('+v+','+v+','+v+','+a+')'}
 /* lines: blue black, green and red dark grey, orange grey; light lines a middle grey */
 function line(m){var L=lum(m),mx=Math.max(m[0],m[1],m[2]),mn=Math.min(m[0],m[1],m[2]);if(L>.965)return 1;if(L>.62)return .55+(L-.62)*.5;if(mx-mn<45)return L*.6;if(m[2]===mx)return .05;if(m[0]===mx)return m[1]>90?.45:.32;return .2}
 function fill(m){var L=lum(m);if(L>.95)return 1;if(L>.55)return L;return line(m)}
 /* things drawn on a dark ground (night sky, spectrum, discharge tube) stay light */
 function light(m){return .62+.38*lum(m)}
 var n=0;
 PP.forEach(function(P,k){var R=document.getElementById('q'+k).shadowRoot,st=document.createElement('style');
  st.textContent='.pg{--rule:rgba(0,0,0,.2)!important;color:#000!important;background:linear-gradient(to right,transparent calc(var(--fs)*2.05),#8a8a8a calc(var(--fs)*2.05),#8a8a8a calc(var(--fs)*2.05 + 1.2px),transparent calc(var(--fs)*2.05 + 1.2px)),repeating-linear-gradient(to bottom,transparent 0,transparent calc(var(--L) - 1.2px),var(--rule) calc(var(--L) - 1.2px),var(--rule) var(--L)) 0 calc(var(--L)*.5 - var(--fs)*.47),#fff!important}.pw{background:#fff!important}.cn{background:linear-gradient(to right,transparent calc(var(--fs)*2.05),#8a8a8a calc(var(--fs)*2.05),#8a8a8a calc(var(--fs)*2.05 + 1.2px),transparent calc(var(--fs)*2.05 + 1.2px)),#fff!important;border-bottom-color:#000!important}.pt h3{text-decoration:underline;text-underline-offset:.18em;text-decoration-thickness:.06em}.box::before{border-color:#000!important;background:#fff!important}.card,.pw,.hd{border-color:#555!important}.lst .pt h3,.lst h3{text-decoration:none!important}.pr,.pr *,.cn,.cn *{border-color:#000!important}.cut::after,.x::before,.x::after{background:#000!important;border-color:#000!important;color:#000!important}';R.appendChild(st);
  var dark=[];[].forEach.call(R.querySelectorAll('.fig svg rect, .fig svg path, .fig svg circle'),function(e){var m=rgb(getComputedStyle(e).fill),b;if(!m||m[3]<.6||lum(m)>.17)return;b=e.getBoundingClientRect();if(b.width>42&&b.height>14)dark.push([e,b])});
  function on(e){var b=e.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;return dark.some(function(d){return d[0]!==e&&x>d[1].left&&x<d[1].right&&y>d[1].top&&y<d[1].bottom&&b.width<=d[1].width+4&&b.height<=d[1].height+4&&(d[0].compareDocumentPosition(e)&4)})}
  [].forEach.call(R.querySelectorAll('.bd *, .hd *, .hd'),function(e){
   if(e instanceof SVGElement){if(e.tagName==='svg'&&!e.closest('.fig'))return;var c=getComputedStyle(e),t=e.tagName,m;n++;
    if(t==='stop'){m=rgb(c.stopColor);if(m){var mx=Math.max(m[0],m[1],m[2]),mn=Math.min(m[0],m[1],m[2]);e.style.stopColor=out(mx-mn>70&&mx>120?.5+.45*lum(m):lum(m),m[3])}return}
    var txt=t==='text'||t==='tspan';if(!/^(text|tspan|path|circle|ellipse|rect|polygon|polyline|line)$/.test(t))return;
    var D=dark.length&&on(e);if((m=rgb(c.fill)))e.dataset.f=out(txt?(D||lum(m)>.8?1:0):D&&lum(m)>.07?light(m):fill(m),m[3]);
    if(!txt&&(m=rgb(c.stroke)))e.dataset.s=out(D&&lum(m)>.12?light(m):line(m),m[3])}
   else{var c=getComputedStyle(e),m=rgb(c.color);if(m)e.dataset.c=lum(m)>.85?'#fff':'#000'}});
  [].forEach.call(R.querySelectorAll('[data-f],[data-s],[data-c]'),function(e){if(e.dataset.f)e.style.fill=e.dataset.f;if(e.dataset.s)e.style.stroke=e.dataset.s;if(e.dataset.c)e.style.setProperty('color',e.dataset.c,'important')})});
 var s=document.createElement('style');s.textContent='h1{color:#000!important}.t{color:#000!important;border-color:#000!important}';document.head.appendChild(s);return n}"""
def grey(D):
    for o in D.objects:
        if isinstance(o,pikepdf.Stream) and o.get('/Subtype')==Name.Image and o.get('/ColorSpace') is not None and o.get('/ColorSpace')!=Name.DeviceGray:
            im=pikepdf.PdfImage(o).as_pil_image().convert('L');sm=o.get('/SMask');o.write(im.tobytes());o.ColorSpace=Name.DeviceGray;o.BitsPerComponent=8
            for k in('/DecodeParms','/Decode'):
                if k in o:del o[k]
def main():
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for l in('en','ta'):
            out=Pdf.new();st={}
            for g in G:
                pg=b.new_page(viewport={'width':718,'height':1000});pg.on('pageerror',lambda e:print('ERROR',e));pg.emulate_media(reduced_motion='reduce',media='screen')
                H=V.page(g,l);H=H.replace('#1b2a55','#000')
                pg.set_content(H,wait_until='load');pg.evaluate("document.fonts.ready.then(()=>new Promise(r=>setTimeout(r,500)))");pg.evaluate(V.FIT);pg.wait_for_timeout(300);pg.evaluate(BW)
                D=Pdf.open(io.BytesIO(pg.pdf(prefer_css_page_size=True,print_background=True,margin=M)));pg.close();grey(D);st[g['id']]=len(out.pages);out.pages.extend(D.pages)
            N=len(out.pages);pg=b.new_page();pg.set_content('<!doctype html><style>@page{size:A4;margin:0}body{margin:0}.k{height:297mm;position:relative;break-after:page}.k:last-child{break-after:auto}.k span{position:absolute;bottom:5mm;left:0;right:0;text-align:center;font:9.5pt "Source Sans 3",sans-serif;color:#000}</style>'+''.join('<div class="k"><span>%d / %d</span></div>'%(i,N) for i in range(1,N+1)));K=Pdf.open(io.BytesIO(pg.pdf(prefer_css_page_size=True)));pg.close();assert len(K.pages)==N,(len(K.pages),N)
            for i in range(N):out.pages[i].add_overlay(K.pages[i])
            with out.open_outline() as o:
                for m in(2,3,5):
                    L=[g for g in G if g['m']==m]
                    if not L:continue
                    it=OutlineItem(T[l][1].format(m),st[L[0]['id']])
                    for g in L:it.children.append(OutlineItem(g[l],st[g['id']]))
                    o.root.append(it)
            out.docinfo['/Title']=T[l][0];out.remove_unreferenced_resources();f='/tmp/'+('test-' if want else '')+T[l][2];out.save(f,object_stream_mode=pikepdf.ObjectStreamMode.generate,compress_streams=True);print(f,N,'pages',round(os.path.getsize(f)/1e6,1),'MB',flush=True)
        b.close()
main()
