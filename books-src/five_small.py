"""Very short skips (one or two words) that five_find.py lets pass:   python3 books-src/five_small.py FOLDER
Uses what five_find.py heard (FOLDER/clips.json). Not everything listed is wrong: listen with five_free.py before mending."""
import sys;FOLDER=sys.argv[1];sys.argv=['',FOLDER,'']
src=open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'five_patch.py'),encoding='utf8').read().split("P=json.load(open(F+'/pack.json'))")[0];exec(src)
def show(key,t,W,dur,l):
    A=t.split();n=[fh.norm(w[0]) for w in W];L=[i for i,w in enumerate(n) for _ in w];rate=dur/max(1,len(''.join(fh.norm(w) for w in A)))
    for c in fh.runs(A,[w[0] for w in W],.34,4):
        a=W[L[c[2]]][2] if c[2]>=0 else 0;b=W[L[c[3]]][1] if c[3]>=0 else dur-.3
        if b-a<.42*rate*c[4]:print(key,'|',' '.join(A[max(0,c[0]-3):c[0]]),'[[',' '.join(A[c[0]:c[1]+1]),']]',' '.join(A[c[1]+1:c[1]+3]),'| %.1f there %.1f needed'%(b-a,rate*c[4]))
P=json.load(open(F+'/pack.json'));K=json.load(open(F+'/clips.json',encoding='utf8'))
for n in sorted(K):
    l=P[n]['lang'];U=[text(q,l,i) for q,i in P[n]['steps']];g,T=pauses(pcmf(F+'/'+n+'.mp3'));cut,a0,z0=places(U,K[n][1],g,T)
    for (q,i),t,a,b in zip(P[n]['steps'],U,[a0]+[c[1] for c in cut],[c[0] for c in cut]+[z0]):show('%s %s%d (%s %.1f-%.1f)'%(q,l,i,n,a,b),t,[[w[0],w[1]-a,w[2]-a] for w in K[n][1] if w[2]>a-.05 and w[1]<b+.05],b-a,l)
