"""Revision notes as a PDF, one file for each medium:  python3 books-src/rev_pdf.py r16   (or: all)
Every answer is the real player at its last step, put on an A4 page: public/books/rev/rNN-en.pdf and rNN-ta.pdf.
Then: node books-src/rev_index.js"""
import json,os,sys
import five_film as F
from playwright.sync_api import sync_playwright
W={'en':('{m} marks','{n} questions','English medium'),'ta':('{m} மதிப்பெண்கள்','{n} வினாக்கள்','தமிழ் வழி')}
PAGE='@page{size:A4;margin:11mm 10mm 13mm}html,body{margin:0;background:#fff}h1{font:700 20pt "Source Sans 3","Noto Sans Tamil",system-ui,sans-serif;margin:0;color:#14233b}.t{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2.5pt solid #7a1f2b;padding-bottom:5pt;margin-bottom:9pt;font:600 12pt "Source Sans 3","Noto Sans Tamil",system-ui,sans-serif;color:#51617a}.q{break-inside:avoid;margin:0 0 9pt}'
# the player, still, for paper: figure on the left, the answer on the right, nothing cut
IN='''.top,.cw,.ft,.tip,.dl{display:none!important}.fit{gap:0!important}.card{box-shadow:none!important;border:1pt solid #9aa7ba!important;border-radius:6pt!important}
.hd{padding:5pt 9pt 5pt!important;border-bottom:1.5pt solid #14233b!important;display:block!important}.hd h2{display:none}.hd small{display:none}.hd p{display:block!important;font-size:13.5pt!important;font-weight:700;margin:0!important}
.bd{display:grid!important;grid-template-columns:43fr 57fr!important}.fig{align-content:center;grid-template-rows:auto!important;padding:3pt}.fig svg{max-height:none!important}
.pw{border-top:0!important;border-left:1pt solid #c9d2df!important}.pg{position:static!important;height:auto!important;overflow:visible!important;--fs:FSpt!important;padding-bottom:calc(var(--L)*.35)!important}.cn{position:relative!important;top:0!important}
.pt.now{background:none!important}.pt.now .nm::before{display:none!important}.r{opacity:1!important;transition:none!important;clip-path:none!important;background:none!important}'''
def page(g,l):
    a,b,c=W[l]
    o='<!doctype html><html lang="'+l+'"><head><meta charset="utf-8"><title>'+a.format(m=g['m'])+' – '+g[l]+' – '+c+'</title><style>'+F.FF+PAGE+'</style></head><body><div class="t"><h1>'+a.format(m=g['m'])+' – '+g[l]+'</h1><span>'+c+' · '+b.format(n=len(g['q']))+'</span></div>'
    o+=''.join('<div class="q" id="q%d"></div>'%i for i in range(len(g['q'])))
    o+='<script>'+F.rd('books/five/player.js')+'</script><script>'+F.rd('books/rev/'+g['id']+'.js')+'</script><script>window.PP='+json.dumps(g['q'])+'.map(function(q,i){var h=document.getElementById("q"+i),s,P;q[LL]=(i+1)+". "+q[LL];FM.scenes[q.id].q[LL]=q[LL];P=FM.mount(h,{film:1,list:[q],langs:false,lang:LL,key:"pdf",fonts:FO});s=document.createElement("style");s.textContent=ST;h.shadowRoot.appendChild(s);return P})</script></body></html>'
    return o.replace('<script>window.PP=','<script>var LL='+json.dumps(l)+',FO='+F.FONTS+',ST='+json.dumps(IN.replace('FS','12.2' if l=='en' else '11.1'))+'</script><script>window.PP=')
def main():
    G=json.load(open(F.R+'books/rev/index.json'));want=sys.argv[1:]
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for g in G:
            if 'all' not in want and g['id'] not in want:continue
            for l in('en','ta'):
                pg=b.new_page(viewport={'width':718,'height':1000});pg.on('pageerror',lambda e:print('ERROR',e));pg.emulate_media(reduced_motion='reduce',media='screen')
                pg.set_content(page(g,l),wait_until='load');pg.evaluate("document.fonts.ready.then(()=>new Promise(r=>setTimeout(r,500)))")
                pg.evaluate("PP.forEach(function(P){var n=P.steps().length;for(var i=0;i<n;i++)P.go(i,99)})");pg.wait_for_timeout(300)
                f=F.R+'books/rev/'+g['id']+'-'+l+'.pdf';pg.pdf(path=f,prefer_css_page_size=True,print_background=True,display_header_footer=True,header_template='<span></span>',footer_template='<div style="font:8pt sans-serif;color:#51617a;width:100%;text-align:center"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',margin={'top':'11mm','bottom':'13mm','left':'10mm','right':'10mm'})
                print(f,os.path.getsize(f)//1024,'KB');pg.close()
        b.close()
if __name__=='__main__':main()
