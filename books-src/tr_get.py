"""python3 tr_get.py u01a [fullfrom]  -> numbered list of every worded string (figure code and formulas are left out)"""
import ast,re,sys
UNITS=set('cm mm nm km kg pF nF μF nC μC pC mC mJ kV MV kΩ sin cos tan log mg qE kx eV'.split())
def items(mod):
    src=open(mod+'.py',encoding='utf8').read();t=ast.parse(src);o=[]
    skip=set()
    for n in ast.walk(t):
        if isinstance(n,ast.JoinedStr):
            for c in ast.walk(n):skip.add(id(c))
    for n in ast.walk(t):
        if isinstance(n,ast.Constant) and isinstance(n.value,str) and id(n) not in skip:
            s=n.value
            if re.match(r'(#[0-9a-fA-F]{3,8}|rgba\(|rotate|M[\d{ -]|[\d. ]+$)',s) or s in('start','end','middle','none','title','subt'):continue
            w=[x for x in re.findall(r"[A-Za-z’']+",re.sub(r'\\[vhINb]\{|\\I|_\{[^}]*\}|\^\{[^}]*\}','',s)) if len(x)>1 and x not in UNITS]
            if w:o.append((n.lineno,n.col_offset,n.end_lineno,n.end_col_offset,s))
    o.sort();return src,o
if __name__=='__main__':
    src,o=items(sys.argv[1]);ln=int(sys.argv[2]) if len(sys.argv)>2 else 0;hi=int(sys.argv[3]) if len(sys.argv)>3 else 10**9
    for i,(a,b,c,d,s) in enumerate(o):
        if a>=hi:break
        print(f'{i}|'+(s if a>=ln else s[:34].replace('\n',' ')))
