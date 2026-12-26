"""Mend steps where the voice left words out: only the sentences that are missing are made again and joined in (needs few credits).
  python3 books-src/five_patch.py FOLDER make    after five_find.py: writes FOLDER/patch-en.txt, patch-ta.txt and patch.json
  (make the two clips, save them as FOLDER/patch-en.mp3 and patch-ta.mp3)
  python3 books-src/five_patch.py FOLDER join    listens to them, joins them in and writes the steps u03-q4/en2.wav ...
                                                 (add u04-q23:4 after join to take a step that is complete although the recogniser did not understand it)"""
import sys,json,re,os,subprocess
import numpy as np
from rapidfuzz.distance import Levenshtein
import five_hear as fh
from five_align import pcm as pcmf,pauses
H=os.path.dirname(os.path.abspath(__file__));F=os.path.abspath(sys.argv[1]);R=44100;MIN=.13
def text(q,l,i):return re.sub(r'\s+',' ',re.sub(r'\{[^}]*\}',' ',json.load(open(f'{H}/five/voice/{q}.json',encoding='utf8'))[l][i-1])).strip()
def sound(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
def places(U,W,g,T):
    """U: texts one after another; W: words heard. -> the pause between each two texts, begin and end of the voice"""
    na=[[fh.norm(w) for w in u.split()] for u in U];s=''.join(''.join(x) for x in na);unit=np.array([k for k,x in enumerate(na) for w in x for _ in w]);nb=[fh.norm(w[0]) for w in W];t=''.join(nb);to=np.full(len(s),-1)
    for op in Levenshtein.opcodes(s,t):
        if op.tag=='equal' and op.src_end-op.src_start>1:to[op.src_start:op.src_end]=np.arange(op.dest_start,op.dest_end)
    tm=[w[1]+(w[2]-w[1])*(j/max(1,len(x)-1)) for w,x in zip(W,nb) for j in range(len(x))];cut=[]
    for k in range(len(U)-1):
        u=np.where((unit<=k)&(to>=0))[0];v=np.where((unit>k)&(to>=0))[0];a=tm[to[u[-1]]] if len(u) else 0;b=tm[to[v[0]]] if len(v) else T
        c=[p for p in g if p[1]>a-.1 and p[0]<b+.1];cut.append(max(c,key=lambda p:p[1]-p[0]) if c else ((a+b)/2,(a+b)/2))
    return cut,(g[0][1] if g and g[0][0]<.05 else 0),(g[-1][0] if g and g[-1][1]>T-.05 else T)
P=json.load(open(F+'/pack.json'));K=json.load(open(F+'/clips.json',encoding='utf8'))
if sys.argv[2]=='make':
    want={(l,)+tuple(x.split(':')) for line in open(F+'/again.txt') for l,v in[line.split(' ',1)] for x in v.strip().split(',') if x};J=[]
    for n in sorted(P):
        l=P[n]['lang'];S=P[n]['steps']
        if n not in K or not any((l,q,str(i)) in want for q,i in S):continue
        U=[];at=[]
        for k,(q,i) in enumerate(S):
            for z in re.split(r'(?<=[.:;!?])\s+',text(q,l,i)):U.append(z);at.append(k)
        W=K[n][1];g,T=pauses(pcmf(F+'/'+n+'.mp3'));cut,a0,z0=places(U,W,g,T);st=[a0]+[c[1] for c in cut];en=[c[0] for c in cut]+[z0]
        for k,(q,i) in enumerate(S):
            if (l,q,str(i)) not in want:continue
            I=[u for u in range(len(U)) if at[u]==k];x=text(q,l,i);a,b=st[I[0]],en[I[-1]];m=fh.missing(x,[[w[0],w[1]-a,w[2]-a] for w in W if w[2]>a-.05 and w[1]<b+.05],b-a,l)
            c=0;where=[]
            for u in I:
                for _ in U[u].split():where.append(u)
            bad={where[j] for y in m for j in range(y[0],min(y[1]+2,len(where)))} or set(I);p,r=min(bad),max(bad)
            while p>I[0] and cut[p-1][1]-cut[p-1][0]<MIN:p-=1
            while r<I[-1] and cut[r][1]-cut[r][0]<MIN:r+=1
            if p>I[0] and en[p-1]-a<.35:p=I[0]
            if r<I[-1] and b-st[r+1]<.35:r=I[-1]
            if '-v' in sys.argv:print(q,l,i,'missing',m,[(U[u][:14],round(st[u],1),round(en[u],1)) for u in I])
            J.append({'q':q,'i':i,'l':l,'clip':n,'text':' '.join(U[p:r+1]),'before':[a,en[p-1]] if p>I[0] else None,'after':[st[r+1],b] if r<I[-1] else None})
    json.dump(J,open(F+'/patch.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
    for l in('en','ta'):
        s=' [long pause]\n\n'.join(j['text'] for j in J if j['l']==l);open(f'{F}/patch-{l}.txt','w',encoding='utf8').write(s);print(l,sum(j['l']==l for j in J),'steps',len(s.replace('[long pause]','')),'letters')
    for j in J:print(j['l'],j['q'],j['i'],'before',j['before'],'after',j['after'],'\n   ',j['text'])
else:
    J=json.load(open(F+'/patch.json',encoding='utf8'))
    for l in('en','ta'):
        f=f'{F}/patch-{l}.mp3';Y=[j for j in J if j['l']==l]
        if not Y or not os.path.exists(f):continue
        W=fh.hear(f,l);g,T=pauses(pcmf(f));cut,a0,z0=places([j['text'] for j in Y],W,g,T);st=[a0]+[c[1] for c in cut];en=[c[0] for c in cut]+[z0];N=sound(f)
        for j,a,b in zip(Y,st,en):
            m=fh.missing(j['text'],[[w[0],w[1]-a,w[2]-a] for w in W if w[2]>a-.05 and w[1]<b+.05],b-a,l)
            if m and '%s:%d'%(j['q'],j['i']) not in ' '.join(sys.argv[3:]):print('STILL LEFT OUT',l,j['q'],j['i'],m);continue
            O=sound(F+'/'+j['clip']+'.mp3');rms=lambda x:np.sqrt((x**2).mean()+1e-9)
            def bit(X,s,e):
                x=X[int(max(0,s-.06)*R):int((e+.12)*R)].copy();n=int(.03*R);x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n);return x
            new=bit(N,a,b);old=[bit(O,*j[k]) if j[k] else None for k in('before','after')];o=[x for x in old if x is not None]
            if o:new=new*np.clip(rms(np.concatenate(o))/rms(new),.6,1.7)
            gap=np.zeros(int(.3*R),np.float32);seq=[x for x in(old[0],new,old[1]) if x is not None];out=[np.zeros(int(.1*R),np.float32)]
            for x in seq:out+=[x,gap]
            y=np.concatenate(out).astype(np.float32);d=F+'/'+j['q'];os.makedirs(d,exist_ok=True)
            subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-',f"{d}/{l}{j['i']}.wav"],input=np.clip(y,-1,1).tobytes(),check=True);print('ok',l,j['q'],j['i'],'%.1f s'%(len(y)/R),'new part %.1f s'%(b-a))
