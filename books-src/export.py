"""Turn a book module into JSON for the in-app reader.  python3 export.py bookA out.json"""
import sys,re,json,importlib
import lib
MOD,OUT=sys.argv[1:3]
_mc=lib.MC
def MC(q,opts,ans,why,title=None):
    _mc(q,opts,ans,why,title)
    i=max(k for k,b in enumerate(lib.B) if b.startswith('<div class="b op'))
    lib.B[i]=lib.B[i].replace('<div class="b op',f'<div data-a="{ans}" class="b op',1)
lib.MC=MC
importlib.import_module(MOD)
secs=[]
for b in lib.B:
    if 'class="brk"' in b:continue
    cls=re.search(r'class="b ([^"]*)"',b)[1].split()
    if cls[0] in('h','title'):
        t=re.sub(r'<[^>]+>','',b[b.index('>')+1:])
        secs.append({'t':t,'b':[]})
    secs[-1]['b'].append(re.sub(r' data-keep=1','',b))
json.dump({'secs':secs,'ans':{n:lib.mm(a) for n,a in lib.ANS}},open(OUT,'w'),ensure_ascii=False)
print(MOD,len(secs),'sections',len(lib.ANS),'answers')
