"""Cut the packed clips into steps and fit them to the drawings:   python3 books-src/five_cut.py FOLDER [name ...]
FOLDER has pack.json (five_pack.py) and <name>.mp3. The [long pause] between two steps is far longer than any other pause, so the
cuts are certain; if their number is wrong nothing is written for that clip. Then five_voice.py is run for every question whose
two languages are both cut."""
import sys,json,os,subprocess,re
import numpy as np
H=os.path.dirname(os.path.abspath(__file__));F=os.path.abspath(sys.argv[1]);P=json.load(open(os.path.join(F,'pack.json')));SR=16000;bad=0;Q={}
BY=json.load(open(F+'/byhand.json')) if os.path.exists(F+'/byhand.json') else {}   # {"clip":{"u02-q8:2":[from,to]}} seconds found by listening (five_hear.py)
from five_align import pcm,pauses,weight,align
for n in sys.argv[2:] or sorted(P,key=lambda n:(n.startswith("again"),n)):   # steps made again come last and replace the first ones
    f=os.path.join(F,n+'.mp3')
    if not os.path.exists(f):continue
    X=pcm(f);g,T=pauses(X);S=P[n]['steps'];need=len(S)-1;a=g[0][1] if g and g[0][0]<.05 else 0;z=g[-1][0] if g and g[-1][1]>T-.05 else T
    m=[p for p in g if p[0]>a and p[1]<=z and p[1]-p[0]>=.12]
    tx=[re.sub(r'\{[^}]*\}','',json.load(open(os.path.join(H,'five','voice',q+'.json'),encoding='utf8'))[P[n]['lang']][i-1]) for q,i in S]
    W=[weight(t)+1.7*len(re.findall(r'[.:;!?]',t))+.6*t.count(',') for t in tx]                # how long each step should take
    big=sorted((p[1]-p[0] for p in m),reverse=True)[:need];rate=(z-a-sum(big))/sum(W);N=[(a,a)]+m+[(z,z)];C={(0,0):0};B={}
    for k in range(1,len(S)+1):                                                                 # the best places for the cuts: long pauses, and steps of the right length
        ex=rate*W[k-1];sd=.4+.075*ex
        for v in range(k,len(N)):
            if (k==len(S))!=(v==len(N)-1):continue
            ga=N[v][1]-N[v][0];pen=0 if k==len(S) else 9*max(0,1.35-ga)**1.5;best=None
            for u in range(k-1,v):
                if (k-1,u) in C:
                    d=N[v][0]-N[u][1];c=C[k-1,u]+((d-ex)/sd)**2+pen
                    if best is None or c<best[0]:best=(c,u)
            if best and best[0]<1e5:C[k,v]=best[0];B[k,v]=best[1]
    if (len(S),len(N)-1) not in C:print('CHECK',n,'no fit');bad+=1;continue
    v=len(N)-1;ix=[]
    for k in range(len(S),0,-1):v=B[k,v];ix.append(v)
    k=[N[v] for v in ix[::-1][1:]];note=[];rest=max((p[1]-p[0] for p in m if p not in k),default=0);long=min((p[1]-p[0] for p in k),default=9)
    off=[(N0-ex)/(.4+.075*ex) for N0,ex in ((y-x,rate*w) for x,y,w in zip([a]+[p[1] for p in k],[p[0] for p in k]+[z],W))]
    # a step that was joined to the next one with a short pause: match the sentences of the two steps with the pauses to find the place
    for t,p in enumerate(k):
        if p[1]-p[0]<1.25:
            s0=max(0,(k[t-1][1] if t else a)-.1);e0=min(T,(k[t+1][0] if t+1<len(k) else z)+.1);plain=[re.sub(r'\s+',' ',tx[q]).strip() for q in(t,t+1)]
            mp,_,_,sure=align(plain[0]+' {0}'+plain[1],X[int(s0*SR):int(e0*SR)]);at=s0+mp[0][0]+.12;y=min(m,key=lambda q:abs(q[1]-at));k[t]=y;note.append('%s %d|%d pause %.2f s at %.1f, sentences matched %d of %d'%(S[t][0],S[t][1],S[t+1][1],y[1]-y[0],y[0],*sure))
    off=[(d-ex)/(.4+.075*ex) for d,ex in ((y-x,rate*w) for x,y,w in zip([a]+[p[1] for p in k],[p[0] for p in k]+[z],W))]
    # steps beside a break that was hardly spoken: words may be missing there, so they are left out and have to be made again
    out={t for t,o in enumerate(off) if abs(o)>3.2}|{u for t,p in enumerate(k) if p[1]-p[0]<.8 and (P[n]['lang']=='ta' or abs(off[t])+abs(off[t+1])>2.5) for u in(t,t+1)}
    hand=BY.get(n,{});out={t for t in out if '%s:%d'%tuple(S[t]) not in hand}
    if out:print('AGAIN',n,' '.join('%s:%d'%tuple(S[t]) for t in sorted(out)));bad+=1
    st=[a]+[p[1] for p in k];en=[p[0] for p in k]+[z];ch=[]
    for t,((q,i),s,e) in enumerate(zip(S,st,en)):
        d=os.path.join(F,q);os.makedirs(d,exist_ok=True);o=os.path.join(d,'%s%d.wav'%(P[n]['lang'],i))
        if t in out:
            if os.path.exists(o):os.remove(o)
            continue
        if '%s:%d'%(q,i) in hand:s,e=hand['%s:%d'%(q,i)]
        s0=max(0,s-.15);e0=min(T,e+.3)
        subprocess.run(['ffmpeg','-v','error','-y','-ss','%.3f'%s0,'-i',f,'-t','%.3f'%(e0-s0),'-af','afade=t=in:d=0.03,afade=t=out:st=%.3f:d=0.12'%(e0-s0-.12),o],check=True);Q.setdefault(q,set()).add(P[n]['lang']);ch.append(e-s)
        # does the length fit the text? (letters for each second of voice)
        t=re.sub(r'\{[^}]*\}','',json.load(open(os.path.join(H,'five','voice',q+'.json'),encoding='utf8'))[P[n]['lang']][i-1]);r=len(t)/(e-s)
        if not 8.5<r<19.5:print('  look at',q,P[n]['lang'],i,'%.1f letters a second'%r)
    for x in note:print('   ',x)
    print(n,len(S),'steps, %.0f s'%T,'fit %.1f'%max(map(abs,off)),'cuts %.1f-%.1f s, other pauses up to %.2f s'%(long,max((p[1]-p[0] for p in k),default=0),rest))
print('clips with steps to make again:',bad)
