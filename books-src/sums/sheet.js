/* DATA:{ta,items:[...]} -> pages */
(function(){
var T=DATA.ta,F=document.getElementById('flow'),D=document;
function el(c,h){var e=D.createElement('div');e.className=c;if(h!=null)e.innerHTML=h;return e}
function H(s){return SBT.html(s)}
function bdy(it,w){
  (it.i||[]).forEach(function(x){w.append(el('nt',H(x)))});
  (it.b||[]).forEach(function(cols){var g=el('bd'+(cols.length>1?' two':''));
    cols.forEach(function(c){var k=el('cl');c.forEach(function(r){if(r[0]==='h'){k.append(el('hd','<span class="z">'+H(r[1])+'</span>'));return}
      k.append(el('a','<span class="z">'+(r[1]?H(r[1]):'')+'</span>'),el('e','<span class="z">'+r[2].replace('<','&lt;')+'</span>'),el('b','<span class="z">'+H(r[3])+'</span>'))});g.append(k)});w.append(g)});
  (it.c||[]).forEach(function(x){w.append(el('nt',H(x)))})}
function mk(it){
  var w=el('bk '+(it.t||''));
  if(it.t==='tt'||it.t==='mk')w.className='bk '+it.t,w.innerHTML=H(it.s);
  else if(it.t==='ls')w.innerHTML='<span>'+H(it.s)+'</span>';
  else if(it.t==='gp')w.append(el('gp'));
  else{w.append(el('no',it.no+'.'));w.append(el('q',H(it.q)+(it.n?' <span class="n">'+it.n+'</span>':'')));
    if(it.fig){var f=el('fig');f.innerHTML='<img src="'+it.fig+'">';if(it.fh)f.style.height='calc(var(--L)*'+it.fh+')';w.append(f)}
    if(it.o){var o=el('ops');it.o.forEach(function(x,j){o.append(el('op'+(j===it.a?' y':''),'<b>'+SBT.lab(j,T)+'</b> '+H(x)))});w.append(o)}
    bdy(it,w);
    (it.ps||[]).forEach(function(x){w.append(el('ans',H(x)))})}
  return w}
var PT={r:['62','M0 62L16 54L36 98L61 0'],p:['34','M30 1Q6 22 6 50Q6 78 30 99'],c:['34','M4 1Q28 22 28 50Q28 78 4 99'],s:['34','M30 1H10V99H30'],t:['34','M4 1H24V99H4']};
function sv(k){return '<svg viewBox="0 0 '+PT[k][0]+' 100" preserveAspectRatio="none"><path d="'+PT[k][1]+'" fill="none" stroke="#000" vector-effect="non-scaling-stroke" style="stroke-width:1.4px"/></svg>'}
window.run=function(){
  var L=el('');L.style.cssText='height:calc(var(--L)*100);position:absolute';F.append(L);var u=L.getBoundingClientRect().height/100;L.remove();
  var B=DATA.items.map(function(it){var w=mk(it);w.it=it;w.querySelectorAll('.fms').forEach(function(x){x.innerHTML=sv('r')});w.querySelectorAll('.fmp').forEach(function(x){var q=x.classList.contains('sq'),c=x.classList.contains('c');x.innerHTML=sv(q?(c?'t':'s'):(c?'c':'p'))});F.append(w);return w}),shr=[];
  function up(e,min){var h=e.getBoundingClientRect().height,n=Math.max(min||1,Math.ceil(h/u-.12));e.style.height=n*u+'px';return n}
  function fitz(z,av){var x=z.getBoundingClientRect().width;if(x>av){var f=av/x*.985;z.style.fontSize=f.toFixed(3)+'em';shr.push([+f.toFixed(2),z.textContent.slice(0,40)])}}
  B.forEach(function(w){
    w.querySelectorAll('.cl').forEach(function(c){
      var av=c.getBoundingClientRect().right-4;
      c.querySelectorAll('.b>.z').forEach(function(z){fitz(z,av-z.getBoundingClientRect().left)});
      c.querySelectorAll('.hd>.z').forEach(function(z){fitz(z,c.clientWidth-10)});
      var k=[].slice.call(c.children);
      for(var i=0;i<k.length;){if(k[i].classList.contains('hd')){k[i].style.height=u+'px';i++;continue}
        var h=Math.max(k[i].firstChild.getBoundingClientRect().height,k[i+2].firstChild.getBoundingClientRect().height),n=Math.max(1,Math.ceil(h/u-.22));
        for(var j=0;j<3;j++)k[i+j].style.height=n*u+'px';i+=3}});
    w.querySelectorAll('.q,.nt,.ans,.ops,.fig').forEach(function(e){up(e)});
    up(w)});
  /* pages */
  var N=39,pg=null,y=0,pages=[],i=0;
  function neu(){pg=el('pg');for(var k=1;k<=N;k++){var r=el('rl');r.style.top='calc(9mm + var(--L)*'+k+')';pg.append(r)}pg.inn=el('in');pg.append(pg.inn);D.body.append(pg);pages.push(pg);y=0}
  function lines(w){return Math.round(w.getBoundingClientRect().height/u)}
  neu();
  while(i<B.length){
    var g=[B[i]],k=i;while((B[k].it.t==='mk'||B[k].it.t==='ls'||B[k].it.t==='tt')&&k+1<B.length){k++;g.push(B[k]);}
    var h=g.reduce(function(s,w){return s+lines(w)},0);
    if(B[i].it.brk&&y)neu();
    if(y+h>N&&y)neu();
    if(!(y===0&&B[i].it.t==='gp'))g.forEach(function(w){w.style.position='absolute';w.style.top=y*u+'px';w.style.left=0;w.style.right=0;y+=lines(w);pg.inn.append(w);w.pn=pages.length});
    i=k+1}
  pages.forEach(function(p,j){p.append(el('pn',(j+1)+' / '+pages.length))});F.remove();
  return {pages:pages.length,small:shr.filter(function(x){return x[0]<.9}),over:[].slice.call(D.querySelectorAll('.bk')).filter(function(w){var r=w.closest('.pg').getBoundingClientRect(),b=w.getBoundingClientRect();return b.bottom>r.bottom-20||b.height>N*u+2||w.scrollWidth>w.clientWidth+2}).map(function(w){return w.textContent.slice(0,50)})}}
})();
