"""Revision notes as a PDF, one file for each medium:  python3 books-src/rev_pdf.py r16   (or: all)
Every answer is the real player at its last step, put on an A4 page: public/books/rev/rNN-en.pdf and rNN-ta.pdf.
Then: node books-src/rev_index.js
The computer needs the font Noto Sans Tamil (npm: @fontsource/noto-sans-tamil, as .ttf in ~/.fonts) for the Tamil labels."""
import json,os,sys
import five_film as F
from playwright.sync_api import sync_playwright
W={'en':('{m} marks','{n} questions','English medium'),'ta':('{m} மதிப்பெண்கள்','{n} வினாக்கள்','தமிழ் வழி')}
PAGE='@page{size:A4;margin:11mm 10mm 13mm}html,body{margin:0;background:#fff}h1{font:700 20pt "Source Sans 3","Noto Sans Tamil",system-ui,sans-serif;margin:0;color:#14233b}.t{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2.5pt solid #7a1f2b;padding-bottom:5pt;margin-bottom:9pt;font:600 12pt "Source Sans 3","Noto Sans Tamil",system-ui,sans-serif;color:#51617a}.t span{white-space:nowrap}.q{break-inside:avoid;margin:0 0 9pt}'
# the player, still, for paper: figure on the left, the answer on the right, nothing cut
# (the white edge of the labels is left out: it makes the files three times as big)
IN='''.fig svg text{stroke:none!important}.top,.cw,.ft,.tip,.dl{display:none!important}.fit{gap:0!important}.card{box-shadow:none!important;border:1pt solid #9aa7ba!important;border-radius:6pt!important}
.hd{padding:5pt 9pt 5pt!important;border-bottom:1.5pt solid #14233b!important;display:block!important}.hd h2{display:none}.hd small{display:none}.hd p{display:block!important;font-size:13.5pt!important;font-weight:700;margin:0!important}
.bd{display:grid!important;grid-template-columns:COLS!important}.fig{align-content:center;grid-template-rows:auto!important;padding:3pt}.fig svg{max-height:none!important}
.pw{border-top:0!important;border-left:1pt solid #c9d2df!important}.pg{position:static!important;height:auto!important;overflow:visible!important;--fs:FSpt!important;padding-bottom:calc(var(--L)*.35)!important}.cn{position:relative!important;top:0!important}
.pt.now{background:none!important}.pt.now .nm::before{display:none!important}.r{opacity:1!important;transition:none!important;clip-path:none!important;background:none!important}'''
def page(g,l):
    a,b,c=W[l]
    o='<!doctype html><html lang="'+l+'"><head><meta charset="utf-8"><title>'+a.format(m=g['m'])+' – '+g[l]+' – '+c+'</title><style>'+F.FF+PAGE+'</style></head><body><div class="t"><h1>'+a.format(m=g['m'])+' – '+g[l]+'</h1><span>'+c+' · '+(b.format(n=len(g['q'])) if len(g['q'])>1 else {'en':'1 question','ta':'1 வினா'}[l])+'</span></div>'
    o+=''.join('<div class="q" id="q%d"></div>'%i for i in range(len(g['q'])))
    o+='<script>'+F.rd('books/five/player.js')+'</script><script>'+F.rd('books/rev/kit.js')+'</script>'+''.join('<script>'+F.rd(('books/five/' if k[0]=='u' else 'books/rev/')+k+'.js')+'</script>' for k in sorted({q['id'][:3] for q in g['q']}))+'<script>window.PP='+json.dumps(g['q'])+'.map(function(q,i){var h=document.getElementById("q"+i),s,P;q[LL]=(i+1)+". "+q[LL];FM.scenes[q.id].q[LL]=q[LL];P=FM.mount(h,{film:1,list:[q],langs:false,voice:false,lang:LL,key:"pdf",fonts:FO});s=document.createElement("style");s.textContent=ST;h.shadowRoot.appendChild(s);return P})</script></body></html>'
    if l=='ta':o=o.replace('700 20pt','700 17pt')
    return o.replace('<script>window.PP=','<script>var LL='+json.dumps(l)+',FO='+F.FONTS+',ST='+json.dumps(IN.replace('FS','12.2' if l=='en' else '11.1').replace('COLS','38fr 62fr' if g['m']==2 else '43fr 57fr').replace('13.5pt','13.5pt' if l=='en' else '11.6pt'))+'</script><script>window.PP=')
# last step of every answer; when the drawing changes to a new picture on the way, the earlier pictures go above it (as many as the answer has room for);
# an answer taller than a page is made a little smaller
FIT="""()=>PP.forEach(function(P,k){var h=document.getElementById('q'+k),R=h.shadowRoot,n=P.steps().length,pic=[],i;
 function words(v){var b=v.getBoundingClientRect(),z=580/b.width;return [].map.call(v.querySelectorAll('text:not(.ha)'),function(t){var c=t.getBoundingClientRect();return [t.textContent.trim(),(c.left+c.width/2-b.left)*z,(c.top+c.height/2-b.top)*z]}).filter(function(x){return x[0]})}
 for(i=0;i<n;i++){P.go(i,99);var v=R.querySelector('.fig svg');pic.push({v:v.cloneNode(true),w:words(v)})}
 var keep=[],nx=pic[n-1];for(i=n-2;i>=0;i--){var p=pic[i];if(p.w.length<2)continue;var lost=p.w.filter(function(x){return !nx.w.some(function(y){return y[0]===x[0]&&Math.hypot(x[1]-y[1],x[2]-y[2])<45})}).length;if(lost>2||lost/p.w.length>.5){keep.unshift(p.v);nx=p}}
 var lim=k?1020:1020-document.querySelector('.t').getBoundingClientRect().height-14,z=1;while(h.getBoundingClientRect().height>lim&&z>.7){z-=.02;h.style.zoom=z;P.go(n-1,99)}
 var F=R.querySelector('.fig'),pg=R.querySelector('.pg'),v=F.querySelector('svg'),one=v.getBoundingClientRect().height+6,room=Math.floor(pg.getBoundingClientRect().height/one)-1;
 while(keep.length>Math.max(0,room))keep.splice(keep.length>1?1:0,1);
 keep.forEach(function(z){z.style.maxHeight='none';z.style.width='100%';v.parentNode.insertBefore(z,v)});if(keep.length)F.style.alignContent='space-evenly';
})"""
def main():
    G=json.load(open(F.R+'books/rev/index.json'));want=sys.argv[1:]
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for g in G:
            if 'all' not in want and g['id'] not in want:continue
            for l in(('en','ta') if 'ta' not in want else ('ta',)):
                pg=b.new_page(viewport={'width':718,'height':1000});pg.on('pageerror',lambda e:print('ERROR',e));pg.emulate_media(reduced_motion='reduce',media='screen')
                pg.set_content(page(g,l),wait_until='load');pg.evaluate("document.fonts.ready.then(()=>new Promise(r=>setTimeout(r,500)))")
                pg.evaluate(FIT);pg.wait_for_timeout(300)
                f=F.R+'books/rev/'+g['id']+'-'+l+'.pdf';pg.pdf(path=f,prefer_css_page_size=True,print_background=True,display_header_footer=True,header_template='<span></span>',footer_template='<div style="font:8pt sans-serif;color:#51617a;width:100%;text-align:center"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',margin={'top':'11mm','bottom':'13mm','left':'10mm','right':'10mm'})
                print(f,os.path.getsize(f)//1024,'KB');pg.close()
        b.close()
if __name__=='__main__':main()
