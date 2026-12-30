"""reads sums.dat -> list of sums; checks the rows (count, arithmetic)"""
import re,math,sys
REL='=≈∝≤'
def load(f='/tmp/q2/sums.dat'):
    S=[];s=None
    for ln in open(f,encoding='utf-8'):
        l=ln.rstrip('\n')
        if not l.strip() or l[0]=='#':continue
        if l[0]=='@':
            p=l[1:].split();s=dict(ids=p[:-2],m=int(p[-2]),u=int(p[-1]),i=[],c=[],b=[[[]]],qe=None,qt=None);S.append(s);continue
        m=re.match(r'(qe|qt|i|c|h):(.*)$',l)
        if m:
            k,v=m.groups()
            if k in('qe','qt'):s[k]=v
            elif k=='h':a,b=v.split('|');s['b'][-1][-1].append(['h',a,b])
            else:a,b=v.split('|');s[k].append([a,b])
        elif l=='/':s['b'][-1].append([])
        elif l=='//':s['b'].append([[]])
        else:
            d=0;x=None
            for j,c in enumerate(l):
                if c in '([{':d+=1
                elif c in ')]}':d-=1
                elif c in REL and d==0:x=j;break
            assert x is not None,l
            s['b'][-1][-1].append(['r',l[:x].strip(),l[x],l[x+1:].strip()])
    return S
SUP='⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺';NOR='0123456789-+'
UN={'pF':1e-12,'MV':1e6,'MHz':1e6,'mV':1e-3,'nm':1e-9,'fm':1e-15,'kJ':1e3,'pC':1e-12,'μA':1e-6,'mA':1e-3,'cm':1e-2,'eV':1.6e-19,'MeV':1.6e-13,'MeV J':1}
def val(r):
    r=re.sub(r'\{[^{}¦]*¦[^{}]*\}','',r);f=1
    m=re.search(r' ((?:[A-Za-zΩμÅ°]+(?:[⁻⁰-⁹¹²³]*)?)(?: [A-Za-zΩμ]+[⁻⁰-⁹¹²³]*)*)$',r.strip());
    if m:
        u=m.group(1);r=r.strip()[:m.start()]
        if u in UN:f=UN[u]
    r=re.sub(r'²⁰⁰|(?<=\d) MeV','',r)
    r=re.sub('['+SUP+']+',lambda m:'**('+''.join(NOR[SUP.index(c)] for c in m.group(0))+')',r)
    r=re.sub(r'\^\{([^}]*)\}',r'**(\1)',r)
    r=r.replace('×','*').replace('−','-').replace('[','(').replace(']',')').replace('π','PI').replace('√','sqrt')
    r=re.sub(r'(sin|cos|tan)⁻¹','a\\1',r)
    r=re.sub(r'tan\*\*\(-1\)','atand',r)
    r=re.sub(r'(sin|cos|tan)([\d.]+)°',r'\1d(\2)',r)
    if '°' in r:r=re.sub(r'(sin|cos|tan)\(',r'\1d(',r).replace('°','')
    if re.search(r'[A-Za-zα-ωΑ-Ω_{}₀-₉∞]',re.sub(r'(a?sind|cosd|atand|tand|sind|sin|cos|tan|sqrt|ln|PI)','',r)):return None
    r=re.sub(r'(?<=[\d)]) *(?=(?:\(|sqrt|PI|sin|cos|ln))','*',r);r=re.sub(r'\) *(?=\d)',')*',r);r=re.sub(r'PI *(?=[(\d])','PI*',r);r=re.sub(r'(\d) +(\d)',r'\1*\2',r)
    d=lambda g:lambda x:g(math.radians(x))
    try:return f*eval(r,{'PI':math.pi,'sqrt':math.sqrt,'sin':math.sin,'cos':math.cos,'sind':d(math.sin),'cosd':d(math.cos),'tand':d(math.tan),'atand':lambda x:math.degrees(math.atan(x)),'ln':math.log})
    except Exception as e:return ('ERR',r,str(e))
if __name__=='__main__':
    S=load();print(len(S),'sums',{m:sum(s['m']==m for s in S) for m in(2,3,5)});nr=nc=0
    for s in S:
        t=sum(1 for b in s['b'] for c in b for r in c if r[0]=='r');cols=[sum(r[0]=='r' for r in c) for b in s['b'] for c in b]
        if max(cols)>5 or (t<=5 and len(cols)>1) or (t>5 and len(cols)<2):print('ROWS',s['ids'][0],t,cols)
        for b in s['b']:
            for c in b:
                p=None
                for r in c:
                    if r[0]!='r':p=None;continue
                    v=val(r[3]);nr+=1
                    if isinstance(v,tuple):print('?',s['ids'][0],r,v);v=None
                    if r[1]:p=v;continue
                    if p is not None and v is not None:
                        nc+=1
                        if abs(p-v)>.006*max(abs(p),abs(v)):print('DIFF',s['ids'][0],r[3],p,v)
                    if v is not None:p=v
    print(nr,'rows',nc,'compared')
