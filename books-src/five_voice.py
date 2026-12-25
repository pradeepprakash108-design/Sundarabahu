"""Voice for one question:  python3 books-src/five_voice.py u02-q6 FOLDER [-v]
FOLDER holds en1.mp3, en2.mp3 ... ta1.mp3 ... (one clip per step, made from books-src/five/voice/<id>.json without the {..} marks).
Writes small mp3 files and the time table public/books/five/voice/uNN.json: for each step [[second of the clip, second of the drawing], ...]."""
import sys,json,re,subprocess,os
import numpy as np
qid,src=sys.argv[1:3];V='-v' in sys.argv;H=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(H,'..','public','books','five','voice');os.makedirs(OUT,exist_ok=True)
D=json.load(open(os.path.join(H,'five','voice',qid+'.json'),encoding='utf8'));SR=16000
from five_align import align
out=os.path.join(OUT,qid[:3]+'.json');J=json.load(open(out)) if os.path.exists(out) else {};J[qid]={}
for lg in('en','ta'):
    if not any(os.path.exists(os.path.join(src,lg+'1.'+x)) for x in('mp3','wav')):continue
    J[qid][lg]=[]
    for k,tx in enumerate(D[lg]):
        f=next(z for z in (os.path.join(src,'%s%d.%s'%(lg,k+1,x)) for x in('mp3','wav')) if os.path.exists(z));mp,T,end,sure=align(tx,f,V);J[qid][lg].append(mp+[[end]])
        o=os.path.join(OUT,'%s-%s%d.mp3'%(qid,lg,k+1));subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af','highpass=f=70,loudnorm=I=-17:TP=-1.5:LRA=9','-ac','1','-ar','24000','-b:a','48k','-map_metadata','-1',o],check=True)
        print(lg,k+1,'%.1fs'%T,'full stops found %d of %d'%sure,'%dKB'%(os.path.getsize(o)//1024),mp)
json.dump(J,open(out,'w'),separators=(',',':'))
