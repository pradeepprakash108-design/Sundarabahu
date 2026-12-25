"""Pack the spoken text for ElevenLabs:   python3 books-src/five_pack.py FOLDER u02-q1,u02-q2 u02-q3,u02-q4 ...
Each group of questions becomes one text for each language, with [long pause] between the steps, at least 2,000 letters
(the ElevenCreative connector takes a text from a file only from that length). Writes FOLDER/<name>.txt and FOLDER/pack.json:
{"<name>": {"lang":"en","steps":[["u02-q1",1],...],"chars":n,"sha256":"..."}}.  Then five_cut.py cuts the clip into steps."""
import sys,json,re,os,hashlib
H=os.path.dirname(os.path.abspath(__file__));out=os.path.abspath(sys.argv[1]);os.makedirs(out,exist_ok=True)
pj=os.path.join(out,'pack.json');P=json.load(open(pj)) if os.path.exists(pj) else {}
# a group may also be  name=ta=u01-q2:5,u01-q8:1  (single steps of one language, to make them again)
for g in sys.argv[2:]:
    z=g.split('=');q=z[-1].split(',')
    for l in ('en','ta') if len(z)<3 else (z[1],):
        S=[];T=[]
        for i in q:
            i,_,only=i.partition(':')
            for k,t in enumerate(json.load(open(os.path.join(H,'five','voice',i+'.json'),encoding='utf8'))[l]):
                if only and str(k+1)!=only:continue
                S.append([i,k+1]);T.append(re.sub(r'\s+',' ',re.sub(r'\{[^}]*\}',' ',t)).replace(' ,',',').replace(' .','.').strip())
        t=' [long pause]\n\n'.join(T);n=z[0]+'-'+l if len(z)>2 else q[0]+('_'+q[-1].split('-')[1] if len(q)>1 else '')+'-'+l
        open(os.path.join(out,n+'.txt'),'w',encoding='utf8').write(t);h=hashlib.sha256(t.encode()).hexdigest();P[n]={'lang':l,'steps':S,'chars':len(t),'sha256':h}
        print(n,len(t),'SHORT' if len(t)<2000 else '','sha256:%s:%s'%(h,os.path.join(out,n+'.txt')))
json.dump(P,open(pj,'w'),indent=0)
