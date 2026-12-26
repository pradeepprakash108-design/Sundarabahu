"""Voice for a Class 9 film, made on this computer with a free voice (Kokoro, Apache 2.0). No credits are used.
   python3 books-src/c9/voice.py u06 [parts, e.g. 3,5]
Writes public/books/c9/voice/u06-f1.mp3 ... and u06.js (the time at which every sentence starts).
Needs: pip install sherpa-onnx soundfile, and the model folder kokoro-multi-lang-v1_0 (sherpa-onnx releases on GitHub, tts-models), set as KOKORO.
To use the ElevenLabs voice later: make one clip for each part with the same words, and write the start times in the same way."""
import sys,os,re,json,subprocess,hashlib,numpy as np
import sherpa_onnx
D=os.environ.get('KOKORO','/home/claude/tts/kokoro-multi-lang-v1_0')+'/';H=os.path.dirname(os.path.abspath(__file__));P=H+'/../../public/books/c9/';SID=21;SPEED=.86;LEAD=.35;GAP=.5;TAIL=.7
u=sys.argv[1];only={int(x) for x in sys.argv[2].split(',')} if len(sys.argv)>2 else None
say=json.loads(subprocess.run(['node','-e',"global.window={};require(process.argv[1]+'film.js');require(process.argv[1]+process.argv[2]+'.js');console.log(JSON.stringify(window.C9.films[process.argv[2]].ch.map(c=>c.say.map(window.C9.say))))",os.path.abspath(P)+'/',u],capture_output=True,text=True,check=True).stdout)
# words: numbers are written out; words that the voice does not know are built from their stem or taken from say.txt
from num2words import num2words
L={}
for l in open(D+'lexicon-gb-en.txt',encoding='utf8'):
    w,_,ph=l.rstrip('\n').partition(' ');L.setdefault(w.lower(),ph)
X={}
for l in open(H+'/say.txt',encoding='utf8'):
    if l.strip():w,_,ph=l.strip().partition(' ');X[w]=ph
def num(m):
    x=m.group().replace(',','');return num2words(int(x),to='year') if re.fullmatch('1[5-9]\\d\\d',x) else num2words(float(x) if '.' in x else int(x))
def plain(s):return re.sub('\\bClose your eyes','Cloze your eyes',re.sub(r'\d[\d,]*(?:\.\d+)?',num,s)).replace('-',' ').replace('\u2019',"'")
def stem(w):
    if w in L or w in X:return
    c=lambda b:L.get(b) or X.get(b)
    if w.endswith("'s"):b=c(w[:-2]);e='z'
    elif w.endswith('es') and c(w[:-2]):b=c(w[:-2]);e='ɪ z'
    elif w.endswith('ies') and c(w[:-3]+'y'):b=c(w[:-3]+'y');e='z'
    elif w.endswith('s') and c(w[:-1]):b=c(w[:-1]);e='ɪ z' if b[-1] in 'szʃʒʧʤ' else 's' if b[-1] in 'ptkfθ' else 'z'
    elif w.endswith('ied') and c(w[:-3]+'y'):b=c(w[:-3]+'y');e='d'
    elif w.endswith('ed') and (c(w[:-2]) or c(w[:-1])):b=c(w[:-2]) or c(w[:-1]);e='ɪ d' if b[-1] in 'td' else 't' if b[-1] in 'pkfsʃʧ' else 'd'
    elif w.endswith('ing') and (c(w[:-3]) or c(w[:-3]+'e')):b=c(w[:-3]) or c(w[:-3]+'e');e='ɪ ŋ'
    else:return w
    X[w]=b+' '+e
say=[[plain(s) for s in S] for S in say]
miss=sorted({m for S in say for s in S for w in re.findall("[a-z']+",s.lower()) for m in [stem(w)] if m})
if miss:sys.exit('Add these words to books-src/c9/say.txt: '+' '.join(miss))
os.makedirs('/tmp/c9v',exist_ok=True)
with open('/tmp/c9v/lex.txt','w',encoding='utf8') as f:
    for w,ph in {**L,**X}.items():f.write(w+' '+ph+'\n')
t=sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=D+'model.onnx',voices=D+'voices.bin',tokens=D+'tokens.txt',data_dir=D+'espeak-ng-data',dict_dir=D+'dict',lexicon='/tmp/c9v/lex.txt,'+D+'lexicon-zh.txt'),num_threads=2),max_num_sentences=1))
J=P+'voice/'+u+'.json';T=json.load(open(J)) if os.path.exists(J) else {}
os.makedirs(P+'voice',exist_ok=True)
for k,S in enumerate(say):
    if only and k+1 not in only:continue
    out=[np.zeros(int(LEAD*24000),np.float32)];n=len(out[0]);tm=[]
    for s in S:
        x=np.array(t.generate(s,sid=SID,speed=SPEED).samples,np.float32);i=np.where(np.abs(x)>.012)[0];x=x[max(0,i[0]-900):i[-1]+2400] if len(i) else x
        tm.append(round(n/24000-.12,2));out+=[x,np.zeros(int(GAP*24000),np.float32)];n+=len(x)+int(GAP*24000)
    out.append(np.zeros(int((TAIL-GAP)*24000),np.float32));y=np.concatenate(out);f='%svoice/%s-f%d.mp3'%(P,u,k+1);tm.append(round(len(y)/24000,2))
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','24000','-ac','1','-i','-','-af','loudnorm=I=-17:TP=-1.5:LRA=9','-ar','24000','-b:a','56k',f],input=y.tobytes(),check=True)
    T['f%d'%(k+1)]=tm;print(k+1,len(S),'sentences %.1f s'%tm[-1],os.path.getsize(f)//1000,'KB',flush=True)
T['v']=hashlib.md5(b''.join(open('%svoice/%s-f%d.mp3'%(P,u,k+1),'rb').read() for k in range(len(say)) if os.path.exists('%svoice/%s-f%d.mp3'%(P,u,k+1)))).hexdigest()[:8]
json.dump(T,open(J,'w'));open(P+'voice/'+u+'.js','w').write('window.C9.vt.'+u+'='+json.dumps(T,separators=(',',':'))+';\n');print('total %.1f min'%(sum(v[-1] for q,v in T.items() if q!='v')/60))
