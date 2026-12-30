import sys,json,re,base64,os;sys.path.insert(0,'/tmp/q2')
from cnt import load as LD
from sums import load
from playwright.sync_api import sync_playwright
R='/home/claude/sundarabahu/'
UN={'en':['','Electrostatics','Current Electricity','Magnetism and Magnetic Effects of Electric Current','Electromagnetic Induction and Alternating Current','Electromagnetic Waves','Ray Optics','Wave Optics','Dual Nature of Radiation and Matter','Atomic and Nuclear Physics','Electronics and Communication','Recent Developments in Physics'],
'ta':['']+[None]*11}
s=open(R+'app-src/index-main.js',encoding='utf-8').read();i=s.find('var TAM=')
UN['ta']=['']+re.findall(r'\{"u":\d+,"name":"([^"]+)"',s[i:i+4000000])[:11]
FIG=dict(PHY0683='5f961d7684',PHY0713='5b8e69ab69',PHY0725='917053d550',PHY0629='4f5791218a',PHY0793='f7826f952e',BBK10N02='616ed66c8b',PHY0813='ef2b7fe862')
def lg(s,l):
    s=re.sub(r'\{([^{}¦]*)¦([^{}]*)\}',lambda m:m.group(1 if l=='en' else 2),s)
    return re.sub(r'(?<![\w.)₀-₉{])(\d+(?:\.\d+)?)/(\d+(?:\.\d+)?)(?![\w.(])',r'(\1)/(\2)',s)
def cq(t):
    t=re.sub(r'\s*\((?:Q\.\s*\d+,\s*)?compulsory\)','',t);t=re.sub(r'\s*\((?:வினா \d+, கட்டாயம்|கட்டாய வினா)\)','',t);t=re.sub(r'([A-Za-z])_([A-Za-z]+)(?![A-Za-z}])',r'\1_{\2}',t)
    t=re.sub(r'(?<=[^ \d]),(?=\S)',', ',t);return re.sub(r'([஀-௿])\.(?=[0-9])',r'\1. ',t)
def blocks(S,l):return [[[r if r[0]=='r' and 0 else (['h',r[1 if l=='en' else 2]] if r[0]=='h' else ['r',r[1],r[2],lg(r[3],l)]) for r in c] for c in b] for b in S['b']]
def quest(S,l,P):
    k={'en':'qe','ta':'qt'}[l]
    if S[k]:return S[k]
    for i in S['ids']:
        if i in P[l]:return cq(P[l][i]['q'])
    return None
HEAD='<!doctype html><meta charset="utf-8"><style>%s</style><div id="flow"></div><script>%s</script><script>%s</script><script>var DATA=%s;</script><script>%s</script>'
def eqcss():
    h=open(R+'public/index.html',encoding='utf-8').read();i=h.find('.fmf{display:inline-flex');j=h.find('.sbhw{',i);return h[i:j]
def html(data):return HEAD%(eqcss()+open('/tmp/q2/sheet.css').read(),open(R+'app-src/fm.js').read(),open(R+'app-src/top.js').read(),json.dumps(data,ensure_ascii=False).replace('</','<\\/'),open('/tmp/q2/sheet.js').read())
def make(data,out,title,png=None):
    f='/tmp/q2/_%s.html'%os.path.basename(out)[:12].replace(' ','_');open(f,'w',encoding='utf-8').write(html(data))
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);pg=b.new_page(viewport={'width':900,'height':1200});pg.on('pageerror',lambda e:print('ERR',e));pg.goto('file://'+f)
        pg.evaluate("Promise.all(['400 16px Kalam','700 16px Kalam','16px SbTam','16px SbMyn','16px SbPen'].map(f=>document.fonts.load(f,'aΩἀஅ2'))).then(()=>document.fonts.ready)");pg.wait_for_timeout(500)
        r=pg.evaluate('run()');print(os.path.basename(out),r);pg.wait_for_timeout(300);pg.pdf(path=out,prefer_css_page_size=True,print_background=True);b.close()
    import pikepdf
    with pikepdf.open(out,allow_overwriting_input=True) as d:d.docinfo['/Title']=title;d.save(out)
def pool():return {l:{q['id']:q for q in LD(l,'all')} for l in('en','ta')}
if __name__=='__main__':
    P=pool();S=load();OUT='/tmp/q2/out';os.makedirs(OUT,exist_ok=True)
    for l in sys.argv[1:] or ['en','ta']:
        en=l=='en';it=[dict(t='tt',s='Physics – Sums, step by step' if en else 'இயற்பியல் – கணக்குகள், படிப்படியாக')];n=0
        for m in(2,3,5):
            it.append(dict(t='mk',s=('%d marks'%m) if en else '%d மதிப்பெண்கள்'%m,brk=m!=2));u=0
            for s in sorted([s for s in S if s['m']==m],key=lambda s:s['u']):
                if s['u']!=u:u=s['u'];it.append(dict(t='ls',s=('Lesson %d: %s'%(u,UN['en'][u])) if en else 'பாடம் %d: %s'%(u,UN['ta'][u])))
                q=quest(s,l,P)
                if not q:print('NO QUESTION',l,s['ids']);continue
                n+=1;x=0 if en else 1;f=FIG.get(s['ids'][0])
                it+=[dict(no=n,q=q,i=[v[x] for v in s['i']],c=[v[x] for v in s['c']],b=blocks(s,l),fig=f and 'file:///tmp/q2/f/%s.png'%f,fh=f and {'PHY0793':8,'BBK10N02':9}.get(s['ids'][0],6)),dict(t='gp')]
        t='Physics - Sums step by step - %s medium'%('English' if en else 'Tamil');make(dict(ta=not en,items=it),OUT+'/'+t+'.pdf',t);print(n,'sums')
