"""Add (or refresh) the Story books section in index.html and student.html.  python3 integ_books.py file..."""
import sys,re,os
js=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'reader.js'),encoding='utf8').read()
CARD='<div class="hm-card" style="--k:#A63446"><i>&#128214;</i><h4>Story books</h4><p>Physics that reads like a story, in three books for each lesson: the lesson, play with it, and NEET and JEE. Every question has its answer. Read on the phone or download to print.</p><div class="ft"><button type="button" data-go="teach:books">Open the books</button></div></div>\n      '
def one(s,a,b,n=1):
    if b in s:return s
    assert s.count(a)>=1,a[:80]
    return s.replace(a,b) if n==0 else s.replace(a,b,n)
for f in sys.argv[1:]:
    s=open(f,encoding='utf8').read()
    s=one(s,'<button data-v="bres" aria-pressed="false">Book resources</button>','<button data-v="books" aria-pressed="false">Story books</button><button data-v="bres" aria-pressed="false">Book resources</button>')
    s=one(s,'  <div id="teach-prac" class="tab" style="padding-top:0" hidden></div>','  <div id="teach-books" class="tab" style="padding-top:0" hidden></div>\n  <div id="teach-prac" class="tab" style="padding-top:0" hidden></div>')
    s=one(s,"v==='prac'||v==='vr');\n","v==='prac'||v==='vr'||v==='books');\n  $('#teach-books').hidden=v!=='books';\n  if(v==='books'&&window.bkOpen)window.bkOpen();\n")
    s=one(s,"b.dataset.v!=='prac'&&b.dataset.v!=='vr')b.hidden=true","b.dataset.v!=='prac'&&b.dataset.v!=='books'&&b.dataset.v!=='vr')b.hidden=true",0)
    if 'id="home"' in s and 'data-go="teach:books"' not in s:
        a='<div class="hm-card" style="--k:#2F7A78">';assert s.count(a)==1;s=s.replace(a,CARD+a)
    s=re.sub(r'\n?<script id="bkjs">.*?</script>\n?','',s,flags=re.S)
    s=s.rstrip('\n')+'\n<script id="bkjs">\n'+js+'</script>\n'
    open(f,'w',encoding='utf8').write(s);print(f,len(s.encode()))
