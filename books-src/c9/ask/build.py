"""Practice, answers, test and class plan of the 24 lessons with a short film: ask/uNN.txt -> public/books/c9/uNNd.js
   python3 books-src/c9/ask/build.py [u01 u02 ...]      stops when a topic of the book (topics.py) has no question or no answer

One line for each thing. Parts of a line are separated by |, parts of an equation by ~, a stacked fraction is {top¦bottom} in a sentence and top¦bottom in an equation.
T Units:1|Big and small lengths:0     topics of the practice, with the film part that explains them (0 = not in the film)
G ...|...                             what the student can do at the end (class plan)
p1 ...|...                            key points of film part 1 (class plan)
W ...|...   H ...|...                 work in groups, homework (class plan)
q0 C1,N2|question|right|wrong|wrong|why           quick question of topic 0. C1, S1, N1 = first topic in topics.py that is explained / only a little / not in the film
t0 C1|statement|T|why                 true (T) or false (F)
a0 N1|question    l0 C2|question      short answer, long answer; the lines below are the answer:
- a point with **bold** words
= m = ~ h¦H                           an equation
/ a | b                               a row of a table (the first row is the heading)
> a plain line, for a small heading or a balanced equation
x0 |title                             a practical of the laboratory; its lines are written like an answer
s0 C3|question                        a sum; then: g given|given   f formula   e step   r answer
"""
import json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__));P=os.path.abspath(H+'/../../../public/books/c9')+'/';sys.path.insert(0,H)
from topics import D as TOP
W=json.load(open(H+'/../film/words.json'))
js=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
sp=lambda s:[x.strip() for x in s.split('|')]
eq=lambda s:[x.strip() for x in s.split('~')]
def parts(u):
    import subprocess
    return json.loads(subprocess.run(['node','-e','console.log(JSON.stringify(require(process.argv[1])))',H+'/../film/parts.js'],capture_output=True,text=True,check=True).stdout)[u]['p']
def read(u):
    n=int(u[1:]);name,C,S,N=TOP[n];D=dict(no=n,topics=[],pt=[],qs=[],ask=[],long=[],sums=[],prac=[]);X={'G':[],'W':[],'H':[],'p':{}};seen={};cur=None;err=[]
    def tag(s,kind):
        for t in s.split(','):
            t=t.strip()
            if not t:continue
            if not re.fullmatch(r'[CSN]\d+',t) or int(t[1:])>len({'C':C,'S':S,'N':N}[t[0]]) or t[1:]=='0':err.append('no topic '+t);continue
            seen.setdefault(t,set()).add(kind)
    for i,l in enumerate(open(f'{H}/{u}.txt',encoding='utf8'),1):
        l=l.rstrip('\n')
        if not l.strip() or l.startswith('#'):continue
        try:
            if l[:2]=='T ':
                for x in sp(l[2:]):a,b=x.rsplit(':',1);D['topics'].append(a);D['pt'].append(int(b)-1)
            elif l[:2] in('G ','W ','H '):X[l[0]]+=sp(l[2:])
            elif re.match(r'p\d ',l):X['p'][int(l[1])]=sp(l[3:])
            elif re.match(r'[qtalsx]\d ',l):
                k=int(l[1]);a=sp(l[3:]);kind=l[0];tag(a[0],'q' if kind in'qt' else 'a')
                if k>=len(D['topics']):err.append(f'line {i}: topic {k}')
                if kind=='q':
                    if len(a) not in(5,6,7):err.append(f'line {i}: {len(a)} parts')
                    o=a[2:-1]
                    if len(set(o))<len(o):err.append(f'line {i}: same option twice')
                    D['qs'].append(dict(k=k,q=a[1],o=o,w=a[-1]))
                elif kind=='t':
                    if len(a)!=4 or a[2] not in'TF':err.append(f'line {i}: true/false')
                    D['qs'].append(dict(k=k,q=a[1],tf=a[2]=='T',w=a[3]))
                elif kind=='s':cur=dict(k=k,q=a[1],g=[],f=[],s=[],a='');D['sums'].append(cur)
                else:
                    if len(a)!=2:err.append(f'line {i}: | in the question')
                    cur=dict(k=k,q=a[1],z=[]);D[{'a':'ask','l':'long','x':'prac'}[kind]].append(cur)
            elif l[:2]=='g ':cur['g']+=sp(l[2:])
            elif l[:2]=='f ':cur['f'].append(eq(l[2:]))
            elif l[:2]=='e ':cur['s'].append(eq(l[2:]))
            elif l[:2]=='r ':cur['a']=l[2:].strip()
            elif l[:2] in('- ','= ','/ ','> '):
                t=l[0];v=l[2:].strip();v=eq(v) if t=='=' else sp(v) if t=='/' else v
                if not cur['z'] or cur['z'][-1][0]!=t:cur['z'].append([t,[]])
                cur['z'][-1][1].append(v)
            else:err.append(f'line {i}: {l[:60]}')
        except Exception as e:err.append(f'line {i}: {e!r}: {l[:80]}')
    for x in D['ask']+D['long']+D['prac']:
        if not x['z']:err.append('no answer: '+x['q'])
        for t,v in x['z']:
            if t=='/' and len({len(r) for r in v})>1:err.append('table: '+x['q'])
    for x in D['sums']:
        if not(x['g'] and x['f'] and x['s'] and x['a']):err.append('sum: '+x['q'])
    for i,t in enumerate(D['topics']):
        if sum(q['k']==i for q in D['qs'])<2:err.append('topic with less than 2 quick questions: '+t)
    if len(D['qs'])<12:err.append('less than 12 quick questions')
    q=[x['q'] for x in D['qs']+D['ask']+D['long']+D['sums']]
    err+=['asked twice: '+x for x in set(q) if q.count(x)>1]
    for c,L in(('C',C),('S',S),('N',N)):
        for i,t in enumerate(L,1):
            h=seen.get(f'{c}{i}',set())
            if c=='C' and not h or c!='C' and h!={'q','a'}:err.append(f'{c}{i} {t}: '+('nothing' if not h else 'only '+('questions' if 'q' in h else 'answers')))
    txt=js(D)
    for w in('TextBook','textbook','Tamil Nadu State','page no','the book'):
        if w.lower() in txt.lower():err.append('word: '+w)
    # class plan
    pp=parts(u);F=len(pp);say=[x[1] for x in pp]
    if sorted(X['p'])!=list(range(1,F+1)):err.append(f'key points: {sorted(X["p"])} but {F} parts')
    if not(X['G'] and X['W'] and X['H']):err.append('G, W or H is missing')
    if not err:
        rest=S and [] or [];new=[t[0].upper()+t[1:] for t in N]
        pl=[dict(h=name,sub='Class 9 Science',pic=[0,min(1,say[0]-1)],l=[p[2] for p in pp][:3])]
        pl.append(dict(h='By the end of the lesson',pre='I can...',l=X['G']))
        per=[];i=0;k=1
        while i<F:
            j=min(F,i+(2 if F>3 else 1));per.append([str(k),'; '.join([pp[a][0] for a in range(i,j)]),'Film '+('part %d'%(i+1) if j-i==1 else 'parts %d and %d'%(i+1,j))+', short answers']);i=j;k+=1
        if N:per.append([str(k),'Topics that are not in the film','Short answers, read and explain']);k+=1
        for x in D['prac']:per.append([str(k),x['q'],'Practical']);k+=1
        per.append([str(k),'Revision',('Long answers, sums' if D['sums'] else 'Long answers')+' and the test']);pl.append(dict(h='Our plan',tb=[['Period','We learn','We do']]+per))
        for i,x in enumerate(pp):pl.append(dict(h=x[0],pic=[i,max(0,min(say[i]-1,say[i]//2))],l=X['p'][i+1]))
        for a in range(0,len(new),6):pl.append(dict(h='Also learn'+(' (more)' if a else ''),pre='These topics are not in the film. The answers are in Practise.',l=new[a:a+6]))
        qk=[next(q for q in D['qs'] if q['k']==i and 'o' in q and len(q['q'])<95) if any(q['k']==i and 'o' in q and len(q['q'])<95 for q in D['qs']) else None for i in range(len(D['topics']))];qk=[q for q in qk if q][:6]
        pl.append(dict(h='Quick questions',n=1,l=[q['q'] for q in qk],ans=[q['o'][0] for q in qk]))
        pl.append(dict(h='Work in groups',n=1,pre='4 students, 10 minutes',l=X['W']))
        pl.append(dict(h='Homework',n=1,l=X['H']));D['plan']=pl
    for e in err:print(u,e)
    return D,err,seen
if __name__=='__main__':
    us=sys.argv[1:] or sorted(f[:3] for f in os.listdir(H) if re.fullmatch(r'u\d\d\.txt',f));bad=0;tot=[0]*5
    for u in us:
        D,err,_=read(u);bad+=len(err);c=[len(D[k]) for k in('qs','ask','long','sums','prac')];tot=[a+b for a,b in zip(tot,c)]
        print(u,TOP[int(u[1:])][0],'| quick %d, short %d, long %d, sums %d, practicals %d'%tuple(c),'| NOT WRITTEN' if err else '')
        if err:continue
        n=D.pop('no')
        for k in('long','sums','prac'):
            if not D[k]:del D[k]
        open(P+u+'d.js','w',encoding='utf8').write('/* Class 9 Science, lesson %d: questions, answers, sums, class plan. Made by books-src/c9/ask/build.py from ask/%s.txt - change the text there. */\nObject.assign(window.C9.data.%s,%s);\n'%(n,u,u,js(D)))
    print('total quick %d, short %d, long %d, sums %d, practicals %d'%tuple(tot));sys.exit(1 if bad else 0)
