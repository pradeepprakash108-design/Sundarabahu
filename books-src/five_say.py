"""The spoken text of the 5-mark animations.   python3 books-src/five_say.py 02 [q1,q3]   (needs node)
Reads the lesson file and writes books-src/five/voice/<id>.json: one text per step in English and Tamil, equations in words,
with {seconds} marks that say where the drawing is. Never touches a file that has "hand": true (written by hand) or "made": true (its clips exist).
Better words for one line go into books-src/five/voice/say.json: {"u02-q3":{"en":{"1.2":"..."}}} (step.line; "1.0" is the heading; "" leaves the line out).
Anything it cannot read is printed as '?? ...'."""
import sys,json,re,subprocess,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H);VD=os.path.join(H,'five','voice')
JS=r'''const fs=require('fs'),vm=require('vm'),D=process.argv[1]+'/public/books/five';const w={};const c={window:w,document:{},console};vm.createContext(c);
vm.runInContext(fs.readFileSync(D+'/player.js','utf8')+';var FM=window.FM;',c);vm.runInContext(fs.readFileSync(D+'/u'+process.argv[2]+'.js','utf8'),c);
const o={};for(const k in w.FM.scenes){const s=w.FM.scenes[k];o[k]=s.steps.map(q=>({dur:q.dur,n:q.n,a:q.a}))}console.log(JSON.stringify(o))'''
GR=dict(zip('αβγδΔεθλμνπρσΣτφϕΦχωηΩψΨκ',[('alpha','ஆல்ஃபா'),('beta','பீட்டா'),('gamma','காமா'),('delta','டெல்டா'),('delta','டெல்டா'),('epsilon','எப்சிலான்'),('theta','தீட்டா'),('lambda','லாம்டா'),('mew','மியூ'),('new','நியூ'),('pie','பை'),('rho','ரோ'),('sigma','சிக்மா'),('sigma','சிக்மா'),('tau','டௌ'),('phi','ஃபை'),('phi','ஃபை'),('phi','ஃபை'),('kai','கை'),('omega','ஒமேகா'),('eta','ஈட்டா'),('ohm','ஓம்'),('sigh','சை'),('sigh','சை'),('kappa','கப்பா')]))
FN={'sin':('sine','சைன்'),'cos':('cos','காஸ்'),'tan':('tan','டேன்'),'ln':('natural log','நேச்சுரல் லாக்'),'log':('log','லாக்'),
 'max':('max','மேக்ஸ்'),'min':('min','மின்'),'tot':('total','டோட்டல்'),'total':('total','டோட்டல்'),'net':('net','நெட்'),'ext':('external','எக்ஸ்டர்னல்'),'int':('internal','இன்டர்னல்'),'encl':('enclosed','என்க்ளோஸ்டு'),'av':('average','ஆவரேஜ்'),
 'axis':('axis','ஆக்ஸிஸ்'),'equ':('equator','ஈக்வேட்டர்'),'osc':('oscillation','ஆஸிலேஷன்'),'curved':('curved','வளைபரப்பு'),'top':('top','மேற்பரப்பு'),'bottom':('bottom','அடிப்பரப்பு'),'Al':('A L','A L'),'Li':('lithium','லித்தியம்'),'He':('helium','ஹீலியம்')}
OP={'=':('equals','சமம்'),'+':('plus','பிளஸ்'),'-':('minus','மைனஸ்'),'−':('minus','மைனஸ்'),'×':('into','இன்டூ'),'⇒':('So','எனவே'),'∝':('is proportional to','நேர்த்தகவு'),'±':('plus or minus','பிளஸ் ஆர் மைனஸ்'),'≈':('is nearly equal to','தோராயமாக'),
 '>':('is greater than','கிரேட்டர் தேன்'),'<':('is less than','லெஸ் தேன்'),'∞':('infinity','முடிவிலி'),'°':('degrees','டிகிரி'),'′':('dash','டேஷ்'),"'":('dash','டேஷ்'),'″':('double dash','டபுள் டேஷ்'),'·':('dot','டாட்'),'.':('dot','டாட்'),'/':('by','பை'),'∠':('angle','கோணம்'),'→':('to','டு'),'↔':('and','மற்றும்')}
U1={'T':('tesla','டெஸ்லா'),'N':('newton','நியூட்டன்'),'A':('ampere','ஆம்பியர்'),'m':('metre','மீட்டர்'),'H':('henry','ஹென்றி'),'W':('watt','வாட்'),'V':('volt','வோல்ட்'),'J':('joule','ஜூல்'),'joule':('joule','ஜூல்'),'Å':('angstrom','ஆங்ஸ்ட்ராம்'),
 'eV':('electron volt','எலக்ட்ரான் வோல்ட்'),'MeV':('million electron volt','மில்லியன் எலக்ட்ரான் வோல்ட்'),'GeV':('billion electron volt','பில்லியன் எலக்ட்ரான் வோல்ட்'),'kV':('kilo volt','கிலோ வோல்ட்'),'MV':('mega volt','மெகா வோல்ட்'),'kW':('kilo watt','கிலோ வாட்'),'MW':('mega watt','மெகா வாட்'),
 'N A^{-1} m^{-1}':('newton per ampere metre','நியூட்டன் பெர் ஆம்பியர் மீட்டர்'),'Wb A⁻¹':('weber per ampere','வெபர் பெர் ஆம்பியர்'),'V s A⁻¹':('volt second per ampere','வோல்ட் செகண்ட் பெர் ஆம்பியர்'),'m s⁻¹':('metre per second','மீட்டர் பெர் செகண்ட்'),'m s⁻²':('metre per second squared','மீட்டர் பெர் செகண்ட் ஸ்கொயர்'),
 'C kg⁻¹':('coulomb per kilogram','கூலூம் பெர் கிலோகிராம்'),'A s⁻¹':('ampere per second','ஆம்பியர் பெர் செகண்ட்'),'m⁻¹':('per metre','பெர் மீட்டர்'),'cm':('centimetre','சென்டிமீட்டர்'),'mm':('millimetre','மில்லிமீட்டர்'),'km':('kilometre','கிலோமீட்டர்'),'nm':('nanometre','நானோமீட்டர்'),'kg':('kilogram','கிலோகிராம்'),'Hz':('hertz','ஹெர்ட்ஸ்'),'kHz':('kilo hertz','கிலோ ஹெர்ட்ஸ்'),'MHz':('mega hertz','மெகா ஹெர்ட்ஸ்'),'GHz':('giga hertz','கிகா ஹெர்ட்ஸ்'),'K':('kelvin','கெல்வின்'),'°C':('degree celsius','டிகிரி செல்சியஸ்')}
UN={'P':('P','P'),"P'":('P dash','P டேஷ்'),'C':('coulomb','கூலூம்'),'N m^2 C^{-2}':('newton metre squared per coulomb squared','நியூட்டன் மீட்டர் ஸ்கொயர், பெர் கூலூம் ஸ்கொயர்'),'C^2 N^{-1} m^{-2}':('coulomb squared, per newton, per metre squared','கூலூம் ஸ்கொயர், பெர் நியூட்டன், பெர் மீட்டர் ஸ்கொயர்')}
TW='சுழி ஒன்று இரண்டு மூன்று நான்கு ஐந்து ஆறு ஏழு எட்டு ஒன்பது பத்து பதினொன்று பன்னிரண்டு பதின்மூன்று பதினான்கு பதினைந்து பதினாறு பதினேழு பதினெட்டு பத்தொன்பது'.split()
TT={2:('இருபது','இருபத்து'),3:('முப்பது','முப்பத்து'),4:('நாற்பது','நாற்பத்து'),5:('ஐம்பது','ஐம்பத்து'),6:('அறுபது','அறுபத்து'),7:('எழுபது','எழுபத்து'),8:('எண்பது','எண்பத்து'),9:('தொண்ணூறு','தொண்ணூற்று')}
EW='zero one two three four five six seven eight nine ten eleven twelve'.split()
CASE={'இல்':'ஒன்றில் இரண்டில் மூன்றில் நான்கில் ஐந்தில் ஆறில் ஏழில் எட்டில் ஒன்பதில் பத்தில்','ஐ':'ஒன்றை இரண்டை மூன்றை நான்கை ஐந்தை ஆறை ஏழை எட்டை ஒன்பதை பத்தை','ஆல்':'ஒன்றால் இரண்டால் மூன்றால் நான்கால் ஐந்தால் ஆறால் ஏழால் எட்டால் ஒன்பதால் பத்தால்',
 'இன்':'ஒன்றின் இரண்டின் மூன்றின் நான்கின் ஐந்தின் ஆறின் ஏழின் எட்டின் ஒன்பதின் பத்தின்','இலிருந்து':'ஒன்றிலிருந்து இரண்டிலிருந்து மூன்றிலிருந்து நான்கிலிருந்து ஐந்திலிருந்து ஆறிலிருந்து ஏழிலிருந்து எட்டிலிருந்து ஒன்பதிலிருந்து பத்திலிருந்து'}
UW={'A m⁻²':('ampere per metre squared','ஆம்பியர் பெர் மீட்டர் ஸ்கொயர்')}      # units inside sentences
UN={**U1,**UN};UW.update({k:v for k,v in U1.items() if '⁻' in k})
bad=[];TWIN=set();GRP=False;             # TWIN: letters used in both sizes in this question (small r, capital R)
def let(c,L):return (('small ','ஸ்மால் ')[L] if c.islower() and c in TWIN else '')+c.upper()
SG={'ஐ':'ை','ஐச்':'ைச்','ஐக்':'ைக்','ஐப்':'ைப்','ஐத்':'ைத்','இன்':'ின்','இல்':'ில்','இலும்':'ிலும்','ஆல்':'ால்','ஆனது':'ானது','உடன்':'ுடன்','உம்':'ும்','இலிருந்து':'ிலிருந்து','க்கு':'ுக்கு','க்குக்':'ுக்குக்','க்கும்':'ுக்கும்','க்குச்':'ுக்குச்','க்குள்':'ுக்குள்','வை':'வை','வைப்':'வைப்','ஐயும்':'ையும்','ஆல்':'ால்','ஐவிட':'ைவிட','ஆக':'ாக','இலுள்ள':'ிலுள்ள','இற்கு':'ிற்கு'}
def join(w,x):
    """Tamil word or letter + case ending"""
    if x in('ஆகும்','எனில்','என்ற','என்பது'):return w+' '+x
    if w[-1].isascii():return w+'-'+x
    if x.startswith('க்கு') and w[-1]=='ை':return w+x
    v=SG[x]
    if w[-1]=='்':return w[:-1]+('்'+w[-2] if re.search('[ாோூேீ]ட்$',w) else '')+v
    if w[-1]=='ு':return w[:-1]+v
    return w+('ய' if w[-1] in 'ைி' else 'வ')+v
def num(x,L):
    if L==0:return EW[int(x)] if x.isdigit() and int(x)<13 else x
    a,_,b=x.partition('.')
    if len(a)>5:bad.append('number '+x);return x
    def w(n):
        if n<20:return TW[n]
        if n<100:t=TT[n//10];return t[0] if n%10==0 else t[1]+' '+TW[n%10]
        if n<1000:
            h=['','நூறு','இருநூறு','முந்நூறு','நானூறு','ஐந்நூறு','அறுநூறு','எழுநூறு','எண்ணூறு','தொள்ளாயிரம்'][n//100];return h if n%100==0 else (h[:-2]+'ற்று ' if h.endswith('று') else h[:-1]+'த்து ')+w(n%100)
        t='ஆயிரம்' if n//1000==1 else {2:'இரண்டாயிரம்',3:'மூவாயிரம்',4:'நான்காயிரம்',5:'ஐயாயிரம்',6:'ஆறாயிரம்',7:'ஏழாயிரம்',8:'எட்டாயிரம்',9:'ஒன்பதாயிரம்',10:'பத்தாயிரம்'}.get(n//1000,w(n//1000)+' ஆயிரம்');return t if n%1000==0 else t[:-1]+'த்து '+w(n%1000)
    return w(int(a))+(' புள்ளி '+' '.join(TW[int(d)] for d in b) if b else '')
def grab(s,i):
    if i<len(s) and s[i]=='{':
        d=0
        for j in range(i,len(s)):
            d+=(s[j]=='{')-(s[j]=='}')
            if d==0:return s[i+1:j],j+1
    return s[i:i+1],i+1
def sub(g,L):
    if g in FN:return FN[g][L]
    if g=='0':return ('naught','நாட்')[L]
    if g in('I','II') and 'II' in TWIN:return (('one','two'),('ஒன்று','இரண்டு'))[L][len(g)-1]
    if g.isdigit():return ' '.join(num(c,L) for c in g)
    return M(g,L)
def M(s,L,grp=False,prev=''):
    """maths in words; grp: a fraction or a bracket came just before, so a factor needs 'into'"""
    global GRP
    m=re.match(r'^([^⟨{"]+?)\s*(>>|>|<<|<)\s*([^⟨{"]+)$',s.strip())
    if m:
        a,k,b=M(m.group(1),L),m.group(2),M(m.group(3),L);GRP=False
        return a+{'>':' is greater than ','<':' is less than ','>>':' is much greater than ','<<':' is much less than '}[k]+b if L==0 else a+', '+join(b,'ஐ')+{'>':' விட அதிகம்','<':' விடக் குறைவு','>>':' விட மிக அதிகம்','<<':' விட மிகக் குறைவு'}[k]
    o=[];i=0;fac=False                                        # fac: the last thing was a factor
    def add(w,f=True,hat=False):
        nonlocal fac,grp
        if grp and f and w and not hat:o.append(('into','இன்டூ')[L])
        if w:o.append(w);grp=False
        fac=f
    while i<len(s):
        c=s[i]
        if c in ' \u2009':i+=1;continue
        if c=='⟨':
            d=0;q=-1
            for j in range(i,len(s)):
                d+=(s[j]=='⟨')-(s[j]=='⟩')
                if s[j]=='¦' and d==1:q=j
                if d==0:break
            a,b=M(s[i+1:q],L),M(s[q+1:j],L);S=lambda z:re.search(r'(?<=\S)\s*[+\-−±](?=\s*[^}\d ])',re.sub(r'\{[^{}]*\}','',z)) is not None
            if grp:pass
            elif fac and re.search(r'^(one|two|ஒன்று|இரண்டு)\b',a):add((', into',', இன்டூ')[L],False)
            add(a+(',' if S(s[i+1:q]) or s[q+1:q+2]=='⟨' or '/' in s[q+1:j] else '')+(' by ',' பை ')[L]+b);o.append(',');i=j+1;grp=True;continue
        if c=='~':g,i=grab(s,i+1);add(M(g,L));continue
        if c=='√':g,i=grab(s,i+1);add(('root of ','ரூட் ')[L]+M(g,L));o.append(',');continue
        if c=='\\':
            e=s[i+1];g,i=grab(s,i+2)
            if e=='n':m,i=grab(s,i);z=re.match(r'"([^"|]+)"|([A-Z][a-z]?|n)',s[i:]);i+=z.end() if z else 0;el=(z.group(1) or z.group(2)) if z else '';nu=lambda x:M(x.replace('"',''),L);add(tidy(nu(m)+' '+(' '.join(el.upper()) if el!='n' else 'N')+' '+nu(g)),False)
            elif e=='I' and s[i:i+2]=='{}':i+=2;w=M(g,L);w={'curved':'curved surface','வளை':'வளைபரப்பு','மேல்':'மேற்பரப்பு','கீழ்':'அடிப்பரப்பு'}.get(w,w);add(('over the '+w if w=='curved surface' or w in('top','bottom') else 'over '+w,w+(' மீது' if not w[-1].isascii() else '-இன் மீது'))[L]+',',False)
            elif e=='I' and not (o and o[-1] in('integral','இன்டெக்ரல்','closed integral','மூடிய இன்டெக்ரல்')):m,i=grab(s,i);add((', between the limits %s and %s'%(M(g,L),M(m,L)),', எல்லைகள் %s முதல் %s வரை'%(M(g,L),M(m,L)))[L],False)
            elif e=='I':m,i=grab(s,i);add(('from %s to %s, of'%(M(g,L),M(m,L)),'%s முதல் %s வரை,'%(M(g,L),M(m,L)))[L],False)
            elif e=='h':add(M(g,L)+(' cap',' கேப்')[L],True,True)
            elif e=='o':add(M(g,L)+(' bar',' பார்')[L])
            elif e in 'pb':
                if o and o[-1] in('minus','மைனஸ்') and g[:1] in '-−':add(('of','இன்டூ')[L],False)
                elif fac and re.search('(^| )(sine|cos|tan|சைன்|காஸ்|டேன்)( inverse| இன்வர்ஸ்)?$',o[-1]):add(('of','')[L],False)
                elif fac:add(('into,','இன்டூ,')[L],False)
                add(M(g,L));o.append(',');grp=True
            elif e=='v':add(M(g,L))
            else:bad.append(s)
            continue
        if c=='"':
            e=s.index('"',i+1);m=s[i+1:e].split('|');w=m[1] if L and len(m)>1 else m[0]
            if m[0] in UN:w=UN[m[0]][L]
            elif len(m)==1 and re.search('[<>]',w):w=M(w.strip('() '),L)
            elif re.fullmatch(r"[∠A-Z′'₁₂₃]+",w):w=words(re.sub(r"(?<=[A-Z′'₁₂₃])(?=[A-Z])",' ',w),L)
            else:w=words(w,L)
            add(w,False);i=e+1;continue
        if c=='_':g,i=grab(s,i+1);o[-1]+=' '+sub(g,L);continue
        if c=='^':
            z=re.search(r'\(\d+\)$',s[:i]);g,i=grab(s,i+1);p=M(g,L)
            if z:o.pop()
            if o[-1]==',':
                add({'2':('the whole squared','ஹோல் ஸ்கொயர்'),'3':('the whole cubed','ஹோல் கியூப்')}.get(g,('the whole to the power '+p,'ஹோல், அடுக்கு '+p))[L],True,True);o.append(',');grp=True;continue
            if g in('-1','−1') and o[-1] in('sine','cos','tan','சைன்','காஸ்','டேன்'):o[-1]+=(' inverse',' இன்வர்ஸ்')[L];continue
            if g=='*':o[-1]+=(' star',' ஸ்டார்')[L];continue
            if g=='3' and o[-1] in('ten','பத்து'):g='3 '
            if g=='2':o[-1]+=(' squared',' ஸ்கொயர்')[L]
            elif g=='3':o[-1]+=(' cubed',' கியூப்')[L]
            elif g in '°\'′':o[-1]+=' '+p
            else:
                if L and o[-1].endswith('பத்து'):o[-1]=o[-1][:-1]+'ின் அடுக்கு '+p
                else:o[-1]+=(' to the power ','-இன் அடுக்கு ')[L]+p
            continue
        m=re.match(r'\d+(\.\d+)?',s[i:])
        if m:add(num(m.group(),L));i+=m.end();continue
        m=re.match(r'(sin|cos|tan|ln|log)',s[i:]) 
        if m:add(FN[m.group()][L]);i+=m.end();continue
        if c in GR:add(GR[c][L]);i+=1;continue
        if c.isascii() and c.isalpha():
            m=re.match(r'[A-Za-z]{3,}',s[i:])
            if m and m.group() in FN:add(FN[m.group()][L]);i+=m.end();continue
            add(c.upper() if c=='d' and re.match(r'd(\\v\{)?[A-Za-zθϕωλ]',s[i:]) else let(c,L));i+=1;continue
        if c in '∫∮':add({'∫':('integral','இன்டெக்ரல்'),'∮':('closed integral','மூடிய இன்டெக்ரல்')}[c][L],False);i+=1;continue
        z=re.match(r"\((θ|t|x)([′']?)\)",s[i:])
        if z and fac and not grp:o[-1]+=(' of ',' ஆஃப் ')[L]+M(z.group(1)+z.group(2),L);i+=z.end();continue
        if c in '([':
            if fac:
                l=o[-1]
                if l in('sine','cos','tan','சைன்','காஸ்','டேன்','D'):add(('of','')[L] if l!='D' else ('of','ஆஃப்')[L],False);grp=False
                else:add(('into,','இன்டூ,')[L],False)
            elif o and o[-1] in('minus','மைனஸ்') and s[i+1:i+2] in '-−':add(('of','இன்டூ')[L],False)
            i+=1;fac=False;continue
        if c in ')]':o.append(',');i+=1;fac=True;grp=True;continue
        if c==',':o.append(',');i+=1;fac=grp=False;continue
        if c=='.' and not re.search(r'\\[vh]\{',prev+s[:i]):i+=1;continue
        if c=='×' and re.search(r'\\[vh]\{[^{}]*\}(_\w|_\{\w+\})?[)\s]*$',prev+s[:i]):add(('cross','கிராஸ்')[L],False);i+=1;continue
        if c=='⇒':o.append('.')
        if c in OP:add(OP[c][L],c in '∞°′\'″');i+=1;continue
        if c in '|*':i+=1;continue
        if c==':':o.append(',');i+=1;fac=grp=False;continue
        if c=='%':add(('percent','சதவீதம்')[L],False);i+=1;continue
        if c=='⊕':add(('exclusive OR','எக்ஸ் ஆர்')[L],False);i+=1;continue
        if c=='↔':add(('corresponds to','ஒப்பு')[L],False);i+=1;continue
        if '\u0b80'<=c<='\u0bff':
            m=re.match(r'[\u0b80-\u0bff ]+',s[i:]);add(m.group().strip(),False);i+=m.end();continue
        bad.append('sign %r in %s'%(c,s));i+=1
    GRP=grp
    return tidy(' '.join(o))
def tidy(t):
    t=re.sub(r'\s+',' ',t);t=re.sub(r'\s+([,.;:])',r'\1',t);t=re.sub(r'[,;:]+(\s*[,;:])+',',',t);t=re.sub(r',\s*\.','.',t);t=re.sub(r'\.(\s*\.)+','.',t);return t.strip(' ,') if not t.endswith('.') else t.strip()
def words(s,L):
    """a sentence"""
    s=re.sub(r'\*\*','',s);s=re.sub(r'(\d)/(?=[\$A-Za-z])',lambda m:num(m.group(1),L)+(' by ',' பை ')[L],s);s=re.sub(r'\$\.\$|\$ \. \$','·',s);s=re.sub(r'(?<![A-Za-z$])([A-Za-z]) ([<>]) ([A-Za-z\d])(?![A-Za-z$])',r'$\1 \2 \3$',s)
    for u,w in UW.items():s=s.replace(u,w[L])
    s=re.sub(r'\s*\((?:N C⁻¹|C|A|V|J|F|Ω|N|m|W|K|T|H|Hz|C m|V m⁻¹|C m⁻²|C m⁻¹|N m² C⁻¹|C²)\)','',s)
    s=re.sub(r'\$([^$]+)\$\s*(>>|>|<<|<)\s*(?:\$([^$]+)\$|(\d+))',lambda m:'$%s %s %s$'%(m.group(1),m.group(2),m.group(3) or m.group(4)),s)
    s=re.sub(r'(\d\}?)\$\s?(%s)(?![A-Za-z⁻])'%'|'.join(sorted((re.escape(k) for k in U1 if re.fullmatch('[A-Za-zÅ°]+',k)),key=len,reverse=True)),lambda m:m.group(1)+'$ '+U1[m.group(2)][L],s)
    def plain(s):
        s=re.sub(r'\s*\((?:i{1,3}|iv|v)\)\s*',' ',s).strip()
        s=re.sub(r'(\d)\s?(%s)(?![A-Za-z⁻])'%'|'.join(sorted((re.escape(k) for k in U1 if re.fullmatch('[A-Za-zÅ°]+',k) and k!='A'),key=len,reverse=True)),lambda m:m.group(1)+' '+U1[m.group(2)][L],s)
        s=re.sub(r'\b(sin|cos|tan)²',lambda m:FN[m.group(1)][L]+(' squared',' ஸ்கொயர்')[L],s)
        s=re.sub(r'(?<![A-Za-z])(abcd|ab|bc|cd|da)(?![A-Za-z])',lambda m:' '.join(m.group().upper()),s);s=re.sub(r'(\d) A(?=[\s,.;]|$)',lambda m:m.group(1)+' '+U1['A'][L],s)
        s=s.replace('ₐ',' A').replace('ₘ',' M').replace('∞',(' infinity',' முடிவிலி')[L]).replace('∝',(' is proportional to ',' நேர்த்தகவு ')[L]).replace('∠',(' angle ',' கோணம் ')[L]).replace('%',(' percent',' சதவீதம்')[L]).replace('⁻',(' minus',' மைனஸ்')[L]).replace('⁺',(' plus',' பிளஸ்')[L]).replace('↔',(' corresponds to ',', ')[L]).replace('→',(' to ',', ')[L]).replace('″',(' double dash ',' டபுள் டேஷ் ')[L]).replace('+',(' plus ',' பிளஸ் ')[L]).replace('*',(' star ',' ஸ்டார் ')[L]).replace('Å',(' angstrom',' ஆங்ஸ்ட்ராம்')[L])
        s=re.sub(r'[₀-₉]+',lambda m:' '+' '.join(num(str('₀₁₂₃₄₅₆₇₈₉'.index(c)),L) for c in m.group())+' ',s)
        s=s.replace('−',(' minus ',' மைனஸ் ')[L]).replace('±',(' plus or minus ',' பிளஸ் ஆர் மைனஸ் ')[L]).replace('°',(' degrees',' டிகிரி')[L]).replace('′',(' dash ',' டேஷ் ')[L]).replace('≈',(' is nearly ',', தோராயமாக ')[L]).replace('...','.')
        s=re.sub(r'\(\s*(plus|பிளஸ்)\s*\)','',s);s=re.sub(r'\(\s*(minus|மைனஸ்)\s*\)','',s);s=re.sub(r'\b(Bt|Rh)\b',lambda m:' '.join(m.group().upper()),s)
        s=s.replace('HCl','H C L')
        return s
    s=''.join(x if x.startswith('$') else plain(x) if x.strip() else x for x in re.split(r'(\$[^$]+\$)',s))
    if L:s=re.sub(r'\b1 (?=மீட்டர்|மீ)','ஒரு ',s)
    else:s=re.sub(r'\b1 m\b','1 metre',s);s=re.sub(r'(\d) m\b',r'\1 metres',s)
    if L:
        def cs(m):
            t=CASE.get(m.group(2));n=int(m.group(1));return 'சமன்பாடு '+(t.split()[n-1] if t and n<11 else num(m.group(1),1)+(' '+m.group(2) if m.group(2) else ''))
        s=re.sub(r'(?:சமன்பாடு\s*)?\((\d+)\)(?:\s*(இலிருந்து|இல்|ஐ|ஆல்|இன்)(?=[\s,.]))?',cs,s)
        s=re.sub(r'சமன்பாடுகள் சமன்பாடு','சமன்பாடுகள்',s);s=re.sub(r'(சமன்பாடுகள் [^.,;]*, )சமன்பாடு ',r'\1',s)
    else:
        s=re.sub(r'(?i)(equations?\s+)?\((\d+)\)',lambda m:(m.group(1) or 'equation ')+num(m.group(2),0),s);s=re.sub(r'(equations [^.]*?\b(?:and|to)) equation ',r'\1 ',s)
    out=[]
    for p in re.split(r'(\$[^$]+\$)',s):
        if p.startswith('$'):
            r=M(p[1:-1],L)
            if L==0 and r=='A':r='A'
            out.append(' '+r+' ')
        else:
            p=re.sub(r'(?<![A-Za-z])([A-Z]{2,4})(?![A-Za-z])',lambda m:' '.join(m.group()),p)
            p=re.sub(r'(?<![A-Za-z’\'])d([a-np-zA-Z])(?![A-Za-z])',lambda m:'D '+m.group(1).upper(),p)
            p=re.sub(r'[α-ωϕΦΔΩ]',lambda m:' '+GR[m.group()][L]+' ' if m.group() in GR else m.group(),p)
            p=re.sub(r'(?<![A-Za-z’\'])([b-z])(?![A-Za-z’\'])' if L==0 else r'(?<![A-Za-z])([a-z])(?![A-Za-z])',lambda m:let(m.group(1),L),p)
            if L:
                p=re.sub(r'\d+(\.\d+)?',lambda m:num(m.group(),1),p);p=re.sub(r'(?<=[\u0b80-\u0bff]) ?/ ?(?=[\u0b80-\u0bff])',' பெர் ',p).replace('/',' பை ');p=re.sub(r'(?<![A-Za-z])(sin|cos|tan)(?![A-Za-z])',lambda m:FN[m.group()][1],p).replace('=',' சமம் ').replace('×',' இன்டூ ').replace('(',', ').replace(')',', ')
            else:p=p.replace('/',' by ').replace('=',' equals ').replace('×',' into ').replace('(',', ').replace(')',', ')
            p=re.sub(r'\s*–\s*',' ' if len(p.strip())<4 else ', ',p)
            for z in re.findall(r'[^\sA-Za-z\u0b80-\u0bff0-9,.;:!?()’‘“”\'/é-]',p):bad.append('sign %r in "%s"'%(z,p.strip()[:60]))
            out.append(p)
    t=''.join(out)
    if L:
        t=re.sub(r'([A-Z]|[\u0b80-\u0bff]+) +(ஆனது|இலிருந்து|இலுள்ள|இலும்|இற்கு|உடன்|ஐச்|ஐக்|ஐப்|ஐத்|இன்|ஐ|இல்|ஆல்|உம்|ஆக|ஐயும்|க்குக்|க்கும்|க்குச்|க்குள்|க்கு|வைப்|வை)(?=[\s,.;:]|$)',lambda m:join(m.group(1),m.group(2)),t)
        t=re.sub(r'ை (?=சமன்பாடு)','ைச் ',t)
    return tidy(t)
def stop(t,go=False):return t if re.search(r'[.!?]$',t) else t.rstrip(':;,')+(',' if go else '.')       # go: an equation follows, so no full stop
def build(q,fix):
    R={};TWIN.clear();ab=set()
    for st in q:
        for x in st['a']:
            z=' '.join(e[1] for e in x['eq']) if x.get('eq') else x.get('box') or ' '.join(re.findall(r'\$([^$]+)\$',x.get('en') or ''))
            z=re.sub(r'"[^"]*"|\\[A-Za-z]|sin|cos|tan|[_^](\{[^}]*\}|.)|[A-Za-z]{4,}','',z);ab|=set(re.findall(r'[A-Za-z]',re.sub(r'd(?=[A-Za-z])','',z)))
    TWIN.update(c for c in ab if c.islower() and c.upper() in ab)
    if '_{II}' in json.dumps(q):TWIN.add('II')
    for L,lg in enumerate(('en','ta')):
        F=fix.get(lg,{});T=[]
        for k,st in enumerate(q):
            h=F.get('%d.0'%(k+1),stop(words(st['n'][lg],L)));t=h;ln=0
            for x,nx in zip(st['a'],st['a'][1:]+[{}]):
                ln+=1;go=bool(nx.get('eq') or nx.get('box'));key='%d.%d'%(k+1,ln)
                if key in F:
                    if F[key]:t+=' '+(F[key] if F[key].startswith('{') else '{%g}'%round(x['eq'][0][0] if x.get('eq') else x['at'],1)+F[key])
                    continue
                if x.get('eq'):
                    e='';seg=0;g=False;pv=''
                    for a,s,*_ in x['eq']:
                        w=M(s,L,g,pv);lp=pv[-1:];pv+=s
                        if re.match(r'(\\[pb]\{|\()',s) and lp and lp not in '=+-−×⇒∝±≈><.·,' and w and not re.match('into|இன்டூ',w):w=(('of ','') if re.search(r'(sin|cos|tan)(\^\{[-−]1\})?$',pv[:-len(s)]) else ('into, ','இன்டூ, '))[L]+w
                        if g and w and s[0] not in '=+-−×⇒∝±≈><.·,' and not e.endswith('. '):e=e.rstrip(' ,')+', '
                        g=GRP
                        if s[0]=='"' and ('|' in s or '=' in s):e=e.rstrip(' ,')+(', ' if e else '');seg=0
                        if not w:
                            if s.strip()==',':e=e.rstrip(' ,')+'. ';seg=0
                            continue
                        if e and ((s in('=','∝') and seg>=3) or (s in('+','-','−') and seg>=5)):e=e.rstrip()+', ';seg=0
                        if s=='⇒':e=e.rstrip(' ,.')+'. ';w=w.lstrip('. ');seg=-1
                        e+='{%g}'%round(a,1)+w+(', ' if re.search(r'\\I\{[^{}]*\}\{[^{}]*\}$',s) and not w.endswith('of') else ' ');seg+=len(w.split())
                    e=stop(tidy(e))
                    if x.get('no'):e+=' {%g}'%round(x['eq'][-1][0]+.4,1)+(('This is equation %s.'%num(str(x['no']),0)) if L==0 else 'இது சமன்பாடு %s.'%num(str(x['no']),1))
                    t+=' '+e
                elif x.get('box'):t+=' {%g}'%round(x['at'],1)+stop(M(x['box'],L))
                else:
                    y=stop(words(x[lg],L),go);z=re.match(re.escape(h.rstrip('.'))+r'\s*:\s*',y,re.I)
                    if ln==1 and z:y=y[z.end():];y=y[:1].upper()+y[1:]
                    t+=' {%g}'%round(x['at'],1)+y
            if L:t=re.sub(r'(?<!புள்ளி )(?<!\S)ஒன்று (?=(?:%s)(?![\u0b80-\u0bff]))'%'|'.join(sorted({v[1].split()[0] for v in U1.values()},key=len,reverse=True)),'ஒரு ',t);t=re.sub(r'(?<=[A-Z])(?=[\u0b80-\u0bff])','-',t)
            T.append(re.sub(r'\}\s+','}',re.sub(r'\s+',' ',t)))
        R[lg]=T
    return R
if __name__=='__main__':
    u=sys.argv[1];only=sys.argv[2].split(',') if len(sys.argv)>2 else None
    S=json.loads(subprocess.run(['node','-e',JS,R,u],capture_output=True,text=True,check=True).stdout)
    fx=json.load(open(os.path.join(VD,'say.json'),encoding='utf8')) if os.path.exists(os.path.join(VD,'say.json')) else {};tot=0
    for id in sorted(S,key=lambda x:int(x.split('q')[1])):
        if only and id.split('-')[1] not in only:continue
        f=os.path.join(VD,id+'.json')
        if os.path.exists(f) and json.load(open(f,encoding='utf8')).keys()&{'hand','made'}:continue
        bad.clear();r=build(S[id],fx.get(id,{}));n=[sum(len(re.sub(r'\{[^}]*\}','',t)) for t in r[l]) for l in('en','ta')];tot+=sum(n)
        json.dump({'id':id,'voice':{'en':'Sudhavalli English','ta':'Sudhavalli'},'model':'Eleven v4','en':r['en'],'ta':r['ta']},open(f,'w',encoding='utf8'),ensure_ascii=False,indent=1)
        print(id,'steps',len(r['en']),'letters',n,*('\n   ?? '+b for b in dict.fromkeys(bad)))
    print('letters in all:',tot)
