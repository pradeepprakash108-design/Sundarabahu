"""Voice of the short films: cuts one recording for each lesson into the parts of the film.
   python3 books-src/c9/film/voice_srt.py /folder/with/Class_9_Science [u01 u02 ...]
Needs Audio/NN_*.wav and Captions/NN_*.srt (one caption for each line of words.json). Writes public/books/c9/voice/uNN-fK.mp3 and uNN.js:
f1.. = start of every line and the end; b1.. = for every line, [share of the letters, second] at each sentence end, so that a drawing can follow the words."""
import sys,os,json,glob,re,subprocess,hashlib,numpy as np
H=os.path.dirname(os.path.abspath(__file__));V=os.path.abspath(H+'/../../../public/books/c9/voice')+'/';SR=24000;LEAD=.35;GAP=1.2;TAIL=.8
W=json.load(open(H+'/words.json'));P=json.loads(subprocess.run(['node','-e','console.log(JSON.stringify(require(process.argv[1])))',H+'/parts.js'],capture_output=True,text=True,check=True).stdout)
# recordings that did not match the words: line -> pieces to use (seconds in the wav), and a longer pause after a line
FIX={('u10',0):[(.1,2.1)],('u10',1):[(6.52,8.55),(10.48,20.65)]};LONG={('u10',0):4.2}
D=sys.argv[1];sec=lambda t:sum(float(x)*k for x,k in zip(t.replace(',','.').split(':'),(3600,60,1)))
def breaks(y,s):
    """sentence ends: the pause nearest to the place where the letters say it should be"""
    n=int(.02*SR);e=np.array([np.sqrt((y[i:i+n]**2).mean()) for i in range(0,len(y)-n,n)]);q=e<max(.004,np.percentile(e,95)*.05);g=[];i=0
    while i<len(q):
        j=i
        while j<len(q) and q[j]:j+=1
        if j>i:
            if (j-i)*.02>=.16 and i>5 and j<len(q)-5:g.append((i*.02,j*.02))
            i=j
        else:i+=1
    T=len(y)/SR;c=[m.end() for m in re.finditer(r'[.?!,](?= )',s)];st=[k for k in c if s[k-1] in '.?!'];out=[];last=0;o0=(0,0)
    for k in st:
        f=(k-o0[0])/(len(s)-o0[0])*(T-o0[1])+o0[1];z=[a for a in g if a[0]>last+.3 and abs((a[0]+a[1])/2-f)<1.3]
        if z:
            a=max(z,key=lambda a:(a[1]-a[0])-abs((a[0]+a[1])/2-f)*.25);out.append([round((k+1)/len(s),4),a[1]]);last=a[1];o0=(k+1,a[1])
    return out
for u in (sys.argv[2:] or sorted(P)):
    b=glob.glob(D+'/Audio/%s_*.wav'%u[1:])[0];x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',b,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32)
    C=[[sec(t) for t in q.split('\n')[1].split(' --> ')] for q in open(glob.glob(D+'/Captions/%s_*.srt'%u[1:])[0],encoding='utf8').read().strip().split('\n\n')];assert len(C)==len(W[u]);T={};i=0;h=b''
    for k,p in enumerate(P[u]['p']):
        out=[np.zeros(int(LEAD*SR),np.float32)];n=len(out[0]);tm=[];bk=[];w=int(.01*SR)
        for j in range(i,i+p[1]):
            y=np.concatenate([np.concatenate([x[int(a*SR):int(b*SR)],np.zeros(int(.25*SR),np.float32)]) for a,b in FIX.get((u,j),[(max(0,C[j][0]-.1),C[j][1]+.12)])]);y=y[:len(y)-int(.25*SR)].copy();y[:w]*=np.linspace(0,1,w);y[-w:]*=np.linspace(1,0,w);t=n/SR;tm.append(round(t,2));B=[[a,round(t+c,2)] for a,c in breaks(y,W[u][j])];bk.append(B+[[1,round(t+len(y)/SR-.1,2)]]);out+=[y,np.zeros(int(LONG.get((u,j),GAP)*SR),np.float32)];n+=len(y)+len(out[-1])
        i+=p[1];out[-1]=np.zeros(int(TAIL*SR),np.float32);A=np.concatenate(out);T['f%d'%(k+1)]=tm+[round(len(A)/SR,2)];T['b%d'%(k+1)]=bk
        f='%s%s-f%d.mp3'%(V,u,k+1);subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','loudnorm=I=-17:TP=-1.5:LRA=11','-ar','24000','-b:a','56k',f],input=A.tobytes(),check=True);h+=open(f,'rb').read()
    T['v']=hashlib.md5(h).hexdigest()[:8];open(V+u+'.js','w').write('window.C9.vt.'+u+'='+json.dumps(T,separators=(',',':'))+';\n')
    ns=sum(len(re.findall(r'[.?!](?= )',s)) for s in W[u]);print(u,'%d parts'%len(P[u]['p']),'%.1f min'%(sum(v[-1] for q,v in T.items() if q[0]=='f')/60),'%d KB'%(len(h)//1000),'sentence ends found %d of %d'%(sum(len(q)-1 for a,v in T.items() if a[0]=='b' for q in v),ns),flush=True)
