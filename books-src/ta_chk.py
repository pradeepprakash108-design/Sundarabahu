"""python3 ta_chk.py t01a -> Latin words still in the Tamil book"""
import sys,re,importlib,html,lib
importlib.import_module(sys.argv[1])
x=html.unescape(re.sub(r'<[^>]+>',' ',' '.join(lib.B)+' '.join(lib.mm(a) for _,a in lib.ANS)))
ok=set('sin cos tan cm mm nm km kg pF nF μF nC μC pC mC mJ kV MV SI HCl NaCl dA dx dq dV dW dr qE mg eE max ext int NH CO Na Cl amber spark plug lift microwave oven dielectric mgh EA QV CV pE ne ER Ed Ad qV'.split())
w={}
for m in re.findall(r'[A-Za-z]{2,}',x):
    if m not in ok:w[m]=w.get(m,0)+1
print(sys.argv[1],len(lib.B),'blocks',w)
