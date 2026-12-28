"""python3 pub.py 02 "Title A" "Title B" "Title C"  -> PDFs, app data and the lesson list entry.   01t = Tamil medium (sources t01a.py, made by ta_make.py)"""
import sys,json,subprocess,shutil,os,re
n=sys.argv[1];T=sys.argv[2:5];B='/home/claude/sundarabahu/public/books/';m=json.load(open(f'm{n}.json'));ta=n.endswith('t');n=n[:2];src='t' if ta else 'u'
run=lambda *a:subprocess.run(a,capture_output=True,text=True)
for l,t,h in zip('abc',T,(('சரிபார்த்துக்கொள்ளுங்கள்','சரிதானா?','எப்படிச் செய்தீர்கள்?') if ta else ('Check yourself','Shall we check?','How did you do?'))):
    out=f'{src.upper()}{n}{l}';r=run('python3','page.py',f'{src}{n}{l}',out,t,h);print([x for x in r.stdout.split('\n') if re.search('pages|WIDE|TALL|BIG|MN|ERR',x)],r.stderr[-300:] if r.returncode else '')
    shutil.copy(out+'.pdf',B+m['f']+f'-{l}.pdf')
    j=B+m['f']+f'-{l}.json';print(run('python3','export.py',f'{src}{n}{l}',j).stdout.strip().split('\n')[-1]);r=run('python3','crop.py',j);print(r.stdout.strip(),r.stderr[-200:] if r.returncode else '')
    d=json.load(open(j));k=len(d['secs']);assert k==len(m[l]),(l,k,len(m[l]),[s['t'] for s in d['secs']])
    s=json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('Every answer waits at the end.','Every answer is one tap away.').replace('All the answers wait on the last page.','Every answer is one tap away.').replace('எல்லா விடைகளும் கடைசிப் பக்கத்தில் காத்திருக்கின்றன.','எல்லா விடைகளும் ஒரே தொடுதலில் கிடைக்கும்.');open(j,'w').write(s)
na={l:len(m[l]) for l in 'abc'}
V=set(re.findall(r'"id":"(V\d-U\d\d-T\d\d)"',open('../app-src/index-main.js',encoding='utf8').read()))
for l in 'abc':
    for r in m[l]:
        for t in (r[1] if len(r)>1 else []):assert m['v']+t in V,t
        if l=='a':
            for q,z in zip(r[2:],'bc'):assert q<na[z],r
        elif len(r)>2:assert r[2]<na['a'],r
L=json.load(open('lessons.json'));L[('t' if ta else '')+str(int(n))]=m;json.dump(L,open('lessons.json','w'),ensure_ascii=False,separators=(',',':'));shutil.copy('lessons.json',B+'lessons.json');print('lessons',list(L))
