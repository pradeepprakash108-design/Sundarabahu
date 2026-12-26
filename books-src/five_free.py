"""What was really said, letter by letter, in any script (English words may come out in Hindi or Tamil letters):
   python3 books-src/five_free.py CLIP.wav [from to]     for steps that five_find.py or five_small.py list"""
import json,re,sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import five_hear as fh
s,T,ok=fh.rec()
def free(f,a=0,b=None,mx=12):
    x=fh.pcm(f);x=x[int(a*16000):int(b*16000) if b else None];o=[]
    for u,v in fh.chunks(x,mx):
        z=x[int(u*16000):int(v*16000)];z=(z-z.mean())/(z.std()+1e-7);k=s.run(None,{'x':z[None]})[0][0].argmax(1);t='';p=-1
        for c in k:
            if c!=p and c>1:t+=T[c]
            p=c
        o.append('%.0f: %s'%(a+u,t))
    return '\n   '.join(o)
if __name__=='__main__':print(free(sys.argv[1],*map(float,sys.argv[2:4])))
