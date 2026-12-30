/* cards with the answers of the 1 mark questions and of the sums, in the look of the printed notes */
(function(){
function el(c,h){var e=document.createElement('div');e.className=c;if(h!=null)e.innerHTML=h;return e}
function H(s){return SBT.html(s)}
var PT={r:['62','M0 62L16 54L36 98L61 0'],p:['34','M30 1Q6 22 6 50Q6 78 30 99'],c:['34','M4 1Q28 22 28 50Q28 78 4 99'],s:['34','M30 1H10V99H30'],t:['34','M4 1H24V99H4']};
function sv(k){return '<svg viewBox="0 0 '+PT[k][0]+' 100" preserveAspectRatio="none"><path d="'+PT[k][1]+'" fill="none" stroke="#000" vector-effect="non-scaling-stroke" style="stroke-width:1.3px"/></svg>'}
window.cards=function(host,items,css,ta){
  var S=host.attachShadow({mode:'open'}),st=document.createElement('style');st.textContent=css;S.append(st);var small=[];
  items.forEach(function(it){
    var c=el('card'),h=el('hq'),b=el('by');h.innerHTML='<b>'+it.no+'.</b> '+H(it.q)+' <span class="tm">'+it.n+'</span>';c.append(h);
    if(it.o){var L=Math.max.apply(null,it.o.map(function(x){return x.length})),n=L<13?4:L<30?2:1,o=el('ops n'+n);it.o.forEach(function(x,j){o.append(el('op','<b>'+SBT.lab(j,ta)+'</b> '+H(x)))});b.append(o);
      b.append(el('an',(ta?'விடை: ':'Answer: ')+SBT.lab(it.a,ta)+' '+H(it.o[it.a])))}
    (it.i||[]).forEach(function(x){b.append(el('nt',H(x)))});
    (it.b||[]).forEach(function(cols){if(!cols[0].length)return;var g=el('bd'+(cols.length>1?' two':''));cols.forEach(function(q){var k=el('cl');q.forEach(function(r){if(r[0]==='h'){k.append(el('hd','<span class="z">'+H(r[1])+'</span>'));return}
      k.append(el('a','<span class="z">'+(r[1]?H(r[1]):'')+'</span>'),el('e','<span class="z">'+r[2]+'</span>'),el('b','<span class="z">'+H(r[3])+'</span>'))});g.append(k)});b.append(g)});
    (it.c||[]).forEach(function(x){b.append(el('nt',H(x)))});
    c.append(b);S.append(c);
    c.querySelectorAll('.fms').forEach(function(x){x.innerHTML=sv('r')});c.querySelectorAll('.fmp').forEach(function(x){var q=x.classList.contains('sq'),z=x.classList.contains('c');x.innerHTML=sv(q?(z?'t':'s'):(z?'c':'p'))});
    var t=document.createElement('div');t.style.height='var(--L)';b.append(t);var u=t.getBoundingClientRect().height;t.remove();
    c.querySelectorAll('.cl').forEach(function(q){var av=q.getBoundingClientRect().right-6;q.querySelectorAll('.b>.z').forEach(function(z){var w=z.getBoundingClientRect().width,m=av-z.getBoundingClientRect().left;if(w>m){z.style.fontSize=(m/w*.985).toFixed(3)+'em';small.push(+(m/w).toFixed(2))}});
      var k=[].slice.call(q.children),i=0;while(i<k.length){if(k[i].classList.contains('hd')){k[i].style.height=u+'px';i++;continue}var z=Math.max(k[i].firstChild.getBoundingClientRect().height,k[i+2].firstChild.getBoundingClientRect().height),n=Math.max(1,Math.ceil(z/u-.22));for(var j=0;j<3;j++)k[i+j].style.height=n*u+'px';i+=3}});
    b.querySelectorAll('.nt,.an,.ops').forEach(function(e){e.style.height=Math.max(1,Math.ceil(e.getBoundingClientRect().height/u-.12))*u+'px'})});
  return small}
})();
