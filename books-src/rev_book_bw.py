"""The printed revision notes for a black and white printer: one PDF for each medium, no contents page.
python3 books-src/rev_book_bw.py FOLDER [groups]      the files go to FOLDER/out
2 marks and 3 marks: only the question and the answer. 5 marks: the answer with the diagram of the textbook.
The diagrams are not in this repo (they are cut from the textbook files). FOLDER holds them:
  map.json   {"u02-q6":["2.25"], ...}   question -> its diagrams; a question that is not there gets no diagram
             ("+9.20": too large to stand beside the answer; it gets the next page, with its name from NAME)
  bw/en-2.25.png, bw/ta-2.25.png        grey pictures, 300 dots per inch"""
import sys,os,json,io,re,base64
import rev_pdf as V, five_film as F, pikepdf, fitz
from pikepdf import Pdf,OutlineItem,Name
from PIL import Image
from playwright.sync_api import sync_playwright
DIR=sys.argv[1];want=sys.argv[2:];MAP=json.load(open(DIR+'/map.json'));os.makedirs(DIR+'/out',exist_ok=True);G=[g for g in json.load(open(F.R+'books/rev/index.json')) if not want or g['id'] in want];M=dict(top='11mm',bottom='13mm',left='10mm',right='10mm')
T={'en':('Physics – Revision Notes – English medium','{} marks','Physics - Revision Notes - English medium - black and white.pdf'),'ta':('Physics – Revision Notes – Tamil medium','{} மதிப்பெண்கள்','Physics - Revision Notes - Tamil medium - black and white.pdf')}
NAME={'9.20':{'en':'Energy levels of the hydrogen atom','ta':'ஹைட்ரஜன் அணுவின் ஆற்றல் மட்டங்கள்'}}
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
  st.textContent='.pg{--rule:rgba(0,0,0,.2)!important;color:#000!important;background:repeating-linear-gradient(to bottom,transparent 0,transparent calc(var(--L) - 1.2px),var(--rule) calc(var(--L) - 1.2px),var(--rule) var(--L)) 0 calc(var(--L)*.5 - var(--fs)*.47),#fff!important}.pw{background:#fff!important}.pw::after{content:"";position:absolute;z-index:4;top:0;bottom:0;left:calc(var(--mg)*2.05);border-left:.8pt solid #777}.cn{background:#fff!important;border-bottom-color:#000!important}.pt h3{text-decoration:underline;text-underline-offset:.18em;text-decoration-thickness:.06em}.box::before{border-color:#000!important;background:#fff!important}.card,.pw,.hd{border-color:#555!important}.lst .pt h3,.lst h3{text-decoration:none!important}.pr,.pr *,.cn,.cn *{border-color:#000!important}.cut::after,.x::before,.x::after{background:#000!important;border-color:#000!important;color:#000!important}';R.appendChild(st);R.querySelector('.pw').style.setProperty('--mg',getComputedStyle(R.querySelector('.pg')).fontSize);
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
# lays out every answer. 2 and 3 marks: the text over the whole width. 5 marks: the diagrams at the left or above the answer.
# Many ways are tried (place, width, line height); the one with the largest writing and the largest diagram wins; nothing is taller than a page.
LAY=r"""([m,FG])=>PP.map(function(P,k){var h=document.getElementById('q'+k),R=h.shadowRoot,n=P.steps().length,A=(FG[k]||[]).filter(function(a){return !a.own}),F=R.querySelector('.fig'),st=document.createElement('style'),x=document.createElement('div');R.appendChild(st);
 var full='.bd{grid-template-columns:minmax(0,1fr)!important}.pw{border-left:0!important}',T=h.previousElementSibling,lim=1020-(T&&T.className==='t'?T.getBoundingClientRect().height+14:0),z=1;
 function hgt(){return h.getBoundingClientRect().height}
 function put(css){st.textContent=css;h.style.zoom=z=1;P.go(n-1,99);while(hgt()>lim&&z>.7){z-=.02;h.style.zoom=z;P.go(n-1,99)}}
 function lh(L){return L<1.6?'.pg{--L:calc(var(--fs)*'+L+')!important}':''}
 (FG[k]||[]).filter(function(a){return a.own}).forEach(function(a){var d=document.createElement('div'),i=new Image(),c=Math.min(1,690/a.w);d.className='q own';d.innerHTML='<p></p>';d.firstChild.textContent=a.own;i.src=a.src;i.style.width=a.w*c+'px';d.appendChild(i);h.parentNode.insertBefore(d,h.nextSibling)});
 if(!A.length){put(full+lh(m<5?1.52:1.64)+'.fig{display:none!important}');return ['text',100,Math.round(z*100),Math.round(hgt())]}
 x.className='fx';F.appendChild(x);A.forEach(function(a){var i=new Image();i.src=a.src;x.appendChild(i);a.i=i});
 var base='.fig svg{display:none!important}.fig{padding:0!important}.fx{display:flex;gap:10px;align-items:center;justify-content:center}.fx img{display:block;flex:none}',sum=A.reduce(function(t,a){return t+a.w},0),C=[],best=null;
 function size(f){var lo=9;A.forEach(function(a){var c=f(a);lo=Math.min(lo,c);a.i.style.width=a.w*c+'px';a.i.style.height=a.h*c+'px'});return lo}
 [1.64,1.5].forEach(function(L){[43,39,35].forEach(function(c){C.push(['left',c,L])});['row','column'].forEach(function(d){if(A.length>1||d==='row')[1,.88,.76,.66].forEach(function(c){C.push([d,c,L])})})});
 function make(o){var lo,c=o[1];if(o[0]==='left'){lo=size(function(a){return Math.min(1,(714*c/100-14)/a.w)});put(base+lh(o[2])+'.bd{grid-template-columns:'+c+'fr '+(100-c)+'fr!important}.fx{flex-direction:column;padding:8px 5px;gap:16px}')}
  else{var row=(690-10*(A.length-1))/sum;lo=size(function(a){return (o[0]==='row'?Math.min(1,row):Math.min(1,690/a.w))*c});put(base+lh(o[2])+full+'.fig{border-bottom:1pt solid #555}.fx{padding:8px 5px;flex-direction:'+o[0]+'}')}
  return lo*z}
 C.forEach(function(o,i){var lo=make(o),t=hgt();if(t>lim)return;var v=z+.45*Math.min(1,lo)-(o[2]<1.6?.05:0)-Math.max(0,.72-lo)*.8-(o[0]!=='left'?.03:0)-i*.0005;if(!best||v>best[0]+1e-6)best=[v,o,lo]});
 best[2]=make(best[1]);return [best[1].join(' '),Math.round(best[2]*100),Math.round(z*100),Math.round(hgt())]})"""
def pics(g,l):
    o=[]
    for q in g['q']:
        L=[]
        for n in(MAP.get(q['id'],[]) if g['m']==5 else []):
            own=n[0]=='+';n=n.lstrip('+');f=DIR+'/bw/%s-%s.png'%(l,n);w,h=Image.open(f).size;L.append({'src':'data:image/png;base64,'+base64.b64encode(open(f,'rb').read()).decode(),'w':w*96/300,'h':h*96/300,'own':NAME[n][l] if own else ''})
        o.append(L)
    return o
TT=re.compile(r'<div class="t">.*?</div>',re.S)
def html(L,l):
    """one web page for the groups L: every group has its own heading and its own numbers 1, 2, 3 ..."""
    g=dict(L[0],q=[q for x in L for q in x['q']]);H=V.page(g,l);no=[i+1 for x in L for i in range(len(x['q']))];n=0
    for j,x in enumerate(L):
        t=TT.search(V.page(x,l)).group(0)
        if j:H=H.replace('<div class="q" id="q%d">'%n,t+'<div class="q" id="q%d">'%n)
        else:H=TT.sub(lambda m:t,H,1)
        n+=len(x['q'])
    a='q[LL]=(i+1)+". "';assert H.count(a)==1;H=H.replace(a,'q[LL]=NO[i]+". "').replace('<script>window.PP=','<script>var NO='+json.dumps(no)+'</script><script>window.PP=').replace('</style></head>','.t{break-after:avoid;break-inside:avoid}.q+.t{padding-top:12pt}.own{border:1pt solid #555;border-radius:6pt;text-align:center;padding-bottom:10pt}.own p{margin:0 0 10pt;padding:5pt 9pt;border-bottom:1.5pt solid #333;text-align:left;font:700 13pt "Source Sans 3","Noto Sans Tamil",sans-serif;color:#000}.own img{display:block;margin:0 auto}</style></head>')
    return g,H.replace('#1b2a55','#000')
def heads(b,L):
    """the page of every group heading"""
    o=[]
    for i,p in enumerate(fitz.open(stream=b,filetype='pdf')):
        Y=sorted({round(l['bbox'][3]/6) for k in p.get_text('dict')['blocks'] for l in k.get('lines',[]) for s in l['spans'] if s['size']>15.5 and l['bbox'][0]<60 and s['bbox'][0]<60 and re.match(r'\s*[235]',s['text'])});o+=[i]*len(Y)
    assert len(o)==len(L),(len(o),len(L));return o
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
            for L in [[g for g in G if g['m']==m] for m in(2,3)]+[[g] for g in G if g['m']==5]:
                if not L:continue
                g,H=html(L,l);pg=b.new_page(viewport={'width':718,'height':1000});pg.on('pageerror',lambda e:print('ERROR',e));pg.emulate_media(reduced_motion='reduce',media='screen')
                pg.set_content(H,wait_until='load');pg.evaluate("document.fonts.ready.then(()=>new Promise(r=>setTimeout(r,500)))");R=pg.evaluate(LAY,[g['m'],pics(g,l)]);pg.wait_for_timeout(300);pg.evaluate(BW)
                if g['m']==5 or any(r[2]<100 for r in R):print(l,g['id'],[(q['id'],*r) for q,r in zip(g['q'],R) if g['m']==5 or r[2]<100])
                B=pg.pdf(prefer_css_page_size=True,print_background=True,margin=M);D=Pdf.open(io.BytesIO(B));pg.close();grey(D)
                for x,i in zip(L,heads(B,L) if len(L)>1 else [0]):st[x['id']]=len(out.pages)+i
                out.pages.extend(D.pages)
            N=len(out.pages);pg=b.new_page();pg.set_content('<!doctype html><style>@page{size:A4;margin:0}body{margin:0}.k{height:297mm;position:relative;break-after:page}.k:last-child{break-after:auto}.k span{position:absolute;bottom:5mm;left:0;right:0;text-align:center;font:9.5pt "Source Sans 3",sans-serif;color:#000}</style>'+''.join('<div class="k"><span>%d / %d</span></div>'%(i,N) for i in range(1,N+1)));K=Pdf.open(io.BytesIO(pg.pdf(prefer_css_page_size=True)));pg.close();assert len(K.pages)==N,(len(K.pages),N)
            for i in range(N):out.pages[i].add_overlay(K.pages[i])
            with out.open_outline() as o:
                for m in(2,3,5):
                    L=[g for g in G if g['m']==m]
                    if not L:continue
                    it=OutlineItem(T[l][1].format(m),st[L[0]['id']])
                    for g in L:it.children.append(OutlineItem(g[l],st[g['id']]))
                    o.root.append(it)
            out.docinfo['/Title']=T[l][0];out.remove_unreferenced_resources();f=DIR+'/out/'+('test-' if want else '')+T[l][2];out.save(f,object_stream_mode=pikepdf.ObjectStreamMode.generate,compress_streams=True);print(f,N,'pages',round(os.path.getsize(f)/1e6,1),'MB',flush=True)
        b.close()
main()
