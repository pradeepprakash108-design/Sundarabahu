import sys,os,re,json,io
sys.path.insert(0,'/tmp/q2');sys.path.insert(0,'/home/claude/sundarabahu/books-src')
from cnt import load as LD,papers
import sums;from mk1 import blocks,cq,eqcss
R='/home/claude/sundarabahu/'
A=sys.argv[1:];sys.argv=['x','/tmp/q2/book'];src=open(R+'books-src/rev_book_bw.py').read();NS={'__name__':'rb'};exec(src.rsplit('main()',1)[0],NS)
V,F,LAY,BW,pics,grey,M,Pdf,sync_playwright=[NS[k] for k in 'V F LAY BW pics grey M Pdf sync_playwright'.split()]
POOL={l:{q['id']:q for q in LD(l,'all')} for l in('en','ta')}
SAME={'PHY0540':['BBK03L08']}
def times(i):
    s=set(papers(POOL['en'][i]))
    for k in SAME.get(i,[]):s|=set(papers(POOL['en'][k]))
    return len(s)
# bank question -> written answer
ANS={2:{'PHY0344':'r01-q11','PHY0401':'r08-q11','PHY0660':'r08-qE'},
 3:{'PHY0484':'u05-q6','PHY0475':'r12-q2','PHY0531':'u01-q18','PHY0476':'u04-q16','PHY0481':'r14-q2','PHY0482':'r14-q3','PHY0526':'u02-q3s'},
 5:{'PHY0553':'u05-q1','PHY0557':'u05-q8','PHY0736':'u06-q7','PHY0550':'u06-q1m','PHY0568':'u01-q7','BBK02L06':'u02-q6','PHY0535':'u04-q19','PHY0552':'u08-q8','PHY0563':'u01-q11','PHY0572':'u04-q11','PHY0540':'u03-q8','PHY0541':'u04-q13p','PHY0546':'u07-q45','PHY0587':'u10-q12','BBK02L08':'u02-q8'}}
EXTRA=r"""<script>(function(){var S=FM.scenes;function cp(a,b,f){if(!S[a])return;var o={};for(var k in S[a])o[k]=S[a][k];o.q={en:S[a].q.en,ta:S[a].q.ta};o.steps=f(S[a].steps);S[b]=o}
cp('u02-q3','u02-q3s',function(s){return s.slice(0,2)});cp('u06-q1','u06-q1m',function(s){return s.slice(0,4)});cp('u07-q4','u07-q45',function(s){return s.concat([S['u07-q5'].steps[0],S['u07-q5'].steps[2]])});
cp('u04-q13','u04-q13p',function(s){var z={};for(var k in s[0])z[k]=s[0][k];z.n={en:'Principle',ta:'தத்துவம்'};z.tip=[];z.a=[{at:.5,en:'It works on the principle of electromagnetic induction.',ta:'இது மின்காந்தத் தூண்டல் தத்துவத்தின் அடிப்படையில் செயல்படுகிறது.'},{at:1,en:'When the coil and the magnetic field rotate relative to each other, the magnetic flux linked with the coil changes. So an emf is induced in the coil.',ta:'சுருளும் காந்தப்புலமும் ஒன்றைப் பொருத்து ஒன்று சுழலும்போது, சுருளுடன் தொடர்புடைய காந்தப்பாயம் மாறுகிறது. எனவே சுருளில் மின்னியக்கு விசை தூண்டப்படுகிறது.'}];return [z].concat(s)});
RK.q('r08-qE',4,'Induced emf|தூண்டப்பட்ட மின்னியக்கு விசை','x|x',`# Flux linked with the coil | சுருளுடன் தொடர்புடைய பாயம்
= Φ_B = BA cosθ
An emf is induced when this flux changes. | இப்பாயம் மாறும்போது மின்னியக்கு விசை தூண்டப்படும்.
# Methods | முறைகள்
(i) By changing the magnetic field $B$ | (i) காந்தப்புலம் $B$ ஐ மாற்றுவதன் மூலம்
(ii) By changing the area $A$ of the coil | (ii) சுருளின் பரப்பு $A$ ஐ மாற்றுவதன் மூலம்
(iii) By changing the orientation $θ$ of the coil with respect to the magnetic field | (iii) காந்தப்புலத்தைப் பொருத்துச் சுருளின் திசையமைப்பு $θ$ ஐ மாற்றுவதன் மூலம்`,function(d){});
})()</script>"""
W={'en':dict(t='Physics – Questions asked more than 6 times',b='{} times',one='1 mark',m='{} marks',n='{} questions',f='Physics - Questions asked more than 6 times - English medium.pdf'),
 'ta':dict(t='இயற்பியல் – 6 முறைக்கு மேல் கேட்கப்பட்ட வினாக்கள்',b='{} முறை',one='1 மதிப்பெண்',m='{} மதிப்பெண்கள்',n='{} வினாக்கள்',f='Physics - Questions asked more than 6 times - Tamil medium.pdf')}
FC=''.join('@font-face{font-family:%s;font-weight:%s;src:url(file://%spublic/books/fonts/%s.woff2)%s}'%(a,w,R,f,';unicode-range:'+u if u else '') for a,w,f,u in [('Kalam',400,'kalam-400',''),('Kalam',700,'kalam-700',''),('Kalam',400,'clear-400','U+31,U+49,U+5A,U+6C'),('Kalam',700,'clear-700','U+31,U+49,U+5A,U+6C'),('SbTam',400,'tamil-hand','U+B80-BFF,U+200C,U+200D'),('SbMyn',400,'greek-400',''),('SbPen',400,'pen-400','')])
HW='Kalam,SbTam,SbMyn,SbPen,"Noto Sans Tamil",cursive'
def order(L):return sorted(L,key=lambda i:(-times(i),POOL['en'][i]['u']))
def group(m,l):
    P=POOL[l];q=[{'id':ANS[m][i],'en':qt(i,l),'ta':qt(i,l),'u':POOL['en'][i]['u'],'n':times(i)} for i in order(ANS[m])]
    return dict(id='x%d'%m,m=m,en='x',ta='x',q=q)
QX={('PHY0552','ta'):'தகுந்த விளக்கங்களுடன் ஐன்ஸ்டீனின் ஒளிமின் சமன்பாட்டைப் பெறுக.'}
def qt(i,l):return QX.get((i,l)) or cq(POOL[l][i]['q'])
def sumcard(s,l,no):
    x=0 if l=='en' else 1;i=s['ids'][0];q=POOL[l][i];d=dict(no=no,q=s['qe'] if l=='en' and s['qe'] else cq(q['q']),n=W[l]['b'].format(times(i)),i=[v[x] for v in s['i']],c=[v[x] for v in s['c']],b=blocks(s,l))
    if s['m']==1:d.update(o=q['o'],a=q['a'])
    return d
def bar(a,b):return '<div class="t"><h1>%s</h1><span>%s</span></div>'%(a,b)
CSSX=FC+'.t{border-bottom:2.2pt solid #000!important;break-after:avoid;break-inside:avoid;margin-top:0}.t h1,.t span{font-family:'+HW+'!important;color:#000!important}.t h1{font-size:19pt!important}.t span{font-size:13pt!important;font-weight:400}.big{font:700 21pt/1.3 '+HW+';text-align:center;margin:0 0 6pt}.q+.t,.sh+.t{padding-top:10pt}'
def build(l,part):
    ta=l=='ta';w=W[l];MC=sums.load('/tmp/q2/mcq.dat');mm={s['ids'][0]:s for s in MC}
    if part==1:
        g=[group(2,l),group(3,l)];one=dict(g[0],q=g[0]['q']+g[1]['q']);n2=len(g[0]['q']);n3=len(g[1]['q'])
        sm=[s for s in sums.load() if s['ids'][0]=='PHY0332'][0]
        C1=[sumcard(mm[i],l,k+1) for k,i in enumerate(order(mm))];C3=[sumcard(sm,l,n3+1)]
        no=list(range(1,n2+1))+list(range(1,n3+1))
    else:one=group(5,l);no=list(range(1,len(one['q'])+1))
    H=V.page(one,l);H=re.sub(r'<div class="t">.*?</div>','<!--T-->',H,count=1,flags=re.S)
    if part==1:
        H=H.replace('<!--T-->','<div class="big">'+w['t']+'</div>'+bar(w['one'],w['n'].format(len(C1)))+'<div class="sh" id="s1"></div>'+bar(w['m'].format(2),w['n'].format(n2)))
        H=H.replace('<div class="q" id="q%d">'%n2,bar(w['m'].format(3),w['n'].format(n3+1))+'<div class="q" id="q%d">'%n2).replace('<div class="q" id="q%d"></div>'%(n2+n3-1),'<div class="q" id="q%d"></div><div class="sh" id="s3"></div>'%(n2+n3-1))
    else:H=H.replace('<!--T-->',bar(w['m'].format(5),w['n'].format(len(one['q']))))
    a='q[LL]=(i+1)+". "';assert H.count(a)==1;H=H.replace(a,'q[LL]=NO[i]+". "').replace('</style></head>',CSSX+'</style></head>')
    k='<script>var LL=';assert H.count(k)==1;H=H.replace(k,EXTRA+'<script>var NO='+json.dumps(no)+'</script>'+k)
    H=H.replace('.hd p{display:block!important;','.hd p{font-family:'+HW.replace('"','\\"')+'!important;display:block!important;')
    js='<script>'+open(R+'app-src/fm.js').read()+'</script><script>'+open(R+'app-src/top.js').read()+'</script><script>'+open('/tmp/q2/card.js').read()+'</script>'
    if part==1:js+='<script>var CSS=%s,C1=%s,C3=%s;window.doCards=function(){return cards(document.getElementById("s1"),C1,CSS,%s).concat(cards(document.getElementById("s3"),C3,CSS,%s))}</script>'%(json.dumps(eqcss()+open('/tmp/q2/card.css').read()),json.dumps(C1,ensure_ascii=False).replace('</','<\\/'),json.dumps(C3,ensure_ascii=False).replace('</','<\\/'),*(['true' if ta else 'false']*2))
    js+='<script>window.tms=function(T){PP.forEach(function(P,k){var p=document.getElementById("q"+k).shadowRoot.querySelector(".hd p"),s=document.createElement("span");s.textContent=" "+T[k];s.style.cssText="font-weight:400;font-size:.8em;white-space:nowrap";p.appendChild(document.createTextNode(" "));p.appendChild(s)})}</script>'
    return one,H.replace('</body>',js+'</body>').replace('#1b2a55','#000'),[w['b'].format(q['n']) for q in one['q']]
def main():
    os.makedirs('/tmp/q2/out',exist_ok=True)
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files'])
        for l in A or ['en','ta']:
            out=Pdf.new()
            for part in(1,2):
                one,H,T=build(l,part);f='/tmp/q2/_rep%s%d.html'%(l,part);open(f,'w',encoding='utf-8').write(H)
                pg=b.new_page(viewport={'width':718,'height':1000});pg.on('pageerror',lambda e:print('ERROR',e));pg.emulate_media(reduced_motion='reduce',media='screen');pg.goto('file://'+f)
                pg.evaluate("Promise.all(['400 16px Kalam','700 16px Kalam','16px SbTam','16px SbMyn','16px SbPen'].map(f=>document.fonts.load(f,'aΩἀஅ2'))).then(()=>document.fonts.ready).then(()=>new Promise(r=>setTimeout(r,600)))")
                pg.evaluate('T=>tms(T)',T)
                if part==1:print(l,'small',pg.evaluate('doCards()'))
                m=2 if part==1 else 5;Q=pg.evaluate(LAY,[m,pics(dict(one,m=m),l)]);pg.wait_for_timeout(300);pg.evaluate(BW);print(l,part,[(q['id'],*r) for q,r in zip(one['q'],Q)])
                B=pg.pdf(prefer_css_page_size=True,print_background=True,margin=M);D=Pdf.open(io.BytesIO(B));pg.close();grey(D);out.pages.extend(D.pages)
            N=len(out.pages);pg=b.new_page();pg.set_content('<!doctype html><style>@page{size:A4;margin:0}body{margin:0}.k{height:297mm;position:relative;break-after:page}.k:last-child{break-after:auto}.k span{position:absolute;bottom:5mm;left:0;right:0;text-align:center;font:9.5pt "Noto Sans",sans-serif;color:#000}</style>'+''.join('<div class="k"><span>%d / %d</span></div>'%(i,N) for i in range(1,N+1)));K=Pdf.open(io.BytesIO(pg.pdf(prefer_css_page_size=True)));pg.close()
            for i in range(N):out.pages[i].add_overlay(K.pages[i])
            out.docinfo['/Title']=W[l]['f'][:-4];out.remove_unreferenced_resources();o='/tmp/q2/out/'+W[l]['f'];out.save(o,compress_streams=True);print(o,N,'pages',os.path.getsize(o)//1024,'KB')
        b.close()
if __name__=='__main__':main()
