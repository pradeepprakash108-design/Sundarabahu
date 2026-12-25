"""One question as a single page that opens anywhere:  python3 five_page.py u02-q6 out.html"""
import re,json,sys,os,base64
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public')
rd=lambda f:open(os.path.join(R,f),encoding='utf8').read()
q=sys.argv[1];m=re.search(r'<style id="mxcss">(.*?)</style>',rd('index.html'),re.S).group(1)
ff=''.join(x for x in re.findall(r'@font-face\{[^}]*\}',m) if 'STIX Two Text' in x)
row=[{k:v for k,v in x.items() if k!='v'} for x in json.loads(rd('books/five/index.json')) if x['id']==q]
# the voice, if this question has one
vd=os.path.join(R,'books/five/voice');tf=os.path.join(vd,q[:3]+'.json');T=json.load(open(tf)).get(q) if os.path.exists(tf) else None
A={f:'data:audio/mpeg;base64,'+base64.b64encode(open(os.path.join(vd,f),'rb').read()).decode() for f in sorted(os.listdir(vd)) if f.startswith(q+'-')} if T else {}
FD=os.path.join(R,'books/fonts');fonts={f[:-6]:'data:font/woff2;base64,'+base64.b64encode(open(os.path.join(FD,f),'rb').read()).decode() for f in sorted(os.listdir(FD)) if f.endswith('.woff2')}
opt={'list':row,'times':{q:T} if T else {},'audio':A,'fonts':fonts}
o='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>'+row[0]['en']+'</title><style>'+ff+'html,body{margin:0;background:#e6ebf3}main{max-width:1280px;margin:auto;padding:12px max(10px,env(safe-area-inset-left,0px)) 20px}</style></head><body><main id="app"></main><script>'+rd('books/five/player.js')+'</script><script>'+rd('books/five/'+q[:3]+'.js')+'</script><script>window.P=FM.mount(document.getElementById("app"),'+json.dumps(opt,ensure_ascii=False)+')</script></body></html>'
open(sys.argv[2],'w',encoding='utf8').write(o);print(sys.argv[2],len(o))
