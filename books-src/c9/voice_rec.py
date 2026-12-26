"""Puts a teacher's own recordings into a Class 9 film.
   python3 books-src/c9/voice_rec.py u06 /folder/with/recordings      (files 1.wav, 2.wav ... ; also mp3, m4a, ogg)
One file for each part of the film. Between two lines of the text there is a pause of about 2 seconds; inside a line the pauses are shorter.
Writes public/books/c9/voice/u06-f1.mp3 ... and u06.js (the time at which every line starts). Stops if a file does not have the right number of lines.
Needs: ffmpeg, node, numpy."""
import sys,os,json,glob,re,subprocess,hashlib,numpy as np
H=os.path.dirname(os.path.abspath(__file__));P=os.path.abspath(H+'/../../public/books/c9')+'/';SR=24000;LEAD=.35;GAP=1.15;TAIL=.8;LINE=float(os.environ.get('PAUSE','1.5'))
u,folder=sys.argv[1:3]
say=json.loads(subprocess.run(['node','-e',"global.window={};require(process.argv[1]+'film.js');require(process.argv[1]+process.argv[2]+'.js');console.log(JSON.stringify(window.C9.films[process.argv[2]].ch.map(c=>c.say)))",P,u],capture_output=True,text=True,check=True).stdout)
F={int(re.search(r'\d+',os.path.basename(f)).group()):f for f in glob.glob(folder+'/*') if re.search(r'\d',os.path.basename(f))};T={};A={}
def lines(x):
    n=int(.02*SR);e=np.array([np.sqrt((x[i:i+n]**2).mean()) for i in range(0,len(x)-n,n)]);on=np.where(e>max(.006,np.percentile(e,8)*3))[0];g=[]
    for i in on:
        if g and i-g[-1][1]<LINE/.02:g[-1][1]=i+1
        else:g.append([i,i+1])
    return [(max(0,int((a*.02-.08)*SR)),int((b*.02+.18)*SR)) for a,b in g if (b-a)*.02>.15]
for k,S in enumerate(say):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',F[k+1],'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32);g=lines(x)
    if len(g)!=len(S):sys.exit('Part %d has %d lines, the film has %d. Listen to this file.'%(k+1,len(g),len(S)))
    out=[np.zeros(int(LEAD*SR),np.float32)];n=len(out[0]);tm=[];w=int(.01*SR)
    for a,b in g:
        y=x[a:b].copy();y[:w]*=np.linspace(0,1,w);y[-w:]*=np.linspace(1,0,w);tm.append(round(n/SR,2));out+=[y,np.zeros(int(GAP*SR),np.float32)];n+=len(y)+len(out[-1])
    out[-1]=np.zeros(int(TAIL*SR),np.float32);A[k]=np.concatenate(out);T['f%d'%(k+1)]=tm+[round(len(A[k])/SR,2)]
for k in A:
    f='%svoice/%s-f%d.mp3'%(P,u,k+1);subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','loudnorm=I=-17:TP=-1.5:LRA=11','-ar','24000','-b:a','64k',f],input=A[k].tobytes(),check=True);print(k+1,len(say[k]),'lines',T['f%d'%(k+1)][-1],'s',os.path.getsize(f)//1000,'KB')
T['v']=hashlib.md5(b''.join(open('%svoice/%s-f%d.mp3'%(P,u,k+1),'rb').read() for k in A)).hexdigest()[:8]
json.dump(T,open(P+'voice/'+u+'.json','w'));open(P+'voice/'+u+'.js','w').write('window.C9.vt.'+u+'='+json.dumps(T,separators=(',',':'))+';\n');print('total %.1f min'%(sum(v[-1] for q,v in T.items() if q!='v')/60))
