"""Writes public/books/c9/uNN.js for the short films: words.json + parts.js + the free pictures that the drawings use + film/uNN.js (the drawings).
   python3 books-src/c9/film/build.py [u01 u02 ...]
Pictures: s.pic('name',...) or a name in quotes after pic: in a row, from Fluent Emoji (Microsoft, MIT licence); 'h:name:#colour' from Healthicons (MIT licence).
Needs: npm i @iconify-json/fluent-emoji-flat @iconify-json/healthicons (folder in ICONS)."""
import json,os,re,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));P=os.path.abspath(H+'/../../../public/books/c9')+'/';N=os.environ.get('ICONS','/home/claude/npm/node_modules/@iconify-json/')
W=json.load(open(H+'/words.json'));M=json.loads(subprocess.run(['node','-e','console.log(JSON.stringify(require(process.argv[1])))',H+'/parts.js'],capture_output=True,text=True,check=True).stdout)
FL=json.load(open(N+'fluent-emoji-flat/icons.json'));HI=json.load(open(N+'healthicons/icons.json'));js=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
def pic(n,u):
    if n.startswith('h:'):_,k,c=n.split(':');S=HI;b=S['icons'][k]['body'].replace('currentColor',c);v=S['icons'][k].get('width',S.get('width',48))
    else:
        S=FL;k=S.get('aliases',{}).get(n,{}).get('parent',n);b=S['icons'][k]['body'];v=S['icons'][k].get('width',S.get('width',32))
    if n=='bird':b=b.replace('#ca0b4a','#8a5a36').replace('#CA0B4A','#8a5a36')
    q=re.sub(r'\W','',n);return [v,re.sub(r'(id="|url\(#|href="#)',lambda m:m[1]+u+q,b)]
for u in (sys.argv[1:] or sorted(M)):
    f=H+'/'+u+'.js';src=open(f,encoding='utf8').read() if os.path.exists(f) else "C9.short('%s');\n"%u
    names=sorted({x for x in re.findall(r"'([a-z0-9][a-z0-9-]*|h:[a-z0-9-]+:#[0-9a-fA-F]+)'",src) if x.startswith('h:') or x in FL['icons'] or x in FL.get('aliases',{})})
    bad=[x for x in re.findall(r"\.pic\('([^']+)'",src) if x not in names]
    if bad:sys.exit(u+': no such picture '+', '.join(bad))
    o='/* Class 9 Science, lesson %d: %s. Made by books-src/c9/film/build.py - change the source there.%s */\n'%(int(u[1:]),M[u]['t'],' Pictures: Fluent Emoji, (c) Microsoft Corporation, MIT licence; Healthicons, MIT licence.' if names else '')
    o+="(function(){'use strict';var C9=window.C9;(C9.words=C9.words||{}).%s=%s;(C9.meta=C9.meta||{}).%s=%s;\n"%(u,js(W[u]),u,js(M[u]))
    if names:o+='C9.addPics(%s);(C9.pl=C9.pl||{}).%s=%s;\n'%(js({n:pic(n,u) for n in names}),u,js(names))
    o+="var C=C9.C,U=C9.u,cl=U.cl,ez=U.ez,lp=U.lp,D=U.D,PI=Math.PI,sin=Math.sin,cos=Math.cos;\n"+src.strip()+"\n})();\n"
    open(P+u+'.js','w',encoding='utf8').write(o);print(u,len(o)//1000,'KB',len(names),'pictures')
