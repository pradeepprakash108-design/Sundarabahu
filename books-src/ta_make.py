"""python3 ta_make.py 01 a  -> writes t01a.py from u01a.py and ta/t01a_*.txt; checks numbers and formulas against the English book"""
import sys,glob,re,ast
from tr_get import items
n,l=sys.argv[1:3];mod=f'u{n}{l}';src,it=items(mod)
D={}
for f in sorted(glob.glob(f'ta/t{n}{l}*.txt')):
    for r in open(f,encoding='utf8').read().split('\n'):
        if r.strip():
            k,v=r.split('|',1);k=int(k);assert k not in D,('twice',k);D[k]=v
TL=dict(zip('abcde','அஆஇஈஉ'))
part=lambda s:re.sub(r'(?<![A-Za-z}\d])\(([a-e])\)',lambda m:'('+TL[m[1]]+')',s)
rep={};miss=[];warn=[]
num=lambda s:sorted(re.findall(r'\d+(?:\.\d+)?',re.sub(r'(?<=\d) (?=\d{3}\b)','',s)))
sy=lambda s:sorted(re.findall(r'\\v\{[^}]*\}|⟨[^⟩ ]{1,14}¦[^⟩ ]{1,14}⟩|[A-Za-zεστλχΦΔ]_(?:\{\d+\}|\w)',s))
for i,(a,b,c,d,s) in enumerate(it):
    if s.startswith('<g') or D.get(i)=='=':
        v=part(s) if D.get(i)=='=' else s
    elif i not in D:miss.append((i,s[:60]));continue
    else:
        v=D[i]
        x,y=num(s),num(v)
        if x!=y:warn.append((i,'NUM',[q for q in x if x.count(q)>y.count(q)],[q for q in y if y.count(q)>x.count(q)],s[:70]))
        x,y=sy(s),sy(v)
        if x!=y:warn.append((i,'SYM',[q for q in x if x.count(q)>y.count(q)],[q for q in y if y.count(q)>x.count(q)],s[:70]))
        if v.count('**')%2 or any(v.count(p)!=v.count(q) for p,q in('{}','⟨⟩','()','“”')):warn.append((i,'PAIR',v[:80]))
        if v.count('**')!=s.count('**'):warn.append((i,'BOLD',s[:60]))
    rep[(a,b)]=(c,d,v)
# plain formula strings: only the part letters change; the options of an MC keep a, b, c, d
tree=ast.parse(src);skip=set()
for q in ast.walk(tree):
    if isinstance(q,ast.JoinedStr) or (isinstance(q,ast.Call) and getattr(q.func,'id','') in('MC','R')):
        for c in ast.walk(q):skip.add(id(c))
for q in ast.walk(tree):
    if isinstance(q,ast.Constant) and isinstance(q.value,str) and id(q) not in skip and (q.lineno,q.col_offset) not in rep and part(q.value)!=q.value:
        rep[(q.lineno,q.col_offset)]=(q.end_lineno,q.end_col_offset,part(q.value))
SUB={'Q_{enclosed}':'Q_{உள்}','E_{ax}':'E_{அச்சு}','E_{eq}':'E_{நடுவரை}','V_{ax}':'V_{அச்சு}'}
for q in ast.walk(tree):
    if isinstance(q,ast.Constant) and isinstance(q.value,str):
        k=(q.lineno,q.col_offset);c,d,v=rep.get(k,(q.end_lineno,q.end_col_offset,q.value));w=v
        for x,y in SUB.items():w=w.replace(x,y)
        if w!=q.value and (w!=v or k in rep):rep[k]=(c,d,w)
    if isinstance(q,ast.Call) and getattr(q.func,'id','')=='MC':
        for o in q.args[1].elts if isinstance(q.args[1],ast.List) else []:
            if o.value=='none':rep[(o.lineno,o.col_offset)]=(o.end_lineno,o.end_col_offset,'எந்தத் திசையிலும் இல்லை' if 'A_1' in q.args[0].value or 'B_1' in q.args[1].elts[1].value else 'எதுவுமில்லை')
L=[x.encode() for x in src.split('\n')]
for (a,b),(c,d,v) in sorted(rep.items(),reverse=True):
    assert a==c,(a,c);L[a-1]=L[a-1][:b]+repr(v).encode()+L[a-1][d:]
o=b'\n'.join(L).decode();o=o.replace('from lib import *',"from lib import *\nLANG[0]='ta'",1)
o='\n'.join(x for x in o.split('\n') if not x.startswith('# ------'))
open(f't{n}{l}.py','w',encoding='utf8').write(o)
print('strings',len(it),'missing',len(miss),miss[:10]);[print(*w) for w in warn]
