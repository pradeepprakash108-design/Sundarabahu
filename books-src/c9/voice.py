"""Voice for a Class 9 film: an Indian woman's voice in Indian English, made on this computer. No credits are used.
Model: AI4Bharat Indic-TTS, English (IIT Madras; MIT licence), speaker "female": https://github.com/AI4Bharat/Indic-TTS/releases (en.zip)
   python3 books-src/c9/voice.py u06 [parts, e.g. 3,5]
Writes public/books/c9/voice/u06-f1.mp3 ... and u06.js (the time at which every sentence starts).
Needs: pip install "coqui-tts[codec]" torch torchaudio num2words, node, ffmpeg, and en.zip opened in the folder INDIC.
This model reads letters, not sounds. So P is written "pee", F "eff" and so on (LET), and rare names are written as they sound (WORD)."""
import sys,os,re,json,subprocess,hashlib,io,contextlib,warnings;warnings.filterwarnings('ignore')
import numpy as np
from num2words import num2words
D=os.environ.get('INDIC','/home/claude/tts/indic/en')+'/';H=os.path.dirname(os.path.abspath(__file__));P=H+'/../../public/books/c9/';SR=22050;SLOW=1.12;LEAD=.35;GAP=.55;TAIL=.8
LET={'P':'pee','F':'eff','C':'see','R':'aar','O':'oh','B':'bee','D':'dee','i':'eye','r':'aar','u':'you','v':'vee','m':'em','f':'eff','h':'aitch'}
WORD={'Heights':'Hights','heights':'hights','Height':'Hight','height':'hight','Roemer':'Roamer','Fizeau':'Feezo','mew':'myoo'}
def num(m):
    x=m.group().replace(',','');return num2words(int(x),to='year') if re.fullmatch(r'1[5-9]\d\d',x) else num2words(float(x) if '.' in x else int(x))
def plain(s):
    s=re.sub(r'\d[\d,]*(?:\.\d+)?',num,s).replace('-',' ').replace('\u2019',"'")
    s=re.sub(r"(?<![\w'])[A-Za-z]+(?![\w'])",lambda m:WORD.get(m.group(),LET.get(m.group(),m.group())),s);return s
def script(u):return json.loads(subprocess.run(['node','-e',"global.window={};require(process.argv[1]+'film.js');require(process.argv[1]+process.argv[2]+'.js');console.log(JSON.stringify(window.C9.films[process.argv[2]].ch.map(c=>c.say.map(window.C9.say))))",os.path.abspath(P)+'/',u],capture_output=True,text=True,check=True).stdout)
def engine():
    from TTS.utils.synthesizer import Synthesizer
    c=json.load(open(D+'fastpitch/config.json'))
    def fix(o):
        for k,v in list(o.items()):
            if isinstance(v,dict):fix(v)
            elif k=='speakers_file' and v:o[k]=D+'fastpitch/speakers.pth'
    fix(c);json.dump(c,open('/tmp/fastpitch.json','w'))
    s=Synthesizer(tts_checkpoint=D+'fastpitch/best_model.pth',tts_config_path='/tmp/fastpitch.json',tts_speakers_file=D+'fastpitch/speakers.pth',vocoder_checkpoint=D+'hifigan/best_model.pth',vocoder_config=D+'hifigan/config.json',use_cuda=False);s.tts_model.length_scale=SLOW
    def say(t):
        with contextlib.redirect_stdout(io.StringIO()):x=np.array(s.tts(t,speaker_name='female'),np.float32)
        i=np.where(np.abs(x)>.012)[0];return x[max(0,i[0]-900):i[-1]+2600]
    return say
def main(u,only=None):
    say=script(u);t=engine();J=P+'voice/'+u+'.json';T=json.load(open(J)) if os.path.exists(J) else {};os.makedirs(P+'voice',exist_ok=True)
    for k,S in enumerate(say):
        if only and k+1 not in only:continue
        out=[np.zeros(int(LEAD*SR),np.float32)];n=len(out[0]);tm=[]
        for s in S:x=t(plain(s));tm.append(round(max(0,n/SR-.1),2));out+=[x,np.zeros(int(GAP*SR),np.float32)];n+=len(x)+int(GAP*SR)
        out.append(np.zeros(int((TAIL-GAP)*SR),np.float32));y=np.concatenate(out);f='%svoice/%s-f%d.mp3'%(P,u,k+1);tm.append(round(len(y)/SR,2))
        subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','highpass=f=70,loudnorm=I=-17:TP=-1.5:LRA=9','-ar','24000','-b:a','56k',f],input=y.tobytes(),check=True)
        T['f%d'%(k+1)]=tm;print(k+1,len(S),'sentences %.1f s'%tm[-1],os.path.getsize(f)//1000,'KB',flush=True)
    T['v']=hashlib.md5(b''.join(open('%svoice/%s-f%d.mp3'%(P,u,k+1),'rb').read() for k in range(len(say)))).hexdigest()[:8]
    json.dump(T,open(J,'w'));open(P+'voice/'+u+'.js','w').write('window.C9.vt.'+u+'='+json.dumps(T,separators=(',',':'))+';\n');print('total %.1f min'%(sum(v[-1] for q,v in T.items() if q!='v')/60))
if __name__=='__main__':main(sys.argv[1],{int(x) for x in sys.argv[2].split(',')} if len(sys.argv)>2 else None)
