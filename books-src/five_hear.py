"""Did the voice say every word?   python3 books-src/five_hear.py FOLDER [u01-q2,u01-q3]
Listens to every step (a free speech recogniser that runs here, English and Tamil), compares it with the text and lists words that were left out
or said extra. What was heard is kept in FOLDER/heard.json, so a step is listened to only once (again when its sound file changes).
Needs: pip install onnxruntime rapidfuzz, and the model folder sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8 (sherpa-onnx releases on GitHub), set as ASR_MODEL."""
import sys,json,re,os,subprocess,hashlib
import numpy as np
from rapidfuzz.distance import Levenshtein
H=os.path.dirname(os.path.abspath(__file__));D=os.environ.get('ASR_MODEL','/tmp/asr/m/sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8-2025-11-12')
_r=None
def rec():
    """the recogniser knows 1,600 languages and sometimes writes in a wrong script, so only the letters of the language of the step are allowed"""
    global _r
    if _r is None:
        import onnxruntime as o
        T=[x.rsplit(' ',1)[0] for x in open(D+'/tokens.txt',encoding='utf8').read().split('\n') if x];ok={l:np.array([k<2 or t==' ' or (len(t)==1 and ('a'<=t<='z' or t=="'" if l=='en' else '\u0b80'<=t<='\u0bff')) for k,t in enumerate(T)]) for l in('en','ta')}
        _r=(o.InferenceSession(D+'/model.int8.onnx',providers=['CPUExecutionProvider']),T,{l:np.where(m)[0] for l,m in ok.items()})
    return _r
def letters(x,l):
    """[(letter, second)] for a piece of sound"""
    s,T,ok=rec();x=(x-x.mean())/(x.std()+1e-7);y=s.run(None,{'x':x[None]})[0][0];k=ok[l][y[:,ok[l]].argmax(1)];out=[];p=-1;f=len(x)/16000/max(1,len(k))
    for i,c in enumerate(k):
        if c!=p and c>1:out.append((T[c],i*f))
        p=c
    return out
def pcm(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
def chunks(x,mx=18):
    n=320;e=np.array([np.sqrt((x[i:i+n]**2).mean()) for i in range(0,len(x)-n,n)]);out=[];s=0
    while len(x)/16000-s>mx:
        lo,hi=int((s+mx*.55)*50),int((s+mx)*50);w=np.convolve(e[lo:hi],np.ones(9)/9,'same');c=(lo+int(w[4:-4].argmin())+4)/50;out.append((s,c));s=c
    return out+[(s,len(x)/16000)]
def hear(f,l,mx=18):
    """words heard, each with its first and last second: [[word,from,to],...]"""
    x=pcm(f);W=[];w=None
    for s,e in chunks(x,mx):
        for c,t in letters(x[int(s*16000):int(e*16000)],l)+[(' ',0)]:
            if c==' ':
                if w:W.append(w)
                w=None
            elif w:w[0]+=c;w[2]=round(s+t,2)
            else:w=[c,round(s+t,2),round(s+t,2)]
    return W
def norm(w):
    w=re.sub(r'[^a-z0-9\u0b80-\u0bff]','',w.lower())
    for a,b in(('ph','f'),('mew','mu'),('naught','not'),('one','won'),('ன்','ண்'),('ந','ன'),('ண','ன'),('ள','ல'),('ழ','ல'),('ற','ர'),('ௌ','ஊ'),('ீ','ி'),('ூ','ு'),('ே','ெ'),('ோ','ொ'),('ஃ','')):w=w.replace(a,b)
    return w
def runs(A,B,low=.34,size=9):
    """words of A that have no match in B: [(first word, last word, last matched letter of B before, first after)]  (letters counted in the normalised text)"""
    a=[norm(w) for w in A];s=''.join(a);t=''.join(norm(w) for w in B);ok=np.zeros(len(s)+1);to=np.full(len(s)+1,-1)
    for op in Levenshtein.opcodes(s,t):
        if op.tag=='equal' and (op.src_end-op.src_start>1 or len(s)<40):ok[op.src_start:op.src_end]=1;to[op.src_start:op.src_end]=np.arange(op.dest_start,op.dest_end)
    out=[];p=0;cur=None;pos=[]
    for i,w in enumerate(a):
        pos.append(p);r=ok[p:p+len(w)].mean() if w else None;p+=len(w)
        if r is None:continue
        if r<=low:cur=[cur[0],i] if cur else [i,i]
        else:
            if cur:out.append(cur)
            cur=None
    if cur:out.append(cur)
    pos.append(p);z=[]
    for c in out:
        u,v=pos[c[0]],pos[c[1]+1]
        if v-u<size:continue
        b=to[:u][to[:u]>=0];e=to[v:][to[v:]>=0];z.append((c[0],c[1],int(b[-1]) if len(b) else -1,int(e[0]) if len(e) else -1,v-u))
    return z
def missing(t,W,dur,en):
    """left out = not heard, and there was no time to say it either"""
    A=t.split();n=[norm(w[0]) for w in W];L=[i for i,w in enumerate(n) for _ in w];rate=dur/max(1,len(''.join(norm(w) for w in A)));out=[]
    for c in runs(A,[w[0] for w in W]):
        a=W[L[c[2]]][2] if c[2]>=0 else 0;b=W[L[c[3]]][1] if c[3]>=0 else dur-.3
        if b-a<.62*rate*c[4]:out.append((c[0],c[1],b-a,rate*c[4]))
    return out
if __name__=='__main__':
    F=sys.argv[1];only=set(sys.argv[2].split(',')) if len(sys.argv)>2 else None;P=F+'/heard.json';K=json.load(open(P,encoding='utf8')) if os.path.exists(P) else {};n=0;bad=[]
    for q in sorted(os.listdir(F)):
        if not os.path.isdir(F+'/'+q) or only and q not in only:continue
        J=json.load(open(f'{H}/five/voice/{q}.json',encoding='utf8'))
        for l in('en','ta'):
            for k,t in enumerate(J[l]):
                f=f'{F}/{q}/{l}{k+1}.wav'
                if not os.path.exists(f):continue
                key=q+' '+l+str(k+1);m=hashlib.md5(open(f,'rb').read()).hexdigest()[:10];n+=1
                if K.get(key,[''])[0]!=m:K[key]=[m,hear(f,l)];json.dump(K,open(P,'w',encoding='utf8'),ensure_ascii=False,indent=0)
                t=re.sub(r'\{[^}]*\}',' ',t);A=t.split();dur=len(pcm(f))/16000;W=K[key][1];g=missing(t,W,dur,l)
                if g:g=[c for c in g if any(d[0]<=c[1] and c[0]<=d[1] for d in missing(t,hear(f,l,11),dur,l))]   # heard once more in other pieces: only what is missing both times counts
                for c in g:print('LEFT OUT',key,'|',' '.join(A[max(0,c[0]-2):c[0]]),'[[',' '.join(A[c[0]:c[1]+1]),']]',' '.join(A[c[1]+1:c[1]+3]),'| %.1f s there, %.1f s needed'%c[2:],flush=True)
                if g:bad.append(key)
    print(n,'steps heard;',len(bad),'with words left out:',', '.join(bad))
