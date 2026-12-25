"""Which moment of a clip belongs to which place of its text: full stops and commas are matched with the pauses of the voice."""
import re,subprocess
import numpy as np
SR=16000
def pcm(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True,check=True).stdout,np.int16).astype(float)/32768
def pauses(x):
    """gaps in the speech: (start, end), found against the level of this very clip"""
    h=160;n=len(x)//h;e=20*np.log10(np.sqrt((x[:n*h].reshape(n,h)**2).mean(1))+1e-6);e=np.convolve(e,np.ones(3)/3,'same')
    lo,hi=np.percentile(e,4),np.percentile(e,75);lo=max(lo,hi-42);q=e<lo+(hi-lo)*.36;P=[];i=0
    while i<n:
        if q[i]:
            j=i
            while j<n and q[j]:j+=1
            if (j-i)*.01>=.09:P.append((i*.01,j*.01))
            i=j
        else:i+=1
    return P,n*.01
def weight(s):   # how long a piece of text takes to say, roughly
    w=0
    for m in re.finditer(r'[A-Za-z]+|[\u0b80-\u0bff]+|\d+',s):
        u=m.group()
        if u[0]>='\u0b80':w+=len(re.findall(r'[\u0b85-\u0bb9]',u))-.45*u.count('\u0bcd')+.5
        elif len(u)==1:w+=2.2
        else:w+=max(1,len(re.findall(r'[aeiouy]+',u.lower())))*1.55+.4
    return w
def align(txt,f,V=False):
    parts=re.split(r'\{([\d.]+)\}',txt);marks=[];plain=parts[0]
    for a,b in zip(parts[1::2],parts[2::2]):marks.append((len(plain),float(a)));plain+=b
    P,T=pauses(pcm(f) if isinstance(f,str) else f);t0=P[0][1] if P and P[0][0]<.05 else 0;t1=P[-1][0] if P and P[-1][1]>T-.05 else T
    P=[p for p in P if p[0]>t0+.15 and p[1]<t1-.1]
    B=[(m.end(),m.group()[0]=='.') for m in re.finditer(r'[.,]\s+',plain)]                       # places where the voice may rest
    G=[(t0,t0)]+P+[(t1,t1)];Q=[(0,True)]+B+[(len(plain),True)];n,m=len(Q),len(G)
    W=[weight(plain[:q[0]]) for q in Q];gl=[g[1]-g[0] for g in G];cg=np.cumsum([0]+gl)
    rate=(t1-t0-sum(gl))/W[-1]                                                                   # seconds of voice for one unit of text
    skipG=[0 if d<.13 else (d-.13)*7 for d in gl];cs=np.cumsum([0]+skipG);cb=np.cumsum([0]+[2.2 if q[1] else .12 for q in Q])
    C=np.full((n,m),1e9);C[0,0]=0;bk={}
    for a in range(1,n):
        for b in range(1,m):
            if (a==n-1)!=(b==m-1):continue
            here=0 if a==n-1 else max(0,(.3 if Q[a][1] else .16)-gl[b])*6
            for c in range(a):
                e=rate*(W[a]-W[c])
                for d in range(b):
                    if C[c,d]>=1e9:continue
                    v=G[b][0]-G[d][1]-(cg[b]-cg[d+1]);z=(v-e)/(.13+.22*e**.5)
                    k=C[c,d]+.5*z*z+here+cs[b]-cs[d+1]+cb[a]-cb[c+1]
                    if k<C[a,b]:C[a,b]=k;bk[a,b]=(c,d)
    a,b=n-1,m-1;M={}
    while (a,b) in bk:M[a]=b;a,b=bk[a,b]
    kn=[(0,t0,t0)]+[(Q[a][0],G[M[a]][0],G[M[a]][1]) for a in sorted(M)]                             # text place, voice stops, voice starts again
    def at(c):
        for (c0,_,s0),(c1,s1,r1) in zip(kn,kn[1:]):
            if c==c1:return r1
            if c<c1:
                w0,w1=weight(plain[:c0]),weight(plain[:c1]);return s0+(s1-s0)*((weight(plain[:c])-w0)/(w1-w0) if w1>w0 else 0)
        return t1
    if V:
        pr=0;ln=[]
        for a in range(1,n-1):ln.append('%s@%.2f%s'%(plain[pr:Q[a][0]].strip()[-16:],at(Q[a][0]),'' if a in M else '?'));pr=Q[a][0]
        print(' | '.join(ln),'| end %.2f'%t1,'| left over',[tuple(round(z,2) for z in G[b]) for b in range(1,m-1) if b not in M.values() and gl[b]>.2],'cost %.1f'%C[n-1,m-1])
    sure=sum(1 for a in range(1,n-1) if Q[a][1] and a in M),sum(1 for q in Q[1:-1] if q[1])
    return [[round(max(0,at(c)-.12),2),t] for c,t in marks],T,round(t1,2),sure
