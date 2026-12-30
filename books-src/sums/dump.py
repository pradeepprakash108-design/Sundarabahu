import sys,json;sys.path.insert(0,'/tmp');from s9 import run;from tp import hook,opn
def f(pg):
    hook(pg)
    for lang in('en','ta'):
        opn(pg,'admin',lang)
        for k in('qb','top'):
            d=pg.evaluate("""(k)=>{var O=[];['o',2,3,5].forEach(p=>{if(k=='qb'&&p=='o')return;window.__X.list(k,p,0).forEach(q=>{var c={};for(var i in q){if(typeof q[i]!=='function')c[i]=q[i]}c.part=p;O.push(c)})});return JSON.stringify(O)}""",k)
            L=json.loads(d);json.dump(L,open('/tmp/q2/%s-%s.json'%(k,lang),'w'),ensure_ascii=False,indent=0)
            print(lang,k,len(L))
        # whole pool with refs
        d=pg.evaluate("""()=>{var O=[];['o',2,3,5].forEach(p=>{(window.__X.data()[p]||[]).forEach(q=>{var c={};for(var i in q){if(typeof q[i]!=='function')c[i]=q[i]}c.part=p;O.push(c)})});return JSON.stringify(O)}""")
        L=json.loads(d);json.dump(L,open('/tmp/q2/all-%s.json'%lang,'w'),ensure_ascii=False,indent=0);print(lang,'all',len(L))
run(f)
