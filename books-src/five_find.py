"""Listen to whole clips, find where each step begins, cut, and list the steps with words left out:   python3 books-src/five_find.py FOLDER [name ...]
Better than five_cut.py + five_hear.py for clips where the voice jumped over text: the places come from the words that were heard, not from the pauses.
What was heard is kept in FOLDER/clips.json. Steps with words left out are not written; FOLDER/again.txt has them in the form five_pack.py takes."""
import sys,json,re,os,subprocess,hashlib,multiprocessing as mp
import numpy as np
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
import five_hear as fh
from five_align import pcm as pcmf,pauses
from rapidfuzz.distance import Levenshtein
F=os.path.abspath(sys.argv[1]);SR=16000
def one(a):
    import onnxruntime as o
    if fh._r is None:
        so=o.SessionOptions();so.intra_op_num_threads=1;so.inter_op_num_threads=1;I=o.InferenceSession
        o.InferenceSession=lambda p,providers=None:I(p,so,providers=providers)
    f,l,s,e=a;x=fh.pcm(f)[int(s*SR):int(e*SR)];W=[];w=None
    for c,t in fh.letters(x,l)+[(' ',0)]:
        if c==' ':
            if w:W.append(w)
            w=None
        elif w:w[0]+=c;w[2]=round(s+t,2)
        else:w=[c,round(s+t,2),round(s+t,2)]
    return W
def text(q,l,i):return re.sub(r'\s+',' ',re.sub(r'\{[^}]*\}',' ',json.load(open(f'{H}/five/voice/{q}.json',encoding='utf8'))[l][i-1])).strip()
if __name__=='__main__':
    P=json.load(open(F+'/pack.json'));N=sys.argv[2:] or sorted(P,key=lambda n:(n.startswith('again'),n));K=json.load(open(F+'/clips.json',encoding='utf8')) if os.path.exists(F+'/clips.json') else {}
    again={'en':[],'ta':[]};pool=mp.Pool(2)
    for n in N:
        f=F+'/'+n+'.mp3'
        if not os.path.exists(f):continue
        md=hashlib.md5(open(f,'rb').read()).hexdigest()[:10];l=P[n]['lang'];S=P[n]['steps']
        if K.get(n,[''])[0]!=md:
            W=sum(pool.map(one,[(f,l,s,e) for s,e in fh.chunks(fh.pcm(f))],chunksize=1),[]);K[n]=[md,W];json.dump(K,open(F+'/clips.json','w',encoding='utf8'),ensure_ascii=False)
        W=K[n][1];X=pcmf(f);g,T=pauses(X);A=[(w,k) for k,(q,i) in enumerate(S) for w in text(q,l,i).split()];na=[fh.norm(w) for w,_ in A];nb=[fh.norm(w[0]) for w in W]
        s=''.join(na);t=''.join(nb);to=np.full(len(s)+1,-1);step=[k for (w,k),x in zip(A,na) for _ in x]
        for op in Levenshtein.opcodes(s,t):
            if op.tag=='equal' and op.src_end-op.src_start>1:to[op.src_start:op.src_end]=np.arange(op.dest_start,op.dest_end)
        tm=[w[1]+(w[2]-w[1])*(j/max(1,len(x)-1)) for w,x in zip(W,nb) for j in range(len(x))]                       # second of each heard letter
        step=np.array(step);cut=[]
        for k in range(len(S)-1):
            u=np.where((step<=k)&(to[:-1]>=0))[0];v=np.where((step>k)&(to[:-1]>=0))[0]
            a=tm[to[u[-1]]] if len(u) else 0;b=tm[to[v[0]]] if len(v) else T
            c=[p for p in g if p[1]>a-.1 and p[0]<b+.1];c=max(c,key=lambda p:p[1]-p[0]) if c else ((a+b)/2,(a+b)/2);cut.append(c)
        st=[(g[0][1] if g and g[0][0]<.05 else 0)]+[c[1] for c in cut];en=[c[0] for c in cut]+[g[-1][0] if g and g[-1][1]>T-.05 else T];rate=sum(b-a for a,b in zip(st,en))/len(s);note=[]
        for k,(q,i) in enumerate(S):
            a,b=st[k],en[k];x=text(q,l,i);w=[[z[0],z[1]-a,z[2]-a] for z in W if z[2]>a-.05 and z[1]<b+.05];miss=fh.missing(x,w,b-a,l) if w else [(0,len(x.split())-1,b-a,9)];need=rate*len(''.join(fh.norm(z) for z in x.split()))
            d=F+'/'+q;os.makedirs(d,exist_ok=True);o=f'{d}/{l}{i}.wav';short=k<len(cut) and cut[k][1]-cut[k][0]<.8
            if miss:
                xs=x.split()
                for c in miss:note.append('LEFT OUT %s %s%d | %s [[ %s ]] %s | %.1f s there, %.1f s needed'%(q,l,i,' '.join(xs[max(0,c[0]-2):c[0]]),' '.join(xs[c[0]:c[1]+1]),' '.join(xs[c[1]+1:c[1]+3]),c[2],c[3]))
                again[l].append('%s:%d'%(q,i))
                if os.path.exists(o):os.remove(o)
                continue
            if short:note.append('  short pause after %s %s%d: %.2f s at %.1f'%(q,l,i,cut[k][1]-cut[k][0],cut[k][0]))
            if not .72<(b-a)/need<1.4:note.append('  length %s %s%d: %.1f s, usual %.1f s'%(q,l,i,b-a,need))
            s0=max(0,a-min(.15,(cut[k-1][1]-cut[k-1][0])/2 if k else .15));e0=min(T,b+min(.3,(cut[k][1]-cut[k][0])/2 if k<len(cut) else .3))
            subprocess.run(['ffmpeg','-v','error','-y','-ss','%.3f'%s0,'-i',f,'-t','%.3f'%(e0-s0),'-af','afade=t=in:d=0.03,afade=t=out:st=%.3f:d=0.1'%(e0-s0-.1),o],check=True)
        print(n,len(S),'steps %.0f s'%T,flush=True)
        for x in note:print('  ',x,flush=True)
    open(F+'/again.txt','w').write('\n'.join(l+' '+','.join(v) for l,v in again.items())+'\n')
    for l,v in again.items():print('make again',l,len(v),'steps',sum(len(text(q.split(':')[0],l,int(q.split(':')[1]))) for q in v),'letters:',','.join(v))
