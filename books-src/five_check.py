"""Did the voice say everything?   python3 books-src/five_check.py FOLDER [FOLDER ...]
Learns from all the steps how long words, single letters, full stops and commas take in this voice, and lists the steps that are too short
(words left out) or too long (words said twice)."""
import sys,json,re,os,subprocess
import numpy as np
H=os.path.dirname(os.path.abspath(__file__));X=[]
def parts(t):
    w=re.findall(r'[A-Za-z]+|[\u0b80-\u0bff]+|\d+',t);sy=le=0
    for u in w:
        if u[0]>='\u0b80':sy+=len(re.findall('[\u0b85-\u0bb9]',u))-.45*u.count('\u0bcd')
        elif len(u)==1:le+=1
        else:sy+=max(1,len(re.findall('[aeiouy]+',u.lower())))
    return [sy,le,len(w)-le,len(re.findall(r'[.:;!?]',t)),t.count(','),1]
for F in sys.argv[1:]:
    for q in sorted(os.listdir(F)):
        for l in('en','ta'):
            k=0
            while os.path.exists(f'{F}/{q}/{l}{k+1}.wav'):
                k+=1;d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{F}/{q}/{l}{k}.wav'],capture_output=True,text=True).stdout)-.45
                X.append((l,q,k,d,parts(re.sub(r'\{[^}]*\}','',json.load(open(f'{H}/five/voice/{q}.json',encoding='utf8'))[l][k-1]))))
for l in('en','ta'):
    S=[x for x in X if x[0]==l]
    if len(S)<12:continue
    A=np.array([x[4] for x in S],float);y=np.array([x[3] for x in S]);w=1/(.5+.06*y);keep=np.ones(len(S),bool)
    for _ in range(6):
        c=np.linalg.lstsq((A*w[:,None])[keep],(y*w)[keep],rcond=None)[0];r=(y-A@c)*w;keep=np.abs(r)<2.5*max(.35,np.median(np.abs(r))*1.48)
    s=max(.3,np.median(np.abs(r))*1.48);print(l,len(S),'steps; usual difference %.1f%%'%(100*np.median(np.abs(y-A@c)/y)),'seconds for: syllable %.3f letter %.3f word %.3f stop %.2f comma %.2f'%tuple(c[:5]))
    for x,z,e in sorted(zip(S,r/s,A@c),key=lambda t:t[1]):
        if abs(z)>2.6:print('   ',x[1],l,x[2],'%.1f s, expected %.1f s (%+.1f s)'%(x[3],e,x[3]-e),'z %.1f'%z)
