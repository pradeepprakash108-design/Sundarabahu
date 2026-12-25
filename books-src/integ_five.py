"""Add (or refresh) the "5-mark animations" section.  python3 integ_five.py public/index.html
The player is public/books/five/player.js; each question is public/books/five/uNN-qN.js and one line in index.json.
Until the voice sample is approved, public/student.html calls FM.mount(h,{voice:false}): no voice in the student app."""
import sys,re
JS='''(function(){
  var up=null;
  function see(){var h=document.getElementById('fvHost'),y=h.getBoundingClientRect().top;if(window.innerWidth<761&&y>120)window.scrollTo({top:window.scrollY+y-8,behavior:'smooth'})}
  window.fvOpen=function(){
    setTimeout(see,120);if(up)return;var h=document.getElementById('fvHost');h.textContent='Opening…';
    var s=document.createElement('script');s.src='/books/five/player.js';
    s.onload=function(){h.textContent='';up=FM.mount(h)};
    s.onerror=function(){s.remove();h.textContent='This could not be opened. Please check the internet connection and tap 5-mark animations again.'};
    document.head.appendChild(s);
  };
})();
'''
CSS='<style id="fvcss">@media(max-width:760px){#fvHost{--fv-b:calc(66px + env(safe-area-inset-bottom,0px))}#mainSeg button{flex:1 1 23%}}</style>\n'
def one(s,a,b,n=1):
    if b in s:return s
    assert s.count(a)>=1,a[:80]
    return s.replace(a,b) if n==0 else s.replace(a,b,n)
for f in sys.argv[1:]:
    s=open(f,encoding='utf8').read()
    b='<button data-v="books" aria-pressed="false">Story books</button>'
    s=one(s,b,b+'<button data-v="five" aria-pressed="false">5-mark animations</button>')
    d='  <div id="teach-books" class="tab" style="padding-top:0" hidden></div>\n'
    s=one(s,d,d+'  <div id="teach-five" class="tab" style="padding-top:12px" hidden><div id="fvHost"></div></div>\n')
    s=one(s,"v==='vr'||v==='books');\n  $('#teach-books').hidden=v!=='books';\n","v==='vr'||v==='books'||v==='five');\n  $('#teach-five').hidden=v!=='five';\n  if(v==='five'&&window.fvOpen)window.fvOpen();\n  $('#teach-books').hidden=v!=='books';\n")
    o="if(b.dataset.v!=='book'&&b.dataset.v!=='exam'";s=one(s,o,"if(b.dataset.v!=='book'&&b.dataset.v!=='five'&&b.dataset.v!=='exam'")
    o="if(b.dataset.v!=='exam'&&b.dataset.v!=='optics'";s=one(s,o,"if(b.dataset.v!=='exam'&&b.dataset.v!=='five'&&b.dataset.v!=='optics'")
    s=re.sub(r'<style id="fvcss">.*?</style>\n','',s,flags=re.S)
    s=re.sub(r'\n?<script id="fvjs">.*?</script>\n?','\n',s,flags=re.S)
    s=s.rstrip('\n')+'\n'+CSS+'<script id="fvjs">\n'+JS+'</script>\n'
    open(f,'w',encoding='utf8').write(s);print(f,len(s.encode()))
