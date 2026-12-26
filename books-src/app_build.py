"""Packs the big scripts of the two app pages.
   python3 books-src/app_build.py
app-src/index-main.js, student-main.js, vr.js, taj.js, pptx.js  ->  public/books/app/<name>-<hash>.js.gz
and writes the new names into public/index.html and public/student.html.
Edit the scripts in app-src/, never the .gz files. Run this after every change there.
Pictures of the main scripts are in public/books/img/<hash>.webp and load only when they are shown."""
import gzip,hashlib,os,re,subprocess
R=os.path.dirname(os.path.abspath(__file__))+'/../';A=R+'app-src/';O=R+'public/books/app/';os.makedirs(O,exist_ok=True);keep=set();N={}
for f in sorted(os.listdir(A)):
    if not f.endswith('.js'):continue
    subprocess.run(['node','--check',A+f],check=True);b=open(A+f,'rb').read();n='%s-%s'%(f[:-3],hashlib.sha1(b).hexdigest()[:10]);N[f[:-3]]=n;z=gzip.compress(b,9,mtime=0);keep.add(n+'.js.gz')
    if not os.path.exists(O+n+'.js.gz'):open(O+n+'.js.gz','wb').write(z)
    print('%-14s %5.2f MB -> %5.2f MB  %s'%(f,len(b)/1e6,len(z)/1e6,n))
for f in os.listdir(O):
    if f not in keep:os.remove(O+f)
for p in('index','student'):
    q=R+'public/%s.html'%p;s=open(q,encoding='utf8').read();t=re.sub(r'/books/app/([a-z]+(?:-main)?)(?:-[0-9a-f]{10})?\.js',lambda m:'/books/app/'+N[m.group(1)]+'.js',s)
    if t!=s:open(q,'w',encoding='utf8').write(t)
    print(p,len(t)//1000,'KB',re.findall(r'/books/app/[\w-]+\.js',t))
