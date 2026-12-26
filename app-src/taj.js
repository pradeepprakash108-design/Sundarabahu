(function(){
if(window.TA)return;
var TA=window.TA={S:{},reg:function(id,o){TA.S[id]=o},id:function(u,n){return 'V'+(u<=5?1:2)+'-U'+(u<10?'0':'')+u+'-T'+(n<10?'0':'')+n}};
var COL={pos:'#e5484d',neg:'#2f7fd8',ink:'#24323f',acc:'#d9941a',grn:'#2e9d5b',grey:'#8a97a3',pale:'#e9f1f7',wire:'#4a5a68',fld:'#8e44ad',org:'#ef7d22',bg:'#f6fafd',soft:'#cfe3f2',gold:'#f2b705'};
TA.COL=COL;
function clamp(x){return x<0?0:x>1?1:x}
function ease(x){x=clamp(x);return x*x*(3-2*x)}
function lang(){return (window.VL&&VL.lang)||'en'}
var FONT='"Noto Sans Tamil","Nirmala UI","Latha",system-ui,-apple-system,"Segoe UI",sans-serif';
function mkA(c){
  var a={c:c,COL:COL,t:0,step:0,starts:[0],dur:1,cache:{}};
  a.ease=ease;a.clamp=clamp;
  a.T=function(en,ta){return lang()==='ta'&&ta?ta:en};
  a.p=function(t0,t1){return ease((a.t-t0)/(t1-t0))};
  a.lin=function(t0,t1){return clamp((a.t-t0)/(t1-t0))};
  a.s=function(i){var s=a.starts[i],e=i+1<a.starts.length?a.starts[i+1]:a.dur;return ease((a.t-s)/(e-s))};
  a.r=function(i){var s=a.starts[i],e=i+1<a.starts.length?a.starts[i+1]:a.dur;return clamp((a.t-s)/(e-s))};
  a.lerp=function(x,y,k){return x+(y-x)*k};
  a.al=function(v){c.globalAlpha=clamp(v)};
  a.line=function(x1,y1,x2,y2,col,lw,dash){c.save();c.strokeStyle=col||COL.ink;c.lineWidth=lw||0.7;c.lineCap='round';if(dash)c.setLineDash(dash);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()};
  a.circ=function(x,y,r,fill,stroke,lw){c.beginPath();c.arc(x,y,Math.max(0.01,r),0,6.2832);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||0.7;c.stroke()}};
  a.rect=function(x,y,w,h,fill,stroke,lw,r){c.beginPath();if(r&&c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||0.7;c.stroke()}};
  a.poly=function(pts,fill,stroke,lw,close){c.beginPath();pts.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});if(close!==false)c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||0.7;c.lineJoin='round';c.stroke()}};
  a.text=function(s,x,y,col,size,al,bold){c.save();c.fillStyle=col||COL.ink;c.font=(bold?'700 ':'600 ')+(size||5)+'px '+FONT;c.textAlign=al||'center';c.textBaseline='middle';c.fillText(s,x,y);c.restore()};
  a.tag=function(s,x,y,col,size,bg){size=size||6.5;c.save();c.font='700 '+size+'px '+FONT;var w=c.measureText(s).width+4;c.restore();a.rect(x-w/2,y-size*0.8,w,size*1.6,bg||'rgba(255,255,255,0.92)',col||COL.ink,0.4,2);a.text(s,x,y,col,size,'center',true)};
  a.lbl=function(en,ta,x,y,col,size,al,bold){a.text(a.T(en,ta),x,y,col,size,al,bold)};
  a.arrow=function(x1,y1,x2,y2,col,lw,hd){var dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);if(L<0.3)return;lw=lw||1;hd=hd||Math.min(3.4,L*0.45);var ux=dx/L,uy=dy/L;c.save();c.strokeStyle=col||COL.ink;c.fillStyle=col||COL.ink;c.lineWidth=lw;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2-ux*hd*0.7,y2-uy*hd*0.7);c.stroke();c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-ux*hd-uy*hd*0.5,y2-uy*hd+ux*hd*0.5);c.lineTo(x2-ux*hd+uy*hd*0.5,y2-uy*hd-ux*hd*0.5);c.closePath();c.fill();c.restore()};
  a.charge=function(x,y,q,r,lab){r=r||4;var col=q>0?COL.pos:q<0?COL.neg:COL.grey;a.circ(x,y,r,col,'#fff',0.5);if(q!==0){c.save();c.strokeStyle='#fff';c.lineWidth=r*0.22;c.lineCap='round';c.beginPath();c.moveTo(x-r*0.5,y);c.lineTo(x+r*0.5,y);if(q>0){c.moveTo(x,y-r*0.5);c.lineTo(x,y+r*0.5)}c.stroke();c.restore()}if(lab)a.text(lab,x,y-r-3.2,col,4.6,'center',true)};
  a.e=function(x,y,r){r=r||1.5;a.circ(x,y,r,COL.neg,'#fff',0.3);a.line(x-r*0.55,y,x+r*0.55,y,'#fff',r*0.3)};
  a.p1=function(x,y,r){r=r||1.5;a.circ(x,y,r,COL.pos,'#fff',0.3);a.line(x-r*0.55,y,x+r*0.55,y,'#fff',r*0.3);a.line(x,y-r*0.55,x,y+r*0.55,'#fff',r*0.3)};
  a.at=function(pts,f){var n=pts.length-1,L=[],tot=0,i;for(i=0;i<n;i++){var d=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);L.push(d);tot+=d}var s=((f%1)+1)%1*tot;for(i=0;i<n;i++){if(s<=L[i]||i===n-1){var k=L[i]?Math.min(1,s/L[i]):0;return [pts[i][0]+(pts[i+1][0]-pts[i][0])*k,pts[i][1]+(pts[i+1][1]-pts[i][1])*k,pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]]}s-=L[i]}return pts[n]};
  a.flow=function(pts,n,spd,col,r,neg){for(var i=0;i<n;i++){var f=i/n+a.t*spd,p=a.at(pts,f);a.circ(p[0],p[1],r||1.1,col||COL.neg)}};
  a.wire=function(pts,col,lw){c.save();c.strokeStyle=col||COL.wire;c.lineWidth=lw||0.9;c.lineJoin='round';c.beginPath();pts.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.stroke();c.restore()};
  a.field=function(ch,x,y){var ex=0,ey=0;ch.forEach(function(q){var dx=x-q.x,dy=y-q.y,r2=dx*dx+dy*dy+0.01,r=Math.sqrt(r2),k=q.q/(r2*r);ex+=k*dx;ey+=k*dy});return [ex,ey]};
  a.trace=function(ch,x,y,dir,ds){var key=ch.map(function(q){return q.x+','+q.y+','+q.q}).join(';')+'|'+x+','+y+','+dir;if(a.cache[key])return a.cache[key];
    var pts=[[x,y]],i;ds=ds||0.9;for(i=0;i<420;i++){var f=a.field(ch,x,y),m=Math.hypot(f[0],f[1]);if(m<1e-9)break;var ux=dir*f[0]/m,uy=dir*f[1]/m;var mx=x+ux*ds/2,my=y+uy*ds/2,g=a.field(ch,mx,my),mm=Math.hypot(g[0],g[1]);if(mm<1e-9)break;x+=dir*g[0]/mm*ds;y+=dir*g[1]/mm*ds;pts.push([x,y]);if(x<-2||x>162||y<-2||y>92)break;if(ch.some(function(q){return Math.hypot(x-q.x,y-q.y)<3.2}))break}
    return a.cache[key]=pts};
  a.lines=function(ch,starts,f,col,lw){starts.forEach(function(s){var pts=a.trace(ch,s[0],s[1],s[2]);var n=Math.max(1,Math.floor((pts.length-1)*clamp(f)));c.save();c.strokeStyle=col||COL.fld;c.lineWidth=lw||0.6;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<=n;i++)c.lineTo(pts[i][0],pts[i][1]);c.stroke();var m=Math.floor(n/2);if(m>2&&f>0.4){var p=pts[m],q=pts[m+1]||p,d=Math.atan2(q[1]-p[1],q[0]-p[0])+(s[2]<0?3.1416:0);c.translate(p[0],p[1]);c.rotate(d);c.fillStyle=col||COL.fld;c.beginPath();c.moveTo(1.3,0);c.lineTo(-1.1,0.9);c.lineTo(-1.1,-0.9);c.fill()}c.restore()})};
  a.ring=function(x,y,r,n,dir,r0){var o=[];for(var i=0;i<n;i++){var th=6.2832*i/n+(r0||0);o.push([x+r*Math.cos(th),y+r*Math.sin(th),dir])}return o};
  a.bat=function(x,y,h){a.line(x,y-h*0.5,x,y+h*0.5,COL.gold,1.1);a.line(x+2.2,y-h*0.28,x+2.2,y+h*0.28,COL.gold,1.1)};
  a.plates=function(x,y,w,gap,col1,col2){a.rect(x,y,w,1.4,col1||COL.pos,null);a.rect(x,y+gap,w,1.4,col2||COL.neg,null)};
  a.vec=function(x1,y1,x2,y2,col,lab,lx,ly,lw){a.arrow(x1,y1,x2,y2,col,lw||1);if(lab)a.text(lab,x2+(lx||0),y2+(ly||-3.5),col,4.8,'center',true)};
  a.cap=function(i){return a.step===i};
  return a;
}
/* ---------- player ---------- */
var css=document.createElement('style');css.id='tacss';
css.textContent='#taPanel{margin:10px 0 14px;padding:12px 12px 10px;border-radius:20px;border:2px solid #CFE4F2;background:#fff;box-shadow:0 4px 14px rgba(30,100,160,.10)}#taPanel h3{margin:0 0 2px;font-size:1.08rem}#taPanel .tafig{font-size:.8rem;opacity:.75;margin:0 0 8px}#taWrap{position:relative;border-radius:16px;overflow:hidden;border:3px solid #7DB9E0;background:#f6fafd}#taWrap canvas{display:block;width:100%;height:auto}#taCap{margin:10px 0 6px;padding:10px 14px;border-left:5px solid #d9941a;background:#fff6dd;border-radius:6px;color:#3b2a00}#taCap .c1{font-size:1.12rem;font-weight:800;line-height:1.4}#taCap .c2{font-size:.92rem;opacity:.8;margin-top:3px;line-height:1.4}#taBar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:6px}#taBar button{min-height:42px;padding:0 14px;border-radius:999px;border:2px solid #7DB9E0;background:#fff;color:#1b4f72;font-weight:800;font-size:1rem;cursor:pointer}#taBar button.main{background:#1f78c1;color:#fff;border-color:#1f78c1}#taBar input[type=range]{flex:1;min-width:120px;accent-color:#1f78c1;height:28px}#taDots{display:flex;gap:6px;margin:6px 0 0;flex-wrap:wrap}#taDots i{width:11px;height:11px;border-radius:50%;background:#cfe3f2;display:block;cursor:pointer}#taDots i.on{background:#d9941a;transform:scale(1.3)}#taTry{font-weight:800;margin:6px 4px 0;font-size:.95rem;opacity:.8}';
document.head.appendChild(css);
var P=null;
function build(){
  var d=document.createElement('div');d.id='taPanel';
  d.innerHTML='<h3 id="taH"></h3><p class="tafig" id="taFig"></p><div id="taWrap"><canvas id="taCv" width="800" height="450"></canvas></div><div id="taCap"><div class="c1"></div><div class="c2"></div></div><div id="taBar"><button type="button" id="taPrev" aria-label="Previous step">◀</button><button type="button" class="main" id="taPlay"></button><button type="button" id="taNext" aria-label="Next step">▶</button><button type="button" id="taRe">↺</button><input type="range" id="taSl" min="0" max="1000" value="0" aria-label="Animation time"></div><div id="taDots"></div>';
  return d;
}
function Player(){
  var el=build(),cv=el.querySelector('#taCv'),c=cv.getContext('2d'),a=mkA(c),sc=null,playing=true,t=0,hold=0,raf=0,last=0,vis=false,W=0,dpr=1;
  var Hh=el.querySelector('#taH'),Fg=el.querySelector('#taFig'),c1=el.querySelector('#taCap .c1'),c2=el.querySelector('#taCap .c2'),pl=el.querySelector('#taPlay'),sl=el.querySelector('#taSl'),dots=el.querySelector('#taDots');
  function L(en,ta){return lang()==='ta'&&ta?ta:en}
  function labels(){pl.textContent=playing?L('⏸ Pause','⏸ நிறுத்து'):L('▶ Play','▶ இயக்கு')}
  function size(){var w=Math.max(260,Math.min(900,el.clientWidth-30));if(w===W)return;W=w;dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*dpr);cv.height=Math.round(w*9/16*dpr)}
  function stepAt(tt){var i=0;for(var k=0;k<sc.starts.length;k++)if(tt>=sc.starts[k]-1e-6)i=k;return i}
  function draw(){
    if(!sc)return;size();
    var k=cv.width/160;c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,160,90);c.fillStyle=COL.bg;c.fillRect(0,0,160,90);
    a.t=t;a.step=stepAt(t);a.starts=sc.starts;a.dur=sc.dur;c.save();c.globalAlpha=1;
    try{sc.draw(a)}catch(e){c.restore();console.error('TA draw',e)}
    c.restore();c.globalAlpha=1;
    var cp=sc.caps[a.step]||['','',''];
    c1.textContent=lang()==='ta'&&cp[2]?cp[2]:cp[1];c2.textContent=lang()==='ta'?cp[1]:(cp[2]||'');
    [].forEach.call(dots.children,function(d,i){d.className=i===a.step?'on':''});
    sl.value=Math.round(t/sc.dur*1000);
  }
  function loop(now){
    raf=0;if(!vis||!document.body.contains(el))return;
    var dt=Math.min(0.1,(now-last)/1000||0);last=now;
    if(playing){
      if(t>=sc.dur){hold+=dt;if(hold>1.6){t=0;hold=0}}
      else{t=Math.min(sc.dur,t+dt)}
    }
    draw();raf=requestAnimationFrame(loop);
  }
  function kick(){if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(loop)}}
  function jump(tt){t=Math.max(0,Math.min(sc.dur,tt));hold=0;draw()}
  el.querySelector('#taPlay').onclick=function(){playing=!playing;if(playing&&t>=sc.dur)t=0;labels();kick()};
  el.querySelector('#taPrev').onclick=function(){var i=stepAt(t),cur=sc.starts[i];i=(t-cur>0.8)?i:Math.max(0,i-1);jump(sc.starts[i]);playing=true;labels();kick()};
  el.querySelector('#taNext').onclick=function(){var i=Math.min(sc.starts.length-1,stepAt(t)+1);jump(sc.starts[i]);playing=true;labels();kick()};
  el.querySelector('#taRe').onclick=function(){jump(0);playing=true;labels();kick()};
  sl.oninput=function(){playing=false;labels();jump(sl.value/1000*sc.dur)};
  var io=null;
  if('IntersectionObserver' in window){io=new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)kick()},{threshold:0.05});io.observe(el)}else vis=true;
  return {el:el,load:function(s,id,title,topic){sc=s;a.cache={};t=0;hold=0;playing=true;sc.starts=sc.caps.map(function(x){return x[0]});
      Hh.textContent=L('Animation','அசைவூட்டம்')+' · '+title;Fg.textContent=L('Follows the textbook: ','பாடநூலைப் பின்பற்றுகிறது: ')+(s.fig||'')+(s.note?' · '+s.note:'');
      dots.replaceChildren();sc.caps.forEach(function(x,i){var d=document.createElement('i');d.onclick=function(){jump(sc.starts[i]);playing=true;labels();kick()};dots.appendChild(d)});
      labels();W=0;draw();vis=true;kick()},seek:function(tt){playing=false;labels();jump(tt)},relabel:function(){labels();if(sc){var f=Fg.textContent;draw()}},stop:function(){vis=false}};
}
var host=null,cur='',lastId='';
function refresh(){
  var cs=document.getElementById('vlConcept');if(!cs)return;
  var id=cs.value,st=document.getElementById('vlStage'),nav=document.getElementById('vlNav');
  if(!st||!nav)return;
  var sc=TA.S[id];
  if(!sc||!id){if(host){host.el.remove();host=null;cur=''}return}
  if(!host){host=Player();cur=''}
  if(host.el.parentNode!==nav.parentNode||host.el.previousSibling!==nav){nav.after(host.el)}
  if(cur!==id||host._lang!==lang()){
    var tt=(cs.selectedOptions[0]&&cs.selectedOptions[0].textContent||id).replace(/^\s*[●◐○]?\s*\d+\.\s*/,'');
    host.load(sc,id,tt);cur=id;host._lang=lang();
  }
}
TA.refresh=refresh;TA.host=function(){return host};
var mo=null;
function start(){
  var st=document.getElementById('vlStage');
  if(!st){setTimeout(start,800);return}
  mo=new MutationObserver(function(){refresh()});mo.observe(st,{childList:true});
  var cs=document.getElementById('vlConcept');if(cs)cs.addEventListener('change',function(){setTimeout(refresh,30)});
  var ot=document.getElementById('teach-optics');if(ot)mo.observe(ot,{attributes:true,attributeFilter:['hidden']});
  var pn=document.getElementById('vlNav');if(pn)new MutationObserver(function(){refresh()}).observe(pn,{childList:true,subtree:true,characterData:true});
  setInterval(refresh,1500);refresh();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else setTimeout(start,300);
})();

(function(){
var C=TA.COL,PI=Math.PI,sin=Math.sin,cos=Math.cos,K=TA.K={};
K.res=function(a,x,y,w,lab,col){var n=6,s=w/(n+1),i,c=a.c;c.save();c.strokeStyle=col||'#c2701b';c.lineWidth=1.1;c.lineJoin='round';c.beginPath();c.moveTo(x,y);c.lineTo(x+s*0.5,y);for(i=0;i<n;i++)c.lineTo(x+s*(i+1),y+(i%2?-3:3));c.lineTo(x+w-s*0.5,y);c.lineTo(x+w,y);c.stroke();c.restore();if(lab)a.text(lab,x+w/2,y-6,col||'#c2701b',5,'center',true)};
K.cell=function(a,x,y,lab){a.line(x,y-7,x,y+7,C.gold,1.5);a.line(x+3,y-4,x+3,y+4,C.gold,1.5);if(lab)a.text(lab,x+1.5,y-11,C.ink,4.8,'center',true)};
K.bulb=function(a,x,y,r,on,lab){a.circ(x,y,r*(1+on*0.5),'rgba(255,214,70,'+(0.12+0.35*on)+')');a.circ(x,y,r,'rgba(255,230,120,'+(0.25+0.7*on)+')',C.gold,0.8);a.line(x-r*0.65,y-r*0.65,x+r*0.65,y+r*0.65,C.gold,0.7);a.line(x+r*0.65,y-r*0.65,x-r*0.65,y+r*0.65,C.gold,0.7);if(lab)a.text(lab,x,y+r+5,C.ink,4.8,'center',true)};
K.meter=function(a,x,y,t,col,r){r=r||6;a.circ(x,y,r,'#fff',col||C.grn,0.9);a.text(t,x,y,col||C.grn,r*0.95,'center',true)};
K.gal=function(a,x,y,ang,r){r=r||9;a.circ(x,y,r,'#fff',C.ink,0.8);a.line(x-r*0.8,y,x+r*0.8,y,'#ddd',0.4);var c=a.c;c.save();c.translate(x,y+r*0.5);c.rotate(ang);a.line(0,0,0,-r*0.85,C.pos,0.8);c.restore();a.text('G',x,y-r-3,C.ink,4.6,'center',true)};
K.magnet=function(a,x,y,w,h,flip){var ln=flip?'S':'N',rn=flip?'N':'S';a.rect(x,y,w/2,h,flip?C.neg:C.pos,null);a.rect(x+w/2,y,w/2,h,flip?C.pos:C.neg,null);a.text(ln,x+w/4,y+h/2,'#fff',h*0.6,'center',true);a.text(rn,x+w*0.75,y+h/2,'#fff',h*0.6,'center',true)};
K.coil=function(a,x,y,w,h,n,col){var i,c=a.c;c.save();c.strokeStyle=col||'#b87333';c.lineWidth=1.1;for(i=0;i<n;i++){var cx=x+w*(i+0.5)/n;c.beginPath();c.ellipse(cx,y+h/2,w/n*0.5,h/2,0,0,PI*2);c.stroke()}c.restore()};
K.dotx=function(a,x,y,out,col,r){r=r||2.2;a.circ(x,y,r,null,col||C.fld,0.6);if(out)a.circ(x,y,r*0.35,col||C.fld);else{a.line(x-r*0.65,y-r*0.65,x+r*0.65,y+r*0.65,col||C.fld,0.6);a.line(x+r*0.65,y-r*0.65,x-r*0.65,y+r*0.65,col||C.fld,0.6)}};
K.axes=function(a,x,y,w,h,xl,yl){a.line(x,y,x,y-h,C.ink,0.6);a.line(x,y,x+w,y,C.ink,0.6);a.text(xl,x+w+1,y+5,C.ink,5.4,'right',true);a.text(yl,x-2,y-h-2,C.ink,5.4,'right',true)};
K.box=function(a,x0,y0,x1,y1,col){a.wire([[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]],col)};
K.gnd=function(a,x,y){a.line(x,y,x,y+3,C.ink,0.9);a.line(x-5,y+3,x+5,y+3,C.ink,0.9);a.line(x-3,y+5.5,x+3,y+5.5,C.ink,0.8);a.line(x-1.2,y+8,x+1.2,y+8,C.ink,0.7)};
K.thermo=function(a,x,y,h,lv,lab){a.rect(x-2,y,4,h,'#fff',C.ink,0.6,2);var col=lv>0.6?C.pos:lv>0.3?C.org:C.neg;a.rect(x-1,y+h-h*lv,2,h*lv,col);a.circ(x,y+h+1.5,3,col);if(lab)a.text(lab,x,y-4,C.ink,4.6,'center',true)};
K.shuf=function(n,seed){var r=seed||7,o=[];for(var i=0;i<n;i++){r=(r*9301+49297)%233280;o.push(r/233280)}return o};
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(1,n)},C=TA.COL,sin=Math.sin,cos=Math.cos,PI=Math.PI;
/* helpers */
function rod(a,x,y,w,h,col,ts){a.rect(x,y,w,h,col,'#fff',0.4,h/2)}
function pm(a,x,y,n,pos,neg,w){var i;for(i=0;i<n;i++){if(i<pos)a.p1(x+i*w,y,1.3);if(i<neg)a.e(x+i*w,y+3.4,1.3)}}
/* T01 Historical background: rubbing */
R(I(1),{fig:'Figure 1.1 and Section 1.1.1',dur:22,caps:[
[0,'A glass rod and a silk cloth are neutral.','கண்ணாடித் தண்டும் பட்டுத் துணியும் மின்னூட்டமற்றவை.'],
[4,'Rub the rod on the silk.','தண்டை பட்டில் தேய்க்கவும்.'],
[9,'Electrons move from the glass to the silk.','எலக்ட்ரான்கள் கண்ணாடியிலிருந்து பட்டுக்குச் செல்கின்றன.'],
[14,'Glass lost electrons: it is positive. Silk is negative.','கண்ணாடி எலக்ட்ரான்களை இழந்தது: நேர்மின். பட்டு: எதிர்மின்.'],
[18,'The charged rod attracts small paper bits.','மின்னூட்டம் பெற்ற தண்டு காகிதத் துண்டுகளை ஈர்க்கும்.']],
draw:function(a){
  var s1=a.s(1),s2=a.s(2),s3=a.s(3),s4=a.s(4),rx,ry;
  a.rect(0,76,160,14,'#e8dcc8');
  if(true){a.rect(12,58,66,8,'#f4a6c0','#fff',0.4,2);a.lbl('Silk','பட்டு',45,72,C.ink,5)}
  if(a.step===0){rx=50;ry=30}else if(a.step===1){rx=a.lerp(50,14,s1)+(a.t>5.5?sin((a.t-5.5)*5)*8:0);ry=a.lerp(30,47,s1)}
  else if(a.step===2){rx=14+sin(a.t*5)*8;ry=47}else if(a.step===3){rx=a.lerp(14,50,s3);ry=a.lerp(47,30,s3)}else{rx=a.lerp(50,98,s4);ry=a.lerp(30,50,s4)}
  rod(a,rx,ry,60,9,'#cfe8f5');a.lbl('Glass rod','கண்ணாடித் தண்டு',rx+30,ry-4,C.ink,4.6);
  var i,out=a.step<2?0:(a.step===2?s2:1);
  for(i=0;i<6;i++){a.p1(rx+7+i*9.2,ry+3,1.3);if(i>=3||out<0.02)a.e(rx+7+i*9.2,ry+6.2,1.3)}
  for(i=0;i<3;i++){if(out>0.02){var ex0=rx+7+i*9.2,ey0=ry+6.2,ex1=24+i*12,ey1=64;a.e(a.lerp(ex0,ex1,out),a.lerp(ey0,ey1,out)-sin(out*PI)*6,1.3)}}
  for(i=0;i<6;i++){a.p1(18+i*10.5,61,1.3)}
  if(a.step>=3){a.lbl('Glass: +','கண்ணாடி: +',rx+30,ry+17,C.pos,6,'center',true);a.lbl('Silk: −','பட்டு: −',100,62,C.neg,6,'center',true)}
  if(a.step>=4){for(i=0;i<6;i++){var bx=100+i*9,by=a.lerp(83,66,a.p(18.8+i*0.25,21.5))-Math.abs(sin(a.t*6+i))*(a.t>19?1.5:0);a.rect(bx,by,7,2,'#fff','#8a97a3',0.4)}}
}});
/* T02 Basic properties: Figure 1.1 */
R(I(2),{fig:'Figure 1.1',dur:20,caps:[
[0,'A charged glass rod hangs from a thread.','நூலில் தொங்கும் மின்னூட்டம் பெற்ற கண்ணாடித் தண்டு.'],
[4,'Bring another glass rod. Same charges: they repel.','மற்றொரு கண்ணாடித் தண்டு: ஒரே மின்னூட்டம் – விலக்கும்.'],
[10,'Bring a rubber rod. Opposite charges: they attract.','ரப்பர் தண்டு: எதிர் மின்னூட்டம் – ஈர்க்கும்.'],
[16,'Like charges repel. Unlike charges attract.','ஒத்த மின்னூட்டம் விலக்கும்; வேறுபட்டவை ஈர்க்கும்.']],
draw:function(a){
  a.rect(40,6,80,3,'#9aa7b2');a.line(80,9,80,30,'#555',0.5);
  var sw=0;if(a.step===1)sw=a.p(5,8)*10;if(a.step===2)sw=-a.p(10.5,13)*10;if(a.step===1&&a.t>8)sw=10-a.p(8.8,9.8)*10;
  var hx=80+(a.step===1?a.p(5,8)*7:0)-(a.step===2?a.p(10.5,13)*7:0);
  if(a.step===1&&a.t>8.5)hx=87;
  /* hanging rod */
  a.rect(hx-14,30,28,5,'#cfe8f5','#fff',0.4,2.5);a.p1(hx-8,32.5,1.3);a.p1(hx,32.5,1.3);a.p1(hx+8,32.5,1.3);
  a.lbl('Glass +','கண்ணாடி +',hx,25,C.pos,4.6);
  var d=a.step===1?a.p(4,6):a.step===2?a.p(10,12):a.step===3?0:0;
  if(a.step===1){var ax=a.lerp(150,hx+20,d);a.rect(ax-14,30,28,5,'#cfe8f5','#fff',0.4,2.5);a.p1(ax-8,32.5,1.3);a.p1(ax,32.5,1.3);a.p1(ax+8,32.5,1.3);a.arrow(hx+16,50,hx+30,50,C.pos,1.2);a.arrow(ax-16,50,ax-2,50,C.pos,1.2);a.text('F',hx+23,55,C.pos,5)}
  if(a.step===2){var bx=a.lerp(10,hx-20,d);a.rect(bx-14,30,28,5,'#9ac79a','#fff',0.4,2.5);a.e(bx-8,32.5,1.3);a.e(bx,32.5,1.3);a.e(bx+8,32.5,1.3);a.arrow(hx-16,50,hx-28,50,C.org,1.2);a.arrow(bx+16,50,bx+28,50,C.org,1.2);a.lbl('Rubber −','ரப்பர் −',bx,25,C.neg,4.6)}
  if(a.step===3){a.lbl('+ +  repel','+ +  விலக்கும்',45,70,C.pos,6,'center',true);a.lbl('+ −  attract','+ −  ஈர்க்கும்',115,70,C.org,6,'center',true)}
}});
/* T03 Conservation & quantisation */
R(I(3),{fig:'Section 1.1.2 (ii), (iii)',dur:20,caps:[
[0,'Before rubbing: rod and cloth are neutral. Total charge = 0.','தேய்க்கும் முன்: தண்டும் துணியும் நடுநிலை. மொத்த மின்னூட்டம் = 0.'],
[5,'Rubbing moves 3 electrons from rod to cloth.','தேய்க்கும்போது 3 எலக்ட்ரான்கள் தண்டிலிருந்து துணிக்குச் செல்கின்றன.'],
[11,'Rod: +3e. Cloth: −3e. Total is still 0. Charge is conserved.','தண்டு +3e, துணி −3e. மொத்தம் இன்னும் 0. மின்னூட்டம் மாறாது.'],
[16,'Charge comes in whole electrons only: q = n e.','மின்னூட்டம் முழு எலக்ட்ரான்களாக மட்டுமே: q = ne']],
draw:function(a){
  var k=a.step<1?0:a.step===1?a.s(1):1,i;
  a.rect(10,22,64,28,'#eaf4fb','#9ac3dd',0.6,4);a.rect(86,22,64,28,'#fde8ef','#e7a2bb',0.6,4);
  a.lbl('Rod','தண்டு',42,17,C.ink,5);a.lbl('Cloth','துணி',118,17,C.ink,5);
  for(i=0;i<6;i++){a.p1(20+i*9,32,1.4);if(i>=3||k<0.02)a.e(20+i*9,40,1.4);a.p1(96+i*9,32,1.4);a.e(96+i*9,40,1.4)}
  for(i=0;i<3;i++){var x0=20+i*9,y0=40,x1=100+i*17,y1=46;if(k>0.02)a.e(a.lerp(x0,x1,k),a.lerp(y0,y1,k)-sin(k*PI)*10,1.4)}
  var q1=k>0.99?'+3e':'0',q2=k>0.99?'−3e':'0';
  a.text(q1,42,60,C.pos,6.5,'center',true);a.text(q2,118,60,C.neg,6.5,'center',true);
  a.lbl('Total = ','மொத்தம் = ',68,74,C.ink,6,'right',true);a.text('0',72,74,C.grn,7,'left',true);
  if(a.step>=3){var n=1+Math.floor((a.t-16)/1.2);n=Math.min(n,3);a.text('q = '+n+' × e',80,84,C.org,6,'center',true)}
}});
/* T04 Coulomb's law : Figure 1.2 */
R(I(4),{fig:'Figure 1.2',dur:26,caps:[
[0,'Two charges q₁ and q₂ at distance r.','r தொலைவில் இரு மின்னூட்டங்கள் q₁, q₂.'],
[5,'Each pulls the other with an equal and opposite force.','ஒவ்வொன்றும் மற்றதை சம, எதிர்த் திசை விசையால் இழுக்கும்.'],
[10,'Bring them closer: the force grows.','அருகில் கொண்டுவந்தால் விசை அதிகரிக்கும்.'],
[16,'Double the distance: the force becomes one quarter.','தொலைவை இரு மடங்காக்கினால் விசை ¼ ஆகும்.'],
[21,'F = k q₁q₂ / r²','F = k q₁q₂ / r²']],
draw:function(a){
  var r=60;if(a.step===2)r=a.lerp(60,30,a.s(2));if(a.step===3)r=a.lerp(30,60,a.s(3));if(a.step>=4)r=60;
  var x1=80-r/2,x2=80+r/2,y=40,F=a.step<1?0:Math.min(26,380/(r*r)*60*1.0)*(a.step===1?a.s(1):1);
  F=a.step<1?0:(28800/(r*r))*(a.step===1?a.s(1):1);F=Math.min(F,Math.max(2,r-17));
  a.line(x1,y+12,x2,y+12,C.grey,0.5);a.arrow(x1+4,y+12,x1,y+12,C.grey,0.5,1.5);a.arrow(x2-4,y+12,x2,y+12,C.grey,0.5,1.5);
  a.text('r',80,y+17,C.ink,5.4,'center',true);
  a.charge(x1,y,1,5.6,'q₁');a.charge(x2,y,-1,5.6,'q₂');
  if(F>0.5){a.arrow(x1+6,y,x1+6+F,y,C.org,1.6,3.4);a.arrow(x2-6,y,x2-6-F,y,C.org,1.6,3.4);a.text('F',x1+9+F/2,y-8,C.org,6,'center',true);a.text('F',x2-9-F/2,y-8,C.org,6,'center',true)}
  if(a.step>=2&&a.step<4){a.text('r = '+(r/30).toFixed(1)+' d',80,y-22,C.ink,5.6,'center',true);a.text('F = '+(900/(r*r)*1).toFixed(1)+' × F₀',80,y-14,C.org,5.6,'center',true)}
  if(a.step===3){a.text(a.s(3)>0.9?'F/4':'',80,y+30,C.org,7,'center',true)}
  if(a.step===4){a.text('F = k q₁ q₂ / r²',80,76,C.fld,8,'center',true)}
}});
/* T05 Superposition */
R(I(5),{fig:'Figure 1.3 – Section 1.2.1',dur:24,caps:[
[0,'Three charges. We want the force on q₁.','மூன்று மின்னூட்டங்கள். q₁ மீதான விசை காண வேண்டும்.'],
[5,'Force on q₁ due to q₂ alone: F₁₂.','q₂ மட்டும் செலுத்தும் விசை F₁₂.'],
[10,'Force on q₁ due to q₃ alone: F₁₃.','q₃ மட்டும் செலுத்தும் விசை F₁₃.'],
[15,'Add the two forces as vectors.','இரு விசைகளையும் வெக்டராகக் கூட்டவும்.'],
[20,'Net force F₁ = F₁₂ + F₁₃','தொகுபயன் விசை F₁ = F₁₂ + F₁₃']],
draw:function(a){
  var P1=[60,62],P2=[115,62],P3=[60,18];
  a.charge(P1[0],P1[1],1,4.4,'q₁');a.charge(P2[0],P2[1],-1,4.4,'q₂');a.charge(P3[0],P3[1],1,4.4,'q₃');
  if(a.step>=1)a.arrow(P1[0]+5,P1[1],P1[0]+5+a.s(1)*26,P1[1],C.org,1.3);
  if(a.step>=1&&a.s(1)>0.6)a.text('F₁₂',P1[0]+22,P1[1]+8,C.org,5,'center',true);
  if(a.step>=2){var k=a.step===2?a.s(2):1;a.arrow(P1[0],P1[1]-5,P1[0],P1[1]-5-k*30,C.grn,1.3)}
  if(a.step>=2&&a.s(2)>0.6)a.text('F₁₃',P1[0]-8,P1[1]-24,C.grn,5,'center',true);
  if(a.step>=3){var k3=a.step===3?a.s(3):1;a.line(P1[0]+31,P1[1],P1[0]+31,P1[1]-35,C.grn,0.5,[2,2]);a.line(P1[0],P1[1]-35,P1[0]+31,P1[1]-35,C.org,0.5,[2,2]);a.al(k3);a.al(1)}
  if(a.step>=4){a.arrow(P1[0]+1,P1[1]-1,P1[0]+1+30*Math.min(1,a.s(4)),P1[1]-1-34*Math.min(1,a.s(4)),C.fld,1.7);a.text('F₁',P1[0]+34,P1[1]-34,C.fld,6.5,'center',true)}
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(1,n)},C=TA.COL,sin=Math.sin,cos=Math.cos,PI=Math.PI,H=Math.hypot;
/* T06 electric field */
R(I(6),{fig:'Figure 1.7 – Section 1.3.1',dur:26,caps:[
[0,'A source charge Q makes an electric field around it.','மூலமின்னூட்டம் Q தன்னைச் சுற்றி மின்புலத்தை உருவாக்கும்.'],
[5,'A small test charge q₀ feels a force F.','சிறு சோதனை மின்னூட்டம் q₀ மீது விசை F செயல்படும்.'],
[10,'E = F / q₀ : force on unit charge. It points away from +Q.','E = F / q₀ : ஓரலகு மின்னூட்டம் மீதான விசை. +Q யிலிருந்து வெளிநோக்கி.'],
[16,'Near Q the field is strong, far away it is weak.','Q அருகில் புலம் வலிது; தொலைவில் வலிமை குறைவு.'],
[21,'Double q₀: force doubles, but E stays the same.','q₀ இரு மடங்கு: விசை இரு மடங்கு; E மாறாது.']],
draw:function(a){
  var Q=[40,45];a.charge(Q[0],Q[1],1,8,'Q');
  var P=[110,45];
  if(a.step===3){var k=a.s(3);P=[a.lerp(110,66,k),a.lerp(45,45,k)]}
  if(a.step>=4)P=[110,45];
  if(a.step>=1){var q0=a.step>=4?1.7:1,sz=3.2*q0;a.al(a.step===1?a.s(1):1);a.circ(P[0],P[1],sz,'#f7c6c8',C.pos,0.5);a.text('q₀',P[0],P[1]-sz-3,C.pos,5.2,'center',true);a.al(1);
    var r=P[0]-Q[0],Fl=Math.min(36,26000/(r*r))*(a.step>=4?(a.step===4?1+a.s(4):2):1)*(a.step===1?a.s(1):1);
    a.arrow(P[0]+sz+1,P[1],P[0]+sz+1+Fl,P[1],C.org,1.5,3.5);a.text('F',P[0]+sz+2+Fl/2,P[1]+7,C.org,5.6,'center',true);
    if(a.step>=2){var El=Math.min(36,26000/(r*r))*a.s(Math.min(a.step,2)===2?2:2);a.arrow(P[0],P[1]-12,P[0]+El,P[1]-12,C.grn,1.5,3.5);a.text('E',P[0]+El/2,P[1]-17,C.grn,5.6,'center',true)}}
  if(a.step>=3){var xs=[60,75,90,105,120,135];xs.forEach(function(x){var rr=x-Q[0],L=Math.min(30,26000/(rr*rr))*0.9;a.arrow(x,72,x+L,72,C.grn,0.9,2.5)})}
  if(a.step>=2)a.lbl('E = F / q₀','E = F / q₀',130,18,C.ink,6.5,'center',true);
}});
/* T07 system of point charges */
R(I(7),{fig:'Figure 1.9',dur:22,caps:[
[0,'Charges q₁ (+) and q₂ (−). Find the field at point P.','q₁ (+), q₂ (−) மின்னூட்டங்கள். P புள்ளியில் மின்புலம் காண்க.'],
[5,'E₁ from q₁: points away from +q₁.','q₁ தரும் E₁: +q₁ ஐ விட்டு வெளிநோக்கி.'],
[10,'E₂ from q₂: points toward −q₂.','q₂ தரும் E₂: −q₂ ஐ நோக்கி.'],
[15,'Add the vectors: E = E₁ + E₂.','வெக்டர்களைக் கூட்டுக: E = E₁ + E₂.']],
draw:function(a){
  var A=[35,76],B=[125,76],Pp=[80,40];
  a.line(A[0],A[1],Pp[0],Pp[1],C.grey,0.4,[2,2]);a.line(B[0],B[1],Pp[0],Pp[1],C.grey,0.4,[2,2]);
  a.charge(A[0],A[1],1,5.5,'q₁');a.charge(B[0],B[1],-1,5.5,'q₂');a.circ(Pp[0],Pp[1],1.6,C.ink);a.text('P',Pp[0]+5,Pp[1]-3,C.ink,6,'center',true);
  var u1=[(Pp[0]-A[0])/H(Pp[0]-A[0],Pp[1]-A[1]),(Pp[1]-A[1])/H(Pp[0]-A[0],Pp[1]-A[1])],u2=[(B[0]-Pp[0])/H(B[0]-Pp[0],B[1]-Pp[1]),(B[1]-Pp[1])/H(B[0]-Pp[0],B[1]-Pp[1])];
  var L=22;
  if(a.step>=1){var k=a.step===1?a.s(1):1;a.arrow(Pp[0],Pp[1],Pp[0]+u1[0]*L*k,Pp[1]+u1[1]*L*k,C.org,1.4,3.4);if(k>0.7)a.text('E₁',Pp[0]+u1[0]*L+5,Pp[1]+u1[1]*L-2,C.org,6,'center',true)}
  if(a.step>=2){var k2=a.step===2?a.s(2):1;a.arrow(Pp[0],Pp[1],Pp[0]+u2[0]*L*k2,Pp[1]+u2[1]*L*k2,C.grn,1.4,3.4);if(k2>0.7)a.text('E₂',Pp[0]+u2[0]*L+4,Pp[1]+u2[1]*L-5,C.grn,6,'center',true)}
  if(a.step>=3){var k3=a.s(3);var ex=(u1[0]+u2[0])*L,ey=(u1[1]+u2[1])*L;a.line(Pp[0]+u1[0]*L,Pp[1]+u1[1]*L,Pp[0]+ex,Pp[1]+ey,C.grn,0.5,[2,2]);a.line(Pp[0]+u2[0]*L,Pp[1]+u2[1]*L,Pp[0]+ex,Pp[1]+ey,C.org,0.5,[2,2]);a.arrow(Pp[0],Pp[1],Pp[0]+ex*k3,Pp[1]+ey*k3,C.fld,1.9,4);if(k3>0.8)a.text('E',Pp[0]+ex+5,Pp[1]+ey+2,C.fld,7,'center',true)}
}});
/* T08 continuous distribution */
R(I(8),{fig:'Section 1.3.3',dur:24,caps:[
[0,'A charged rod: charge is spread continuously.','மின்னூட்டம் பெற்ற தண்டு: மின்னூட்டம் தொடர்ச்சியாகப் பரவியுள்ளது.'],
[5,'Cut it into tiny pieces. Each piece dq is like a point charge.','சிறு துண்டுகளாக வெட்டவும். ஒவ்வொரு dq யும் ஒரு புள்ளி மின்னூட்டம்.'],
[10,'Each dq gives a small field dE at P.','ஒவ்வொரு dq வும் P இல் சிறு புலம் dE தரும்.'],
[16,'Side parts cancel. Upward parts add up.','பக்கவாட்டுப் பகுதிகள் சமன்; மேல்நோக்கிய பகுதிகள் கூடும்.'],
[20,'E = ∫ dE (add all small fields)','E = ∫ dE (எல்லாச் சிறு புலங்களையும் கூட்டுக)']],
draw:function(a){
  var Pp=[80,40],y=78,x0=25,x1=135,n=11,i;a.circ(Pp[0],Pp[1],1.8,C.ink);a.text('P',Pp[0]+5,Pp[1]-2,C.ink,6,'center',true);
  a.rect(x0,y-2,x1-x0,4,'#fbd6d7',C.pos,0.4,2);
  for(i=0;i<=n*2;i++){a.text('+',x0+(x1-x0)*i/(n*2),y,C.pos,4.2,'center',true)}
  if(a.step>=1){var k=a.step===1?a.s(1):1;for(i=0;i<=n;i++){var x=x0+(x1-x0)*i/n;a.al(k);a.line(x,y-4,x,y+4,C.ink,0.4);a.al(1)}}
  /* dE arrows drawn at the element end for clarity: from P pointing away from element, i.e. upward-ish */
  if(a.step>=2){var m2=a.step===2?a.s(2):1;for(i=0;i<=n;i++){var xi=x0+(x1-x0)*i/n,ddx=Pp[0]-xi,ddy=Pp[1]-y,dd=H(ddx,ddy),Ln=Math.min(18,52000/(dd*dd)*0.5)*m2;a.arrow(Pp[0]-0.001,Pp[1],Pp[0]+ddx/dd*Ln*0.999,Pp[1]+ddy/dd*Ln*0.999-0.01,C.org,0.8,2.4)}}
  if(a.step>=3){var k3=a.step===3?a.s(3):1;a.al(1-k3*0.7);a.al(1);a.arrow(Pp[0],Pp[1],Pp[0]+0,Pp[1]-26*k3,C.fld,2,4.4);if(k3>0.8)a.text('E',Pp[0]+6,Pp[1]-16,C.fld,7,'center',true)}
  if(a.step>=4)a.text('E = ∫ dE',130,38,C.fld,7.5,'center',true);
}});
/* T09 field lines */
R(I(9),{fig:'Figure 1.15 – Section 1.3.4',dur:28,caps:[
[0,'Field lines of a +charge go out of it.','+ மின்னூட்டத்தின் புலக்கோடுகள் வெளிநோக்கிச் செல்லும்.'],
[6,'Field lines of a −charge come into it.','− மின்னூட்டத்தின் புலக்கோடுகள் உள்நோக்கி வரும்.'],
[12,'A + and a − charge: lines go from + to −.','+ மற்றும் − : கோடுகள் + இலிருந்து − க்கு.'],
[19,'Two + charges: lines push apart. Lines never cross.','இரு + மின்னூட்டங்கள்: கோடுகள் விலகும்; ஒருபோதும் வெட்டாது.']],
draw:function(a){
  var k;
  if(a.step===0){var ch=[{x:80,y:45,q:1}];k=a.p(0.3,5);a.lines(ch,a.ring(80,45,6,10,1),k,C.fld,0.7);a.charge(80,45,1,5.5)}
  if(a.step===1){var ch2=[{x:80,y:45,q:-1}];k=a.p(6.3,11);a.lines(ch2,a.ring(80,45,6,10,-1),k,C.fld,0.7);a.charge(80,45,-1,5.5)}
  if(a.step===2){var ch3=[{x:50,y:45,q:1},{x:110,y:45,q:-1}];k=a.p(12.3,18);a.lines(ch3,a.ring(50,45,6,12,1),k,C.fld,0.7);a.charge(50,45,1,5.5);a.charge(110,45,-1,5.5)}
  if(a.step===3){var ch4=[{x:50,y:45,q:1},{x:110,y:45,q:1}];k=a.p(19.3,26);a.lines(ch4,a.ring(50,45,6,12,1).concat(a.ring(110,45,6,12,1)),k,C.fld,0.7);a.charge(50,45,1,5.5);a.charge(110,45,1,5.5)}
}});
/* T10 dipole */
R(I(10),{fig:'Figure 1.18 – Section 1.4.1',dur:20,caps:[
[0,'An electric dipole: +q and −q, a small distance 2a apart.','மின் இருமுனை: +q , −q , 2a தொலைவில்.'],
[5,'Dipole moment p = q × 2a','இருமுனைத் திருப்புத்திறன் p = q × 2a'],
[10,'p points from the − charge to the + charge.','p திசை: − இலிருந்து + நோக்கி.'],
[15,'Bigger charge or bigger gap: bigger p.','மின்னூட்டம் அல்லது இடைவெளி அதிகம்: p அதிகம்.']],
draw:function(a){
  var g=a.step>=3?a.lerp(26,40,sin(a.r(3)*PI)):26;
  var x1=80-g,x2=80+g,y=50;
  a.charge(x1,y,-1,6,'−q');a.charge(x2,y,1,6,'+q');
  a.line(x1,y+14,x2,y+14,C.grey,0.5);a.arrow(x1+3,y+14,x1,y+14,C.grey,0.5,2);a.arrow(x2-3,y+14,x2,y+14,C.grey,0.5,2);a.text('2a',80,y+20,C.ink,6,'center',true);
  if(a.step>=1){var k=a.step===1?a.s(1):1;a.text('p = q × 2a',80,14,C.fld,7.5,'center',true)}
  if(a.step>=2){var k2=a.step===2?a.s(2):1;a.arrow(x1,y-14,x1+(x2-x1)*k2,y-14,C.fld,1.8,4.5);a.text('p',80,y-21,C.fld,7,'center',true)}
}});
/* T11 field of dipole */
R(I(11),{fig:'Figures 1.19 and 1.20',dur:26,caps:[
[0,'A dipole: +q and −q. We find E at two special places.','இருமுனை +q , −q . இரு சிறப்பு இடங்களில் E காண்போம்.'],
[5,'On the axis: E points along p and is strong.','அச்சில்: E ஆனது p வழியே; வலிமை அதிகம்.'],
[13,'On the equator: E points opposite to p, and is half as strong.','நடுவரையில்: E ஆனது p க்கு எதிர்த்திசை; பாதி வலிமை.'],
[21,'Axis: E = 2kp/r³   Equator: E = kp/r³','அச்சு: E = 2kp/r³   நடுவரை: E = kp/r³']],
draw:function(a){
  var ch=[{x:68,y:45,q:-1},{x:92,y:45,q:1}];a.charge(68,45,-1,5,'');a.charge(92,45,1,5,'');
  a.arrow(70,57,90,57,C.fld,1,3);a.text('p',80,62,C.fld,5.5,'center',true);
  var K=27600;
  if(a.step===1){var px=a.lerp(112,138,sin(a.r(1)*PI*1)),f=a.field(ch,px,45),m=H(f[0],f[1]),L=Math.min(30,m*K);a.circ(px,45,1.6,C.ink);a.text('P',px,38,C.ink,5.5,'center',true);a.arrow(px,45,px+f[0]/m*L,45+f[1]/m*L,C.grn,1.6,3.6);a.text('E',px+L/2,39.5,C.grn,6,'center',true)}
  if(a.step===2){var py=a.lerp(65,85,sin(a.r(2)*PI)),f2=a.field(ch,80,py),m2=H(f2[0],f2[1]),L2=Math.min(30,m2*K);a.line(80,45,80,90,C.grey,0.4,[2,2]);a.circ(80,py,1.6,C.ink);a.text('P',86,py,C.ink,5.5,'center',true);a.arrow(80,py,80+f2[0]/m2*L2,py+f2[1]/m2*L2,C.grn,1.6,3.6);a.text('E',80+f2[0]/m2*L2/2,py-5,C.grn,6,'center',true)}
  if(a.step===3){var f3=a.field(ch,138,45),m3=H(f3[0],f3[1]);a.circ(138,45,1.6,C.ink);a.arrow(138,45,138+Math.min(30,m3*K),45,C.grn,1.6,3.6);var f4=a.field(ch,80,80),m4=H(f4[0],f4[1]);a.circ(80,80,1.6,C.ink);a.arrow(80,80,80-Math.min(30,m4*K),80,C.grn,1.6,3.6);a.text('2kp/r³',130,34,C.grn,6,'center',true);a.text('kp/r³',50,80,C.grn,6,'center',true)}
}});
/* T12 torque */
R(I(12),{fig:'Figure 1.21 – Section 1.4.3',dur:26,caps:[
[0,'A dipole in a uniform field E.','ஒரு சீரான மின்புலம் E இல் இருமுனை.'],
[5,'Force on +q is qE (along E); on −q it is qE (opposite). They form a couple.','+q மீது qE (E திசை); −q மீது qE (எதிர்த்திசை). இவை இரட்டை விசை.'],
[12,'The couple turns the dipole: torque τ = pE sinθ.','இரட்டை விசை இருமுனையைத் திருப்பும்: τ = pE sinθ.'],
[19,'It turns until p lines up with E, where the torque is zero.','p ஆனது E உடன் ஒரே திசையில் வரும்வரை திரும்பும்; அப்போது திருப்புவிசை 0.']],
draw:function(a){
  var y;for(y=10;y<=80;y+=10){a.arrow(8,y,38,y,'#b9a3d4',0.5,2.6);a.arrow(122,y,152,y,'#b9a3d4',0.5,2.6)}
  a.text('E',20,4,C.fld,6,'center',true);
  var th=PI/2.4;if(a.step===2)th=a.lerp(PI/2.4,PI/2,a.s(2)*0)+0;
  if(a.step===2)th=PI/2.4+(PI/2-PI/2.4)*a.s(2)*0;
  if(a.step===3)th=a.lerp(PI/2.4,0,a.p(12.1,24))
  if(a.step===3&&a.t>=19)th=a.lerp(PI/2.4,0,1);
  if(a.step===3){var kk=a.p(19.3,24.5);th=PI/2.4*(1-kk)*(1+0.0)}
  var cx=80,cy=45,L=22,dx=cos(th)*L,dy=-sin(th)*L;
  /* line of action */
  a.circ(cx,cy,1,C.ink);
  a.line(cx-dx,cy-dy,cx+dx,cy+dy,'#6b7a88',1.6);
  a.charge(cx+dx,cy+dy,1,4.6,'+q');a.charge(cx-dx,cy-dy,-1,4.6,'−q');
  if(a.step>=1){var f=a.step===1?a.s(1):1;a.arrow(cx+dx+5,cy+dy,cx+dx+5+20*f,cy+dy,C.org,1.5,3.5);a.arrow(cx-dx-5,cy-dy,cx-dx-5-20*f,cy-dy,C.org,1.5,3.5);if(f>0.7){a.text('qE',cx+dx+25,cy+dy-5,C.org,5.6,'center',true);a.text('qE',cx-dx-25,cy-dy+6,C.org,5.6,'center',true)}}
  if(a.step>=1&&a.step<=2){a.line(cx+dx,cy+dy,cx+dx,cy-dy,C.grn,0.5,[2,2]);a.line(cx-dx,cy-dy,cx-dx,cy+dy,C.grn,0.5,[2,2])}
  if(a.step>=2){a.text('τ = pE sinθ',80,10,C.fld,7.5,'center',true)}
  if(a.step===3){a.arrow(cx+10,cy-14,cx+2,cy-20,C.fld,0.01,0.1)}
  if(a.step===3&&a.t>23)a.text('τ = 0',80,82,C.grn,7.5,'center',true);
}});
/* T13 potential energy and potential */
R(I(13),{fig:'Section 1.5.1',dur:24,caps:[
[0,'A fixed +Q and a +test charge q₀ far away.','நிலையான +Q ; தொலைவில் +சோதனை மின்னூட்டம் q₀.'],
[5,'Push q₀ closer against the repulsion: we do work.','விலக்கு விசைக்கு எதிராக q₀ வை அருகில் தள்ள: வேலை செய்கிறோம்.'],
[13,'The work is stored as potential energy U.','செய்த வேலை நிலை ஆற்றல் U ஆகச் சேமிக்கப்படும்.'],
[18,'Potential V = U / q₀ : energy per unit charge.','மின்னழுத்தம் V = U / q₀ : ஓரலகு மின்னூட்டத்திற்கான ஆற்றல்.']],
draw:function(a){
  var Q=30,x;if(a.step===0)x=135;else if(a.step===1)x=a.lerp(135,62,a.s(1));else x=62;
  a.charge(Q,45,1,7,'Q');a.charge(x,45,1,3.6,'q₀');
  if(a.step===1){a.arrow(x+14,45,x+4,45,C.org,1.6,3.5);a.text('push',x+14,38,C.org,5.4,'center',true)}
  if(a.step===1&&1){a.arrow(x-5,45,x-5+0.01,45,C.grey,0.01,0.1)}
  var U=Math.min(1,23/(x-Q));
  a.rect(125,10,22,70,'#eef3f7','#9ab',0.5);var hh=62*Math.min(1,U*1.0),col=a.step>=3?C.grn:C.org;a.rect(125,80-hh,22,hh,col,null);
  a.text(a.step>=3?'V':'U',136,6,C.ink,6.5,'center',true);
  if(a.step>=2)a.lbl('U = work done','U = செய்த வேலை',136,86,C.ink,4.4,'center',true);
  if(a.step>=3)a.text('V = U / q₀',80,18,C.grn,8,'center',true);
}});
/* T14 potential due to point charge */
R(I(14),{fig:'Figure 1.24 – Section 1.5.2',dur:24,caps:[
[0,'Potential at distance r from a charge Q.','Q இலிருந்து r தொலைவில் மின்னழுத்தம்.'],
[5,'Move P closer: V grows.','P அருகில் வர: V அதிகரிக்கும்.'],
[12,'Move P far away: V gets small (goes to 0 at infinity).','P தொலைவில் செல்ல: V குறையும் (முடிவிலியில் 0).'],
[18,'V = kQ / r. Same r, same V: a circle.','V = kQ / r. ஒரே r ஆயின் ஒரே V: வட்டம்.']],
draw:function(a){
  var r=28;if(a.step===1)r=a.lerp(28,14,a.s(1));if(a.step===2)r=a.lerp(14,38,a.s(2));if(a.step>=3)r=28;
  var cx=42,cy=45;a.circ(cx,cy,r,null,C.fld,0.5);
  a.charge(cx,cy,1,5.5,'Q');a.line(cx,cy,cx+r,cy,C.grey,0.5);a.circ(cx+r,cy,1.6,C.ink);a.text('P',cx+r+5,cy-3,C.ink,5.6,'center',true);a.text('r',cx+r/2,cy+6,C.ink,5.6,'center',true);
  a.line(100,75,100,12,C.ink,0.6);a.line(100,75,152,75,C.ink,0.6);a.text('r',152,80,C.ink,5.6,'center',true);a.text('V',96,12,C.ink,5.6,'center',true);
  var i,pts=[];for(i=0;i<=40;i++){var rr=10+i*1.1;pts.push([100+rr*1.1,75-Math.min(62,380/rr*1.0)*0.85])}
  a.poly(pts,null,C.fld,0.9,false);
  var rr=Math.max(10,Math.min(52,r)),px=100+rr*1.1,py=75-Math.min(62,380/rr)*0.85;a.circ(px,py,2,C.org);a.line(px,py,px,75,C.org,0.4,[1.5,1.5]);a.line(100,py,px,py,C.org,0.4,[1.5,1.5]);
  if(a.step>=3)a.text('V = kQ / r',110,20,C.fld,7.5,'left',true);
}});
/* T15 dipole potential */
R(I(15),{fig:'Figure 1.25 – Section 1.5.3',dur:24,caps:[
[0,'A dipole. Check the potential V around it.','ஒரு இருமுனை. அதைச் சுற்றி மின்னழுத்தம் V ஐப் பார்ப்போம்.'],
[5,'Near the + end V is positive (red). Near the − end V is negative (blue).','+ முனை அருகில் V நேர் (சிவப்பு); − முனை அருகில் V எதிர் (நீலம்).'],
[12,'On the equator line V = 0.','நடுவரையில் V = 0.'],
[18,'V = k p cosθ / r²','V = k p cosθ / r²']],
draw:function(a){
  var cx=55,cy=45,R0=30,ch=[{x:cx-6,y:cy,q:-1},{x:cx+6,y:cy,q:1}],i;
  if(a.step>=2)a.line(cx,5,cx,85,C.grn,0.6,[2.5,2]);
  a.charge(cx-6,cy,-1,3.6);a.charge(cx+6,cy,1,3.6);
  var n=24;for(i=0;i<n;i++){var th=PI*2*i/n,x=cx+R0*cos(th),y=cy-R0*sin(th),v=cos(th);var col=Math.abs(v)<0.12?C.grey:v>0?C.pos:C.neg;a.al(a.step===0?0.25:1);a.circ(x,y,1.2+1.6*Math.abs(v),col);a.al(1)}
  var th2=(a.t*0.5)%(PI*2);if(a.step>=3||1){var tx=cx+R0*cos(th2),ty=cy-R0*sin(th2);a.circ(tx,ty,2.6,null,C.ink,0.7);a.line(cx,cy,tx,ty,C.ink,0.4,[1.5,1.5]);
    a.rect(118,12,16,66,'#eef3f7','#9ab',0.5);a.line(118,45,134,45,C.ink,0.5);var v2=cos(th2);if(v2>=0)a.rect(118,45-v2*33,16,v2*33,C.pos);else a.rect(118,45,16,-v2*33,C.neg);a.text('V',126,8,C.ink,5.6,'center',true);
    a.text('+',140,18,C.pos,6,'center',true);a.text('−',140,72,C.neg,6,'center',true)}
  if(a.step>=3)a.text('V = k p cosθ / r²',100,86,C.fld,6.2,'center',true);
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(1,n)},C=TA.COL,sin=Math.sin,cos=Math.cos,PI=Math.PI,H=Math.hypot;
function fieldArrows(a,x0,x1,y0,y1,dy){var y;for(y=y0;y<=y1;y+=dy)a.arrow(x0,y,x1,y,'#b9a3d4',0.5,2.6)}
/* T16 equipotential surfaces */
R(I(16),{fig:'Figure 1.28 – Section 1.5.4',dur:28,caps:[
[0,'Around a +charge: circles (surfaces) of equal potential.','+ மின்னூட்டத்தைச் சுற்றி: சம மின்னழுத்த வட்டங்கள்.'],
[6,'Field lines cross these surfaces at right angles.','புலக்கோடுகள் இவற்றை செங்குத்தாக வெட்டும்.'],
[12,'Move a charge along a surface: no work (motion ⟂ force).','ஒரு பரப்பு வழியே நகர்த்த: வேலை இல்லை (இயக்கம் ⟂ விசை).'],
[19,'Uniform field: flat equipotential planes, V = 30, 20, 10.','சீரான புலம்: தட்டையான சம மின்னழுத்தப் பரப்புகள் V = 30, 20, 10.']],
draw:function(a){
  if(a.step<3){var cx=80,cy=45;[14,24,34,44].forEach(function(r,i){a.circ(cx,cy,r*a.p(0.2+i*0.6,2.6+i*0.6),null,'#2e9d5b',0.7)});
    if(a.step>=1){a.lines([{x:cx,y:cy,q:1}],a.ring(cx,cy,6,8,1),a.step===1?a.p(6.2,10):1,C.fld,0.5)}
    a.charge(cx,cy,1,5.5);
    if(a.step===2){var th=a.t*0.9,x=cx+24*cos(th),y=cy-24*sin(th);a.circ(x,y,2.6,C.org,'#fff',0.5);a.arrow(x,y,x-sin(th)*10,y-cos(th)*10,C.org,1,3);a.lbl('Motion','இயக்கம்',x-sin(th)*10,y-cos(th)*10-4,C.org,4.6,'center',true);a.lbl('W = 0','W = 0',80,87,C.grn,7,'center',true)}}
  else{var k=a.s(3);[40,70,100,130].forEach(function(x,i){if(i>2)return;a.al(a.p(19.2+i*0.7,22+i*0.7));a.line(x+10,8,x+10,82,C.grn,0.9);a.text(String(30-i*10),x+10,87,C.grn,6,'center',true);a.al(1)});
    fieldArrows(a,8,40,16,76,10);a.al(1);a.text('E',24,10,C.fld,6,'center',true)}
}});
/* T17 E and V */
R(I(17),{fig:'Section 1.5.5',dur:24,caps:[
[0,'Two plates give a uniform field E between them.','இரு தகடுகள் இடையே சீரான புலம் E.'],
[5,'Potential falls steadily from + plate to − plate.','+ தகட்டிலிருந்து − தகட்டிற்கு மின்னழுத்தம் சீராகக் குறையும்.'],
[12,'Over a small distance dx the potential drops by dV.','சிறு தொலைவு dx இல் மின்னழுத்தம் dV குறையும்.'],
[18,'E = − dV / dx : the field is the slope of V.','E = − dV / dx : புலம் என்பது V இன் சரிவு.']],
draw:function(a){
  a.rect(22,12,3,66,C.pos);a.rect(86,12,3,66,C.neg);a.text('+',23.5,8,C.pos,7,'center',true);a.text('−',87.5,8,C.neg,7,'center',true);
  var y;for(y=20;y<=70;y+=10)a.arrow(28,y,82,y,'#b9a3d4',0.6,2.8);a.text('E',55,10,C.fld,6.5,'center',true);
  a.line(100,78,100,14,C.ink,0.6);a.line(100,78,152,78,C.ink,0.6);a.text('V',96,12,C.ink,6,'center',true);a.text('x',152,83,C.ink,6,'center',true);
  var k=a.step===0?0:a.step===1?a.p(5.2,11):1;a.line(104,20,104+k*44,20+k*52,C.fld,1.3);
  if(a.step>=1){var xp=24+k*62;a.circ(xp,80+0,1.6,C.org);a.circ(104+k*44,20+k*52,2,C.org);a.line(xp,12,xp,78,C.org,0.4,[1.5,1.5])}
  if(a.step>=2){var m=a.step===2?a.p(12.2,15):1;a.al(m);a.line(120,46,136,46,C.org,0.7);a.line(136,46,136,46+8,C.org,0.7);a.text('dx',128,41,C.org,5,'center',true);a.text('dV',142,51,C.org,5,'left',true);a.al(1)}
  if(a.step>=3)a.text('E = − dV/dx',126,70,C.fld,6.8,'center',true);
}});
/* T18 PE of a collection of charges */
R(I(18),{fig:'Section 1.5.6',dur:26,caps:[
[0,'Bring q₁ to its place first: no work, as there is no field.','முதலில் q₁ ஐ வைக்க: புலம் இல்லாததால் வேலை 0.'],
[6,'Bring q₂ near q₁: work W₁₂ = k q₁ q₂ / r₁₂','q₂ ஐ q₁ அருகில் கொண்டுவர: W₁₂ = k q₁ q₂ / r₁₂'],
[13,'Bring q₃: work against both q₁ and q₂.','q₃ ஐ கொண்டுவர: q₁, q₂ இரண்டிற்கும் எதிராக வேலை.'],
[20,'U = k ( q₁q₂/r₁₂ + q₁q₃/r₁₃ + q₂q₃/r₂₃ )','U = k ( q₁q₂/r₁₂ + q₁q₃/r₁₃ + q₂q₃/r₂₃ )']],
draw:function(a){
  var A=[35,66],B=[105,66],Cc=[70,20];
  a.charge(A[0],A[1],1,5.5,'q₁');
  var bx=a.step<1?150:a.step===1?a.lerp(150,B[0],a.s(1)):B[0];if(a.step>=1)a.charge(bx,B[1],1,5.5,'q₂');
  var cy=a.step<2?-10:a.step===2?a.lerp(-10,Cc[1],a.s(2)):Cc[1];if(a.step>=2)a.charge(Cc[0],cy,1,5.5,'q₃');
  if(a.step>=1&&a.s(1)>0.95){a.line(A[0],A[1],B[0],B[1],C.grey,0.4,[2,2])}
  if(a.step>=2&&a.s(2)>0.95){a.line(A[0],A[1],Cc[0],Cc[1],C.grey,0.4,[2,2]);a.line(B[0],B[1],Cc[0],Cc[1],C.grey,0.4,[2,2])}
  var txt=a.step===0?'W = 0':a.step===1?'W = kq₁q₂/r₁₂':a.step===2?'+ kq₁q₃/r₁₃ + kq₂q₃/r₂₃':'';a.text(txt,128,30,C.org,5.8,'center',true);
  if(a.step>=3)a.text('Total work = stored energy U',110,84,C.fld,6.4,'center',true);
}});
/* T19 PE of dipole in field */
R(I(19),{fig:'Section 1.5.7',dur:26,caps:[
[0,'Dipole along the field (θ = 0): lowest energy, stable.','புலத்தின் திசையில் (θ = 0): குறைந்த ஆற்றல்; நிலையானது.'],
[7,'Turn it to θ = 90°: energy is zero.','θ = 90° ஆக்கினால்: ஆற்றல் 0.'],
[14,'Turn it to θ = 180°: highest energy, unstable.','θ = 180° ஆக்கினால்: அதிக ஆற்றல்; நிலையற்றது.'],
[21,'U = − p E cosθ','U = − p E cosθ']],
draw:function(a){
  var th=0;if(a.step===1)th=a.lerp(0,PI/2,a.s(1));else if(a.step===2)th=a.lerp(PI/2,PI,a.s(2));else if(a.step===3)th=PI;
  if(a.step===0)th=0;
  var cx=42,cy=45,L=20,y;for(y=16;y<=76;y+=12)a.arrow(6,y,22,y,'#b9a3d4',0.5,2.4);
  var dx=cos(th)*L,dy=-sin(th)*L;a.line(cx-dx,cy-dy,cx+dx,cy+dy,'#6b7a88',1.6);a.charge(cx+dx,cy+dy,1,4.6);a.charge(cx-dx,cy-dy,-1,4.6);
  a.arrow(cx,cy,cx+dx*0.9,cy+dy*0.9,C.fld,1.2,3);a.text('p',cx+dx*0.9,cy+dy*0.9-6,C.fld,5.6,'center',true);
  a.line(90,14,90,78,C.ink,0.5);a.line(86,46,152,46,C.ink,0.5);a.text('U',86,10,C.ink,6,'center',true);a.text('θ',152,52,C.ink,6,'center',true);
  var i,pts=[];for(i=0;i<=40;i++){var t=PI*i/40;pts.push([92+t/PI*56,46+cos(t)*24])}a.poly(pts,null,C.fld,1,false);
  a.circ(92+th/PI*56,46+cos(th)*24,2.4,C.org);
  a.text('0',92,56,C.ink,5,'center');a.text('180°',148,56,C.ink,4.8,'center');
  if(a.step>=3)a.text('U = −pE cosθ',120,84,C.fld,6.8,'center',true);
}});
/* T20 electric flux */
R(I(20),{fig:'Figure 1.30 – Section 1.6.1',dur:26,caps:[
[0,'Field lines passing through a frame of area A (side view).','A பரப்புள்ள சட்டத்தின் வழியே செல்லும் புலக்கோடுகள் (பக்கத்தோற்றம்).'],
[6,'Face the field head-on (θ = 0): most lines pass: flux is largest.','புலத்தை நேராக எதிர்கொள்ள (θ = 0): அதிகக் கோடுகள்: பாயம் அதிகம்.'],
[12,'Tilt the frame: fewer lines pass.','சட்டத்தைச் சாய்க்க: குறைவான கோடுகள்.'],
[19,'Frame parallel to the field (θ = 90°): no lines pass: flux = 0.','சட்டம் புலத்திற்கு இணை (θ = 90°): கோடுகள் இல்லை: பாயம் 0.'],
[24,'Φ = E A cosθ','Φ = E A cosθ']],
draw:function(a){
  var th=0;if(a.step===0)th=0;if(a.step===1)th=0;if(a.step===2)th=a.lerp(0,PI/3,a.s(2));if(a.step===3)th=a.lerp(PI/3,PI/2,a.s(3));if(a.step>=4)th=PI/2*0+0.9;
  if(a.step===4)th=0.9;
  var cx=80,cy=45,Lh=24,y,cnt=0;
  var ytop=cy-Lh*cos(th),ybot=cy+Lh*cos(th);
  for(y=8;y<=82;y+=5){var inside=y>=ytop-0.01&&y<=ybot+0.01&&cos(th)>0.02;if(inside)cnt++;a.arrow(10,y,150,y,inside?C.org:'#c8b8e0',inside?0.9:0.5,2.6)}
  var dx=-sin(th)*Lh,dy=cos(th)*Lh;a.line(cx-dx,cy-dy,cx+dx,cy+dy,C.ink,2.2);
  a.arrow(cx,cy,cx+cos(th)*14,cy+sin(th)*14,C.grn,1,3);a.text('A',cx+cos(th)*17,cy+sin(th)*17+3,C.grn,5.6,'center',true);
  a.text('lines: '+cnt,126,10,C.org,6.5,'center',true);
  if(a.step>=4)a.text('Φ = E A cosθ',126,88,C.fld,7,'center',true);
}});
/* T21 flux through closed surface */
R(I(21),{fig:'Figure 1.32 – Section 1.6.2',dur:28,caps:[
[0,'A closed surface in a uniform field.','சீரான புலத்தில் ஒரு மூடிய பரப்பு.'],
[6,'Lines enter on one side (−) and leave on the other (+).','கோடுகள் ஒரு பக்கம் நுழையும் (−); மறுபக்கம் வெளியேறும் (+).'],
[13,'Enter = leave. Net flux = 0.','நுழைவது = வெளியேறுவது. நிகர பாயம் = 0.'],
[18,'A +charge inside: all lines go out. Net flux is positive.','உள்ளே +மின்னூட்டம்: எல்லாக் கோடுகளும் வெளியே. நிகர பாயம் நேர்.'],
[24,'A +charge outside: lines go in and come out. Net flux = 0.','வெளியே +மின்னூட்டம்: கோடுகள் உள்ளே சென்று வெளியே வரும். நிகர பாயம் = 0.']],
draw:function(a){
  var cx=80,cy=45,R0=22,y;
  if(a.step<=2){for(y=14;y<=76;y+=7){var inside=Math.abs(y-cy)<R0-1;a.arrow(10,y,150,y,'#c8b8e0',0.5,2.6);if(inside){var d=Math.sqrt(R0*R0-(y-cy)*(y-cy));if(a.step>=1){a.al(a.step===1?a.s(1):1);a.circ(cx-d,y,1.6,C.neg);a.circ(cx+d,y,1.6,C.pos);a.al(1)}}}}
  a.circ(cx,cy,R0,'rgba(255,236,170,0.35)',C.org,1);
  if(a.step===2)a.text('−  =  +   →   0',80,86,C.grn,7.5,'center',true);
  if(a.step===3){a.lines([{x:cx,y:cy,q:1}],a.ring(cx,cy,5,10,1),a.p(18.2,22),C.fld,0.6);a.charge(cx,cy,1,4.5);var i;for(i=0;i<10;i++){var th=PI*2*i/10+0.31;a.circ(cx+R0*cos(th),cy+R0*sin(th),1.6,C.pos)}a.tag('net flux > 0',80,84,C.pos,7)}
  if(a.step===4){var qx=24,qy=45;a.charge(qx,qy,1,4.5,'');var k=a.p(24.2,27.5);var ang=[-0.5,-0.3,-0.1,0.1,0.3,0.5];ang.forEach(function(ag){var dx=cos(ag),dy=sin(ag);var b=(qx-cx)*dx+(qy-cy)*dy,cc=(qx-cx)*(qx-cx)+(qy-cy)*(qy-cy)-R0*R0,disc=b*b-cc;if(disc<0)return;var t1=-b-Math.sqrt(disc),t2=-b+Math.sqrt(disc);a.line(qx,qy,qx+dx*150*k,qy+dy*150*k,C.fld,0.6);if(k>0.5){a.circ(qx+dx*t1,qy+dy*t1,1.5,C.neg);a.circ(qx+dx*t2,qy+dy*t2,1.5,C.pos)}});a.text('net flux = 0',110,86,C.grn,7,'center',true)}
}});
/* T22 Gauss law */
R(I(22),{fig:'Section 1.6.3',dur:26,caps:[
[0,'A charge q inside a closed surface.','ஒரு மூடிய பரப்பின் உள்ளே மின்னூட்டம் q.'],
[6,'Make the surface bigger: the same number of lines pass through.','பரப்பைப் பெரிதாக்க: அதே எண்ணிக்கை கோடுகள் செல்லும்.'],
[13,'Any shape: same lines, same flux.','எந்த வடிவம் ஆயினும்: அதே கோடுகள், அதே பாயம்.'],
[20,'Gauss law: Φ = q / ε₀','காஸ் விதி: Φ = q / ε₀']],
draw:function(a){
  var cx=80,cy=45;a.lines([{x:cx,y:cy,q:1}],a.ring(cx,cy,5,12,1),1,C.fld,0.6);a.charge(cx,cy,1,4.5);
  var r=20;if(a.step===1)r=a.lerp(20,38,sin(a.r(1)*PI/2*2)>0?a.s(1):0);if(a.step>=2)r=a.step===2?a.lerp(38,26,0):26;
  if(a.step===0)a.circ(cx,cy,20,'rgba(255,236,170,0.25)',C.org,1);
  if(a.step===1){a.circ(cx,cy,20,null,'#e3c27a',0.5);a.circ(cx,cy,r,'rgba(255,236,170,0.18)',C.org,1);a.text('12 lines',140,10,C.org,6,'center',true)}
  if(a.step>=2){var k=a.r(2);var pts=[],i;for(i=0;i<=60;i++){var th=PI*2*i/60,rr=28+8*sin(3*th)+5*cos(2*th);pts.push([cx+rr*cos(th)*1.2,cy+rr*sin(th)*0.9])}a.poly(pts,'rgba(255,236,170,0.18)',C.org,1);a.text('12 lines',140,10,C.org,6,'center',true)}
  if(a.step>=3)a.tag('Φ = q / ε₀',80,82,C.fld,8);
}});
/* T23 applications of Gauss law */
R(I(23),{fig:'Section 1.6.4',dur:30,caps:[
[0,'Charged spherical shell. Inside: E = 0.','மின்னூட்டம் பெற்ற கோளக் கூடு. உள்ளே: E = 0.'],
[7,'Outside: E = kQ / r², as if all the charge were at the centre.','வெளியே: E = kQ / r², மையத்தில் முழு மின்னூட்டம் இருப்பது போல.'],
[14,'Infinite plane sheet: E = σ / 2ε₀, same at all distances.','முடிவிலா தளத் தகடு: E = σ / 2ε₀, எல்லாத் தொலைவிலும் ஒன்றே.'],
[22,'Long charged wire: E = λ / 2πε₀r','நீண்ட மின்னூட்டக் கம்பி: E = λ / 2πε₀r']],
draw:function(a){
  var i;
  if(a.step<=1){var cx=80,cy=45;a.circ(cx,cy,20,'#fde8ef',C.pos,1.2);for(i=0;i<16;i++){var th=PI*2*i/16;a.text('+',cx+20*cos(th),cy+20*sin(th),C.pos,5,'center',true)}
    a.circ(cx,cy,10,null,C.grn,0.7,0);a.c.setLineDash([2,2]);a.circ(cx,cy,10,null,C.grn,0.7);a.c.setLineDash([]);
    a.text('E = 0',cx,cy,C.grn,6.5,'center',true);
    if(a.step===1){var k=a.p(7.2,10);a.c.setLineDash([2,2]);a.circ(cx,cy,34,null,C.org,0.8);a.c.setLineDash([]);for(i=0;i<12;i++){var t=PI*2*i/12;a.arrow(cx+34*cos(t),cy+34*sin(t),cx+(34+12*k)*cos(t),cy+(34+12*k)*sin(t),C.fld,0.9,3)}a.text('Gaussian surface',cx,88,C.org,5.5,'center',true)}}
  if(a.step===2){a.rect(20,43,120,3,'#fde8ef',C.pos,0.6);for(i=0;i<18;i++)a.text('+',24+i*6.6,44.5,C.pos,4.4,'center',true);var k=a.p(14.2,18);[16,74].forEach(function(y,j){a.arrow(80,y===16?40:50,80,(y===16?40:50)+(y===16?-1:1)*(8+22*k),C.fld,1.1,3.2)});
    [30,130].forEach(function(x){a.arrow(x,40,x,40-(18*k),C.fld,1,3);a.arrow(x,50,x,50+18*k,C.fld,1,3)});
    var o=a.p(17.5,20);a.al(o);a.rect(66,32,28,26,'rgba(255,236,170,0.3)',C.org,0.9);a.al(1);if(o>0.5)a.text('pillbox',80,66,C.org,5.5,'center',true)}
  if(a.step===3){a.rect(78,4,4,82,'#fde8ef',C.pos,0.5);for(i=0;i<12;i++)a.text('+',80,8+i*7,C.pos,4.2,'center',true);var k=a.p(22.2,26);[1,-1].forEach(function(s){[18,40,62].forEach(function(y){a.arrow(80+s*3,y,80+s*(3+30*k),y,C.fld,1,3)})});
    var o=a.p(25,28);a.al(o);a.rect(52,28,56,34,'rgba(255,236,170,0.3)',C.org,0.9);a.al(1);if(o>0.5)a.text('cylinder',80,72,C.org,5.5,'center',true)}
}});
/* T24 conductors in electrostatic equilibrium */
R(I(24),{fig:'Section 1.7.1',dur:30,caps:[
[0,'A metal block has many free electrons.','உலோகத் துண்டில் பல தனித்த எலக்ட்ரான்கள் உள்ளன.'],
[6,'Apply an outside field E₀ (to the right).','வெளிப்புலம் E₀ (வலப்புறம்) செலுத்துக.'],
[12,'Electrons drift to the left face; the right face is left +.','எலக்ட்ரான்கள் இடப்பக்கம் நகரும்; வலப்பக்கம் +.'],
[19,'These charges make a field E′ opposite to E₀.','இந்த மின்னூட்டங்கள் E₀ க்கு எதிரான புலம் E′ ஐத் தரும்.'],
[25,'E₀ and E′ cancel: field inside = 0. Charge sits on the surface.','E₀ , E′ சமன்: உள்ளே புலம் 0. மின்னூட்டம் மேற்பரப்பில்.']],
draw:function(a){
  var x0=50,x1=110,y0=20,y1=70;a.rect(x0,y0,x1-x0,y1-y0,'#dde6ee','#6b7a88',1.2,3);
  var drift=a.step<2?0:a.step===2?a.s(2):1;var i,j;
  for(i=0;i<5;i++)for(j=0;j<4;j++){var bx=x0+8+i*11,by=y0+8+j*11;a.p1(bx,by,1.1);var ex=bx+3+sin(a.t*3+i*2+j)*1.2-drift*7*(1-i/5),ey=by+3+cos(a.t*3+i+j*2)*1.2;if(drift>0.9&&i===0)ex=bx-3;a.e(ex,ey,1.2)}
  if(a.step>=1){var k=a.step===1?a.s(1):1;[24,34,44,54,64].forEach(function(y){a.al(a.step>=4?0.35:1);a.arrow(4,y,4+36*k,y,C.fld,0.8,2.8);a.al(1)});a.text('E₀',22,13,C.fld,6.5,'center',true)}
  if(a.step>=2){var d2=a.step===2?a.s(2):1;a.al(d2);for(j=0;j<5;j++){a.text('−',x0-3.5,y0+6+j*9,C.neg,6,'center',true);a.text('+',x1+3.5,y0+6+j*9,C.pos,6,'center',true)}a.al(1)}
  if(a.step>=3){var k3=a.step===3?a.s(3):1;a.arrow(x1-6,45+9,x1-6-30*k3,45+9,C.org,1.5,3.5);a.text("E′",80,64,C.org,6.5,'center',true)}
  if(a.step>=4){a.tag('E inside = 0',80,45,C.grn,7.5)}
}});
/* T25 shielding */
R(I(25),{fig:'Figure 1.38 – Section 1.7.2',dur:24,caps:[
[0,'An outside electric field.','ஒரு வெளிப்புற மின்புலம்.'],
[5,'Put a hollow metal box in it.','உள்ளீடற்ற உலோகப் பெட்டியை வைக்கவும்.'],
[11,'Field lines end on the box. Inside the cavity there are none.','கோடுகள் பெட்டியில் முடிகின்றன; உள்ளே எதுவும் இல்லை.'],
[18,'The inside is shielded: E = 0. (Safe in a car during lightning.)','உள்ளே பாதுகாப்பு: E = 0. (மின்னலின்போது காருக்குள் பாதுகாப்பு.)']],
draw:function(a){
  var bx0=55,bx1=105,by0=25,by1=65,y;
  var box=a.step>=1?a.s(1):0;
  for(y=10;y<=82;y+=6){var hit=y>by0&&y<by1&&a.step>=1&&box>0.9;if(!hit)a.arrow(6,y,154,y,'#b9a3d4',0.6,2.6);else{a.arrow(6,y,bx0-1,y,'#b9a3d4',0.6,2.6);a.arrow(bx1+1,y,154,y,'#b9a3d4',0.6,2.6)}}
  if(a.step>=1){a.al(box);a.rect(bx0,by0,bx1-bx0,by1-by0,'#9aa7b2','#46535f',1.2);a.rect(bx0+4,by0+4,bx1-bx0-8,by1-by0-8,C.bg,null);a.al(1)}
  if(a.step>=2){var k=a.p(11.2,14);a.al(k);var j;for(j=0;j<6;j++){a.text('−',bx0-3,by0+4+j*6.4,C.neg,5,'center',true);a.text('+',bx1+3,by0+4+j*6.4,C.pos,5,'center',true)}a.al(1)}
  if(a.step>=3){a.text('E = 0',80,45,C.grn,8,'center',true)}
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(1,n)},C=TA.COL,sin=Math.sin,cos=Math.cos,PI=Math.PI,H=Math.hypot;
function conn(a,x,y,k){var i;for(i=0;i<k;i++)a.text('+',x+i*0,y,C.pos,4)}
/* T26 electrostatic induction */
R(I(26),{fig:'Figure 1.39 – Section 1.7.3',dur:34,caps:[
[0,'A neutral metal sphere: equal + and − charges.','நடுநிலை உலோகக் கோளம்: சம + , − மின்னூட்டங்கள்.'],
[6,'Bring a +rod near: electrons move toward it.','+ தண்டை அருகில் கொண்டுவர: எலக்ட்ரான்கள் அதை நோக்கி நகரும்.'],
[13,'Touch the far side to earth: electrons flow in from the ground.','தொலைப்பக்கத்தை தரையுடன் இணைக்க: தரையிலிருந்து எலக்ட்ரான்கள் வரும்.'],
[21,'Remove the earth wire first, then the rod.','முதலில் தரைக்கம்பியை, பின் தண்டை நீக்குக.'],
[28,'The sphere is left with extra electrons: negatively charged.','கோளம் கூடுதல் எலக்ட்ரான்களுடன்: எதிர்மின் பெற்றது.']],
draw:function(a){
  var cx=95,cy=40,Rr=18,i;a.circ(cx,cy,Rr,'#e4ebf1','#6b7a88',1.2);
  var rodx=a.step===0?-30:a.step===1?a.lerp(-30,30,a.s(1)):a.step<=2?30:a.step===3?a.lerp(30,-30,a.p(24,27)):-30;
  if(rodx>-25){a.rect(rodx-26,cy-4,52,8,'#f7c6c8',C.pos,0.6,4);for(i=0;i<5;i++)a.text('+',rodx-20+i*10,cy,C.pos,5,'center',true);a.lbl('+ rod','+ தண்டு',rodx,cy-9,C.pos,4.8,'center',true)}
  var sh=a.step===1?a.s(1):(a.step===2||a.step===3&&a.t<25)?1:a.step===3?a.lerp(1,1,0):(a.step>=4?1-a.s(4)*1:0);
  if(a.step===3&&a.t>=24)sh=1-a.p(24,27)*0;
  if(a.step>=4)sh=1-a.s(4);
  var n=8;
  for(i=0;i<n;i++){var th=PI*2*i/n+0.3,px=cx+10*cos(th),py=cy+10*sin(th);a.p1(px,py,1.3);var ex=cx+6*cos(th+0.4)*1,ey=cy+6*sin(th+0.4);a.e(cx+11.5*cos(th+0.4)-sh*3.5,cy+11.5*sin(th+0.4),1.3)}
  if(a.step>=2&&a.step<=3){/* extra electrons from earth */
    var wp=[[cx+Rr,cy],[cx+Rr+12,cy],[cx+Rr+12,82],[cx+Rr+12,82]];a.wire(wp,C.wire,0.7);a.line(cx+Rr+6,82,cx+Rr+18,82,C.ink,0.8);a.line(cx+Rr+8,85,cx+Rr+16,85,C.ink,0.7);a.line(cx+Rr+10,88,cx+Rr+14,88,C.ink,0.7);a.text('Earth',cx+Rr+12,78,C.ink,4.6,'center',true);
    if(a.step===2){var f=a.s(2);for(i=0;i<3;i++){var q=(f*1.2+i*0.3)%1;var pp=a.at(wp,1-q);a.e(pp[0],pp[1],1.3)}}
    if(a.step===3&&a.t<24){a.al(1)}}
  if(a.step>=4||(a.step===3&&a.t>=21)){var ex2=3,m=0;for(i=0;i<ex2;i++){a.e(cx+14*cos(PI*(0.1+i*0.7)),cy+14*sin(PI*(0.1+i*0.7)),1.3)}}
  if(a.step===4)a.tag('Net charge −',95,12,C.neg,6.5);
}});
/* T27 dielectrics */
R(I(27),{fig:'Figures 1.42 and 1.43 – Sections 1.7.4, 1.7.5',dur:28,caps:[
[0,'Dielectric (insulator): its molecules are tiny dipoles, pointing everywhere.','மின்காப்பு: மூலக்கூறுகள் சிறு இருமுனைகள்; எல்லாத் திசையிலும்.'],
[6,'Apply field E₀: the dipoles turn along the field.','புலம் E₀ செலுத்த: இருமுனைகள் புலத்தின் திசையில் திரும்பும்.'],
[13,'Surface charges appear: − on the left face, + on the right face.','மேற்பரப்பில் மின்னூட்டம்: இடப்பக்கம் −, வலப்பக்கம் +.'],
[19,'They make an opposite field E′. Net field E = E₀ − E′ is smaller.','இவை எதிர்ப்புலம் E′ தரும். நிகரப்புலம் E = E₀ − E′ குறைவு.']],
draw:function(a){
  var x0=45,x1=115,y0=18,y1=72,i,j;a.rect(x0,y0,x1-x0,y1-y0,'#f3ecd9','#b79e63',1.1,3);
  var al=a.step===0?0:a.step===1?a.s(1):1;
  for(i=0;i<5;i++)for(j=0;j<4;j++){var cx=x0+9+i*13,cy=y0+9+j*14,ang0=(i*2.3+j*1.7)%6.28-3.14,ang=ang0*(1-al);var dx=cos(ang)*4.2,dy=sin(ang)*4.2;a.line(cx-dx,cy-dy,cx+dx,cy+dy,'#7a6a45',0.6);a.circ(cx+dx,cy+dy,1.5,C.pos);a.circ(cx-dx,cy-dy,1.5,C.neg)}
  if(a.step>=1){var k=a.step===1?a.s(1):1;[26,40,54,68].forEach(function(y){a.al(a.step>=3?0.9:1);a.arrow(6,y,6+34*k,y,C.fld,0.9,3);a.al(1)});a.text('E₀',24,12,C.fld,6.5,'center',true)}
  if(a.step>=2){var o=a.step===2?a.s(2):1;a.al(o);for(j=0;j<5;j++){a.text('−',x0-3.5,y0+6+j*11,C.neg,6,'center',true);a.text('+',x1+3.5,y0+6+j*11,C.pos,6,'center',true)}a.al(1)}
  if(a.step>=3){var m=a.step===3?a.s(3):1;a.arrow(x1-8,45,x1-8-24*m,45,C.org,1.5,3.4);a.text("E′",80,52,C.org,6.2,'center',true);a.tag('E = E₀ − E′',132,20,C.grn,6.2)}
}});
/* T28 dielectric strength */
R(I(28),{fig:'Section 1.7.6',dur:26,caps:[
[0,'An insulator between two plates.','இரு தகடுகளுக்கிடையே ஒரு மின்காப்பு.'],
[5,'Raise the voltage: the field inside grows.','மின்னழுத்தத்தை உயர்த்த: உள்ளே புலம் அதிகரிக்கும்.'],
[12,'Too strong a field (above the dielectric strength): breakdown.','புலம் மிக அதிகம் (மின்காப்பு வலிமையைத் தாண்டினால்): துளைத்தல்.'],
[19,'The insulator suddenly conducts: a spark.','காப்பு திடீரெனக் கடத்தும்: தீப்பொறி.']],
draw:function(a){
  var v=a.step===0?0.1:a.step===1?a.lerp(0.1,0.95,a.s(1)):1;
  a.rect(40,18,60,4,C.pos);a.rect(40,64,60,4,C.neg);a.rect(40,22,60,42,'#f3ecd9','#b79e63',0.8);a.text('+',36,20,C.pos,7,'right',true);a.text('−',36,66,C.neg,7,'right',true);
  var i;for(i=0;i<6;i++){var x=48+i*9;a.arrow(x,26,x,26+14*v*2.2,C.fld,0.5+v*0.8,2.6)}
  a.rect(120,12,16,66,'#eef3f7','#9ab',0.5);a.rect(120,78-62*v,16,62*v,v>0.9?C.pos:C.org);a.line(118,78-62*0.9,138,78-62*0.9,C.pos,0.7,[2,1.5]);a.text('limit',128,10,C.pos,4.8,'center',true);a.text('E',128,84,C.ink,5.5,'center',true);
  if(a.step>=2&&a.t>12.5){var k=a.p(12.5,16),pts=[[70,22],[66,30],[73,38],[67,46],[72,54],[70,64]];var n=Math.max(2,Math.floor(pts.length*k));var fl=(Math.floor(a.t*8)%2);a.al(a.step>=3?(fl?1:0.5):1);a.poly(pts.slice(0,n),null,'#ffd000',2.4,false);a.poly(pts.slice(0,n),null,'#fff',0.7,false);a.al(1)}
  if(a.step>=3)a.tag('Breakdown',80,82,C.pos,6.5);
}});
/* T29 capacitor charging */
R(I(29),{fig:'Figure 1.46 – Section 1.8.1',dur:30,caps:[
[0,'A capacitor: two plates, and a battery.','மின்தேக்கி: இரு தகடுகள், ஒரு மின்கலம்.'],
[5,'Switch on: electrons leave the top plate and go to the bottom plate.','இணைத்ததும்: மேல் தகட்டிலிருந்து எலக்ட்ரான்கள் கீழ்த் தகட்டிற்குச் செல்லும்.'],
[13,'Top plate gets +Q, bottom plate gets −Q.','மேல் தகடு +Q, கீழ்த் தகடு −Q பெறும்.'],
[21,'Plates have the battery voltage: flow stops. C = Q / V','தகடுகள் மின்கல மின்னழுத்தம் பெற, ஓட்டம் நிற்கும். C = Q / V']],
draw:function(a){
  var ch=a.step===0?0:a.step===1?a.p(5,13)*0.6:a.step===2?0.6+0.4*a.p(13,21):1;
  var path=[[85,30],[85,16],[28,16],[28,42],[28,50],[28,72],[85,72],[85,56]];
  a.wire([[85,30],[85,16],[28,16],[28,36]]);a.wire([[28,50],[28,72],[85,72],[85,56]]);a.bat(28,43,12);a.text('+',23,36,C.pos,5,'center',true);
  a.rect(60,30,50,2.4,'#c75a5a');a.rect(60,54,50,2.4,'#4a7fc7');
  var n=Math.round(8*ch),i;for(i=0;i<8;i++){if(i<n){a.p1(64+i*6,27.5,1.2);a.e(64+i*6,59,1.2)}}
  var speed=a.step===0?0:(1-ch)*(a.step>=3?0:1);if(a.step===3)speed=Math.max(0,1-a.r(3)*3);
  if(speed>0.02){a.flow(path.slice(0,1).concat(path.slice(1)),6,0.25*speed,C.neg,1.2)}
  if(ch>0.1){var y;for(y=0;y<6;y++){a.al(ch);a.arrow(64+y*8,33,64+y*8,53,C.fld,0.5,2.2);a.al(1)}}
  if(a.step>=3)a.tag('C = Q / V',130,45,C.fld,7);
  a.text('Q',118,29,C.pos,5.4,'left',true);a.text('Q',118,58,C.neg,5.4,'left',true);
}});
/* T30 energy stored */
R(I(30),{fig:'Section 1.8.2',dur:28,caps:[
[0,'An empty capacitor: charge Q = 0, voltage V = 0.','காலியான மின்தேக்கி: Q = 0, V = 0.'],
[5,'Move a tiny charge dq across: work = V dq (V is small).','சிறு dq ஐ மாற்ற: வேலை = V dq (V சிறிது).'],
[11,'As Q grows, V = Q/C grows: more work for each dq.','Q அதிகரிக்க, V = Q/C அதிகரிக்கும்: ஒவ்வொரு dq க்கும் வேலை அதிகம்.'],
[18,'Total work = area of the triangle = ½ Q V.','மொத்த வேலை = முக்கோணப் பரப்பு = ½ Q V.'],
[23,'U = ½ Q V = ½ C V² = Q² / 2C','U = ½ Q V = ½ C V² = Q² / 2C']],
draw:function(a){
  var q=a.step===0?0:a.step===1?0.08:a.step===2?a.lerp(0.08,1,a.s(2)):1;
  a.rect(14,24,34,3,C.pos);a.rect(14,52,34,3,C.neg);var n=Math.round(q*6),i;for(i=0;i<n;i++){a.p1(18+i*5.5,21,1.1);a.e(18+i*5.5,58,1.1)}
  var y;for(y=0;y<4&&q>0.05;y++)a.arrow(20+y*8,30,20+y*8,50,C.fld,0.4,2);
  a.line(70,80,70,14,C.ink,0.6);a.line(70,80,150,80,C.ink,0.6);a.text('V',66,12,C.ink,6,'center',true);a.text('Q',152,85,C.ink,6,'center',true);
  a.line(70,80,140,22,'#9a86b8',0.8);
  var qx=70+q*70,vy=80-q*58;
  if(a.step>=1&&a.step<=1){a.rect(70+0.08*70-2,80-0.08*58,4,0.08*58,'rgba(217,148,26,0.6)',C.org,0.4);a.text('dq',77,86,C.org,5,'center',true)}
  if(a.step>=2){a.poly([[70,80],[qx,80],[qx,vy]],'rgba(217,148,26,0.35)',C.org,0.8)}
  if(a.step>=2){a.circ(qx,vy,2,C.org)}
  if(a.step>=3){a.text('area = ½ Q V',108,70,C.org,6,'center',true)}
  if(a.step>=4)a.tag('U = ½ C V²',112,34,C.fld,7);
}});
/* T31 dielectric in capacitor */
R(I(31),{fig:'Figure 1.50 – Section 1.8.4',dur:30,caps:[
[0,'A charged capacitor (battery removed). Voltmeter reads V₀.','மின்னேற்றிய மின்தேக்கி (மின்கலம் நீக்கப்பட்டது). V₀ காட்டும்.'],
[6,'Slide a dielectric slab between the plates.','மின்காப்புத் தகட்டை தகடுகளுக்கிடையே நுழைக்கவும்.'],
[13,'Slab faces get induced charges. They make a field against E₀.','தகட்டின் முகங்களில் தூண்டு மின்னூட்டம்; E₀ க்கு எதிர்ப்புலம்.'],
[20,'The field and the voltage fall: V = V₀ / K.','புலமும் மின்னழுத்தமும் குறையும்: V = V₀ / K.'],
[25,'Q is the same, V is smaller, so C = Q / V rises: C = K C₀.','Q அதேதான், V குறைவு, எனவே C = Q / V உயரும்: C = K C₀.']],
draw:function(a){
  var s=a.step===0?0:a.step===1?a.s(1):1;var sx=a.lerp(150,52,s);
  a.rect(40,22,74,3,C.pos);a.rect(40,62,74,3,C.neg);
  var red=a.step<3?(a.step===2?a.s(2)*0.3:0):0.3+0.4*a.s(3);var i;
  for(i=0;i<7;i++){var x=46+i*10.4;a.arrow(x,27,x,27+34*(1-red),C.fld,0.7,2.6)}
  if(a.step>=1){var w=Math.min(110,sx+36);a.al(1);a.rect(Math.max(41,sx),26,Math.min(72,114-sx+0),36,'rgba(243,236,217,0.92)','#b79e63',0.8);a.al(1)}
  if(a.step>=2){var o=a.step===2?a.s(2):1;a.al(o);for(i=0;i<4;i++){a.text('−',54+0,30+i*8,C.neg,5,'center',true);a.text('+',112,30+i*8,C.pos,5,'center',true)}a.al(1)}
  var V=a.step<3?90:a.lerp(90,30,a.s(3));if(a.step>=4)V=30;
  a.circ(134,46,12,'#fff',C.ink,0.8);a.text('V',134,36,C.ink,5,'center',true);a.text(String(Math.round(V)),134,49,C.org,8,'center',true);
  if(a.step>=4)a.tag('C = K C₀',80,82,C.fld,7);
}});
/* T32 series and parallel */
R(I(32),{fig:'Figure 1.52 and 1.53 – Section 1.8.5',dur:36,caps:[
[0,'Series: capacitors joined one after another.','தொடர் இணைப்பு: மின்தேக்கிகள் ஒன்றன்பின் ஒன்றாக.'],
[6,'Same charge Q on each. Voltages add: V = V₁ + V₂ + V₃.','ஒவ்வொன்றிலும் ஒரே Q. மின்னழுத்தம் கூடும்: V = V₁ + V₂ + V₃.'],
[13,'So 1/C = 1/C₁ + 1/C₂ + 1/C₃','எனவே 1/C = 1/C₁ + 1/C₂ + 1/C₃'],
[20,'Parallel: all across the same battery.','பக்க இணைப்பு: எல்லாம் ஒரே மின்கலத்தில்.'],
[26,'Same voltage V. Charges add: Q = Q₁ + Q₂ + Q₃.','ஒரே V. மின்னூட்டம் கூடும்: Q = Q₁ + Q₂ + Q₃.'],
[31,'So C = C₁ + C₂ + C₃','எனவே C = C₁ + C₂ + C₃']],
draw:function(a){
  function capv(x,y,q,col){a.line(x-1.5,y-7,x-1.5,y+7,C.pos,1.6);a.line(x+1.5,y-7,x+1.5,y+7,C.neg,1.6)}
  if(a.step<=2){a.wire([[20,28],[20,18],[130,18],[130,28]]);a.bat(20,40,12);a.wire([[20,52],[20,62],[130,62],[130,52]]);
    [45,75,105].forEach(function(x,i){a.wire([[x-20,40],[x-1.5,40]]);capv(x,40);a.al(a.step>=1?1:0);a.text('+Q',x-9,33,C.pos,4.6,'center',true);a.text('−Q',x+9,48,C.neg,4.6,'center',true);a.al(1);a.text('C'+(i+1),x,54,C.ink,5.2,'center',true);if(a.step>=1){a.text('V'+(i+1),x,29,C.org,5.2,'center',true)}});
    a.wire([[20,40],[43.5,40]]);a.wire([[46.5,40],[73.5,40]]);a.wire([[76.5,40],[103.5,40]]);a.wire([[106.5,40],[130,40]]);a.wire([[130,28],[130,40]]);
    if(a.step===0||a.step===1)a.flow([[20,40],[130,40]],5,0.05*(a.step===0?1:0.3),C.neg,0.9);
    if(a.step>=1)a.tag('V = V₁ + V₂ + V₃',80,80,C.org,6);
    if(a.step===2)a.tag('1/C = 1/C₁ + 1/C₂ + 1/C₃',80,8,C.fld,6.2)}
  else{a.wire([[20,22],[130,22]]);a.wire([[20,22],[20,34]]);a.bat(20,46,12);a.wire([[20,58],[20,70],[130,70]]);
    [50,80,110].forEach(function(x,i){a.wire([[x,22],[x,38]]);a.line(x-7,38.5,x+7,38.5,C.pos,1.6);a.line(x-7,42.5,x+7,42.5,C.neg,1.6);a.wire([[x,43],[x,70]]);a.text('C'+(i+1),x+11,40.5,C.ink,5.2,'center',true);if(a.step>=4){a.text('+Q'+(i+1),x,32,C.pos,4.6,'center',true);a.text('V',x,76,C.org,5,'center',true)}});
    a.wire([[130,22],[130,70]]);
    if(a.step===3){a.flow([[20,22],[130,22]],5,0.05,C.neg,0.9)}
    if(a.step===4)a.tag('V is the same',80,10,C.org,6.2);
    if(a.step>=4&&a.step<5)a.tag('Q = Q₁ + Q₂ + Q₃',80,84,C.org,6);
    if(a.step===5)a.tag('C = C₁ + C₂ + C₃',80,84,C.fld,7)}
}});
/* T33 distribution of charge in a conductor */
R(I(33),{fig:'Section 1.9.1',dur:26,caps:[
[0,'Put extra + charge inside a metal sphere.','உலோகக் கோளத்தின் உள்ளே கூடுதல் + மின்னூட்டம் வைக்கவும்.'],
[6,'Like charges repel: they move as far apart as possible.','ஒத்த மின்னூட்டங்கள் விலக்கும்: முடிந்தவரை விலகிச் செல்லும்.'],
[11,'All the charge ends on the outer surface. Inside E = 0.','எல்லா மின்னூட்டமும் வெளிப்பரப்பில்; உள்ளே E = 0.'],
[16,'Uneven shape: more charge on the sharp (pointed) end.','சீரற்ற வடிவம்: கூர்மையான முனையில் அதிக மின்னூட்டம்.']],
draw:function(a){
  var i,n=14;
  if(a.step<3){var cx=80,cy=45,Rr=30;a.circ(cx,cy,Rr,'#e4ebf1','#6b7a88',1.2);var k=a.step===0?0:a.step===1?a.s(1):1;
    for(i=0;i<n;i++){var th=PI*2*i/n,r0=(i%4)*4+2,x0=cx+r0*cos(th*1.7),y0=cy+r0*sin(th*1.9);var x1=cx+(Rr-2)*cos(th),y1=cy+(Rr-2)*sin(th);a.text('+',a.lerp(x0,x1,k),a.lerp(y0,y1,k),C.pos,6,'center',true)}
    if(a.step===2)a.tag('E = 0',cx,cy,C.grn,7)}
  else{var pts=[],m=60;for(i=0;i<m;i++){var th=PI*2*i/m,r=26+(Math.cos(th)>0?18*Math.pow(Math.cos(th),6):0);pts.push([70+r*cos(th)*1.0,45+r*sin(th)*0.8])}a.poly(pts,'#e4ebf1','#6b7a88',1.2);
    for(i=0;i<40;i++){var th=PI*2*i/40,w=0.55+0.45*Math.pow(Math.max(0,cos(th)),3);if(Math.random()<0)continue;var r=26+(cos(th)>0?18*Math.pow(cos(th),6):0);var px=70+r*cos(th),py=45+r*sin(th)*0.8;var dens=(Math.abs(th-0)<0.5||Math.abs(th-PI*2)<0.5)?1:(Math.abs(th)<1.0||Math.abs(th-PI*2)<1.0)?0.5:0.2;if(i%Math.round(1/Math.max(0.2,Math.min(1,dens)))===0||dens>0.9)a.text('+',px,py,C.pos,5,'center',true)}
    a.arrow(118,45,112,45,C.pos,0.01,0.1);a.lbl('Sharp end: more +','கூர்முனை: அதிக +',140,45,C.pos,5.2,'center',true);a.lbl('Flat side: less +','தட்டைப்பகுதி: குறைவு',55,84,C.grey,5,'center',true)}
}});
/* T34 corona discharge, lightning conductor */
R(I(34),{fig:'Sections 1.9.2 and 1.9.3',dur:32,caps:[
[0,'A pointed conductor: charge crowds at the sharp tip.','கூரான கடத்தி: கூர்முனையில் மின்னூட்டம் நெருங்கியிருக்கும்.'],
[6,'Very strong field at the tip ionises the air: charges stream away (corona).','முனையில் வலுவான புலம் காற்றை அயனியாக்கும்: மின்னூட்டம் வெளியேறும் (கொரோனா).'],
[13,'Lightning conductor: a pointed metal rod on a building, joined to the earth.','மின்னல் கடத்தி: கட்டிடத்தின் மேல் கூர்முனைக் கம்பி; தரையுடன் இணைப்பு.'],
[20,'Charged cloud above: the rod leaks charge quietly into the air.','மேலே மின்னூட்ட மேகம்: கம்பி அமைதியாக மின்னூட்டத்தை வெளியேற்றும்.'],
[27,'A lightning strike goes safely through the rod to the ground.','மின்னல் தாக்கம் கம்பி வழியாக பாதுகாப்பாகத் தரைக்குச் செல்லும்.']],
draw:function(a){
  var i;
  if(a.step<2){var pts=[[40,70],[40,40],[60,25],[100,45],[120,70]];a.poly([[35,75],[35,45],[75,10],[125,50],[125,75]],'#e4ebf1','#6b7a88',1.2);
    for(i=0;i<6;i++)a.text('+',75-3+((i%3)-1)*3,14+i*0.0+((i/3)|0)*5,C.pos,5.4,'center',true);
    for(i=0;i<5;i++)a.text('+',50+i*18,58,C.pos,3.6,'center',true);
    if(a.step===1){for(i=0;i<9;i++){var f=(a.t*0.6+i/9)%1,ang=-PI/2+(i-4)*0.28;a.al(1-f);a.text('+',75+cos(ang)*f*34,10+sin(ang)*f*34,C.pos,5,'center',true);a.al(1)}a.lbl('Corona','கொரோனா',112,22,C.org,6,'center',true)}}
  else{a.rect(55,52,50,28,'#d8c7a5','#8a7550',1);a.line(80,52,80,34,C.ink,1.4);a.poly([[78.7,36],[80,28],[81.3,36]],C.ink,C.ink,0.3);a.line(80,52,80,52,C.ink,1);
    a.wire([[80,52],[80,60],[108,60],[108,84]],C.ink,1.2);a.line(103,84,113,84,C.ink,1);a.line(105,86.5,111,86.5,C.ink,0.9);
    a.circ(62,10,14,'#9aa7b2');a.circ(82,8,16,'#9aa7b2');a.circ(100,12,13,'#9aa7b2');for(i=0;i<7;i++)a.text('−',56+i*8,10,'#fff',6,'center',true);
    if(a.step===3){for(i=0;i<8;i++){var f=(a.t*0.7+i/8)%1;a.al(1-f*0.5);a.text('+',80+(i%3-1)*6*f,28-f*14,C.pos,5,'center',true);a.al(1)}}
    if(a.step===4){var fl=Math.floor(a.t*10)%2;if(fl||a.t<28){var bolt=[[82,22],[76,30],[81,36],[78,44],[80,52]];a.poly(bolt,null,'#ffd000',2.4,false);a.poly(bolt,null,'#fff',0.7,false)}}}
}});
/* T35 Van de Graaff */
R(I(35),{fig:'Figure 1.59 – Section 1.9.4',dur:36,caps:[
[0,'Parts: hollow metal sphere, belt, two combs, motor.','பகுதிகள்: உள்ளீடற்ற கோளம், பட்டை, இரு சீப்புகள், மோட்டார்.'],
[7,'The lower comb sprays + charge onto the moving belt.','கீழ்ச் சீப்பு நகரும் பட்டையில் + மின்னூட்டத்தைத் தெளிக்கும்.'],
[14,'The belt carries the charge up inside the sphere.','பட்டை மின்னூட்டத்தை கோளத்தின் உள்ளே கொண்டு செல்லும்.'],
[21,'The upper comb collects it. It moves to the outside of the sphere.','மேல் சீப்பு அதைச் சேகரிக்கும்; அது கோளத்தின் வெளிப்பரப்பிற்குச் செல்லும்.'],
[29,'Voltage rises very high until a spark jumps.','மின்னழுத்தம் மிக உயர்ந்து தீப்பொறி பாயும்.']],
draw:function(a){
  var i,cx=70,cy=26;
  a.rect(64,42,12,42,'#c9d3dc','#6b7a88',0.8);a.circ(70,44,3.2,'#6b7a88');a.circ(70,80,3.2,'#6b7a88');
  var bx1=66.5,bx2=73.5;a.line(bx1,44,bx1,80,'#333',1.4);a.line(bx2,44,bx2,80,'#333',1.4);
  a.circ(cx,cy,22,'#e4ebf1','#6b7a88',1.4);a.rect(64,42,12,4,'#c9d3dc',null);
  /* lower comb */
  a.rect(34,74,22,4,'#9aa7b2');a.line(56,76,64,78,C.ink,0.8);a.text('+ source',40,84,C.ink,4.6,'center',true);
  a.lbl('Comb','சீப்பு',48,70,C.ink,4.4,'center');
  /* upper comb */
  a.line(60,44,66,44,C.ink,0.8);a.lbl('Comb','சீப்பு',54,40,C.ink,4.4,'center');
  /* charges on belt moving up on right side, down on left */
  var up=a.step>=1;
  if(up){var kk=a.step===1?a.s(1):1;for(i=0;i<5;i++){var f=((a.t*0.07)+i/5)%1;var y=80-f*36;a.al(kk);a.text('+',bx2+0.5,y,C.pos,4.4,'center',true);a.al(1)}}
  /* sphere charge accumulating */
  var acc=a.step<3?0:a.step===3?a.s(3):1;var n=Math.round(acc*18);for(i=0;i<n;i++){var th=PI*2*i/18+0.2;a.text('+',cx+22*cos(th)*0.92,cy+22*sin(th)*0.92,C.pos,5.4,'center',true)}
  if(a.step>=3){a.rect(132,16,16,60,'#eef3f7','#9ab',0.5);var vv=a.step===3?a.s(3)*0.8:0.8+0.2*a.p(29,34);a.rect(132,76-60*vv,16,60*vv,C.org);a.text('V',140,10,C.ink,6,'center',true)}
  if(a.step>=4){a.circ(112,40,6,'#c9d3dc','#6b7a88',1);a.text('earthed',112,52,C.ink,4.4,'center');if(a.t>31){var fl=Math.floor(a.t*9)%2;if(fl){var bolt=[[92,30],[98,36],[102,32],[107,38]];a.poly(bolt,null,'#ffd000',2.2,false);a.poly(bolt,null,'#fff',0.6,false)}}}
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(2,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI,H=Math.hypot;
var RN=K.shuf(60,11);
/* T01 current */
R(I(1),{fig:'Figure 2.1 – Section 2.1',dur:28,caps:[
[0,'A metal wire: free electrons move in all directions. No net flow.','உலோகக் கம்பி: தனித்த எலக்ட்ரான்கள் எல்லாத் திசையிலும். நிகர ஓட்டம் இல்லை.'],
[6,'Connect a battery: an electric field is set up in the wire.','மின்கலம் இணைக்க: கம்பியில் மின்புலம் உருவாகும்.'],
[12,'Electrons drift slowly towards the + terminal.','எலக்ட்ரான்கள் + முனை நோக்கி மெதுவாக நகரும்.'],
[19,'Conventional current I is drawn the opposite way (+ to −).','வழக்க மின்னோட்டம் I எதிர்த்திசையில் (+ இலிருந்து −).'],
[24,'I = Q / t : charge passing in one second.','I = Q / t : ஒரு நொடியில் கடக்கும் மின்னூட்டம்.']],
draw:function(a){
  var i;a.rect(30,34,100,20,'#dfe6ec','#7b8895',1,10);
  var on=a.step>=1?a.s(1):0,dr=a.step<2?0:a.step===2?a.s(2):1;
  for(i=0;i<16;i++){var bx=38+(i%8)*11.5,by=39+((i/8)|0)*10;var x=bx+sin(a.t*2+i*1.7)*3-dr*(a.t*2.2%11.5)*(1)+0,y=by+cos(a.t*2.3+i)*2.4;if(dr>0.02){x=((bx-a.t*dr*4.2-30)%96+96)%96+32;}a.e(x,y,1.5)}
  K.cell(a,18,44,'');a.text('+',12,37,C.pos,6,'center',true);a.text('−',24,37,C.neg,6,'center',true);
  a.wire([[30,44],[24,44]]);a.wire([[21,44],[10,44],[10,70],[148,70],[148,44],[130,44]]);
  a.wire([[10,44],[12,44]]);
  if(a.step>=1){a.al(on);a.arrow(40,24,120,24,C.fld,1,3.4);a.text('E',80,19,C.fld,6,'center',true);a.al(1)}
  if(a.step>=3){var k=a.step===3?a.s(3):1;a.arrow(60+0,62,100*k+(1-k)*60,62,C.org,1.6,4);a.text('I',80,60,C.org,6.5,'center',true)}
  if(a.step>=4){a.tag('I = Q / t',112,84,C.fld,7)}
}});
/* T02 drift velocity */
R(I(2),{fig:'Figure 2.2 – Section 2.2',dur:26,caps:[
[0,'An electron bounces randomly between the metal ions (thermal motion).','எலக்ட்ரான் உலோக அயனிகளுடன் மோதி தறிகெட்டு அலையும் (வெப்ப இயக்கம்).'],
[7,'Apply E: between collisions the electron is pushed against E.','E செலுத்த: மோதல்களுக்கிடையே எலக்ட்ரான் E க்கு எதிராகத் தள்ளப்படும்.'],
[15,'Result: a slow average motion, the drift velocity v_d.','விளைவு: மெதுவான சராசரி இயக்கம் – இழுப்பு வேகம் v_d.'],
[21,'v_d = e E τ / m  (τ = time between collisions)','v_d = e E τ / m  (τ = மோதல்களுக்கிடையேயான நேரம்)']],
draw:function(a){
  var i,j;for(i=0;i<7;i++)for(j=0;j<3;j++)a.circ(20+i*20,22+j*22,3.4,'#f4b8b8','#c86a6a',0.5),a.text('+',20+i*20,22+j*22,C.pos,4.4,'center',true);
  var E=a.step>=1?1:0;
  var pts=[[12,34]],x=12,y=34,k;for(k=0;k<20;k++){x+=(RN[k]-0.5)*14+E*(4+1.5*k*0.05)*(-1)*-1*(-1)*-1;y+=(RN[k+20]-0.5)*16;x=Math.max(8,Math.min(150,x+(a.step>=1?-4.5:0)*-1));y=Math.max(10,Math.min(80,y));pts.push([x,y])}
  /* path positions use deterministic zigzag; with E the path is biased to the left */
  var pp=[[130,44]],cx=130,cy=44;for(k=0;k<18;k++){cx+=(RN[k]-0.5)*22-(a.step>=1?3.2:0);cy+=(RN[k+20]-0.5)*24;cy=Math.max(12,Math.min(78,cy));cx=Math.max(8,Math.min(152,cx));pp.push([cx,cy])}
  var prog=a.p(0,26)*0+((a.t*0.55)%1),show=Math.floor(prog*17)+1;if(a.step>=1){show=17}
  var seg=pp.slice(0,Math.max(2,show));a.poly(seg,null,'#4a7fc7',0.8,false);var cur=a.at(pp.slice(0,Math.max(2,show)),1);a.e(cur[0],cur[1],2);
  if(a.step>=1){a.arrow(70,88,30,88,C.org,0.01,0.1);a.arrow(50,6,110,6,C.fld,1.1,3.4);a.text('E',80,2,C.fld,5.5,'center',true);a.arrow(110,12,60,12,C.org,1.1,3.4);a.text('force on e⁻',85,16,C.org,4.6,'center',true)}
  if(a.step>=2){a.arrow(125,50,35,50+0,C.grn,1.8,4.4);a.tag('v_d (net drift)',80,62,C.grn,5.6)}
  if(a.step>=3)a.tag('v_d = eEτ / m',80,84,C.fld,7)
}});
/* T03 microscopic model */
R(I(3),{fig:'Figure 2.3 – Section 2.3',dur:26,caps:[
[0,'A wire of area A. Electrons drift with speed v_d.','A பரப்புள்ள கம்பி. எலக்ட்ரான்கள் v_d வேகத்தில் நகரும்.'],
[6,'In time Δt, electrons in the length v_d Δt cross the end.','Δt நேரத்தில் v_d Δt நீளத்திலுள்ள எலக்ட்ரான்கள் முனையைக் கடக்கும்.'],
[13,'Number = n A v_d Δt  (n = electrons per m³)','எண்ணிக்கை = n A v_d Δt  (n = ஒரு m³ இல் எலக்ட்ரான்கள்)'],
[19,'I = n A v_d e','I = n A v_d e']],
draw:function(a){
  var i,j;a.rect(18,26,124,32,'#dfe6ec','#7b8895',1,6);
  var off=(a.t*7)%12;for(i=0;i<12;i++)for(j=0;j<3;j++){var x=((26+i*10-off)%124+124)%124+18,y=33+j*10;a.e(x,y,1.5)}
  a.line(120,22,120,62,C.org,1.2,[2,2]);a.text('A',126,20,C.org,6,'center',true);
  if(a.step>=1){var k=a.step===1?a.s(1):1;a.al(0.9);a.rect(120-60*k,26,60*k,32,'rgba(217,148,26,0.28)',C.org,0.8);a.al(1);a.arrow(60,70,40,70,C.grn,0.01,0.1);a.line(60,66,120,66,C.org,0.7);a.arrow(100,66,120,66,C.org,0.7,2.5);a.text('v_d Δt',90,73,C.org,6,'center',true)}
  if(a.step>=2)a.tag('N = n A v_d Δt',60,12,C.fld,6.6);
  if(a.step>=3)a.tag('I = n A v_d e',110,84,C.fld,7.5);
}});
/* T04 Ohm's law */
R(I(4),{fig:'Figure 2.5 – Section 2.4',dur:28,caps:[
[0,'A circuit: battery, resistor R, ammeter, voltmeter.','மின்சுற்று: மின்கலம், மின்தடை R, அம்மீட்டர், வோல்ட்மீட்டர்.'],
[5,'V = 2 volt gives I = 1 A.','V = 2 வோல்ட் → I = 1 A.'],
[11,'V = 4 volt gives I = 2 A.','V = 4 வோல்ட் → I = 2 A.'],
[17,'V = 6 volt gives I = 3 A.','V = 6 வோல்ட் → I = 3 A.'],
[23,'I is proportional to V, so V / I = R is constant.','I ∝ V , எனவே V / I = R மாறிலி.']],
draw:function(a){
  var V=a.step<=1?2:a.step===2?4:6;if(a.step>=4)V=6;var Ia=V/2;
  K.box(a,14,26,92,70);K.cell(a,14,48,'');a.rect(10,40,10,16,C.bg,null);K.cell(a,14,48,'V');K.res(a,40,26,34,'R = 2 Ω');
  a.rect(48,62,0,0);K.meter(a,53,70,'A',C.grn,6);a.rect(40,64,26,12,C.bg,null);K.meter(a,53,70,'A',C.grn,6);
  K.meter(a,53,50,'V',C.neg,6);a.wire([[40,26],[40,50],[46,50]]);a.wire([[74,26],[74,50],[60,50]]);
  a.text(Ia.toFixed(0)+' A',53,81,C.grn,5.4,'center',true);a.text(V+' V',53,59,C.neg,5.4,'center',true);
  K.axes(a,108,76,46,58,'V','I');
  var pts=[[108,76],[108+V*7.4,76-V*9]];a.line(108,76,108+6*7.4,76-6*9,'#d6c9ea',0.7);
  var n=a.step>=4?3:a.step-0;var i;for(i=1;i<=Math.min(3,a.step>=4?3:a.step);i++){a.circ(108+i*2*7.4,76-i*2*9,1.9,C.org)}
  if(a.step>=4){a.line(108,76,108+6*7.4,76-6*9,C.fld,1.1);a.tag('V / I = R',130,18,C.fld,6.4)}
}});
/* T05 resistivity */
R(I(5),{fig:'Section 2.5',dur:28,caps:[
[0,'A wire of length L and area A has resistance R.','L நீளம், A பரப்புள்ள கம்பியின் மின்தடை R.'],
[6,'Double the length: electrons collide more. R doubles.','நீளம் இரு மடங்கு: மோதல் அதிகம்; R இரு மடங்கு.'],
[13,'Double the area: more paths side by side. R halves.','பரப்பு இரு மடங்கு: பக்கவாட்டில் அதிகப் பாதைகள்; R பாதி.'],
[20,'R = ρ L / A  (ρ = resistivity of the material)','R = ρ L / A  (ρ = பொருளின் மின்தடை எண்)']],
draw:function(a){
  var L=44,A=14;if(a.step===1)L=a.lerp(44,88,a.s(1));if(a.step>=2)L=a.step===2?a.lerp(88,44,0)+0:44;if(a.step===2)L=a.lerp(88,44,a.s(2)>0.01?a.s(2):0);
  if(a.step===2){L=44;A=a.lerp(14,28,a.s(2))}if(a.step>=3){L=44;A=14}
  var x0=20,y=40;a.rect(x0,y-A/2,L,A,'#cfd8df','#7b8895',1,3);
  var i;for(i=0;i<5;i++){var f=(a.t*0.3+i/5)%1;a.e(x0+f*L,y+sin(f*20+i)*A*0.25,1.4)}
  a.line(x0,y+22,x0+L,y+22,C.org,0.7);a.text('L',x0+L/2,y+28,C.org,6,'center',true);a.text('A',x0-5,y,C.grn,6,'center',true);
  var Rv=(L/44)/(A/14);a.rect(120,12,18,66,'#eef3f7','#9ab',0.5);a.rect(120,78-Math.min(60,30*Rv),18,Math.min(60,30*Rv),C.org);a.text('R',129,8,C.ink,6,'center',true);a.text(Rv.toFixed(1)+'×',129,84,C.org,5.5,'center',true);
  if(a.step>=3)a.tag('R = ρL / A',70,84,C.fld,7.5);
}});
/* T06 resistors in series and parallel */
R(I(6),{fig:'Figures 2.9 and 2.10 – Section 2.6',dur:34,caps:[
[0,'Series: one path. The same current I flows through all.','தொடர்: ஒரே பாதை. எல்லாவற்றிலும் ஒரே மின்னோட்டம் I.'],
[6,'Voltages add up: V = V₁ + V₂ + V₃','மின்னழுத்தங்கள் கூடும்: V = V₁ + V₂ + V₃'],
[12,'R = R₁ + R₂ + R₃  (bigger than each)','R = R₁ + R₂ + R₃  (ஒவ்வொன்றையும் விடப் பெரியது)'],
[18,'Parallel: many paths. Same voltage V across each.','பக்க இணைப்பு: பல பாதைகள். ஒவ்வொன்றிலும் ஒரே V.'],
[25,'Currents add up: I = I₁ + I₂ + I₃','மின்னோட்டங்கள் கூடும்: I = I₁ + I₂ + I₃'],
[30,'1/R = 1/R₁ + 1/R₂ + 1/R₃  (smaller than each)','1/R = 1/R₁ + 1/R₂ + 1/R₃  (ஒவ்வொன்றையும் விடச் சிறியது)']],
draw:function(a){
  if(a.step<=2){K.box(a,12,24,148,66);K.cell(a,12,45,'');a.rect(8,38,10,14,C.bg,null);K.cell(a,12,45,'');
    [30,68,106].forEach(function(x,i){a.rect(x-1,19,34,10,C.bg,null);K.res(a,x,24,32,'R'+(i+1));if(a.step>=1)a.text('V'+(i+1),x+16,32,C.neg,5,'center',true)});
    a.flow([[12,24],[148,24],[148,66],[12,66],[12,24]],12,0.04,C.pos,1);a.text('I',150,45,C.org,6,'left',true);
    if(a.step===1)a.tag('V = V₁ + V₂ + V₃',80,82,C.neg,6.4);if(a.step===2)a.tag('R = R₁ + R₂ + R₃',80,82,C.fld,7)}
  else{a.wire([[14,20],[146,20]]);a.wire([[14,70],[146,70]]);a.wire([[14,20],[14,38]]);K.cell(a,14,45,'');a.wire([[14,52],[14,70]]);a.wire([[146,20],[146,70]]);
    [50,80,110].forEach(function(x,i){a.wire([[x,20],[x,32]]);K.res(a,x-1,0,0);a.rect(x-4,32,8,26,'#fbe8d2','#c2701b',0.9,1.5);a.text('R'+(i+1),x+12,45,C.ink,5.2,'center',true);a.wire([[x,58],[x,70]]);
      if(a.step>=4)a.text('I'+(i+1),x-9,27,C.org,4.8,'center',true);a.flow([[x,20],[x,70]],3,0.12*(1+i*0.4),C.pos,0.9)});
    if(a.step===3)a.tag('Same V across each',80,84,C.neg,6.2);if(a.step===4)a.tag('I = I₁ + I₂ + I₃',80,84,C.org,6.4);if(a.step===5)a.tag('1/R = 1/R₁ + 1/R₂ + 1/R₃',80,84,C.fld,6.2)}
}});
/* T07 colour code */
R(I(7),{fig:'Figure 2.13 – Section 2.7',dur:26,caps:[
[0,'A carbon resistor has 4 coloured bands.','கார்பன் மின்தடையில் 4 வண்ணப் பட்டைகள்.'],
[5,'Band 1 and 2 are digits: yellow = 4, violet = 7.','பட்டை 1, 2 இலக்கங்கள்: மஞ்சள் = 4, ஊதா = 7.'],
[11,'Band 3 is the multiplier: red = ×100.','பட்டை 3 பெருக்கல்: சிவப்பு = ×100.'],
[17,'Band 4 is tolerance: gold = ±5 %.','பட்டை 4 சகிப்புத்தன்மை: தங்கம் = ±5 %.'],
[22,'R = 47 × 100 = 4700 Ω = 4.7 kΩ ± 5 %','R = 47 × 100 = 4700 Ω = 4.7 kΩ ± 5 %']],
draw:function(a){
  a.line(8,40,38,40,C.ink,1.2);a.line(122,40,152,40,C.ink,1.2);a.rect(38,28,84,24,'#e8cf9e','#a98a4a',1,10);
  var cols=['#f2c200','#7b2cbf','#d62828','#d4a017'],xs=[52,68,84,104],nm=['4','7','×100','±5%'];
  cols.forEach(function(c,i){var on=a.step===0||a.step>=4||(i<2&&a.step===1)||(i===2&&a.step===2)||(i===3&&a.step===3);a.al(on?1:0.25);a.rect(xs[i]-3.5,28,7,24,c,null);a.al(1);var sh=(a.step===1&&i<2)||(a.step===2&&i===2)||(a.step===3&&i===3)||a.step===4;if(sh){a.text(nm[i],xs[i],64,C.ink,7,'center',true);a.arrow(xs[i],62.5-3,xs[i],54,C.grey,0.01,0.1)}});
  if(a.step>=1)a.text('1  2  3  4',68,18,C.grey,5,'center',true);
  if(a.step>=4)a.tag('4.7 kΩ ± 5 %',80,84,C.fld,8);
}});
/* T08 temperature dependence */
R(I(8),{fig:'Figure 2.14 – Section 2.8',dur:30,caps:[
[0,'Metal at low T: ions vibrate little; few collisions.','உலோகம் தாழ்வெப்பநிலை: அயனிகள் சிறிது அதிர்வு; மோதல் குறைவு.'],
[6,'Metal at high T: ions shake more; more collisions. Resistivity rises.','உலோகம் உயர்வெப்பநிலை: அயனிகள் அதிகம் அதிரும்; மோதல் அதிகம்; மின்தடை எண் உயரும்.'],
[14,'ρ = ρ₀ [1 + α (T − T₀)]','ρ = ρ₀ [1 + α (T − T₀)]'],
[19,'Semiconductor: heat frees more charge carriers, so resistivity falls.','குறைகடத்தி: வெப்பம் அதிகக் கடத்திகளை விடுவிக்கும்; மின்தடை எண் குறையும்.']],
draw:function(a){
  var amp=a.step===0?1.1:a.step===1?a.lerp(1.1,4,a.s(1)):a.step===2?4:2.5;
  var i,j;if(a.step<=2){for(i=0;i<6;i++)for(j=0;j<3;j++){var x=18+i*14+sin(a.t*(8+i)+j)*amp,y=22+j*20+cos(a.t*(9+j)+i)*amp;a.circ(x,y,3.4,'#f4b8b8','#c86a6a',0.5)}
    var f=(a.t*0.5)%1;a.e(10+f*80,40+sin(f*18)*amp*1.2,1.6);
    var T=a.step===0?0.1:a.step===1?a.lerp(0.1,0.9,a.s(1)):0.9;K.thermo(a,104,16,56,T,'T')}
  else{for(i=0;i<8;i++){var cnt=Math.round(2+6*a.s(3));if(i<cnt)a.e(16+(i%4)*14+sin(a.t*3+i)*3,26+((i/4)|0)*20+cos(a.t*3+i)*3,1.8);a.circ(16+(i%4)*14,26+((i/4)|0)*20,3.4,null,'#c86a6a',0.4)}
    K.thermo(a,104,16,56,a.lerp(0.2,0.9,a.s(3)),'T');a.lbl('more free e⁻','அதிக தனித்த e⁻',32,6,C.neg,5,'center',true)}
  K.axes(a,118,76,38,56,'T','ρ');
  if(a.step<=2){var p=[];for(i=0;i<=10;i++)p.push([118+i*3.4,66-i*3.4*0.9-0]);a.poly(p,null,C.fld,1,false);var kx=118+(a.step===0?0.5:a.step===1?0.5+a.s(1)*8.5:9)*3.4,ky=66-(a.step===0?0.5:a.step===1?0.5+a.s(1)*8.5:9)*3.4*0.9;a.circ(kx,ky,2,C.org)}
  else{var q=[];for(i=0;i<=10;i++)q.push([118+i*3.4,24+i*3.4*1.2]);a.poly(q,null,C.fld,1,false);a.circ(118+a.s(3)*34,24+a.s(3)*34*1.2,2,C.org)}
  if(a.step===2)a.tag('ρ = ρ₀ [1 + α (T − T₀)]',70,84,C.fld,6.2);
}});
/* T09 energy and power */
R(I(9),{fig:'Section 2.9',dur:26,caps:[
[0,'A bulb in a circuit: electrical energy turns into light and heat.','மின்சுற்றிலுள்ள மின்விளக்கு: மின்னாற்றல் ஒளி, வெப்பமாக மாறும்.'],
[6,'Power P = V I (energy per second).','திறன் P = V I (ஒரு நொடிக்கான ஆற்றல்).'],
[12,'With Ohm\'s law: P = I² R = V² / R','ஓம் விதியுடன்: P = I² R = V² / R'],
[18,'Double the voltage: current doubles, power becomes 4 times.','மின்னழுத்தம் 2 மடங்கு: மின்னோட்டம் 2 மடங்கு; திறன் 4 மடங்கு.']],
draw:function(a){
  var V=a.step<3?1:a.lerp(1,2,a.s(3));var P=V*V;K.box(a,14,24,92,68);K.cell(a,14,46,'');a.rect(10,40,10,14,C.bg,null);K.cell(a,14,46,'');
  K.bulb(a,53,24,8,Math.min(1,P/4*1.0),'');a.rect(40,16,26,0,null);
  a.flow([[14,24],[92,24],[92,68],[14,68],[14,24]],10,0.03*V,C.pos,1);
  K.meter(a,36,68,'A',C.grn,5);K.meter(a,70,68,'V',C.neg,5);
  a.rect(112,12,22,66,'#eef3f7','#9ab',0.5);var h=Math.min(62,P*15);a.rect(112,78-h,22,h,C.org);a.text('P',123,8,C.ink,6,'center',true);a.text(P.toFixed(1)+'×',123,84,C.org,5.5,'center',true);
  if(a.step===1)a.tag('P = V I',53,84,C.fld,7);if(a.step===2)a.tag('P = I²R = V²/R',53,84,C.fld,6.4);if(a.step===3)a.text('V ×2 → P ×4',53,84,C.org,6.2,'center',true);
}});
/* T10 emf and internal resistance */
R(I(10),{fig:'Figure 2.19 – Section 2.10',dur:28,caps:[
[0,'A cell has emf ε and a small internal resistance r.','மின்கலத்திற்கு மின்னியக்கு விசை ε மற்றும் சிறு அகத்தடை r உண்டு.'],
[6,'Open circuit: no current. Voltmeter shows the full ε.','திறந்த சுற்று: மின்னோட்டம் இல்லை. வோல்ட்மீட்டர் முழு ε.'],
[13,'Close the switch: current I flows; some voltage is lost inside (Ir).','சுற்றை மூட: I பாயும்; உள்ளே Ir மின்னழுத்தம் இழப்பு.'],
[20,'Terminal voltage V = ε − I r  (less than ε)','முனை மின்னழுத்தம் V = ε − I r  (ε ஐ விடக் குறைவு)']],
draw:function(a){
  var closed=a.step>=2;a.rect(14,34,44,24,'#fff6dd','#d9941a',0.9,3);K.cell(a,28,46,'');a.rect(24,40,14,12,'#fff6dd',null);K.cell(a,28,46,'ε');K.res(a,38,46,16,'r','#8a97a3');a.rect(36,41,20,8,'#fff6dd',null);K.res(a,38,46,16,'r','#8a97a3');
  a.wire([[14,46],[26,46]]);a.wire([[58,46],[70,46],[70,24],[116,24]]);a.wire([[14,46],[14,70],[116,70]]);
  a.rect(108,28,0,0);K.res(a,0,0,0);a.rect(114,24,0,0);a.wire([[116,24],[130,24],[130,70],[116,70]]);a.rect(124,36,12,22,'#fbe8d2','#c2701b',0.8,1.5);a.text('R',130,47,'#c2701b',5.5,'center',true);
  if(closed)a.flow([[14,46],[14,70],[130,70],[130,24],[70,24],[70,46],[58,46]],10,0.05,C.pos,1);
  K.meter(a,92,47,'V',C.neg,6);a.wire([[70,46],[70,47],[86,47]]);a.wire([[98,47],[102,47],[102,70]]);
  var Vt=closed?(a.step>=2?7.4:10):10;a.text(a.step===1?'ε = 10 V':closed?'V = 8 V':'',92,59,C.neg,6,'center',true);
  if(a.step>=2){a.text('Ir = 2 V lost',34,66,C.pos,5,'center',true)}
  if(a.step>=3)a.tag('V = ε − I r',80,84,C.fld,7.5);
}});
/* T11 determination of internal resistance */
R(I(11),{fig:'Figure 2.20 – Section 2.11',dur:28,caps:[
[0,'Vary the rheostat: note voltmeter V and ammeter I.','ரியோஸ்டாட்டை மாற்றி V , I அளவிடுக.'],
[6,'Plot V against I: points lie on a straight line.','V ஐ I க்கு எதிராக வரைக: புள்ளிகள் நேர்கோட்டில்.'],
[14,'The line cuts the V axis at ε.','கோடு V அச்சை ε இல் வெட்டும்.'],
[19,'Slope of the line = − r (internal resistance).','கோட்டின் சரிவு = − r (அகத்தடை).']],
draw:function(a){
  K.box(a,10,26,64,70);K.cell(a,10,48,'ε');a.rect(6,42,10,12,C.bg,null);K.cell(a,10,48,'');K.res(a,24,26,28,'rheostat');
  K.meter(a,37,70,'A',C.grn,6);K.meter(a,37,48,'V',C.neg,6);
  K.axes(a,84,76,68,58,'I','V');
  var k=a.step===0?a.p(0.5,5):1,i,n=6;for(i=0;i<n;i++){if(i/n<k){var I=0.3+i*0.5,V=9-1.6*I;a.circ(84+I*18,76-V*5.4,1.7,C.org)}}
  if(a.step>=1){var f=a.step===1?a.s(1):1;a.line(84,76-9.5*5.4,84+f*5.6*18,76-(9.5-1.6*5.6*f)*5.4,C.fld,1)}
  if(a.step>=2){a.circ(84,76-9.5*5.4,2.4,C.pos);a.text('ε',80,76-9.5*5.4,C.pos,6,'right',true)}
  if(a.step>=3)a.tag('slope = − r',125,30,C.fld,6.6);
}});
/* T12 cells in series */
R(I(12),{fig:'Figure 2.21 – Section 2.12',dur:22,caps:[
[0,'One cell (ε) lights the bulb a little.','ஒரு மின்கலம் (ε) விளக்கைச் சிறிது ஒளிரச் செய்யும்.'],
[6,'Join cells + to −: the emfs add up.','மின்கலங்களை + ஐ − உடன் இணைக்க: மின்னியக்கு விசைகள் கூடும்.'],
[13,'ε = ε₁ + ε₂ , r = r₁ + r₂. Brighter bulb.','ε = ε₁ + ε₂ , r = r₁ + r₂. விளக்கு பிரகாசம்.']],
draw:function(a){
  var two=a.step>=1?a.s(1):0;
  a.wire([[20,66],[20,26],[128,26],[128,66],[84,66]]);K.bulb(a,74,26,8,0.35+0.6*two,'');
  a.wire([[20,66],[34,66]]);K.cell(a,38,66,'ε₁');a.text('−',33,60,C.neg,5.5,'center',true);a.text('+',44,60,C.pos,5.5,'center',true);
  a.wire([[41,66],[55,66]]);
  if(two>0.02){a.al(two);K.cell(a,59,66,'ε₂');a.text('+',65,60,C.pos,5.5,'center',true);a.wire([[62,66],[84,66]]);a.al(1)}
  a.wire([[41,66],[84,66]],two>0.98?'rgba(0,0,0,0)':C.wire);
  a.flow([[20,66],[20,26],[128,26],[128,66],[20,66]],10,0.03*(1+two*0.8),C.pos,1);
  if(a.step>=2)a.tag('ε = ε₁ + ε₂',74,84,C.fld,7);
}});
/* T13 cells in parallel */
R(I(13),{fig:'Figure 2.22 – Section 2.13',dur:22,caps:[
[0,'Two identical cells joined + to + and − to −.','ஒரே மாதிரியான இரு மின்கலங்கள்: + ஐ + உடன், − ஐ − உடன்.'],
[6,'The emf stays ε, but each cell gives only half the current.','மின்னியக்கு விசை ε தான்; ஒவ்வொன்றும் பாதி மின்னோட்டம் தரும்.'],
[13,'Internal resistance halves: r = r₁ r₂ /(r₁ + r₂). Lasts longer.','அகத்தடை பாதி. மின்கலம் நீண்ட நேரம் தாங்கும்.']],
draw:function(a){
  a.wire([[20,22],[128,22]]);a.wire([[20,70],[128,70]]);a.wire([[20,22],[20,34]]);a.wire([[20,58],[20,70]]);a.wire([[128,22],[128,34]]);a.wire([[128,58],[128,70]]);
  K.cell(a,20,46,'');a.rect(14,40,12,12,C.bg,null);K.cell(a,20,46,'ε,r');
  a.wire([[56,22],[56,40]]);a.wire([[56,48],[56,70]]);a.rect(50,38,12,12,C.bg,null);K.cell(a,56,44,'ε,r');
  K.bulb(a,128,46,8,0.6,'');
  a.flow([[20,22],[128,22]],8,0.04,C.pos,1);
  if(a.step>=1){a.arrow(30,16,46,16,C.org,1,3);a.text('I/2',38,11,C.org,5,'center',true);a.arrow(66,64,82,64,C.org,0.01,0.1)}
  if(a.step>=2)a.tag('r = r₁r₂ / (r₁ + r₂)',74,84,C.fld,6.4);
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(2,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI,H=Math.hypot;
/* T14 Kirchhoff first rule */
R(I(14),{fig:'Figure 2.27 – Section 2.14',dur:24,caps:[
[0,'Four wires meet at a junction.','நான்கு கம்பிகள் ஒரு சந்தியில் சேர்கின்றன.'],
[6,'Currents I₁ = 5 A and I₂ = 3 A flow into the junction.','I₁ = 5 A , I₂ = 3 A சந்தியை நோக்கி வருகின்றன.'],
[12,'Currents I₃ = 6 A and I₄ = 2 A flow out.','I₃ = 6 A , I₄ = 2 A சந்தியிலிருந்து வெளியேறுகின்றன.'],
[18,'Charge does not pile up: current in = current out.','மின்னூட்டம் தங்காது: உள்வரும் = வெளிச்செல்லும்.']],
draw:function(a){
  var J=[80,45];a.wire([[14,45],[80,45]]);a.wire([[80,8],[80,45]]);a.wire([[80,45],[146,45]]);a.wire([[80,45],[80,84]]);a.circ(80,45,2.6,C.ink);
  var sp=0.06;
  if(a.step>=1){a.flow([[14,45],[80,45]],5,sp,C.pos,1.1);a.flow([[80,8],[80,45]],3,sp,C.pos,1.1);a.text('I₁ = 5 A',36,38,C.grn,5.8,'center',true);a.text('I₂ = 3 A',100,14,C.grn,5.8,'center',true);a.arrow(40,50,58,50,C.grn,0.01,0.1)}
  if(a.step>=2){a.flow([[80,45],[146,45]],6,sp,C.pos,1.1);a.flow([[80,45],[80,84]],2,sp,C.pos,1.1);a.text('I₃ = 6 A',122,38,C.org,5.8,'center',true);a.text('I₄ = 2 A',108,70,C.org,5.8,'center',true)}
  if(a.step>=3)a.tag('I₁ + I₂ = I₃ + I₄    (8 = 8)',80,86,C.fld,6.2);
}});
/* T15 Kirchhoff second rule */
R(I(15),{fig:'Figure 2.28 – Section 2.15',dur:30,caps:[
[0,'A loop with a 12 V cell and two resistors (4 Ω, 8 Ω). I = 1 A.','12 V மின்கலமும் இரு மின்தடைகளும் (4 Ω, 8 Ω) உள்ள சுற்று. I = 1 A.'],
[6,'Walk round the loop: across the cell, potential rises by 12 V.','சுற்றில் நடக்க: மின்கலத்தில் மின்னழுத்தம் 12 V உயரும்.'],
[13,'Across R₁: drops 4 V. Across R₂: drops 8 V.','R₁ ல்: 4 V குறையும். R₂ ல்: 8 V குறையும்.'],
[21,'Back at the start: total rise = total fall. ΣV = 0','தொடக்கத்திற்கு வர: மொத்த ஏற்றம் = மொத்த இறக்கம். ΣV = 0']],
draw:function(a){
  K.box(a,14,22,84,66);K.cell(a,14,44,'12 V');a.rect(10,38,10,12,C.bg,null);K.cell(a,14,44,'12 V');a.rect(28,17,18,10,C.bg,null);K.res(a,28,22,18,'4 Ω');a.rect(54,17,22,10,C.bg,null);K.res(a,54,22,22,'8 Ω');
  a.flow([[14,22],[84,22],[84,66],[14,66],[14,22]],8,0.04,C.pos,0.9);
  K.axes(a,100,76,52,54,'','V');
  var f=a.step===0?0:a.step===1?a.s(1):a.step===2?1+a.s(2):a.step===3?2+a.s(3)*0+1:3;
  var pts=[[100,76]],lvl=[[0,0],[0.3,12],[0.55,8],[1,0]];
  var seg=[[100,76],[106,76],[106,22],[124,22],[124,76-26*0.55*0+ (8/12)*54-54+54-54+0],[124,76]];
  var P=[[100,76],[106,76],[106,22],[118,22],[118,40],[134,40],[134,76],[152,76]];
  var k=a.step===0?0:a.step===1?a.p(6,13):a.step===2?a.p(13,21):1;var tot=a.step===0?0:a.step===1?0.3*k:a.step===2?0.3+0.7*k:1;
  var n=Math.max(2,Math.floor(P.length*tot+1));if(a.step>=1)a.poly(P.slice(0,Math.min(P.length,n)),null,C.fld,1.2,false);
  if(a.step>=1){var q=a.at(P,Math.min(0.999,tot));a.circ(q[0],q[1],2,C.org)}
  if(a.step>=1)a.text('+12',103,48,C.pos,5.4,'left',true);if(a.step>=2){a.text('−4',121,31,C.neg,5.2,'center',true);a.text('−8',140,58,C.neg,5.2,'center',true)}
  if(a.step>=3)a.tag('+12 − 4 − 8 = 0',80,84,C.fld,6.6);
}});
/* T16 Wheatstone bridge */
R(I(16),{fig:'Figure 2.29 – Section 2.16',dur:30,caps:[
[0,'Four resistors P, Q, R, S in a diamond, with a galvanometer G across the middle.','P, Q, R, S நான்கு மின்தடைகள் வைர வடிவில்; நடுவில் கால்வனோமீட்டர் G.'],
[6,'Not balanced: current flows through G, the needle moves.','சமநிலையில்லை: G வழியே மின்னோட்டம்; முள் நகரும்.'],
[14,'Change S until the needle stays at zero: bridge balanced.','முள் பூச்சியத்தில் நிற்கும்வரை S ஐ மாற்றுக: சமநிலை.'],
[21,'At balance: P / Q = R / S','சமநிலையில்: P / Q = R / S']],
draw:function(a){
  var A=[28,45],B=[80,14],D=[80,76],Cc=[132,45];
  function rr(p,q,l){var dx=q[0]-p[0],dy=q[1]-p[1],L=H(dx,dy);a.wire([p,q],'#c2701b',1.2);var mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;a.rect(mx-5,my-5,10,10,'#fbe8d2','#c2701b',0.8,2);a.text(l,mx+(dx*dy<0?-9:9),my+(l==='P'||l==='Q'?-6:7),'#c2701b',6,'center',true)}
  rr(A,B,'P');rr(B,Cc,'Q');rr(A,D,'R');rr(D,Cc,'S');
  a.wire([B,[80,30]]);a.wire([[80,58],D]);K.gal(a,80,44,0,10);
  var S=a.step<=1?0.5:a.step===2?a.lerp(0.5,1,a.s(2)):1;var ang=(1-S)*1.4;if(a.step>=2&&a.s(2)>0.97)ang=0;
  a.c.save();a.c.restore();
  K.gal(a,80,44,0,0);
  a.rect(70,33,20,24,C.bg,null);K.gal(a,80,45,a.step===0?0:ang,10);
  a.wire([A,[28,84],[64,84]]);K.cell(a,68,84,'');a.wire([[71,84],[132,84],Cc]);
  a.text(a.step>=2?'S ↑':'',60,66,C.org,5.5,'center',true);
  if(a.step===3)a.tag('P/Q = R/S',80,6,C.fld,7);
}});
/* T17 meter bridge */
R(I(17),{fig:'Figure 2.30 – Section 2.17',dur:30,caps:[
[0,'A 1 m wire. Unknown R and standard S in the two gaps above it.','1 மீ கம்பி. மேலே இடைவெளிகளில் தெரியாத R , திட S .'],
[6,'Slide the jockey along the wire: the galvanometer needle moves.','ஜாக்கியை கம்பி வழியே நகர்த்துக: கால்வனோமீட்டர் முள் நகரும்.'],
[16,'At the balance point (no deflection) the length is l.','சமநிலைப் புள்ளியில் (விலகல் இல்லை) நீளம் l .'],
[23,'R / S = l / (100 − l)','R / S = l / (100 − l)']],
draw:function(a){
  var x0=16,x1=144,bal=x0+0.42*(x1-x0);a.rect(x0-2,60,x1-x0+4,4,'#d9c48c','#a98a4a',0.5);
  for(var i=0;i<=10;i++){a.line(x0+i*(x1-x0)/10,64,x0+i*(x1-x0)/10,67,C.ink,0.4);if(i%5===0)a.text(String(i*10),x0+i*(x1-x0)/10,71,C.ink,4,'center')}
  a.wire([[x0,62],[x0,30],[58,30]]);a.wire([[102,30],[x1,30],[x1,62]]);a.rect(58,26,44,8,'#fbe8d2','#c2701b',0.7);
  a.wire([[58,30],[58,30]]);K.res(a,24,30,0,'');a.rect(22,26,30,8,'#fbe8d2','#c2701b',0.7,2);a.text('R',37,30,'#c2701b',6,'center',true);a.rect(62,26,30,8,'#fbe8d2','#c2701b',0.7,2);a.text('S',77,30,'#c2701b',6,'center',true);
  var j=a.step===0?x0+4:a.step===1?a.lerp(x0+4,x1-10,a.p(6,11))*(a.t<11?1:1):bal;
  if(a.step===1&&a.t>=11)j=a.lerp(x1-10,bal,a.p(11,16));if(a.step>=2)j=bal;
  a.line(58,34,58,44,C.ink,0.8);a.wire([[58,44],[58,44]]);a.line(58,40,j,50,C.grey,0.5);a.poly([[j-2,50],[j+2,50],[j,60]],C.ink,null,0.3);a.text('jockey',j,45,C.ink,4.2,'center',true);
  var ang=Math.max(-1.3,Math.min(1.3,(j-bal)*0.04));K.gal(a,80,14,ang,8);
  if(a.step>=2){a.line(x0,76,bal,76,C.org,0.8);a.arrow(x0+4,76,bal,76,C.org,0.8,2.2);a.text('l',(x0+bal)/2,82,C.org,6,'center',true);a.line(bal,76,x1,76,C.grn,0.8);a.text('100 − l',(bal+x1)/2,82,C.grn,5.6,'center',true)}
  if(a.step===3)a.tag('R/S = l/(100−l)',80,83,C.fld,6.6);
}});
/* T18 potentiometer */
R(I(18),{fig:'Figure 2.32 – Section 2.18',dur:26,caps:[
[0,'A long uniform wire AB with a driver cell sends steady current.','நீண்ட சீரான கம்பி AB; இயக்கு மின்கலம் சீரான மின்னோட்டம் தரும்.'],
[6,'Potential falls evenly along the wire.','கம்பி வழியே மின்னழுத்தம் சீராகக் குறையும்.'],
[13,'Voltage between A and the jockey is proportional to length l.','A க்கும் ஜாக்கிக்கும் இடையிலான மின்னழுத்தம் நீளம் l க்கு நேர்தகவு.'],
[20,'V = k l  (k = potential gradient, V per metre)','V = k l  (k = மின்னழுத்தச் சரிவு, V/மீ)']],
draw:function(a){
  var x0=16,x1=130;a.rect(x0,50,x1-x0,4,'#d9c48c','#a98a4a',0.5);a.wire([[x0,52],[x0,72],[60,72]]);K.cell(a,64,72,'driver');a.wire([[67,72],[x1,72],[x1,52]]);a.text('A',x0-5,50,C.ink,6,'center',true);a.text('B',x1+5,50,C.ink,6,'center',true);
  var j=a.step<2?x0+10:a.step===2?a.lerp(x0+10,x1-12,a.s(2)):x1-12-(0)+0;if(a.step===3)j=a.lerp(x1-12,70,a.s(3));
  a.poly([[j-2,40],[j+2,40],[j,50]],C.ink,null,0.3);a.line(j,40,j,30,C.ink,0.8);K.meter(a,j,24,'V',C.neg,6);
  var l=(j-x0)/(x1-x0);K.axes(a,16,24,40,16,'','');
  if(a.step>=1){var k=a.step===1?a.s(1):1;a.al(k);a.line(x0,50,x1,50-0,C.org,0.01);for(var i=0;i<=8;i++){var xx=x0+(x1-x0)*i/8;a.text(String(Math.round(10-i*1.25)),xx,44,C.neg,4.2,'center',true)}a.al(1)}
  a.text(a.step>=2?'V = '+(l*10).toFixed(1)+' V':'',70,10,C.neg,6.4,'center',true);
  if(a.step>=3)a.tag('V = k l',60,83,C.fld,7.4);
}});
/* T19 compare emf */
R(I(19),{fig:'Figure 2.34 – Section 2.19',dur:30,caps:[
[0,'Potentiometer with cell ε₁ joined to the wire. Slide the jockey.','கம்பியுடன் மின்கலம் ε₁ இணைப்பு. ஜாக்கியை நகர்த்துக.'],
[7,'Needle shows zero at length l₁.','l₁ நீளத்தில் முள் பூச்சியம்.'],
[13,'Change to cell ε₂: needle zero at l₂.','மின்கலம் ε₂ ஆக மாற்ற: l₂ ல் முள் பூச்சியம்.'],
[21,'ε₁ / ε₂ = l₁ / l₂','ε₁ / ε₂ = l₁ / l₂']],
draw:function(a){
  var x0=16,x1=140,l1=x0+0.62*(x1-x0),l2=x0+0.38*(x1-x0);a.rect(x0,56,x1-x0,4,'#d9c48c','#a98a4a',0.5);a.wire([[x0,58],[x0,78],[60,78]]);K.cell(a,64,78,'');a.wire([[67,78],[x1,78],[x1,58]]);
  var sel=a.step<2?1:2;var target=sel===1?l1:l2;var j;
  if(a.step===0)j=a.lerp(x0+6,x1-6,a.p(0,7));else if(a.step===1)j=a.lerp(x1-6,l1,a.p(7,12));else if(a.step===2)j=a.lerp(l1,l2,a.p(13,19));else j=l2;
  a.poly([[j-2,46],[j+2,46],[j,56]],C.ink,null,0.3);a.line(j,46,j,36,C.ink,0.8);
  K.cell(a,54,18,sel===1?'ε₁':'ε₂');a.wire([[57,18],[j,18],[j,36]]);a.wire([[18,18],[50,18]]);
  var ang=Math.max(-1.3,Math.min(1.3,(j-target)*0.05));K.gal(a,100,26,ang,8);
  if(a.step>=1&&a.step<=1&&a.t>11.5||a.step>=2&&a.step<3&&a.t>18.5||a.step===3){var l=a.step===1?l1:l2,c=a.step===1?C.grn:C.org;a.line(x0,66,l,66,c,0.9);a.text(a.step===1?'l₁':'l₂',(x0+l)/2,72,c,6,'center',true)}
  if(a.step===3)a.tag('ε₁/ε₂ = l₁/l₂',80,83,C.fld,6.6);
}});
/* T20 internal resistance by potentiometer */
R(I(20),{fig:'Figure 2.35 – Section 2.20',dur:30,caps:[
[0,'Key open: no current from the cell. Balance length l₁ gives ε.','சாவி திறப்பு: மின்கலம் மின்னோட்டம் தரவில்லை. சமநிலை நீளம் l₁ ↔ ε.'],
[8,'Close the key: a resistor R draws current from the cell.','சாவியை மூட: R வழியே மின்கலம் மின்னோட்டம் தரும்.'],
[15,'Now the balance length is shorter, l₂ (terminal voltage V).','இப்போது சமநிலை நீளம் l₂ குறைவு (முனை மின்னழுத்தம் V).'],
[22,'r = R ( l₁ − l₂ ) / l₂','r = R ( l₁ − l₂ ) / l₂']],
draw:function(a){
  var x0=16,x1=140,l1=x0+0.7*(x1-x0),l2=x0+0.58*(x1-x0);a.rect(x0,56,x1-x0,4,'#d9c48c','#a98a4a',0.5);a.wire([[x0,58],[x0,78],[60,78]]);K.cell(a,64,78,'');a.wire([[67,78],[x1,78],[x1,58]]);
  var closed=a.step>=1;var tgt=a.step<2?l1:l2;var j=a.step===0?a.lerp(x0+6,l1,a.p(0,7)):a.step===1?l1:a.step===2?a.lerp(l1,l2,a.p(15,20)):l2;
  a.poly([[j-2,46],[j+2,46],[j,56]],C.ink,null,0.3);a.line(j,46,j,36,C.ink,0.8);
  a.rect(14,10,30,14,'#fff6dd','#d9941a',0.8,3);K.cell(a,22,17,'');K.res(a,26,17,14,'r','#8a97a3');a.text('ε , r',29,8,C.ink,4.8,'center',true);
  a.wire([[44,17],[60,17]]);a.rect(54,10,22,14,'#fbe8d2','#c2701b',0.8,2);a.text('R',65,17,'#c2701b',6,'center',true);a.wire([[76,17],[90,17],[90,17]]);
  if(closed)a.flow([[44,17],[60,17]],3,0.1,C.pos,0.9);else a.text('key open',100,17,C.grey,5,'left',true);
  K.gal(a,112,26,Math.max(-1.3,Math.min(1.3,(j-tgt)*0.05)),8);a.wire([[j,36],[j,30],[104,30]]);
  if(a.step>=0&&(a.step===0&&a.t>7.5||a.step===1)){a.line(x0,66,l1,66,C.grn,0.9);a.text('l₁',(x0+l1)/2,72,C.grn,6,'center',true)}
  if(a.step>=2&&a.t>20){a.line(x0,66,l2,66,C.org,0.9);a.text('l₂',(x0+l2)/2,72,C.org,6,'center',true)}
  if(a.step===3)a.tag('r = R(l₁ − l₂) / l₂',80,83,C.fld,6.4);
}});
/* T21 Joule heating */
R(I(21),{fig:'Section 2.21',dur:26,caps:[
[0,'Current through a resistor heats it (collisions give energy to the ions).','மின்தடை வழியே மின்னோட்டம் அதை வெப்பப்படுத்தும் (மோதல்கள் ஆற்றல் தரும்).'],
[7,'Heat produced H = I² R t','உண்டாகும் வெப்பம் H = I² R t'],
[14,'Double the current I: four times the heat each second.','மின்னோட்டம் இரு மடங்கு: ஒரு நொடிக்கு 4 மடங்கு வெப்பம்.'],
[20,'Used in heaters, irons, bulbs and fuses.','ஹீட்டர், இஸ்திரிப்பெட்டி, பல்பு, உருகி ஆகியவற்றில் பயன்.']],
draw:function(a){
  var I2=a.step<2?1:2;var rate=I2*I2;var T=Math.min(0.95,0.1+(a.t*0.03*rate));if(a.step>=2)T=Math.min(0.95,0.3+(a.t-14)*0.09);if(a.step===2&&a.t<14.5)T=0.3;
  a.rect(40,34,50,34,'#cfe8f5','#5aa0c4',1,4);K.res(a,48,56,34,'',T>0.6?C.pos:C.org);a.wire([[20,56],[48,56]]);a.wire([[82,56],[110,56]]);a.text('R',65,50,C.org,5.5,'center',true);
  var i;for(i=0;i<4;i++){var f=(a.t*0.6+i/4)%1;a.al(1-f);a.text('~',50+i*10,56-4-f*14*Math.min(1.8,rate*0.5+0.6),C.pos,6,'center',true);a.al(1)}
  K.thermo(a,115,18,52,T,'T');a.text('water',65,74,'#5aa0c4',5,'center',true);
  a.text('I = '+(a.step<2?'1':'2')+' A',24,46,C.ink,6,'center',true);
  if(a.step===1)a.tag('H = I²Rt',65,10,C.fld,7);if(a.step===2)a.tag('I ×2 → H ×4',65,10,C.org,7);
  if(a.step===3){a.lbl('Heater · Iron · Fuse','ஹீட்டர் · இஸ்திரி · உருகி',65,86,C.fld,6.2,'center',true)}
}});
/* T22 Seebeck */
R(I(22),{fig:'Figure 2.38 – Section 2.22',dur:26,caps:[
[0,'Two different metals (Cu and Fe) joined at two junctions.','இரு வெவ்வேறு உலோகங்கள் (Cu, Fe) இரு சந்திகளில் இணைப்பு.'],
[6,'Heat one junction, keep the other cold.','ஒரு சந்தியை சூடாக்கி, மற்றொன்றைக் குளிராக வைக்கவும்.'],
[13,'A current flows: the galvanometer needle deflects.','மின்னோட்டம் பாயும்: கால்வனோமீட்டர் முள் விலகும்.'],
[20,'Seebeck effect: emf depends on the temperature difference.','சீபெக் விளைவு: மின்னியக்கு விசை வெப்பநிலை வேறுபாட்டைப் பொறுத்தது.']],
draw:function(a){
  var hot=a.step>=1?a.s(1):0;
  a.wire([[40,56],[80,24]],'#c2701b',1.6);a.wire([[80,24],[120,56]],'#c2701b',1.6);a.wire([[40,56],[80,70]],'#6b7a88',1.6);a.wire([[80,70],[120,56]],'#6b7a88',1.6);
  a.circ(40,56,3,C.neg);a.circ(120,56,3,hot>0.3?C.pos:C.neg);
  K.gal(a,80,40,a.step>=2?Math.min(1.1,hot*1.1)*(a.step===2?a.s(2):1):0,9);
  a.text('Cu',60,34,'#c2701b',5.4,'center',true);a.text('Fe',60,68,C.grey,5.4,'center',true);
  /* flame and ice */
  if(hot>0.01){a.al(hot);a.poly([[120,76],[116,86],[124,86]],'#ff9d00',null,0.3);a.poly([[120,80],[118,86],[122,86]],'#ffe066',null,0.3);a.al(1)}
  a.rect(33,72,14,12,'#dff1fb','#5aa0c4',0.7);a.text('ice',40,78,'#5aa0c4',4.4,'center');
  if(a.step>=2)a.flow([[40,56],[80,24],[120,56]],5,0.05,C.pos,0.9);
  if(a.step===3)a.tag('emf ∝ (T₁ − T₂)',80,83,C.fld,6.4);
}});
/* T23 Peltier and Thomson */
R(I(23),{fig:'Sections 2.22 and 2.23',dur:34,caps:[
[0,'Peltier: pass a current through a Cu–Bi loop.','பெல்டியர்: Cu–Bi சுற்றில் மின்னோட்டம் செலுத்துக.'],
[7,'One junction heats up, the other cools down.','ஒரு சந்தி சூடாகும்; மற்றொன்று குளிரும்.'],
[14,'Reverse the current: heating and cooling swap places.','மின்னோட்டத்தைத் திருப்ப: சூடாதல், குளிர்தல் இடம் மாறும்.'],
[21,'Thomson: current in one wire with a hot end and a cold end.','தாம்சன்: ஒரு கம்பியின் ஒரு முனை சூடு, மற்றொன்று குளிர்; மின்னோட்டம் செலுத்துக.'],
[27,'Heat is absorbed or given out along the wire.','கம்பி வழியே வெப்பம் உறிஞ்சப்படும் அல்லது வெளிவிடப்படும்.']],
draw:function(a){
  if(a.step<=2){var dir=a.step===2?-1:1;a.wire([[35,34],[85,34]],'#c2701b',1.6);a.wire([[85,34],[125,34]],'#6b7a88',1.6);a.wire([[35,64],[85,64]],'#c2701b',1.6);a.wire([[85,64],[125,64]],'#6b7a88',1.6);a.wire([[35,34],[35,64]],'#c2701b',1.6);a.wire([[125,34],[125,64]],'#6b7a88',1.6);
    a.text('Cu',60,28,'#c2701b',5.4,'center',true);a.text('Bi',105,28,C.grey,5.4,'center',true);
    var k=a.step===0?0.5:a.step===1?0.5+a.s(1)*0.5:a.lerp(1,-1,a.s(2))*1;var lv1=0.5+0.4*k*0.9,lv2=0.5-0.4*k*0.9;K.thermo(a,85,6,20,Math.max(0.05,lv1)*0+0.5+0.4*k,'J1');K.thermo(a,85,70,16,0.5-0.4*k,'J2');
    a.circ(85,34,2.8,k>0?C.pos:C.neg);a.circ(85,64,2.8,k>0?C.neg:C.pos);
    a.flow(dir>0?[[35,34],[125,34],[125,64],[35,64],[35,34]]:[[35,34],[35,64],[125,64],[125,34],[35,34]],8,0.05,C.pos,1);
    a.text(dir>0?'I →':'← I',80,48,C.org,6,'center',true)}
  else{a.rect(30,38,100,16,'#cfd8df','#7b8895',1,4);a.rect(30,38,16,16,'#f4a6a0',null,0.3,4);a.rect(114,38,16,16,'#a8cdf0',null,0.3,4);a.text('hot',38,34,C.pos,5.2,'center',true);a.text('cold',122,34,C.neg,5.2,'center',true);
    a.flow([[30,46],[130,46]],6,0.06,C.pos,1);a.text('I →',80,66,C.org,6,'center',true);
    if(a.step===4){for(var i=0;i<5;i++){var f=(a.t*0.5+i/5)%1;a.al(1-f);a.text('~',40+i*20,38-f*10,C.pos,6,'center',true);a.al(1)}}}
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(3,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI,H=Math.hypot;
var RN=K.shuf(120,5);
function dip(a,x,y,ang,L,col){var dx=cos(ang)*L/2,dy=-sin(ang)*L/2;a.line(x-dx,y-dy,x+dx,y+dy,'#6b7a88',1.4);a.circ(x+dx,y+dy,L*0.16,C.pos);a.circ(x-dx,y-dy,L*0.16,C.neg)}
function bar(a,x,y,w,h,flip){K.magnet(a,x,y,w,h,flip)}
function mlines(a,cx,cy,f,w){/* bar magnet field lines approximated by dipole tracing from N pole */
  var ch=[{x:cx-w/2+3,y:cy,q:-1},{x:cx+w/2-3,y:cy,q:1}];var st=[];var i;for(i=0;i<7;i++){var th=-PI/2+PI*i/6;st.push([cx+w/2-3+4*cos(th),cy+4*sin(th),1])}
  a.lines(ch,st,f,C.fld,0.6)}
/* T01 introduction */
R(I(1),{fig:'Section 3.1',dur:24,caps:[
[0,'Iron filings lie scattered on a table.','இரும்புத் துகள்கள் மேசையில் சிதறிக் கிடக்கின்றன.'],
[6,'Bring a bar magnet near: the filings move towards it.','காந்தத்தை அருகில் கொண்டுவர: துகள்கள் அதை நோக்கி நகரும்.'],
[13,'Most filings stick to the two ends: the poles.','பெரும்பாலான துகள்கள் இரு முனைகளில் ஒட்டும்: முனைகள்.'],
[19,'A magnet has a North pole (N) and a South pole (S).','காந்தத்திற்கு வடமுனை (N) , தென்முனை (S) உண்டு.']],
draw:function(a){
  var k=a.step===0?0:a.step===1?a.s(1):1,my=a.step===0?-20:a.lerp(-20,40,a.s(Math.min(a.step,1)));var i;
  var mx=50;bar(a,mx,my,60,10);
  for(i=0;i<40;i++){var x=14+RN[i]*132,y=52+RN[i+40]*30;var tx=i%2?mx+2+RN[i+80]*5:mx+58-RN[i+80]*5,ty=my+11+RN[i+80]*5;var f=a.step<2?a.p(6.5+RN[i]*3,11):a.step===2?1:1;if(a.step===0)f=0;var q=(i%3===0)?f:f*0.0+ (a.step>=2?f:f*0.55);a.circ(a.lerp(x,tx,Math.min(1,f*(i%3===0?1:(a.step>=2?1:0.6)))),a.lerp(y,ty,Math.min(1,f*(i%3===0?1:(a.step>=2?1:0.6)))),1,'#444')}
  if(a.step>=3){a.lbl('N','வ',mx+3,my-4,C.pos,6,'center',true);a.lbl('S','தெ',mx+57,my-4,C.neg,6,'center',true)}
}});
/* T02 earth's field */
R(I(2),{fig:'Figure 3.2 – Section 3.2',dur:30,caps:[
[0,'The Earth acts like a giant bar magnet.','புவி ஒரு பெரிய காந்தத்தைப் போல் செயல்படும்.'],
[6,'Its magnetic South pole is near the geographic North.','அதன் காந்தத் தென்முனை புவியின் வடக்கு அருகில்.'],
[12,'Declination D: angle between geographic north and magnetic north.','விலக்கக் கோணம் D: புவி வடக்கிற்கும் காந்த வடக்கிற்கும் இடைக்கோணம்.'],
[19,'Dip I: angle the needle makes with the horizontal.','சரிவுக் கோணம் I: ஊசி கிடைமட்டத்துடன் ஏற்படுத்தும் கோணம்.'],
[25,'B_H = B cos I ,  B_V = B sin I','B_H = B cos I ,  B_V = B sin I']],
draw:function(a){
  if(a.step<=1){var cx=80,cy=45;a.circ(cx,cy,24,'#cfe8f5','#5aa0c4',1);a.rect(cx-4,cy-16,8,16,C.neg,null);a.rect(cx-4,cy,8,16,C.pos,null);a.text('S',cx,cy-8,'#fff',6,'center',true);a.text('N',cx,cy+8,'#fff',6,'center',true);
    var ch=[{x:cx,y:cy+8,q:-1},{x:cx,y:cy-8,q:1}];a.lines([{x:cx,y:cy-8,q:1}].length?ch:ch,[[cx-3,cy-26,1],[cx+3,cy-26,1],[cx-10,cy-24,1],[cx+10,cy-24,1]],a.p(0.3,5),C.fld,0.6);
    if(a.step===1){a.text('Geographic N',cx,6,C.ink,5.4,'center',true);a.text('Magnetic S pole',cx+34,18,C.neg,5.2,'center',true)}}
  else{var ox=60,oy=50;a.rect(0,oy,160,40,'#ddeedd',null);a.line(10,oy,150,oy,C.ink,0.5);
    if(a.step===2){a.arrow(ox,oy,ox,oy-34,C.ink,1.2,3.5);a.text('geographic N',ox,oy-39,C.ink,5.2,'center',true);var d=0.35*a.s(2);a.arrow(ox,oy,ox+34*sin(d),oy-34*cos(d),C.org,1.2,3.5);a.text('magnetic N',ox+30,oy-37,C.org,5.2,'center',true);a.tag('D',ox+14,oy-14,C.fld,6)}
    if(a.step>=3){var I=0.7*(a.step===3?a.s(3):1);var L=34;a.arrow(ox,oy,ox+L,oy,C.grn,1.1,3);a.text('B_H',ox+L+8,oy,C.grn,5.4,'left',true);var ex=ox+L*cos(I)*1.0,ey=oy+L*sin(I)*1.0;a.arrow(ox,oy,ox+L*1.28*cos(I),oy+L*1.28*sin(I),C.pos,1.4,3.5);a.text('B',ox+L*1.28*cos(I)+6,oy+L*1.28*sin(I)+4,C.pos,5.6,'left',true);if(a.step===3)a.tag('I',ox+16,oy+8,C.fld,6);if(a.step===4){a.arrow(ox+L*1.28*cos(I),oy,ox+L*1.28*cos(I),oy+L*1.28*sin(I),C.org,1,3);a.text('B_V',ox+L*1.28*cos(I)+8,oy+10,C.org,5.4,'left',true);a.tag('B_H = B cos I',115,18,C.fld,6.2);a.tag('B_V = B sin I',115,30,C.fld,6.2)}}}
}});
/* T03 basic properties */
R(I(3),{fig:'Section 3.3',dur:32,caps:[
[0,'A freely hanging magnet turns to point North–South.','தொங்கவிடப்பட்ட காந்தம் வடக்கு–தெற்காகத் திரும்பும்.'],
[7,'Like poles repel.','ஒத்த முனைகள் விலக்கும்.'],
[13,'Unlike poles attract.','மாறுபட்ட முனைகள் ஈர்க்கும்.'],
[19,'Cut a magnet: you get two smaller magnets, never a single pole.','காந்தத்தை வெட்டினால்: இரு சிறு காந்தங்கள்; தனி முனை இல்லை.']],
draw:function(a){
  if(a.step===0){a.line(80,4,80,22,'#555',0.5);var ang=PI/2*(1-a.p(0,5))*0.0+ (1.0*cos(a.t*2.2)*Math.exp(-a.t*0.6));var dx=cos(ang)*30,dy=-sin(ang)*0;a.c.save();a.c.translate(80,32);a.c.rotate(ang);bar(a,-30,-5,60,10);a.c.restore();a.lbl('N','வ',146,32,C.pos,7,'center',true);a.lbl('S','தெ',14,32,C.neg,7,'center',true)}
  else if(a.step===1){var d=a.lerp(30,14,0.0)+8*Math.abs(sin(a.r(1)*PI)) ;var g=a.step===1?a.lerp(30,10,a.s(1)):0;var off=a.lerp(18,34,a.p(7.3,12));bar(a,80-off-50,40,50,10);bar(a,80+off,40,50,10,true);a.arrow(80-off+2,45,80-off-14,45,C.org,1.2,3);a.arrow(80+off-2,45,80+off+14,45,C.org,1.2,3);a.text('repel',80,28,C.org,6.2,'center',true)}
  else if(a.step===2){var off=a.lerp(36,2,a.p(13.3,18));bar(a,80-off-50,40,50,10);bar(a,80+off,40,50,10);a.arrow(80-off-12,45,80-off+2,45,C.grn,1.2,3);a.arrow(80+off+12,45,80+off-2,45,C.grn,1.2,3);a.text('attract',80,28,C.grn,6.2,'center',true)}
  else{var k=a.s(3);a.al(1);var g=k*16;K.magnet(a,80-35-g,30,35,10,false);K.magnet(a,80+g,30,35,10,false);a.line(80,22,80,48,C.org,0.8,[2,2]);if(k<0.05)a.rect(45,30,70,10,null,null);a.lbl('two magnets','இரு காந்தங்கள்',80,60,C.fld,6.2,'center',true)}
}});
/* T04 inverse square law */
R(I(4),{fig:'Section 3.4',dur:24,caps:[
[0,'Two magnetic poles m₁ and m₂ at distance r.','r தொலைவில் இரு காந்த முனைகள் m₁, m₂.'],
[5,'Bring them closer: the force grows.','அருகில் கொண்டுவர: விசை அதிகரிக்கும்.'],
[12,'Double r: the force becomes one quarter.','r ஐ இருமடங்காக்க: விசை ¼.'],
[18,'F = (μ₀ / 4π)  m₁ m₂ / r²','F = (μ₀ / 4π)  m₁ m₂ / r²']],
draw:function(a){
  var r=60;if(a.step===1)r=a.lerp(60,32,a.s(1));if(a.step===2)r=a.lerp(32,64,a.s(2));if(a.step>=3)r=60;
  var x1=80-r/2,x2=80+r/2,F=Math.min(30,Math.max(3,26000/(r*r)));
  a.circ(x1,45,5,C.pos);a.circ(x2,45,5,C.neg);a.text('m₁',x1,36,C.pos,5.6,'center',true);a.text('m₂',x2,36,C.neg,5.6,'center',true);a.text('N',x1,45,'#fff',5,'center',true);a.text('S',x2,45,'#fff',5,'center',true);
  a.arrow(x1+6,45,x1+6+F,45,C.org,1.5,3.4);a.arrow(x2-6,45,x2-6-F,45,C.org,1.5,3.4);a.line(x1,60,x2,60,C.grey,0.5);a.text('r',80,66,C.ink,6,'center',true);
  if(a.step>=3)a.tag('F = (μ₀/4π) m₁m₂ / r²',80,84,C.fld,6.4);
}});
/* T05 axial field */
R(I(5),{fig:'Figure 3.5 – Section 3.5',dur:26,caps:[
[0,'A bar magnet with dipole moment M. Point P is on its axis.','M திருப்புத்திறன் கொண்ட காந்தம். P அதன் அச்சில் உள்ளது.'],
[6,'B points along the axis, in the direction of M (S to N).','B அச்சு வழியே M திசையில் (S இலிருந்து N).'],
[13,'Move P away: B falls fast, as 1/r³.','P ஐ விலக்க: B வேகமாகக் குறையும் (1/r³).'],
[20,'B = (μ₀ / 4π) 2M / r³','B = (μ₀ / 4π) 2M / r³']],
draw:function(a){
  bar(a,40,40,40,10,true);a.arrow(46,58,74,58,C.fld,1,3);a.text('M',60,64,C.fld,5.6,'center',true);
  var r=a.step<2?50:a.lerp(50,95,a.s(2));if(a.step>=3)r=50;var px=60+r;if(px>150)px=150;var B=Math.min(36,3200000/(Math.pow(px-60,3)*1.0)*1);B=Math.min(36,2.4e5/Math.pow(px-60,3)*12);
  a.circ(px,45,1.8,C.ink);a.text('P',px,38,C.ink,5.6,'center',true);
  if(a.step>=1)a.arrow(px,45,px+B,45,C.grn,1.6,3.6);if(a.step>=1)a.text('B',px+B/2,52,C.grn,5.8,'center',true);
  if(a.step>=2)a.text('r = '+Math.round(px-60),px,28,C.ink,5.2,'center',true);
  if(a.step>=3)a.tag('B = (μ₀/4π) 2M / r³',100,80,C.fld,6.2);
}});
/* T06 equatorial field */
R(I(6),{fig:'Figure 3.6 – Section 3.6',dur:24,caps:[
[0,'Now P is on the equatorial line (the perpendicular bisector).','இப்போது P நடுவரையில் (செங்குத்து இருசமவெட்டி).'],
[6,'B points opposite to M (N to S direction).','B ஆனது M க்கு எதிர்த்திசையில்.'],
[13,'Half as strong as on the axis at the same distance.','அதே தொலைவில் அச்சைவிடப் பாதி வலிமை.'],
[19,'B = (μ₀ / 4π) M / r³','B = (μ₀ / 4π) M / r³']],
draw:function(a){
  bar(a,60,18,40,10,true);a.arrow(66,12,94,12,C.fld,1,3);a.text('M',80,7,C.fld,5.6,'center',true);
  var r=a.step===1?a.lerp(40,52,a.s(1)*0):40;var py=23+r;a.line(80,28,80,88,C.grey,0.4,[2,2]);a.circ(80,py,1.8,C.ink);a.text('P',86,py,C.ink,5.6,'center',true);
  if(a.step>=1){var B=a.step>=2?12:24;a.arrow(80,py,80-B*(a.step===1?a.s(1):1),py,C.grn,1.6,3.6);a.text('B',80-B/2,py+6,C.grn,5.8,'center',true)}
  if(a.step>=2){a.arrow(140,py,140-24,py,C.grn,1.1,3);a.text('axis value',128,py-6,C.grey,4.6,'center');a.arrow(150,py+12,150-12,py+12,C.grn,1.1,3);a.text('equator',138,py+19,C.ink,4.6,'center')}
  if(a.step>=3)a.tag('B = (μ₀/4π) M / r³',60,84,C.fld,6.2);
}});
/* T07 torque on bar magnet */
R(I(7),{fig:'Figure 3.7 – Section 3.7',dur:26,caps:[
[0,'A bar magnet in a uniform field B.','சீரான புலம் B இல் ஒரு காந்தம்.'],
[5,'Equal and opposite forces on N and S form a couple.','N , S மீது சம, எதிர் விசைகள்: இரட்டை விசை.'],
[12,'Torque τ = M B sinθ turns the magnet towards B.','திருப்புவிசை τ = M B sinθ காந்தத்தை B நோக்கித் திருப்பும்.'],
[19,'It settles along B, where τ = 0.','B வழியே நிற்கும்; அப்போது τ = 0.']],
draw:function(a){
  var y;for(y=14;y<=76;y+=12){a.arrow(8,y,38,y,'#b9a3d4',0.5,2.4);a.arrow(122,y,152,y,'#b9a3d4',0.5,2.4)}a.text('B',22,8,C.fld,6,'center',true);
  var th0=1.2,th=th0;if(a.step===2)th=th0;if(a.step===3)th=th0*(1-a.p(12.2,19));if(a.step===3&&a.t>=19)th=th0*(1-a.p(12.2,19));if(a.step===4)th=0;
  if(a.step===2)th=th0*(1-a.p(12.3,18.8)*0)-0;if(a.step===3)th=th0*(1-a.p(12.3,18.9))*(1+0.0);
  var th2=a.step===2?th0*(1-a.p(12,19)):a.step===3?0:th0;
  var cx=80,cy=45;a.c.save();a.c.translate(cx,cy);a.c.rotate(-th2);bar(a,-24,-5,48,10,true);a.c.restore();
  var dx=cos(th2)*24,dy=-sin(th2)*24;
  if(a.step>=1){var f=a.step===1?a.s(1):1;a.arrow(cx+dx+4,cy+dy,cx+dx+4+18*f,cy+dy,C.org,1.4,3.4);a.arrow(cx-dx-4,cy-dy,cx-dx-4-18*f,cy-dy,C.org,1.4,3.4)}
  if(a.step>=2)a.tag('τ = M B sinθ',80,10,C.fld,7);
  if(a.step===3)a.tag('τ = 0',80,84,C.grn,7);
}});
/* T08 magnetisation */
R(I(8),{fig:'Section 3.8',dur:26,caps:[
[0,'A material has many tiny atomic magnets, all pointing randomly.','பொருளில் பல நுண் காந்தங்கள்; எல்லாம் குழம்பிய திசையில்.'],
[6,'Apply a field H: the tiny magnets turn along it.','புலம் H செலுத்த: நுண் காந்தங்கள் அதன் திசையில் திரும்பும்.'],
[14,'Magnetisation M = total magnetic moment / volume.','காந்தமாக்கல் M = மொத்தத் திருப்புத்திறன் / கொள்ளளவு.'],
[20,'B = μ₀ ( H + M )','B = μ₀ ( H + M )']],
draw:function(a){
  var al=a.step===0?0:a.step===1?a.s(1)*0.85:0.85;var i,j;a.rect(40,18,80,54,'#eef3f7','#9ab',0.8,3);
  for(i=0;i<5;i++)for(j=0;j<4;j++){var ang0=(RN[i*4+j]*6.28),ang=ang0*(1-al);var cx=54+i*13,cy=28+j*13;var dx=cos(ang)*4.5,dy=-sin(ang)*4.5;a.line(cx-dx,cy-dy,cx+dx,cy+dy,'#6b7a88',0.7);a.circ(cx+dx,cy+dy,1.5,C.pos);a.circ(cx-dx,cy-dy,1.5,C.neg)}
  if(a.step>=1){[28,41,54,67].forEach(function(y){a.arrow(6,y,34,y,C.fld,0.8,2.6)});a.text('H',20,14,C.fld,6,'center',true)}
  if(a.step>=2){a.arrow(126,60,126,60,C.org,0.01,0.1);a.arrow(130,56,152,56,C.org,1.3,3.4);a.text('M',141,50,C.org,6,'center',true)}
  if(a.step>=3)a.tag('B = μ₀ (H + M)',80,84,C.fld,7);
}});
/* T09 classification */
R(I(9),{fig:'Figure 3.12 – Section 3.9',dur:34,caps:[
[0,'Diamagnetic: field lines are pushed out of the sample. Weakly repelled.','டயா காந்தப் பொருள்: புலக்கோடுகள் வெளியே தள்ளப்படும்; சிறிதளவு விலக்கும்.'],
[9,'Paramagnetic: field lines are slightly drawn in. Weakly attracted.','பாரா காந்தப் பொருள்: கோடுகள் சிறிது உள்ளே இழுக்கப்படும்; சிறிதளவு ஈர்க்கும்.'],
[18,'Ferromagnetic: field lines crowd into the sample. Strongly attracted.','ஃபெர்ரோ காந்தப் பொருள்: கோடுகள் மிகுதியாக உள்ளே; வலுவான ஈர்ப்பு.'],
[27,'χ < 0 , small χ > 0 , large χ > 0','χ < 0 , சிறு χ > 0 , பெரிய χ > 0']],
draw:function(a){
  var mode=a.step===0?-1:a.step===1?1:a.step===2?3:0;var i;
  [[-1,28,'Dia'],[1,80,'Para'],[3,132,'Ferro']].forEach(function(m,k){var on=(a.step===k)||a.step>=3;a.al(on?1:0.3);var cx=m[1];a.rect(cx-9,32,18,26,m[0]<0?'#f4d6d6':m[0]===1?'#f2e8c4':'#c8d6ee','#6b7a88',0.8,2);
    var y;for(y=0;y<7;y++){var yy=14+y*10.5;var dy=yy-45,bend=m[0]<0?-1:1;var amp=(m[0]<0?-9:m[0]===1?8:16)*Math.exp(-dy*dy/500);var pts=[],x;for(x=-24;x<=24;x+=2){var w=1;var shape=Math.exp(-x*x/280);pts.push([cx+x,yy-(dy*amp/40)*shape*1.0*(-1)*0+(-dy)*0.0-(dy>0?1:-1)*Math.abs(amp)*0.0+(-dy)*(amp/30)*shape*(m[0]<0?-0.0:0)])}
      var p2=[];for(x=-26;x<=26;x+=2){var sh=Math.exp(-x*x/220);var shift=(m[0]<0?1:-1)*dy*(Math.abs(amp)/22)*sh*(m[0]<0?0.9:1);p2.push([cx+x,yy+shift])}a.poly(p2,null,C.fld,0.5,false)}
    a.al(1);a.text(m[2],cx,86,on?C.ink:C.grey,5.4,'center',true)});
  if(a.step===3){a.al(1);a.tag('χ<0',28,10,C.neg,5.4);a.tag('χ small +',80,10,C.org,5.4);a.tag('χ large +',132,10,C.grn,5.4)}
}});
/* T10 hysteresis */
R(I(10),{fig:'Figure 3.14 – Section 3.10',dur:34,caps:[
[0,'Increase H from zero: B rises until saturation.','H ஐ பூச்சியத்திலிருந்து உயர்த்த: B நிறைவுநிலை வரை உயரும்.'],
[8,'Reduce H to zero: B does not fall to zero. This is retentivity.','H ஐ 0 ஆக்க: B பூச்சியமாகாது. இது காந்தத் தங்கல்.'],
[16,'Reverse H until B = 0: that H is the coercivity.','H ஐ எதிர்த்திசையில் செலுத்தி B = 0 ஆக்க: அந்த H கட்டுப்படுத்து புலம்.'],
[24,'The loop closes: energy is lost as heat in every cycle.','சுழல் மூடும்: ஒவ்வொரு சுழற்சியிலும் ஆற்றல் வெப்பமாக இழப்பு.']],
draw:function(a){
  var ox=80,oy=45;K.axes(a,20,oy,120,0,'','');a.line(20,oy,142,oy,C.ink,0.6);a.line(ox,86,ox,6,C.ink,0.6);a.text('H',146,oy+5,C.ink,6,'right',true);a.text('B',ox+5,6,C.ink,6,'left',true);
  var P=[[0,0],[0.5,0.55],[1,0.8],[1,0.8],[0,0.45],[-0.4,0],[-1,-0.8],[0,-0.45],[0.4,0],[1,0.8]];
  var cv=[];var i;
  var segs=[];var n=40;var up=[],down=[],rev=[],back=[];
  for(i=0;i<=n;i++){var h=i/n*1.2;up.push([h/1.2,0.85*Math.tanh(2.4*h)])}
  for(i=0;i<=n;i++){var h=1.2-i/n*2.4;down.push([h/1.2,0.85*Math.tanh(2.4*(h+0.32))])}
  for(i=0;i<=n;i++){var h=-1.2+i/n*2.4;back.push([h/1.2,0.85*Math.tanh(2.4*(h-0.32))])}
  var full=up.concat(down).concat(back);
  var tt=a.t<8?a.p(0,8)*0.34:a.t<16?0.34+a.p(8,16)*0.17:a.t<24?0.51+a.p(16,24)*0.17:0.68+a.p(24,32)*0.32;var cnt=Math.floor(full.length*Math.min(1,tt));
  var pts=full.slice(0,Math.max(2,cnt)).map(function(p){return [ox+p[0]*48,oy-p[1]*36]});a.poly(pts,null,C.fld,1.2,false);var last=pts[pts.length-1];a.circ(last[0],last[1],2,C.org);
  if(a.step>=1){a.al(a.step===1?a.s(1):1);a.circ(ox,oy-0.27*36*1.0,0,null);var Br=0.85*Math.tanh(2.4*0.32);a.circ(ox,oy-Br*36,2,C.grn);a.text('retentivity',ox+4,oy-Br*36-3,C.grn,4.8,'left',true);a.al(1)}
  if(a.step>=2){a.circ(ox-0.32/1.2*48,oy,2,C.pos);a.text('coercivity',ox-0.32/1.2*48,oy+8,C.pos,4.8,'center',true)}
}});
/* T11 Oersted */
R(I(11),{fig:'Figure 3.16 – Section 3.11',dur:26,caps:[
[0,'A compass needle lies under a wire. No current: it points North.','கம்பியின் கீழ் திசைகாட்டி. மின்னோட்டம் இல்லை: வடக்கை நோக்கும்.'],
[6,'Switch on the current: the needle turns.','மின்னோட்டம் செலுத்த: ஊசி திரும்பும்.'],
[13,'Reverse the current: the needle turns the other way.','மின்னோட்டத்தைத் திருப்ப: ஊசி எதிர்ப்பக்கம் திரும்பும்.'],
[20,'A current makes a magnetic field (Oersted, 1820).','மின்னோட்டம் காந்தப்புலத்தை உண்டாக்கும் (எர்ஸ்டெட், 1820).']],
draw:function(a){
  a.wire([[10,28],[150,28]],C.wire,1.4);a.arrow(30,22,60,22,C.org,0,0);
  var cur=a.step===0?0:a.step===1?1:a.step===2?-1:1;var cp=a.step===2?a.lerp(1,-1,a.p(13.2,16)):a.step===1?a.s(1):a.step===3?1:0;
  a.circ(80,60,14,'#fff',C.ink,0.8);var ang=-cp*0.9;a.c.save();a.c.translate(80,60);a.c.rotate(ang);a.poly([[0,-12],[3,0],[-3,0]],C.pos,null,0.3);a.poly([[0,12],[3,0],[-3,0]],C.neg,null,0.3);a.c.restore();a.text('N',80,43,C.ink,5,'center');
  if(a.step>=1){var dir=cp>=0?1:-1;a.arrow(dir>0?40:120,22,dir>0?120:40,22,C.org,1.3,3.5);a.text('I',80,16,C.org,6,'center',true);a.flow(dir>0?[[10,28],[150,28]]:[[150,28],[10,28]],6,0.05,C.pos,1)}
  a.text('S',80,78,C.grey,5.2,'center');
}});
/* T12 straight conductor field */
R(I(12),{fig:'Figure 3.17 – Section 3.12',dur:26,caps:[
[0,'A straight wire carries current out of the page (•).','நேரான கம்பியில் மின்னோட்டம் தாளிலிருந்து வெளியே (•).'],
[6,'Its magnetic field forms circles around the wire.','அதன் காந்தப்புலம் கம்பியைச் சுற்றி வட்டங்கள்.'],
[13,'Compass needles show the direction: anticlockwise here.','திசைகாட்டி ஊசிகள் திசையைக் காட்டும்: இங்கு இடஞ்சுழி.'],
[20,'Closer to the wire the field is stronger.','கம்பிக்கு அருகில் புலம் வலிது.']],
draw:function(a){
  var cx=80,cy=45;K.dotx(a,cx,cy,true,C.org,4);
  [12,22,32,42].forEach(function(r,i){var f=a.step===0?0:a.step===1?a.p(6.2+i*0.5,9+i*0.5):1;a.c.save();a.c.strokeStyle=C.fld;a.c.lineWidth=Math.max(0.5,1.5-i*0.28);a.c.beginPath();a.c.arc(cx,cy,r,0,PI*2*f);a.c.stroke();a.c.restore();if(f>0.5){var th=-0.8;var x=cx+r*cos(th),y=cy+r*sin(th);var ta=th-PI/2;a.poly([[x+cos(ta)*2.2,y+sin(ta)*2.2],[x-sin(ta)*1.4*0+cos(th)*1.5,y+sin(th)*1.5],[x-cos(th)*1.5,y-sin(th)*1.5]],C.fld,null,0.2)}});
  if(a.step>=2){[[22,0],[22,2.2],[22,4.4],[32,1],[32,3.2],[32,5.4]].forEach(function(p){var th=p[1],x=cx+p[0]*cos(th),y=cy-p[0]*sin(th)*(-1);var x2=cx+p[0]*cos(th),y2=cy+p[0]*sin(th);var tx=-sin(th),ty=cos(th);a.arrow(x2-tx*3,y2-ty*3,x2+tx*3,y2+ty*3,C.pos,1,2.4)})}
  if(a.step>=3){a.tag('B = μ₀ I / 2π r',128,80,C.fld,6.2)}
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(3,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI,H=Math.hypot;
function wireDot(a,x,y,out,r){K.dotx(a,x,y,out,C.org,r||3.5)}
function circArrows(a,cx,cy,rs,f,col,ccw){rs.forEach(function(r,i){a.c.save();a.c.strokeStyle=col||C.fld;a.c.lineWidth=Math.max(0.5,1.3-i*0.2);a.c.beginPath();a.c.arc(cx,cy,r,0,PI*2*f);a.c.stroke();a.c.restore()})}
/* T13 circular loop */
R(I(13),{fig:'Figure 3.19 – Section 3.13',dur:26,caps:[
[0,'A circular loop carries current. We see a slice through it.','வட்டச் சுருளில் மின்னோட்டம். குறுக்குவெட்டுத் தோற்றம்.'],
[6,'Near each wire the field lines are small circles.','ஒவ்வொரு கம்பியின் அருகிலும் புலக்கோடுகள் சிறு வட்டங்கள்.'],
[13,'Near the centre the lines are almost straight and all point the same way.','மையம் அருகில் கோடுகள் ஏறத்தாழ நேர்; ஒரே திசையில்.'],
[20,'B at the centre = μ₀ I / 2R','மையத்தில் B = μ₀ I / 2R']],
draw:function(a){
  var cx=80,cy=45,Rr=26;wireDot(a,cx-Rr,cy,true,3);wireDot(a,cx+Rr,cy,false,3);a.text('•',0,0,'#0000');
  if(a.step>=1){var f=a.step===1?a.p(6.2,12):1;circArrows(a,cx-Rr,cy,[9,16],f);circArrows(a,cx+Rr,cy,[9,16],f)}
  if(a.step>=2){[-12,-6,0,6,12].forEach(function(y){a.arrow(cx-10,cy+y,cx+10,cy+y,C.fld,0.8,2.6)});a.text('B',cx,cy-17,C.fld,6,'center',true)}
  if(a.step>=3)a.tag('B = μ₀ I / 2R',80,82,C.fld,7);
  a.lbl('out','வெளியே',cx-Rr,cy+11,C.org,4.4,'center');a.lbl('in','உள்ளே',cx+Rr,cy+11,C.org,4.4,'center');
}});
/* T14 thumb rule and cork screw */
R(I(14),{fig:'Figure 3.20 – Section 3.14',dur:28,caps:[
[0,'Right-hand thumb rule: thumb along the current.','வலக்கை பெருவிரல் விதி: பெருவிரல் மின்னோட்டத் திசையில்.'],
[7,'The curled fingers show the direction of the magnetic field.','மடங்கிய விரல்கள் காந்தப்புலத்தின் திசையைக் காட்டும்.'],
[14,'Cork-screw rule: turn the screw so it moves along the current…','திருகு விதி: மின்னோட்டத் திசையில் திருகு முன்னேறும்படி திருகுக…'],
[21,'…the direction of turning is the direction of B.','…திருகின் சுழற்சித் திசையே B இன் திசை.']],
draw:function(a){
  a.line(80,8,80,82,C.wire,1.6);a.arrow(80,40,80,16,C.org,1.5,4);a.text('I',86,20,C.org,6.5,'center',true);
  if(a.step<=1){a.poly([[74,50],[80,40],[86,50],[86,60],[74,60]],'#f3c9a5','#c08a5a',0.6);a.text('thumb',96,46,C.ink,5,'left',true);
    if(a.step>=1){var f=a.s(1);circArrows(a,80,66,[22],f*0.95,C.fld);var th=PI*2*f*0.95;a.ctxA=null;var x=80+22*cos(th),y=66+22*sin(th)*0.3;a.text('B',x+8,y,C.fld,6,'center',true)}
    else{}}
  else{var r=a.step===2?a.s(2):1;var ang=a.t*2.4;a.c.save();a.c.translate(80,56-(a.step===2?(a.t-14)*1.5:0));for(var k=0;k<4;k++){a.c.beginPath()}a.c.restore();
    var yy=70-(((a.t-14)*3)%24);a.circ(80,yy,6,'#d9c48c','#a98a4a',0.8);a.line(74,yy,86,yy,'#a98a4a',0.8);
    circArrows(a,80,45,[14],1,C.fld);if(a.step===3)a.tag('turn → B direction',80,86,C.fld,6.4)}
}});
/* T15 Biot-Savart */
R(I(15),{fig:'Figure 3.21 – Section 3.15',dur:28,caps:[
[0,'A tiny piece of wire dl carries current I.','சிறு கம்பித் துண்டு dl இல் மின்னோட்டம் I.'],
[6,'Find the field at P, a distance r away, at angle θ.','r தொலைவிலுள்ள P இல் புலம் காண்: கோணம் θ.'],
[13,'dB is perpendicular to both dl and r (here: out of the page).','dB ஆனது dl , r இரண்டுக்கும் செங்குத்து (இங்கு: தாளுக்கு வெளியே).'],
[20,'dB = (μ₀ / 4π) I dl sinθ / r²','dB = (μ₀ / 4π) I dl sinθ / r²']],
draw:function(a){
  var O=[50,60];a.arrow(O[0],O[1],O[0]+28,O[1],C.org,2,4);a.text('I dl',O[0]+14,O[1]+8,C.org,6,'center',true);a.wire([[14,60],[50,60]],C.wire,1.2);a.wire([[78,60],[146,60]],C.wire,1.2);
  var th=a.step>=1?0.8+0.5*sin(a.t*0.8):0.8;var r=40;var P=[O[0]+14+r*cos(th),O[1]-r*sin(th)];
  if(a.step>=1){a.line(O[0]+14,O[1],P[0],P[1],C.grey,0.6);a.circ(P[0],P[1],1.8,C.ink);a.text('P',P[0]+5,P[1]-3,C.ink,5.6,'center',true);a.text('r',(O[0]+14+P[0])/2-4,(O[1]+P[1])/2,C.ink,5.6,'center',true);a.c.save();a.c.strokeStyle=C.grn;a.c.lineWidth=0.6;a.c.beginPath();a.c.arc(O[0]+14,O[1],10,-th,0);a.c.stroke();a.c.restore();a.text('θ',O[0]+27,O[1]-6,C.grn,5.4,'center',true)}
  if(a.step>=2){K.dotx(a,P[0]+14,P[1]+2,true,C.fld,3.4);a.text('dB',P[0]+24,P[1]+2,C.fld,5.6,'left',true)}
  if(a.step>=3)a.tag('dB = (μ₀/4π) I dl sinθ / r²',80,84,C.fld,5.8);
}});
/* T16 long straight conductor */
R(I(16),{fig:'Figure 3.22 – Section 3.16',dur:26,caps:[
[0,'Add up the dB from all the small pieces of a long wire.','நீண்ட கம்பியின் எல்லாச் சிறு துண்டுகளிலிருந்தும் dB ஐக் கூட்டுக.'],
[7,'At distance a: B = μ₀ I / 2π a','a தொலைவில்: B = μ₀ I / 2π a'],
[14,'Double the distance: the field halves.','தொலைவு இருமடங்கு: புலம் பாதி.'],
[20,'Double the current: the field doubles.','மின்னோட்டம் இருமடங்கு: புலம் இருமடங்கு.']],
draw:function(a){
  a.rect(78,6,4,78,'#cfd8df','#7b8895',0.6);a.arrow(80,60,80,16,C.org,1.3,3.6);a.text('I',86,22,C.org,6,'center',true);
  var d=a.step<2?24:a.step===2?a.lerp(24,48,a.s(2)):48;if(a.step===3)d=24;var I=a.step===3?a.lerp(1,2,a.s(3)):1;
  var B=Math.min(26,(I/d)*340*0.07*7);a.line(80,45,80+d,45,C.grey,0.5,[2,2]);a.circ(80+d,45,1.8,C.ink);a.text('P',80+d+4,40,C.ink,5.4,'center',true);a.text('a',80+d/2,51,C.ink,5.4,'center',true);
  K.dotx(a,80+d+10+B,45,false,C.fld,3);a.arrow(80+d,45,80+d+B*0.9,45+0,C.fld,0,0);
  a.circ(80+d,45,0.01);K.dotx(a,80+d,45,false,C.fld,3.2);
  a.rect(116,12,18,66,'#eef3f7','#9ab',0.5);a.rect(116,78-Math.min(62,B*2.2),18,Math.min(62,B*2.2),C.fld);a.text('B',125,8,C.ink,6,'center',true);
  if(a.step>=1)a.tag('B = μ₀I / 2πa',50,84,C.fld,6.4);
}});
/* T17 circular coil axis */
R(I(17),{fig:'Figure 3.24 – Section 3.17',dur:30,caps:[
[0,'A circular coil of radius R, current I, and a point P on its axis.','R ஆரம், I மின்னோட்டம் உள்ள வட்டச்சுருள்; அச்சில் புள்ளி P.'],
[6,'Every part of the coil adds to B along the axis.','சுருளின் ஒவ்வொரு பகுதியும் அச்சு வழியே B க்குப் பங்களிக்கும்.'],
[14,'The field is strongest at the centre and falls away along the axis.','மையத்தில் புலம் அதிகம்; அச்சு வழியே குறையும்.'],
[22,'B = μ₀ I R² / 2 (R² + x²)^(3/2)','B = μ₀ I R² / 2 (R² + x²)^(3/2)']],
draw:function(a){
  var cx=40,cy=45,Rr=26;a.c.save();a.c.strokeStyle='#b87333';a.c.lineWidth=1.6;a.c.beginPath();a.c.ellipse(cx,cy,5,Rr,0,0,PI*2);a.c.stroke();a.c.restore();a.line(cx,45,150,45,C.grey,0.4,[2,2]);K.dotx(a,cx,cy-Rr,true,C.org,2.2);K.dotx(a,cx,cy+Rr,false,C.org,2.2);
  var x=a.step<2?50:a.step===2?a.lerp(0,90,a.s(2)):50;var px=cx+x;if(a.step<2)px=cx+34;
  if(a.step>=1){a.circ(px,45,1.8,C.ink);a.text('P',px,38,C.ink,5.4,'center',true);var B=26/(1+Math.pow((px-cx)/Rr,2))**1.5;a.arrow(px,45,px+B,45,C.fld,1.5,3.6);a.text('B',px+B/2,52,C.fld,5.6,'center',true)}
  if(a.step>=2){var pts=[],i;K.axes(a,92,86,58,0,'','');for(i=0;i<=40;i++){var xx=-30+i*1.5;pts.push([115+xx*0.9+0,86-30/(1+Math.pow(xx/26,2))**1.5*1.2])}a.poly(pts,null,C.fld,1,false);var q=Math.max(0,(px-cx));a.circ(115+(q-0)*0.9,86-30/(1+Math.pow(q/26,2))**1.5*1.2,2.2,C.org)}
  if(a.step>=3)a.tag('B = μ₀IR² / 2(R²+x²)^(3/2)',90,10,C.fld,5.4);
}});
/* T18 tangent galvanometer */
R(I(18),{fig:'Figure 3.26 – Section 3.18',dur:28,caps:[
[0,'A coil stands in the magnetic meridian. The needle points along B_H (earth).','சுருள் காந்த நெடுங்கோட்டில். ஊசி B_H (புவி) திசையில்.'],
[6,'Pass a current: coil field B is at right angles to B_H.','மின்னோட்டம் செலுத்த: சுருள் புலம் B ஆனது B_H க்கு செங்குத்து.'],
[13,'The needle turns to θ along the resultant of B and B_H.','ஊசி B , B_H இன் தொகுபயன் வழியே θ கோணம் திரும்பும்.'],
[20,'tanθ = B / B_H  so  I = K tanθ','tanθ = B / B_H  எனவே  I = K tanθ']],
draw:function(a){
  var cx=80,cy=48;a.circ(cx,cy,26,null,'#b87333',1.5);a.circ(cx,cy,22,null,'#b87333',1);a.circ(cx,cy,12,'#fff',C.ink,0.8);
  var I=a.step<1?0:a.step===1?a.s(1):1;var BH=18;var Bc=I*18;var th=Math.atan2(Bc,BH);if(a.step===2)th=Math.atan2(18*a.s(2)*0+18*(0.5+0.5*sin(0)),BH);
  var ang=Math.atan2(Bc,BH);
  a.arrow(cx,cy,cx,cy-BH,C.grn,1.2,3);a.text('B_H',cx+7,cy-BH,C.grn,5.2,'left',true);
  a.c.save();a.c.translate(cx,cy);a.c.rotate(ang);a.poly([[0,-10],[2.4,0],[-2.4,0]],C.pos,null,0.3);a.poly([[0,10],[2.4,0],[-2.4,0]],C.neg,null,0.3);a.c.restore();
  if(a.step>=1){a.arrow(cx,cy,cx+Bc,cy,C.fld,1.2,3);a.text('B',cx+Bc/2,cy+7,C.fld,5.4,'center',true)}
  if(a.step>=2){a.arrow(cx,cy,cx+Bc,cy-BH,C.org,1.2,3);a.line(cx+Bc,cy,cx+Bc,cy-BH,C.grey,0.4,[1.5,1.5]);a.text('θ',cx+4,cy-14,C.org,5.4,'left',true)}
  if(a.step>=3)a.tag('tanθ = B / B_H',130,82,C.fld,6);
  a.text('N',cx,6,C.ink,5.4,'center',true);
}});
/* T19 current loop dipole */
R(I(19),{fig:'Figure 3.28 – Section 3.19',dur:24,caps:[
[0,'A loop carrying current I and area A.','மின்னோட்டம் I , பரப்பு A உள்ள சுருள்.'],
[6,'Its field looks exactly like that of a small bar magnet.','அதன் புலம் சிறு காந்தத்தின் புலம் போலவே.'],
[13,'One face acts as a North pole, the other as a South pole.','ஒரு முகம் வடமுனை; மற்றது தென்முனை.'],
[19,'Magnetic moment m = I A','காந்தத் திருப்புத்திறன் m = I A']],
draw:function(a){
  var cx=50,cy=45;a.c.save();a.c.strokeStyle='#b87333';a.c.lineWidth=1.6;a.c.beginPath();a.c.ellipse(cx,cy,6,24,0,0,PI*2);a.c.stroke();a.c.restore();K.dotx(a,cx,cy-24,true,C.org,2.2);K.dotx(a,cx,cy+24,false,C.org,2.2);
  var ch=[{x:cx-3,y:cy,q:-1},{x:cx+3,y:cy,q:1}];if(a.step>=1)a.lines(ch,[[cx+8,cy,1],[cx+7,cy-6,1],[cx+7,cy+6,1],[cx+5,cy-12,1],[cx+5,cy+12,1]],a.step===1?a.p(6.2,11):1,C.fld,0.6);
  if(a.step>=1){var pts=[];}
  if(a.step>=1){K.magnet(a,106,40,34,10,true);a.text('≡',96,45,C.ink,9,'center',true)}
  if(a.step>=2){a.text('N',cx+14,cy-2,C.pos,6.5,'center',true);a.text('S',cx-14,cy-2,C.neg,6.5,'center',true)}
  if(a.step>=3)a.tag('m = I A',80,84,C.fld,7.5);
}});
/* T20 revolving electron */
R(I(20),{fig:'Figure 3.29 – Section 3.20',dur:26,caps:[
[0,'An electron circles the nucleus: a tiny current loop.','எலக்ட்ரான் உட்கருவைச் சுற்றுகிறது: சிறு மின்னோட்டச் சுருள்.'],
[6,'Electron goes anticlockwise, so the conventional current is clockwise.','எலக்ட்ரான் இடஞ்சுழி; வழக்க மின்னோட்டம் வலஞ்சுழி.'],
[13,'Angular momentum L points up; magnetic moment μ points down.','கோண உந்தம் L மேல்நோக்கி; காந்தத் திருப்புத்திறன் μ கீழ்நோக்கி.'],
[20,'μ = − (e / 2m) L','μ = − (e / 2m) L']],
draw:function(a){
  var cx=62,cy=50,r=26;a.c.save();a.c.strokeStyle='#9ab';a.c.lineWidth=0.7;a.c.beginPath();a.c.ellipse(cx,cy,r,r*0.4,0,0,PI*2);a.c.stroke();a.c.restore();a.circ(cx,cy,3.6,C.pos);a.text('+',cx,cy,'#fff',5,'center',true);
  var th=a.t*2.2;var x=cx+r*cos(th),y=cy-r*0.4*sin(th);a.e(x,y,2.4);
  if(a.step>=1){var f=0.2*PI;var tx=-sin(th),ty=-0.4*cos(th);a.arrow(x,y,x+tx*10,y-ty*10*-1,C.neg,0,0)}
  if(a.step>=1)a.lbl('e⁻ goes anticlockwise','e⁻ இடஞ்சுழி',cx,cy+30,C.neg,5,'center',true);
  if(a.step>=2){a.arrow(cx,cy-6,cx,cy-38,C.grn,1.4,3.6);a.text('L',cx+6,cy-34,C.grn,6.5,'left',true);a.arrow(cx+0,cy+6,cx+0,cy+38,C.fld,1.4,3.6);a.text('μ',cx+6,cy+36,C.fld,6.5,'left',true)}
  if(a.step>=3)a.tag('μ = −(e/2m) L',120,40,C.fld,6.4);
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(3,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI,H=Math.hypot;
function ring(a,cx,cy,r,f,col,lw){a.c.save();a.c.strokeStyle=col||C.fld;a.c.lineWidth=lw||0.9;a.c.beginPath();a.c.arc(cx,cy,r,-PI/2,-PI/2+PI*2*f);a.c.stroke();a.c.restore()}
/* T21 Ampere's law */
R(I(21),{fig:'Figure 3.30 – Section 3.21',dur:26,caps:[
[0,'A wire carries current I out of the page. Draw a closed loop round it.','கம்பியில் மின்னோட்டம் I தாளிலிருந்து வெளியே. அதைச் சுற்றி மூடிய பாதை வரைக.'],
[6,'Along the loop B is along the path. Add B × dl for every small piece.','பாதை வழியே B . ஒவ்வொரு சிறு dl க்கும் B × dl ஐக் கூட்டுக.'],
[14,'The total is the same for any shape of loop.','எந்த வடிவப் பாதைக்கும் மொத்தம் ஒன்றே.'],
[20,'∮ B · dl = μ₀ I  (I = current enclosed)','∮ B · dl = μ₀ I  (I = உள்ளடங்கிய மின்னோட்டம்)']],
draw:function(a){
  var cx=80,cy=45;K.dotx(a,cx,cy,true,C.org,3.6);
  [14,22,30].forEach(function(r){a.c.save();a.c.setLineDash([1.5,2]);a.circ(cx,cy,r,null,'#c9b9e0',0.5);a.c.restore()});
  var f=a.step===0?0:a.step===1?a.p(6.2,13):1;ring(a,cx,cy,30,f,C.org,1.3);
  if(a.step>=1){var n=Math.floor(f*12),i;for(i=0;i<n;i++){var th=-PI/2+PI*2*(i+0.5)/12;var x=cx+30*cos(th),y=cy+30*sin(th);a.arrow(x+sin(th)*0,y,x-sin(th)*5,y+cos(th)*5,C.fld,0.8,2.4)}}
  if(a.step>=2){var pts=[],k;for(k=0;k<=40;k++){var t=PI*2*k/40,r=34+7*cos(3*t);pts.push([cx+r*cos(t),cy+r*sin(t)*0.9])}a.poly(pts,null,C.grn,0.9)}
  if(a.step>=3)a.tag('∮ B·dl = μ₀ I',80,84,C.fld,7);
}});
/* T22 solenoid */
R(I(22),{fig:'Figure 3.32 – Section 3.22',dur:28,caps:[
[0,'A long solenoid: many turns of wire wound on a tube.','நீண்ட சுருள் (சோலனாய்டு): குழாயில் பல சுற்றுகள்.'],
[6,'Current flows through the turns.','சுற்றுகள் வழியே மின்னோட்டம்.'],
[12,'Inside: strong, uniform field along the axis.','உள்ளே: அச்சு வழியே வலிய, சீரான புலம்.'],
[19,'Outside: almost no field. B = μ₀ n I','வெளியே: புலம் கிட்டத்தட்ட இல்லை. B = μ₀ n I']],
draw:function(a){
  K.coil(a,30,32,100,26,12);a.wire([[30,45],[18,45],[18,76],[142,76],[142,45],[130,45]],C.wire,0.9);K.cell(a,80,76,'');a.rect(76,72,8,8,C.bg,null);K.cell(a,80,76,'');
  if(a.step>=1)a.flow([[18,76],[142,76],[142,45]],6,0.05,C.pos,0.9);
  if(a.step>=2){var f=a.step===2?a.p(12.2,17):1;[38,45,52].forEach(function(y){a.arrow(34,y,34+92*f,y,C.fld,1,3)});a.text('B',80,28,C.fld,6.5,'center',true)}
  if(a.step>=3){a.text('B ≈ 0',80,8,C.grey,6,'center',true);a.tag('B = μ₀ n I',80,86,C.fld,7)}
}});
/* T23 toroid */
R(I(23),{fig:'Figure 3.33 – Section 3.23',dur:24,caps:[
[0,'A toroid: a solenoid bent into a ring.','டோராய்டு: வளையமாக வளைக்கப்பட்ட சுருள்.'],
[6,'The field inside is a circle along the ring.','உள்ளே புலம் வளையம் வழியே வட்டமாக.'],
[13,'Inside the ring and outside: B = 0 (no field).','வளையத்தின் உள்ளே மையத்திலும் வெளியேயும் B = 0.'],
[19,'B = μ₀ N I / 2π r  (inside the winding)','B = μ₀ N I / 2π r  (சுருளுக்குள்)']],
draw:function(a){
  var cx=80,cy=45,i;a.circ(cx,cy,34,null,'#b87333',9);a.circ(cx,cy,34,'rgba(246,250,253,1)',null);a.circ(cx,cy,34,null,'#e0c9a8',9);
  for(i=0;i<36;i++){var th=PI*2*i/36;a.line(cx+28*cos(th),cy+28*sin(th),cx+40*cos(th),cy+40*sin(th),'#b87333',0.9)}
  if(a.step>=1){var f=a.step===1?a.p(6.2,12):1;ring(a,cx,cy,34,f,C.fld,1.6);if(f>0.3){var th=-PI/2+PI*2*f*0.5;a.arrow(cx+34*cos(th)-3*sin(th),cy+34*sin(th)+3*cos(th),cx+34*cos(th)+3*sin(th)*0.0,cy+34*sin(th),C.fld,0.01,0.1)}}
  if(a.step>=2){a.text('B = 0',cx,cy,C.grey,6.4,'center',true);a.text('B = 0',140,12,C.grey,5.6,'center',true)}
  if(a.step>=3)a.tag('B = μ₀ N I / 2π r',80,86,C.fld,6.4);
}});
/* T24 force on moving charge */
R(I(24),{fig:'Figure 3.35 – Section 3.24',dur:28,caps:[
[0,'A field B points into the page (×). A + charge moves right with velocity v.','B தாளுக்குள் (×). + மின்னூட்டம் v வேகத்தில் வலப்புறம்.'],
[7,'Force F = q v × B is at right angles to both: it pushes upward.','விசை F = q v × B இரண்டுக்கும் செங்குத்து: மேல்நோக்கி.'],
[14,'A negative charge: the force is reversed.','எதிர் மின்னூட்டம்: விசை எதிர்த்திசை.'],
[20,'Moving along B: no force. F = q v B sinθ','B வழியே இயக்கம்: விசை இல்லை. F = q v B sinθ']],
draw:function(a){
  var i,j;for(i=0;i<6;i++)for(j=0;j<4;j++)K.dotx(a,20+i*24,14+j*20,false,'#c9b9e0',2);
  var q=a.step===2?-1:1;var x=a.lerp(30,120,(a.t*0.12)%1);if(a.step===3)x=a.lerp(30,120,(a.t*0.12)%1);
  var y=45;if(a.step===1)y=45-((a.t-7)*5)%0;
  var f=a.step>=1&&a.step<=2?1:0;
  a.charge(x,y,q,4,'');a.arrow(x+5,y,x+22,y,C.grn,1.3,3.4);a.text('v',x+16,y+7,C.grn,5.6,'center',true);
  if(a.step>=1&&a.step<=2){a.arrow(x,y-(q>0?6:-6),x,y-(q>0?22:-22),C.org,1.4,3.6);a.text('F',x+6,y-(q>0?18:-18),C.org,6,'center',true)}
  if(a.step===3){a.text('F = 0',80,86,C.grn,7,'center',true);K.dotx(a,150,10,false,C.fld,0)}
  if(a.step<=2)a.tag('F = q v B sinθ',80,86,C.fld,6.4);
}});
/* T25 circular motion */
R(I(25),{fig:'Figure 3.37 – Section 3.25',dur:30,caps:[
[0,'A charge enters a uniform B (into the page), moving right.','மின்னூட்டம் சீரான புலத்தில் (தாளுக்குள்) வலப்புறம் நுழையும்.'],
[6,'The force is always ⟂ to v: it only changes direction. The path is a circle.','விசை எப்போதும் v க்குச் செங்குத்து: திசை மட்டும் மாறும். பாதை வட்டம்.'],
[14,'Faster particle: bigger circle (r = mv / qB). Time for one round stays the same.','வேகமான துகள்: பெரிய வட்டம் (r = mv / qB). ஒரு சுற்று நேரம் மாறாது.'],
[22,'If v has a part along B: spiral (helix).','v க்கு B வழியே கூறு இருந்தால்: சுருள் வடிவம் (ஹெலிக்ஸ்).']],
draw:function(a){
  var i,j;for(i=0;i<7;i++)for(j=0;j<4;j++)K.dotx(a,14+i*22,12+j*22,false,'#d4c8ea',1.8);
  if(a.step<=2){var r=20;if(a.step===2)r=a.lerp(20,30,a.p(14,18));var th=(a.t*1.6)%(PI*2);var cx=60,cy=62-r;a.circ(cx,cy,r,null,C.fld,0.6);if(a.step===2){a.circ(cx,62-20,20,null,'#c9b9e0',0.5)}
    var x=cx+r*sin(th),y=cy+r*cos(th)*1;th=th+0;x=cx+r*sin(th);y=cy+r*cos(th);if(a.step===0){x=a.lerp(10,60,a.p(0,3));y=62;th=PI/2*0;if(a.t>3){th=(a.t-3)*1.4;x=cx+r*sin(th);y=cy+r*cos(th)}}
    a.charge(x,y,1,3.4,'');if(a.step>=1){a.arrow(x,y,x+cos(th)*14,y+sin(th)*14,C.grn,1.1,3);a.arrow(x,y,x-sin(th)*12*0-sin(th)*0+(-sin(th))*0+ -(-sin(th))*0 + sin(th)*0 + (-sin(th))*0 + 0 ,y,C.org,0,0);var fx=-sin(th)*-0;a.arrow(x,y,x-(sin(th)===0?0:0)+(-Math.sin(th))*0 +(cx-x)/r*12,y+(cy-y)/r*12,C.org,1.1,3)}
    a.tag(a.step>=2?'r = mv / qB':'r',130,10,C.fld,6)}
  else{var pts=[],k;for(k=0;k<=80;k++){var t=k/80*PI*6;pts.push([20+t*5.4/PI*3+0,45-14*sin(t)+ (t*0)])}var n=Math.floor(80*a.p(22,27));a.poly(pts.slice(0,Math.max(2,n)),null,C.fld,1,false);var p=pts[Math.max(1,n-1)];a.charge(p[0],p[1],1,3,'');a.tag('helix',130,10,C.fld,6)}
}});
/* T26 crossed fields */
R(I(26),{fig:'Figure 3.38 – Section 3.26',dur:30,caps:[
[0,'Electric field E (down) and magnetic field B (into page) act together.','மின்புலம் E (கீழ்), காந்தப்புலம் B (தாளுக்குள்) இணைந்து செயல்படும்.'],
[7,'The forces qE and qvB are opposite.','விசைகள் qE , qvB எதிர்த்திசையில்.'],
[14,'If qE = qvB the particle goes straight. v = E / B','qE = qvB ஆயின் துகள் நேராகச் செல்லும். v = E / B'],
[21,'Too fast or too slow: it bends away and is blocked.','மிக வேகம்/மெதுவாக: வளைந்து தடுக்கப்படும்.']],
draw:function(a){
  var i,j;a.rect(40,22,80,46,'#eef3f7','#9ab',0.5);for(i=0;i<5;i++)for(j=0;j<3;j++)K.dotx(a,56+i*16,34+j*14,false,'#c9b9e0',1.6);
  a.rect(40,22,80,2.5,C.neg);a.rect(40,65.5,80,2.5,C.pos);a.arrow(50,28,50,40,C.fld,0.9,2.8);a.text('E',46,34,C.fld,5.5,'center',true);a.text('B ⊗',112,34,'#9f86c8',5.5,'center',true);
  var s=a.step<3?(a.t*0.13)%1:(a.t*0.13)%1;var x=20+s*120,y=45;
  if(a.step>=3){var vv=(Math.floor(a.t/3.5)%2)?1:-1;var d=Math.max(0,x-40)/80;y=45+vv*d*d*20;if(x>40&&x<120)y=45+vv*(x-40)*(x-40)/320}
  a.charge(x,y,1,3,'');
  if(a.step>=1&&a.step<=2){a.arrow(x,y-4,x,y-20,C.org,1.1,3);a.arrow(x,y+4,x,y+20,C.pos,1.1,3);a.text('qvB',x+9,y-14,C.org,4.8,'left',true);a.text('qE',x+8,y+16,C.pos,4.8,'left',true)}
  if(a.step===2)a.tag('v = E / B',80,84,C.fld,7);
}});
/* T27 cyclotron */
R(I(27),{fig:'Figure 3.40 – Section 3.27',dur:34,caps:[
[0,'Two hollow D-shaped boxes (dees) in a magnetic field, with a gap.','காந்தப்புலத்தில் இடைவெளியுடன் இரு D வடிவ பெட்டிகள் (டீ).'],
[7,'The particle crosses the gap: the electric field speeds it up.','துகள் இடைவெளியைக் கடக்கும்: மின்புலம் வேகப்படுத்தும்.'],
[15,'Inside a dee: only B acts. It moves in a half circle.','டீக்குள்: B மட்டுமே; அரை வட்டப் பாதை.'],
[23,'The field reverses each half-turn, so it speeds up again. The path spirals out.','ஒவ்வொரு அரைச்சுற்றிலும் புலம் திரும்பும்: மீண்டும் வேகம் கூடும்; பாதை வெளிநோக்கிச் சுருளும்.']],
draw:function(a){
  var cx=80,cy=45;a.c.save();a.c.beginPath();a.c.arc(cx-2.5,cy,38,PI/2,PI*1.5);a.c.closePath();a.c.fillStyle='rgba(120,160,200,0.25)';a.c.fill();a.c.strokeStyle='#5a7fa8';a.c.lineWidth=1.2;a.c.stroke();a.c.beginPath();a.c.arc(cx+2.5,cy,38,-PI/2,PI/2);a.c.closePath();a.c.fillStyle='rgba(120,160,200,0.25)';a.c.fill();a.c.stroke();a.c.restore();
  var th=(a.t*0.5);var pts=[],k;for(k=0;k<=240;k++){var t=k/240*PI*7;var r=4+t*1.35;var sgn=Math.floor(t/PI)%2;pts.push([cx+r*cos(t),cy-r*sin(t)])}
  var n=Math.min(240,Math.floor(240*Math.min(1,a.t/32)));if(a.step===0)n=4;
  var pp=[],t2;for(k=0;k<=n;k++){var t=k/240*PI*7,r=4+t*1.0*1.1;pp.push([cx+(Math.floor(t/PI)%2===0?2.5:-2.5)+ (r)*cos(t) *1,cy-r*sin(t)])}
  var sp=[];for(k=0;k<=n;k++){var t=k/240*PI*7;var half=Math.floor(t/PI);var rr=4+half*3.2+ (t-half*PI)/PI*3.2;var ang=t;var sx=(half%2===0)?2.5:-2.5;sp.push([cx+sx+rr*cos(ang)*(1)*(1),cy-rr*sin(ang)])}
  a.poly(sp,null,C.fld,0.9,false);var p=sp[sp.length-1];a.charge(p[0],p[1],1,2.6,'');
  a.text('D₁',cx-22,cy-30,C.ink,5.5,'center',true);a.text('D₂',cx+22,cy-30,C.ink,5.5,'center',true);a.rect(cx-2.5,cy-38,5,76,'#f2f6fa',null);
  var fl=Math.floor(a.t*1.4)%2;a.arrow(cx-1.5,cy+30,cx+1.5,cy+30,fl?C.org:C.grn,0.01,0.1);a.text('~ oscillator',cx,86,C.org,5,'center',true);
  if(a.step>=1&&a.step!==2)a.arrow(cx-8,cy-8,cx+8,cy-8,C.org,0,0);
  if(a.step>=1)a.text('E',cx,cy-41,C.org,6,'center',true);
}});
/* T28 force on conductor */
R(I(28),{fig:'Figure 3.41 – Section 3.28',dur:28,caps:[
[0,'A wire lies between the poles of a magnet. B points from N to S.','கம்பி காந்த முனைகளுக்கிடையே. B ஆனது N இலிருந்து S க்கு.'],
[6,'Pass a current: the wire gets a push, F = B I L.','மின்னோட்டம் செலுத்த: கம்பி தள்ளப்படும் F = B I L.'],
[13,'Reverse the current: the push is reversed.','மின்னோட்டத்தைத் திருப்ப: தள்ளும் திசையும் திரும்பும்.'],
[20,'F = B I L sinθ  (Fleming\'s left-hand rule gives the direction)','F = B I L sinθ  (திசைக்கு பிளமிங் இடக்கை விதி)']],
draw:function(a){
  K.magnet(a,10,24,20,36,false);a.c.save();a.c.restore();a.rect(10,24,20,18,C.pos,null);a.rect(10,42,20,18,C.neg,null);a.rect(130,24,20,18,C.neg,null);a.rect(130,42,20,18,C.pos,null);
  a.text('N',20,33,'#fff',7,'center',true);a.text('S',140,33,'#fff',7,'center',true);a.text('N',20,51,'#fff',0.1,'center');a.rect(10,42,20,18,C.pos,null);
  a.rect(10,24,20,36,C.pos,null);a.rect(130,24,20,36,C.neg,null);a.text('N',20,42,'#fff',8,'center',true);a.text('S',140,42,'#fff',8,'center',true);
  [30,42,54].forEach(function(y){a.arrow(34,y,124,y,'#c9b9e0',0.5,2.4)});
  var cur=a.step===0?0:a.step===1?1:a.step===2?-1:1;var oy=a.step===1?a.s(1)*-10:a.step===2?a.lerp(-10,10,a.s(2)):a.step===3?-10:0;
  var y=42+oy;a.line(40,y,120,y,'#b87333',2.4);
  if(cur!==0&&a.step>=1){var f=a.step===1?a.s(1):1;a.arrow(60,y,100,y,C.org,0,0);a.text(a.step===2&&a.t>14.5?'I ⊙':'I ⊗',80,y+8,C.org,5.6,'center',true);a.arrow(140-60,y+(oy<0?6:-6)*0,140-60,y,C.org,0,0);var up=oy<=0;a.arrow(80,y+(up?-3:3),80,y+(up?-18:18),C.fld,1.4,3.6);a.text('F',87,y+(up?-14:14),C.fld,6,'center',true)}
  if(a.step===3)a.tag('F = B I L sinθ',80,84,C.fld,7);
}});
/* T29 parallel conductors */
R(I(29),{fig:'Figure 3.42 – Section 3.29',dur:30,caps:[
[0,'Two long parallel wires carry currents.','இரு நீண்ட இணைக் கம்பிகளில் மின்னோட்டம்.'],
[6,'Currents in the same direction: the wires attract.','ஒரே திசை மின்னோட்டம்: கம்பிகள் ஈர்க்கும்.'],
[14,'Currents in opposite directions: the wires repel.','எதிர்த்திசை மின்னோட்டம்: கம்பிகள் விலக்கும்.'],
[22,'Force per metre: F/L = μ₀ I₁ I₂ / 2π d','ஒரு மீட்டருக்கு விசை: F/L = μ₀ I₁ I₂ / 2π d']],
draw:function(a){
  var d=a.step===0?40:a.step===1?a.lerp(40,22,a.p(6,11)):a.step===2?a.lerp(40,64,a.p(14,20)):40;if(a.step===1&&a.t>11)d=22;if(a.step===2&&a.t<14.5)d=40;
  var x1=80-d/2,x2=80+d/2;var same=a.step!==2;
  a.rect(x1-2,8,4,74,'#cfd8df','#7b8895',0.6);a.rect(x2-2,8,4,74,'#cfd8df','#7b8895',0.6);
  a.arrow(x1,60,x1,24,C.org,1.3,3.6);if(same)a.arrow(x2,60,x2,24,C.org,1.3,3.6);else a.arrow(x2,24,x2,60,C.org,1.3,3.6);
  a.text('I₁',x1-7,16,C.org,6,'center',true);a.text('I₂',x2+7,16,C.org,6,'center',true);
  if(a.step>=1&&a.step<=2){var s=a.step===1?1:-1;var k=a.step===1?a.s(1):a.s(2);a.arrow(x1+5,45,x1+5+10*s,45,C.fld,1.3,3.4);a.arrow(x2-5,45,x2-5-10*s,45,C.fld,1.3,3.4);a.text(s>0?'attract':'repel',80,76,C.fld,6.4,'center',true)}
  a.line(x1,34,x2,34,C.grey,0.4);a.text('d',80,31,C.ink,5.2,'center',true);
  if(a.step===3)a.tag('F/L = μ₀ I₁ I₂ / 2πd',80,84,C.fld,6.2);
}});
/* T30 torque on current loop */
R(I(30),{fig:'Figure 3.43 – Section 3.30',dur:30,caps:[
[0,'A rectangular loop with current, in a uniform field B.','சீரான புலம் B இல் மின்னோட்டம் உள்ள செவ்வகச் சுருள்.'],
[6,'The two long sides feel equal and opposite forces: a couple.','இரு நீண்ட பக்கங்களில் சம, எதிர் விசைகள்: இரட்டை விசை.'],
[13,'The loop turns: torque τ = N I A B sinθ.','சுருள் திரும்பும்: திருப்புவிசை τ = N I A B sinθ.'],
[21,'It stops when its plane is ⟂ to B, where τ = 0.','தளம் B க்குச் செங்குத்தாகும்போது நிற்கும்; τ = 0.']],
draw:function(a){
  var y;for(y=14;y<=80;y+=11){a.arrow(6,y,26,y,'#b9a3d4',0.5,2.4);a.arrow(134,y,154,y,'#b9a3d4',0.5,2.4)}a.text('B',16,8,C.fld,6,'center',true);
  var th=a.step<2?0:a.step===2?a.lerp(0,PI/2,a.p(13,20))*0+PI/2*(1-a.p(13,21))*0+0:0;var ang=a.step<=1?0:a.step===2?(PI/2)*(a.p(13,21)):PI/2;
  var cx=80,cy=45,w=26,h=30;/* plane viewed from top: rectangle seen as line of length w rotated */
  var dx=cos(ang)*0+ -sin(ang)*0;var ex=w*cos(ang+PI/2)*0;
  var a1=ang;var x1=cx-w*cos(a1)*0.0,y1=cy;
  var px=cx+ w*sin(a1)*0 ,py=cy;
  /* side view: loop plane contains vertical axis; angle between plane and B */
  var phi=a.step<=1?0:(PI/2)*(a.p(13,21));var L=24;var ux=-sin(phi)*0+cos(phi+PI/2)*0;
  var dxp=L*sin(phi),dyp=L*cos(phi);
  a.circ(cx,cy,1.4,C.ink);a.line(cx-dxp,cy-dyp,cx+dxp,cy+dyp,'#b87333',2);a.circ(cx+dxp,cy+dyp,2.4,C.org);a.circ(cx-dxp,cy-dyp,2.4,C.org);K.dotx(a,cx+dxp,cy+dyp,true,'#fff',2);K.dotx(a,cx-dxp,cy-dyp,false,'#fff',2);
  if(a.step>=1){var f=a.step===1?a.s(1):1;var fx=a.step>=3?0.3:1;a.arrow(cx+dxp+4,cy+dyp,cx+dxp+4,cy+dyp-(a.step>=2?0:0)+0,C.org,0,0);a.arrow(cx+dxp,cy+dyp,cx+dxp+(-cos(phi)*0)+0,cy+dyp+14*f*(a.step>=3?Math.cos(phi):1)*(1),C.pos,1.3,3.4);a.arrow(cx-dxp,cy-dyp,cx-dxp,cy-dyp-14*f*(a.step>=3?Math.cos(phi):1),C.pos,1.3,3.4);a.text('F',cx+dxp+7,cy+dyp+12,C.pos,5.6,'center',true);a.text('F',cx-dxp+7,cy-dyp-12,C.pos,5.6,'center',true)}
  if(a.step>=2)a.tag('τ = N I A B sinθ',112,84,C.fld,6);
  if(a.step===3&&a.t>=21.5)a.tag('τ = 0',50,84,C.grn,7);
}});
/* T31 moving coil galvanometer */
R(I(31),{fig:'Figure 3.45 – Section 3.31',dur:30,caps:[
[0,'A coil can turn between curved magnet poles. A spring holds it.','வளைந்த காந்த முனைகளுக்கிடையே சுருள் திரும்பும்; ஸ்பிரிங் பிடித்துள்ளது.'],
[7,'Current I flows: the field gives a torque and the coil turns.','I பாயும்: புலம் திருப்புவிசை தர, சுருள் திரும்பும்.'],
[14,'The spring pushes back. They balance at angle θ.','ஸ்பிரிங் எதிர்க்கும். θ கோணத்தில் சமநிலை.'],
[21,'θ ∝ I : double the current, double the deflection. Scale is even.','θ ∝ I : மின்னோட்டம் இருமடங்கு, விலகல் இருமடங்கு. சீரான அளவுகோல்.']],
draw:function(a){
  a.c.save();a.c.beginPath();a.c.arc(80,50,34,PI*0.58,PI*1.42);a.c.arc(80,50,22,PI*1.42,PI*0.58,true);a.c.closePath();a.c.fillStyle=C.pos;a.c.fill();a.c.restore();a.c.save();a.c.beginPath();a.c.arc(80,50,34,-PI*0.42,PI*0.42);a.c.arc(80,50,22,PI*0.42,-PI*0.42,true);a.c.closePath();a.c.fillStyle=C.neg;a.c.fill();a.c.restore();
  a.text('N',50,50,'#fff',7,'center',true);a.text('S',110,50,'#fff',7,'center',true);a.rect(74,38,12,24,'#fbe8d2','#b87333',1,2);a.line(80,38,80,62,'#b87333',0.6);
  var I=a.step<1?0:a.step===1?a.s(1)*0.5:a.step===2?0.5:a.lerp(0.5,1,(Math.sin(a.t*0.8)+1)/2);var ang=I*0.9;
  a.c.save();a.c.translate(80,62);a.c.rotate(ang);a.line(0,0,0,-26,C.pos,1,[0]);a.c.restore();
  a.c.save();a.c.beginPath();a.c.arc(80,62,26,-PI/2-1.0,-PI/2+1.0);a.c.strokeStyle='#9ab';a.c.lineWidth=0.6;a.c.stroke();a.c.restore();
  if(a.step>=2){a.c.save();a.c.translate(80,62);a.c.rotate(ang);a.circ(0,-26,1.5,C.org);a.c.restore();a.tag('θ ∝ I',130,40,C.fld,7)}
  a.rect(70,76,20,5,'#d9c48c',null);K.cell(a,80,86,'');
}});
/* T32 galvanometer to ammeter / voltmeter */
R(I(32),{fig:'Figures 3.47 and 3.48 – Section 3.32',dur:34,caps:[
[0,'A galvanometer G alone can take only a very small current.','கால்வனோமீட்டர் G மிகச் சிறு மின்னோட்டத்தையே தாங்கும்.'],
[7,'Ammeter: join a small shunt resistance S in parallel. Most current goes through S.','அம்மீட்டர்: சிறிய ஷண்ட் மின்தடை S ஐ பக்க இணைப்பில். பெரும்பாலான மின்னோட்டம் S வழியே.'],
[16,'Voltmeter: join a large resistance R in series. It limits the current.','வோல்ட்மீட்டர்: பெரிய மின்தடை R ஐ தொடரில். மின்னோட்டத்தைக் குறைக்கும்.'],
[26,'Ammeter: low resistance, in series.  Voltmeter: high resistance, in parallel.','அம்மீட்டர்: குறைந்த மின்தடை; தொடரில்.  வோல்ட்மீட்டர்: அதிக மின்தடை; பக்க இணைப்பில்.']],
draw:function(a){
  if(a.step===0){K.gal(a,80,45,0.3,14);a.wire([[20,45],[66,45]]);a.wire([[94,45],[140,45]]);a.flow([[20,45],[140,45]],4,0.02,C.pos,0.9);a.lbl('Ig (small)','Ig (சிறியது)',80,72,C.org,6,'center',true)}
  if(a.step===1){a.wire([[14,45],[40,45],[40,28],[120,28],[120,45],[146,45]]);a.wire([[40,45],[40,62],[120,62],[120,45]]);a.rect(66,24,28,8,'#fbe8d2','#c2701b',0.8,2);a.text('S',80,28,'#c2701b',6,'center',true);K.gal(a,80,62,0.3,9);a.flow([[14,45],[40,45],[40,28],[120,28],[120,45],[146,45]],8,0.07,C.pos,1.1);a.flow([[40,45],[40,62],[120,62],[120,45]],2,0.03,C.pos,0.8);a.lbl('big I → mostly via S','பெரும்பகுதி S வழியே',80,82,C.org,5.6,'center',true)}
  if(a.step>=2){a.wire([[14,45],[34,45]]);a.rect(34,41,26,8,'#fbe8d2','#c2701b',0.8,2);a.text('R',47,45,'#c2701b',6,'center',true);a.wire([[60,45],[70,45]]);K.gal(a,80,45,0.3,9);a.wire([[90,45],[146,45]]);a.flow([[14,45],[146,45]],3,0.03,C.pos,0.8);a.lbl('across two points','இரு புள்ளிகளுக்கிடையே',80,72,C.neg,5.6,'center',true)}
  if(a.step===3)a.tag('Ammeter: S small  ·  Voltmeter: R large',80,84,C.fld,5.6);
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(4,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI,H=Math.hypot;
function wave(a,x0,y0,w,amp,ph,col,f,lw){var pts=[],n=80,i;for(i=0;i<=Math.floor(n*f);i++){var u=i/n;pts.push([x0+u*w,y0-amp*sin(PI*2*u+ph)])}if(pts.length>1)a.poly(pts,null,col,lw||1,false);return pts[pts.length-1]}
function axes(a,x0,y0,w,h){a.line(x0,y0,x0+w,y0,C.ink,0.5);a.line(x0,y0-h,x0,y0+h,C.ink,0.5)}
function gal(a,x,y,v){K.gal(a,x,y,Math.max(-1.2,Math.min(1.2,v)),9)}
function coilS(a,x,y,w,h,n){K.coil(a,x,y,w,h,n)}
/* T01 magnetic flux */
R(I(1),{fig:'Figure 4.1 – Section 4.1',dur:26,caps:[
[0,'Magnetic flux Φ_B = number of field lines through a loop.','காந்தப்பாயம் Φ_B = சுருள் வழியே செல்லும் காந்தக் கோடுகளின் எண்ணிக்கை.'],
[6,'Loop facing the field (θ = 0): maximum lines.','புலத்தை நேராக நோக்கும் சுருள் (θ = 0): அதிகக் கோடுகள்.'],
[12,'Tilt the loop: fewer lines pass.','சுருளைச் சாய்க்க: குறைவான கோடுகள்.'],
[19,'Φ_B = B A cosθ   (unit: weber, Wb)','Φ_B = B A cosθ   (அலகு: வெபர், Wb)']],
draw:function(a){
  var th=a.step<2?0:a.step===2?a.lerp(0,1.3,a.s(2)):1.0*(0.5+0.5*sin(a.t*0.6));if(a.step===3)th=0.9;
  var cx=80,cy=45,L=26,y,cnt=0;var yt=cy-L*cos(th),yb=cy+L*cos(th);
  for(y=8;y<=82;y+=5){var ins=y>=yt&&y<=yb;if(ins)cnt++;a.arrow(10,y,150,y,ins?C.fld:'#cdbfe3',ins?0.9:0.5,2.6)}
  var dx=-sin(th)*L,dy=cos(th)*L;a.line(cx-dx,cy-dy,cx+dx,cy+dy,'#b87333',2.4);
  a.text('B',14,4,C.fld,6,'center',true);a.text('lines: '+cnt,130,8,C.fld,6.2,'center',true);
  if(a.step>=3)a.tag('Φ = B A cosθ',80,86,C.fld,7);
}});
/* T02 Faraday's experiments */
R(I(2),{fig:'Figure 4.2 – Section 4.2',dur:28,caps:[
[0,'A coil joined to a galvanometer. A bar magnet is at rest: needle at zero.','கால்வனோமீட்டருடன் சுருள். காந்தம் ஓய்வில்: ஊசி பூச்சியம்.'],
[6,'Push the magnet into the coil: the needle jerks one way.','காந்தத்தைச் சுருளுக்குள் தள்ள: ஊசி ஒரு பக்கம் விலகும்.'],
[13,'Magnet stops inside: needle back to zero.','காந்தம் உள்ளே நின்றால்: ஊசி மீண்டும் பூச்சியம்.'],
[18,'Pull it out: the needle jerks the other way.','வெளியே இழுக்க: ஊசி மறுபக்கம் விலகும்.'],
[24,'Only a changing flux gives an emf.','மாறும் பாயம் மட்டுமே மின்னியக்கு விசையைத் தரும்.']],
draw:function(a){
  coilS(a,70,34,34,22,8);a.wire([[70,45],[50,45],[50,76],[110,76],[110,45],[104,45]]);gal(a,80,76,0);
  var mx=a.step===0?20:a.step===1?a.lerp(20,92,a.p(6,10)):a.step===2?92:a.step===3?a.lerp(92,20,a.p(18,22)):20;
  var v=a.step===1&&a.t<10.5?1:a.step===3&&a.t<22.5?-1:0;
  a.rect(70-0,70-0,0,0);K.magnet(a,mx-30,40,30,10,false);K.gal(a,80,76,v*0.9,9);
  if(v!==0)a.arrow(mx+4,45,mx+(v>0?14:-14)+4,45,C.org,1,3);
}});
/* T03 two coils */
R(I(3),{fig:'Figure 4.4 – Section 4.3',dur:28,caps:[
[0,'Two coils: the primary has a battery and a switch; the secondary a galvanometer.','இரு சுருள்: முதன்மைக்கு மின்கலம், சுவிட்ச்; துணைச்சுருளுக்கு கால்வனோமீட்டர்.'],
[6,'Close the switch: the current rises, the needle jerks.','சுவிட்சை மூட: மின்னோட்டம் உயரும்; ஊசி விலகும்.'],
[12,'Steady current: no deflection.','சீரான மின்னோட்டம்: விலகல் இல்லை.'],
[18,'Open the switch: the needle jerks the other way.','சுவிட்சைத் திறக்க: ஊசி எதிர்ப்பக்கம் விலகும்.']],
draw:function(a){
  coilS(a,22,30,30,26,7);coilS(a,98,30,30,26,7);a.wire([[22,43],[14,43],[14,76],[40,76]]);K.cell(a,44,76,'');a.wire([[47,76],[56,76]]);a.wire([[56,76],[66,76]]);a.wire([[52,43],[58,43],[58,76]]);
  a.wire([[98,43],[90,43],[90,76],[110,76]]);gal(a,118,76,0);a.wire([[128,43],[140,43],[140,76],[127,76]]);
  var on=a.step===1||a.step===2;var v=a.step===1&&a.t<8?1:a.step===3&&a.t<20?-1:0;
  var swc=on?1:0;a.line(58,70,on?66:64,on?76:66,C.ink,1);a.circ(58,70,1,C.ink);a.circ(66,76,1,C.ink);
  K.gal(a,118,76,v*0.9,9);a.text('P',37,26,C.ink,6,'center',true);a.text('S',113,26,C.ink,6,'center',true);
  if(on)a.flow([[22,43],[14,43],[14,76],[40,76]],4,0.06,C.pos,0.9);
}});
/* T04 Faraday's law */
R(I(4),{fig:'Section 4.4',dur:28,caps:[
[0,'Flux Φ through a coil of N turns changes with time.','N சுற்றுகள் உள்ள சுருளில் பாயம் Φ காலத்தோடு மாறுகிறது.'],
[7,'Slow change: small induced emf.','மெதுவான மாற்றம்: சிறிய தூண்டு மின்னியக்கு விசை.'],
[14,'Fast change: large induced emf.','வேகமான மாற்றம்: பெரிய தூண்டு மின்னியக்கு விசை.'],
[21,'ε = − N dΦ / dt  (minus sign = Lenz\'s law)','ε = − N dΦ / dt  (எதிர்க்குறி = லென்ஸ் விதி)']],
draw:function(a){
  K.axes(a,16,70,60,50,'t','Φ');var s1=a.step===1?a.s(1):a.step>=2?1:0;var s2=a.step===2?a.s(2):a.step>=3?1:0;
  var p=[[16,70],[16+25*s1,70-10*s1],[16+25*s1+(s2>0?4:0),70-10*s1]];if(s2>0)p.push([16+25*s1+4+8*s2,70-10*s1-30*s2]);a.poly(p,null,C.fld,1.4,false);
  var e=a.step===0?0:(a.step===1?1:a.step===2?(1+3*a.s(2)):3);a.rect(110,14,20,60,'#eef3f7','#9ab',0.5);var h=Math.min(56,e*13);a.rect(110,74-h,20,h,C.org);a.text('ε',120,10,C.ink,6.5,'center',true);
  coilS(a,92,80,0,0,0);if(a.step>=1){var m=a.step===1?0.4:1.3;a.text(a.step===1?'small':'big',120,84,C.org,5.6,'center',true)}
  if(a.step===3)a.tag('ε = − N dΦ/dt',60,86,C.fld,6.6);
}});
/* T05 Lenz's law */
R(I(5),{fig:'Figure 4.7 – Section 4.5',dur:30,caps:[
[0,'Push the N pole of a magnet towards a coil.','காந்தத்தின் N முனையை சுருளை நோக்கித் தள்ளுக.'],
[7,'Flux through the coil increases. The coil must oppose this.','சுருளில் பாயம் அதிகரிக்கும். சுருள் இதை எதிர்க்கும்.'],
[14,'The induced current makes a N face towards the magnet: it repels.','தூண்டு மின்னோட்டம் காந்தத்தை நோக்கி N முகத்தை உருவாக்கி விலக்கும்.'],
[21,'Pull the magnet away: the coil makes a S face: it attracts. Induced effect opposes the cause.','காந்தத்தை விலக்க: சுருள் S முகம் தரும்; ஈர்க்கும். விளைவு காரணத்தை எதிர்க்கும்.']],
draw:function(a){
  var mx=a.step===0?a.lerp(20,50,a.p(0,6)):a.step<3?50:a.lerp(50,10,a.p(21,26));coilS(a,92,34,30,22,6);
  K.magnet(a,mx-30,39,30,12,true);
  if(a.step>=2&&a.step<3){a.text('N',90,28,C.pos,7,'center',true);a.arrow(86,45,86-12,45,C.org,1.3,3.4);a.text('repel',70,60,C.org,5.5,'center',true);a.flow([[92,34],[122,34],[122,56],[92,56],[92,34]],6,0.05,C.pos,0.9)}
  if(a.step>=3){a.text('S',90,28,C.neg,7,'center',true);a.arrow(86,45,86+8,45,C.grn,1.3,3.4);a.text('attract',70,60,C.grn,5.5,'center',true);a.flow([[92,56],[122,56],[122,34],[92,34],[92,56]],6,0.05,C.pos,0.9)}
  if(a.step===1){a.text('Φ ↑',122,24,C.fld,7,'center',true)}
  gal(a,106,78,a.step===2?-0.7:a.step===3&&a.t>21?0.7:0);
}});
/* T06 Fleming right hand rule */
R(I(6),{fig:'Figure 4.8 – Section 4.6',dur:26,caps:[
[0,'Fleming\'s right-hand rule: thumb, forefinger, middle finger at right angles.','பிளமிங் வலக்கை விதி: பெருவிரல், சுட்டுவிரல், நடுவிரல் ஒன்றுக்கொன்று செங்குத்து.'],
[7,'Thumb = direction of motion of the conductor.','பெருவிரல் = கடத்தியின் இயக்கத் திசை.'],
[14,'Forefinger = direction of the magnetic field.','சுட்டுவிரல் = காந்தப்புலத்தின் திசை.'],
[20,'Middle finger = direction of the induced current.','நடுவிரல் = தூண்டு மின்னோட்டத் திசை.']],
draw:function(a){
  var cx=70,cy=55;
  if(a.step>=1){var k=a.step===1?a.s(1):1;a.arrow(cx,cy,cx+36*k,cy-6*k,C.grn,1.8,4.4);a.lbl('Motion (thumb)','இயக்கம் (பெருவிரல்)',cx+38,cy-12,C.grn,5.4,'left',true)}
  if(a.step>=2){var k2=a.step===2?a.s(2):1;a.arrow(cx,cy,cx-26*k2,cy-26*k2,C.fld,1.8,4.4);a.lbl('Field (fore)','புலம் (சுட்டு)',cx-30,cy-32,C.fld,5.4,'center',true)}
  if(a.step>=3){var k3=a.s(3);a.arrow(cx,cy,cx+4*k3,cy+30*k3,C.org,1.8,4.4);a.lbl('Current (middle)','மின்னோட்டம் (நடுவிரல்)',cx+10,cy+38,C.org,5.4,'left',true)}
  a.circ(cx,cy,2,C.ink);
}});
/* T07 motional emf */
R(I(7),{fig:'Figure 4.9 – Section 4.7',dur:30,caps:[
[0,'A rod of length l slides on rails in a field B (into the page).','l நீளக் கம்பி தண்டவாளத்தில் புலம் B (தாளுக்குள்) இல் நகரும்.'],
[7,'Free electrons move with the rod. The magnetic force pushes them along the rod.','கம்பியுடன் எலக்ட்ரான்கள் நகரும். காந்த விசை அவற்றைக் கம்பி வழியே தள்ளும்.'],
[15,'The two ends get opposite charge: an emf appears.','இரு முனைகளும் எதிர் மின்னூட்டம் பெறும்: மின்னியக்கு விசை.'],
[22,'ε = B l v','ε = B l v']],
draw:function(a){
  var i,j;for(i=0;i<6;i++)for(j=0;j<3;j++)K.dotx(a,30+i*20,20+j*22,false,'#d4c8ea',1.5);
  a.line(20,18,140,18,C.wire,1.2);a.line(20,72,140,72,C.wire,1.2);var x=a.lerp(50,100,(a.t*0.07)%1);
  a.line(x,18,x,72,'#b87333',2.2);a.arrow(x+4,45,x+22,45,C.grn,1.4,3.6);a.text('v',x+14,40,C.grn,6,'center',true);a.text('l',x-6,45,C.ink,6,'center',true);
  if(a.step>=1){var k=a.step===1?a.s(1):1;for(j=0;j<4;j++){var y=48+j*3.5-(k*(j<2?20:0));a.e(x,Math.max(22,Math.min(68,y-(a.step>=2?(j*-6):0)*0-(k*16)+(j*4))),1.4)}a.arrow(x-5,60,x-5,34,C.org,1.1,3.2);a.text('F',x-9,34,C.org,5.5,'center',true)}
  if(a.step>=2){a.text('+',x,13,C.pos,7,'center',true);a.text('−',x,77,C.neg,7,'center',true)}
  if(a.step>=3)a.tag('ε = B l v',80,86,C.fld,7);
}});
/* T08 eddy currents */
R(I(8),{fig:'Figure 4.11 – Section 4.8',dur:28,caps:[
[0,'A metal plate swings into a magnetic field.','உலோகத் தகடு காந்தப்புலத்தினுள் ஊசலாடிச் செல்கிறது.'],
[7,'Changing flux induces circular currents in the plate: eddy currents.','மாறும் பாயம் தகட்டில் வட்டவடிவ நீரோட்டங்களை உண்டாக்கும்: சுழல் மின்னோட்டம்.'],
[14,'They oppose the motion: the plate slows down (magnetic braking).','அவை இயக்கத்தை எதிர்க்கும்: தகடு மெதுவாகும் (காந்தத் தடை).'],
[21,'Cutting slots in the plate reduces eddy currents.','தகட்டில் துளைகள் வெட்ட சுழல் மின்னோட்டம் குறையும்.']],
draw:function(a){
  var i,j;a.rect(70,10,40,60,'#eef3f7','#9ab',0.5);for(i=0;i<2;i++)for(j=0;j<3;j++)K.dotx(a,82+i*16,20+j*18,false,'#cbbde4',1.6);
  var x=a.step===0?a.lerp(20,60,a.p(0,6)):a.step<3?60+Math.min(10,(a.t-7)*0.6):a.lerp(60,60,0);if(a.step===1)x=a.lerp(30,76,a.p(7,12));if(a.step===2)x=76+ (a.t-14)*0.4;
  var slots=a.step>=3;a.rect(x-24,26,36,34,'#cfd8df','#7b8895',1);if(slots){[x-18,x-8,x+2].forEach(function(sx){a.rect(sx,26,3,24,C.bg,null)})}
  if(a.step>=1){var amp=slots?0.3:1;a.c.save();a.c.strokeStyle=C.org;a.c.lineWidth=1.1*amp+0.3;a.c.beginPath();a.c.arc(x-6,43,9*amp+2,0,PI*2*(0.9));a.c.stroke();a.c.restore()}
  if(a.step>=2){a.arrow(x+14,43,x+14+18,43,C.grn,1.1,3);a.arrow(x-26,43,x-26-14,43,C.org,1.3,3.4);a.text('brakes',x-30,36,C.org,5,'center',true);a.text('v',x+30,38,C.grn,5.4,'center',true)}
  if(a.step===3)a.tag('slots → small eddy currents',80,84,C.fld,5.8);
}});
/* T09 self induction */
R(I(9),{fig:'Figure 4.13 – Section 4.9',dur:28,caps:[
[0,'A coil, a battery and a bulb. Switch on.','சுருள், மின்கலம், பல்பு. சுவிட்சை மூடுக.'],
[6,'Current rises, flux rises, and the coil makes an opposing emf.','மின்னோட்டம், பாயம் உயரும்; சுருள் எதிர் மின்னியக்கு விசை தரும்.'],
[14,'So the current grows slowly (bulb brightens slowly).','எனவே மின்னோட்டம் மெதுவாக உயரும் (பல்பு மெதுவாக ஒளிரும்).'],
[21,'ε = − L dI / dt   (L = self-inductance, unit henry)','ε = − L dI / dt   (L = தன் மின்தூண்டல் எண், அலகு ஹென்றி)']],
draw:function(a){
  coilS(a,24,34,36,24,8);K.bulb(a,100,46,8,Math.min(1,a.step<1?0:1-Math.exp(-(a.t-4)*0.2)),'');a.wire([[24,46],[14,46],[14,76],[50,76]]);K.cell(a,54,76,'');a.wire([[57,76],[110,76],[110,54]]);a.wire([[60,46],[70,46],[92,46]]);a.wire([[108,46],[110,46]]);a.wire([[70,46],[70,28],[100,28],[100,38]]);
    K.axes(a,100,84,48,26,'t','I');
  var pts=[],i;for(i=0;i<=30;i++){var t=i/30;pts.push([100+t*46,84-24*(1-Math.exp(-t*3.2))])}var f=a.step<1?0:a.step===1?a.p(6,13):a.step===2?1:1;a.poly(pts.slice(0,Math.max(2,Math.floor(31*f))),null,C.fld,1.2,false);
  var q=[[100,84],[100+46,84-24]];a.line(100,84,146,60,'#c9bcd8',0.6,[2,2]);
  if(a.step>=1)a.lbl('opposing emf','எதிர் மின்னியக்கு விசை',42,22,C.pos,5.4,'center',true);
  if(a.step===3)a.tag('ε = − L dI/dt',80,10,C.fld,6.6);
}});
/* T10 self-inductance of solenoid */
R(I(10),{fig:'Section 4.10',dur:24,caps:[
[0,'A long solenoid: N turns, length l, area A.','நீண்ட சுருள்: N சுற்றுகள், நீளம் l, பரப்பு A.'],
[6,'Double the turns: L becomes 4 times.','சுற்றுகள் இருமடங்கு: L நான்கு மடங்கு.'],
[13,'Double the area: L doubles.','பரப்பு இருமடங்கு: L இருமடங்கு.'],
[19,'L = μ₀ N² A / l','L = μ₀ N² A / l']],
draw:function(a){
  var n=a.step===1?Math.round(a.lerp(5,10,a.s(1))):a.step>=2?10:5;var h=a.step===2?a.lerp(18,36,a.s(2)):a.step>=3?36:18;if(a.step>=3)n=10;
  coilS(a,20,45-h/2,80,h,n);a.line(14,45,20,45,C.wire,1);var Lv=(n/5)*(n/5)*(h/18);
  a.rect(116,12,22,66,'#eef3f7','#9ab',0.5);var hh=Math.min(62,Lv*8);a.rect(116,78-hh,22,hh,C.org);a.text('L',127,8,C.ink,6.5,'center',true);a.text(Lv.toFixed(0)+'×',127,84,C.org,5.5,'center',true);
  if(a.step===3)a.tag('L = μ₀N²A / l',60,84,C.fld,7);
}});
/* T11 mutual induction */
R(I(11),{fig:'Figure 4.15 – Section 4.11',dur:26,caps:[
[0,'Two coils side by side. Coil 1 carries a changing current.','அருகருகே இரு சுருள். சுருள் 1 இல் மாறும் மின்னோட்டம்.'],
[7,'Its changing flux passes through coil 2.','அதன் மாறும் பாயம் சுருள் 2 வழியே செல்லும்.'],
[14,'An emf is induced in coil 2: mutual induction.','சுருள் 2 இல் மின்னியக்கு விசை தூண்டப்படும்: பரிமாற்று மின்தூண்டல்.'],
[20,'ε₂ = − M dI₁ / dt','ε₂ = − M dI₁ / dt']],
draw:function(a){
  coilS(a,20,32,30,26,6);coilS(a,100,32,30,26,6);var I1=sin(a.t*2);var ch=[{x:35,y:45,q:1},{x:35,y:45,q:-0.0001}];
  a.wire([[20,45],[12,45],[12,76],[48,76]]);K.cell(a,52,76,'');a.wire([[55,76],[60,76],[60,45],[50,45]]);
  a.wire([[100,45],[92,45],[92,76],[114,76]]);gal(a,122,76,a.step>=2?I1*0.9:0);a.wire([[130,45],[142,45],[142,76],[131,76]]);
  if(a.step>=1){[38,45,52].forEach(function(y){a.al(0.4+0.5*Math.abs(I1));a.arrow(52,y,98,y,C.fld,0.8,2.6);a.al(1)})}
  a.text('I₁',35,24,C.org,6,'center',true);a.text('coil 1',35,86,C.ink,5.2,'center');a.text('coil 2',115,86,C.ink,5.2,'center');
  if(a.step===3)a.tag('ε₂ = −M dI₁/dt',80,12,C.fld,6.6);
}});
/* T12 mutual inductance coaxial */
R(I(12),{fig:'Figure 4.16 – Section 4.12',dur:24,caps:[
[0,'A small solenoid inside a long one. Outer carries current I₁.','நீண்ட சுருளுக்குள் சிறு சுருள். வெளிச்சுருளில் I₁.'],
[6,'All the flux of the outer coil passes through the inner coil.','வெளிச்சுருளின் அனைத்துப் பாயமும் உட்சுருள் வழியே செல்லும்.'],
[13,'More turns in either coil: larger M.','எந்தச் சுருளிலும் சுற்றுகள் அதிகம்: M அதிகம்.'],
[19,'M = μ₀ N₁ N₂ A / l','M = μ₀ N₁ N₂ A / l']],
draw:function(a){
  coilS(a,20,22,120,46,14);coilS(a,50,34,60,22,8);[39,45,51].forEach(function(y){if(a.step>=1)a.arrow(26,y,134,y,C.fld,0.7,2.4)});
  a.text('N₁',150,24,C.ink,5.4,'center',true);a.text('N₂',80,30,C.ink,5.4,'center',true);
  if(a.step===3)a.tag('M = μ₀N₁N₂A / l',80,82,C.fld,6.8);
}});
/* T13/T14/T15 ways to induce emf */
R(I(13),{fig:'Section 4.13',dur:22,caps:[
[0,'A loop in a magnetic field B.','காந்தப்புலம் B இல் ஒரு சுருள்.'],
[6,'Increase B: more lines through the loop, so an emf and a current appear.','B ஐ அதிகரிக்க: அதிகக் கோடுகள்; மின்னியக்கு விசை, மின்னோட்டம்.'],
[14,'Decrease B: the current reverses.','B ஐக் குறைக்க: மின்னோட்டம் திரும்பும்.']],
draw:function(a){
  var B=a.step===0?1:a.step===1?a.lerp(1,3,a.s(1)):a.lerp(3,1,a.s(2));var n=Math.round(2+B*2),i,j;a.rect(40,14,80,52,null,'#b87333',1.6);
  for(i=0;i<n;i++)for(j=0;j<n;j++)K.dotx(a,46+i*(68/(n)),24+j*(40/n),false,C.fld,1.5);
  gal(a,80,76,a.step===1?0.9:a.step===2?-0.9:0);
  a.lbl('B = '+B.toFixed(1),'B = '+B.toFixed(1),142,12,C.fld,6,'center',true);
}});
R(I(14),{fig:'Figure 4.17 – Section 4.14',dur:24,caps:[
[0,'A rod slides on rails, forming a loop in field B.','கம்பி தண்டவாளத்தில் சறுக்கி, புலம் B இல் ஒரு சுருளை உருவாக்கும்.'],
[6,'Slide it right: the area A grows, so the flux grows.','வலப்புறம் தள்ள: பரப்பு A அதிகரிக்கும்; பாயம் அதிகரிக்கும்.'],
[14,'The changing area induces an emf: ε = B l v.','பரப்பு மாறுவதால் மின்னியக்கு விசை: ε = B l v.']],
draw:function(a){
  var i,j;for(i=0;i<6;i++)for(j=0;j<3;j++)K.dotx(a,28+i*20,20+j*22,false,'#d4c8ea',1.5);a.line(20,16,140,16,C.wire,1.2);a.line(20,74,140,74,C.wire,1.2);a.line(20,16,20,74,C.wire,1.2);
  var x=a.step===0?60:a.lerp(60,120,a.step===1?a.s(1):1);a.line(x,16,x,74,'#b87333',2.4);a.rect(20,16,x-20,58,'rgba(217,148,26,0.14)',null);a.text('A',(20+x)/2,45,C.org,8,'center',true);
  if(a.step>=2){a.arrow(x+4,45,x+20,45,C.grn,1.3,3.4);a.tag('ε = B l v',80,86,C.fld,7)}
}});
R(I(15),{fig:'Figure 4.18 – Section 4.15',dur:28,caps:[
[0,'A loop in a uniform field. Turn it about an axis.','சீரான புலத்தில் சுருள்; அச்சைச் சுற்றித் திருப்புக.'],
[7,'Facing the field: max flux, zero emf. Edge-on: zero flux, max emf.','புலத்தை நோக்கும்போது: அதிகப் பாயம், emf 0. ஓரமாக: பாயம் 0, emf அதிகம்.'],
[16,'The emf changes smoothly like a sine wave.','emf சைன் அலை போல் சீராக மாறும்.'],
[23,'ε = N B A ω sin ωt','ε = N B A ω sin ωt']],
draw:function(a){
  var th=a.t*1.1;var cx=40,cy=45;var i;for(i=0;i<5;i++)a.arrow(8,16+i*14,72,16+i*14,'#cdbfe3',0.5,2.4);
  var w=24*Math.abs(cos(th));a.rect(cx-w/2,cy-22,w,44,'rgba(184,115,51,0.2)','#b87333',1.4);
  axes(a,88,50,64,28);var f=Math.min(1,(a.t%(PI*2/1.1))/(PI*2/1.1));var p=wave(a,88,50,64,22,0,C.org,1,0.01);
  var pts=[];for(i=0;i<=80;i++){var u=i/80;if(u<=f)pts.push([88+u*64,50-22*sin(PI*2*u)])}if(pts.length>1)a.poly(pts,null,C.org,1.3,false);var l=pts[pts.length-1]||[88,50];a.circ(l[0],l[1],2,C.pos);
  a.text('ε',92,18,C.ink,6,'center',true);if(a.step>=3)a.tag('ε = NBAω sinωt',112,84,C.fld,6);
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(4,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI;
function axes(a,x0,y0,w,h){a.line(x0,y0,x0+w,y0,C.ink,0.5);a.line(x0,y0-h,x0,y0+h,C.ink,0.5)}
function sinw(a,x0,y0,w,amp,f,col,ph,lw){var pts=[],i,n=80;for(i=0;i<=n*f;i++){var u=i/n;pts.push([x0+u*w,y0-amp*sin(PI*2*u+(ph||0))])}if(pts.length>1)a.poly(pts,null,col,lw||1.2,false);return pts[pts.length-1]||[x0,y0]}
/* T16 AC generator */
R(I(16),{fig:'Figure 4.23 – Section 4.16',dur:32,caps:[
[0,'Parts: a coil, magnet poles N and S, slip rings and brushes.','பாகங்கள்: சுருள், காந்த முனைகள் N, S, வழுக்கு வளையங்கள், தூரிகைகள்.'],
[7,'Turn the coil: its sides cut the field lines.','சுருளைச் சுழற்ற: பக்கங்கள் புலக்கோடுகளை வெட்டும்.'],
[15,'A changing flux gives an emf: it rises, falls and reverses.','மாறும் பாயம் emf தரும்: உயர்ந்து, குறைந்து, திரும்பும்.'],
[24,'The emf is a sine wave: ε = ε₀ sin ωt','emf சைன் அலை: ε = ε₀ sin ωt']],
draw:function(a){
  a.rect(8,16,16,40,C.pos,null);a.rect(74,16,16,40,C.neg,null);a.text('N',16,36,'#fff',7,'center',true);a.text('S',82,36,'#fff',7,'center',true);
  var th=a.step===0?0.3:a.t*1.1;var cx=49,cy=36,w=22*Math.abs(cos(th))+1;a.rect(cx-w/2,cy-18,w,36,'rgba(184,115,51,0.25)','#b87333',1.4);a.circ(cx,cy,1.4,C.ink);
  a.rect(40,60,18,3,'#bbb',null);a.rect(40,64,18,3,'#bbb',null);a.line(49,54,49,62,C.wire,0.6);a.rect(36,72,26,6,'#eef3f7','#9ab',0.5);a.text('brush  ·  slip ring',49,84,C.grey,4.6,'center');
  if(a.step>=2){axes(a,98,40,56,30);var f=Math.min(1,(a.t*1.1%(PI*2))/(PI*2));var l=sinw(a,98,40,56,24,f,C.org,0,1.4);a.circ(l[0],l[1],2,C.pos);a.text('ε',102,12,C.ink,5.6,'center',true);a.text('t',156,44,C.ink,5,'center')}
  if(a.step>=3)a.tag('ε = ε₀ sin ωt',126,80,C.fld,6.4);
}});
/* T17 single-phase */
R(I(17),{fig:'Figure 4.24 – Section 4.17',dur:28,caps:[
[0,'One coil rotating in the field gives one alternating emf.','ஒரு சுருள் சுழல்வதால் ஒரு ஆல்டர்நேடிங் emf.'],
[8,'One full turn = one full cycle of the wave.','ஒரு முழுச் சுழற்சி = அலையின் ஒரு சுற்று.'],
[16,'In India: 50 cycles every second, 50 Hz.','இந்தியாவில்: ஒரு விநாடிக்கு 50 சுற்றுகள், 50 Hz.'],
[22,'T = 1 / f = 1/50 s = 0.02 s','T = 1 / f = 1/50 s = 0.02 s']],
draw:function(a){
  var th=a.t*1.4;var cx=40,cy=45;a.circ(cx,cy,24,null,'#c9bcd8',0.6);var w=20*Math.abs(cos(th))+1;a.rect(cx-w/2,cy-16,w,32,'rgba(184,115,51,0.25)','#b87333',1.3);
  axes(a,76,45,76,32);var f=Math.min(1,(a.t*1.4%(PI*2))/(PI*2));var l=sinw(a,76,45,76,26,f,C.org,0,1.4);a.circ(l[0],l[1],2,C.pos);
  if(a.step>=2){a.text('50 Hz',112,10,C.fld,8,'center',true)}
  if(a.step>=1)a.line(76,76,152,76,C.grn,0.8);a.text('T',114,82,C.grn,6,'center',true);
  if(a.step>=3)a.tag('T = 1/f = 0.02 s',112,88,C.fld,5.8);
}});
/* T18 three-phase */
R(I(18),{fig:'Figure 4.25 – Section 4.18',dur:30,caps:[
[0,'Three coils are placed 120° apart on the rotor.','சுழலியில் மூன்று சுருள்கள் 120° இடைவெளியில்.'],
[8,'Each coil gives its own wave.','ஒவ்வொரு சுருளும் தன் அலையைத் தரும்.'],
[16,'The three waves are 120° apart (red, yellow, blue phases).','மூன்று அலைகளும் 120° வித்தியாசம் (சிவப்பு, மஞ்சள், நீலம்).'],
[24,'Their sum at any moment is zero. Used in power stations.','எந்த நேரத்திலும் கூட்டுத்தொகை பூச்சியம். மின் நிலையங்களில் பயன்.']],
draw:function(a){
  var cx=40,cy=45,cols=['#e03a3a','#e8b400','#2b7be3'],i;a.circ(cx,cy,26,null,'#c9bcd8',0.6);var th=a.t*0.9;
  for(i=0;i<3;i++){var an=th+i*2*PI/3;a.line(cx-20*cos(an),cy-20*sin(an),cx+20*cos(an),cy+20*sin(an),cols[i],1.8);a.circ(cx+20*cos(an),cy+20*sin(an),2,cols[i])}
  if(a.step>=1){axes(a,76,45,76,32);var f=a.step===1?a.p(8,15):1;for(i=0;i<3;i++){if(a.step===1&&i>0&&a.t<10+i*1.5)continue;sinw(a,76,45,76,24,f,cols[i],-i*2*PI/3,1.2)}}
  if(a.step>=2){a.text('120°',130,12,C.ink,6.4,'center',true)}
  if(a.step>=3)a.tag('R + Y + B = 0',112,86,C.fld,6.4);
}});
/* T19 transformer */
R(I(19),{fig:'Figure 4.26 – Section 4.19',dur:34,caps:[
[0,'Two coils on a soft-iron core: primary Np turns, secondary Ns turns.','மென் இரும்புக் கருவில் இரு சுருள்: முதன்மை Np, துணை Ns சுற்றுகள்.'],
[8,'AC in the primary makes a changing flux in the core.','முதன்மையில் AC; கருவில் மாறும் பாயம்.'],
[16,'The same flux passes through the secondary and induces an emf.','அதே பாயம் துணையில் emf தூண்டும்.'],
[24,'Step-up: Ns > Np raises V. Step-down: Ns < Np lowers V. Vs/Vp = Ns/Np','ஏற்றி: Ns > Np → V அதிகம். இறக்கி: Ns < Np → V குறைவு. Vs/Vp = Ns/Np']],
draw:function(a){
  a.rect(40,16,80,62,null,'#8a98a6',6);a.rect(46,22,68,50,C.bg,null);
  var ns=a.step>=3?(Math.floor(a.t/4)%2?14:5):10;K.coil(a,34,28,14,36,5);K.coil(a,112,28,14,36,ns>9?8:ns>5?5:5);
  a.text('Np',26,22,C.ink,5.6,'center',true);a.text('Ns',126,22,C.ink,5.6,'center',true);
  a.wire([[34,46],[20,46],[20,82]]);a.rect(14,82,12,5,C.org,null);a.text('~',20,84,'#fff',5,'center',true);a.wire([[126,46],[140,46],[140,82]]);K.bulb(a,140,84,5,1,'');
  if(a.step>=1){var i;for(i=0;i<4;i++){var p=(a.t*0.3+i/4)%1;var pts=[[44,20],[116,20],[116,74],[44,74],[44,20]];a.arrow(0,0,0,0,C.fld,0,0);var L=[72,54,72,54];var d=p*256,k=0,x=44,y=20;var seg=[[44,20,116,20],[116,20,116,74],[116,74,44,74],[44,74,44,20]];while(d>0&&k<4){var s=seg[k],len=Math.abs(s[2]-s[0])+Math.abs(s[3]-s[1]);if(d<=len){x=s[0]+(s[2]-s[0])*d/len;y=s[1]+(s[3]-s[1])*d/len;d=-1}else{d-=len;k++;x=s[2];y=s[3]}}a.circ(x,y,1.6,C.fld)}}
  if(a.step>=3)a.tag('Vs/Vp = Ns/Np',80,86,C.fld,6.4);
}});
/* T20 energy losses */
R(I(20),{fig:'Section 4.20',dur:30,caps:[
[0,'A real transformer loses a little energy as heat.','உண்மையான மின்மாற்றி சிறிது ஆற்றலை வெப்பமாக இழக்கும்.'],
[7,'Copper loss: current heats the winding wires.','தாமிர இழப்பு: மின்னோட்டம் கம்பிகளை சூடாக்கும்.'],
[14,'Eddy-current loss: reduced by a laminated core.','சுழல் மின்னோட்ட இழப்பு: அடுக்குக் கரு மூலம் குறையும்.'],
[20,'Hysteresis loss: use soft iron. Flux leakage: wind coils close together.','ஹிஸ்டெரிசிஸ் இழப்பு: மென் இரும்பு. பாய இழப்பு: சுருள்களை நெருக்கமாகச் சுற்றுக.']],
draw:function(a){
  a.rect(50,16,60,60,null,'#8a98a6',6);if(a.step>=2){var i;for(i=0;i<8;i++)a.line(50+i*7.5+3,16,50+i*7.5+3,76,'#fff',0.7)}K.coil(a,44,24,12,44,5);K.coil(a,104,24,12,44,5);
  a.text('input',16,45,C.ink,5.4,'center',true);a.arrow(6,50,24,50,C.grn,1,3);a.text('output',144,45,C.ink,5.4,'center',true);a.arrow(136,50,152,50,C.grn,0.001,0.1);
  var h=a.step===1?[44,104]:a.step===2?[80]:a.step===3?[80]:[];var i;h.forEach(function(x){a.al(0.5+0.4*sin(a.t*4));a.circ(x,46,12,'rgba(230,70,40,0.35)',null);a.al(1)});
  var lab=['','copper loss','eddy current','hysteresis · leakage'][a.step];a.text(lab,80,86,C.pos,6.4,'center',true);
}});
/* T21 AC transmission */
R(I(21),{fig:'Section 4.21',dur:32,caps:[
[0,'A power station is far from the city. The line wires have resistance R.','மின் நிலையம் நகரிலிருந்து தொலைவில். கம்பிகளுக்கு மின்தடை R.'],
[8,'Power lost in wires = I² R. Less current means much less loss.','கம்பியில் இழப்பு = I² R. மின்னோட்டம் குறைந்தால் இழப்பு மிகக் குறையும்.'],
[16,'Step UP the voltage at the station: same power with small current.','நிலையத்தில் மின்னழுத்தத்தை உயர்த்துக: அதே திறன்; சிறிய மின்னோட்டம்.'],
[24,'Step DOWN near homes. Only AC can be stepped up and down easily.','வீடுகள் அருகே இறக்குக. AC யை மட்டுமே எளிதில் உயர்த்தி இறக்கலாம்.']],
draw:function(a){
  a.rect(6,50,22,22,'#d9e2ea','#7b8895',0.8);a.text('power',17,62,C.ink,5,'center',true);a.rect(132,50,22,22,'#f1e4cf','#b87333',0.8);a.text('city',143,62,C.ink,5,'center',true);
  var up=a.step>=2;a.rect(34,54,10,14,up?C.org:'#cfd8df',null);a.rect(116,54,10,14,up?C.grn:'#cfd8df',null);a.text('↑',39,63,'#fff',7,'center',true);a.text('↓',121,63,'#fff',7,'center',true);
  a.line(28,61,34,61,C.wire,1);a.line(44,58,116,58,C.wire,1.1);a.line(44,64,116,64,C.wire,1.1);a.line(126,61,132,61,C.wire,1);
  var n=up?3:9,sp=up?0.04:0.08;a.flow([[44,58],[116,58]],n,sp,C.pos,up?0.8:1.4);a.flow([[116,64],[44,64]],n,sp,C.pos,up?0.8:1.4);
  var loss=up?0.15:1;if(a.step>=1){var k;for(k=0;k<Math.ceil(5*loss);k++){a.al(0.7);a.circ(56+k*14+ (a.t*2%6)*0,50,2+3*loss,'rgba(230,80,40,0.5)',null);a.al(1)}a.text(up?'small loss':'big loss',80,42,C.pos,6,'center',true)}
  a.text(up?'high V · low I':'low V · high I',80,80,C.fld,6,'center',true);if(a.step>=3)a.tag('Loss = I² R',80,12,C.fld,6.6);
}});
/* T22 alternating current */
R(I(22),{fig:'Figure 4.30 – Section 4.22',dur:26,caps:[
[0,'DC (direct current) flows in one direction only.','DC (நேர்மின்னோட்டம்) ஒரே திசையில் மட்டும்.'],
[7,'AC (alternating current) changes direction again and again.','AC (மாறுதிசை மின்னோட்டம்) திசை மாறிக்கொண்டே இருக்கும்.'],
[15,'i = I₀ sin ωt : peak value I₀, frequency f = ω / 2π','i = I₀ sin ωt : உச்சம் I₀, அதிர்வெண் f = ω / 2π']],
draw:function(a){
  axes(a,12,45,136,34);a.text('i',16,12,C.ink,6,'center',true);a.text('t',150,49,C.ink,5.2,'center');
  if(a.step===0){a.line(12,25,148,25,C.org,1.6);a.arrow(60,70,100,70,C.grn,1,3);a.text('DC',140,20,C.org,6,'center',true)}
  else{var f=a.step===1?a.p(7,13):1;sinw(a,12,45,136,22,f,C.org,0,1.6);if(a.step===1){a.text('+',20,20,C.pos,6)}}
  if(a.step===1){var ph=(a.t*1)%2;a.arrow(60,76,ph<1?100:20+40,76,C.grn,0.8,3)}
  if(a.step===2){a.tag('i = I₀ sin ωt',80,84,C.fld,7);a.text('I₀',16,23,C.org,5.5,'center',true)}
}});
/* T23 mean & rms */
R(I(23),{fig:'Section 4.23',dur:34,caps:[
[0,'Average of a full AC cycle is zero: positive and negative halves cancel.','முழுச் சுற்றின் சராசரி பூச்சியம்: நேர், எதிர் பாதிகள் கழியும்.'],
[8,'Average over a half cycle: I_avg = 0.637 I₀','அரைச் சுற்று சராசரி: I_avg = 0.637 I₀'],
[16,'Square the current: all values become positive. Its average is I₀²/2.','மின்னோட்டத்தை வர்க்கமாக்க: எல்லாம் நேர்மம். சராசரி I₀²/2.'],
[25,'RMS value: I_rms = I₀/√2 = 0.707 I₀  (230 V mains means peak 325 V)','RMS: I_rms = I₀/√2 = 0.707 I₀  (230 V என்பது உச்சம் 325 V)']],
draw:function(a){
  axes(a,12,45,136,34);
  if(a.step<=1){sinw(a,12,45,136,26,1,C.org,0,1.5);if(a.step===1){a.line(12,45-26*0.637,76,45-26*0.637,C.grn,1);a.text('0.637 I₀',40,24,C.grn,5.4,'center',true)}}
  else{var pts=[],i;for(i=0;i<=80;i++){var u=i/80;pts.push([12+u*136,45-26*sin(PI*2*u)*sin(PI*2*u)])}a.poly(pts,null,C.fld,1.4,false);a.line(12,45-13,148,45-13,C.grn,1);a.text('I₀²/2',20,24,C.grn,5.4,'left',true);a.text('i²',30,16,C.fld,5.4,'center',true)}
  if(a.step===3){a.line(12,45-26*0.707,148,45-26*0.707,C.pos,1,[2,2]);a.tag('I_rms = 0.707 I₀',80,86,C.fld,6.4)}
}});
/* T24 pure resistor */
R(I(24),{fig:'Figure 4.31 – Section 4.24',dur:26,caps:[
[0,'An AC source connected to a pure resistor R.','AC மூலம் ஒரு தூய மின்தடை R உடன்.'],
[7,'Voltage and current rise and fall together: they are in phase.','மின்னழுத்தமும் மின்னோட்டமும் ஒன்றாக உயர்ந்து தாழும்: ஒரே கட்டம்.'],
[15,'Phase difference = 0°. I = V / R','கட்ட வேறுபாடு = 0°. I = V / R']],
draw:function(a){
  a.circ(20,30,9,null,C.ink,0.8);a.text('~',20,31,C.ink,8,'center',true);K.res(a,16,66,28,'');a.wire([[20,39],[20,66],[16,66]]);a.wire([[44,66],[50,66],[50,30],[29,30]]);a.text('R',30,80,C.ink,5.6,'center',true);
  axes(a,62,45,92,28);var f=a.step===0?0.01:Math.min(1,(a.t*0.5%1.3)/1);var l=sinw(a,62,45,92,22,Math.min(1,f),C.pos,0,1.3);sinw(a,62,45,92,18,Math.min(1,f),C.fld,0,1.3);
  a.text('V',66,14,C.pos,5.6,'center',true);a.text('I',76,14,C.fld,5.6,'center',true);if(a.step>=2)a.tag('φ = 0°',108,86,C.fld,7);
}});
/* T25 inductor */
R(I(25),{fig:'Figure 4.32 – Section 4.25',dur:28,caps:[
[0,'An AC source connected to a pure inductor L.','AC மூலம் ஒரு தூய மின்தூண்டி L உடன்.'],
[7,'The current lags behind the voltage by 90°.','மின்னோட்டம் மின்னழுத்தத்தை விட 90° பின்தங்கும்.'],
[15,'Inductive reactance X_L = ωL. Higher frequency, bigger X_L.','மின்தூண்டத் தடை X_L = ωL. அதிர்வெண் அதிகம் → X_L அதிகம்.'],
[22,'I = V / X_L','I = V / X_L']],
draw:function(a){
  a.circ(20,30,9,null,C.ink,0.8);a.text('~',20,31,C.ink,8,'center',true);K.coil(a,12,56,28,12,5);a.wire([[20,39],[20,62]]);a.wire([[40,62],[50,62],[50,30],[29,30]]);a.text('L',26,80,C.ink,5.6,'center',true);
  axes(a,62,45,92,28);var f=Math.min(1,(a.t*0.5%1.3));sinw(a,62,45,92,22,f,C.pos,0,1.3);sinw(a,62,45,92,18,f,C.fld,-PI/2,1.3);
  a.text('V',66,14,C.pos,5.6,'center',true);a.text('I',76,14,C.fld,5.6,'center',true);if(a.step>=1)a.tag('I lags 90°',108,86,C.fld,6.4);if(a.step>=3)a.tag('I = V / X_L',108,12,C.fld,6.4);
}});
/* T26 capacitor */
R(I(26),{fig:'Figure 4.33 – Section 4.26',dur:28,caps:[
[0,'An AC source connected to a capacitor C.','AC மூலம் ஒரு மின்தேக்கி C உடன்.'],
[7,'The current leads the voltage by 90°.','மின்னோட்டம் மின்னழுத்தத்தை விட 90° முந்தும்.'],
[15,'Capacitive reactance X_C = 1 / ωC. Higher frequency, smaller X_C.','மின்தேக்கத் தடை X_C = 1 / ωC. அதிர்வெண் அதிகம் → X_C குறைவு.'],
[22,'I = V / X_C','I = V / X_C']],
draw:function(a){
  a.circ(20,30,9,null,C.ink,0.8);a.text('~',20,31,C.ink,8,'center',true);a.line(12,58,28,58,C.ink,1.4);a.line(12,63,28,63,C.ink,1.4);a.wire([[20,39],[20,58]]);a.wire([[20,63],[20,70],[50,70],[50,30],[29,30]]);a.text('C',34,62,C.ink,5.6,'center',true);
  axes(a,62,45,92,28);var f=Math.min(1,(a.t*0.5%1.3));sinw(a,62,45,92,22,f,C.pos,0,1.3);sinw(a,62,45,92,18,f,C.fld,PI/2,1.3);
  a.text('V',66,14,C.pos,5.6,'center',true);a.text('I',76,14,C.fld,5.6,'center',true);if(a.step>=1)a.tag('I leads 90°',108,86,C.fld,6.4);if(a.step>=3)a.tag('I = V / X_C',108,12,C.fld,6.4);
}});
/* T27 RLC resonance */
R(I(27),{fig:'Figures 4.36, 4.38 – Section 4.27',dur:34,caps:[
[0,'R, L and C in series with an AC source.','AC மூலத்துடன் R, L, C தொடரில்.'],
[8,'Impedance Z = √(R² + (X_L − X_C)²). Current is I = V / Z.','மின்மறுப்பு Z = √(R² + (X_L − X_C)²). I = V / Z.'],
[17,'Change frequency: current is largest when X_L = X_C. This is resonance.','அதிர்வெண்ணை மாற்ற: X_L = X_C ஆகும்போது மின்னோட்டம் அதிகம்: ஒத்ததிர்வு.'],
[26,'f₀ = 1 / 2π√(LC). Q = ω₀L / R (a sharp peak = high Q)','f₀ = 1 / 2π√(LC). Q = ω₀L / R (கூர்மையான உச்சம் = அதிக Q)']],
draw:function(a){
  a.circ(14,30,7,null,C.ink,0.8);a.text('~',14,31,C.ink,7,'center',true);K.res(a,28,18,16,'');K.coil(a,50,14,16,10,4);a.line(80,15,80,22,C.ink,1.4);a.line(84,15,84,22,C.ink,1.4);a.wire([[14,23],[14,19],[28,19]]);a.wire([[44,19],[50,19]]);a.wire([[66,19],[80,19]]);a.wire([[84,19],[96,19],[96,38],[14,38],[14,37]]);a.text('R',36,30,C.ink,5,'center',true);a.text('L',58,30,C.ink,5,'center',true);a.text('C',82,30,C.ink,5,'center',true);
  axes(a,16,80,120,0);a.line(16,80,148,80,C.ink,0.5);a.line(16,80,16,42,C.ink,0.5);a.text('f',150,83,C.ink,5.2,'center');a.text('I',12,44,C.ink,5.6,'center',true);
  var i,pts=[],Q=a.step>=3?(Math.floor(a.t/3)%2?8:3):4;for(i=0;i<=60;i++){var u=i/60,x=0.3+u*1.4;var amp=1/Math.sqrt(1+Q*Q*Math.pow(x-1/x,2));pts.push([16+u*130,80-36*amp])}
  if(a.step>=1){var ff=a.step===1?1:a.step===2?a.p(17,24):1;a.poly(pts.slice(0,Math.max(2,Math.floor(61*(a.step===1?1:ff)))),null,C.fld,1.4,false)}
  if(a.step>=2){var xf=a.step===2?a.p(17,24):1;var u0=(1-0.3)/1.4;a.line(16+u0*130,80,16+u0*130,44,C.org,0.7,[2,2]);a.text('f₀',16+u0*130,86,C.org,5.6,'center',true);a.text('X_L = X_C',16+u0*130+22,44,C.org,5,'center',true)}
  if(a.step===3)a.tag('Q = ω₀L / R',112,60,C.fld,6);
}});
/* T28 power factor */
R(I(28),{fig:'Section 4.28',dur:30,caps:[
[0,'In an AC circuit V and I may differ in phase by φ.','AC சுற்றில் V, I க்கு கட்ட வேறுபாடு φ இருக்கலாம்.'],
[8,'Average power: P = V_rms I_rms cos φ. cos φ is the power factor.','சராசரித் திறன்: P = V_rms I_rms cos φ. cos φ = திறன் காரணி.'],
[16,'φ = 90° (pure L or C): cos φ = 0, no power used. The current is wattless.','φ = 90°: cos φ = 0; திறன் செலவாகாது. இது வாட்டற்ற மின்னோட்டம்.'],
[23,'Best case: φ = 0, power factor = 1.','சிறந்தது: φ = 0, திறன் காரணி = 1.']],
draw:function(a){
  var phi=a.step===0?0.9:a.step===1?0.9:a.step===2?PI/2:0;if(a.step===2)phi=a.lerp(0.9,PI/2,a.s(2));if(a.step===3)phi=a.lerp(PI/2,0,a.s(3));
  axes(a,12,45,76,30);var pts=[],pp=[],i;for(i=0;i<=60;i++){var u=i/60;pts.push([12+u*76,45-24*sin(PI*2*u)]);pp.push([12+u*76,45-24*0.8*sin(PI*2*u-phi)*0.8*sin(PI*2*u)*1.2*0+(-1)*0])}
  a.poly(pts,null,C.pos,1.2,false);var p2=[];for(i=0;i<=60;i++){var u=i/60;p2.push([12+u*76,45-20*sin(PI*2*u-phi)])}a.poly(p2,null,C.fld,1.2,false);
  var cx=122,cy=62,R2=26;a.arrow(cx,cy,cx+R2,cy,C.pos,1.4,3.6);a.arrow(cx,cy,cx+R2*cos(phi),cy-R2*sin(phi),C.fld,1.4,3.6);a.text('V',cx+R2+5,cy+2,C.pos,5.6,'center',true);a.text('I',cx+R2*cos(phi)+4,cy-R2*sin(phi)-4,C.fld,5.6,'center',true);
  a.c.save();a.c.strokeStyle=C.org;a.c.lineWidth=0.7;a.c.beginPath();a.c.arc(cx,cy,12,-phi,0);a.c.stroke();a.c.restore();a.text('φ',cx+16,cy-4,C.org,6,'center',true);
  var pf=cos(phi);a.text('cos φ = '+pf.toFixed(2),122,16,C.fld,6.4,'center',true);
  if(a.step>=1)a.tag('P = V I cosφ',52,86,C.fld,6.4);
}});
/* T29 LC oscillation */
R(I(29),{fig:'Figures 4.39, 4.40 – Section 4.29',dur:36,caps:[
[0,'A charged capacitor is joined to an inductor. All energy is in the capacitor (electric).','மின்னேற்றிய மின்தேக்கி, மின்தூண்டியுடன் இணைப்பு. ஆற்றல் மின்தேக்கியில் (மின்).'],
[8,'It discharges; current grows; energy moves into the inductor (magnetic).','மின்னிறக்கம்; மின்னோட்டம் உயரும்; ஆற்றல் மின்தூண்டிக்கு (காந்தம்).'],
[17,'Then the capacitor charges the other way. The energy swings back and forth.','பின் மின்தேக்கி எதிர்த்திசையில் ஏறும். ஆற்றல் முன்னும் பின்னும் ஊசலாடும்.'],
[26,'Total energy stays constant. f = 1 / 2π√(LC)','மொத்த ஆற்றல் மாறாது. f = 1 / 2π√(LC)']],
draw:function(a){
  var ph=a.t*0.8;var q=cos(ph);var I=-sin(ph);
  a.line(20,22,20,34,C.ink,1.6);a.line(26,22,26,34,C.ink,1.6);var qa=Math.abs(q);a.rect(10,40,22,6,'#eef3f7','#9ab',0.5);
  a.rect(8,20,10,14,q>0?'rgba(224,58,58,'+qa+')':'rgba(43,123,227,'+qa+')',null);a.rect(28,20,10,14,q>0?'rgba(43,123,227,'+qa+')':'rgba(224,58,58,'+qa+')',null);
  a.text('C',24,14,C.ink,5.6,'center',true);K.coil(a,60,18,30,14,6);a.text('L',75,14,C.ink,5.6,'center',true);
  a.wire([[20,28],[20,48],[100,48],[100,25],[90,25]]);a.wire([[26,28],[26,12],[60,12],[60,25]]);
  var ue=q*q,um=I*I;a.rect(110,10,12,40,'#eef3f7','#9ab',0.5);a.rect(110,50-40*ue,12,40*ue,C.pos);a.rect(130,10,12,40,'#eef3f7','#9ab',0.5);a.rect(130,50-40*um,12,40*um,C.fld);
  a.text('electric',116,58,C.pos,4.6,'center',true);a.text('magnetic',136,58,C.fld,4.6,'center',true);
  axes(a,12,76,100,0);var pts=[],pts2=[],i;a.line(12,76,112,76,C.ink,0.4);for(i=0;i<=60;i++){var u=i/60;pts.push([12+u*100,76-9*cos(PI*2*u)]);pts2.push([12+u*100,76+9*sin(PI*2*u)*0-9*(-sin(PI*2*u))*0])}
  a.poly(pts,null,C.pos,1,false);var pm=[];for(i=0;i<=60;i++){var u=i/60;pm.push([12+u*100,76-9*(-sin(PI*2*u))])}a.poly(pm,null,C.fld,1,false);var xx=12+((ph/(PI*2))%1)*100;a.line(xx,64,xx,88,C.org,0.5);
  a.text('E total = const',138,74,C.org,4.6,'center',true);
  if(a.step===3)a.tag('f = 1 / 2π√LC',126,86,C.fld,5.6);
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(5,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI;
function sinw(a,x0,y0,w,amp,f,col,ph,lw){var pts=[],i,n=80;for(i=0;i<=n*f;i++){var u=i/n;pts.push([x0+u*w,y0-amp*sin(PI*2*u+(ph||0))])}if(pts.length>1)a.poly(pts,null,col,lw||1.2,false);return pts[pts.length-1]||[x0,y0]}
/* T01 displacement current */
R(I(1),{fig:'Figure 5.1 – Section 5.1',dur:30,caps:[
[0,'A capacitor being charged in a circuit.','சுற்றில் மின்னேற்றப்படும் மின்தேக்கி.'],
[7,'Conduction current I flows in the wires.','கம்பிகளில் கடத்து மின்னோட்டம் I பாயும்.'],
[14,'Between the plates there is no charge flow, but the electric field E changes.','தகடுகளுக்கிடையே மின்னூட்டப் பாய்வு இல்லை; ஆனால் E மாறுகிறது.'],
[21,'A changing E acts like a current: displacement current I_d = ε₀ dΦ_E/dt','மாறும் E ஒரு மின்னோட்டம் போலச் செயல்படும்: இடப்பெயர்ச்சி மின்னோட்டம் I_d = ε₀ dΦ_E/dt']],
draw:function(a){
  K.cell(a,20,60,'');a.wire([[20,52],[20,26],[60,26]]);a.wire([[20,68],[20,76],[100,76],[100,64]]);a.wire([[100,26],[130,26]]);
  a.rect(60,22,3,36,C.ink,null);a.rect(100,22,3,36,C.ink,null);a.wire([[63,40],[63,40]]);a.line(60,26,60,40,C.wire,1);a.line(103,40,103,26,C.wire,1);a.line(103,26,130,26,C.wire,0.01);
  a.wire([[60,26],[60,22]]);a.line(60,26,60,26,C.wire,1);a.line(81,22,81,22,C.wire,1);
  if(a.step>=1)a.flow([[20,52],[20,26],[60,26]],4,0.06,C.pos,1);
  if(a.step>=2){var n=3+Math.floor(a.t*0.3)%1,i;for(i=0;i<4;i++){a.arrow(64,28+i*8,99,28+i*8,C.fld,0.8,2.6)}a.text('E ↑',81,18,C.fld,6.4,'center',true)}
  if(a.step>=3){a.al(0.6+0.4*sin(a.t*3));a.rect(64,22,36,36,'rgba(217,148,26,0.18)',null);a.al(1);a.text('I_d',81,66,C.org,7,'center',true);a.tag('I_d = ε₀ dΦ_E/dt',112,86,C.fld,6)}
}});
/* T02 Maxwell correction */
R(I(2),{fig:'Section 5.2',dur:28,caps:[
[0,'Ampère\'s law: ∮ B·dl = μ₀ I. Take a loop round the wire before the plate.','ஆம்பியர் விதி: ∮ B·dl = μ₀ I. தகட்டுக்கு முன் கம்பியைச் சுற்றி பாதை.'],
[8,'Take a bulging surface that passes between the plates: no I cuts it!','தகடுகளுக்கிடையே செல்லும் மேற்பரப்பு: மின்னோட்டம் இல்லை!'],
[16,'Same loop, different answer: the law fails. Maxwell added I_d.','அதே பாதை, வேறு விடை: விதி தவறு. மாக்ஸ்வெல் I_d ஐச் சேர்த்தார்.'],
[22,'∮ B·dl = μ₀ (I + I_d)','∮ B·dl = μ₀ (I + I_d)']],
draw:function(a){
  a.wire([[10,45],[56,45]]);a.rect(56,24,3,42,C.ink,null);a.rect(94,24,3,42,C.ink,null);a.wire([[97,45],[146,45]]);
  a.c.save();a.c.strokeStyle=C.org;a.c.lineWidth=1;a.c.beginPath();a.c.ellipse(36,45,5,16,0,0,PI*2);a.c.stroke();a.c.restore();
  if(a.step>=1){var k=a.step===1?a.s(1):1;a.c.save();a.c.strokeStyle=C.grn;a.c.lineWidth=0.8;a.c.setLineDash([2,2]);a.c.beginPath();a.c.arc(36,45,16,-PI/2,PI/2);a.c.stroke();a.c.beginPath();a.c.moveTo(36,29);a.c.bezierCurveTo(36+50*k,29,36+50*k,61,36,61);a.c.stroke();a.c.restore();if(a.step>=2)a.text('I = 0 here',78,14,C.pos,5.6,'center',true)}
  if(a.step>=1&&a.step<2)a.text('I passes',20,12,C.fld,5.6,'center',true);
  if(a.step>=2){var i;for(i=0;i<3;i++)a.arrow(60,34+i*11,92,34+i*11,C.fld,0.8,2.6);a.text('E changes → I_d',78,78,C.org,6,'center',true)}
  if(a.step===3)a.tag('∮B·dl = μ₀(I + I_d)',80,87,C.fld,6.4);
}});
/* T03 Maxwell eq */
R(I(3),{fig:'Section 5.3',dur:34,caps:[
[0,'1. Gauss (electric): charges are sources of E field lines.','1. காஸ் (மின்): மின்னூட்டங்கள் E புலக்கோடுகளின் தோற்றம்.'],
[8,'2. Gauss (magnetic): B lines never begin or end. No monopole.','2. காஸ் (காந்தம்): B கோடுகள் தொடங்கவோ முடியவோ செய்யா. தனி முனை இல்லை.'],
[17,'3. Faraday: changing B makes an electric field.','3. பாரடே: மாறும் B மின்புலத்தை உருவாக்கும்.'],
[26,'4. Ampère–Maxwell: current and changing E make a magnetic field.','4. ஆம்பியர்–மாக்ஸ்வெல்: மின்னோட்டமும் மாறும் E உம் காந்தப்புலத்தை உருவாக்கும்.']],
draw:function(a){
  var cx=80,cy=45,i;
  if(a.step===0){a.charge(cx,cy,1,5,'');for(i=0;i<8;i++){var t=i*PI/4;a.arrow(cx+7*cos(t),cy+7*sin(t),cx+26*cos(t),cy+26*sin(t),C.fld,0.9,2.8)}a.tag('∮E·dA = q/ε₀',80,86,C.fld,6.4)}
  if(a.step===1){K.magnet(a,60,40,40,12,false);var pts=[[100,46],[116,46],[116,22],[44,22],[44,46],[60,46]];a.poly(pts,null,C.fld,0.9,false);a.poly([[100,46],[116,46],[116,68],[44,68],[44,46],[60,46]],null,C.fld,0.9,false);a.tag('∮B·dA = 0',80,86,C.fld,6.4)}
  if(a.step===2){var r=10+8*sin(a.t*2);a.circ(cx,cy,10,null,C.pos,0);K.dotx(a,cx,cy,false,C.fld,4);var k;for(k=0;k<3;k++)a.circ(cx,cy,14+k*8,null,C.org,0.9);a.text('B changes',cx,cy+40,C.fld,5.6,'center',true);a.text('→ E circles',cx,cy-38,C.org,5.6,'center',true);a.tag('∮E·dl = −dΦ_B/dt',80,87,C.fld,6.2)}
  if(a.step===3){a.rect(cx-2,cy-28,4,56,'#b87333',null);a.arrow(cx,cy+24,cx,cy-24,C.org,0.01,0.1);for(k=0;k<3;k++)a.circ(cx,cy,12+k*8,null,C.fld,0.9);a.text('I',cx+6,cy-20,C.org,6,'center',true);a.tag('∮B·dl = μ₀(I + ε₀ dΦ_E/dt)',80,87,C.fld,5.6)}
}});
/* T04 production of EM waves */
R(I(4),{fig:'Figure 5.3 – Section 5.4',dur:34,caps:[
[0,'An accelerating charge, like electrons moving up and down an antenna, makes waves.','முடுக்கப்படும் மின்னூட்டம் (ஆண்டெனாவில் மேலும் கீழும்) அலைகளை உருவாக்கும்.'],
[8,'Changing E makes B. Changing B makes E. They sustain each other.','மாறும் E, B ஐ உண்டாக்கும்; மாறும் B, E ஐ உண்டாக்கும்; ஒன்றையொன்று தாங்கும்.'],
[18,'E and B are at right angles to each other and to the direction of travel.','E, B ஒன்றுக்கொன்றும் பரவல் திசைக்கும் செங்குத்து.'],
[26,'The wave moves at c = 3 × 10⁸ m/s with no medium needed.','அலை c = 3 × 10⁸ m/s வேகத்தில்; ஊடகம் தேவையில்லை.']],
draw:function(a){
  var s=a.t*1.2;a.rect(14,24,2.5,40,'#8a98a6',null);a.circ(15,44+14*sin(s*2),2.4,C.neg);
  if(a.step>=1){var f=1,E=[],B=[],i;var x0=24,x1=150;var n=Math.floor((x1-x0)/1);for(i=0;i<=60;i++){var x=x0+i*(x1-x0)/60;var amp=i/60<0.1?i/6:1;var v=sin(i*0.35-s*2);E.push([x,48-20*v*amp]);var bx=x+ (a.step>=2?-v*amp*8*0.6:0);B.push([x,48+(a.step>=2?-v*amp*8:0)])}
    a.poly(E,null,C.pos,1.4,false);if(a.step>=2){for(i=0;i<60;i+=3){var v=sin(i*0.35-s*2);var x=x0+i*(x1-x0)/60;a.line(x,48,x,48-20*v,C.pos,0.4)}var P=[];for(i=0;i<=60;i++){var x=x0+i*(x1-x0)/60;var v=sin(i*0.35-s*2);P.push([x,48-8*v*0.0+ -v*10*0.0+ 6*v*0.0+ (-v)*10*0.5])}
      var B2=[];for(i=0;i<=60;i++){var x=x0+i*(x1-x0)/60;var v=sin(i*0.35-s*2);B2.push([x+0,48+v*10*0])}
      var j;for(j=0;j<=60;j++){var x=x0+j*(x1-x0)/60;var v=sin(j*0.35-s*2);if(j%3==0){a.line(x,48,x+v*9,48+v*6,C.fld,0.9);a.circ(x+v*9,48+v*6,0.9,C.fld)}}
      a.text('E',150,22,C.pos,6.5,'center',true);a.text('B',150,76,C.fld,6.5,'center',true);}
    a.line(24,48,150,48,C.ink,0.4)}
  if(a.step>=3){a.arrow(70,80,110,80,C.grn,1.2,3.4);a.tag('c = 3×10⁸ m/s',126,86,C.fld,5.6)}
}});
/* T05 properties */
R(I(5),{fig:'Section 5.5',dur:30,caps:[
[0,'EM waves are transverse: E and B are ⟂ to the direction of travel.','மின்காந்த அலைகள் குறுக்கலைகள்: E, B பரவல் திசைக்குச் செங்குத்து.'],
[8,'They travel at the speed of light, c = 1/√(μ₀ε₀).','ஒளியின் வேகத்தில் செல்லும்: c = 1/√(μ₀ε₀).'],
[16,'E and B rise and fall together (in phase). E/B = c.','E, B ஒன்றாக உயர்ந்து தாழும் (ஒரே கட்டம்). E/B = c.'],
[23,'They carry energy and can pass through vacuum. They are not deflected by fields.','ஆற்றலைக் கடத்தும்; வெற்றிடத்தில் செல்லும்; புலங்களால் விலகாது.']],
draw:function(a){
  var s=a.t*1.2,i;a.arrow(10,45,150,45,C.ink,0.4,2.4);a.text('direction',130,56,C.ink,5.2,'center',true);var E=[];for(i=0;i<=60;i++){var x=14+i*2.1;E.push([x,45-22*sin(i*0.3-s*2)])}a.poly(E,null,C.pos,1.4,false);
  for(i=0;i<60;i+=3){var x=14+i*2.1,v=sin(i*0.3-s*2);a.line(x,45,x+v*10,45+v*7,C.fld,0.9)}a.text('E',14,16,C.pos,6.4,'center',true);a.text('B',14,78,C.fld,6.4,'center',true);
  if(a.step===1||a.step===3)a.tag('c = 1/√(μ₀ε₀)',80,87,C.fld,6.4);if(a.step===2)a.tag('E / B = c',80,87,C.fld,6.8);
}});
/* T06 sources */
R(I(6),{fig:'Section 5.6',dur:28,caps:[
[0,'Radio waves: electrons oscillating in an antenna.','ரேடியோ அலைகள்: ஆண்டெனாவில் அலையும் எலக்ட்ரான்கள்.'],
[7,'Microwaves and infrared: molecules vibrating or rotating, hot bodies.','நுண்ணலை, அகச்சிவப்பு: அதிர்வுறும் மூலக்கூறுகள், சூடான பொருட்கள்.'],
[14,'Visible and ultraviolet light: electrons jumping between atom levels.','கண்ணுறு ஒளி, புற ஊதா: அணுவில் எலக்ட்ரான்கள் நிலை மாறுதல்.'],
[21,'X-rays: fast electrons hitting a metal. Gamma rays: from nuclei.','X-கதிர்: வேக எலக்ட்ரான்கள் உலோகத்தைத் தாக்குதல். காமா: அணுக்கருவிலிருந்து.']],
draw:function(a){
  var cx=40,cy=45;
  if(a.step===0){a.rect(38,20,2.5,50,'#8a98a6',null);a.circ(39,45+16*sin(a.t*6),2.6,C.neg);var i;for(i=0;i<3;i++){var r=((a.t*14+i*14)%42)+4;a.c.save();a.c.globalAlpha=1-r/46;a.circ(39,45,r,null,C.fld,0.8);a.c.restore()}a.text('antenna',39,80,C.ink,5.4,'center',true)}
  if(a.step===1){var i;for(i=0;i<4;i++){var x=24+i*30,y=45+4*sin(a.t*14+i);a.circ(x,y,4,C.org);a.circ(x+7,y-5+3*sin(a.t*14+i*2),2.4,C.pos)}a.text('molecules vibrate',80,70,C.ink,5.6,'center',true)}
  if(a.step===2){a.circ(cx+20,cy,3,C.pos);[10,20,30].forEach(function(r){a.circ(cx+20,cy,r,null,'#c9bcd8',0.5)});var th=(a.t*1.5)%(PI*2);var lvl=(Math.floor(a.t/2)%2)?30:10;var e=a.t%2<1?20:30;a.circ(cx+20+e*cos(th),cy+e*sin(th),2.2,C.neg);if(Math.floor(a.t)%2===0)a.arrow(cx+50,cy,cx+85,cy+6,C.org,1.2,3);a.text('photon',cx+90,cy+8,C.org,5.4,'center',true)}
  if(a.step===3){a.rect(20,34,8,22,'#d0d7de','#7b8895',0.6);var x=a.lerp(28,70,(a.t*0.2)%1);a.circ(x,45,2,C.neg);a.rect(76,30,8,30,'#b0b8c2','#7b8895',0.8);a.arrow(84,45,130,45,C.grn,1.5,3.6);a.text('X-ray',112,38,C.grn,6,'center',true);a.circ(100,80,3,C.pos);a.text('nucleus → γ',124,81,C.pos,5.4,'center',true)}
}});
/* T07 spectrum */
R(I(7),{fig:'Figure 5.7 – Section 5.7',dur:36,caps:[
[0,'All EM waves are one family. Only the wavelength (frequency) differs.','எல்லா மின்காந்த அலைகளும் ஒரே குடும்பம்; அலைநீளம் (அதிர்வெண்) மட்டுமே வேறு.'],
[8,'Long wavelength: radio, microwave, infrared.','நீண்ட அலைநீளம்: ரேடியோ, நுண்ணலை, அகச்சிவப்பு.'],
[17,'Visible light is only a tiny band: violet to red.','கண்ணுறு ஒளி மிகச் சிறிய பகுதி: ஊதா முதல் சிவப்பு.'],
[26,'Short wavelength: ultraviolet, X-ray, gamma. Higher frequency, more energy.','குறுகிய அலைநீளம்: புற ஊதா, X, காமா. அதிக அதிர்வெண் → அதிக ஆற்றல்.']],
draw:function(a){
  var names=['Radio','Micro','IR','Vis','UV','X-ray','γ'],cols=['#9f86c8','#6b8fd4','#c0392b',null,'#7a4fc4','#3b8f6b','#222'],i;
  var hi=a.step===1?[0,1,2]:a.step===2?[3]:a.step===3?[4,5,6]:[];
  for(i=0;i<7;i++){var x=8+i*20.5;var on=hi.length===0||hi.indexOf(i)>=0;a.al(on?1:0.3);if(i===3){var g=a.c.createLinearGradient(0,0,0,0);var j;for(j=0;j<8;j++){a.rect(x+j*2.5,36,2.6,22,'hsl('+(280-j*40)+',85%,52%)',null)}}else a.rect(x,36,19.5,22,cols[i],null);a.text(names[i],x+10,68,C.ink,4.8,'center',true);a.al(1)}
  var y=22;var s=a.t*1.5;var k;for(k=0;k<=100;k++){var u=k/100;var wl=a.lerp(18,2.2,Math.pow(u,1.5));var ph=0}
  var pts=[],xx=8,ph=0;while(xx<150){var u=(xx-8)/142;var wl=a.lerp(14,1.8,Math.pow(u,1.6));pts.push([xx,y-6*sin(ph)]);ph+=1/wl*1.0*PI*2*0.4;xx+=0.6}a.poly(pts,null,C.fld,0.9,false);
  a.text('long λ',20,10,C.ink,5.2,'center',true);a.text('short λ',140,10,C.ink,5.2,'center',true);a.arrow(40,80,120,80,C.org,0.8,3);a.text('frequency ↑  energy ↑',80,87,C.org,5,'center',true);
}});
/* T08 applications */
R(I(8),{fig:'Section 5.8',dur:36,caps:[
[0,'Radio waves: radio, TV, mobile phones.','ரேடியோ அலைகள்: ரேடியோ, தொலைக்காட்சி, கைப்பேசி.'],
[7,'Microwaves: ovens, radar.   Infrared: remote control, night vision.','நுண்ணலை: ஓவன், ராடார்.   அகச்சிவப்பு: ரிமோட், இரவுப் பார்வை.'],
[15,'Visible light: we see; photography.','கண்ணுறு ஒளி: நாம் பார்க்க; புகைப்படம்.'],
[22,'Ultraviolet: kills germs (sterilising), detects fake notes.','புற ஊதா: கிருமிகளை அழிக்கும்; போலி நோட்டுகளைக் கண்டறிதல்.'],
[29,'X-rays: bones, luggage scan.   Gamma: cancer treatment.','X-கதிர்: எலும்புப் படம், பை சோதனை.   காமா: புற்றுநோய்ச் சிகிச்சை.']],
draw:function(a){
  var st=a.step,i,cx=80,cy=45;
  function icon(k,x,y){
    if(k==='tower'){a.line(x,y+16,x,y-6,'#555',1.2);a.line(x-6,y+16,x,y-6,'#555',0.8);a.line(x+6,y+16,x,y-6,'#555',0.8);for(i=0;i<3;i++){var r=((a.t*10+i*8)%24)+4;a.al(1-r/30);a.circ(x,y-6,r,null,C.fld,0.7);a.al(1)}}
    if(k==='phone'){a.rect(x-5,y-10,10,20,'#333','#000',0.6,2);a.rect(x-4,y-8,8,14,'#7fc4e8',null)}
    if(k==='oven'){a.rect(x-12,y-8,24,16,'#ddd','#888',0.7,2);a.rect(x-9,y-5,14,10,'#222',null);a.circ(x-2,y,2+sin(a.t*8),C.org)}
    if(k==='remote'){a.rect(x-4,y-10,8,18,'#444',null);a.circ(x,y-5,1.4,C.pos);for(i=0;i<3;i++){a.al(0.8-i*0.2);a.arrow(x+6+i*3,y-5,x+9+i*3,y-5,C.pos,0.8,1.8);a.al(1)}}
    if(k==='eye'){a.c.save();a.c.beginPath();a.c.ellipse(x,y,14,8,0,0,PI*2);a.c.fillStyle='#fff';a.c.fill();a.c.strokeStyle=C.ink;a.c.lineWidth=0.8;a.c.stroke();a.c.restore();a.circ(x,y,4,'#3a7bd5');a.circ(x,y,1.8,'#000')}
    if(k==='uv'){a.rect(x-12,y-6,24,12,'#f0e8d2','#999',0.6);a.text('₹500',x,y,'#2a7d4f',6,'center',true);a.al(0.6+0.3*sin(a.t*5));a.rect(x-12,y-6,24,12,'rgba(150,70,255,0.3)',null);a.al(1)}
    if(k==='bone'){a.rect(x-12,y-3,24,6,'#eee','#aaa',0.8,3);a.circ(x-12,y,4,'#eee');a.circ(x+12,y,4,'#eee');a.rect(x-14,y-8,28,16,'rgba(0,0,0,0.2)',null)}
    if(k==='gamma'){a.circ(x-12,y,3,C.pos);a.arrow(x-8,y,x+10,y,C.org,1,3);a.circ(x+16,y,5,null,C.org,1);a.text('γ',x-12,y-7,C.pos,5.4,'center',true)}
  }
  var sets=[[['tower',44,36],['phone',116,36]],[['oven',44,36],['remote',116,36]],[['eye',80,36]],[['uv',80,36]],[['bone',44,36],['gamma',116,36]]];
  var labs=[['Radio · TV','Mobile'],['Microwave','IR remote'],['Light'],['UV · notes'],['X-ray','Gamma']];sets[st].forEach(function(s,k){icon(s[0],s[1],s[2]);a.text(labs[st][k],s[1],70,C.ink,6,'center',true)});
}});
/* T09 emission/absorption */
R(I(9),{fig:'Figure 5.9 – Section 5.9',dur:34,caps:[
[0,'A hot glowing solid gives all colours: a continuous spectrum.','சூடான திடப்பொருள் அனைத்து நிறங்களும்: தொடர் நிறமாலை.'],
[8,'A glowing gas gives only a few bright lines: emission spectrum.','ஒளிரும் வாயு சில பிரகாசமான கோடுகள் மட்டும்: உமிழ் நிறமாலை.'],
[17,'White light passing through cool gas: the same lines go missing, dark lines.','வெண்ணொளி குளிர்ந்த வாயுவில்: அதே கோடுகள் இருண்டு போகும்: உட்கவர் நிறமாலை.'],
[26,'Each element has its own lines, like a fingerprint.','ஒவ்வொரு தனிமத்துக்கும் தனிக்கோடுகள்: கைரேகை போல.']],
draw:function(a){
  var i;function band(y,mode){for(i=0;i<140;i++){var h=280-i*(280/140);var on=1;var lines=[18,38,64,92,110];if(mode===1){on=0;lines.forEach(function(l){if(Math.abs(i-l)<2)on=1})}if(mode===2){lines.forEach(function(l){if(Math.abs(i-l)<2)on=0})}a.rect(10+i,y,1.1,16,on?'hsl('+h+',85%,52%)':'#111',null)}}
  var mode=a.step===0?0:a.step===1?1:a.step===2?2:(Math.floor(a.t/3)%2?1:2);band(54,mode);
  if(a.step===0){a.circ(30,22,8,'#ffc247');a.text('hot solid',30,36,C.ink,5.2,'center',true)}
  if(a.step===1){a.rect(22,12,18,20,'rgba(255,100,60,0.5)','#a55',0.6,3);a.text('hot gas',30,38,C.ink,5.2,'center',true)}
  if(a.step>=2){a.circ(14,22,5,'#ffc247');a.rect(40,12,18,20,'rgba(150,170,220,0.4)','#778',0.6,3);a.text('cool gas',49,38,C.ink,5.2,'center',true);a.arrow(20,22,38,22,'#e8c040',0.8,2.4);a.arrow(60,22,90,22,'#e8c040',0.01,0.1)}
  a.text(['continuous','emission (bright lines)','absorption (dark lines)','fingerprint'][a.step],80,84,C.fld,6.4,'center',true);
}});
/* T10 Fraunhofer */
R(I(10),{fig:'Figure 5.10 – Section 5.10',dur:30,caps:[
[0,'The Sun\'s inner surface gives a continuous spectrum.','சூரியனின் உட்பகுதி தொடர் நிறமாலையைத் தருகிறது.'],
[8,'The cooler outer gases absorb some colours.','குளிர்ந்த வெளிவாயுக்கள் சில நிறங்களை உட்கவரும்.'],
[16,'So the solar spectrum has many dark lines: Fraunhofer lines.','எனவே சூரிய நிறமாலையில் பல கருங்கோடுகள்: ஃப்ராவுன்ஹோஃபர் கோடுகள்.'],
[23,'These lines tell us which elements are in the Sun (hydrogen, helium, sodium…).','இக்கோடுகள் சூரியனில் உள்ள தனிமங்களைக் காட்டும் (ஹைட்ரஜன், ஹீலியம்…).']],
draw:function(a){
  a.circ(30,32,16,'#ffc247');if(a.step>=1){a.c.save();a.c.globalAlpha=0.35;a.circ(30,32,22,'#e8a060',null);a.c.restore();a.circ(30,32,22,null,'#e0a060',0.7)}
  a.text(a.step>=1?'cooler gas':'core',30,60,C.ink,5,'center',true);if(a.step>=1)a.arrow(54,32,80,32,'#e8c040',1,3);
  var i,lines=[10,22,34,44,60,70,82,96,108,120,128];for(i=0;i<140;i++){var h=280-i*2;var dark=a.step>=2&&lines.some(function(l){return Math.abs(i-l)<1.2});a.rect(10+i,60,1.1,16,dark?'#111':'hsl('+h+',85%,52%)',null)}
  if(a.step>=2){a.text('dark lines',80,56,C.ink,5.4,'center',true)}
  if(a.step===3){a.lbl('H','H',46,84,C.pos,5.4,'center',true);a.lbl('Na','Na',80,84,C.org,5.4,'center',true);a.lbl('Ca','Ca',120,84,C.grn,5.4,'center',true)}
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(6,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI,abs=Math.abs;
var RAY='#e0892b';
function ax(a,x0,x1,y){a.line(x0,y||45,x1,y||45,'#9aa7b3',0.4,[2,2])}
function mir(a,xv,Rr,con,half){half=half||26;var cx=con?xv-Rr:xv+Rr;var an=Math.asin(half/Rr);a.c.save();a.c.strokeStyle='#4a5a6b';a.c.lineWidth=1.6;a.c.beginPath();if(con)a.c.arc(cx,45,Rr,-an,an);else a.c.arc(cx,45,Rr,PI-an,PI+an);a.c.stroke();var d=con?1:-1;a.c.lineWidth=0.5;var y;for(y=-half;y<=half;y+=4){var xx=cx+(con?1:-1)*Math.sqrt(Rr*Rr-y*y);a.c.beginPath();a.c.moveTo(xx,45+y);a.c.lineTo(xx+(con?3:-3)*-1*-1*0+(con?3:-3),45+y+2);a.c.stroke()}a.c.restore()}
function arr(a,x,y,h,col){a.arrow(x,y,x,y-h,col||C.grn,1.4,3.2)}
function pt(a,x,y,l,col){a.circ(x,y,1.3,col||C.ink);if(l)a.text(l,x,y+6,col||C.ink,5.2,'center',true)}
/* T01 ray optics */
R(I(1),{fig:'Section 6.1',dur:26,caps:[
[0,'Light travels in straight lines. We draw it as a ray with an arrow.','ஒளி நேர்கோட்டில் செல்லும். அம்புக் கோடாக (கதிர்) வரைவோம்.'],
[7,'A beam is a bundle of rays: parallel, diverging or converging.','கற்றை = கதிர்களின் தொகுப்பு: இணை, விரியும், குவியும்.'],
[16,'Ray optics works when objects are much bigger than the wavelength.','பொருள் அலைநீளத்தை விடப் பெரிதாக இருந்தால் கதிர் ஒளியியல் பொருந்தும்.']],
draw:function(a){
  if(a.step===0){var x=a.lerp(20,140,(a.t*0.2)%1);a.circ(14,45,5,'#ffc247');a.arrow(20,45,x,45,RAY,1.3,3.4);a.circ(x,45,0.1,RAY)}
  else{var k=a.step===1?a.s(1):1,i;[[20,'par'],[80,'div'],[140,'con']].forEach(function(g,ix){var x0=[10,60,112][ix],i;for(i=-2;i<=2;i++){var y0=45+i*5,y1=ix===0?45+i*5:ix===1?45+i*5:45;if(ix===1){a.arrow(x0,45,x0+40*k,45+i*7*k,RAY,1,3)}else if(ix===0){a.arrow(x0,y0,x0+40*k,y0,RAY,1,3)}else{a.arrow(x0,45+i*9,x0+40*k,45+i*9*(1-k),RAY,1,3)}}a.text(['parallel','diverging','converging'][ix],x0+20,82,C.ink,5.4,'center',true)})}
  if(a.step===2)a.tag('object ≫ λ',80,10,C.fld,6.6);
}});
/* T02 reflection */
R(I(2),{fig:'Figure 6.2 – Section 6.2',dur:28,caps:[
[0,'A ray (incident) hits a mirror at point O. The normal is ⟂ to the mirror.','படுகதிர் ஆடியில் O புள்ளியில் படும். செங்கோடு ஆடிக்குச் செங்குத்து.'],
[8,'The ray bounces off: the reflected ray.','கதிர் எதிரொளிக்கும்: எதிரொளிப்புக் கதிர்.'],
[16,'Law 1: angle of incidence i = angle of reflection r.','விதி 1: படுகோணம் i = எதிரொளிப்புக் கோணம் r.'],
[22,'Law 2: incident ray, normal and reflected ray lie in one plane.','விதி 2: படுகதிர், செங்கோடு, எதிரொளிப்புக் கதிர் ஒரே தளத்தில்.']],
draw:function(a){
  var th=0.7+0.3*sin(a.t*0.5);var O=[80,62];a.line(30,62,130,62,'#4a5a6b',1.8);var y;for(y=32;y<=128;y+=6)a.line(y,62,y-3,66,'#4a5a6b',0.5);
  a.line(80,18,80,62,C.ink,0.6,[2,2]);a.text('N',84,16,C.ink,5.4,'center',true);var L=44;
  var k=a.step===0?a.p(0,5):1;a.arrow(O[0]-L*sin(th)*k,O[1]-L*cos(th)*k,O[0]-6*sin(th),O[1]-6*cos(th),RAY,1.3,3.4);if(k>0.7)a.line(O[0]-L*sin(th),O[1]-L*cos(th),O[0],O[1],RAY,1.3);
  if(a.step>=1){var k2=a.step===1?a.s(1):1;a.arrow(O[0],O[1],O[0]+L*sin(th)*k2,O[1]-L*cos(th)*k2,C.grn,1.3,3.4)}
  if(a.step>=2){a.c.save();a.c.strokeStyle=C.org;a.c.lineWidth=0.7;a.c.beginPath();a.c.arc(O[0],O[1],18,-PI/2-th,-PI/2);a.c.stroke();a.c.beginPath();a.c.arc(O[0],O[1],22,-PI/2,-PI/2+th);a.c.stroke();a.c.restore();a.text('i',O[0]-14,O[1]-24,C.org,6,'center',true);a.text('r',O[0]+16,O[1]-28,C.org,6,'center',true);a.tag('i = r',80,84,C.fld,7)}
  if(a.step===3)a.text('same plane',118,30,C.ink,5.4,'center',true);
}});
/* T03 angle of deviation reflection */
R(I(3),{fig:'Section 6.3',dur:24,caps:[
[0,'A ray strikes a mirror at angle of incidence i.','கதிர் படுகோணம் i இல் ஆடியில் படும்.'],
[7,'It turns from its original path. That turn is the deviation d.','அது தன் பாதையிலிருந்து திரும்புகிறது; அந்தத் திருப்பம் விலகல் கோணம் d.'],
[15,'d = 180° − 2i','d = 180° − 2i']],
draw:function(a){
  var th=0.6;var O=[80,62];a.line(30,62,130,62,'#4a5a6b',1.8);var L=40;a.line(O[0],18,O[0],62,C.ink,0.5,[2,2]);
  a.arrow(O[0]-L*sin(th),O[1]-L*cos(th),O[0],O[1],RAY,1.2,3.2);a.arrow(O[0],O[1],O[0]+L*sin(th),O[1]-L*cos(th),C.grn,1.2,3.2);
  if(a.step>=1){var ex=O[0]+L*sin(th)*0.0,k=1;a.line(O[0],O[1],O[0]+30*sin(th),O[1]+30*cos(th),RAY,0.8,[2,2]);a.c.save();a.c.strokeStyle=C.pos;a.c.lineWidth=0.9;a.c.beginPath();a.c.arc(O[0],O[1],16,PI/2-th,PI/2-th+ (PI-2*th)*0+ (PI-2*th));a.c.stroke();a.c.restore();a.text('d',O[0]+22,O[1]+16,C.pos,6.4,'center',true)}
  if(a.step===2)a.tag('d = 180° − 2i',80,86,C.fld,7);
}});
/* T04 plane mirror image */
R(I(4),{fig:'Figure 6.5 – Section 6.4',dur:30,caps:[
[0,'An object O in front of a plane mirror.','தளவாடியின் முன் ஒரு பொருள் O.'],
[7,'Two rays from the object reflect and spread out.','பொருளிலிருந்து இரு கதிர்கள் எதிரொளித்து விரியும்.'],
[15,'Traced backwards, they seem to meet behind the mirror: the image I.','பின்னோக்கி நீட்ட, ஆடிக்குப் பின் சந்திக்கும்: பிம்பம் I.'],
[22,'Image: virtual, upright, same size, as far behind as the object is in front.','பிம்பம்: மாயப் பிம்பம், நேர், சம அளவு, பொருள் முன்னே உள்ள தொலைவிலேயே பின்னே.']],
draw:function(a){
  a.rect(78,10,3,70,'#4a5a6b',null);var y;for(y=10;y<80;y+=6)a.line(81,y+3,84,y,'#4a5a6b',0.5);var ox=44,oy=56,ix=116;
  arr(a,ox,oy+8,18,C.grn);a.text('O',ox,oy+14,C.grn,6,'center',true);
  if(a.step>=1){var k=a.step===1?a.s(1):1;[0,1].forEach(function(j){var ty=j?58:38;var hx=78,hy=oy-10+(ty-(oy-10))*0+ (j? 20:-10)*0;var Y=j?64:30;var s=(Y-(oy-10))/(78-ox);var ry=Y;a.arrow(ox,oy-10,78,Y,RAY,1,3);a.arrow(78,Y,78-(78-ox)*0.5*k*0+78-(78-ox)*0.0-0+(0),Y,RAY,0,0);var ex=78-40*k*0;var dx=-(78-ox)*(a.step>=1?k:0);a.arrow(78,Y,78-34*(1)*k*1+0,Y+(Y-(oy-10))/(78-ox)*(-34)*(-1)*k*(-1)*(-1)*0+ -(Y-(oy-10))/(78-ox)*(34)*(-1)*(-1)*k*0+ (Y-(oy-10))/(78-ox)*34*k,RAY,1,3)})}
  if(a.step>=2){var k3=a.step===2?a.s(2):1;[30,64].forEach(function(Y){var s=(Y-(oy-10))/(78-ox);a.line(78,Y,78+(ix-78)*k3,Y+s*(ix-78)*k3*-1*-1*-1*-1,'#8f96a3',0.7,[2,2])});if(k3>0.9){arr(a,ix,oy+8,18,C.pos);a.text('I',ix,oy+14,C.pos,6,'center',true)}}
  if(a.step===3){a.line(ox,86,78,86,C.ink,0.6);a.line(78,86,ix,86,C.ink,0.6);a.text('u',61,83,C.ink,5.5,'center',true);a.text('v = u',97,83,C.ink,5.5,'center',true)}
}});
/* T05 spherical mirrors */
R(I(5),{fig:'Figure 6.7 – Section 6.5',dur:26,caps:[
[0,'A spherical mirror is a part of a hollow sphere.','கோளக ஆடி = வெற்றுக் கோளத்தின் ஒரு பகுதி.'],
[7,'Concave mirror: the inner (hollow) face reflects.','குழி ஆடி: உட்புறம் (குழிவு) ஒளியை எதிரொளிக்கும்.'],
[15,'Convex mirror: the outer (bulging) face reflects.','குவி ஆடி: வெளிப்புறம் (வீக்கம்) எதிரொளிக்கும்.'],
[21,'Terms: pole P, centre of curvature C, radius R, principal axis.','சொற்கள்: முனை P, வளைவு மையம் C, ஆரம் R, முதன்மை அச்சு.']],
draw:function(a){
  var Rr=40;if(a.step===0){a.c.save();a.c.strokeStyle='#c9d2da';a.c.lineWidth=0.7;a.c.beginPath();a.c.arc(80,45,34,0,PI*2);a.c.stroke();a.c.restore();a.c.save();a.c.strokeStyle='#4a5a6b';a.c.lineWidth=2;a.c.beginPath();a.c.arc(80,45,34,-0.7,0.7);a.c.stroke();a.c.restore();a.text('part of a sphere',70,45,C.grey,5.6,'center',true)}
  else if(a.step===1){mir(a,120,Rr,true);ax(a,20,130);var i;for(i=0;i<4;i++)a.arrow(30,28+i*12,50,28+i*12,RAY,0.8,2.4);a.text('concave',60,86,C.ink,6,'center',true)}
  else if(a.step===2){mir(a,40,Rr,false);ax(a,30,150);for(i=0;i<4;i++)a.arrow(140,28+i*12,120,28+i*12,RAY,0.8,2.4);a.text('convex',100,86,C.ink,6,'center',true)}
  else{mir(a,130,Rr,true);ax(a,20,140);pt(a,130,45,'P');pt(a,90,45,'C');pt(a,110,45,'F');a.line(90,52,130,52,C.org,0.7);a.text('R',110,57,C.org,5.6,'center',true);a.text('principal axis',50,40,C.grey,5,'center')}
}});
/* T06 paraxial and marginal */
R(I(6),{fig:'Section 6.6',dur:24,caps:[
[0,'Rays near the axis (paraxial) meet at one point F.','அச்சுக்கு அருகிலுள்ள கதிர்கள் (அச்சருகு) ஒரே புள்ளி F இல் சந்திக்கும்.'],
[8,'Rays far from the axis (marginal) meet closer to the mirror.','அச்சிலிருந்து தொலைவிலுள்ள கதிர்கள் ஆடிக்கு அருகில் சந்திக்கும்.'],
[16,'This blur is spherical aberration. We use only small apertures.','இந்த மங்கல் கோளப் பிறழ்ச்சி. சிறிய துளைகளையே பயன்படுத்துவோம்.']],
draw:function(a){
  var Rr=70;mir(a,130,Rr,true,32);ax(a,10,140);var cx=130-Rr;
  [6,12].forEach(function(h){if(a.step>=0){var y=45-h;var xx=cx+Math.sqrt(Rr*Rr-h*h);var th=Math.asin(h/Rr);var fx=cx+Rr/(2*cos(th));a.arrow(14,y,xx,y,RAY,0.9,2.6);a.line(xx,y,fx,45,C.grn,0.9);a.line(xx,45+h,fx,45,C.grn,0.9);a.arrow(14,45+h,xx,45+h,RAY,0.9,2.6)}});
  if(a.step===1||a.step===2){var h=28;var y=45-h,xx=cx+Math.sqrt(Rr*Rr-h*h),th=Math.asin(h/Rr),fx=cx+Rr/(2*cos(th));a.arrow(14,y,xx,y,C.pos,0.9,2.6);a.line(xx,y,fx,45,C.pos,0.9);a.arrow(14,45+h,xx,45+h,C.pos,0.9,2.6);a.line(xx,45+h,fx,45,C.pos,0.9);a.circ(fx,45,1.4,C.pos)}
  a.circ(cx+Rr/2,45,1.4,C.grn);a.text('F',cx+Rr/2+3,52,C.grn,5.4,'center',true);if(a.step===2)a.tag('spherical aberration',80,86,C.fld,5.8);
}});
/* T07 f and R */
R(I(7),{fig:'Figure 6.9 – Section 6.7',dur:24,caps:[
[0,'A ray parallel to the axis hits the mirror at M. C is the centre of curvature.','அச்சுக்கு இணையான கதிர் M இல் படும். C வளைவு மையம்.'],
[8,'CM is the normal. So i = r, and the reflected ray crosses the axis at F.','CM செங்கோடு; i = r; எதிரொளிக் கதிர் F இல் அச்சை வெட்டும்.'],
[16,'In a small angle, F is exactly halfway between P and C.','சிறிய கோணத்தில் F ஆனது P, C க்கு நடுவில்.'],
[21,'f = R / 2','f = R / 2']],
draw:function(a){
  var Rr=64;mir(a,130,Rr,true,24);ax(a,10,140);var cx=130-Rr;var h=16;var xx=cx+Math.sqrt(Rr*Rr-h*h);var y=45-h;var th=Math.asin(h/Rr);var fx=cx+Rr/(2*cos(th));
  a.arrow(14,y,xx,y,RAY,1.1,3);if(a.step>=1){a.line(cx,45,xx,y,C.ink,0.6,[2,2]);a.arrow(xx,y,fx,45,C.grn,1.1,3.2);a.text('M',xx+3,y-3,C.ink,5.6,'center',true)}
  pt(a,cx,45,'C');pt(a,130,45,'P');if(a.step>=2){a.circ((cx+130)/2,45,1.6,C.pos);a.text('F',(cx+130)/2,53,C.pos,5.8,'center',true);a.line(cx,60,130,60,C.org,0.7);a.line(cx,58,cx,62,C.org,0.7);a.line((cx+130)/2,58,(cx+130)/2,62,C.org,0.7);a.line(130,58,130,62,C.org,0.7);a.text('R',(cx+130)/2,67,C.org,5.6,'center',true)}
  if(a.step===3)a.tag('f = R / 2',60,86,C.fld,7);
}});
/* generic ray diagram for spherical mirrors */
function mrays(a,xv,f,u,ho,prog){var v=1/(1/f-1/u),xo=xv-u,xi=xv-v,m=-v/u,yt=45-ho,yi=45-m*ho,real=v>0;
  arr(a,xo,45,ho,C.grn);var cols=[RAY,'#d43b8a',C.fld];
  function seg(py,col,n){var slope=(yi-py)/(xi-xv),xe=real?xi:xv-48;var k=Math.min(1,Math.max(0,prog*3-n));var xx=xv+(xe-xv)*k;a.line(xv,py,xx,py+slope*(xx-xv),col,0.9);if(!real&&k>0.9)a.line(xv,py,xi,yi,'#8f96a3',0.8,[2,2])}
  var k0=Math.min(1,prog*3);a.line(xo,yt,xv,yt,cols[0],0.9);a.line(xo,yt,xv,45,cols[1],0.9);
  seg(yt,cols[0],0);seg(45,cols[1],1);
  if(prog>0.95){a.arrow(xi,45,xi,yi,C.pos,1.4,3.2)}
  return {v:v,m:m}}
function fcpts(a,xv,f,col){a.circ(xv-f,45,1.2,C.ink);a.text('F',xv-f,52,C.ink,5.2,'center',true);a.circ(xv-2*f,45,1.2,C.ink);a.text('C',xv-2*f,52,C.ink,5.2,'center',true)}
/* T08 image formation in spherical mirrors */
R(I(8),{fig:'Figures 6.11, 6.12 – Section 6.8',dur:44,caps:[
[0,'Concave mirror. Two easy rays: parallel → through F; and the ray hitting the pole P.','குழி ஆடி: எளிய கதிர்கள்: இணை → F வழியே; முனை P இல் படும் கதிர்.'],
[10,'Object beyond C: image between F and C, real, inverted, smaller.','பொருள் C க்கு அப்பால்: பிம்பம் F, C இடையே; மெய், தலைகீழ், சிறியது.'],
[19,'Object between F and P: image behind the mirror, virtual, upright, larger.','பொருள் F, P இடையே: பிம்பம் ஆடிக்குப் பின்; மாயம், நேர், பெரியது.'],
[28,'Convex mirror: always virtual, upright, smaller, behind the mirror.','குவி ஆடி: எப்போதும் மாயம், நேர், சிறியது, ஆடிக்குப் பின்.'],
[37,'Concave: real or virtual. Convex: only virtual.','குழி: மெய்/மாய. குவி: மாயம் மட்டும்.']],
draw:function(a){
  var xv,f,u,con=a.step<=2||a.step===4&&false;
  if(a.step<=2){xv=130;mir(a,xv,60,true);ax(a,6,150);f=30;u=a.step===2?18:75;fcpts(a,xv,f);var p=a.step===0?a.p(0,9):1;mrays(a,xv,f,u,8,p);
    if(a.step===1)a.tag('real · inverted · smaller',80,87,C.fld,5.8);if(a.step===2)a.tag('virtual · upright · larger',80,87,C.fld,5.8)}
  else if(a.step===3){xv=110;mir(a,xv,60,false);ax(a,6,152);f=-30;u=50;a.circ(xv+30,45,1.2,C.ink);a.text('F',xv+30,52,C.ink,5.2,'center',true);mrays(a,xv,f,u,10,a.p(28,33));a.tag('virtual · upright · smaller',90,87,C.fld,5.8)}
  else{var k=(Math.floor(a.t/3.4)%2);if(k===0){xv=130;mir(a,xv,60,true);ax(a,6,150);f=30;fcpts(a,xv,f);mrays(a,xv,f,75,8,1);a.text('concave',60,12,C.ink,6,'center',true)}else{xv=110;mir(a,xv,60,false);ax(a,6,152);f=-30;mrays(a,xv,f,50,10,1);a.text('convex',60,12,C.ink,6,'center',true)}}
}});
/* T09 sign convention */
R(I(9),{fig:'Figure 6.14 – Section 6.9',dur:30,caps:[
[0,'Put the pole P at the origin. The incident light travels left → right.','முனை P ஐ ஆதியில் வைக்க. படும் ஒளி இடமிருந்து வலம்.'],
[7,'Distances in the direction of light are positive (+).','ஒளி செல்லும் திசையில் தூரம் நேர் (+).'],
[14,'Distances against the light (left of P) are negative (−): object distance u is negative.','ஒளிக்கு எதிர்த்திசையில் (P இன் இடப்பக்கம்) எதிர் (−): பொருள் தூரம் u எதிர்.'],
[21,'Heights above the axis are +, below the axis are −.','அச்சுக்கு மேல் உயரம் +, கீழ் −.']],
draw:function(a){
  var xv=80;ax(a,10,150);a.arrow(10,45,150,45,'#9aa7b3',0.4,2);mir(a,xv,50,true);pt(a,xv,45,'P');a.line(xv,10,xv,80,C.ink,0.3,[2,2]);
  a.arrow(18,76,60,76,RAY,1,3);a.text('light',39,70,RAY,5.4,'center',true);
  if(a.step>=1){var k=a.step===1?a.s(1):1;a.arrow(xv,38,xv+54*k,38,C.pos,1,3);a.text('+',xv+54,33,C.pos,8,'center',true)}
  if(a.step>=2){var k2=a.step===2?a.s(2):1;a.arrow(xv,52,xv-54*k2,52,C.neg,1,3);a.text('− (u)',xv-54,58,C.neg,6.4,'center',true)}
  if(a.step>=3){a.arrow(124,45,124,22,C.pos,1,3);a.text('+',130,24,C.pos,8,'center',true);a.arrow(124,45,124,68,C.neg,1,3);a.text('−',130,68,C.neg,8,'center',true)}
}});
/* T10 mirror equation */
R(I(10),{fig:'Section 6.10',dur:30,caps:[
[0,'Object at u, image at v, focal length f (all with signs).','பொருள் u, பிம்பம் v, குவியத்தூரம் f (குறிகளுடன்).'],
[8,'Move the object closer: the image moves away and grows.','பொருளை அருகில் கொண்டு வர: பிம்பம் விலகி வளரும்.'],
[18,'The three are linked by one rule.','மூன்றும் ஒரே விதியால் இணைந்தவை.'],
[23,'1/v + 1/u = 1/f','1/v + 1/u = 1/f']],
draw:function(a){
  var xv=130;mir(a,xv,60,true);ax(a,6,150);var f=30;fcpts(a,xv,f);var u=a.step===0?75:a.step===1?a.lerp(75,40,a.s(1)):a.step===2?40:40;if(a.step>=2)u=40;
  var uu=u;mrays(a,xv,f,uu,8,1);var v=1/(1/f-1/uu);a.text('u = −'+uu.toFixed(0),50,82,C.ink,5.4,'center',true);a.text('v = −'+v.toFixed(0),110,82,C.pos,5.4,'center',true);
  if(a.step===3)a.tag('1/v + 1/u = 1/f',80,12,C.fld,7);
}});
/* T11 lateral magnification */
R(I(11),{fig:'Section 6.11',dur:26,caps:[
[0,'Magnification m = image height / object height.','உருப்பெருக்கம் m = பிம்ப உயரம் / பொருள் உயரம்.'],
[8,'m is also −v/u.','m = −v/u எனவும் எழுதலாம்.'],
[15,'m > 1: bigger.  m < 1: smaller.  Negative m: inverted. Positive m: upright.','m > 1: பெரியது. m < 1: சிறியது. m எதிர்: தலைகீழ். m நேர்: நேர்.'],
[21,'m = h′ / h = − v / u','m = h′ / h = − v / u']],
draw:function(a){
  var xv=130;mir(a,xv,60,true);ax(a,6,150);var f=30;fcpts(a,xv,f);var u=a.step<2?75:18;var r=mrays(a,xv,f,u,8,1);
  a.text('h',xv-u-5,35,C.grn,5.5,'center',true);a.text("h'",xv-(1/(1/f-1/u))+5,(45-r.m*8)-5,C.pos,5.5,'center',true);
  a.text('m = '+r.m.toFixed(2),30,10,C.fld,6.4,'center',true);if(a.step===3)a.tag("m = h'/h = −v/u",80,87,C.fld,6.4);
}});
/* T12 Fizeau */
R(I(12),{fig:'Figure 6.17 – Section 6.12',dur:36,caps:[
[0,'Light from a source passes through a gap of a rotating toothed wheel.','ஒளி சுழலும் பல்சக்கரத்தின் இடைவெளி வழியே செல்லும்.'],
[8,'It travels a long distance d to a mirror and returns.','நீண்ட தூரம் d சென்று ஆடியில் பட்டுத் திரும்பும்.'],
[16,'At the right speed the returning light meets a tooth: it is blocked.','சரியான வேகத்தில் திரும்பும் ஒளி பல்லைச் சந்தித்துத் தடுக்கப்படும்.'],
[25,'Time = 2d/c = time for the wheel to turn by one tooth. So c = 2 d / t.','நேரம் = 2d/c = சக்கரம் ஒரு பல் நகரும் நேரம். எனவே c = 2d / t.']],
draw:function(a){
  var cx=26,cy=45,r=16,n=12,i;var spin=a.step<2?a.t*0.6:a.step===2?a.t*0.6:0.5;
  a.c.save();a.c.translate(cx,cy);a.c.rotate(spin);for(i=0;i<n;i++){a.c.rotate(PI*2/n);a.c.fillStyle='#6a7b8c';a.c.fillRect(r-1,-1.6,5,3.2)}a.c.restore();a.circ(cx,cy,r,null,'#6a7b8c',1.2);
  a.circ(6,45,3,'#ffc247');a.arrow(10,45,cx-2,45,RAY,0.9,0);
  var x=a.step===0?a.lerp(cx+r,cx+r+0,0):0;
  if(a.step>=0){var p=a.step===0?a.p(0,6):1;var e=a.lerp(cx+r+2,128,Math.min(1,p));a.line(cx+r+2,45,e,45,RAY,1.1)}
  a.rect(130,30,4,30,'#4a5a6b',null);a.text('mirror',132,26,C.ink,5.2,'center',true);a.line(cx+r+4,72,126,72,C.ink,0.6);a.text('d',78,80,C.ink,6,'center',true);
  if(a.step>=1){var ph=(a.t*0.35)%1;var px=cx+r+2+ph*100;var back=ph>0.5;a.circ(px,45,1.6,back?C.org:C.org)}
  if(a.step===2){a.tag('light blocked by tooth',80,12,C.pos,6)}
  if(a.step===3){a.tag('c = 2d / t',80,12,C.fld,7)}
}});
/* T13 refractive index */
R(I(13),{fig:'Section 6.13',dur:26,caps:[
[0,'In vacuum light goes at c. In glass it goes slower: speed v.','வெற்றிடத்தில் ஒளி c; கண்ணாடியில் மெதுவாக v.'],
[8,'Refractive index n = c / v.','ஒளிவிலகல் எண் n = c / v.'],
[15,'Glass n ≈ 1.5: light is 1.5 times slower. Water n = 1.33. Diamond 2.42.','கண்ணாடி n ≈ 1.5: ஒளி 1.5 மடங்கு மெதுவு. நீர் 1.33. வைரம் 2.42.'],
[21,'The bigger n, the slower the light.','n அதிகம் → ஒளி மெதுவு.']],
draw:function(a){
  a.rect(70,20,50,50,'rgba(120,180,220,0.3)','#6a9cc0',0.8);var t=a.t;var xa=a.lerp(10,70,Math.min(1,t*0.2%1.6));a.circ(10+((t*18)%140)*0+xa,30,2,C.org);
  var p=(t*0.25)%1;var x1=10+p*140;var x=x1<70?x1:x1<120?70+(x1-70)/1.5:120+(x1-120);var xx;if(p<0.43)xx=10+p/0.43*60;else xx=70+((p-0.43)/0.57)*(a.lerp(0,1,1))*80;a.circ(x1<70?x1:70+ (x1-70)*0.6,32,2.2,C.org);
  a.text('vacuum  c',34,14,C.ink,5.6,'center',true);a.text('glass  v = c/1.5',100,14,C.ink,5.4,'center',true);
  if(a.step>=1)a.tag('n = c / v',80,86,C.fld,7);
  if(a.step>=2){a.text('water 1.33',30,60,C.fld,5.6,'left',true);a.text('glass 1.5',30,68,C.fld,5.6,'left',true);a.text('diamond 2.42',30,76,C.fld,5.6,'left',true)}
}});
/* T14 optical path */
R(I(14),{fig:'Section 6.14',dur:24,caps:[
[0,'Light crosses a thickness d of a medium with index n.','ஒளி n ஒளிவிலகல் எண் கொண்ட ஊடகத்தில் தடிமன் d கடக்கும்.'],
[8,'In the same time it would cover n × d in vacuum.','அதே நேரத்தில் வெற்றிடத்தில் n × d தூரம் செல்லும்.'],
[16,'Optical path = n d  (longer than the actual path)','ஒளிப்பாதை = n d  (உண்மைப் பாதையை விட நீளம்)']],
draw:function(a){
  a.rect(50,30,50,30,'rgba(120,180,220,0.3)','#6a9cc0',0.8);a.arrow(10,45,150,45,RAY,0.8,2.6);a.line(50,66,100,66,C.ink,0.7);a.text('d',75,73,C.ink,6,'center',true);a.text('medium n',75,26,C.ink,5.6,'center',true);
  if(a.step>=1){var k=a.step===1?a.s(1):1;a.line(50,80,50+75*k,80,C.org,1.4);a.text('n d',50+37*k,86,C.org,6.4,'center',true)}
  if(a.step===2)a.tag('optical path = n d',112,14,C.fld,6.4);
}});
/* T15 refraction */
R(I(15),{fig:'Figure 6.20 – Section 6.15',dur:36,caps:[
[0,'A ray goes from air to glass. N is the normal.','கதிர் காற்றிலிருந்து கண்ணாடிக்கு. N செங்கோடு.'],
[8,'It bends towards the normal: slower medium, so it bends in.','அது செங்கோட்டை நோக்கி வளையும்: மெதுவான ஊடகம்.'],
[17,'Snell\'s law: n₁ sin i = n₂ sin r','ஸ்நெல் விதி: n₁ sin i = n₂ sin r'],
[25,'Glass to air: the ray bends away from the normal.','கண்ணாடியிலிருந்து காற்றுக்கு: செங்கோட்டை விட்டு விலகும்.']],
draw:function(a){
  var O=[80,45];a.rect(20,45,120,40,'rgba(120,180,220,0.3)',null);a.line(20,45,140,45,'#6a9cc0',1);a.line(80,8,80,84,C.ink,0.5,[2,2]);a.text('N',84,10,C.ink,5.4,'center',true);a.text('air  n₁',30,12,C.ink,5.4,'left',true);a.text('glass  n₂',30,82,C.ink,5.4,'left',true);
  var th=0.9;if(a.step<3){var rr=Math.asin(sin(th)/1.5);var L=36;a.arrow(O[0]-L*sin(th),O[1]-L*cos(th),O[0],O[1],RAY,1.2,3.2);if(a.step>=1){var k=a.step===1?a.s(1):1;a.arrow(O[0],O[1],O[0]+L*sin(rr)*k,O[1]+L*cos(rr)*k,C.grn,1.2,3.2)}
    if(a.step>=2){a.text('i',O[0]-16,O[1]-14,C.org,6,'center',true);a.text('r',O[0]+8,O[1]+22,C.org,6,'center',true);a.tag('n₁ sin i = n₂ sin r',80,87,C.fld,5.8)}}
  else{var rr=0.45;var ii=Math.asin(1.5*sin(rr));var L=36;a.arrow(O[0]-L*sin(rr),O[1]+L*cos(rr),O[0],O[1],RAY,1.2,3.2);a.arrow(O[0],O[1],O[0]+L*sin(ii),O[1]-L*cos(ii),C.grn,1.2,3.2);a.text('away from N',120,12,C.grn,5.6,'center',true)}
}});
/* T16 deviation due to refraction */
R(I(16),{fig:'Section 6.16',dur:24,caps:[
[0,'A ray refracts at a surface. Its path is turned.','கதிர் மேற்பரப்பில் ஒளிவிலகும்; பாதை திரும்பும்.'],
[8,'Angle of deviation d = i − r (the turn from the original direction).','விலகல் கோணம் d = i − r (முதல் திசையிலிருந்து திருப்பம்).'],
[16,'d = i − r','d = i − r']],
draw:function(a){
  var O=[80,45];a.rect(20,45,120,40,'rgba(120,180,220,0.3)',null);a.line(20,45,140,45,'#6a9cc0',1);a.line(80,8,80,84,C.ink,0.5,[2,2]);var th=0.9,rr=Math.asin(sin(th)/1.5),L=36;
  a.arrow(O[0]-L*sin(th),O[1]-L*cos(th),O[0],O[1],RAY,1.2,3.2);a.arrow(O[0],O[1],O[0]+L*sin(rr),O[1]+L*cos(rr),C.grn,1.2,3.2);
  if(a.step>=1){a.line(O[0],O[1],O[0]+L*sin(th),O[1]+L*cos(th),RAY,0.9,[2,2]);a.c.save();a.c.strokeStyle=C.pos;a.c.lineWidth=0.9;a.c.beginPath();a.c.arc(O[0],O[1],22,PI/2-th,PI/2-rr);a.c.stroke();a.c.restore();a.text('d',O[0]+26,O[1]+14,C.pos,6.4,'center',true)}
  if(a.step===2)a.tag('d = i − r',80,87,C.fld,7);
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(6,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI,abs=Math.abs;
var RAY='#e0892b',GL='rgba(120,180,220,0.3)',GE='#6a9cc0';
function ax(a,x0,x1,y){a.line(x0,y||45,x1,y||45,'#9aa7b3',0.4,[2,2])}
function arr(a,x,y,h,col){a.arrow(x,y,x,y-h,col||C.grn,1.4,3.2)}
function N(a,x,y0,y1){a.line(x,y0,x,y1,C.ink,0.5,[2,2])}
/* T17 simultaneous reflection and refraction */
R(I(17),{fig:'Section 6.17',dur:24,caps:[
[0,'A ray meets an air–glass surface.','கதிர் காற்று–கண்ணாடி மேற்பரப்பில் படும்.'],
[8,'Part of the light reflects (i = r).','ஒளியின் ஒரு பகுதி எதிரொளிக்கும் (i = r).'],
[14,'The rest refracts into the glass.','மீதம் கண்ணாடிக்குள் ஒளிவிலகும்.'],
[19,'Both happen together: the energy is shared.','இரண்டும் ஒரே நேரத்தில்: ஆற்றல் பகிரப்படும்.']],
draw:function(a){
  var O=[80,45],th=0.8,rr=Math.asin(sin(th)/1.5),L=36;a.rect(20,45,120,40,GL,null);a.line(20,45,140,45,GE,1);N(a,80,8,84);
  a.arrow(O[0]-L*sin(th),O[1]-L*cos(th),O[0],O[1],RAY,1.4,3.4);
  if(a.step>=1){a.al(a.step>=3?0.5:1);a.arrow(O[0],O[1],O[0]+L*sin(th),O[1]-L*cos(th),C.grn,a.step>=3?0.8:1.2,3.2);a.al(1)}
  if(a.step>=2){a.arrow(O[0],O[1],O[0]+L*sin(rr),O[1]+L*cos(rr),C.pos,a.step>=3?1.4:1.2,3.2)}
  if(a.step>=3){a.text('reflected',118,14,C.grn,5.4,'center',true);a.text('refracted',112,72,C.pos,5.4,'center',true)}
}});
/* T18 reversibility */
R(I(18),{fig:'Section 6.18',dur:24,caps:[
[0,'A ray goes air → glass along a path.','கதிர் காற்று → கண்ணாடி வழியே செல்கிறது.'],
[8,'Reverse the ray: it retraces the same path exactly.','கதிரைத் திருப்ப: அதே பாதையில் திரும்பும்.'],
[16,'So n₁₂ × n₂₁ = 1','எனவே n₁₂ × n₂₁ = 1']],
draw:function(a){
  var O=[80,45],th=0.9,rr=Math.asin(sin(th)/1.5),L=38;a.rect(20,45,120,40,GL,null);a.line(20,45,140,45,GE,1);N(a,80,8,84);
  var x1=O[0]-L*sin(th),y1=O[1]-L*cos(th),x2=O[0]+L*sin(rr),y2=O[1]+L*cos(rr);
  a.line(x1,y1,O[0],O[1],RAY,1.2);a.line(O[0],O[1],x2,y2,RAY,1.2);
  var p=(a.t*0.2)%1;var fw=a.step===0||(a.step>=1&&false);var rev=a.step>=1;
  var q=p<0.5?p*2:(p-0.5)*2;
  function pos(f){return f<0.5?[x1+(O[0]-x1)*f*2,y1+(O[1]-y1)*f*2]:[O[0]+(x2-O[0])*(f-0.5)*2,O[1]+(y2-O[1])*(f-0.5)*2]}
  var pp=pos(rev?1-p:p);a.circ(pp[0],pp[1],2.2,rev?C.grn:C.org);
  a.text(rev?'← reversed':'forward →',112,14,rev?C.grn:C.org,6,'center',true);if(a.step===2)a.tag('n₁₂ × n₂₁ = 1',80,87,C.fld,6.6);
}});
/* T19 apparent depth */
R(I(19),{fig:'Figure 6.23 – Section 6.19',dur:30,caps:[
[0,'A coin lies at real depth d in water.','நாணயம் நீரில் உண்மையான ஆழம் d இல்.'],
[8,'Light from it bends away from the normal as it leaves the water.','நீரை விட்டு வெளியேறும்போது ஒளி செங்கோட்டை விட்டு விலகும்.'],
[17,'Your eye traces the rays back in straight lines: the coin looks higher.','கண் கதிர்களை நேராகப் பின்னோக்கிப் பார்க்கும்: நாணயம் மேலே தெரியும்.'],
[24,'Apparent depth = real depth / n','தோற்ற ஆழம் = உண்மை ஆழம் / n']],
draw:function(a){
  a.rect(20,36,120,50,GL,null);a.line(20,36,140,36,GE,1);var cx=70,cy=76;a.circ(cx,cy,3,'#e2b73a');a.text('coin',cx,84,C.ink,5.2,'center',true);
  var xs=cx+ 16;var hx=cx+16*1.0;var th1=0.35;var yh=36;var x0=cx+(cy-yh)*Math.tan(th1);var rr=Math.asin(1.33*sin(th1));
  if(a.step>=1){a.arrow(cx,cy,x0,yh,RAY,1,3);a.arrow(x0,yh,x0+30*sin(rr),yh-30*cos(rr),RAY,1,3);var x1=cx-14*0;var th2=0.15;var x0b=cx+(cy-yh)*Math.tan(th2);var rb=Math.asin(1.33*sin(th2));a.arrow(cx,cy,x0b,yh,RAY,1,3);a.arrow(x0b,yh,x0b+30*sin(rb),yh-30*cos(rb),RAY,1,3)}
  if(a.step>=2){var ixp=cx-0;var th=0.35;var x0=cx+(cy-yh)*Math.tan(th);var xa=x0+30*sin(rr),ya=yh-30*cos(rr);var s=(ya-yh)/(xa-x0);var xi=cx+ (x0-cx)*0;var yi=yh+(cx-x0)*s*-1*-1*0;
    var th2=0.15,x0b=cx+(cy-yh)*Math.tan(th2),rb=Math.asin(1.33*sin(th2)),xb=x0b+30*sin(rb),yb=yh-30*cos(rb);var sb=(yb-yh)/(xb-x0b);var sa=(ya-yh)/(xa-x0);var xI=(yh-sa*x0-(yh-sb*x0b))/(sb-sa)*-1*0+ ( (yh-sb*x0b)-(yh-sa*x0) )/(sa-sb);var yI=yh+sa*(xI-x0);
    if(xI>20&&xI<140&&yI>yh-0&&yI<cy){a.line(x0,yh,xI,yI,'#8f96a3',0.8,[2,2]);a.line(x0b,yh,xI,yI,'#8f96a3',0.8,[2,2]);a.circ(xI,yI,2.4,null,C.pos,1);a.text('image',xI-10,yI+3,C.pos,5.2,'center',true)}}
  a.line(14,36,14,76,C.ink,0.6);a.text('d',9,56,C.ink,5.4,'center',true);if(a.step>=3)a.tag('apparent = real / n',70,14,C.fld,6);
  a.text('eye',134,14,C.ink,5.4,'center',true);a.circ(130,20,2.4,'#fff','#222',0.8);
}});
/* T20 TIR */
R(I(20),{fig:'Figure 6.24 – Section 6.20',dur:34,caps:[
[0,'Light goes from glass (dense) to air (rare). It bends away from the normal.','ஒளி கண்ணாடியிலிருந்து (அடர்) காற்றுக்கு (மெலிந்த). செங்கோட்டை விட்டு விலகும்.'],
[8,'Increase the angle of incidence: the refracted ray bends more.','படுகோணத்தை அதிகரிக்க: விலகுகதிர் மேலும் வளையும்.'],
[16,'At the critical angle C the refracted ray skims the surface (r = 90°).','அளவுக்கோணம் C இல் விலகுகதிர் மேற்பரப்பை உரசும் (r = 90°).'],
[24,'Beyond C: no refraction, all light reflects: total internal reflection. sin C = 1/n','C க்கு மேல்: ஒளிவிலகல் இல்லை; முழு எதிரொளிப்பு: முழு அகஎதிரொளிப்பு. sin C = 1/n']],
draw:function(a){
  var O=[80,45],L=40,nC=Math.asin(1/1.5);a.rect(20,45,120,40,GL,null);a.line(20,45,140,45,GE,1);N(a,80,8,84);
  var th=a.step===0?0.3:a.step===1?a.lerp(0.3,nC-0.05,a.s(1)):a.step===2?nC:0.95;
  a.arrow(O[0]-L*sin(th)*-1,O[1]+L*cos(th),O[0],O[1],RAY,1.3,3.4);
  if(a.step<3){var rr=a.step===2?PI/2-0.02:Math.asin(Math.min(1,1.5*sin(th)));a.arrow(O[0],O[1],O[0]+L*sin(rr)*-1,O[1]-L*cos(rr),C.grn,1.2,3.2);a.al(0.5);a.arrow(O[0],O[1],O[0]+L*sin(th),O[1]+L*cos(th),C.grn,0.6,0);a.al(1)}
  else{a.arrow(O[0],O[1],O[0]+L*sin(th),O[1]+L*cos(th),C.pos,1.3,3.2)}
  a.line(80,45,80+0,45,C.ink,0.1);if(a.step>=2)a.text('C = 42°',112,34,C.org,6,'center',true);
  if(a.step===3)a.tag('sin C = 1/n',80,87,C.fld,7);a.text('air',30,14,C.ink,5.4,'left',true);a.text('glass',30,82,C.ink,5.4,'left',true);
}});
/* T21 effects of TIR */
R(I(21),{fig:'Section 6.21',dur:38,caps:[
[0,'Diamond: high n, small C, so light bounces inside many times and sparkles.','வைரம்: அதிக n, சிறிய C; ஒளி உள்ளே பலமுறை எதிரொளித்து மின்னும்.'],
[10,'Optical fibre: light bounces along the core and follows the bends.','ஒளியிழை: ஒளி உள்ளகத்தில் எதிரொளித்து வளைவுகளையும் பின்தொடரும்.'],
[20,'Prism: a 90° prism turns light by 90° or 180° with no loss.','பட்டகம்: 90° பட்டகம் ஒளியை இழப்பின்றி 90° அல்லது 180° திருப்பும்.'],
[29,'Mirage: hot air near the road bends light up. It looks like water.','கானல் நீர்: சூடான காற்று ஒளியை மேலே வளைக்கும்; நீர் போலத் தெரியும்.']],
draw:function(a){
  var s=a.step;if(s===0){var P=[[80,14],[112,40],[96,70],[64,70],[48,40]];a.poly([[80,12],[116,38],[100,74],[60,74],[44,38]],'rgba(150,210,240,0.3)',GE,1.2);var pts=[[80,12],[80,20],[104,44],[70,70],[56,46],[84,20]];pts=[[60,8],[70,30],[96,50],[66,66],[56,48],[78,30],[96,10]];var k=Math.min(pts.length-1,Math.floor(a.p(0,9)*(pts.length-1)));a.poly(pts.slice(0,k+2),null,RAY,1.2,false)}
  if(s===1){a.rect(10,34,140,22,'rgba(150,200,230,0.35)',GE,1);var pts=[[10,45],[40,38],[70,52],[100,38],[130,52],[150,45]];var k=a.p(10,19)*5;var i;for(i=0;i<5;i++){if(k>i)a.line(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],RAY,1.3)}a.text('core',80,66,C.ink,5.4,'center',true)}
  if(s===2){a.poly([[50,70],[110,70],[80,28]],GL,GE,1.2);var k=a.p(20,28);a.arrow(60,86,60,70,RAY,1.2,0);a.line(66,86,66,60,RAY,1.2);a.line(66,60,92,50*0+62-0,RAY,0);a.line(66,60,94,60-0,RAY,1);a.arrow(94,60,126,60,RAY,0,0);a.arrow(94,60,94,60,RAY,0,0);a.line(94,60,94,86,RAY,0);a.text('90° / 180°',80,18,C.fld,6,'center',true)}
  if(s===3){a.rect(10,60,140,22,'#d9c28a',null);var i;for(i=0;i<4;i++){a.al(0.3);a.rect(10,60+i*3,140,2,'rgba(255,100,60,0.4)',null);a.al(1)}a.circ(26,18,5,'#ffc247');a.line(26,18,100,52,RAY,1);a.line(100,52,126,38,RAY,1);a.text('looks like water',120,66,'#2a7be3',5.2,'center',true)}
}});
/* T22 glass slab */
R(I(22),{fig:'Figure 6.27 – Section 6.22',dur:30,caps:[
[0,'A ray enters a parallel glass slab: it bends towards the normal.','கதிர் இணைப்பக்க கண்ணாடிப் பலகையில் நுழைந்து செங்கோட்டை நோக்கி வளையும்.'],
[8,'At the other face it bends away by the same amount.','மறுபக்கம் அதே அளவு செங்கோட்டை விட்டு விலகும்.'],
[16,'Emergent ray ∥ incident ray: only shifted sideways (lateral shift).','வெளிவரும் கதிர் ∥ படுகதிர்: பக்கவாட்டில் நகர்வு மட்டும்.'],
[23,'Lateral shift grows with thickness t and angle i.','நகர்வு தடிமன் t, கோணம் i உடன் அதிகரிக்கும்.']],
draw:function(a){
  a.rect(50,12,56,66,GL,GE,1);var th=0.75,rr=Math.asin(sin(th)/1.5);var t=56;var yA=30;var xA=78;
  var x0=xA-38*sin(th)*0.0;var xi=50,yi=34;var yo=yi+56*Math.tan(rr);var xs=50-30*Math.tan(th)*0,ys=yi-30/Math.tan(th)*0;
  var sx=xi-24,sy=yi-24/Math.tan(th)*0.0*0-24*0 ;a.arrow(xi-24*Math.tan(th)*0-30*sin(th),yi-30*cos(th),xi,yi,RAY,1.2,3.2);N(a,50,10,80);N(a,106,10,80);
  if(a.step>=0){a.line(xi,yi,106,yi+56*Math.tan(rr),C.grn,1.2)}
  if(a.step>=1){var xo=106,yo=yi+56*Math.tan(rr);a.arrow(xo,yo,xo+30*sin(th),yo+30*cos(th),RAY,1.2,3.2);}
  if(a.step>=2){a.line(xi-30*sin(th),yi-30*cos(th),xi-30*sin(th)+ (106+30*sin(th)-xi+30*sin(th))*1,yi-30*cos(th)+ (106+30*sin(th)-xi+30*sin(th))/Math.tan(th)*0+ (106-xi+60*sin(th))*0 + 0,'#8f96a3',0);var yo=yi+56*Math.tan(rr);var ex=106+30*sin(th),ey=yo+30*cos(th);var back=(ey-yi+30*cos(th));var bx=xi-30*sin(th);var by=yi-30*cos(th);
    var sl=cos(th)/sin(th);a.line(bx,by,bx+ (ey-by)*Math.tan(th),ey,'#8f96a3',0.8,[2,2]);a.line(ex,ey,ex,ey,C.ink,0);a.line(bx+(ey-by)*Math.tan(th),ey,ex,ey,C.pos,1.2);a.text('shift',ex-14,ey+6,C.pos,5.4,'center',true)}
  if(a.step===3)a.tag('shift ∝ t · sin(i−r)/cos r',80,87,C.fld,5.4);
}});
/* T23 refraction at single spherical surface */
R(I(23),{fig:'Figure 6.29 – Section 6.23',dur:30,caps:[
[0,'A curved surface separates air (n₁) from glass (n₂). C is the centre of curvature.','வளைந்த பரப்பு காற்று (n₁), கண்ணாடி (n₂) ஐப் பிரிக்கும். C வளைவு மையம்.'],
[8,'A ray from the object O bends at the surface (Snell\'s law).','பொருள் O இலிருந்து கதிர் பரப்பில் வளையும் (ஸ்நெல் விதி).'],
[16,'The rays meet at the image I inside the glass.','கதிர்கள் கண்ணாடிக்குள் பிம்பம் I இல் சந்திக்கும்.'],
[23,'n₂/v − n₁/u = (n₂ − n₁)/R','n₂/v − n₁/u = (n₂ − n₁)/R']],
draw:function(a){
  var xv=70,Rr=30;a.c.save();a.c.fillStyle=GL;a.c.beginPath();a.c.arc(xv+Rr,45,Rr,PI-1.2,PI+1.2);a.c.lineTo(140,45-Rr*sin(1.2));a.c.lineTo(140,45+Rr*sin(1.2));a.c.closePath();a.c.fill();a.c.restore();
  a.c.save();a.c.strokeStyle=GE;a.c.lineWidth=1.3;a.c.beginPath();a.c.arc(xv+Rr,45,Rr,PI-1.0,PI+1.0);a.c.stroke();a.c.restore();ax(a,6,150);a.circ(xv+Rr,45,1.4,C.ink);a.text('C',xv+Rr,52,C.ink,5.2,'center',true);a.circ(xv,45,1.4,C.ink);a.text('P',xv,52,C.ink,5.2,'center',true);
  a.circ(24,45,2.6,C.grn);a.text('O',24,53,C.grn,5.6,'center',true);a.text('n₁',34,22,C.ink,5.4,'center',true);a.text('n₂',112,22,C.ink,5.4,'center',true);
  var hs=[10,-10],iv=130;hs.forEach(function(h){var an=Math.asin(h/Rr);var px=xv+Rr-Rr*cos(an),py=45+h;if(a.step>=1){var k=a.step===1?a.s(1):1;a.line(24,45,px,py,RAY,1);var ex=a.lerp(px,iv,k);a.line(px,py,ex,45+(py-45)*(1-(ex-px)/(iv-px)),C.grn,1)}});
  if(a.step>=2){a.circ(iv,45,2.4,C.pos);a.text('I',iv,53,C.pos,5.6,'center',true)}if(a.step===3)a.tag('n₂/v − n₁/u = (n₂−n₁)/R',80,87,C.fld,5.4);
}});
/* generic lens helper (thin lens at x=80) */
function lens(a,x,conv,h){h=h||30;a.c.save();a.c.strokeStyle=GE;a.c.fillStyle=GL;a.c.lineWidth=1.2;a.c.beginPath();if(conv){a.c.moveTo(x,45-h);a.c.quadraticCurveTo(x+7,45,x,45+h);a.c.quadraticCurveTo(x-7,45,x,45-h)}else{a.c.moveTo(x-4,45-h);a.c.quadraticCurveTo(x+1,45,x-4,45+h);a.c.lineTo(x+4,45+h);a.c.quadraticCurveTo(x-1,45,x+4,45-h);a.c.closePath()}a.c.fill();a.c.stroke();a.c.restore()}
/* T24 focus of lenses */
R(I(24),{fig:'Figures 6.31, 6.32 – Section 6.24',dur:34,caps:[
[0,'Convex lens: parallel rays from the left meet at the secondary focus F₂.','குவி லென்ஸ்: இணைக்கதிர்கள் இரண்டாம் குவியம் F₂ இல் சந்திக்கும்.'],
[8,'Rays from the primary focus F₁ come out parallel.','முதல் குவியம் F₁ இலிருந்து கதிர்கள் இணையாக வெளிவரும்.'],
[16,'Concave lens: parallel rays spread out, as if from F₂ on the same side.','குழி லென்ஸ்: இணைக்கதிர்கள் விரியும்; அதே பக்க F₂ இலிருந்து வருவது போல.'],
[25,'Convex: real focus, f positive.  Concave: virtual focus, f negative.','குவி: மெய்க்குவியம், f நேர்.  குழி: மாயக்குவியம், f எதிர்.']],
draw:function(a){
  ax(a,6,154);var x=80,f=30,i;
  if(a.step===0||a.step===3&&Math.floor(a.t/3.5)%2===0){lens(a,x,true);[-12,-6,6,12].forEach(function(h){a.arrow(14,45+h,x,45+h,RAY,0.9,2.6);a.arrow(x,45+h,x+f,45,C.grn,0.9,0)});a.circ(x+f,45,1.4,C.pos);a.text('F₂',x+f,53,C.pos,5.6,'center',true);a.circ(x-f,45,1.2,C.ink);a.text('F₁',x-f,53,C.ink,5.6,'center',true);if(a.step===3)a.text('f > 0',110,16,C.fld,6,'center',true)}
  if(a.step===1){lens(a,x,true);[-12,-6,6,12].forEach(function(h){a.line(x-f,45,x,45+h*1.0*0+h,RAY,0.9);a.arrow(x,45+h,146,45+h,C.grn,0.9,2.6)});a.circ(x-f,45,1.4,C.pos);a.text('F₁',x-f,53,C.pos,5.6,'center',true)}
  if(a.step===2||a.step===3&&Math.floor(a.t/3.5)%2===1){lens(a,x,false);[-12,-6,6,12].forEach(function(h){a.arrow(14,45+h,x,45+h,RAY,0.9,2.6);var sl=h/f;a.line(x,45+h,146,45+h+sl*(146-x)*1,C.grn,0.9);a.line(x,45+h,x-f,45,'#8f96a3',0.7,[2,2])});a.circ(x-f,45,1.4,C.pos);a.text('F₂',x-f,53,C.pos,5.6,'center',true);if(a.step===3)a.text('f < 0',110,16,C.fld,6,'center',true)}
}});
/* T25 lens maker */
R(I(25),{fig:'Section 6.25',dur:28,caps:[
[0,'A lens has two curved faces with radii R₁ and R₂, made of glass n in air.','லென்சின் இரு வளைவு முகங்கள் ஆரம் R₁, R₂; n கண்ணாடி; காற்றில்.'],
[8,'Thicker curvature (smaller R) → shorter focal length.','அதிக வளைவு (சிறிய R) → குறைந்த குவியத்தூரம்.'],
[16,'Higher n → shorter focal length.','அதிக n → குறைந்த குவியத்தூரம்.'],
[22,'1/f = (n − 1)(1/R₁ − 1/R₂)','1/f = (n − 1)(1/R₁ − 1/R₂)']],
draw:function(a){
  var x=80;ax(a,6,154);var g=a.step===1?a.lerp(0.5,1,a.s(1)):a.step===0?0.6:1;var h=30;var bulge=7*g;a.c.save();a.c.strokeStyle=GE;a.c.fillStyle=GL;a.c.lineWidth=1.2;a.c.beginPath();a.c.moveTo(x,45-h);a.c.quadraticCurveTo(x+bulge*1.6,45,x,45+h);a.c.quadraticCurveTo(x-bulge*1.6,45,x,45-h);a.c.fill();a.c.stroke();a.c.restore();
  var f=a.step===1?a.lerp(46,30,a.s(1)):a.step===2?a.lerp(30,22,a.s(2)):a.step===3?22:46;
  [-10,10].forEach(function(h){a.arrow(14,45+h,x,45+h,RAY,0.9,2.6);a.arrow(x,45+h,x+f,45,C.grn,0.9,0)});a.circ(x+f,45,1.4,C.pos);a.text('f',x+f,53,C.pos,5.6,'center',true);
  a.text('R₁',x-26,18,C.ink,5.6,'center',true);a.text('R₂',x+26,18,C.ink,5.6,'center',true);if(a.step===3)a.tag('1/f = (n−1)(1/R₁ − 1/R₂)',80,87,C.fld,5.6);
}});
/* thin lens ray diagram. lens at x, focal f (+ convex, - concave), object distance U (to the left), height ho */
function lrays(a,x,f,U,ho,p){var vv=1/(1/f+1/U*-1);vv=1/(1/f-1/U);var xo=x-U,xi=x+vv,yt=45-ho,yI=45+(vv/U)*ho,real=vv>0;
  arr(a,xo,45,ho,C.grn);
  function ray(sy,col,n){var k=Math.min(1,Math.max(0,p*3-n));a.line(xo,yt,x,sy,col,0.9);var sl=(yI-sy)/(xi-x);if(real){var xx=x+(xi-x)*k;a.line(x,sy,xx,sy+sl*(xx-x),col,0.9)}else{var xx2=x+52*k;a.line(x,sy,xx2,sy+sl*(xx2-x),col,0.9);if(k>0.9)a.line(x,sy,xi,yI,'#8f96a3',0.8,[2,2])}}
  ray(yt,RAY,0);ray(45,'#d43b8a',1);if(p>0.95)a.arrow(xi,45,xi,yI,C.pos,1.4,3.2);
  return {v:vv,m:vv/U*-1*-1}}
function fpts(a,x,f){a.circ(x-f,45,1.2,C.ink);a.text('F₁',x-f,53,C.ink,5,'center',true);a.circ(x+f,45,1.2,C.ink);a.text('F₂',x+f,53,C.ink,5,'center',true);a.circ(x-2*f,45,1.2,C.ink);a.text('2F₁',x-2*f,53,C.ink,5,'center',true);a.circ(x+2*f,45,1.2,C.ink);a.text('2F₂',x+2*f,53,C.ink,5,'center',true)}
/* T26 lens equation and image formation */
R(I(26),{fig:'Figure 6.34 – Section 6.26',dur:46,caps:[
[0,'Convex lens. Two rays: parallel → through F₂; and the ray through the centre goes straight.','குவி லென்ஸ்: இணை → F₂ வழியே; மையம் வழி கதிர் நேராகச் செல்லும்.'],
[10,'Object beyond 2F₁: image between F₂ and 2F₂, real, inverted, smaller.','பொருள் 2F₁ க்கு அப்பால்: பிம்பம் F₂, 2F₂ இடையே; மெய், தலைகீழ், சிறியது.'],
[19,'Object between F₁ and 2F₁: image beyond 2F₂, real, inverted, bigger.','பொருள் F₁, 2F₁ இடையே: பிம்பம் 2F₂ க்கு அப்பால்; மெய், தலைகீழ், பெரியது.'],
[28,'Object inside F₁: virtual, upright, bigger image (magnifying glass).','பொருள் F₁ க்குள்: மாய, நேர், பெரிய பிம்பம் (உருப்பெருக்கி).'],
[37,'1/v − 1/u = 1/f   (u is negative)','1/v − 1/u = 1/f   (u எதிர்)']],
draw:function(a){
  var x=70,f=20;lens(a,x,true,32);ax(a,4,156);fpts(a,x,f);var U=a.step<=1?55:a.step===2?30:12;var p=a.step===0?a.p(0,9):1;
  if(a.step===4){U=[55,30,12][Math.floor(a.t/3)%3]}
  lrays(a,x,f,U,8,p);
  if(a.step===1)a.tag('real · inverted · smaller',80,87,C.fld,5.8);if(a.step===2)a.tag('real · inverted · bigger',80,87,C.fld,5.8);if(a.step===3)a.tag('virtual · upright · bigger',80,87,C.fld,5.8);if(a.step===4)a.tag('1/v − 1/u = 1/f',80,87,C.fld,6.4);
}});
/* T27 magnification and power */
R(I(27),{fig:'Section 6.27',dur:30,caps:[
[0,'Magnification m = h′/h = v/u (for a lens).','உருப்பெருக்கம் m = h′/h = v/u (லென்சுக்கு).'],
[8,'m negative: inverted.  m positive: upright.','m எதிர்: தலைகீழ்.  m நேர்: நேர்.'],
[16,'Power P = 1/f (f in metres). Unit: dioptre (D).','திறன் P = 1/f (f மீட்டரில்). அலகு: டையாப்டர் (D).'],
[22,'Short f = strong lens. Convex P is +, concave P is −.','குறைந்த f = வலிய லென்ஸ். குவி P +, குழி P −.']],
draw:function(a){
  var x=70,f=20;lens(a,x,true,32);ax(a,4,156);if(a.step<2){var r=lrays(a,x,f,a.step===0?55:12,8,1);a.text('m = '+r.m.toFixed(2),130,14,C.fld,6.4,'center',true)}
  else{var ff=a.step===2?20:12;var ff2=a.step===3?(Math.floor(a.t/2.5)%2?12:30):20;lens(a,x,true,32);[-10,10].forEach(function(h){a.arrow(10,45+h,x,45+h,RAY,0.9,2.6);a.arrow(x,45+h,x+ff2,45,C.grn,0.9,0)});a.circ(x+ff2,45,1.4,C.pos);a.text('f = '+(ff2*0.5).toFixed(0)+' cm',x+ff2+14,40,C.pos,5.6,'left',true);a.tag('P = 1/f = '+(100/(ff2*0.5)).toFixed(1)+' D',90,87,C.fld,6.4)}
}});
/* T28 lenses in contact */
R(I(28),{fig:'Figure 6.37 – Section 6.28',dur:28,caps:[
[0,'Two thin lenses f₁ and f₂ placed in contact.','இரு மெல்லிய லென்சுகள் f₁, f₂ தொடுமாறு.'],
[8,'The first lens makes an image; the second lens treats it as its object.','முதல் லென்ஸ் பிம்பம் தரும்; இரண்டாம் லென்ஸ் அதைப் பொருளாகக் கொள்ளும்.'],
[16,'Together they act as one lens: 1/f = 1/f₁ + 1/f₂','இணைந்து ஒரு லென்ஸாக: 1/f = 1/f₁ + 1/f₂'],
[22,'Powers simply add: P = P₁ + P₂','திறன்கள் கூடும்: P = P₁ + P₂']],
draw:function(a){
  ax(a,4,156);var x=70;lens(a,x-2,true,30);lens(a,x+2,true,30);
  var f=a.step<2?18:12;if(a.step===0){[-10,10].forEach(function(h){a.arrow(10,45+h,x,45+h,RAY,0.9,2.6)})}
  if(a.step===1){[-10,10].forEach(function(h){a.arrow(10,45+h,x,45+h,RAY,0.9,2.6);a.line(x,45+h,x+18,45,'#8f96a3',0.8,[2,2]);a.line(x,45+h,x+16*a.s(1)+0.1,45+h-(h/18)*16*a.s(1)*0.0 -h*(1-0)*a.s(1)*0.0 + (-h/(1))*0.0 + h*(1-a.s(1)*0.55)*0,C.grn,0.9)});a.circ(x+18,45,1.4,C.pos);a.text('I₁',x+18,53,C.pos,5.2,'center',true)}
  if(a.step>=2){[-10,10].forEach(function(h){a.arrow(10,45+h,x,45+h,RAY,0.9,2.6);a.arrow(x,45+h,x+12,45,C.grn,0.9,0)});a.circ(x+12,45,1.4,C.pos);a.text('f',x+12,53,C.pos,5.2,'center',true)}
  a.text('f₁',x-12,18,C.ink,5.4,'center',true);a.text('f₂',x+12,18,C.ink,5.4,'center',true);if(a.step===3)a.tag('P = P₁ + P₂',112,87,C.fld,6.6);if(a.step===2)a.tag('1/f = 1/f₁ + 1/f₂',112,87,C.fld,6);
}});
/* T29 silvered lens */
R(I(29),{fig:'Section 6.29',dur:28,caps:[
[0,'A thin lens with one face silvered (mirror).','ஒரு முகம் வெள்ளிப்பூச்சு (ஆடி) கொண்ட மெல்லிய லென்ஸ்.'],
[8,'Light passes through the lens, reflects, and passes the lens again.','ஒளி லென்ஸ் வழியே சென்று எதிரொளித்து மீண்டும் லென்ஸ் வழியே.'],
[17,'So it acts as lens + mirror + lens.','எனவே லென்ஸ் + ஆடி + லென்ஸ் போலச் செயல்படும்.'],
[22,'1/F = 2/f_lens + 1/f_mirror','1/F = 2/f_லென்ஸ் + 1/f_ஆடி']],
draw:function(a){
  var x=100;ax(a,4,150);a.c.save();a.c.fillStyle=GL;a.c.strokeStyle=GE;a.c.lineWidth=1.2;a.c.beginPath();a.c.moveTo(x-4,15);a.c.quadraticCurveTo(x+10,45,x-4,75);a.c.quadraticCurveTo(x-12,45,x-4,15);a.c.fill();a.c.stroke();a.c.restore();a.c.save();a.c.strokeStyle='#8a98a6';a.c.lineWidth=2.4;a.c.beginPath();a.c.moveTo(x-4,15);a.c.quadraticCurveTo(x+10,45,x-4,75);a.c.stroke();a.c.restore();a.text('silvered',x+14,22,C.ink,5,'left',true);
  var p=a.step===0?0:a.step===1?a.p(8,16):1;[-10,10].forEach(function(h){a.arrow(10,45+h,x-8,45+h,RAY,0.9,2.6);if(p>0){var q=Math.min(1,p*2);a.line(x-8,45+h,x-8-0,45+h,RAY,0);a.line(x-8,45+h,x+0,45+h*0.4,RAY,0.9);if(p>0.5){var k=(p-0.5)*2;a.line(x+0,45+h*0.4,x-8-62*k,45+h*0.4-h*0.4*0+ (-h*0.4)*k*0+ (h*0.4*(-0.0)) + (-h*0.4*(1)) *k*0 + (h*0.0),C.grn,0.9)}}});
  if(a.step===3)a.tag('1/F = 2/f_lens + 1/f_mirror',80,87,C.fld,5.4);
}});
/* T30 prism */
function prism(a,th,A){a.poly([[60,76],[100,76],[80,76-40/ Math.tan(A/2)*0.5*0+ (40/(2*Math.tan(A/2)))]],GL,GE,1.2)}
R(I(30),{fig:'Figure 6.40 – Section 6.30',dur:36,caps:[
[0,'A prism with apex angle A. A ray enters one face.','சிகர கோணம் A உள்ள பட்டகம்; கதிர் ஒரு முகத்தில் நுழையும்.'],
[8,'It bends towards the base at both faces. The total turn is the deviation δ.','இரு முகங்களிலும் அடிப்பக்கம் நோக்கி வளையும். மொத்த திருப்பம் விலகல் கோணம் δ.'],
[17,'Change the angle of incidence: δ first falls, then rises.','படுகோணத்தை மாற்ற: δ முதலில் குறையும், பின் உயரும்.'],
[26,'Minimum deviation: the ray passes symmetrically, parallel to the base.','மீச்சிறு விலகல்: கதிர் சமச்சீராக, அடிப்பக்கத்துக்கு இணையாகச் செல்லும்.'],
[31,'n = sin((A + δm)/2) / sin(A/2)','n = sin((A + δm)/2) / sin(A/2)']],
draw:function(a){
  a.poly([[50,74],[110,74],[80,22]],GL,GE,1.2);a.text('A',80,34,C.ink,5.6,'center',true);a.text('base',80,82,C.ink,5,'center',true);
  var mode=a.step<=1?0:a.step===2?1:2;var inc=a.step===0?0.95:a.step===1?0.95:a.step===2?a.lerp(0.5,1.3,(sin(a.t*0.5)+1)/2):0.0;
  var p1=[66,50],p2=[94,50];if(a.step>=3)p2=[94,50];
  var ra=a.step>=3?[50,52]:a.step===2?[50+ 0,50+ (0.9-inc)*30 -0]:[50,60];var e=a.step>=3?[46,50]:null;
  if(a.step<=2){var yi=a.step===2?50+ (0.9-inc)*22:58;a.arrow(10,yi+ (yi-50)*0 + 8*0 +0,66,50+(yi-50)*0.35*0+ (yi-50)*0.1+0,RAY,1.1,3);var dy=(a.step===2?inc*0+(yi-50):yi-50);a.line(66,50+0,94,50+10,RAY,1.1);a.arrow(94,60,148,80-(a.step===2?(yi-45)*0.5:0),C.grn,1.2,3.4);}
  else{a.arrow(10,64,67,56,RAY,1.1,3);a.line(67,56,93,56,RAY,1.1);a.arrow(93,56,148,76,C.grn,1.2,3.4);a.line(93,56,150,56,'#aaa',0.5,[2,2]);a.text('δm',130,60,C.pos,6,'center',true);a.text('∥ base',80,62,C.org,5,'center',true)}
  if(a.step>=1&&a.step<3){a.text('δ',130,70,C.pos,6.6,'center',true)}
  if(a.step===4)a.tag('n = sin((A+δm)/2)/sin(A/2)',90,87,C.fld,5.4);
}});
/* T31 dispersion */
R(I(31),{fig:'Figure 6.42 – Section 6.31',dur:34,caps:[
[0,'White light is a mixture of colours. It enters a prism.','வெண்ணொளி பல நிறங்களின் கலவை; பட்டகத்தில் நுழையும்.'],
[8,'Each colour has a different n, so each bends by a different amount.','ஒவ்வொரு நிறத்துக்கும் n வேறு; வேறு அளவு வளையும்.'],
[16,'Violet bends most, red bends least: a spectrum (VIBGYOR).','ஊதா அதிகம், சிவப்பு குறைவாக வளையும்: நிறமாலை (VIBGYOR).'],
[24,'Dispersive power ω = (n_v − n_r) / (n_y − 1)','நிறப்பிரிகைத் திறன் ω = (n_v − n_r) / (n_y − 1)']],
draw:function(a){
  a.poly([[56,72],[100,72],[78,26]],GL,GE,1.2);a.arrow(8,56,66,50,'#f0f0f0',2.4,0);a.line(8,56,66,50,'#e8e8e8',2.2);a.line(8,56,66,50,'#999',0.4);
  var cols=['#8b00ff','#4b0082','#0000ff','#00a000','#e8d000','#ff8000','#ff0000'];var k=a.step===0?0:a.step===1?a.s(1):1;
  var i;for(i=0;i<7;i++){var ang=a.lerp(0,1,k)*(i-3)*0.045;var y2=60+ 0;var x1=88,y1=52;var yend=y1+ 14+(3-i)*-6*0*k + (i-3)*-4*k*-1*0+(i-3)*-1* -4*k*0 + 0;var ye=60+(i-3)*6*k*-1*-1;var yy=60+(3-i)*-1*0;var yE=58+(i-3)*5*k*-1*-1*0 + (i-3)*5*k;a.line(88,54,148,70+(3-i)*5*k,a.step===0?'#e8e8e8':cols[i],a.step===0?2.2:1.4)}
  if(a.step>=2){a.text('V',150,92,'#8b00ff',5.5,'center',true);a.text('R',150,64,'#ff0000',5.5,'center',true)}
  if(a.step===3)a.tag('ω = (n_v − n_r)/(n_y − 1)',80,87,C.fld,5.6);
}});
/* T32 scattering */
R(I(32),{fig:'Section 6.32',dur:36,caps:[
[0,'Sunlight passes through air full of tiny molecules.','சூரிய ஒளி சிறு மூலக்கூறுகள் நிறைந்த காற்றில் செல்லும்.'],
[8,'Short wavelengths (blue) scatter much more: ∝ 1/λ⁴. So the sky is blue.','குறுகிய அலைநீளம் (நீலம்) அதிகம் சிதறும்: ∝ 1/λ⁴. எனவே வானம் நீலம்.'],
[17,'At sunset the light travels a long path. Blue is scattered away; red reaches us.','மாலையில் ஒளி நீண்ட பாதை; நீலம் சிதறிவிடும்; சிவப்பு நம்மை அடையும்.'],
[26,'Clouds have big droplets: they scatter all colours, so they look white.','மேகத்தில் பெரிய நீர்த்துளிகள்: எல்லா நிறமும் சிதறும்; வெண்மை.']],
draw:function(a){
  var s=a.step;if(s<=1){a.circ(16,20,8,'#ffc247');a.line(24,24,150,60,'#f4e6a0',2.4);var i;for(i=0;i<9;i++){var x=40+i*12,y=28+i*3.6;var ph=(a.t*1.2+i*0.7)%2;if(s>=1){a.circ(x,y-14-ph*4,1.6,'#2a7be3');a.circ(x,y+14+ph*4,1.6,'#2a7be3');a.al(0.4);a.line(x,y,x+0,y-18,'#2a7be3',0.5);a.al(1)}a.circ(x,y,1.2,'#999')}a.text('eye',140,70,C.ink,5.4,'center',true);if(s===1)a.tag('scatter ∝ 1/λ⁴',90,87,C.fld,6.4)}
  if(s===2){a.rect(0,66,160,24,'#6a7b5a',null);a.circ(20,66,9,'#ff6a2a');a.line(30,66,130,60,'#ff6a2a',2.6);var i;for(i=0;i<6;i++)a.circ(46+i*14,52-i,1.4,'#2a7be3');a.text('blue scattered away',80,30,'#2a7be3',5.6,'center',true);a.text('red reaches us',130,50,'#d33',5.6,'center',true)}
  if(s===3){a.circ(60,36,12,'#fafafa','#ddd',0.6);a.circ(76,30,14,'#fafafa','#ddd',0.6);a.circ(92,36,12,'#fafafa','#ddd',0.6);a.arrow(12,20,44,34,'#f4e6a0',1.4,3);var i;for(i=0;i<5;i++)a.arrow(100,50+i*5,130,56+i*6,['#d33','#e80','#8a2','#2a7be3','#82c'][i],1,2.6);a.text('all colours → white',100,86,C.ink,5.6,'center',true)}
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(7,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI,abs=Math.abs,sqrt=Math.sqrt;
var RAY='#e0892b',GL='rgba(120,180,220,0.3)',GE='#6a9cc0';
function N(a,x,y0,y1){a.line(x,y0,x,y1,C.ink,0.5,[2,2])}
function fringes(a,x,y,w,h,n,ph,col){var i;for(i=0;i<w;i+=0.8){var I=cos(PI*(i/w*n*2-n)+ph);I=I*I;a.rect(x+i,y,0.9,h,'rgba('+(col||'255,170,30')+','+I.toFixed(2)+')',null)}}
function circW(a,cx,cy,r,col,a0,a1,lw){a.c.save();a.c.strokeStyle=col||GE;a.c.lineWidth=lw||0.8;a.c.beginPath();a.c.arc(cx,cy,r,a0,a1);a.c.stroke();a.c.restore()}
/* T01 theories of light */
R(I(1),{fig:'Section 7.1',dur:32,caps:[
[0,'Newton: light is a stream of tiny particles (corpuscles).','நியூட்டன்: ஒளி சிறு துகள்களின் ஓட்டம்.'],
[8,'Huygens: light is a wave.','ஹைகன்ஸ்: ஒளி ஒரு அலை.'],
[16,'Maxwell: light is an electromagnetic wave.','மாக்ஸ்வெல்: ஒளி மின்காந்த அலை.'],
[24,'Einstein: light is photons (packets of energy). Light shows both natures.','ஐன்ஸ்டீன்: ஒளி ஃபோட்டான்கள் (ஆற்றல் பொட்டலங்கள்). ஒளிக்கு இரு தன்மையும் உண்டு.']],
draw:function(a){
  var s=a.step,i;if(s===0){for(i=0;i<8;i++){var x=14+((a.t*20+i*17)%140);a.circ(x,45+sin(i*3)*10,2,C.org)}a.text('particles',80,80,C.ink,6,'center',true)}
  if(s===1){for(i=0;i<5;i++){var r=((a.t*12+i*12)%60)+3;a.c.save();a.c.globalAlpha=1-r/66;circW(a,24,45,r,C.fld,-1,1,1);a.c.restore()}a.text('waves',80,80,C.ink,6,'center',true)}
  if(s===2){var E=[],B=[];for(i=0;i<=60;i++){var x=14+i*2.3;E.push([x,45-18*sin(i*0.3-a.t*2.4)])}a.poly(E,null,C.pos,1.3,false);for(i=0;i<60;i+=3){var x=14+i*2.3,v=sin(i*0.3-a.t*2.4);a.line(x,45,x+v*8,45+v*6,C.fld,0.9)}a.text('E · B',80,80,C.ink,6,'center',true)}
  if(s===3){for(i=0;i<4;i++){var x=14+((a.t*20+i*34)%140);var pts=[];var j;for(j=0;j<=10;j++)pts.push([x-12+j*2.4,45-6*sin(j*1.2)]);a.poly(pts,null,C.fld,1,false);a.circ(x+12,45,2.4,C.org)}a.text('photons: wave + particle',80,80,C.ink,5.8,'center',true)}
}});
/* T02 Huygens principle */
R(I(2),{fig:'Figure 7.2 – Section 7.2',dur:30,caps:[
[0,'A wavefront is a line joining points vibrating in the same phase.','அலைமுகப்பு = ஒரே கட்டத்தில் அதிரும் புள்ளிகளை இணைக்கும் கோடு.'],
[8,'Every point on a wavefront is a source of tiny secondary wavelets.','அலைமுகப்பின் ஒவ்வொரு புள்ளியும் சிறு இரண்டாம் நிலை அலைகளின் மூலம்.'],
[16,'After time t the wavelets have radius vt.','t நேரத்தில் அலைகளின் ஆரம் vt.'],
[23,'A line touching all wavelets is the new wavefront.','அனைத்துக்கும் தொடுகோடு = புதிய அலைமுகப்பு.']],
draw:function(a){
  var x0=50,i;a.line(x0,10,x0,80,C.fld,1.3);var k=a.step===0?0:a.step===1?a.p(8,14):1;var r=24*k;
  if(a.step>=1)for(i=0;i<=7;i++){var y=14+i*9.5;a.circ(x0,y,1.2,C.pos);circW(a,x0,y,Math.max(0.1,r),'#9aa7d8',-PI/2,PI/2,0.7)}
  if(a.step>=3){a.line(x0+24,10,x0+24,80,C.grn,1.6)}if(a.step>=2){a.line(x0,86,x0+24,86,C.org,0.8);a.text('v t',x0+12,82,C.org,5.6,'center',true)}
  a.arrow(100,45,140,45,C.ink,0.6,3);a.text('direction',120,40,C.ink,5.2,'center',true);
}});
/* T03 reflection proof */
R(I(3),{fig:'Figure 7.4 – Section 7.3',dur:34,caps:[
[0,'A plane wavefront AB slants towards a mirror.','சாய்ந்த தள அலைமுகப்பு AB ஆடியை நோக்கி.'],
[9,'Point A touches the mirror first and sends out a wavelet.','A புள்ளி முதலில் ஆடியைத் தொடும்; அலை உருவாகும்.'],
[18,'While B travels to the mirror (B→B′), the wavelet from A grows by the same distance.','B ஆடிக்குச் செல்லும்போது A இன் அலை அதே தூரம் வளரும்.'],
[26,'Triangles are equal: angle i = angle r.','முக்கோணங்கள் சமம்: i = r.']],
draw:function(a){
  a.line(20,70,140,70,'#4a5a6b',1.8);var th=0.6,A=[70,70];var p=a.step===0?a.p(0,6)*0:a.step===1?a.p(9,16)*0.4:a.step===2?0.4+a.p(18,24)*0.6:1;
  var d=a.step===0?-1:0;var B0=[34,24];var Ax=70;var Lb=48;var u=Math.min(1,Math.max(0,p));
  if(a.step===0){a.line(32,28,62,62,C.fld,1.4);a.line(62,62,62,62,C.fld,0);a.arrow(24,16,40,32,C.fld,0.8,2.6)}
  if(a.step>=1){a.line(40,34,70,70,'#9aa7d8',0.8,[2,2]);a.text('A',72,76,C.ink,5.6,'center',true);a.text('B',36,30,C.ink,5.6,'center',true);var r=Math.min(1,p)*34;circW(a,70,70,r,C.pos,PI,PI*2,1);var bx=a.lerp(40,40+34*Math.tan(th)*0+34*0.82,Math.min(1,u)),by=a.lerp(34,70,Math.min(1,u));a.line(70,70,bx,by,C.fld,1.4)}
  if(a.step===3){a.tag('i = r',112,14,C.fld,7)}
}});
/* T04 refraction proof */
R(I(4),{fig:'Figure 7.6 – Section 7.4',dur:34,caps:[
[0,'A plane wavefront meets glass. Speed in air c, in glass v.','தள அலைமுகப்பு கண்ணாடியைச் சந்திக்கும்; காற்றில் c, கண்ணாடியில் v.'],
[9,'The side that enters glass first slows down.','முதலில் கண்ணாடியில் நுழையும் பக்கம் மெதுவாகும்.'],
[18,'So the wavefront turns: the ray bends towards the normal.','எனவே அலைமுகப்பு திரும்பும்; கதிர் செங்கோட்டை நோக்கி வளையும்.'],
[26,'sin i / sin r = c / v = n','sin i / sin r = c / v = n']],
draw:function(a){
  a.rect(10,48,140,40,GL,null);a.line(10,48,150,48,GE,1);var k=a.step===0?0:a.step===1?a.p(9,16):1;
  var xa=a.lerp(60,66,0);var fx0=40,fy0=22;var t=a.step===0?a.p(0,8)*0.3:a.step===1?0.3+a.p(9,16)*0.3:0.6;
  var sx=a.lerp(30,64,t*1.6>1?1:t*1.6);a.line(30,20,60,48,C.fld,1.4);
  if(a.step>=1){var r1=26*Math.min(1,k);circW(a,60,48,r1*0.66,C.pos,0,PI,1);a.line(60,48,60+r1*0.66*0.72,48+r1*0.66*0.7,C.grn,0.8);a.line(26+ (a.step>=2?20:0),16+ (a.step>=2?16:0),60,48,C.fld,1.2)}
  if(a.step>=2){a.line(78,40,92,66,C.grn,1.6);a.text('turned',100,60,C.grn,5.4,'center',true)}
  if(a.step===3)a.tag('sin i / sin r = c / v = n',90,14,C.fld,5.8);
}});
/* T05 interference */
R(I(5),{fig:'Figure 7.8 – Section 7.5',dur:34,caps:[
[0,'Two waves meet at a point.','இரு அலைகள் ஒரு புள்ளியில் சந்திக்கும்.'],
[8,'Crest meets crest: they add up. Bright. Constructive interference.','முகடு + முகடு: கூடும். பிரகாசம். ஆக்கமுறு குறுக்கீட்டு.'],
[17,'Crest meets trough: they cancel. Dark. Destructive interference.','முகடு + அகடு: கழியும். இருள். அழிவுறு குறுக்கீட்டு.'],
[26,'Waves just add (superposition): y = y₁ + y₂','அலைகள் கூடும் (மேல்இணைதல்): y = y₁ + y₂']],
draw:function(a){
  var ph=a.step===1?0:a.step===2?PI:(a.t*0.4);var i,w1=[],w2=[],w3=[];a.line(10,24,150,24,'#cfd8df',0.3);a.line(10,48,150,48,'#cfd8df',0.3);a.line(10,74,150,74,'#cfd8df',0.3);
  for(i=0;i<=80;i++){var x=10+i*1.75;var y1=sin(i*0.4-a.t*2),y2=sin(i*0.4-a.t*2+ph);w1.push([x,24-9*y1]);w2.push([x,48-9*y2]);w3.push([x,74-9*(y1+y2)*0.5*1])}
  a.poly(w1,null,C.pos,1.2,false);a.poly(w2,null,C.fld,1.2,false);a.poly(w3,null,C.org,1.5,false);a.text('1',6,24,C.pos,5,'center',true);a.text('2',6,48,C.fld,5,'center',true);a.text('sum',8,74,C.org,5,'center',true);
  if(a.step===1)a.tag('constructive',112,86,C.grn,6.4);if(a.step===2)a.tag('destructive',112,86,C.pos,6.4);if(a.step===3)a.tag('y = y₁ + y₂',112,86,C.fld,6.4);
}});
/* T06 phase and path difference */
R(I(6),{fig:'Section 7.6',dur:30,caps:[
[0,'Two waves start in phase but travel different paths to point P.','இரு அலைகள் ஒரே கட்டத்தில் தொடங்கி P க்கு வெவ்வேறு பாதைகளில் செல்லும்.'],
[8,'Path difference δ = S₂P − S₁P.','பாதை வேறுபாடு δ = S₂P − S₁P.'],
[16,'Phase difference φ = (2π/λ) δ.','கட்ட வேறுபாடு φ = (2π/λ) δ.'],
[22,'δ = nλ → bright.   δ = (n + ½)λ → dark.','δ = nλ → பிரகாசம்.   δ = (n + ½)λ → இருள்.']],
draw:function(a){
  a.circ(24,32,2.4,C.pos);a.circ(24,58,2.4,C.fld);a.text('S₁',16,32,C.ink,5.4,'center',true);a.text('S₂',16,58,C.ink,5.4,'center',true);a.circ(128,45,2.6,C.org);a.text('P',134,45,C.ink,5.6,'left',true);
  a.line(24,32,128,45,C.pos,1);a.line(24,58,128,45,C.fld,1);
  if(a.step>=1){a.line(24,58,24,58,C.ink,0);var d=26;a.c.save();a.c.setLineDash([2,2]);a.c.strokeStyle=C.org;a.c.lineWidth=0.8;a.c.beginPath();a.c.arc(128,45,H(128-24,45-32),PI*0.93,PI*1.07);a.c.stroke();a.c.restore();a.text('δ',90,66,C.org,7,'center',true)}
  if(a.step>=2)a.text('φ = 2π δ / λ',50,12,C.fld,6.4,'center',true);if(a.step===3)a.tag('δ = nλ bright · (n+½)λ dark',80,87,C.fld,5.4);
  function H(x,y){return Math.sqrt(x*x+y*y)}
}});
/* T07 coherent sources */
R(I(7),{fig:'Section 7.7',dur:28,caps:[
[0,'Coherent sources: same frequency and a constant phase difference.','related மூலங்கள்: ஒரே அதிர்வெண்; நிலையான கட்ட வேறுபாடு.'],
[8,'Two ordinary bulbs are NOT coherent: their phase changes randomly.','இரு சாதாரண பல்புகள் ஒருமைத்தொடர்பு அல்ல: கட்டம் சீரற்று மாறும்.'],
[16,'So no steady fringes appear.','எனவே நிலையான பட்டைகள் இல்லை.'],
[21,'Get coherent light by splitting one source (e.g. double slit).','ஒரு மூலத்தைப் பிரித்து ஒருமைத்தொடர்பு ஒளி பெறலாம் (இரட்டைப் பிளவு).']],
draw:function(a){
  var i,w1=[],w2=[];if(a.step===0||a.step===3){for(i=0;i<=80;i++){var x=10+i*1.75;w1.push([x,30-9*sin(i*0.4-a.t*2)]);w2.push([x,62-9*sin(i*0.4-a.t*2)])}a.poly(w1,null,C.pos,1.2,false);a.poly(w2,null,C.fld,1.2,false);a.text('constant phase difference',80,86,C.fld,5.8,'center',true)}
  else{for(i=0;i<=80;i++){var x=10+i*1.75;w1.push([x,30-9*sin(i*0.4-a.t*2)]);var jump=Math.floor(a.t*1.5+i/20);w2.push([x,62-9*sin(i*0.4-a.t*2+jump*2.1)])}a.poly(w1,null,C.pos,1.2,false);a.poly(w2,null,C.fld,1.2,false);a.text('random phase jumps',80,86,C.pos,5.8,'center',true);a.text('bulb 1',134,30,C.ink,5,'center',true);a.text('bulb 2',134,62,C.ink,5,'center',true);if(a.step===2){fringes(a,60,76,0,0,0,0)}}
}});
/* T08 double slit as coherent */
R(I(8),{fig:'Figure 7.11 – Section 7.8',dur:28,caps:[
[0,'One narrow slit S lights up two slits S₁ and S₂.','ஒரு குறுகிய பிளவு S இரு பிளவுகள் S₁, S₂ ஐ ஒளிரச் செய்யும்.'],
[8,'The same wavefront reaches both slits: they vibrate in step.','ஒரே அலைமுகப்பு இரண்டையும் அடையும்: ஒன்றாக அதிரும்.'],
[16,'S₁ and S₂ become two coherent sources.','S₁, S₂ இரு ஒருமைத்தொடர்பு மூலங்கள்.']],
draw:function(a){
  a.rect(34,10,3,28,'#444',null);a.rect(34,52,3,28,'#444',null);a.rect(34,40,3,10,'#444',null);a.circ(12,45,3,'#ffc247');a.rect(60,10,3,24,'#444',null);a.rect(60,40,3,6,'#444',null);a.rect(60,52,3,28,'#444',null);a.rect(60,34,3,6,'#444',null);
  a.text('S',35,6,C.ink,5.6,'center',true);a.text('S₁',68,34,C.ink,5.4,'left',true);a.text('S₂',68,52,C.ink,5.4,'left',true);var i;
  var s=a.t*14;for(i=0;i<4;i++){var r=((s+i*14)%60);if(a.step>=0)circW(a,36,45,r,'#9aa7d8',-0.8,0.8,0.7)}
  if(a.step>=1){for(i=0;i<4;i++){var r=((s+i*14)%50);circW(a,62,37,r,C.pos,-1.4,1.4,0.7);circW(a,62,49,r,C.fld,-1.4,1.4,0.7)}}
}});
/* T09 YDSE */
R(I(9),{fig:'Figure 7.12 – Section 7.9',dur:38,caps:[
[0,'Young\'s double slit: two slits S₁, S₂ a distance d apart; screen at D.','யங் இரட்டைப் பிளவு: S₁, S₂ இடைவெளி d; திரை தொலைவு D.'],
[9,'Light from both slits overlaps on the screen.','இரு பிளவுகளின் ஒளி திரையில் ஒன்றுசேரும்.'],
[18,'Where path difference = nλ: bright fringe. Where (n+½)λ: dark fringe.','பாதை வேறுபாடு nλ: பிரகாசப் பட்டை. (n+½)λ: இருள் பட்டை.'],
[28,'Alternate bright and dark fringes, equally spaced.','மாறி மாறி பிரகாச, இருள் பட்டைகள்; சம இடைவெளி.']],
draw:function(a){
  a.rect(34,10,3,24,'#444',null);a.rect(34,40,3,6,'#444',null);a.rect(34,52,3,28,'#444',null);a.text('S₁',28,37,C.ink,5.2,'center',true);a.text('S₂',28,49,C.ink,5.2,'center',true);a.line(34,43,34,43,C.ink,0);
  a.line(36,37,36,37,C.ink,0);a.rect(120,8,4,74,'#eee','#999',0.5);var i;var wl=7;
  if(a.step>=1){var k=a.step===1?a.s(1):1;for(i=-3;i<=3;i++){var y=45+i*9;a.line(37,37,120,y,'rgba(224,70,70,'+0.5*k+')',0.5);a.line(37,49,120,y,'rgba(70,70,224,'+0.5*k+')',0.5)}}
  if(a.step>=2){fringes(a,0,0,0,0,0,0);var j;for(j=0;j<74;j+=0.8){var yy=8+j;var I=cos(PI*(yy-45)/9);I*=I;a.rect(124,yy,12,0.9,'rgba(255,190,40,'+I.toFixed(2)+')',null)}a.text('bright',146,45,C.org,5,'center',true);a.text('dark',146,54,C.ink,5,'center',true)}
  a.text('d',20,43,C.ink,5.4,'center',true);a.line(80,86,120,86,C.ink,0.5);a.line(37,86,80,86,C.ink,0.5);a.text('D',80,82,C.ink,5.4,'center',true);if(a.step===3)a.tag('β = λ D / d',60,12,C.fld,6.6);
}});
/* T10 fringe width and intensity */
R(I(10),{fig:'Figure 7.14 – Section 7.10',dur:34,caps:[
[0,'Fringe width β = distance between two neighbouring bright fringes.','பட்டை அகலம் β = அடுத்தடுத்த இரு பிரகாசப் பட்டைகளுக்கிடையே தூரம்.'],
[9,'β = λ D / d','β = λ D / d'],
[16,'Bigger λ or D: wider fringes. Bigger d: narrower fringes.','λ அல்லது D அதிகம்: பட்டை அகலம் அதிகம். d அதிகம்: அகலம் குறைவு.'],
[26,'Intensity: I = 4 I₀ cos²(φ/2). Bright = 4I₀, dark = 0.','செறிவு: I = 4I₀ cos²(φ/2). பிரகாசம் = 4I₀, இருள் = 0.']],
draw:function(a){
  var w=a.step<2?1:a.step===2?(1+0.6*sin(a.t*0.8)):1;var bw=18*w;var i;for(i=0;i<76;i+=0.8){var I=cos(PI*(i-38)/bw);I*=I;a.rect(14,8+i,40,0.9,'rgba(255,190,40,'+I.toFixed(2)+')',null)}
  a.line(14,8,14,84,C.ink,0.3);
  if(a.step>=0){var y1=46,y2=46+bw;a.line(60,y1,60,y2,C.org,1);a.line(58,y1,62,y1,C.org,1);a.line(58,y2,62,y2,C.org,1);a.text('β',68,46+bw/2,C.org,6.4,'left',true)}
  if(a.step===3){var pts=[];for(i=0;i<=80;i++){var yy=8+i*0.95;var I=cos(PI*(yy-46)/18);pts.push([80+I*I*50,yy])}a.poly(pts,null,C.fld,1.3,false);a.text('I',130,10,C.fld,5.6,'center',true);a.tag('I = 4I₀cos²(φ/2)',112,87,C.fld,5.6)}
  if(a.step===1)a.tag('β = λD/d',90,50,C.fld,7);
}});
/* T11 white light */
R(I(11),{fig:'Section 7.11',dur:28,caps:[
[0,'With white light each colour makes its own fringes. Wider for red, narrower for violet.','வெண்ணொளியில் ஒவ்வொரு நிறமும் தன் பட்டையை உருவாக்கும்: சிவப்புக்கு அகலம், ஊதாவுக்கு குறைவு.'],
[9,'At the centre all colours are bright: a white central fringe.','மையத்தில் எல்லா நிறமும் பிரகாசம்: வெண் மையப் பட்டை.'],
[17,'Away from the centre the fringes are coloured and then blur to white.','மையத்திலிருந்து விலக: நிறப்பட்டைகள்; பின் மங்கி வெண்மை.']],
draw:function(a){
  var cols=[[148,0,211,0.45],[0,0,255,0.5],[0,160,0,0.65],[240,210,0,0.75],[255,0,0,0.9]];var y;for(y=0;y<76;y++){var yy=y-38;var r=0,g=0,b=0;cols.forEach(function(c){var I=cos(PI*yy/(14*c[3]));I*=I;r+=c[0]*I;g+=c[1]*I;b+=c[2]*I});var sc=1/1.5;r=Math.min(255,r*sc*1.1);g=Math.min(255,g*sc*1.1);b=Math.min(255,b*sc*1.1);a.rect(40,8+y,50,1.05,'rgb('+(r|0)+','+(g|0)+','+(b|0)+')',null)}
  if(a.step>=1)a.text('white centre',115,46,C.ink,5.6,'center',true);if(a.step>=2){a.text('coloured',115,24,C.ink,5.4,'center',true);a.text('coloured',115,68,C.ink,5.4,'center',true)}
}});
/* T12 thin film */
R(I(12),{fig:'Figure 7.17 – Section 7.12',dur:36,caps:[
[0,'A thin film (soap bubble or oil on water) in light.','மெல்லிய படலம் (சோப்புக் குமிழி, நீரில் எண்ணெய்) ஒளியில்.'],
[9,'Light reflects from the top surface and the bottom surface.','ஒளி மேல், கீழ் பரப்புகளிலிருந்து எதிரொளிக்கும்.'],
[18,'The two reflected rays interfere. The extra path is 2 n t.','இரு எதிரொளிப்புக் கதிர்கள் குறுக்கிடும். கூடுதல் பாதை 2nt.'],
[27,'Different thickness → different colours (rainbow colours on bubbles).','வேறு தடிமன் → வேறு நிறங்கள் (குமிழியில் வானவில் நிறங்கள்).']],
draw:function(a){
  a.rect(30,40,100,14,'rgba(190,230,250,0.6)',GE,0.8);a.text('film  n',140,47,C.ink,5.2,'left',true);a.line(30,40,130,40,GE,1);var x=64;
  a.arrow(40,6,x,40,RAY,1,3);if(a.step>=1){a.arrow(x,40,x+24,6,C.grn,1,3);a.line(x,40,x+14,54,RAY,1);a.arrow(x+14,54,x+30,40,'#d43b8a',1,0);a.line(x+30,40,x+42,10,'#d43b8a',1);a.arrow(x+42,10,x+44,6,'#d43b8a',0.5,2.6);a.text('1',x+27,16,C.grn,5.2,'center',true);a.text('2',x+46,18,'#d43b8a',5.2,'center',true)}
  if(a.step>=2){a.line(x+14,54,x+14,40,C.org,0.8);a.text('t',x+10,50,C.org,5.4,'center',true);a.tag('path diff = 2 n t',80,87,C.fld,6)}
  if(a.step>=3){var i;for(i=0;i<100;i++){var th=0.6+i/100*1.4;var hue=(i*3.6)%360;a.rect(30+i,66,1.1,8,'hsl('+hue+',80%,55%)',null)}a.text('colours',80,80,C.ink,5.4,'center',true)}
}});
/* T13 Fresnel & Fraunhofer */
R(I(13),{fig:'Figure 7.18 – Section 7.13',dur:30,caps:[
[0,'Diffraction: light bends around the edges of an obstacle or slit.','விளிம்பு விளைவு: தடை அல்லது பிளவின் ஓரங்களில் ஒளி வளையும்.'],
[8,'Fresnel: source and screen are near the slit. Wavefronts are curved.','ஃபிரெனல்: மூலம், திரை பிளவுக்கு அருகில்; வளைந்த அலைமுகப்பு.'],
[16,'Fraunhofer: both are far away (or use lenses). Wavefronts are plane.','ஃபிரானோஃபர்: இரண்டும் தொலைவில் (அல்லது லென்சு); தள அலைமுகப்பு.']],
draw:function(a){
  var s=a.step;a.rect(70,8,3,32,'#444',null);a.rect(70,50,3,32,'#444',null);var i;
  if(s<=1){a.circ(20,45,3,'#ffc247');for(i=0;i<3;i++){var r=40+i*8+((a.t*8)%8);circW(a,20,45,r-0,C.fld,-0.4,0.4,0.7)}for(i=0;i<3;i++){circW(a,72,45,((a.t*8+i*8)%30)+2,C.pos,-1.3,1.3,0.7)}a.rect(130,8,3,74,'#ddd',null);a.text('near',20,70,C.ink,5.4,'center',true)}
  else{for(i=0;i<5;i++){var x=20+((a.t*8+i*8)%48);a.line(x,10,x,80,C.fld,0.7)}for(i=0;i<3;i++)circW(a,72,45,((a.t*8+i*8)%40)+2,C.pos,-1.3,1.3,0.7);a.rect(145,8,3,74,'#ddd',null);a.text('far / lenses',20,86,C.ink,5.4,'left',true)}
}});
/* T14 single slit */
R(I(14),{fig:'Figure 7.19 – Section 7.14',dur:36,caps:[
[0,'Parallel light falls on a single slit of width a.','இணை ஒளி அகலம் a உள்ள ஒரு பிளவில் விழும்.'],
[9,'Each point in the slit is a source of wavelets.','பிளவின் ஒவ்வொரு புள்ளியும் அலைமூலம்.'],
[18,'On the screen: a wide bright centre with weaker bright fringes on both sides.','திரையில்: அகன்ற பிரகாச மையம்; இருபுறமும் மங்கிய பிரகாசப் பட்டைகள்.'],
[27,'Dark fringes where a sin θ = nλ.','a sinθ = nλ இடங்களில் இருள் பட்டைகள்.']],
draw:function(a){
  a.rect(50,8,3,32,'#444',null);a.rect(50,50,3,32,'#444',null);var i;for(i=0;i<5;i++){var x=14+((a.t*6+i*8)%34);a.line(x,10,x,80,C.fld,0.6)}
  a.line(46,40,46,50,C.org,0.8);a.text('a',44,45,C.org,5.4,'right',true);
  if(a.step>=1){for(i=0;i<3;i++){circW(a,53,45,((a.t*8+i*8)%40)+2,C.pos,-1.3,1.3,0.7)}}
  a.rect(116,8,3,74,'#eee','#999',0.4);
  if(a.step>=2){var j,pts=[];for(j=0;j<74;j+=0.8){var yy=j-37;var z=yy/9*PI*0.0+ yy*0.09;var I=z===0?1:Math.pow(sin(z)/z,2);a.rect(120,8+j,14,0.9,'rgba(255,190,40,'+Math.min(1,I*1.1).toFixed(2)+')',null);pts.push([138+I*20,8+j])}a.poly(pts,null,C.fld,1.1,false)}
  if(a.step===3)a.tag('a sinθ = nλ (dark)',80,87,C.fld,6);
}});
/* T15 first minimum */
R(I(15),{fig:'Figure 7.20 – Section 7.15',dur:34,caps:[
[0,'Split the slit into two halves. Take a ray from the top of each half.','பிளவை இரு பாதியாகப் பிரிக்க; ஒவ்வொரு பாதியிலும் மேல் கதிர்.'],
[9,'At angle θ the path difference between them is (a/2) sinθ.','θ கோணத்தில் அவற்றின் பாதை வேறுபாடு (a/2) sinθ.'],
[18,'If (a/2) sinθ = λ/2 the two cancel. And so does every such pair.','(a/2) sinθ = λ/2 ஆயின் அவை கழியும்; அனைத்து ஜோடிகளும் கழியும்.'],
[26,'First minimum: a sinθ = λ','முதல் இருள்: a sinθ = λ']],
draw:function(a){
  a.rect(40,8,3,30,'#444',null);a.rect(40,56,3,26,'#444',null);var th=0.35;[[38,'#e0892b'],[47,'#2a7be3'],[56,'#e0892b']].forEach(function(r,i){});
  a.line(30,38,40,38,C.org,0.6);a.line(30,56,40,56,C.org,0.6);a.line(30,38,30,56,C.org,0.8);a.text('a',24,47,C.org,5.6,'center',true);
  var ys=[38,47];ys.forEach(function(y,i){a.arrow(10,y,40,y,RAY,0.9,2.6);a.line(40,y,120,y+80*Math.tan(th),i?'#2a7be3':'#e0892b',0.9)});
  if(a.step>=1){a.line(40,47,46,47,C.ink,0);var dd=9*sin(th);a.line(40,38,40,47,C.pos,1.4);a.text('a/2',36,42,C.pos,5,'right',true);a.line(40,47,60,47+20*Math.tan(th),'#aaa',0)}
  if(a.step>=2)a.text('λ/2',80,30,C.org,6,'center',true);if(a.step===3)a.tag('a sinθ = λ',80,87,C.fld,7);
}});
/* T16 Fresnel distance */
R(I(16),{fig:'Section 7.16',dur:26,caps:[
[0,'Light spreads out after a slit of width a by angle θ ≈ λ/a.','பிளவுக்குப் பின் ஒளி θ ≈ λ/a கோணத்தில் பரவும்.'],
[9,'Spread after distance z: about z λ / a.','z தூரத்தில் பரவல்: ≈ zλ/a.'],
[17,'Fresnel distance: where spread = slit width: z_F = a² / λ. Beyond this, diffraction dominates.','ஃபிரெனல் தூரம்: பரவல் = பிளவு அகலம்: z_F = a²/λ. அதற்கு அப்பால் விளிம்புவிளைவு மேலோங்கும்.']],
draw:function(a){
  a.rect(40,8,3,32,'#444',null);a.rect(40,50,3,32,'#444',null);var i;a.line(10,40,40,40,C.fld,0.8);a.line(10,50,40,50,C.fld,0.8);
  a.line(43,40,43+80,40-80*0.0,C.fld,0.8);a.line(43,50,43+80,50,C.fld,0.8);
  if(a.step>=0){var k=a.step===0?a.s(0):1;a.line(43,40,43+95*k,40-26*k,C.pos,1);a.line(43,50,43+95*k,50+26*k,C.pos,1)}
  if(a.step>=2){a.line(100,8,100,82,C.org,0.8,[2,2]);a.text('z_F',100,86,C.org,6,'center',true);a.tag('z_F = a² / λ',112,12,C.fld,6.4)}
}});
/* T17 grating */
R(I(17),{fig:'Figure 7.23 – Section 7.17',dur:36,caps:[
[0,'A diffraction grating has thousands of narrow slits per cm.','விளிம்புவிளைவுக் கீற்றணியில் ஒரு செ.மீ.க்கு ஆயிரக்கணக்கான பிளவுகள்.'],
[9,'Light from neighbouring slits has a path difference d sinθ.','அடுத்தடுத்த பிளவுகளின் பாதை வேறுபாடு d sinθ.'],
[18,'Bright (maximum) when d sinθ = nλ: n = 0, 1, 2 …  sharp, bright lines.','d sinθ = nλ ஆகும்போது பிரகாசம்: n = 0, 1, 2 …; கூர்மையான கோடுகள்.'],
[27,'White light: each order is a spectrum; violet nearest the centre.','வெண்ணொளி: ஒவ்வொரு வரிசையும் நிறமாலை; ஊதா மையத்துக்கு அருகில்.']],
draw:function(a){
  var i;for(i=0;i<9;i++)a.rect(44,12+i*8.5,2,5,'#444',null);for(i=0;i<5;i++)a.arrow(8,26+i*8,44,26+i*8,RAY,0.7,2.2);a.text('d',50,43,C.org,5.4,'left',true);
  a.rect(130,8,3,74,'#eee','#999',0.4);var th=[0,0.42,-0.42,0.8,-0.8];
  if(a.step>=1){[0,1,2].forEach(function(n){var t=n===0?0:n===1?0.42:-0.42;a.line(46,46,130,46+84*Math.tan(t)*0.5,'rgba(224,137,43,0.7)',0.8)});a.line(40,42,48,42,C.pos,0.5)}
  if(a.step>=2){[0,1,-1].forEach(function(n){var y=46+n*30;a.circ(131,y,3,'rgba(255,170,30,0.9)');a.text('n='+n,146,y,C.ink,5,'center',true)})}
  if(a.step===3){[1,-1].forEach(function(n){var j;for(j=0;j<8;j++){a.rect(130,46+n*(22+j*2.2)-1,3,2.2,'hsl('+(280-j*40)+',85%,52%)',null)}})}
  if(a.step===2)a.tag('d sinθ = nλ',70,87,C.fld,6.6);
}});
/* T18 interference vs diffraction */
R(I(18),{fig:'Section 7.18',dur:30,caps:[
[0,'Interference: two (or few) coherent sources add.','குறுக்கீட்டு: இரு (சில) ஒருமைத்தொடர்பு மூலங்கள் கூடுகின்றன.'],
[8,'Fringes equally spaced. All bright fringes have equal intensity.','பட்டைகள் சம இடைவெளி; அனைத்து பிரகாசப் பட்டைகளும் சம செறிவு.'],
[16,'Diffraction: many points of one wavefront add.','விளிம்புவிளைவு: ஒரே அலைமுகப்பின் பல புள்ளிகள் கூடுகின்றன.'],
[22,'Centre is widest and brightest; other fringes get weaker.','மையம் அகலமும் பிரகாசமும்; மற்ற பட்டைகள் மங்கும்.']],
draw:function(a){
  var s=a.step;var i,pts=[];a.line(14,70,146,70,C.ink,0.4);
  if(s<=1){for(i=0;i<=120;i++){var x=14+i*1.1;var I=Math.pow(cos(PI*(i-60)/16),2);pts.push([x,70-I*40])}a.poly(pts,null,C.fld,1.5,false);a.text('interference',80,12,C.fld,6.4,'center',true)}
  else{for(i=0;i<=120;i++){var x=14+i*1.1;var z=(i-60)*0.17;var I=z===0?1:Math.pow(sin(z)/z,2);pts.push([x,70-I*40])}a.poly(pts,null,C.pos,1.5,false);a.text('diffraction',80,12,C.pos,6.4,'center',true)}
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(7,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI,abs=Math.abs;
var RAY='#e0892b',GL='rgba(120,180,220,0.3)',GE='#6a9cc0';
function circW(a,cx,cy,r,col,a0,a1,lw){a.c.save();a.c.strokeStyle=col||GE;a.c.lineWidth=lw||0.8;a.c.beginPath();a.c.arc(cx,cy,r,a0,a1);a.c.stroke();a.c.restore()}
function lens(a,x,h){h=h||26;a.c.save();a.c.strokeStyle=GE;a.c.fillStyle=GL;a.c.lineWidth=1.2;a.c.beginPath();a.c.moveTo(x,45-h);a.c.quadraticCurveTo(x+7,45,x,45+h);a.c.quadraticCurveTo(x-7,45,x,45-h);a.c.fill();a.c.stroke();a.c.restore()}
function eye(a,x,y){a.c.save();a.c.beginPath();a.c.ellipse(x,y,8,5,0,0,PI*2);a.c.fillStyle='#fff';a.c.fill();a.c.strokeStyle=C.ink;a.c.lineWidth=0.7;a.c.stroke();a.c.restore();a.circ(x,y,2.4,'#3a7bd5')}
/* T19 grating wavelength experiment */
R(I(19),{fig:'Figure 7.25 – Section 7.19',dur:32,caps:[
[0,'Set a spectrometer with a grating (N lines per metre) in the path of monochromatic light.','ஒரே நிற ஒளியின் பாதையில் கீற்றணியை (மீட்டருக்கு N கோடுகள்) வைக்க.'],
[9,'Rotate the telescope to the first order on the left and the right.','தொலைநோக்கியை இடப்பக்க, வலப்பக்க முதல் வரிசைக்குத் திருப்புக.'],
[18,'Read the angle θ between the two positions; half of it gives θ for one side.','இரு நிலைகளுக்கிடையே கோணம் அளக்க; அதன் பாதி θ.'],
[25,'λ = sin θ / (n N)','λ = sin θ / (n N)']],
draw:function(a){
  var cx=80,cy=48;a.circ(cx,cy,3,'#bbb','#777',0.8);a.line(cx-3,cy-8,cx+3,cy-8,C.ink,1.4);a.rect(6,44,22,8,'#ddd','#888',0.6);a.text('collimator',17,58,C.ink,4.6,'center',true);a.arrow(28,48,cx-6,48,RAY,1,3);
  a.rect(cx-1,cy-10,2,20,GL,GE,0.5);a.text('grating',cx,cy-13,C.ink,4.6,'center',true);
  var th=a.step===0?0:a.step===1?a.lerp(0.0,0.5,a.p(9,13)):0.5;var th2=a.step===1&&a.t>13?a.lerp(0.5,-0.5,a.p(13,17)):a.step>=2?-0.5:th;
  var ang=a.step===1?(a.t<13?a.lerp(0,0.5,a.p(9,13)):a.lerp(0.5,-0.5,a.p(13,17))):a.step===0?0:(a.step===2?-0.5:0.5);
  if(a.step>=0){a.c.save();a.c.translate(cx,cy);a.c.rotate(ang);a.rect(36,-3,26,6,'#ddd','#888',0.6);a.c.restore();a.text('telescope',cx+28*cos(ang),cy+28*sin(ang)+10,C.ink,4.6,'center',true)}
  if(a.step>=2){a.c.save();a.c.strokeStyle=C.org;a.c.lineWidth=0.7;a.c.beginPath();a.c.arc(cx,cy,24,-0.5,0.5);a.c.stroke();a.c.restore();a.text('θ',cx+32,cy-3,C.org,6,'center',true);a.line(cx,cy,cx+50*cos(0.5),cy+50*sin(0.5),'#8f96a3',0.5,[2,2]);a.line(cx,cy,cx+50*cos(-0.5),cy+50*sin(-0.5),'#8f96a3',0.5,[2,2])}
  if(a.step===3)a.tag('λ = sinθ / (nN)',100,87,C.fld,6.4);
}});
/* T20 wavelengths of colours */
R(I(20),{fig:'Section 7.20',dur:30,caps:[
[0,'Use white light and a grating: each colour appears at its own angle.','வெண்ணொளி, கீற்றணி: ஒவ்வொரு நிறமும் தன் கோணத்தில்.'],
[9,'Longer wavelength → larger angle. Red is deviated most, violet least.','நீண்ட அலைநீளம் → பெரிய கோணம். சிவப்பு அதிகம், ஊதா குறைவாக விலகும்.'],
[18,'Measure θ for each colour and use λ = d sinθ.','ஒவ்வொரு நிறத்துக்கும் θ அளந்து λ = d sinθ பயன்படுத்துக.'],
[24,'Violet ≈ 400 nm … Red ≈ 700 nm','ஊதா ≈ 400 nm … சிவப்பு ≈ 700 nm']],
draw:function(a){
  var cx=30,cy=45;a.rect(28,30,2,30,GL,GE,0.5);a.arrow(6,45,28,45,'#eee',2,0);a.line(6,45,28,45,'#e8e8e8',2);a.line(6,45,28,45,'#999',0.4);
  var cols=[['#8b00ff',0.28,'400'],['#0000ff',0.34,'450'],['#00a000',0.42,'550'],['#e8d000',0.48,'580'],['#ff8000',0.52,'620'],['#ff0000',0.6,'700']];
  var k=a.step===0?a.s(0):1;cols.forEach(function(c,i){var t=c[1]*k;a.line(30,45,30+100*cos(t),45-100*sin(t),c[0],1.2);if(a.step>=1)a.line(30,45,30+100*cos(t),45+100*sin(t)*1,c[0],0.6)});
  if(a.step>=2){cols.forEach(function(c,i){var t=c[1];a.text(c[2]+'',30+104*cos(t)*0.99-4,45-100*sin(t)*0.99-2,c[0],4.8,'center',true)});a.tag('λ = d sinθ',100,87,C.fld,6.4)}
}});
/* T21 resolution */
R(I(21),{fig:'Section 7.21',dur:34,caps:[
[0,'Two close stars make two diffraction patterns.','நெருக்கமான இரு விண்மீன்கள் இரு விளிம்புவிளைவு வடிவங்களை உருவாக்கும்.'],
[9,'When the patterns overlap too much, we see one blur: not resolved.','வடிவங்கள் அதிகம் ஒன்றினால் ஒரே மங்கல்: பிரித்தறிய இயலாது.'],
[18,'Rayleigh: just resolved when the centre of one falls on the first dark ring of the other.','ரேலே: ஒன்றின் மையம் மற்றதன் முதல் இருள் வளையத்தில் விழும்போது பிரித்தறியலாம்.'],
[26,'Smallest angle: θ = 1.22 λ / D. Bigger lens (D) → better resolution.','சிறு கோணம்: θ = 1.22 λ / D. பெரிய லென்சு (D) → நல்ல பிரித்தறிவு.']],
draw:function(a){
  var sep=a.step===0?24:a.step===1?a.lerp(24,5,a.p(9,16)):a.step===2?13:13;if(a.step===3)sep=13;var i;var p1=[],p2=[],ps=[];
  for(i=0;i<=120;i++){var x=20+i*1.0;var z1=(x-80+sep/2)*0.35,z2=(x-80-sep/2)*0.35;var I1=z1===0?1:Math.pow(sin(z1)/z1,2),I2=z2===0?1:Math.pow(sin(z2)/z2,2);p1.push([x,76-I1*40]);p2.push([x,76-I2*40]);ps.push([x,76-(I1+I2)*38])}
  a.line(20,76,140,76,C.ink,0.4);a.poly(p1,null,'rgba(224,58,58,0.45)',0.8,false);a.poly(p2,null,'rgba(42,123,227,0.45)',0.8,false);a.poly(ps,null,C.fld,1.6,false);
  a.text(sep>=12?'resolved':'one blur',80,10,sep>=12?C.grn:C.pos,6.6,'center',true);if(a.step===3)a.tag('θ = 1.22 λ / D',80,87,C.fld,6.6);
}});
/* T22 plane polarised light */
R(I(22),{fig:'Figure 7.30 – Section 7.22',dur:30,caps:[
[0,'Light is a transverse wave: the electric field vibrates in all directions ⟂ to travel (unpolarised).','ஒளி குறுக்கலை: E எல்லா திசையிலும் (செங்குத்தாக) அதிரும் (முனைவுறாத).'],
[9,'A polariser lets only one direction through.','முனைவாக்கி ஒரு திசையை மட்டுமே அனுமதிக்கும்.'],
[18,'Now the light vibrates in a single plane: plane polarised.','இப்போது ஒளி ஒரே தளத்தில் அதிரும்: தள முனைவுற்ற ஒளி.'],
[24,'Only transverse waves can be polarised. Sound cannot.','குறுக்கலைகளையே முனைவாக்கலாம்; ஒலியை முடியாது.']],
draw:function(a){
  var i;function vib(x,ang,col){a.line(x,45-12*sin(ang),x,45+12*sin(ang),col,0.9);a.line(x,45-12*cos(ang)*0,x,45,col,0)}
  a.line(8,45,152,45,C.ink,0.4);var ang=[0,0.5,1.0,1.5,2.0,2.6];
  for(i=0;i<5;i++){var x=14+i*12;var on=a.step===0||x<62;ang.forEach(function(g){a.al(0.7);a.c.save();a.c.translate(x,45);a.c.rotate(g);a.line(0,-10,0,10,C.pos,0.6);a.c.restore();a.al(1)})}
  if(a.step>=1){a.rect(74,16,3,58,GL,GE,0.8);for(i=0;i<8;i++)a.line(75.5,20+i*7,75.5,22+i*7,C.ink,0.6);a.text('polariser',76,82,C.ink,5,'center',true)}
  for(i=0;i<5;i++){var x=88+i*12;if(a.step>=2){a.line(x,45-12,x,45+12,C.fld,1.2)}}
}});
/* T23 polarisation techniques */
R(I(23),{fig:'Section 7.23',dur:26,caps:[
[0,'Four ways to get polarised light:','முனைவுற்ற ஒளியைப் பெற நான்கு வழிகள்:'],
[6,'1. Selective absorption (Polaroid)','1. தேர்ந்தெடுத்து உட்கவர்தல் (போலராய்டு)'],
[12,'2. Reflection (at the Brewster angle)','2. எதிரொளிப்பு (ப்ரூஸ்டர் கோணத்தில்)'],
[17,'3. Double refraction (calcite)','3. இரட்டை ஒளிவிலகல் (கால்சைட்)'],
[22,'4. Scattering (blue sky)','4. சிதறல் (நீல வானம்)']],
draw:function(a){
  var n=a.step;var items=['Polaroid','Reflection','Calcite','Scattering'];var i;for(i=0;i<4;i++){var x=10+i*38;a.rect(x,28,34,34,n>=i+1?'rgba(106,156,192,0.3)':'#f0f3f6',n===i+1?C.fld:'#c9d2da',n===i+1?1.6:0.6,3);a.text(items[i],x+17,76,n===i+1?C.fld:C.grey,5,'center',true);a.text(String(i+1),x+17,48,n===i+1?C.fld:C.grey,12,'center',true)}
}});
/* T24 selective absorption */
R(I(24),{fig:'Figure 7.31 – Section 7.24',dur:34,caps:[
[0,'A Polaroid has long molecules in one direction. It passes E along its axis.','போலராய்டில் நீண்ட மூலக்கூறுகள் ஒரே திசையில்; அச்சு வழி E ஐ அனுமதிக்கும்.'],
[9,'Two Polaroids: polariser and analyser. When axes are parallel, light passes.','இரு போலராய்டுகள்: முனைவாக்கி, பகுப்பாய்வி. அச்சுகள் இணை: ஒளி செல்லும்.'],
[18,'Turn the analyser: light dims. At 90° (crossed): darkness.','பகுப்பாய்வியைத் திருப்ப: ஒளி மங்கும். 90° (குறுக்கு): இருள்.'],
[26,'Malus\' law: I = I₀ cos²θ','மாலஸ் விதி: I = I₀ cos²θ']],
draw:function(a){
  var th=a.step<=1?0:a.step===2?a.lerp(0,PI/2,a.p(18,25)):PI/2*(0.5+0.5*sin(a.t*0.8))*0+ PI/4;if(a.step===3)th=(a.t*0.5)%(PI/2);
  var P=function(x,ang,lab){a.c.save();a.c.translate(x,45);a.rect(-2,-22,4,44,GL,GE,0.8);a.c.rotate(ang);a.line(0,-16,0,16,C.ink,1.2);a.c.restore();a.text(lab,x,82,C.ink,5,'center',true)};
  var I0=a.step===0?1:1;var I=a.step===0?0.5:0.5*cos(th)*cos(th);
  a.arrow(6,45,30,45,RAY,1,3);P(40,0,'polariser');if(a.step>=1){P(90,th,'analyser')}
  a.al(0.5+0.5*(a.step===0?1:1));a.rect(48,40,a.step>=1?36:0,10,'rgba(224,137,43,0.35)',null);a.al(1);
  a.rect(98,40,40,10,'rgba(224,137,43,'+(I*1.2).toFixed(2)+')',null);if(a.step===0){a.rect(46,40,90,10,'rgba(224,137,43,0.5)',null)}
  if(a.step>=2)a.text('θ = '+Math.round(th*180/PI)+'°',130,16,C.org,6,'center',true);if(a.step===3)a.tag('I = I₀ cos²θ',80,87,C.fld,6.6);
}});
/* T25 polarisation by reflection */
R(I(25),{fig:'Figure 7.33 – Section 7.25',dur:34,caps:[
[0,'Unpolarised light hits glass. Part reflects, part refracts.','முனைவுறாத ஒளி கண்ணாடியில்; ஒரு பகுதி எதிரொளிப்பு, ஒரு பகுதி ஒளிவிலகல்.'],
[9,'At one special angle i_B (Brewster angle) the reflected ray is completely polarised.','ஒரு சிறப்புக் கோணம் i_B (ப்ரூஸ்டர்) இல் எதிரொளிக் கதிர் முழுமையாக முனைவுறும்.'],
[18,'At that angle the reflected and refracted rays are at 90° to each other.','அப்போது எதிரொளிப்பு, ஒளிவிலகல் கதிர்கள் 90° இல்.'],
[26,'tan i_B = n  (Brewster\'s law)','tan i_B = n  (ப்ரூஸ்டர் விதி)']],
draw:function(a){
  var O=[80,45],iB=Math.atan(1.5),rr=PI/2-iB,L=38;a.rect(20,45,120,40,GL,null);a.line(20,45,140,45,GE,1);a.line(80,6,80,84,C.ink,0.4,[2,2]);
  var th=a.step===0?0.6:iB;a.arrow(O[0]-L*sin(th),O[1]-L*cos(th),O[0],O[1],RAY,1.3,3.4);var rr2=Math.asin(sin(th)/1.5);
  a.arrow(O[0],O[1],O[0]+L*sin(th),O[1]-L*cos(th),a.step>=1?C.fld:C.grn,1.3,3.4);a.arrow(O[0],O[1],O[0]+L*sin(rr2),O[1]+L*cos(rr2),C.grn,1.1,3);
  if(a.step>=1){var k;for(k=0;k<3;k++){var d=14+k*9;var x=O[0]+d*sin(th),y=O[1]-d*cos(th);a.circ(x,y,1.2,C.fld)}a.text('polarised',112,12,C.fld,5.6,'center',true)}
  if(a.step>=2){a.c.save();a.c.strokeStyle=C.org;a.c.lineWidth=0.8;a.c.beginPath();a.c.arc(O[0],O[1],12,PI/2-0.0-(PI/2-th)*0+(-th+PI/2)*0 -PI/2+th+PI/2*0 +PI*0,0);a.c.stroke();a.c.restore();a.text('90°',O[0]+18,O[1]+4,C.org,5.6,'center',true)}
  if(a.step===3)a.tag('tan i_B = n',80,87,C.fld,7);
}});
/* T26 double refraction */
R(I(26),{fig:'Figure 7.34 – Section 7.26',dur:32,caps:[
[0,'A calcite crystal: one ray in, two rays out.','கால்சைட் படிகம்: ஒரு கதிர் உள்ளே, இரு கதிர்கள் வெளியே.'],
[9,'Ordinary ray (O): obeys Snell\'s law.','சாதாரணக் கதிர் (O): ஸ்நெல் விதிப்படி.'],
[17,'Extraordinary ray (E): bends differently and does not obey it.','அசாதாரணக் கதிர் (E): வேறுவிதமாக வளையும்; விதிக்கு உட்படாது.'],
[24,'Both are plane polarised, at right angles to each other.','இரண்டும் தள முனைவுற்றவை; ஒன்றுக்கொன்று செங்குத்து.']],
draw:function(a){
  a.poly([[52,16],[102,16],[112,72],[62,72]],'rgba(180,220,240,0.35)',GE,1);a.arrow(10,44,56,44,RAY,1.3,3.2);
  var s=a.step;if(s>=0){a.line(56,44,74,44+0,RAY,0)}
  if(s>=1){a.line(56,44,82,44+20*0+26*0.0,C.fld,0);a.line(56,44,84,44,C.pos,1.2);a.line(84,44,126,44,C.pos,1.2);a.arrow(120,44,142,44,C.pos,1.2,3.2);a.text('O',140,38,C.pos,6,'center',true)}
  if(s>=2){a.line(56,44,86,58,C.fld,1.2);a.arrow(106,62,142,62,C.fld,1.2,3.2);a.line(86,58,106,62,C.fld,1.2);a.text('E',140,70,C.fld,6,'center',true)}
  if(s===3){var x;for(x=0;x<3;x++){a.circ(130+x*5,44,0,C.pos);}a.line(146,34,146,40,C.pos,0.8);a.circ(146,62,1.4,C.fld);a.text('•  ⟂  |',110,84,C.ink,6,'center',true)}
}});
/* T27 types of crystals */
R(I(27),{fig:'Section 7.27',dur:26,caps:[
[0,'Optic axis: along it both rays travel at the same speed; no double refraction.','ஒளி அச்சு: அதன் வழி இரு கதிர்களும் ஒரே வேகம்; இரட்டை ஒளிவிலகல் இல்லை.'],
[9,'Uniaxial crystals have one optic axis (calcite, quartz).','ஓரச்சுப் படிகம்: ஒரு ஒளி அச்சு (கால்சைட், குவார்ட்ஸ்).'],
[17,'Biaxial crystals have two (mica, topaz).','ஈரச்சுப் படிகம்: இரு அச்சுகள் (மைக்கா, டோபாஸ்).']],
draw:function(a){
  a.poly([[40,20],[120,20],[130,70],[50,70]],'rgba(180,220,240,0.35)',GE,1);
  if(a.step===0||a.step===1){a.arrow(44,76,124,14,C.org,1.1,3.4);a.text('optic axis',92,54,C.org,5.6,'center',true)}
  if(a.step===2){a.arrow(48,70,110,16,C.org,1.1,3.2);a.arrow(60,16,100,74,C.org,1.1,3.2);a.text('two axes',80,86,C.org,5.6,'center',true)}
  if(a.step===1)a.tag('uniaxial: 1 axis',80,87,C.fld,6.4);
}});
/* T28 Nicol prism */
R(I(28),{fig:'Figure 7.36 – Section 7.28',dur:34,caps:[
[0,'A calcite crystal is cut and joined with Canada balsam.','கால்சைட் படிகம் வெட்டப்பட்டு கனடா பால்சமால் ஒட்டப்படும்.'],
[9,'Unpolarised light splits into O and E rays.','முனைவுறாத ஒளி O, E கதிர்களாகப் பிரியும்.'],
[18,'The O ray hits the balsam beyond the critical angle: total internal reflection. It is absorbed at the side.','O கதிர் அளவுக்கோணத்தை மீறி பால்சமில் படும்: முழு அகஎதிரொளிப்பு; பக்கத்தில் உட்கவரப்படும்.'],
[26,'Only the E ray comes out: plane polarised.','E கதிர் மட்டும் வெளிவரும்: தள முனைவுற்றது.']],
draw:function(a){
  a.poly([[30,28],[116,28],[116,62],[30,62]],'rgba(180,220,240,0.35)',GE,1);a.line(52,62,96,28,C.org,1.6);a.text('balsam',92,50,C.org,5,'center',true);a.arrow(8,40,30,40,RAY,1.2,3);
  if(a.step>=1){a.line(30,40,64,42,C.pos,1.1);a.line(30,40,64,46,C.fld,1.1)}
  if(a.step>=2){a.line(64,42,76,36,C.pos,1.1);a.line(76,36,56,28,C.pos,1);a.arrow(56,28,48,22,C.pos,1,0);a.text('O absorbed',44,18,C.pos,5,'center',true)}
  if(a.step>=3||a.step>=1){a.line(64,46,116,50,C.fld,1.1);if(a.step>=3)a.arrow(116,50,148,52,C.fld,1.3,3.4);if(a.step>=3)a.text('E',142,46,C.fld,6,'center',true)}
}});
/* T29 scattering polarisation */
R(I(29),{fig:'Section 7.29',dur:30,caps:[
[0,'Sunlight hits air molecules and scatters in all directions.','சூரிய ஒளி காற்று மூலக்கூறுகளில் பட்டு எல்லா திசையிலும் சிதறும்.'],
[9,'The molecule vibrates ⟂ to the sunlight. It radiates sideways.','மூலக்கூறு சூரிய ஒளிக்குச் செங்குத்தாக அதிரும்; பக்கவாட்டில் கதிர்வீசும்.'],
[18,'Light scattered at 90° is plane polarised.','90° இல் சிதறிய ஒளி தள முனைவுற்றது.'],
[24,'Look at the sky through a Polaroid and turn it: the brightness changes.','போலராய்டு வழியே வானத்தைப் பார்த்துத் திருப்ப: பிரகாசம் மாறும்.']],
draw:function(a){
  a.circ(80,45,3,'#6a7b8c');a.arrow(8,45,76,45,RAY,1.3,3.2);var i;for(i=0;i<8;i++){var t=i*PI/4;if(a.step>=0)a.line(84*1+0,45,80+40*cos(t),45+40*sin(t),'rgba(42,123,227,0.35)',0.8)}
  if(a.step>=1){var v=sin(a.t*8);a.line(80,45-8*v,80,45+8*v,C.pos,1.6)}
  if(a.step>=2){a.arrow(84,45,84,10,C.fld,1.3,3.2);a.line(79,6,87,6,C.fld,0);a.circ(80,10,0,C.fld);a.text('•',80,10,C.fld,6,'center',true);a.text('polarised',110,14,C.fld,5.6,'center',true)}
  if(a.step===3)a.tag('turn Polaroid: bright ↔ dim',80,87,C.fld,5.6);
}});
/* T30 simple microscope */
R(I(30),{fig:'Figure 7.38 – Section 7.30',dur:34,caps:[
[0,'A simple microscope is one convex lens (a magnifying glass).','எளிய நுண்ணோக்கி = ஒரு குவி லென்சு (உருப்பெருக்கி).'],
[9,'Put the object just inside the focus F.','பொருளை குவியம் F க்குள் வைக்க.'],
[18,'You see a virtual, upright, bigger image.','மாயமான, நேரான, பெரிய பிம்பம் தெரியும்.'],
[26,'Magnification m = 1 + D/f  (D = 25 cm, near point)','உருப்பெருக்கம் m = 1 + D/f  (D = 25 செ.மீ.)']],
draw:function(a){
  var x=76,f=22;lens(a,x,26);a.line(6,45,154,45,'#9aa7b3',0.4,[2,2]);a.circ(x-f,45,1.2,C.ink);a.text('F',x-f,52,C.ink,5.2,'center',true);var xo=x-14,ho=8;a.arrow(xo,45,xo,45-ho,C.grn,1.4,3);
  var v=1/(1/f-1/14*-1*-1*0)*0;var U=14;var vv=1/(1/f-1/U);var xi=x+vv*-1*-1*0+ (x - (-vv)*-1*0);var m=vv/U;var xI=x-Math.abs(vv);var hi=Math.abs(m)*ho;
  if(a.step>=1){a.line(xo,45-ho,x,45-ho,RAY,0.9);a.line(x,45-ho,x+40,45-ho+ (ho/f)*40,RAY,0.9);a.line(xo,45-ho,x,45,'#d43b8a',0.9);a.line(x,45,x+40,45+ (45-(45-ho))/(x-xo)*40*0+ (ho/(x-xo))*0 + ((45-(45-ho))/(x-xo))*40,'#d43b8a',0.9)}
  if(a.step>=2){a.line(xo,45-ho,xI,45-hi,'#8f96a3',0.7,[2,2]);a.line(x,45-ho,xI,45-hi,'#8f96a3',0.7,[2,2]);a.arrow(xI,45,xI,45-hi,C.pos,1.4,3);eye(a,142,45)}
  if(a.step===3)a.tag('m = 1 + D/f',100,87,C.fld,6.6);
}});
/* T31 compound microscope */
R(I(31),{fig:'Figure 7.40 – Section 7.31',dur:38,caps:[
[0,'Two lenses: objective (short f, near the object) and eyepiece.','இரு லென்சு: பொருளருகே குறுகிய f உடைய பொருள் லென்சு, கண்ணருகே கண்ணுறுப்பு.'],
[10,'The objective makes a real, magnified, inverted image inside the tube.','பொருள் லென்சு குழாய்க்குள் மெய், பெரிய, தலைகீழ் பிம்பம் தரும்.'],
[20,'The eyepiece acts as a magnifier on that image: final image virtual and large.','கண்ணுறுப்பு அந்தப் பிம்பத்தை உருப்பெருக்கும்: இறுதிப் பிம்பம் மாய, பெரிது.'],
[29,'Total magnification m = m_o × m_e','மொத்த உருப்பெருக்கம் m = m_o × m_e']],
draw:function(a){
  var xo=40,xe=118;a.line(6,45,154,45,'#9aa7b3',0.4,[2,2]);lens(a,xo,16);lens(a,xe,18);a.text('objective',xo,70,C.ink,5,'center',true);a.text('eyepiece',xe,74,C.ink,5,'center',true);a.rect(xo+6,36,xe-xo-12,18,'rgba(0,0,0,0.04)','#bbb',0.5);
  a.arrow(18,45,18,40,C.grn,1.4,2.6);var yO=40;
  if(a.step>=1){a.line(18,40,xo,40,RAY,0.8);a.line(xo,40,92,52,RAY,0.8);a.line(18,40,xo,45,'#d43b8a',0.8);a.line(xo,45,92,52,'#d43b8a',0.8);a.arrow(92,45,92,52,C.pos,1.4,3)}
  if(a.step>=2){a.line(92,52,xe,52,RAY,0.8);a.line(xe,52,150,66,RAY,0.8);a.line(92,52,xe,45,'#d43b8a',0.8);a.line(xe,45,150,52,'#d43b8a',0.8);a.line(xe,52,70,28,'#8f96a3',0.6,[2,2]);a.arrow(66,45,66,22,C.pos,1.4,3);a.text('final',66,16,C.pos,5.2,'center',true)}
  if(a.step===3)a.tag('m = m_o × m_e',90,87,C.fld,6.6);
}});
/* T32 astronomical telescope */
R(I(32),{fig:'Figure 7.42 – Section 7.32',dur:36,caps:[
[0,'Objective: large lens of long focal length f_o. Eyepiece: short f_e.','பொருள் லென்சு: பெரியது, நீண்ட f_o. கண்ணுறுப்பு: குறுகிய f_e.'],
[10,'Parallel light from a far star makes a real image at the objective\'s focus.','தொலைவு விண்மீனின் இணை ஒளி பொருள் லென்சின் குவியத்தில் மெய் பிம்பம் தரும்.'],
[20,'The eyepiece magnifies it: the final image is at infinity (normal adjustment).','கண்ணுறுப்பு பெரிதாக்கும்: இறுதிப் பிம்பம் முடிவிலியில் (இயல்பு அமைப்பு).'],
[28,'m = f_o / f_e   Tube length = f_o + f_e','m = f_o / f_e   குழாய் நீளம் = f_o + f_e']],
draw:function(a){
  var xo=34,xe=126;a.line(4,45,156,45,'#9aa7b3',0.4,[2,2]);lens(a,xo,26);lens(a,xe,14);var fo=xe-xo-14;var xf=xo+fo;
  a.text('f_o',(xo+xf)/2,70,C.org,5.6,'center',true);a.line(xo,66,xf,66,C.org,0.7);a.text('f_e',(xf+xe)/2,70,C.org,5.6,'center',true);a.line(xf,66,xe,66,C.org,0.7);
  a.arrow(4,30,xo,30,RAY,0.9,2.6);a.arrow(4,36,xo,34+0,RAY,0.9,0);
  if(a.step>=1){a.line(xo,30,xf,40,RAY,0.9);a.line(xo,30,xf,45+0,'rgba(0,0,0,0)',0);a.arrow(xf,45,xf,40,C.pos,1.4,2.8);a.line(4,34,xo,32,'#d43b8a',0.8);a.line(xo,32,xf,40,'#d43b8a',0.8)}
  if(a.step>=2){a.arrow(xe,38,150,26,RAY,0.9,2.8);a.line(xf,40,xe,38,RAY,0.9);a.arrow(xe,38,150,32,'#d43b8a',0.9,0);a.text('to infinity',142,18,C.fld,5,'center',true)}
  if(a.step===3)a.tag('m = f_o / f_e',90,87,C.fld,6.6);
}});
/* T33 terrestrial */
R(I(33),{fig:'Figure 7.44 – Section 7.33',dur:30,caps:[
[0,'The astronomical telescope shows an upside-down image.','வானியல் தொலைநோக்கி தலைகீழ்ப் பிம்பம் தரும்.'],
[9,'For land objects we need an upright image.','நிலத்துப் பொருளுக்கு நேர் பிம்பம் வேண்டும்.'],
[17,'Add a third lens (erecting lens) between them: it inverts again.','இடையே மூன்றாவது லென்சு (நிமிர்த்தி): மீண்டும் தலைகீழாக்கும்.'],
[23,'Final image: upright. Tube is longer. m = f_o / f_e','இறுதிப் பிம்பம் நேர். குழாய் நீளம் அதிகம். m = f_o / f_e']],
draw:function(a){
  a.line(6,45,154,45,'#9aa7b3',0.4,[2,2]);lens(a,30,24);lens(a,128,12);arrowsimple();function arrowsimple(){};
  if(a.step>=2){lens(a,82,12);a.text('erecting',82,70,C.org,5,'center',true)}
  a.text('objective',30,74,C.ink,5,'center',true);a.text('eyepiece',128,74,C.ink,5,'center',true);
  var up=a.step>=2;a.arrow(6,45,6,34,C.grn,1.4,2.8);if(a.step<2){a.arrow(56,45,56,56,C.pos,1.4,2.8);a.text('inverted',56,66,C.pos,5,'center',true);a.arrow(148,45,148,30,C.pos,1.4,2.8)}else{a.arrow(56,45,56,56,C.pos,1.4,2.8);a.arrow(104,45,104,34,C.pos,1.4,2.8);a.arrow(148,45,148,26,C.grn,1.4,2.8);a.text('upright',148,16,C.grn,5.4,'center',true)}
}});
/* T34 reflecting telescope */
R(I(34),{fig:'Figure 7.46 – Section 7.34',dur:32,caps:[
[0,'Big lenses are heavy and sag. So large telescopes use a big concave mirror as objective.','பெரிய லென்சு கனமானவை. எனவே பெரிய தொலைநோக்கிகள் குழி ஆடியைப் பயன்படுத்தும்.'],
[9,'Parallel starlight is reflected to the focus.','இணை விண்மீன் ஒளி குவியத்துக்கு எதிரொளிக்கப்படும்.'],
[18,'A small secondary mirror (Cassegrain) sends it through a hole to the eyepiece.','சிறு இரண்டாம் ஆடி (காஸ்ஸெகிரெய்ன்) ஒளியை துளை வழி கண்ணுறுப்புக்கு அனுப்பும்.'],
[25,'No colour fault; bigger mirrors collect more light.','நிறப்பிழை இல்லை; பெரிய ஆடி அதிக ஒளியைச் சேகரிக்கும்.']],
draw:function(a){
  var xv=130;a.c.save();a.c.strokeStyle='#4a5a6b';a.c.lineWidth=2.4;a.c.beginPath();a.c.arc(xv-70,45,70,-0.5,0.5);a.c.stroke();a.c.restore();a.line(6,45,150,45,'#9aa7b3',0.4,[2,2]);
  var hs=[-18,-9,9,18];hs.forEach(function(h){a.arrow(10,45+h,xv-70+Math.sqrt(70*70-h*h)-2,45+h,RAY,0.9,2.6);if(a.step>=1){var xx=xv-70+Math.sqrt(70*70-h*h);var fx=xv-35;if(a.step<2)a.line(xx,45+h,fx,45,C.grn,0.9);else{var mx=100;a.line(xx,45+h,mx,45+ (h)*(1-(mx-xx)/(fx-xx))*-1*-1*0 + (45-(45+h))*((mx-xx)/(fx-xx))+h*0,C.grn,0.9)}}});
  if(a.step>=1){a.circ(xv-35,45,1.4,C.pos);a.text('F',xv-35,52,C.pos,5,'center',true)}
  if(a.step>=2){a.c.save();a.c.strokeStyle='#4a5a6b';a.c.lineWidth=2;a.c.beginPath();a.c.arc(100+14,45,14,PI-0.9,PI+0.9);a.c.stroke();a.c.restore();a.text('secondary',90,26,C.ink,5,'center',true);a.line(100,45,142,45,C.grn,1);eye(a,150,45)}
}});
/* T35 spectrometer */
R(I(35),{fig:'Figure 7.47 – Section 7.35',dur:34,caps:[
[0,'Spectrometer parts: collimator, prism table, telescope.','நிறமாலைமானி பாகங்கள்: இணைகுழல், பட்டக மேசை, தொலைநோக்கி.'],
[9,'Collimator makes the light parallel.','இணைகுழல் ஒளியை இணையாக்கும்.'],
[18,'The prism splits it into colours.','பட்டகம் அதைப் பல நிறமாகப் பிரிக்கும்.'],
[26,'The telescope views each colour; its angle is read on the circular scale.','தொலைநோக்கி ஒவ்வொரு நிறத்தையும் பார்க்கும்; கோணம் வட்ட அளவுகோலில்.']],
draw:function(a){
  var cx=80,cy=46;a.circ(cx,cy,3,'#ccc','#888',0.8);a.poly([[cx-8,cy+8],[cx+8,cy+8],[cx,cy-8]],GL,GE,1);a.rect(6,42,26,8,'#ddd','#888',0.6);a.text('collimator',18,56,C.ink,4.6,'center',true);a.circ(18,46,0,C.ink);
  if(a.step>=1)a.arrow(32,46,cx-6,46,'#eee',1.6,2.4);if(a.step>=1)a.line(32,46,cx-6,46,'#bbb',1.4);
  var cols=['#8b00ff','#0000ff','#00a000','#e8d000','#ff0000'];if(a.step>=2){cols.forEach(function(c,i){a.line(cx+4,cy+2,cx+44,cy+2+ (2-i)*-6*0 + (i)*6 -4,c,0.9)})}
  var ang=a.step<3?0.2:0.2+0.2*sin(a.t*0.8);a.c.save();a.c.translate(cx,cy);a.c.rotate(ang+0.25);a.rect(34,-4,32,8,'#ddd','#888',0.6);a.c.restore();a.text('telescope',cx+50*cos(ang+0.25)-4,cy+50*sin(ang+0.25)+10,C.ink,4.6,'center',true);
  a.c.save();a.c.strokeStyle='#aaa';a.c.lineWidth=0.5;a.c.beginPath();a.c.arc(cx,cy,24,0,PI*2);a.c.stroke();a.c.restore();if(a.step===3)a.text('scale',cx-30,cy+30,C.org,5,'center',true);
}});
/* T36 the eye */
R(I(36),{fig:'Figure 7.50 – Section 7.36',dur:38,caps:[
[0,'The eye: cornea, iris (pupil), lens, retina, optic nerve.','கண்: விழிவெண்படலம், கருவிழி (பாவை), லென்சு, விழித்திரை, பார்வை நரம்பு.'],
[9,'Light enters, the lens focuses a real, inverted image on the retina. The brain turns it upright.','ஒளி நுழையும்; லென்சு விழித்திரையில் மெய், தலைகீழ் பிம்பம்; மூளை நேராக்கும்.'],
[19,'Near-sighted (myopia): image in front of the retina. Corrected by a concave lens.','கிட்டப்பார்வை: பிம்பம் திரைக்கு முன். குழி லென்சால் சரி.'],
[28,'Far-sighted (hypermetropia): image behind the retina. Corrected by a convex lens.','தூரப்பார்வை: பிம்பம் திரைக்குப் பின். குவி லென்சால் சரி.']],
draw:function(a){
  a.c.save();a.c.beginPath();a.c.ellipse(96,45,40,32,0,0,PI*2);a.c.fillStyle='#fdf1ea';a.c.fill();a.c.strokeStyle='#8a6a5a';a.c.lineWidth=1.2;a.c.stroke();a.c.restore();a.c.save();a.c.strokeStyle='#d36a6a';a.c.lineWidth=2;a.c.beginPath();a.c.arc(96,45,40,-1.0,1.0);a.c.stroke();a.c.restore();
  a.c.save();a.c.beginPath();a.c.ellipse(70,45,4,12,0,0,PI*2);a.c.fillStyle=GL;a.c.fill();a.c.strokeStyle=GE;a.c.lineWidth=1;a.c.stroke();a.c.restore();a.rect(58,28,3,9,'#8a6a5a',null);a.rect(58,53,3,9,'#8a6a5a',null);a.text('cornea',54,20,C.ink,4.6,'center',true);a.text('lens',74,72,C.ink,4.6,'center',true);a.text('retina',128,18,C.pos,4.6,'center',true);a.text('iris',54,70,C.ink,4.6,'center',true);
  var fx=a.step<=1?134:a.step===2?122:146;a.arrow(8,34,60,34,RAY,0.9,2.6);a.arrow(8,56,60,56,RAY,0.9,2.6);
  if(a.step>=1){a.line(70,38,fx,45,RAY,0.9);a.line(70,52,fx,45,RAY,0.9);a.arrow(60,34,70,38,RAY,0.8,0)}
  if(a.step===0){a.line(70,38,134,45,RAY,0.9);a.line(70,52,134,45,RAY,0.9)}
  if(a.step===2){a.rect(14,30,0,0);a.text('image here',118,60,C.pos,5,'center',true)}if(a.step===3)a.text('image here',146,62,C.pos,5,'center',true);
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(8,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI,abs=Math.abs;
var RAY='#e0892b';
function ax(a,x0,y0,w,h,xl,yl){a.line(x0,y0,x0+w,y0,C.ink,0.5);a.line(x0,y0,x0,y0-h,C.ink,0.5);a.text(xl||'',x0+w,y0+5,C.ink,5,'center',true);a.text(yl||'',x0-2,y0-h-3,C.ink,5,'center',true)}
function tube(a,x,y,w,h){a.rect(x,y,w,h,'rgba(180,220,240,0.25)','#6a9cc0',0.8,6)}
function photons(a,x0,y0,x1,y1,n,spd,col){var i;for(i=0;i<n;i++){var p=((a.t*spd+i/n)%1);var x=x0+(x1-x0)*p,y=y0+(y1-y0)*p;var pts=[],j;for(j=0;j<=6;j++)pts.push([x-5+j*1.6,y-2*sin(j*1.6+a.t*6)]);a.poly(pts,null,col||C.fld,0.8,false)}}
/* T01 electron emission */
R(I(1),{fig:'Section 8.1',dur:36,caps:[
[0,'Free electrons are held inside a metal. Work function φ₀ is the minimum energy to pull one out.','உலோகத்துள் தளை எலக்ட்ரான்கள். வெளியேற்றத் தேவையான குறைந்த ஆற்றல் = வேலைச்சார்பு φ₀.'],
[9,'Thermionic emission: heat the metal.','வெப்ப அயனி உமிழ்வு: உலோகத்தைச் சூடாக்குக.'],
[18,'Field emission: a very strong electric field pulls electrons out.','புல உமிழ்வு: மிக வலிய மின்புலம் எலக்ட்ரான்களை இழுக்கும்.'],
[27,'Photoelectric emission: light knocks electrons out.','ஒளி மின் உமிழ்வு: ஒளி எலக்ட்ரான்களைத் தட்டி வெளியேற்றும்.']],
draw:function(a){
  a.rect(10,50,140,30,'#aab4be','#7b8895',1);a.line(10,50,150,50,'#4a5a6b',1);var i;for(i=0;i<9;i++){var x=22+i*14,y=64+4*sin(a.t*2+i);a.circ(x,y,2.2,C.neg)}
  if(a.step===0){a.arrow(70,64,70,42,C.org,1,3);a.text('φ₀',80,40,C.org,7,'center',true)}
  if(a.step===1){for(i=0;i<4;i++){var f=(a.t*0.3+i/4)%1;a.circ(30+i*30,50-f*34,2.2,C.neg)}a.text('heat',130,70,C.pos,6,'center',true);a.al(0.5);a.rect(10,76,140,4,'rgba(230,80,40,0.7)',null);a.al(1)}
  if(a.step===2){a.rect(30,8,100,4,C.pos,null);a.text('+++++ strong field',80,20,C.pos,5.6,'center',true);for(i=0;i<4;i++){var f=(a.t*0.3+i/4)%1;a.circ(40+i*26,50-f*36,2.2,C.neg)}}
  if(a.step===3){photons(a,20,6,70,48,3,0.4,C.fld);for(i=0;i<3;i++){var f=(a.t*0.3+i/3)%1;if(f>0.5)a.circ(70+(f-0.5)*60,48-(f-0.5)*60,2.2,C.neg)}a.text('light',30,14,C.fld,6,'center',true)}
}});
/* T02 Hertz, Hallwachs, Lenard */
R(I(2),{fig:'Section 8.2',dur:34,caps:[
[0,'Hertz: sparks jump more easily when UV light falls on the spark gap.','ஹெர்ட்ஸ்: தீப்பொறி இடைவெளியில் புற ஊதா விழ தீப்பொறி எளிதாகத் தாவும்.'],
[9,'Hallwachs: a charged zinc plate loses its negative charge in UV light.','ஹால்வாக்ஸ்: எதிர்மின் ஏற்றிய துத்தநாகத் தகடு UV ஒளியில் மின்னூட்டம் இழக்கும்.'],
[18,'Lenard: the plate emits electrons. Light causes emission of electrons.','லெனார்டு: தகடு எலக்ட்ரான்களை உமிழ்கிறது. ஒளி எலக்ட்ரான்களை வெளியேற்றுகிறது.'],
[27,'This is the photoelectric effect.','இதுவே ஒளிமின் விளைவு.']],
draw:function(a){
  var s=a.step;if(s===0){a.circ(50,50,5,'#bbb','#777',1);a.circ(110,50,5,'#bbb','#777',1);var on=Math.floor(a.t*3)%2;if(a.t>4&&on){a.line(55,50,105,50,'#ffe060',1.6)}photons(a,70,6,80,44,3,0.4,'#8b00ff');a.text('UV',60,14,'#8b00ff',6,'center',true);a.text('spark gap',80,74,C.ink,5.6,'center',true)}
  else{a.rect(50,50,60,8,'#aab4be','#7b8895',1);a.line(80,58,80,76,C.wire,1);var q=s===1?Math.max(0,1-a.p(9,17)):0;var i;for(i=0;i<5;i++){a.al(s===1?Math.max(0.1,q+(i%2?0.3:0)):1);a.text('−',56+i*12,54,C.neg,7,'center',true);a.al(1)}photons(a,60,6,80,48,3,0.4,'#8b00ff');a.text('UV',50,14,'#8b00ff',6,'center',true);if(s>=2){var j;for(j=0;j<4;j++){var f=(a.t*0.3+j/4)%1;a.circ(60+j*14,48-f*30,2.2,C.neg)}}
    if(s===1)a.text('zinc plate loses charge',80,82,C.ink,5.6,'center',true)}
}});
/* T03 effect of intensity */
R(I(3),{fig:'Figure 8.3 – Section 8.3',dur:32,caps:[
[0,'A photo cell: a metal plate (cathode) and a collector (anode) in a vacuum tube.','ஒளிக்கலம்: வெற்றிடக் குழாயில் உலோகத் தகடு (எதிர்மின்வாய்), சேகரிப்பான் (நேர்மின்வாய்).'],
[9,'Light falls on the cathode: electrons are emitted. A current flows.','ஒளி எதிர்மின்வாயில்: எலக்ட்ரான்கள் வெளியேறும்; மின்னோட்டம்.'],
[18,'Brighter light (more photons) → more electrons → more current.','அதிக ஒளி (அதிக ஃபோட்டான்) → அதிக எலக்ட்ரான் → அதிக மின்னோட்டம்.'],
[25,'Current ∝ intensity.','மின்னோட்டம் ∝ செறிவு.']],
draw:function(a){
  tube(a,10,14,70,50);a.rect(20,24,3,30,'#aab4be',null);a.rect(66,24,3,30,'#7b8895',null);a.text('C',21,20,C.ink,5,'center',true);a.text('A',68,20,C.ink,5,'center',true);
  var n=a.step<=1?2:a.step===2?(a.t<22?2:5):5;var cur=a.step===0?0:n/5;var i;
  if(a.step>=0){photons(a,6,6,20,34,Math.min(n,5),0.35,C.fld)}
  if(a.step>=1){for(i=0;i<n*1;i++){var f=(a.t*0.3+i/n)%1;a.circ(24+f*40,32+(i%3)*6,1.8,C.neg)}}
  K.meter(a,100,50,'μA',cur*0.9);a.wire([[21,54],[21,70],[100,70],[100,58]]);a.wire([[68,54],[68,70]]);a.text('I',130,30,C.ink,6,'center',true);
  ax(a,110,86,40,34,'intensity','I');if(a.step>=2){var pp=a.step===2?a.p(18,24):1;a.line(110,86,110+40*pp,86-30*pp,C.fld,1.4)}
}});
/* T04 effect of potential */
R(I(4),{fig:'Figure 8.4 – Section 8.4',dur:40,caps:[
[0,'Apply a positive voltage to the anode: current rises.','நேர்மின்வாய்க்கு நேர் மின்னழுத்தம்: மின்னோட்டம் உயரும்.'],
[9,'At high voltage all emitted electrons are collected: saturation current.','அதிக மின்னழுத்தத்தில் அனைத்தும் சேகரிப்பு: நிறை மின்னோட்டம்.'],
[18,'Reverse the voltage: electrons are repelled; current falls.','மின்னழுத்தத்தைத் திருப்ப: எலக்ட்ரான்கள் விலக்கப்படும்; மின்னோட்டம் குறையும்.'],
[27,'At −V₀ the current is zero: stopping potential. eV₀ = K_max','−V₀ இல் மின்னோட்டம் 0: நிறுத்து மின்னழுத்தம். eV₀ = K_max']],
draw:function(a){
  ax(a,70,60,84,44,'V','I');a.line(110,60,110,20,'#cfd8df',0.4);var pts=[],i;for(i=0;i<=60;i++){var V=-1+i/60*3;var I=V<-0.55?0:V<0?(V+0.55)/0.55*0.35:V<1?0.35+0.65*(1-Math.exp(-V*3)):1;pts.push([70+ (V+1)*28,60-I*38])}
  var f=a.step===0?a.p(0,8)*0.5:a.step===1?0.5+a.p(9,16)*0.5:1;var k=Math.floor(pts.length*(a.step===0?0.5+f*0.0:1));
  var shown=a.step===0?pts.slice(24,40):a.step===1?pts.slice(24,61):a.step===2?pts.slice(0,61):pts;if(a.step===0)shown=pts.slice(30,45);if(a.step===2)shown=pts.slice(8,61);
  a.poly(shown,null,C.fld,1.6,false);var P=shown[shown.length-1];a.circ(P[0],P[1],2,C.org);
  a.line(98,62,98,58,C.ink,0.5);a.text('0',98,66,C.ink,4.6,'center');tube(a,6,26,50,36);a.rect(12,32,2,24,'#aab4be',null);a.rect(46,32,2,24,'#7b8895',null);
  var V=a.step===2?-0.3:a.step===3?-0.55:0.8;a.text(a.step>=2?'−':'+',46,70,a.step>=2?C.pos:C.grn,8,'center',true);
  if(a.step===1)a.text('saturation',130,26,C.org,5.4,'center',true);if(a.step===3){a.text('−V₀',70+0.45*28,66,C.pos,5.6,'center',true);a.tag('eV₀ = K_max',50,87,C.fld,6.4)}
  var n=a.step===3?0:a.step===2?1:3;for(i=0;i<n;i++){var f2=(a.t*0.3+i/n)%1;a.circ(16+f2*28,36+(i%3)*8,1.6,C.neg)}
}});
/* T05 frequency stopping potential */
R(I(5),{fig:'Figure 8.5 – Section 8.5',dur:36,caps:[
[0,'Keep intensity the same but change the colour (frequency).','செறிவை மாற்றாமல் நிறத்தை (அதிர்வெண்) மாற்றுக.'],
[9,'Higher frequency → larger stopping potential V₀.','அதிக அதிர்வெண் → அதிக நிறுத்து மின்னழுத்தம் V₀.'],
[18,'Below the threshold frequency ν₀: no emission at all.','ν₀ (நுழைவு அதிர்வெண்) க்குக் கீழ்: உமிழ்வே இல்லை.'],
[26,'V₀ vs ν is a straight line.','V₀–ν வரைபடம் நேர்கோடு.']],
draw:function(a){
  ax(a,20,70,120,56,'ν','V₀');var nu0=0.3;if(a.step<=1){var vs=[[0.35,'red'],[0.55,'green'],[0.8,'violet']];var cs=['#e03a3a','#2a9d4a','#8b00ff'];var i;vs.forEach(function(v,i){var shown=a.step===0?(a.t>3*i?1:0):1;if(shown){var x=20+v[0]*110,y=70-(v[0]-nu0)*80;a.circ(x,y,2.4,cs[i]);a.text(v[1],x,y-6,cs[i],4.8,'center',true)}})}
  if(a.step>=2){a.line(20+nu0*110,70,20+0.95*110,70-(0.95-nu0)*80,C.fld,1.5);a.circ(20+nu0*110,70,2.4,C.org);a.text('ν₀',20+nu0*110,77,C.org,6,'center',true);a.text('no emission',34,60,C.pos,5.4,'center',true)}
  if(a.step===3){a.tag('slope = h/e',100,26,C.fld,6.4)}
}});
/* T06 laws */
R(I(6),{fig:'Section 8.6',dur:30,caps:[
[0,'1. Emission is instant (no delay).','1. உமிழ்வு உடனே நடக்கும் (தாமதம் இல்லை).'],
[7,'2. Number of electrons ∝ intensity.','2. எலக்ட்ரான் எண்ணிக்கை ∝ செறிவு.'],
[14,'3. Maximum energy depends on frequency, not on intensity.','3. அதிகபட்ச ஆற்றல் அதிர்வெண்ணைப் பொறுத்தது; செறிவைப் பொறுத்ததல்ல.'],
[21,'4. Below threshold frequency ν₀ there is no emission, however bright.','4. ν₀ க்குக் கீழ் எவ்வளவு பிரகாசமாக இருப்பினும் உமிழ்வு இல்லை.']],
draw:function(a){
  a.rect(60,56,70,24,'#aab4be','#7b8895',1);var s=a.step,i;
  if(s===0){photons(a,20,6,80,54,2,0.4,C.fld);a.text('t ≈ 0',120,20,C.org,7,'center',true);var f=(a.t*0.4)%1;if(f>0.6)a.circ(80+ (f-0.6)*60,54-(f-0.6)*60,2.2,C.neg)}
  if(s===1){var n=a.t<10?2:5;photons(a,20,6,80,54,n,0.4,C.fld);for(i=0;i<n;i++)a.circ(70+i*10,54-((a.t*0.3+i/n)%1)*30,2.2,C.neg)}
  if(s===2){var hi=a.t<17;photons(a,20,6,80,54,3,0.4,hi?'#e03a3a':'#8b00ff');for(i=0;i<3;i++){var sp=hi?20:46;a.arrow(80+i*10,54,80+i*10+sp*0.0,54-sp,C.neg,1,2.6)}a.text(hi?'low ν: slow e⁻':'high ν: fast e⁻',110,20,C.org,5.8,'center',true)}
  if(s===3){photons(a,20,6,80,54,6,0.4,'#e03a3a');a.text('ν < ν₀: none',110,30,C.pos,6.4,'center',true)}
}});
/* T07 quantization */
R(I(7),{fig:'Section 8.7',dur:28,caps:[
[0,'Classical idea: energy is continuous, like water flowing smoothly.','பழைய கருத்து: ஆற்றல் தொடர்ச்சியானது; நீர் ஓட்டம் போல.'],
[8,'Planck: energy comes in small packets (quanta): E = h ν.','பிளாங்க்: ஆற்றல் சிறு பொட்டலங்களில் (குவாண்டா): E = hν.'],
[16,'Like coins: you can pay 1, 2, 3 coins but not 1.5.','நாணயங்கள் போல: 1, 2, 3 மட்டும்; 1.5 இல்லை.'],
[22,'h = 6.63 × 10⁻³⁴ J s','h = 6.63 × 10⁻³⁴ J s']],
draw:function(a){
  var i;if(a.step===0){for(i=0;i<20;i++)a.rect(20+i*6,60-i*2.5,6,i*2.5+2,'rgba(42,123,227,0.4)',null);a.text('continuous',80,84,C.ink,6,'center',true)}
  else{for(i=0;i<5;i++)a.rect(24+i*26,60-(i+1)*9,22,(i+1)*9,'rgba(224,137,43,0.6)','#b86b1b',0.8);for(i=0;i<5;i++)a.text((i+1)+'hν',35+i*26,56-(i+1)*9,C.ink,5.4,'center',true);a.text('discrete steps',80,84,C.ink,6,'center',true)}
  if(a.step===3)a.tag('h = 6.63×10⁻³⁴ J s',80,12,C.fld,6.4);if(a.step===1)a.tag('E = hν',130,16,C.fld,7);
}});
/* T08 Einstein */
R(I(8),{fig:'Section 8.8',dur:40,caps:[
[0,'Light is made of photons, each with energy hν.','ஒளி ஃபோட்டான்களால் ஆனது; ஒவ்வொன்றின் ஆற்றல் hν.'],
[9,'One photon hits one electron and gives it all its energy.','ஒரு ஃபோட்டான் ஒரு எலக்ட்ரானைத் தாக்கி முழு ஆற்றலையும் தரும்.'],
[18,'Part of the energy (φ₀) frees the electron. The rest becomes kinetic energy.','ஆற்றலின் ஒரு பகுதி (φ₀) எலக்ட்ரானை விடுவிக்கும்; மீதம் இயக்க ஆற்றல்.'],
[28,'hν = φ₀ + K_max   (Einstein\'s photoelectric equation)','hν = φ₀ + K_max   (ஐன்ஸ்டீன் ஒளிமின் சமன்பாடு)']],
draw:function(a){
  a.rect(40,58,80,22,'#aab4be','#7b8895',1);var p=a.step===0?0.3:a.step===1?a.p(9,15):1;a.circ(80,58,2.4,C.neg);
  var ph=Math.min(1,p);if(a.step<=1){var x=a.lerp(30,78,ph),y=a.lerp(10,56,ph);var pts=[],j;for(j=0;j<=8;j++)pts.push([x-8+j*1.6,y-8+j*1.6-2*sin(j*1.5+a.t*6)]);a.poly(pts,null,C.fld,1.2,false);a.text('hν',24,12,C.fld,7,'center',true)}
  if(a.step>=2){var q=a.step===2?a.p(18,26):1;a.circ(80+q*20,58-q*30,2.6,C.neg);a.arrow(80,58,80+q*20,58-q*30,C.grn,1,0);a.text('K_max',112,26,C.grn,6,'center',true);a.text('φ₀',80,70,C.org,6,'center',true)}
  if(a.step===3)a.tag('hν = φ₀ + K_max',80,87,C.fld,7);
}});
/* T09 photocell */
R(I(9),{fig:'Section 8.9',dur:32,caps:[
[0,'Photocell: light makes current flow in a circuit.','ஒளிக்கலம்: ஒளி சுற்றில் மின்னோட்டத்தை உண்டாக்கும்.'],
[9,'Light on → current on. Light off → current off.','ஒளி இருந்தால் மின்னோட்டம். இல்லையெனில் இல்லை.'],
[17,'Uses: automatic street lamps and door openers, burglar alarms, light meters.','பயன்: தானியங்கி தெருவிளக்கு, கதவு திறப்பான், திருடர் எச்சரிக்கை, ஒளிமானி.'],
[25,'Also: sound track of films, solar panels.','மேலும்: திரைப்பட ஒலித்தடம், சூரியத் தகடுகள்.']],
draw:function(a){
  tube(a,14,22,40,34);a.rect(20,30,2,18,'#aab4be',null);a.rect(46,30,2,18,'#7b8895',null);var on=a.step===0?1:a.step===1?(Math.floor(a.t/2.5)%2===0?1:0):1;
  if(on)photons(a,6,10,22,36,2,0.4,C.fld);a.wire([[21,48],[21,70],[90,70],[90,44]]);a.wire([[47,48],[47,60],[60,60],[60,44]]);K.bulb(a,90,36,7,on?1:0,'');
  if(a.step>=2){a.circ(130,20,5,on?'#ffc247':'#444');a.rect(128,26,4,34,'#666',null);a.text('street lamp',130,70,C.ink,5,'center',true)}
  if(a.step===3){a.text('solar panel',130,40,C.org,5.6,'center',true)}
}});
/* T10 matter waves */
R(I(10),{fig:'Section 8.10',dur:28,caps:[
[0,'Light shows both wave and particle nature.','ஒளி அலை, துகள் இரு தன்மையும் காட்டும்.'],
[8,'De Broglie: moving particles like electrons also behave as waves.','டி பிராய்: எலக்ட்ரான் போன்ற இயங்கும் துகள்களும் அலை போல நடக்கும்.'],
[16,'These are matter waves.','இவை பருப்பொருள் அலைகள்.'],
[22,'Every moving object has a wavelength, but for big objects it is far too small to notice.','நகரும் எல்லாப் பொருளுக்கும் அலைநீளம் உண்டு; பெரியவற்றுக்கு மிகச் சிறியது.']],
draw:function(a){
  var i;if(a.step<=1){a.circ(30,45,4,C.neg);a.arrow(36,45,56,45,C.grn,1,3)}
  var amp=a.step===3?1.2:9;var f=a.step===3?3:0.35;var pts=[];for(i=0;i<=90;i++){var x=60+i;pts.push([x,45-amp*sin(i*f-a.t*3)])}if(a.step>=1)a.poly(pts,null,C.fld,1.3,false);
  if(a.step===0){a.text('particle',30,60,C.ink,5.4,'center',true)}if(a.step>=3){a.circ(30,45,8,'#777');a.text('cricket ball',30,66,C.ink,5.2,'center',true);a.text('λ ≈ 10⁻³⁴ m',110,60,C.org,6,'center',true)}
}});
/* T11 de Broglie wavelength */
R(I(11),{fig:'Section 8.11',dur:30,caps:[
[0,'Photon: p = h/λ, so λ = h/p.','ஃபோட்டான்: p = h/λ; எனவே λ = h/p.'],
[8,'De Broglie: the same for any particle, λ = h / mv.','டி பிராய்: எந்தத் துகளுக்கும் λ = h / mv.'],
[16,'Faster or heavier → smaller λ.','வேகமாக அல்லது கனமாக → λ சிறியது.'],
[22,'λ = h / (m v) = h / p','λ = h / (m v) = h / p']],
draw:function(a){
  var v=a.step<=1?1:a.step===2?(a.t<19?1:2.2):1;var lam=26/v;var pts=[],i,sp=2*PI/lam;a.circ(24,45,4+(a.step>=2?(a.t>=19?0:0):0),C.neg);a.arrow(30,45,50+ (v-1)*10,45,C.grn,1,3);for(i=0;i<=90;i++)pts.push([56+i,45-9*sin(i*sp-a.t*3)]);a.poly(pts,null,C.fld,1.3,false);
  a.line(56,70,56+lam,70,C.org,1);a.text('λ',56+lam/2,76,C.org,6,'center',true);if(a.step===3||a.step===1)a.tag('λ = h / mv',100,12,C.fld,7);
}});
/* T12 electron wavelength */
R(I(12),{fig:'Section 8.12',dur:28,caps:[
[0,'An electron is accelerated through a potential V.','எலக்ட்ரான் மின்னழுத்தம் V இல் முடுக்கப்படுகிறது.'],
[8,'It gains kinetic energy: ½ m v² = e V.','இயக்க ஆற்றல்: ½ m v² = e V.'],
[16,'Higher V → faster electron → shorter wavelength.','அதிக V → வேகமான எலக்ட்ரான் → குறுகிய அலைநீளம்.'],
[22,'λ = 12.27 / √V  Å','λ = 12.27 / √V  Å']],
draw:function(a){
  a.rect(22,24,3,42,C.neg,null);a.rect(70,24,3,42,C.pos,null);a.text('−',23,20,C.neg,8,'center',true);a.text('+',71,20,C.pos,8,'center',true);var V=a.step<=1?1:(a.t<19?1:2.5);
  var x=24+((a.t*0.3)%1)*46;a.circ(x,45,2.6,C.neg);a.arrow(x+3,45,x+3+8*V*(x-24)/46*3,45,C.grn,1,2.8);K.cell(a,40,80,'');
  var lam=24/Math.sqrt(V);var pts=[],i,sp=2*PI/lam;for(i=0;i<=70;i++)pts.push([82+i,45-9*sin(i*sp-a.t*3)]);a.poly(pts,null,C.fld,1.3,false);a.text('V = '+(V*50).toFixed(0)+' V',50,12,C.org,6,'center',true);if(a.step===3)a.tag('λ = 12.27/√V Å',110,87,C.fld,6.2);
}});
/* T13 Davisson-Germer */
R(I(13),{fig:'Figure 8.12 – Section 8.13',dur:38,caps:[
[0,'Electrons from a gun hit a nickel crystal.','எலக்ட்ரான் துப்பாக்கியிலிருந்து எலக்ட்ரான்கள் நிக்கல் படிகத்தில் மோதும்.'],
[9,'A detector measures electrons scattered at different angles.','கண்டறிவி வெவ்வேறு கோணங்களில் சிதறிய எலக்ட்ரான்களை அளக்கும்.'],
[18,'At 54 V and 50° there is a sharp peak: electron diffraction, like X-rays.','54 V, 50° இல் கூர்மையான உச்சம்: எலக்ட்ரான் விளிம்புவிளைவு (X-கதிர் போல).'],
[28,'This proves electrons are waves: λ matches h/mv.','எலக்ட்ரான்கள் அலைகள் எனக் காட்டுகிறது: λ = h/mv உடன் பொருந்தும்.']],
draw:function(a){
  a.rect(8,30,26,10,'#ddd','#888',0.7);a.text('gun',21,45,C.ink,5,'center',true);a.arrow(34,35,72,50,C.neg,1,3);a.rect(66,52,14,10,'#b0b8c2','#7b8895',1);a.text('Ni crystal',73,70,C.ink,5,'center',true);
  var th=a.step===1?a.lerp(0.2,1.2,a.p(9,17)):a.step>=2?0.87:0.0;if(a.step>=1){a.c.save();a.c.translate(73,52);a.c.rotate(-th);a.rect(30,-4,20,8,'#ddd','#888',0.7);a.c.restore()}
  ax(a,100,80,52,38,'θ','I');var pts=[],i;for(i=0;i<=40;i++){var t=0.2+i/40*1.0;pts.push([100+i*1.3,80-(8+(a.step>=2?26*Math.exp(-Math.pow((t-0.87)*7,2)):4*sin(t*3)*0+3))])}
  var n=a.step===0?0:a.step===1?Math.floor(a.p(9,17)*41):41;if(n>1)a.poly(pts.slice(0,n),null,C.fld,1.4,false);if(a.step>=2){a.text('54 V · 50°',134,34,C.org,5.6,'center',true)}
}});
/* T14 electron microscope */
R(I(14),{fig:'Section 8.14',dur:32,caps:[
[0,'Light microscope: limited by the wavelength of light (~500 nm).','ஒளி நுண்ணோக்கி: ஒளியின் அலைநீளத்தால் (~500 nm) வரம்பு.'],
[9,'Fast electrons have a far shorter wavelength.','வேக எலக்ட்ரான்களின் அலைநீளம் மிகக் குறைவு.'],
[17,'Magnetic coils act as lenses to focus the electron beam.','காந்தச் சுருள்கள் லென்சாகச் செயல்பட்டு எலக்ட்ரான் கற்றையைக் குவிக்கும்.'],
[24,'So electron microscopes show very tiny details, even atoms.','எனவே மிகச் சிறு அமைப்புகளை, அணுக்களையும் காணலாம்.']],
draw:function(a){
  a.rect(12,8,6,12,'#ddd','#888',0.7);a.text('e⁻ gun',15,26,C.ink,4.6,'center',true);var x=a.step===0?0:1;var i;
  if(a.step===0){a.text('light λ ≈ 500 nm',80,50,C.ink,6.4,'center',true);var pts=[];for(i=0;i<=60;i++)pts.push([30+i*2,60-9*sin(i*0.5-a.t*3)]);a.poly(pts,null,C.org,1.2,false)}
  else{var pts=[];for(i=0;i<=60;i++)pts.push([30+i*2,60-3*sin(i*2.4-a.t*5)]);a.poly(pts,null,C.fld,1.1,false);a.text('electron λ ≈ 0.005 nm',80,76,C.fld,5.6,'center',true);var y;for(y=0;y<3;y++){a.line(15,20,15,26,C.neg,0)}a.line(15,20,15,80,C.neg,0.9,[2,2]);
    if(a.step>=2){[36,60].forEach(function(yy){a.c.save();a.c.strokeStyle=C.org;a.c.lineWidth=1.6;a.c.beginPath();a.c.ellipse(15,yy,6,3,0,0,PI*2);a.c.stroke();a.c.restore()});a.text('coil',26,36,C.org,4.8,'left',true);a.text('coil',26,60,C.org,4.8,'left',true)}}
  if(a.step===3)a.tag('electron microscope: atoms visible',100,12,C.fld,5.6);
}});
/* T15 X-rays */
R(I(15),{fig:'Figure 8.15 – Section 8.15',dur:34,caps:[
[0,'A Coolidge tube: a hot filament emits electrons.','கூலிட்ஜ் குழாய்: சூடான இழை எலக்ட்ரான்களை உமிழும்.'],
[9,'A high voltage (tens of kV) speeds them towards a metal target.','உயர் மின்னழுத்தம் (பல kV) அவற்றை உலோக இலக்கை நோக்கிப் பாய்ச்சும்.'],
[18,'The electrons stop suddenly: X-rays are produced.','எலக்ட்ரான்கள் திடீரென நிற்க: X-கதிர்கள் தோன்றும்.'],
[26,'X-rays pass through soft tissue but not bone: used for X-ray photos.','X-கதிர் மென்திசுவை ஊடுருவும்; எலும்பை அல்ல: X-கதிர் படம்.']],
draw:function(a){
  tube(a,10,20,96,40);a.circ(24,40,4,null,C.org,1.2);a.rect(88,30,4,20,'#6a7b8c',null);a.text('target',90,66,C.ink,5,'center',true);a.text('filament',24,66,C.ink,5,'center',true);
  var i;if(a.step>=1){for(i=0;i<4;i++){var f=(a.t*0.35+i/4)%1;a.circ(28+f*58,40+(i%3-1)*4,1.8,C.neg)}a.text('+ high voltage',90,14,C.pos,5.6,'center',true)}
  if(a.step>=2){a.arrow(92,40,140,70,C.grn,1.4,3.4);a.arrow(92,40,148,52,C.grn,1,0);a.text('X-ray',134,48,C.grn,6,'center',true)}
  if(a.step===3){a.rect(128,60,10,24,'#f0e0d0','#a88',0.5);a.rect(132,62,3,20,'#eee',null);a.text('bone',144,76,C.ink,4.8,'left',true)}
}});
/* T16 X-ray spectra */
R(I(16),{fig:'Figure 8.17 – Section 8.16',dur:36,caps:[
[0,'X-ray intensity vs wavelength: a smooth continuous curve plus sharp peaks.','X-கதிர் செறிவு – அலைநீளம்: மென்மையான தொடர் வளைவு + கூர்மையான உச்சங்கள்.'],
[9,'Continuous X-rays: electrons slow down in the target. There is a minimum wavelength λ_min.','தொடர் X-கதிர்: எலக்ட்ரான்கள் இலக்கில் வேகம் குறைவு; குறைந்தபட்ச அலைநீளம் λ_min.'],
[18,'λ_min = 12400 / V  Å (V in volts): higher V → smaller λ_min.','λ_min = 12400 / V Å: அதிக V → சிறிய λ_min.'],
[27,'Characteristic X-rays: sharp lines unique to the target element (Kα, Kβ).','சிறப்புக் X-கதிர்: இலக்கு தனிமத்துக்கே உரிய கூர்மைக் கோடுகள் (Kα, Kβ).']],
draw:function(a){
  ax(a,20,76,126,60,'λ','I');var lmin=a.step===2?(a.t<22?34:22):34;var pts=[],i;for(i=0;i<=80;i++){var l=20+i*1.4;var x=l;var I=l<lmin+20?0:Math.pow((l-lmin-20)/80,0.6)*Math.exp(-(l-lmin-20)/60)*48;pts.push([x,76-I])}
  if(a.step>=0)a.poly(pts.filter(function(p){return p[1]<76}),null,C.fld,1.5,false);
  if(a.step>=1){a.line(lmin+20,76,lmin+20,36,C.org,0.7,[2,2]);a.text('λ_min',lmin+20,84,C.org,5.4,'center',true)}
  if(a.step===3){[[74,'Kβ',56],[84,'Kα',66]].forEach(function(p){a.line(p[0]+20,76,p[0]+20,76-p[2]*0.7-12,C.pos,2);a.text(p[1],p[0]+20,76-p[2]*0.7-16,C.pos,5.6,'center',true)})}
  if(a.step===2)a.tag('λ_min = 12400 / V',108,20,C.fld,6.4);
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(9,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI,abs=Math.abs,sqrt=Math.sqrt;
var RAY='#e0892b';
function ax(a,x0,y0,w,h,xl,yl){a.line(x0,y0,x0+w,y0,C.ink,0.5);a.line(x0,y0,x0,y0-h,C.ink,0.5);a.text(xl||'',x0+w,y0+5,C.ink,5,'center',true);a.text(yl||'',x0-2,y0-h-3,C.ink,5,'center',true)}
function tube(a,x,y,w,h){a.rect(x,y,w,h,'rgba(180,220,240,0.25)','#6a9cc0',0.8,6)}
function nuc(a,cx,cy,np,nn,r,t){var i,n=np+nn;for(i=0;i<n;i++){var an=i*2.4+ (t||0)*0.3,rr=r*Math.sqrt((i+0.5)/n);a.circ(cx+rr*cos(an),cy+rr*sin(an),r*0.3,i<np?C.pos:'#8a98a6')}}
/* T01 discharge through gases */
R(I(1),{fig:'Figure 9.1 – Section 9.1',dur:38,caps:[
[0,'A glass tube with gas, two electrodes, a high voltage and a vacuum pump.','வாயு உள்ள கண்ணாடிக் குழாய், இரு மின்வாய், உயர் மின்னழுத்தம், வெற்றிடப் பம்ப்.'],
[9,'At normal pressure: no current. The gas is an insulator.','சாதாரண அழுத்தம்: மின்னோட்டம் இல்லை; வாயு காப்பான்.'],
[17,'At low pressure (~10 mm Hg) a glow appears; at very low pressure the glass glows (cathode rays).','குறைந்த அழுத்தத்தில் ஒளிர்வு; மிகக் குறைவில் கண்ணாடி ஒளிரும் (கேத்தோடு கதிர்).'],
[27,'Gas ions and electrons carry the current.','வாயு அயனிகளும் எலக்ட்ரான்களும் மின்னோட்டத்தைக் கடத்தும்.']],
draw:function(a){
  tube(a,14,26,110,34);a.rect(18,32,3,22,'#aab4be',null);a.rect(116,32,3,22,'#7b8895',null);a.text('−',19,24,C.neg,7,'center',true);a.text('+',117,24,C.pos,7,'center',true);a.rect(130,38,16,10,'#8a98a6','#555',0.7);a.text('pump',138,56,C.ink,4.6,'center',true);a.line(124,43,130,43,'#777',1);
  var s=a.step,i;if(s===0||s===1){for(i=0;i<18;i++)a.circ(26+((i*37)%88),30+((i*13)%26),1.2,'#bbb')}
  if(s===2){var gl=a.t<22?0.3:1;a.al(gl);a.rect(24,32,90,22,a.t<22?'rgba(255,100,200,0.5)':'rgba(120,230,150,0.55)',null);a.al(1);for(i=0;i<6;i++)a.circ(26+((i*37)%88),32+((i*13)%22),1.2,'#bbb');a.text(a.t<22?'~10 mm Hg':'~0.01 mm Hg',70,70,C.org,5.6,'center',true)}
  if(s===3){for(i=0;i<5;i++){var f=(a.t*0.3+i/5)%1;a.circ(24+f*90,43+(i%3-1)*5,1.8,C.neg);a.circ(114-f*90,38+(i%3)*5,2.2,C.pos)}a.text('e⁻ →   ← ions',70,70,C.ink,5.6,'center',true)}
}});
/* T02 cathode rays */
R(I(2),{fig:'Section 9.2',dur:36,caps:[
[0,'Cathode rays travel in straight lines: a shadow of a cross forms.','கேத்தோடு கதிர்கள் நேர்கோட்டில்: சிலுவை நிழல் விழும்.'],
[9,'They turn a small paddle wheel: they carry momentum, so they are particles.','சிறு சக்கரத்தைச் சுழற்றும்: உந்தம் உண்டு; துகள்கள்.'],
[18,'A magnetic or electric field deflects them: they are negatively charged.','காந்த/மின்புலம் அவற்றை விலக்கும்: எதிர் மின்னூட்டம்.'],
[27,'Cathode rays are streams of electrons.','கேத்தோடு கதிர்கள் = எலக்ட்ரான் ஓட்டம்.']],
draw:function(a){
  tube(a,10,18,120,52);a.rect(14,34,3,20,'#aab4be',null);a.rect(120,30,3,28,'#7b8895',null);var i,s=a.step;
  if(s===0){a.line(66,32,66,56,'#444',2);a.line(58,44,74,44,'#444',2);for(i=0;i<6;i++)a.arrow(17,38+i*3,62,38+i*3,C.neg,0.5,0);a.rect(94,30,26,28,'rgba(120,230,150,0.5)',null);a.rect(104,38,8,12,'rgba(0,0,0,0.5)',null);a.text('shadow',108,66,C.ink,5,'center',true)}
  if(s===1){for(i=0;i<5;i++){var f=(a.t*0.3+i/5)%1;a.circ(18+f*60,44+(i%3-1)*4,1.8,C.neg)}a.c.save();a.c.translate(86,50);a.c.rotate(a.t*3);for(i=0;i<4;i++){a.c.rotate(PI/2);a.rect(0,-1,10,2,'#b87333',null)}a.c.restore();a.text('paddle wheel',86,66,C.ink,5,'center',true)}
  if(s>=2){var def=s===2?a.s(2):1;for(i=0;i<4;i++){var f=(a.t*0.3+i/4)%1;var x=18+f*100;var y=44+ (f*f)*18*def;a.circ(x,y,1.8,C.neg)}a.rect(60,20,34,2.5,C.pos,null);a.text('+',77,18,C.pos,7,'center',true);a.rect(60,66,34,2.5,C.neg,null);a.text('−',77,76,C.neg,7,'center',true);a.text('bends towards +',100,84,C.org,5.4,'center',true)}
}});
/* T03 specific charge e/m */
R(I(3),{fig:'Figure 9.4 – Section 9.3',dur:42,caps:[
[0,'Electrons are accelerated by voltage V: speed v from eV = ½ m v².','V ஆல் எலக்ட்ரான் முடுக்கம்: eV = ½ m v².'],
[10,'They pass between plates with E field: deflected upward (with B = 0).','E புலமுள்ள தகடுகளுக்கிடையே: மேல்நோக்கி விலகும் (B = 0).'],
[19,'Add a magnetic field B so the spot returns straight: eE = evB → v = E/B.','காந்தப்புலம் B சேர்த்து புள்ளி நேராக வரும்: eE = evB → v = E/B.'],
[29,'Combine: e/m = E² / (2 V B²) = 1.76 × 10¹¹ C/kg','இணைக்க: e/m = E² / (2VB²) = 1.76 × 10¹¹ C/kg']],
draw:function(a){
  tube(a,8,22,140,46);a.circ(18,45,3,null,C.org,1);a.rect(26,34,2,22,'#7b8895',null);a.rect(26,41,2,8,'rgba(0,0,0,0)',null);a.text('V',22,76,C.ink,5.4,'center',true);a.rect(58,28,34,2.5,C.pos,null);a.rect(58,60,34,2.5,C.neg,null);a.rect(120,26,2,38,'rgba(120,230,150,0.5)',null);var s=a.step;
  var dev=s===0?0:s===1?-14:s===2?a.lerp(-14,0,a.s(2)):0;var i;a.line(28,45,58,45,C.neg,1);if(s>=1)a.line(58,45,92,45+dev*0.45,C.neg,1);a.line(92,45+dev*0.45,120,45+dev,C.neg,1);a.circ(121,45+dev,2.4,C.pos);
  if(s>=2){var k=a.s(2);for(i=0;i<3;i++)K.dotx(a,64+i*12,45,false,'#b9a3d4',2)}if(s===3)a.tag('e/m = E² / 2VB²',80,86,C.fld,6.4);
}});
/* T04 Millikan */
R(I(4),{fig:'Figure 9.6 – Section 9.4',dur:42,caps:[
[0,'Tiny oil drops are sprayed between two plates.','சிறு எண்ணெய்த் துளிகள் இரு தகடுகளுக்கிடையே.'],
[9,'No field: the drop falls at terminal velocity (gravity = drag).','புலம் இல்லை: துளி முடிவு வேகத்தில் விழும்.'],
[19,'Apply voltage: adjust it until the drop floats. Then qE = mg.','மின்னழுத்தம் செலுத்த; துளி மிதக்கும்போது qE = mg.'],
[29,'Charge q is always a whole multiple of e: charge is quantised. e = 1.6 × 10⁻¹⁹ C','q எப்போதும் e இன் முழு எண் மடங்கு: மின்னூட்டம் குவாண்டம். e = 1.6 × 10⁻¹⁹ C']],
draw:function(a){
  a.rect(40,12,80,3,C.pos,null);a.rect(40,76,80,3,C.neg,null);a.text('+',32,14,C.pos,7,'center',true);a.text('−',32,78,C.neg,7,'center',true);var s=a.step;
  var y=s===0?a.lerp(20,50,(a.t*0.2)%1):s===1?a.lerp(20,70,(a.t*0.06)%1):45+1.5*sin(a.t*3);var i;a.circ(80,y,3,'rgba(200,150,40,0.9)');
  if(s===1){a.arrow(80,y+4,80,y+18,C.pos,1,3);a.text('mg',90,y+14,C.pos,5.4,'center',true);a.arrow(80,y-4,80,y-10,C.grn,0.8,2.4);a.text('drag',96,y-8,C.grn,5,'center',true)}
  if(s===2){a.arrow(80,y+4,80,y+18,C.pos,1.2,3);a.text('mg',90,y+14,C.pos,5.4,'center',true);a.arrow(80,y-4,80,y-18,C.fld,1.2,3);a.text('qE',92,y-14,C.fld,5.4,'center',true)}
  if(s===3){a.tag('q = n e',80,86,C.fld,7);a.text('1e   2e   3e',125,45,C.org,6,'center',true)}
  if(s===0)for(i=0;i<5;i++)a.circ(50+i*14,18+((a.t*10+i*9)%12),1,'rgba(200,150,40,0.6)');
}});
/* T05 Thomson model */
R(I(5),{fig:'Figure 9.7 – Section 9.5',dur:28,caps:[
[0,'Thomson: the atom is a sphere of positive charge.','தாம்சன்: அணு நேர் மின்னூட்டக் கோளம்.'],
[8,'Electrons are embedded inside, like seeds in a watermelon (plum pudding).','எலக்ட்ரான்கள் உள்ளே பதிந்துள்ளன: தர்பூசணி விதைகள் போல (பிளம் புட்டிங்).'],
[16,'Total charge is zero, so the atom is neutral.','மொத்த மின்னூட்டம் 0: அணு நடுநிலை.'],
[22,'This model could not explain Rutherford\'s alpha scattering.','ரூதர்போர்டின் ஆல்ஃபா சிதறலை இது விளக்கவில்லை.']],
draw:function(a){
  a.circ(80,45,36,'rgba(240,120,120,0.35)',C.pos,1.2);var i;if(a.step>=1){for(i=0;i<8;i++){var an=i*0.8+0.3,r=i%2?12:24;a.circ(80+r*cos(an),45+r*sin(an),2.6,C.neg)}}
  if(a.step===0)a.text('+ + + +',80,45,C.pos,9,'center',true);if(a.step===2)a.tag('total charge = 0',80,86,C.fld,6.4);if(a.step===3)a.tag('✗ failed Rutherford test',80,86,C.pos,6);
}});
/* T06 Rutherford */
R(I(6),{fig:'Figure 9.9 – Section 9.6',dur:42,caps:[
[0,'Alpha particles are fired at a thin gold foil.','ஆல்ஃபா துகள்கள் மெல்லிய தங்கத் தகட்டில் செலுத்தப்படுகின்றன.'],
[9,'Most pass straight through: the atom is mostly empty space.','பெரும்பாலானவை நேராகச் செல்லும்: அணு பெரும்பாலும் வெற்றிடம்.'],
[18,'A few bend at large angles. Very few (1 in 8000) bounce back.','சில பெரிய கோணத்தில் வளையும்; மிகச் சில (8000 இல் 1) திரும்பும்.'],
[28,'So all positive charge and mass sit in a tiny nucleus; electrons orbit around it.','எனவே நேர் மின்னூட்டம், நிறை அனைத்தும் சிறு அணுக்கருவில்; எலக்ட்ரான்கள் சுற்றும்.']],
draw:function(a){
  a.rect(60,12,6,66,'rgba(230,190,60,0.45)','#c99a2a',0.7);a.text('gold foil',63,84,C.ink,4.8,'center',true);a.rect(6,40,20,10,'#ddd','#888',0.7);a.text('α source',16,56,C.ink,4.6,'center',true);
  var tr=[[45,45],[35,45,0],[50,45]];var cols=C.fld;var i;
  [[40,0],[44,0],[48,0]].forEach(function(p,k){if(a.step>=0){var f=(a.t*0.25+k/3)%1;a.circ(26+f*110,p[0]+ (k-1)*6*0,1.8,C.fld);}});
  if(a.step>=2){var f=(a.t*0.25)%1;var x=a.lerp(26,63,Math.min(1,f*2.0)),y=45;if(f<0.5){a.circ(x,43,1.8,C.org)}else{var q=(f-0.5)*2;a.circ(63+q*70,43-q*30,1.8,C.org)}var g=(a.t*0.2+0.3)%1;if(g<0.5)a.circ(a.lerp(26,63,g*2),47,1.8,C.pos);else{var q2=(g-0.5)*2;a.circ(63-q2*40,47+q2*14,1.8,C.pos)}}
  if(a.step>=3){a.circ(110,45,0.1,C.pos);a.circ(110,45,3,C.pos);a.c.save();a.c.setLineDash([2,2]);a.circ(110,45,22,null,C.neg,0.6);a.c.restore();a.circ(110+22*cos(a.t*2),45+22*sin(a.t*2),2,C.neg);a.text('nucleus',110,80,C.pos,5.4,'center',true)}
}});
/* T07 Bohr */
R(I(7),{fig:'Figure 9.12 – Section 9.7',dur:46,caps:[
[0,'Bohr: electrons move only in certain circular orbits (n = 1, 2, 3 …) without losing energy.','போர்: எலக்ட்ரான்கள் குறிப்பிட்ட வட்டப் பாதைகளில் (n = 1, 2, 3…) ஆற்றல் இழக்காமல் சுற்றும்.'],
[10,'Angular momentum is quantised: m v r = n h / 2π.','கோண உந்தம் குவாண்டம்: mvr = nh/2π.'],
[19,'Jumping down from an outer orbit to an inner one, the electron emits a photon: hν = E₂ − E₁.','வெளிப்பாதையிலிருந்து உள்பாதைக்குத் தாவ, ஃபோட்டான் உமிழும்: hν = E₂ − E₁.'],
[29,'Absorbing a photon of exactly that energy lifts it back up.','அதே ஆற்றல் ஃபோட்டானை உட்கவர்ந்து மேல்பாதைக்குச் செல்லும்.'],
[38,'Radius rₙ = 0.529 n² Å.   Energy Eₙ = −13.6 / n² eV','ஆரம் rₙ = 0.529 n² Å. ஆற்றல் Eₙ = −13.6 / n² eV']],
draw:function(a){
  var cx=62,cy=45;a.circ(cx,cy,3,C.pos);var n,s=a.step;[1,2,3].forEach(function(n){a.circ(cx,cy,n*n*3.2+4,null,'#c9bcd8',0.7)});
  var jump=s===2?a.p(19,24):s===3?1-a.p(29,34):0;var rn=s<=1?(Math.floor(a.t/3)%3+1):s===2?(a.t<22?3:2):s===3?2:2;var rA=rn*rn*3.2+4;var rr=s===2?a.lerp(3*3*3.2+4,2*2*3.2+4,Math.min(1,jump*1.5)):s===3?a.lerp(2*2*3.2+4,3*3*3.2+4,Math.min(1,(a.t-29)/4)):rA;if(s===2&&a.t<19)rr=3*3*3.2+4;if(s>=4)rr=2*2*3.2+4;
  a.circ(cx+rr*cos(a.t*(s>=4?1.5:2)),cy+rr*sin(a.t*(s>=4?1.5:2)),2.4,C.neg);
  if(s===2&&a.t>21){var f=(a.t-21)/3;a.arrow(cx+25,cy-6,cx+25+(f*40),cy-6-f*20,'#8b00ff',1.2,3);a.text('hν',cx+60,cy-26,'#8b00ff',6.5,'center',true)}
  if(s===3&&a.t<33){var f=(a.t-29)/4;a.arrow(cx+60-f*30,cy-24+f*14,cx+30,cy-10,'#8b00ff',1.2,3);a.text('hν',cx+62,cy-26,'#8b00ff',6.5,'center',true)}
  var ex=[[-13.6,'n=1'],[-3.4,'n=2'],[-1.5,'n=3']];ax(a,128,80,0,0);[[-13.6,'n=1',72],[-3.4,'n=2',40],[-1.51,'n=3',30]].forEach(function(e){a.line(116,e[2],150,e[2],C.ink,0.8);a.text(e[1],112,e[2],C.ink,4.8,'right',true);a.text(String(e[0]),150,e[2]-3,C.grey,4.4,'right')});
  if(s===4)a.tag('rₙ = 0.529 n² Å',60,86,C.fld,6);if(s===1)a.tag('m v r = n h/2π',60,86,C.fld,6.4);
}});
/* T08 atomic spectra */
R(I(8),{fig:'Figure 9.14 – Section 9.8',dur:42,caps:[
[0,'Hydrogen emits only certain wavelengths: line spectrum.','ஹைட்ரஜன் குறிப்பிட்ட அலைநீளங்களை மட்டும் உமிழும்: கோட்டு நிறமாலை.'],
[9,'Lyman series: jumps down to n = 1 (ultraviolet).','லைமன் தொடர்: n = 1 க்குத் தாவல் (புற ஊதா).'],
[17,'Balmer series: jumps down to n = 2 (visible light).','பால்மர் தொடர்: n = 2 க்குத் தாவல் (கண்ணுறு ஒளி).'],
[25,'Paschen series: to n = 3 (infrared). Brackett, Pfund: also infrared.','பாஷன் தொடர்: n = 3 க்கு (அகச்சிவப்பு). பிராக்கெட், ஃபண்ட்: அகச்சிவப்பு.'],
[33,'1/λ = R (1/n₁² − 1/n₂²)','1/λ = R (1/n₁² − 1/n₂²)']],
draw:function(a){
  var lv=[[1,74],[2,56],[3,46],[4,40],[5,36],[6,33]];lv.forEach(function(l){a.line(14,l[1],56,l[1],C.ink,0.8);a.text('n='+l[0],10,l[1],C.ink,4.4,'right',true)});
  var s=a.step,ser=s===1?1:s===2?2:s===3?3:0;var cols={1:'#8b00ff',2:'#e03a3a',3:'#c0392b'};
  [1,2,3].forEach(function(n1){if(ser&&ser!==n1&&s<4)return;var m;for(m=n1+1;m<=6;m++){var x=22+ (m-n1)*6+ n1*0;a.arrow(x+8*n1,lv[m-1][1],x+8*n1,lv[n1-1][1],cols[n1]||'#888',0.8,2.2)}});
  ax(a,70,84,84,0,'λ','');var i;var lines=s===1?[[0.12,0.2,0.25,0.28]]:s===2?[[0.45,0.34,0.31,0.3]]:[[0.9,0.78,0.72,0.7]];
  var segs={1:[[0.1,'#8b00ff'],[0.12,'#8b00ff'],[0.14,'#8b00ff'],[0.15,'#8b00ff']],2:[[0.55,'#e03a3a'],[0.46,'#00a0c0'],[0.41,'#3a4ae0'],[0.39,'#6a2ae0']],3:[[0.9,'#b0301a'],[0.8,'#b0301a'],[0.75,'#b0301a'],[0.72,'#b0301a']]};
  a.rect(70,60,84,16,'#111',null);var sel=segs[ser||2];(s===0?segs[2]:sel).forEach(function(l){a.rect(70+l[0]*84,60,1.2,16,l[1],null)});
  a.text(['','Lyman (UV)','Balmer (visible)','Paschen (IR)','Brackett · Pfund (IR)'][s]||'',112,54,C.fld,5.6,'center',true);if(s===4)a.tag('1/λ = R(1/n₁² − 1/n₂²)',112,86,C.fld,5.4);
}});
/* T09 composition of nucleus */
R(I(9),{fig:'Section 9.9',dur:30,caps:[
[0,'The nucleus has protons (+) and neutrons (no charge). Both are nucleons.','அணுக்கருவில் புரோட்டான் (+), நியூட்ரான் (0). இரண்டும் நியூக்ளியான்கள்.'],
[8,'Atomic number Z = number of protons.','அணுவெண் Z = புரோட்டான் எண்ணிக்கை.'],
[16,'Mass number A = protons + neutrons.','நிறை எண் A = புரோட்டான் + நியூட்ரான்.'],
[22,'Neutrons N = A − Z. Written ᴬ_Z X.','நியூட்ரான் N = A − Z. ᴬ_Z X என எழுதுவோம்.']],
draw:function(a){
  nuc(a,50,45,6,6,16,a.t);a.text('+',20,20,C.pos,6,'center',true);a.text('proton',20,26,C.pos,5,'center',true);a.circ(92,20,3,C.pos);a.text('proton +1',110,20,C.pos,5.4,'left',true);a.circ(92,32,3,'#8a98a6');a.text('neutron 0',110,32,C.ink,5.4,'left',true);
  if(a.step>=1)a.text('Z = 6',110,50,C.pos,6.6,'left',true);if(a.step>=2)a.text('A = 12',110,60,C.fld,6.6,'left',true);if(a.step===3){a.text('N = A − Z = 6',110,70,C.org,6.6,'left',true);a.tag('¹²₆C',50,86,C.fld,8)}
}});
/* T10 isotopes etc */
R(I(10),{fig:'Section 9.10',dur:34,caps:[
[0,'Isotopes: same Z (protons), different N and A. Example: ¹H, ²H, ³H.','ஐசோடோப்: Z ஒன்று; N, A வேறு. எ.கா. ¹H, ²H, ³H.'],
[10,'Isobars: same A, different Z. Example: ¹⁴C and ¹⁴N.','ஐசோபார்: A ஒன்று; Z வேறு. எ.கா. ¹⁴C, ¹⁴N.'],
[20,'Isotones: same N, different Z. Example: ¹⁴C and ¹⁵N.','ஐசோடோன்: N ஒன்று; Z வேறு. எ.கா. ¹⁴C, ¹⁵N.'],
[28,'Remember: iso-TOPE = same place (Z); iso-BAR = same mass; iso-TONE = same neutrons.','நினைவு: ஐசோடோப் = Z; ஐசோபார் = A; ஐசோடோன் = N.']],
draw:function(a){
  var s=a.step;function nx(x,y,p,n,l){nuc(a,x,y,p,n,9,a.t);a.text(l,x,y+16,C.ink,5.4,'center',true)}
  if(s===0||s===3){nx(30,40,1,0,'¹H');nx(80,40,1,1,'²H');nx(130,40,1,2,'³H');a.text('same Z = 1',80,76,C.pos,6,'center',true)}
  if(s===1){nx(50,40,6,8,'¹⁴C  Z=6');nx(110,40,7,7,'¹⁴N  Z=7');a.text('same A = 14',80,76,C.fld,6,'center',true)}
  if(s===2){nx(50,40,6,8,'¹⁴C  N=8');nx(110,40,7,8,'¹⁵N  N=8');a.text('same N = 8',80,76,C.org,6,'center',true)}
}});
/* T11 size density */
R(I(11),{fig:'Section 9.11',dur:30,caps:[
[0,'Nuclear radius R = R₀ A^(1/3), R₀ = 1.2 fm (1 fm = 10⁻¹⁵ m).','அணுக்கரு ஆரம் R = R₀ A^(1/3), R₀ = 1.2 fm (1 fm = 10⁻¹⁵ m).'],
[9,'Volume ∝ A, so heavier nuclei are only slightly bigger.','கனஅளவு ∝ A; கனமானவை சிறிதே பெரியவை.'],
[17,'Density is the same for all nuclei: about 2.3 × 10¹⁷ kg/m³.','அனைத்து அணுக்கருக்கும் அடர்த்தி ஒன்றே: ≈ 2.3 × 10¹⁷ kg/m³.'],
[23,'A matchbox of nuclear matter would weigh about 100 million tonnes!','தீப்பெட்டி அளவு அணுக்கருப் பொருள் ≈ 10 கோடி டன்!']],
draw:function(a){
  var A=[4,27,64,208],i;var x=24;A.forEach(function(aa,i){var r=1.2*Math.pow(aa,1/3)*2.3;a.circ(26+i*38,45,r,'rgba(240,120,120,0.45)',C.pos,1);a.text('A='+aa,26+i*38,45+r+7,C.ink,4.8,'center',true)});
  if(a.step>=2)a.text('ρ ≈ 2.3×10¹⁷ kg/m³',80,12,C.fld,6.6,'center',true);if(a.step===3)a.tag('1 match box ≈ 10⁸ tonne',80,86,C.fld,6.4);if(a.step===0)a.tag('R = R₀ A^(1/3)',80,86,C.fld,6.6);
}});
/* T12 mass defect */
R(I(12),{fig:'Section 9.12',dur:34,caps:[
[0,'Mass of nucleus is less than the sum of its separate protons and neutrons.','அணுக்கரு நிறை, தனித்தனி புரோட்டான், நியூட்ரான் நிறைகளின் கூட்டலை விடக் குறைவு.'],
[9,'This missing mass is the mass defect Δm.','காணாமல் போன நிறை = நிறைக்குறைவு Δm.'],
[18,'It became energy that holds the nucleus together: E = Δm c².','அது அணுக்கருவைப் பிணைக்கும் ஆற்றலாக மாறியது: E = Δm c².'],
[26,'1 u = 931.5 MeV. Binding energy = Δm × 931.5 MeV.','1 u = 931.5 MeV. பிணைப்பாற்றல் = Δm × 931.5 MeV.']],
draw:function(a){
  nuc(a,30,40,2,2,10,a.t);a.text('separate nucleons',30,62,C.ink,4.8,'center',true);a.rect(18,70,24,4,'#6a9cc0',null);a.text('2 p + 2 n = 4.0319 u',30,82,C.ink,4.6,'center',true);
  a.text('→',60,40,C.ink,9,'center',true);nuc(a,98,40,2,2,6,a.t);a.text('⁴He nucleus',98,62,C.ink,4.8,'center',true);a.rect(86,70,24,4,'#6a9cc0',null);a.text('4.0015 u',98,82,C.ink,4.6,'center',true);
  if(a.step>=1){a.rect(112,70,8,4,C.pos,null);a.text('Δm',116,66,C.pos,5.4,'center',true);a.text('0.0304 u',132,76,C.pos,5.4,'center',true)}
  if(a.step>=2){a.arrow(106,34,140,22,C.org,1.2,3.4);a.text('energy',140,16,C.org,6,'center',true);a.tag('E = Δm c²',116,50,C.fld,6.4)}
  if(a.step===3)a.tag('28.3 MeV',116,86,C.fld,6);
}});
/* T13 BE curve */
R(I(13),{fig:'Figure 9.15 – Section 9.13',dur:34,caps:[
[0,'Plot binding energy per nucleon (BE/A) against mass number A.','ஒரு நியூக்ளியானுக்கான பிணைப்பாற்றல் (BE/A) – நிறை எண் A வரைபடம்.'],
[9,'It rises quickly, peaks near iron (A ≈ 56, 8.8 MeV): most stable.','விரைவாக உயர்ந்து இரும்பு (A ≈ 56, 8.8 MeV) அருகே உச்சம்: மிக நிலையானது.'],
[18,'Light nuclei: fusion moves them up the curve, releasing energy.','இலேசான கருக்கள்: இணைவு அவற்றை உயர்த்தி ஆற்றல் வெளிவிடும்.'],
[26,'Heavy nuclei: fission moves them up too, releasing energy.','கனமான கருக்கள்: பிளவும் உயர்த்தி ஆற்றல் வெளிவிடும்.']],
draw:function(a){
  ax(a,22,76,126,56,'A','BE/A');var pts=[],i;for(i=0;i<=60;i++){var A=1+i*4;var y=A<4?1.1+A*0.6:A<20?2.8+ (7.5-2.8)*(1-Math.exp(-(A-4)/6))+(A===16?0.6:0):8.8-(A-56)*0.0095*(A>56?1:0)-(A<56?Math.pow((56-A)/56,2)*1.4:0);pts.push([22+A*0.5,76-Math.max(0,y)*5.2])}
  var f=a.step===0?a.p(0,8):1;a.poly(pts.slice(0,Math.max(2,Math.floor(61*f))),null,C.fld,1.5,false);
  if(a.step>=1){a.circ(22+56*0.5,76-8.8*5.2,2.4,C.org);a.text('Fe',22+56*0.5,76-8.8*5.2-6,C.org,5.6,'center',true)}
  if(a.step===2){a.arrow(34,60,56,36,C.grn,1.1,3.2);a.text('fusion',38,30,C.grn,6,'center',true)}if(a.step===3){a.arrow(136,50,100,36,C.pos,1.1,3.2);a.text('fission',134,44,C.pos,6,'center',true)}
}});
/* T14 nuclear force */
R(I(14),{fig:'Section 9.14',dur:32,caps:[
[0,'Protons repel each other (Coulomb force). What holds the nucleus together?','புரோட்டான்கள் ஒன்றையொன்று விலக்கும் (கூலூம் விசை). அணுக்கருவைப் பிணைப்பது எது?'],
[9,'The strong nuclear force: attractive, very strong, but very short range (~ 2 fm).','வலிய அணுக்கரு விசை: கவர்ச்சி, மிக வலிது, ஆனால் மிகக் குறுகிய தொலைவு (~2 fm).'],
[18,'It acts between all nucleons, the same for p–p, n–n, p–n.','அனைத்து நியூக்ளியான்களுக்கும் இடையே; p–p, n–n, p–n ஒன்றே.'],
[25,'Stable nuclei need enough neutrons: N ≈ Z for light, N > Z for heavy.','நிலையான கருக்களுக்குப் போதுமான நியூட்ரான்: இலேசானவை N ≈ Z; கனமானவை N > Z.']],
draw:function(a){
  var s=a.step;if(s<=2){var d=s===0?30:s===1?a.lerp(30,6,a.p(9,15)):6;a.circ(80-d,45,6,C.pos);a.circ(80+d,45,6,C.pos);a.text('+',80-d,45,'#fff',7,'center',true);a.text('+',80+d,45,'#fff',7,'center',true);
    if(s===0){a.arrow(74-d*0+0,45,74-d*0-10,45,C.pos,1.2,3);a.arrow(86+d*0,45,96,45,C.pos,1.2,3);a.text('Coulomb repulsion',80,70,C.pos,6,'center',true)}else{a.text(d<12?'strong force ≫ repulsion':'attraction at ~2 fm',80,70,C.grn,6,'center',true)}}
  else{ax(a,22,76,120,56,'Z','N');a.line(22,76,22+100,76-100*0.56,'#cfd8df',0.5,[2,2]);var pts=[],Z;for(Z=1;Z<=82;Z+=1){var N=Z*(1+0.0075*Z);pts.push([22+Z*1.5,76-N*0.42])}a.poly(pts,null,C.fld,1.6,false);a.text('N = Z',50,36,C.ink,5.2,'center');a.text('stable nuclei',112,32,C.fld,5.4,'center',true)}
}});
/* T15 alpha decay */
R(I(15),{fig:'Section 9.15',dur:30,caps:[
[0,'A heavy unstable nucleus (e.g. uranium-238).','கனமான நிலையற்ற அணுக்கரு (எ.கா. யுரேனியம்-238).'],
[8,'It throws out an alpha particle: 2 protons + 2 neutrons (a helium nucleus).','ஆல்ஃபா துகளை வெளியேற்றும்: 2 புரோட்டான் + 2 நியூட்ரான் (ஹீலியம் கரு).'],
[16,'Z decreases by 2, A decreases by 4.','Z இல் 2, A இல் 4 குறையும்.'],
[22,'²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He','²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He']],
draw:function(a){
  var s=a.step;if(s===0)nuc(a,80,45,10,14,18,a.t);else{nuc(a,70-(s>=1?a.p(8,16)*10:0),45,s>=1?9:10,s>=1?13:14,17,a.t);var f=s===1?a.p(8,16):1;var ax1=80+ f*60;nuc(a,ax1,45-f*18,2,2,6,a.t);if(s>=1)a.text('α',ax1,45-f*18-10,C.org,6,'center',true)}
  if(s>=2){a.text('Z: 92 → 90',50,80,C.pos,6,'center',true);a.text('A: 238 → 234',110,80,C.fld,6,'center',true)}if(s===3)a.tag('²³⁸U → ²³⁴Th + ⁴He',80,12,C.fld,6.4);
}});
/* T16 beta decay */
R(I(16),{fig:'Section 9.16',dur:34,caps:[
[0,'Inside the nucleus a neutron changes to a proton.','அணுக்கருவுள் நியூட்ரான் புரோட்டானாக மாறும்.'],
[9,'It throws out an electron (β⁻ particle) and an antineutrino.','எலக்ட்ரான் (β⁻) மற்றும் எதிர் நியூட்ரினோவை வெளியேற்றும்.'],
[18,'Z increases by 1; A stays the same.','Z ஒன்று கூடும்; A மாறாது.'],
[25,'n → p + e⁻ + ν̄    ¹⁴₆C → ¹⁴₇N + e⁻ + ν̄','n → p + e⁻ + ν̄    ¹⁴₆C → ¹⁴₇N + e⁻ + ν̄']],
draw:function(a){
  var s=a.step;nuc(a,60,45,6,8,16,a.t);var f=s===0?0:s===1?a.p(9,17):1;
  if(s===0){a.circ(60,45,5,'#8a98a6');a.text('n',60,45,'#fff',6,'center',true)}
  if(s>=1){a.circ(60,45,5,C.pos);a.text('p',60,45,'#fff',6,'center',true);a.circ(60+f*60,45-f*14,2.6,C.neg);a.text('e⁻',60+f*60,45-f*14-6,C.neg,5.6,'center',true);a.circ(60+f*50,45+f*24,1.6,'#999');a.text('ν̄',60+f*50,45+f*24+6,'#777',5.4,'center',true)}
  if(s>=2){a.text('Z: 6 → 7',110,70,C.pos,6.6,'center',true);a.text('A same',110,80,C.fld,6.2,'center',true)}if(s===3)a.tag('n → p + e⁻ + ν̄',60,86,C.fld,6.2);
}});
/* T17 gamma */
R(I(17),{fig:'Section 9.17',dur:28,caps:[
[0,'After α or β decay the nucleus may be excited (extra energy).','α அல்லது β சிதைவுக்குப் பின் அணுக்கரு கிளர்வு நிலையில் இருக்கும்.'],
[8,'It drops to a lower level and releases a gamma ray (high-energy photon).','கீழ் நிலைக்கு வந்து காமா கதிர் (உயர் ஆற்றல் ஃபோட்டான்) வெளியிடும்.'],
[16,'γ has no charge and no mass. Z and A do not change.','γ க்கு மின்னூட்டம், நிறை இல்லை. Z, A மாறாது.'],
[22,'It is the most penetrating radiation.','இதுவே மிக ஊடுருவும் கதிர்வீச்சு.']],
draw:function(a){
  a.line(20,30,70,30,C.ink,1.6);a.line(20,70,70,70,C.ink,1.6);a.text('excited',45,24,C.ink,4.8,'center',true);a.text('ground',45,78,C.ink,4.8,'center',true);var s=a.step;var f=s<=0?0:a.p(8,14);
  a.circ(45,s===0?30:s>=1&&a.t<10?30:70,3,C.pos);var y=a.t<10||s===0?30:70;a.circ(45,y,3,C.pos);a.arrow(45,50,45,32,'#0000',0,0);if(s>=1&&a.t>10){var g=Math.min(1,(a.t-10)/6);var x=80+g*70;var pts=[],j;for(j=0;j<=20;j++)pts.push([80+ (x-80)*j/20,50-4*sin(j*1.2+a.t*6)]);a.poly(pts,null,C.pos,1,false);a.text('γ',x,40,C.pos,6.5,'center',true)}
  if(s>=2)a.text('ᴬ_Z X* → ᴬ_Z X + γ',80,86,C.fld,6.4,'center',true);if(s===3)a.text('penetrates lead!',120,70,C.org,5.6,'center',true);
}});
/* T18 decay law */
R(I(18),{fig:'Section 9.18',dur:38,caps:[
[0,'A sample has N₀ radioactive nuclei. Each decays at random.','மாதிரியில் N₀ கதிரியக்கக் கருக்கள்; ஒவ்வொன்றும் சீரற்று சிதையும்.'],
[10,'The more nuclei there are, the more decay per second: rate ∝ N.','அதிகக் கருக்கள் → அதிக சிதைவு: வீதம் ∝ N.'],
[19,'dN/dt = −λ N, where λ is the decay constant.','dN/dt = −λN; λ = சிதைவு மாறிலி.'],
[28,'N = N₀ e^(−λt): exponential decay.','N = N₀ e^(−λt): படிக்குறிய சிதைவு.']],
draw:function(a){
  var i;var N=a.step<=1?Math.exp(-(a.t%30)*0.06):Math.exp(-(a.t%30)*0.07);for(i=0;i<40;i++){var x=14+(i%8)*10,y=16+Math.floor(i/8)*10;var alive=(i*0.025)<N;a.circ(x,y,3,alive?C.pos:'#d0d7de')}
  ax(a,100,76,50,56,'t','N');var pts=[];for(i=0;i<=40;i++){var t=i/40*30;pts.push([100+i*1.25,76-52*Math.exp(-t*0.07)])}var n=Math.floor(41*Math.min(1,(a.t%30)/30));a.poly(pts.slice(0,Math.max(2,n)),null,C.fld,1.5,false);
  if(a.step===2)a.tag('dN/dt = −λN',80,86,C.fld,6.6);if(a.step===3)a.tag('N = N₀ e^(−λt)',80,86,C.fld,6.6);
}});
/* T19 half life */
R(I(19),{fig:'Figure 9.20 – Section 9.19',dur:38,caps:[
[0,'Half-life T½: time for half of the nuclei to decay.','அரை ஆயுள் T½: பாதிக் கருக்கள் சிதைய ஆகும் நேரம்.'],
[9,'After 1 half-life: ½ N₀ remains.','1 அரை ஆயுள்: ½ N₀ மீதம்.'],
[17,'After 2: ¼.  After 3: ⅛.','2 இல்: ¼.  3 இல்: ⅛.'],
[26,'T½ = 0.693 / λ.  After n half-lives N = N₀ / 2ⁿ.','T½ = 0.693/λ. n அரை ஆயுளில் N = N₀/2ⁿ.']],
draw:function(a){
  ax(a,20,76,120,56,'t','N');var pts=[],i;for(i=0;i<=60;i++){var t=i/60*3;pts.push([20+i*2,76-52*Math.pow(0.5,t)])}a.poly(pts,null,C.fld,1.5,false);var n=a.step===0?0:a.step===1?1:a.step===2?3:3;var k;for(k=0;k<=n;k++){var x=20+k*40,y=76-52*Math.pow(0.5,k);a.line(x,76,x,y,C.org,0.6,[2,2]);a.line(20,y,x,y,C.org,0.6,[2,2]);a.circ(x,y,2,C.org);a.text(k===0?'N₀':k===1?'N₀/2':k===2?'N₀/4':'N₀/8',x+4,y-4,C.org,5,'left',true);if(k>0)a.text(k+'T½',x,82,C.ink,5,'center',true)}
  if(a.step===3)a.tag('N = N₀ / 2ⁿ',110,20,C.fld,6.6);
}});
/* T20 carbon dating */
R(I(20),{fig:'Section 9.20',dur:36,caps:[
[0,'Living things take in carbon, including a little radioactive ¹⁴C from the air.','உயிரினங்கள் காற்றிலிருந்து சிறிது கதிரியக்க ¹⁴C உட்பட கார்பனை எடுக்கும்.'],
[9,'The ¹⁴C fraction stays constant while alive.','உயிருடன் இருக்கும்வரை ¹⁴C விகிதம் மாறாது.'],
[18,'After death no new ¹⁴C enters. The old ¹⁴C decays (T½ = 5730 years).','இறந்த பின் புதிய ¹⁴C இல்லை; இருப்பது சிதையும் (T½ = 5730 ஆண்டு).'],
[27,'Measure the remaining ¹⁴C → find the age of bones, wood, fossils.','மீதமுள்ள ¹⁴C அளந்து எலும்பு, மரம், படிமங்களின் வயதைக் காணலாம்.']],
draw:function(a){
  var alive=a.step<2;a.circ(30,22,8,alive?'#4aa84a':'#8a7a5a');a.rect(28,28,4,26,alive?'#7a5a2a':'#6a5a3a',null);a.text(alive?'alive':'dead',30,64,C.ink,5.4,'center',true);var i,frac=alive?1:Math.max(0.15,1-(a.t-18)/12*0.8);for(i=0;i<20;i++){var on=i<20*frac;a.circ(80+(i%5)*10,26+Math.floor(i/5)*10,3,on?C.org:'#d0d7de')}a.text('¹⁴C atoms',100,12,C.ink,5.6,'center',true);
  if(a.step>=2)a.text('t = 5730 y → ½',110,74,C.pos,5.6,'center',true);if(a.step===3)a.tag('age = (T½/0.693) ln(N₀/N)',80,87,C.fld,5.4);
}});
/* T21 neutrons discovery */
R(I(21),{fig:'Figure 9.21 – Section 9.21',dur:36,caps:[
[0,'Alpha particles from polonium hit beryllium.','பொலோனியத்தின் ஆல்ஃபா துகள்கள் பெரிலியத்தைத் தாக்கும்.'],
[9,'A strange, highly penetrating, neutral radiation comes out.','விசித்திரமான, அதிக ஊடுருவும், நடுநிலைக் கதிர்வீச்சு வெளிவரும்.'],
[18,'It knocks protons out of paraffin wax. Chadwick: it must be neutral particles with mass ≈ proton.','பாரஃபினிலிருந்து புரோட்டான்களை வெளியேற்றும். சாட்விக்: புரோட்டான் நிறை உள்ள நடுநிலைத் துகள் — நியூட்ரான்.'],
[28,'⁴₂He + ⁹₄Be → ¹²₆C + ¹₀n','⁴₂He + ⁹₄Be → ¹²₆C + ¹₀n']],
draw:function(a){
  a.rect(6,38,16,12,'#ddd','#888',0.7);a.text('Po (α)',14,56,C.ink,4.8,'center',true);a.rect(44,36,10,16,'#8a98a6','#555',0.7);a.text('Be',49,58,C.ink,5,'center',true);var i;for(i=0;i<3;i++){var f=(a.t*0.3+i/3)%1;a.circ(22+f*22,44,1.8,C.fld)}
  if(a.step>=1){a.line(54,44,90,44,'#999',1,[2,2]);for(i=0;i<3;i++){var f=(a.t*0.3+i/3)%1;a.circ(56+f*34,44,1.8,'#8a98a6')}a.text('n',72,38,C.ink,6,'center',true)}
  if(a.step>=2){a.rect(90,30,10,28,'rgba(255,240,180,0.7)','#bba',0.7);a.text('paraffin',95,66,C.ink,4.8,'center',true);for(i=0;i<3;i++){var f=(a.t*0.3+i/3)%1;a.circ(102+f*34,44-(i-1)*8*f,1.8,C.pos)}a.text('p',130,36,C.pos,6,'center',true)}
  if(a.step===3)a.tag('He + Be → C + n',90,87,C.fld,6.4);
}});
/* T22 fission */
R(I(22),{fig:'Figure 9.24 – Section 9.22',dur:36,caps:[
[0,'A slow neutron hits uranium-235.','மெதுவான நியூட்ரான் யுரேனியம்-235 ஐத் தாக்கும்.'],
[9,'The nucleus becomes unstable, wobbles and splits into two smaller nuclei (Ba and Kr).','அணுக்கரு நிலையற்று அதிர்ந்து இரு சிறு கருக்களாக (Ba, Kr) பிளக்கும்.'],
[18,'2 or 3 new neutrons come out, and about 200 MeV of energy is released.','2–3 புதிய நியூட்ரான்கள்; ≈ 200 MeV ஆற்றல் வெளிவரும்.'],
[26,'n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n + energy','n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n + ஆற்றல்']],
draw:function(a){
  var s=a.step;if(s===0){var f=Math.min(1,a.p(0,8));a.circ(14+f*46,45,2.2,'#8a98a6');nuc(a,80,45,8,10,12,a.t)}
  if(s===1){var w=1+0.8*sin(a.t*8);a.c.save();a.c.translate(80,45);a.c.scale(1+0.3*Math.min(1,a.p(9,16)),1-0.1*Math.min(1,a.p(9,16)));nuc(a,0,0,8,10,12,a.t);a.c.restore()}
  if(s>=2){var f=s===2?a.p(18,26):1;nuc(a,80-24*f,45-8*f,6,8,9,a.t);nuc(a,80+24*f,45+8*f,4,6,7,a.t);var i;for(i=0;i<3;i++){a.circ(80+ (i-1)*8+f*40*cos(i*2.1),45-f*26*sin(i*2.1+0.5),1.8,'#8a98a6')}a.text('¹⁴¹Ba',56,70,C.ink,5,'center',true);a.text('⁹²Kr',110,70,C.ink,5,'center',true);a.text('200 MeV',80,12,C.org,6.4,'center',true)}
  if(s===3)a.tag('n + ²³⁵U → Ba + Kr + 3n',80,87,C.fld,6);
}});
/* T23 chain reaction & reactor */
R(I(23),{fig:'Figures 9.25, 9.26 – Section 9.23',dur:44,caps:[
[0,'Each fission gives 2–3 neutrons. They cause more fissions: a chain reaction.','ஒவ்வொரு பிளவும் 2–3 நியூட்ரான்கள்; அவை மேலும் பிளவுகள்: சங்கிலி வினை.'],
[10,'Uncontrolled: atom bomb. Controlled: nuclear reactor.','கட்டுப்பாடற்றது: அணுகுண்டு. கட்டுப்படுத்தப்பட்டது: அணு உலை.'],
[20,'Reactor: fuel rods, moderator (slows neutrons), control rods (absorb neutrons).','உலை: எரிபொருள் கோல்கள், தணிப்பான் (நியூட்ரானை மெதுவாக்கும்), கட்டுப்பாட்டுக் கோல் (உட்கவரும்).'],
[30,'Coolant carries heat to make steam → turbine → electricity.','குளிர்விப்பான் வெப்பத்தைக் கடத்தி நீராவி → டர்பைன் → மின்சாரம்.']],
draw:function(a){
  var s=a.step;if(s<=1){var gen=Math.min(4,Math.floor((a.t%12)/2.2));var i,j;var lvl=[1,2,4,8,16];var xs=14;var y0=45;var g;for(g=0;g<=Math.min(gen,3);g++){var cnt=lvl[g];for(i=0;i<Math.min(cnt,8);i++){a.circ(20+g*34,45+(i-(Math.min(cnt,8)-1)/2)*9,3,g===gen?C.pos:'#8a98a6')}}a.text('chain reaction',80,84,C.ink,6,'center',true)}
  else{a.rect(20,16,60,50,'#dde3e8','#7b8895',1);var i;for(i=0;i<4;i++){a.rect(28+i*14,22,5,38,'#c0392b',null)}a.rect(26,12,50,4,'#555',null);a.text('fuel',38,70,C.pos,4.6,'center',true);a.text('control rods',50,10,C.ink,4.6,'center',true);a.text('moderator',50,78,C.fld,4.6,'center',true);
    if(s===3){a.line(80,40,110,40,C.org,1.8);a.circ(124,40,10,null,C.ink,0.8);a.c.save();a.c.translate(124,40);a.c.rotate(a.t*5);for(i=0;i<4;i++){a.c.rotate(PI/2);a.rect(0,-1,9,2,'#888',null)}a.c.restore();a.text('turbine',124,58,C.ink,4.8,'center',true);a.text('⚡',146,40,C.org,10,'center',true)}}
}});
/* T24 fusion */
R(I(24),{fig:'Section 9.24',dur:34,caps:[
[0,'Fusion: two light nuclei join to form a heavier one.','இணைவு: இரு இலேசான கருக்கள் இணைந்து கனமானதாகும்.'],
[9,'Example: hydrogen isotopes ²H + ³H → ⁴He + n + 17.6 MeV.','எ.கா. ²H + ³H → ⁴He + n + 17.6 MeV.'],
[18,'They repel (both +), so need very high temperature (10⁷–10⁸ K).','இரண்டும் + என்பதால் விலக்கும்; மிக அதிக வெப்பம் (10⁷–10⁸ K) தேவை.'],
[26,'The Sun and stars make energy by fusion.','சூரியன், விண்மீன்கள் இணைவால் ஆற்றல் பெறும்.']],
draw:function(a){
  var s=a.step;if(s<=1){var f=s===0?a.p(0,8):Math.min(1,a.p(9,15));var d=a.lerp(46,0,Math.min(1,(a.t%12)/9));if(s===1)d=a.lerp(40,0,Math.min(1,(a.t-9)/6));if(s===1&&a.t>15)d=0;nuc(a,80-d,45,1,1,7,a.t);nuc(a,80+d,45,1,2,8,a.t);if(d<2&&s===1){nuc(a,70,40,2,2,8,a.t);a.circ(100,30,2.4,'#8a98a6');a.text('n',104,26,C.ink,5.6,'left',true);a.text('17.6 MeV',80,76,C.org,6.4,'center',true)}}
  if(s===2){var i;for(i=0;i<10;i++){var x=20+ (i*37)%120+8*sin(a.t*6+i),y=20+ (i*23)%50+8*cos(a.t*7+i);a.circ(x,y,3,C.pos)}a.text('10⁷ – 10⁸ K',80,84,C.pos,7,'center',true)}
  if(s===3){a.circ(80,45,22,'#ffb02e');a.circ(80,45,28,'rgba(255,160,40,0.3)');a.text('Sun',80,45,'#fff',8,'center',true);var i;for(i=0;i<8;i++){var an=i*PI/4+a.t;a.line(80+30*cos(an),45+30*sin(an),80+40*cos(an),45+40*sin(an),'#ffb02e',1.2)}}
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(10,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI,abs=Math.abs;
function ax(a,x0,y0,w,h,xl,yl,neg){a.line(x0-(neg||0),y0,x0+w,y0,C.ink,0.5);a.line(x0,y0+(neg?h*0:0),x0,y0-h,C.ink,0.5);a.text(xl||'',x0+w,y0+5,C.ink,5,'center',true);a.text(yl||'',x0-2,y0-h-3,C.ink,5,'center',true)}
function lat(a,x,y,w,h,n,m,col){var i,j;for(i=0;i<n;i++)for(j=0;j<m;j++)a.circ(x+i*w/(n-1||1),y+j*h/(m-1||1),2,col||'#9aa7b3')}
function bands(a,x,y,w,vbT,gap,cbH,opts){a.rect(x,y+vbT,w,cbH,'rgba(224,137,43,0.25)',null);a.rect(x,y,w,vbT*0+0,null,null)}
function bd(a,x,w,cTop,cBot,vTop,vBot,cfill,vfill){a.rect(x,cTop,w,cBot-cTop,cfill||'rgba(224,137,43,0.3)','#b86b1b',0.8);a.rect(x,vTop,w,vBot-vTop,vfill||'rgba(42,123,227,0.3)','#2a6bc4',0.8)}
function diode(a,x,y,col,dir){var d=dir||1;a.poly([[x-5*d,y-6],[x-5*d,y+6],[x+5*d,y]],col||'#fff',C.ink,1);a.line(x+5*d,y-6,x+5*d,y+6,C.ink,1.4)}
/* T01 energy bands */
R(I(1),{fig:'Figure 10.1 – Section 10.1',dur:32,caps:[
[0,'In one atom electrons sit in sharp energy levels.','ஒரு அணுவில் எலக்ட்ரான்கள் தனித்த ஆற்றல் நிலைகளில்.'],
[8,'Many atoms close together in a solid: levels spread into bands.','திடப்பொருளில் பல அணுக்கள்: நிலைகள் பட்டைகளாக விரியும்.'],
[16,'Valence band (full of electrons) and conduction band (free electrons).','இணைதிறன் பட்டை (எலக்ட்ரான் நிறைவு), கடத்தும் பட்டை (தன்னிச்சை எலக்ட்ரான்).'],
[23,'The gap between them is the forbidden energy gap E_g.','இடைவெளி = தடையுறு ஆற்றல் இடைவெளி E_g.']],
draw:function(a){
  ax(a,14,84,0,70,'','E');var s=a.step;var n=s===0?1:s===1?5:5;if(s===0){[40,50,60].forEach(function(y){a.line(40,y,120,y,C.ink,1.6)});a.text('1s  2s  2p',130,50,C.grey,5,'center')}
  if(s===1){var k=a.p(8,15);[40,50,60].forEach(function(y){var i;for(i=0;i<5;i++)a.line(40,y+(i-2)*4*k,120,y+(i-2)*4*k,C.ink,1)})}
  if(s>=2){a.rect(40,14,80,22,'rgba(224,137,43,0.35)','#b86b1b',0.9);a.rect(40,52,80,24,'rgba(42,123,227,0.35)','#2a6bc4',0.9);a.text('conduction band',80,25,'#b86b1b',6,'center',true);a.text('valence band',80,64,'#2a6bc4',6,'center',true)}
  if(s===3){a.line(130,36,130,52,C.org,1);a.arrow(130,36,130,52,C.org,0.01,0.1);a.text('E_g',140,44,C.org,7,'left',true)}
}});
/* T02 classification */
R(I(2),{fig:'Figure 10.2 – Section 10.2',dur:34,caps:[
[0,'Conductor: bands overlap, no gap. Many free electrons.','கடத்தி: பட்டைகள் மேல்படியும்; இடைவெளி இல்லை; பல தன்னிச்சை எலக்ட்ரான்கள்.'],
[9,'Insulator: a large gap (> 3 eV). No free electrons.','காப்பான்: பெரிய இடைவெளி (> 3 eV); தன்னிச்சை எலக்ட்ரான் இல்லை.'],
[18,'Semiconductor: a small gap (~1 eV). Few electrons jump with a little energy.','குறைகடத்தி: சிறிய இடைவெளி (~1 eV); சிறிது ஆற்றலுடன் சில எலக்ட்ரான் தாவும்.'],
[27,'Silicon 1.1 eV, Germanium 0.7 eV, Diamond 5.4 eV.','சிலிக்கன் 1.1 eV, ஜெர்மானியம் 0.7 eV, வைரம் 5.4 eV.']],
draw:function(a){
  [[16,'Conductor',0],[66,'Insulator',22],[116,'Semiconductor',6]].forEach(function(b,i){var x=b[0],g=b[2];var show=a.step===i||a.step===3;a.al(show?1:0.25);var cTop=14,cBot=34-(i===0?10:0);var vTop=cBot+ (i===0?-6:g+10),vBot=vTop+26;if(i===0){a.rect(x,14,32,30,'rgba(224,137,43,0.35)','#b86b1b',0.8);a.rect(x,34,32,28,'rgba(42,123,227,0.35)','#2a6bc4',0.8)}else{a.rect(x,14,32,20,'rgba(224,137,43,0.35)','#b86b1b',0.8);a.rect(x,34+g+10,32,24,'rgba(42,123,227,0.35)','#2a6bc4',0.8)}
    a.text(b[1],x+16,76,C.ink,5.2,'center',true);if(i===2&&show){var f=(a.t*0.4)%1;a.circ(x+8,34+g+10-f*(g+10),1.8,C.neg);a.circ(x+22,34+g+10-((f+0.5)%1)*(g+10),1.8,C.neg)}if(i===0&&show){var j;for(j=0;j<3;j++)a.circ(x+6+((a.t*10+j*10)%22),32,1.8,C.neg)}a.al(1)});
  if(a.step===3)a.tag('Si 1.1 · Ge 0.7 · C 5.4 eV',80,87,C.fld,5.6);
}});
/* T03 intrinsic */
R(I(3),{fig:'Figure 10.3 – Section 10.3',dur:36,caps:[
[0,'Pure silicon: each atom shares 4 electrons with 4 neighbours (covalent bonds).','தூய சிலிக்கன்: ஒவ்வோர் அணுவும் 4 அண்டை அணுக்களுடன் 4 எலக்ட்ரான்களைப் பகிரும்.'],
[10,'At 0 K all electrons are bound: an insulator.','0 K இல் எல்லாம் பிணைப்பில்: காப்பான்.'],
[18,'At room temperature heat breaks a few bonds: a free electron and a hole.','அறை வெப்பத்தில் சில பிணைப்புகள் உடையும்: தன்னிச்சை எலக்ட்ரான் + துளை.'],
[27,'Electrons move one way, holes the other. n_e = n_h.','எலக்ட்ரான் ஒரு பக்கம், துளை மறுபக்கம். n_e = n_h.']],
draw:function(a){
  var i,j;for(i=0;i<4;i++)for(j=0;j<3;j++){var x=36+i*30,y=22+j*24;a.circ(x,y,5,'#9aa7b3');a.text('Si',x,y,'#fff',4.4,'center',true);if(i<3)a.line(x+5,y,x+25,y,C.neg,0.6,[1,2]);if(j<2)a.line(x,y+5,x,y+19,C.neg,0.6,[1,2])}
  if(a.step>=2){var x=66,y=46;a.circ(x+15,y,5,'rgba(0,0,0,0)');a.circ(x+15,y+0,2.2,null,C.pos,0.8);a.text('hole',x+15,y+10,C.pos,5,'center',true);var f=a.step===2?a.p(18,26):1;var mx=x+15+ f*40*(a.step===3?1:1)*0.0 +0;a.circ(x+30+ (a.step===3?(a.t*6%30):f*10),y-10,2,C.neg);a.text('e⁻',x+30,y-16,C.neg,5,'center',true)}
  if(a.step===3){a.arrow(70,78,110,78,C.neg,1,3);a.arrow(110,84,70,84,C.pos,1,3);a.text('e⁻ →',120,78,C.neg,5,'left',true);a.text('← hole',120,84,C.pos,5,'left',true)}
}});
/* T04 extrinsic */
R(I(4),{fig:'Figures 10.5, 10.6 – Section 10.4',dur:40,caps:[
[0,'Doping: add a tiny amount of impurity to silicon.','முக்கலப்பு (டோப்பிங்): சிலிக்கனில் சிறிது மாசு சேர்த்தல்.'],
[9,'n-type: add phosphorus (5 valence electrons). One extra electron is free.','n-வகை: பாஸ்பரஸ் (5 இணைதிறன் எலக்ட்ரான்) சேர்க்க; ஒரு எலக்ட்ரான் மிகுதி.'],
[19,'p-type: add boron (3 electrons). One bond is missing: a hole.','p-வகை: போரான் (3 எலக்ட்ரான்) சேர்க்க; ஒரு பிணைப்பு குறை: துளை.'],
[29,'n-type: majority electrons. p-type: majority holes. Both stay neutral.','n: பெரும்பான்மை எலக்ட்ரான். p: பெரும்பான்மை துளை. இரண்டும் நடுநிலை.']],
draw:function(a){
  function crystal(x,imp,lab,col){var i,j;for(i=0;i<3;i++)for(j=0;j<3;j++){var xx=x+i*22,yy=24+j*22;var isI=i===1&&j===1;a.circ(xx,yy,5,isI?col:'#9aa7b3');a.text(isI?lab:'Si',xx,yy,'#fff',4.2,'center',true);if(i<2)a.line(xx+5,yy,xx+17,yy,C.neg,0.5,[1,2]);if(j<2)a.line(xx,yy+5,xx,yy+17,C.neg,0.5,[1,2])}}
  var s=a.step;if(s===0||s===1||s===3){crystal(10,1,'P','#e0892b');if(s>=1){a.circ(54+ (a.t*5%14)*0.0+8*sin(a.t*2),46-10*cos(a.t*2)*0 -9,2.2,C.neg);a.text('free e⁻',72,32,C.neg,5,'left',true);a.text('n-type',30,82,C.org,6,'center',true)}}
  if(s===2||s===3){crystal(s===3?84:44,1,'B','#2a6bc4');a.circ((s===3?84:44)+22+ 11,46,2.4,null,C.pos,1);a.text('hole',(s===3?84:44)+36,60,C.pos,5,'left',true);a.text('p-type',s===3?104:64,82,C.fld,6,'center',true)}
}});
/* T05 pn junction */
R(I(5),{fig:'Figure 10.8 – Section 10.5',dur:44,caps:[
[0,'Join a p-type and an n-type crystal.','p-வகை, n-வகைப் படிகங்களை இணைக்க.'],
[9,'Diffusion: electrons go to p-side, holes go to n-side.','விரவல்: எலக்ட்ரான் p-பக்கம், துளை n-பக்கம் செல்லும்.'],
[19,'Near the junction they meet and cancel: leaves fixed ions, the depletion layer.','சந்திப்பு அருகே சந்தித்து அழிகின்றன; நிலையான அயனிகள்: வறிதாக்கப்பட்ட அடுக்கு.'],
[29,'These ions make an electric field: barrier potential (Si 0.7 V, Ge 0.3 V).','இவ்வயனிகள் மின்புலம்: தடை மின்னழுத்தம் (Si 0.7 V, Ge 0.3 V).'],
[38,'Field stops further diffusion: equilibrium.','புலம் மேலும் விரவலைத் தடுக்கும்: சமநிலை.']],
draw:function(a){
  a.rect(20,24,60,40,'rgba(42,123,227,0.18)','#2a6bc4',0.8);a.rect(80,24,60,40,'rgba(224,137,43,0.18)','#b86b1b',0.8);a.text('p',50,20,C.fld,6,'center',true);a.text('n',110,20,C.org,6,'center',true);var s=a.step,i;
  var dep=s<2?0:s===2?a.p(19,27):1;var w=dep*16;
  for(i=0;i<6;i++){var y=30+(i%3)*14,x=24+ (i<3?0:20)*1;var hx=26+ (i*13)%48;if(hx<80-w)a.circ(hx,30+ (i%3)*14,2,null,C.pos,0.9)}for(i=0;i<6;i++){var ex=84+(i*13)%48;if(ex>80+w)a.circ(ex,30+(i%3)*14,2,C.neg)}
  if(s>=1&&s<=2){for(i=0;i<3;i++){var f=(a.t*0.3+i/3)%1;a.arrow(76-f*16,36+i*10,70-f*0,36+i*10,'#0000',0,0);a.circ(84-f*20,34+i*12,1.8,C.neg);a.circ(76+f*20,40+i*12,1.8,C.pos)}}
  if(s>=2){a.rect(80-w,24,w*2,40,'rgba(150,150,150,0.25)',null);var k;for(k=0;k<3;k++){a.text('−',80-w/2,32+k*13,C.neg,6,'center',true);a.text('+',80+w/2,32+k*13,C.pos,6,'center',true)}a.text('depletion',80,72,C.ink,5,'center',true)}
  if(s>=3){a.arrow(80+w,50,80-w,50,C.org,1,3);a.text('E',80,46,C.org,6,'center',true)}if(s===3)a.tag('V_b: Si 0.7 V',80,87,C.fld,6.2);
}});
/* T06 pn diode */
R(I(6),{fig:'Figures 10.10, 10.11 – Section 10.6',dur:40,caps:[
[0,'Diode symbol: arrow (p side, anode) → bar (n side, cathode).','டையோடு குறியீடு: அம்பு (p-பக்கம், அனோடு) → கோடு (n-பக்கம், கேத்தோடு).'],
[9,'Forward bias: + to p, − to n. The barrier shrinks; current flows.','முன்னோக்கு: + → p, − → n. தடை குறையும்; மின்னோட்டம்.'],
[19,'Reverse bias: − to p, + to n. The barrier grows; almost no current.','பின்னோக்கு: − → p, + → n. தடை அதிகரிக்கும்; மின்னோட்டம் இல்லை.'],
[29,'A diode conducts in one direction only.','டையோடு ஒரே திசையில் மட்டும் கடத்தும்.']],
draw:function(a){
  var s=a.step;if(s===0){diode(a,80,45,'#fff');a.text('p  anode',60,62,C.fld,5.6,'center',true);a.text('n  cathode',104,62,C.org,5.6,'center',true)}
  else{var fw=s===1||(s===3&&Math.floor(a.t/3)%2===0);a.rect(36,30,38,20,'rgba(42,123,227,0.2)','#2a6bc4',0.8);a.rect(76,30,38,20,'rgba(224,137,43,0.2)','#b86b1b',0.8);var w=fw?3:12;a.rect(75-w,30,w*2,20,'rgba(150,150,150,0.35)',null);K.cell(a,76,74,'');a.wire([[36,40],[22,40],[22,74],[70,74]]);a.wire([[114,40],[128,40],[128,74],[82,74]]);a.text(fw?'+':'−',70,70,fw?C.pos:C.neg,6,'center',true);
    if(fw){a.flow([[22,74],[22,40],[36,40],[114,40],[128,40],[128,74]],6,0.05,C.pos,1.1);a.text('current flows',80,90,C.grn,6,'center',true)}else{a.text('≈ no current',80,90,C.pos,6,'center',true)}}
}});
/* T07 diode characteristics */
R(I(7),{fig:'Figures 10.12, 10.13 – Section 10.7',dur:36,caps:[
[0,'Forward bias: current is tiny until the knee voltage (Si 0.7 V).','முன்னோக்கு: முழங்கால் மின்னழுத்தம் (Si 0.7 V) வரை மின்னோட்டம் மிகச் சிறிது.'],
[9,'After the knee, current rises steeply.','முழங்காலுக்குப் பின் மின்னோட்டம் விரைந்து உயரும்.'],
[18,'Reverse bias: a very small leakage current (μA).','பின்னோக்கு: மிகச் சிறிய கசிவு மின்னோட்டம் (μA).'],
[26,'At a large reverse voltage: breakdown, current suddenly large.','அதிகப் பின்னோக்கு மின்னழுத்தத்தில்: முறிவு; மின்னோட்டம் திடீரென உயரும்.']],
draw:function(a){
  a.line(20,60,148,60,C.ink,0.5);a.line(86,86,86,8,C.ink,0.5);a.text('V',150,66,C.ink,5.5,'center',true);a.text('I',90,10,C.ink,5.5,'center',true);var pts=[],i;for(i=0;i<=60;i++){var V=-1+i/60*2.2;var I;if(V>0.65)I=Math.pow((V-0.65)*6,1.6)*4;else if(V>0)I=0.2*V;else I=-0.5;pts.push([86+V*52,60-I*5])}
  var f=a.step===0?0.6:a.step===1?1:1;var shown=a.step===0?pts.filter(function(p){return p[0]>=86&&p[0]<=86+0.7*52}):a.step===1?pts.filter(function(p){return p[0]>=86}):pts;a.poly(shown,null,C.fld,1.6,false);
  if(a.step>=0)a.text('knee 0.7 V',86+0.7*52,66,C.org,5,'center',true);if(a.step>=2){a.text('leakage',48,66,C.ink,5,'center',true)}if(a.step===3){var bp=[[26,60],[26,84]];a.line(26,60,26,84,C.pos,1.6);a.text('breakdown',36,84,C.pos,5.4,'left',true)}
}});
/* T08 half-wave rectification */
R(I(8),{fig:'Figure 10.15 – Section 10.8',dur:36,caps:[
[0,'AC input: positive half, then negative half.','AC உள்ளீடு: நேர் அரை, எதிர் அரைச் சுற்று.'],
[9,'In the positive half the diode conducts: current flows through the load.','நேர் அரையில் டையோடு கடத்தும்; சுமை வழியே மின்னோட்டம்.'],
[18,'In the negative half the diode blocks: no output.','எதிர் அரையில் டையோடு தடுக்கும்; வெளியீடு இல்லை.'],
[26,'Output: pulsating DC (half-wave rectifier).','வெளியீடு: துடிப்பு DC (அரை அலை திருத்தி).']],
draw:function(a){
  a.circ(16,30,7,null,C.ink,0.8);a.text('~',16,31,C.ink,7,'center',true);a.wire([[16,23],[16,14],[40,14]]);diode(a,46,14,'#fff');a.wire([[52,14],[70,14],[70,24]]);a.rect(66,24,8,20,'#fbe8d2','#c2701b',0.9,1.5);a.wire([[70,44],[70,50],[16,50],[16,37]]);a.text('R',80,34,C.ink,5.4,'left',true);
  ax(a,92,26,60,16,'t','');ax(a,92,66,60,16,'t','');var i,p1=[],p2=[];var n=Math.floor(60*Math.min(1,(a.t%18)/12+0.05));for(i=0;i<=60;i++){var v=sin(i*0.21);p1.push([92+i,26-12*v]);p2.push([92+i,66-12*Math.max(0,v)])}
  var up=a.step===0?1:a.step===3?60:Math.min(60,Math.floor((a.t%18)/18*60));a.poly(p1.slice(0,up+1),null,C.fld,1.2,false);if(a.step>=1)a.poly(p2.slice(0,up+1),null,C.org,1.4,false);a.text('in',90,12,C.fld,5,'center',true);a.text('out',90,52,C.org,5,'center',true);
}});
/* T09 full-wave */
R(I(9),{fig:'Figure 10.17 – Section 10.9',dur:36,caps:[
[0,'Bridge rectifier: four diodes.','பிரிட்ஜ் திருத்தி: நான்கு டையோடுகள்.'],
[9,'Positive half: two diodes conduct; current goes through the load downwards.','நேர் அரை: இரு டையோடு கடத்தும்; சுமையில் கீழ்நோக்கி மின்னோட்டம்.'],
[18,'Negative half: the other two conduct; the current still goes the same way.','எதிர் அரை: மற்ற இரண்டு கடத்தும்; திசை மாறாது.'],
[26,'Output: both halves used, always in one direction (full-wave).','வெளியீடு: இரு அரையும் பயன்; ஒரே திசை (முழு அலை).']],
draw:function(a){
  a.circ(14,45,7,null,C.ink,0.8);a.text('~',14,46,C.ink,7,'center',true);var pos=(a.step===1)||(a.step>=2&&Math.floor(a.t*0.5)%2===0);a.wire([[14,38],[14,22],[42,22]]);a.wire([[14,52],[14,68],[42,68]]);
  a.poly([[42,22],[56,12],[70,22],[56,32]],null,C.ink,0.8);a.poly([[42,68],[56,58],[70,68],[56,78]],null,C.ink,0.8);
  [[49,17,1],[63,17,1],[49,73,1],[63,73,1]].forEach(function(d,i){var on=(pos&&(i===1||i===2))||(!pos&&(i===0||i===3));a.circ(d[0],d[1],3,on?C.grn:'#d0d7de')});
  a.wire([[70,22],[84,22],[84,30]]);a.rect(80,30,8,20,'#fbe8d2','#c2701b',0.9,1.5);a.wire([[84,50],[84,68],[70,68]]);a.text('R',94,40,C.ink,5.4,'left',true);
  ax(a,104,30,48,14,'','');ax(a,104,72,48,14,'','');var i,p1=[],p2=[];for(i=0;i<=48;i++){var v=sin(i*0.26);p1.push([104+i,30-11*v]);p2.push([104+i,72-11*abs(v)])}var up=a.step===3?48:Math.min(48,Math.floor((a.t%18)/18*48));a.poly(p1.slice(0,up+1),null,C.fld,1.2,false);a.poly(p2.slice(0,up+1),null,C.org,1.4,false);
}});
/* T10 breakdown */
R(I(10),{fig:'Section 10.10',dur:34,caps:[
[0,'Large reverse voltage across a junction.','சந்திப்பில் அதிகப் பின்னோக்கு மின்னழுத்தம்.'],
[9,'Zener breakdown: very strong field pulls electrons out of bonds (thin, heavily doped junction, < 5 V).','செனர் முறிவு: வலிய புலம் பிணைப்பிலிருந்து எலக்ட்ரான்களை இழுக்கும் (மெல்லிய, அடர் டோப் சந்திப்பு, < 5 V).'],
[19,'Avalanche breakdown: fast carriers knock out more electrons, like a chain (> 6 V).','அவலாஞ்சு முறிவு: வேகத் துகள்கள் மேலும் எலக்ட்ரான்களைத் தட்டும்; சங்கிலி (> 6 V).'],
[27,'Both give a sudden large current at the breakdown voltage.','இரண்டிலும் முறிவு மின்னழுத்தத்தில் திடீர் பெரிய மின்னோட்டம்.']],
draw:function(a){
  a.rect(30,26,50,24,'rgba(42,123,227,0.2)','#2a6bc4',0.8);a.rect(80,26,50,24,'rgba(224,137,43,0.2)','#b86b1b',0.8);a.text('p',55,22,C.fld,5.6,'center',true);a.text('n',105,22,C.org,5.6,'center',true);a.arrow(60,62,100,62,C.org,1,3);a.text('E strong',80,70,C.org,5.4,'center',true);var s=a.step,i;
  if(s===1){for(i=0;i<4;i++){var f=(a.t*0.4+i/4)%1;a.circ(60+f*40,36+i*3,1.8,C.neg)}}
  if(s>=2){for(i=0;i<3;i++){var f=(a.t*0.3+i/3)%1;var x=60+f*40;a.circ(x,34+i*5,2,C.neg);if(f>0.5){a.circ(x+4,40+i*5,1.6,C.neg);a.circ(x+8,30+i*5,1.6,C.neg)}}}
  if(s===3){ax(a,40,84,90,16,'','');a.line(40,84,100,84,C.fld,1.2);a.line(100,84,102,60,C.pos,1.6)}
}});
/* T11 zener */
R(I(11),{fig:'Figures 10.20, 10.21 – Section 10.11',dur:36,caps:[
[0,'Zener diode symbol. It is used in reverse bias.','செனர் டையோடு குறியீடு; பின்னோக்கு மின்னழுத்தத்தில் பயன்படும்.'],
[9,'At the Zener voltage V_z the current rises sharply but the voltage stays nearly constant.','V_z இல் மின்னோட்டம் விரைந்து உயரும்; மின்னழுத்தம் கிட்டத்தட்ட மாறாது.'],
[18,'Use: voltage regulator. Input V changes, output stays at V_z.','பயன்: மின்னழுத்த ஒழுங்குபடுத்தி. உள்ளீடு மாறினும் வெளியீடு V_z.'],
[27,'A series resistor R_s limits the current.','தொடர் மின்தடை R_s மின்னோட்டத்தை வரம்பிடும்.']],
draw:function(a){
  if(a.step===0){diode(a,80,45,'#fff');a.line(75,38,72,36,C.ink,1.4);a.line(85,52,88,54,C.ink,1.4)}
  if(a.step===1){a.line(40,50,148,50,C.ink,0.5);a.line(100,10,100,86,C.ink,0.5);a.line(100,50,50,50,C.fld,1.2);a.line(50,50,48,80,C.pos,1.6);a.text('V_z',48,46,C.org,6,'center',true)}
  if(a.step>=2){K.cell(a,14,70,'');a.wire([[14,62],[14,30],[40,30]]);K.res(a,40,26,24,'');a.wire([[64,30],[100,30]]);a.circ(100,30,1.2,C.ink);a.wire([[100,30],[100,40]]);diode(a,100,50,'#fff',1);a.c.save();a.c.translate(100,50);a.c.rotate(PI/2);a.c.restore();a.wire([[100,60],[100,70],[14,70]]);a.wire([[100,30],[130,30],[130,70],[100,70]]);a.text('R_s',52,20,C.ink,5.4,'center',true);a.text('load',136,50,C.ink,5.2,'left',true);var vin=a.step===2?(sin(a.t*1.4)>0?12:8):10;a.text('V_in '+vin+' V',24,14,C.pos,5.4,'left',true);a.text('V_out = 5.6 V',110,14,C.grn,5.4,'left',true)}
}});
/* T12 LED */
R(I(12),{fig:'Figure 10.22 – Section 10.12',dur:34,caps:[
[0,'LED = light emitting diode, forward biased.','LED = ஒளி உமிழும் டையோடு; முன்னோக்கு.'],
[9,'Electrons cross the junction and meet holes: they drop to a lower energy.','எலக்ட்ரான்கள் சந்திப்பைக் கடந்து துளைகளுடன் இணைந்து குறைந்த ஆற்றலுக்கு வரும்.'],
[18,'The extra energy comes out as a photon of light: hν ≈ E_g.','மிகுந்த ஆற்றல் ஒளி ஃபோட்டானாக: hν ≈ E_g.'],
[26,'Colour depends on E_g. Uses: indicators, displays, lamps.','நிறம் E_g ஐப் பொறுத்தது. பயன்: காட்டி, திரை, விளக்கு.']],
draw:function(a){
  a.rect(36,34,42,18,'rgba(42,123,227,0.2)','#2a6bc4',0.8);a.rect(78,34,42,18,'rgba(224,137,43,0.2)','#b86b1b',0.8);K.cell(a,78,74,'');a.wire([[36,44],[22,44],[22,74],[72,74]]);a.wire([[120,44],[134,44],[134,74],[84,74]]);var s=a.step,i;
  if(s>=1){for(i=0;i<3;i++){var f=(a.t*0.3+i/3)%1;a.circ(120-f*40,40+i*5,1.8,C.neg);a.circ(40+f*40,40+i*5,1.8,null,C.pos,0.9)}}
  if(s>=2){for(i=0;i<3;i++){var f=(a.t*0.5+i/3)%1;a.arrow(78,34,78+f*20-6,34-f*24,'#e83a3a',0.01,0.1);a.circ(78+f*22,34-f*26,1.6,'#e83a3a')}a.text('light',92,8,'#e83a3a',6,'center',true)}
  if(s===3){['#e83a3a','#2ac04a','#2a6bf0'].forEach(function(c,i){a.circ(56+i*24,18,5,c)});a.text('red · green · blue',80,84,C.ink,5.6,'center',true)}
}});
/* T13 photodiode */
R(I(13),{fig:'Section 10.13',dur:30,caps:[
[0,'Photodiode: reverse biased. In the dark: tiny current.','ஃபோட்டோடையோடு: பின்னோக்கு; இருளில் மிகச் சிறு மின்னோட்டம்.'],
[8,'Light with hν > E_g falls on the junction: electron–hole pairs form.','hν > E_g ஒளி சந்திப்பில்: எலக்ட்ரான்–துளை ஜோடி உருவாகும்.'],
[16,'The field sweeps them apart: current rises with light intensity.','புலம் அவற்றைப் பிரிக்கும்: ஒளி செறிவுடன் மின்னோட்டம் உயரும்.'],
[23,'Uses: light sensors, remote receivers, optical communication.','பயன்: ஒளி உணரி, ரிமோட் பெறுவி, ஒளித் தொடர்பு.']],
draw:function(a){
  a.rect(36,34,42,18,'rgba(42,123,227,0.2)','#2a6bc4',0.8);a.rect(78,34,42,18,'rgba(224,137,43,0.2)','#b86b1b',0.8);K.cell(a,78,74,'');a.wire([[36,44],[22,44],[22,74],[84,74]]);a.wire([[120,44],[134,44],[134,74],[72,74]]);a.text('−',90,70,C.neg,6,'center',true);var s=a.step,i;
  if(s>=1){for(i=0;i<3;i++){var f=(a.t*0.5+i/3)%1;var x=70+i*4;a.circ(x,34- (1-f)*0,0,'#000');a.line(60+i*10,6,74+i*3,34,'#f0b030',0.8)}a.text('light',50,8,'#d09020',5.6,'center',true)}
  if(s>=2){for(i=0;i<3;i++){var f=(a.t*0.3+i/3)%1;a.circ(78+f*30,40+i*4,1.8,C.neg);a.circ(78-f*30,40+i*4,1.8,null,C.pos,0.9)}a.text('I ∝ light',130,60,C.org,6,'center',true)}
}});
/* T14 solar cell */
R(I(14),{fig:'Figure 10.24 – Section 10.14',dur:36,caps:[
[0,'A solar cell is a large p–n junction with a thin top layer.','சூரிய மின்கலம் = மெல்லிய மேல் அடுக்குடன் பெரிய p–n சந்திப்பு.'],
[9,'Sunlight makes electron–hole pairs in the depletion region.','சூரிய ஒளி வறிதாக்கப் பகுதியில் எலக்ட்ரான்–துளை ஜோடிகளை உருவாக்கும்.'],
[18,'The junction field pushes electrons to n, holes to p: a voltage appears.','சந்திப்புப் புலம் எலக்ட்ரான்களை n-க்கும், துளைகளை p-க்கும் தள்ளும்: மின்னழுத்தம்.'],
[27,'Connect a load: current flows. Sunlight → electricity.','சுமை இணைக்க: மின்னோட்டம். சூரிய ஒளி → மின்சாரம்.']],
draw:function(a){
  a.circ(20,16,8,'#ffc247');a.rect(40,34,80,10,'rgba(224,137,43,0.3)','#b86b1b',0.8);a.rect(40,44,80,22,'rgba(42,123,227,0.25)','#2a6bc4',0.8);a.text('n',46,39,C.org,5,'left',true);a.text('p',46,56,C.fld,5,'left',true);var s=a.step,i;
  for(i=0;i<4;i++){a.line(30+i*4,18+i*3,60+i*14,42,'#f0b030',0.8)}if(s>=1){for(i=0;i<3;i++){var f=(a.t*0.3+i/3)%1;if(s>=2){a.circ(60+i*14,42-f*6,1.8,C.neg);a.circ(60+i*14,42+f*10,1.8,null,C.pos,0.9)}else a.circ(60+i*14,42,1.8,C.neg)}}
  if(s===3){a.wire([[40,38],[28,38],[28,74],[74,74]]);K.bulb(a,86,74,6,1,'');a.wire([[92,74],[130,74],[130,56],[120,56]]);a.flow([[28,74],[28,38],[40,38]],3,0.05,C.pos,0.9)}
}});
/* T15 BJT */
R(I(15),{fig:'Figure 10.26 – Section 10.15',dur:36,caps:[
[0,'A bipolar junction transistor: three layers and three terminals.','BJT: மூன்று அடுக்குகள், மூன்று முனைகள்.'],
[9,'n-p-n: thin p base between n emitter and n collector.','n-p-n: n உமிழ்வி, n சேகரிப்பிக்கு இடையே மெல்லிய p அடிவாய்.'],
[19,'Emitter: heavily doped, emits carriers. Base: thin, lightly doped. Collector: larger, collects.','உமிழ்வி: அடர் டோப், கடத்தி வழங்கும். அடிவாய்: மெல்லிய, குறைவு டோப். சேகரிப்பி: பெரியது, சேகரிக்கும்.'],
[27,'Symbols: arrow on emitter points out for n-p-n, in for p-n-p.','குறியீடு: உமிழ்வி அம்பு n-p-n இல் வெளியே, p-n-p இல் உள்ளே.']],
draw:function(a){
  var s=a.step;if(s<=2){a.rect(24,30,32,28,'rgba(224,137,43,0.3)','#b86b1b',0.8);a.rect(56,30,12,28,'rgba(42,123,227,0.3)','#2a6bc4',0.8);a.rect(68,30,44,28,'rgba(224,137,43,0.3)','#b86b1b',0.8);a.text('n',40,44,C.org,7,'center',true);a.text('p',62,44,C.fld,6.5,'center',true);a.text('n',90,44,C.org,7,'center',true);
    if(s>=1){a.text('E',40,70,C.ink,6,'center',true);a.text('B',62,70,C.ink,6,'center',true);a.text('C',90,70,C.ink,6,'center',true)}if(s===2){a.text('heavy',40,24,C.org,5,'center',true);a.text('thin',62,24,C.fld,5,'center',true);a.text('large',90,24,C.org,5,'center',true)}}
  else{[[44,'n-p-n',1],[118,'p-n-p',-1]].forEach(function(t){var x=t[0];a.circ(x,45,12,null,C.ink,0.8);a.line(x-4,35,x-4,55,C.ink,1.6);a.line(x-16,45,x-4,45,C.ink,1.2);a.line(x-4,40,x+8,32,C.ink,1.2);a.line(x-4,50,x+8,58,C.ink,1.2);if(t[2]>0)a.arrow(x+0,52.5,x+8,58,C.ink,1.2,3.2);else a.arrow(x+8,58,x,52.5,C.ink,1.2,3.2);a.text(t[1],x,78,C.ink,6,'center',true);a.text('B',x-20,41,C.ink,5,'center');a.text('C',x+10,28,C.ink,5,'center');a.text('E',x+10,64,C.ink,5,'center')})}
}});
/* T16 configs */
R(I(16),{fig:'Section 10.16',dur:34,caps:[
[0,'A transistor has 3 terminals, but a circuit needs 2 input + 2 output.','டிரான்சிஸ்டருக்கு 3 முனை; சுற்றுக்கு 2 உள்ளீடு + 2 வெளியீடு.'],
[8,'So one terminal is common: Common Base (CB).','எனவே ஒரு முனை பொது: பொது அடிவாய் (CB).'],
[16,'Common Emitter (CE): most used; gives voltage and current gain.','பொது உமிழ்வி (CE): அதிகம் பயன்; மின்னழுத்த, மின்னோட்ட ஈட்டம்.'],
[24,'Common Collector (CC): emitter follower, used for matching.','பொது சேகரிப்பி (CC): உமிழ்வி பின்தொடர்பி; பொருத்தத்துக்கு.']],
draw:function(a){
  var s=a.step;function tr(x){a.circ(x,45,12,null,C.ink,0.8);a.line(x-4,35,x-4,55,C.ink,1.6);a.line(x-16,45,x-4,45,C.ink,1.2);a.line(x-4,40,x+8,32,C.ink,1.2);a.line(x-4,50,x+8,58,C.ink,1.2);a.arrow(x,52.5,x+8,58,C.ink,1.2,3.2)}
  tr(80);var com=s===1?'B':s===2?'E':s===3?'C':'';var lab={B:[80-20,45],C:[90,30],E:[90,62]};
  if(s>=1){var pt=com==='B'?[60,45]:com==='C'?[88,32]:[88,58];a.circ(pt[0],pt[1],4,null,C.org,1.6);a.text('common',pt[0]+ (com==='B'?-18:18),pt[1]+ (com==='B'?8:0),C.org,5.2,'center',true);a.text(com==='B'?'CB':com==='E'?'CE':'CC',80,84,C.fld,8,'center',true)}
  if(s===0){a.text('B',62,41,C.ink,5.4,'center');a.text('C',92,28,C.ink,5.4,'center');a.text('E',92,64,C.ink,5.4,'center')}
}});
/* T17 common base action */
R(I(17),{fig:'Figure 10.31 – Section 10.17',dur:44,caps:[
[0,'n-p-n transistor: emitter–base junction forward biased, base–collector reverse biased.','n-p-n: உமிழ்வி–அடிவாய் முன்னோக்கு, அடிவாய்–சேகரிப்பி பின்னோக்கு.'],
[10,'Emitter pushes electrons into the base.','உமிழ்வி எலக்ட்ரான்களை அடிவாய்க்குள் தள்ளும்.'],
[19,'The base is thin: only ~1–5 % recombine; the rest cross to the collector.','அடிவாய் மெல்லியது: ~1–5% மட்டும் இணையும்; மீதம் சேகரிப்பிக்குச் செல்லும்.'],
[29,'Current gain α = I_C / I_E  (about 0.95–0.99).','மின்னோட்ட ஈட்டம் α = I_C / I_E (≈ 0.95–0.99).'],
[37,'I_E = I_B + I_C','I_E = I_B + I_C']],
draw:function(a){
  a.rect(20,30,36,26,'rgba(224,137,43,0.3)','#b86b1b',0.8);a.rect(56,30,8,26,'rgba(42,123,227,0.3)','#2a6bc4',0.8);a.rect(64,30,40,26,'rgba(224,137,43,0.3)','#b86b1b',0.8);a.text('E',38,44,C.org,6.4,'center',true);a.text('B',60,24,C.fld,5.6,'center',true);a.text('C',84,44,C.org,6.4,'center',true);
  K.cell(a,34,76,'');K.cell(a,86,76,'');var s=a.step,i;if(s>=1){for(i=0;i<6;i++){var f=(a.t*0.3+i/6)%1;var x=24+f*80;var lost=i%6===0&&s>=2&&x>60;if(!lost)a.circ(x,38+(i%3)*8,1.8,C.neg);else a.circ(60,50+ (f*10)%10,1.8,C.neg)}}
  if(s>=2){a.text('few recombine',60,70,C.pos,5.2,'center',true);a.arrow(60,62,60,70,C.pos,0.01,0)}
  if(s>=3){a.text('I_E',20,20,C.org,6,'left',true);a.text('I_C',100,20,C.org,6,'left',true);a.text('I_B',60,16,C.pos,5.6,'center',true);a.tag('α = I_C / I_E',130,40,C.fld,5.6)}if(s===4)a.tag('I_E = I_B + I_C',130,60,C.fld,5.6);
}});
/* T18 CE characteristics */
R(I(18),{fig:'Figures 10.34, 10.35 – Section 10.18',dur:44,caps:[
[0,'Common emitter circuit: input at base, output at collector.','பொது உமிழ்வி: உள்ளீடு அடிவாயில், வெளியீடு சேகரிப்பியில்.'],
[10,'Input characteristic: I_B vs V_BE. Like a forward diode with a knee at 0.7 V.','உள்ளீட்டு சிறப்பியல்பு: I_B–V_BE; 0.7 V இல் முழங்காலுடன் டையோடு போல.'],
[20,'Output characteristic: I_C vs V_CE for different I_B.','வெளியீட்டு சிறப்பியல்பு: வெவ்வேறு I_B க்கு I_C–V_CE.'],
[30,'Flat parts: I_C almost independent of V_CE. Larger I_B → larger I_C.','தட்டையான பகுதி: I_C ≈ V_CE சார்பற்றது. I_B அதிகம் → I_C அதிகம்.'],
[38,'β = I_C / I_B (current gain)','β = I_C / I_B (மின்னோட்ட ஈட்டம்)']],
draw:function(a){
  if(a.step===0){a.circ(80,45,12,null,C.ink,0.8);a.line(76,35,76,55,C.ink,1.6);a.line(64,45,76,45,C.ink,1.2);a.line(76,40,88,32,C.ink,1.2);a.line(76,50,88,58,C.ink,1.2);a.arrow(80,52.5,88,58,C.ink,1.2,3.2);a.text('B',58,41,C.ink,5,'center');a.text('C',92,28,C.ink,5,'center');a.text('E',92,64,C.ink,5,'center');a.text('input',40,50,C.fld,5.6,'center',true);a.text('output',120,45,C.org,5.6,'center',true)}
  else if(a.step===1){ax(a,34,76,100,60,'V_BE','I_B');var pts=[],i;for(i=0;i<=40;i++){var V=i/40*1.0;var I=V<0.6?V*0.05:Math.pow((V-0.6)*8,1.7);pts.push([34+V*100,76-I*5])}a.poly(pts,null,C.fld,1.6,false);a.text('0.7',34+0.7*100,82,C.org,5,'center',true)}
  else{ax(a,34,76,100,60,'V_CE','I_C');var cols=['#8a98a6','#2a6bc4','#2a9d4a','#c0392b'];var i,k;for(k=0;k<4;k++){var pts=[];for(i=0;i<=30;i++){var V=i/30;var I=(k+1)*10*(1-Math.exp(-V*7))+V*k*1.4;pts.push([34+V*100,76-I])}var show=a.step===2?(a.t>20+k*1.5):true;if(show)a.poly(pts,null,cols[k],1.4,false);if(show)a.text('I_B'+k,136,76-pts[30][1]*0+ (76-(pts[30][1]))*0-0+ (pts[30][1]-76)*-1+ (0)*0 -0*0 + 0 - (76-pts[30][1]) + (76-pts[30][1]) - (76 - pts[30][1]) +0,cols[k],4.2,'left',true)}if(a.step===4)a.tag('β = I_C / I_B',80,87,C.fld,6.6)}
}});
/* T19 alpha beta */
R(I(19),{fig:'Section 10.19',dur:30,caps:[
[0,'α = I_C / I_E  and  β = I_C / I_B.','α = I_C / I_E மற்றும் β = I_C / I_B.'],
[8,'Use I_E = I_B + I_C. Divide by I_C: 1/α = 1/β + 1.','I_E = I_B + I_C. I_C ஆல் வகுக்க: 1/α = 1/β + 1.'],
[16,'So β = α / (1 − α) and α = β / (1 + β).','எனவே β = α/(1−α), α = β/(1+β).'],
[22,'α = 0.98 gives β = 49: a small base current controls a large collector current.','α = 0.98 → β = 49: சிறிய அடிவாய் மின்னோட்டம் பெரிய சேகரிப்பி மின்னோட்டத்தைக் கட்டுப்படுத்தும்.']],
draw:function(a){
  var s=a.step;a.text('α = I_C / I_E',80,20,C.fld,8,'center',true);a.text('β = I_C / I_B',80,34,C.org,8,'center',true);if(s>=1)a.text('I_E = I_B + I_C',80,50,C.ink,7.4,'center',true);if(s>=1)a.text('1/α = 1/β + 1',80,62,C.pos,7.4,'center',true);if(s>=2)a.text('β = α / (1 − α)',80,76,C.grn,7.4,'center',true);if(s===3)a.tag('α = 0.98 → β = 49',80,88,C.fld,6.4);
}});
/* T20 operating point */
R(I(20),{fig:'Figure 10.38 – Section 10.20',dur:36,caps:[
[0,'DC load line: the line of all possible (V_CE, I_C) values for the circuit.','DC சுமைக்கோடு: சுற்றுக்குச் சாத்தியமான (V_CE, I_C) மதிப்புகளின் கோடு.'],
[10,'Operating point Q: where the load line meets the I_B curve, set by the bias.','செயல் புள்ளி Q: சுமைக்கோடு, I_B வளைவைச் சந்திக்கும் இடம்.'],
[20,'Q at the middle: a signal swings up and down without distortion.','Q நடுவில்: சைகை சிதைவின்றி மேலும் கீழும் ஆடும்.'],
[28,'Q too high or too low: the signal gets clipped (distortion).','Q மிக உயர்வு/தாழ்வு: சைகை வெட்டப்படும் (சிதைவு).']],
draw:function(a){
  ax(a,24,76,110,62,'V_CE','I_C');a.line(24,18,134,76,C.org,1.3);a.text('load line',92,34,C.org,5.4,'center',true);var i;[1,2,3].forEach(function(k){var pts=[];for(i=0;i<=30;i++){var V=i/30;pts.push([24+V*110,76-(k*12)*(1-Math.exp(-V*7))])}a.poly(pts,null,'#9aa7b3',0.9,false)});
  var qx=a.step<3?78:(Math.floor(a.t/3)%2?112:44);var qy=18+(qx-24)*(76-18)/110;if(a.step>=1){a.circ(qx,qy,2.6,C.pos);a.text('Q',qx+5,qy-4,C.pos,6.5,'center',true)}
  if(a.step>=2){var sw=a.step===2?8:14;var th=sin(a.t*3)*sw;a.line(qx+th,qy-th*(58/110)*0.0,qx+th,76,C.fld,0.6,[2,2]);a.circ(qx+th,18+(qx+th-24)*(76-18)/110,1.6,C.fld)}
  if(a.step===3)a.text(qx>100?'clipped (saturation)':'clipped (cut-off)',80,86,C.pos,5.6,'center',true);
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(10,n)},C=TA.COL,K=TA.K,sin=Math.sin,cos=Math.cos,PI=Math.PI,abs=Math.abs;
function ax(a,x0,y0,w,h,xl,yl){a.line(x0,y0,x0+w,y0,C.ink,0.5);a.line(x0,y0,x0,y0-h,C.ink,0.5);a.text(xl||'',x0+w,y0+5,C.ink,5,'center',true);a.text(yl||'',x0-2,y0-h-3,C.ink,5,'center',true)}
function npn(a,x,y,s){s=s||1;a.circ(x,y,12*s,null,C.ink,0.8);a.line(x-4*s,y-10*s,x-4*s,y+10*s,C.ink,1.6);a.line(x-16*s,y,x-4*s,y,C.ink,1.2);a.line(x-4*s,y-5*s,x+8*s,y-13*s,C.ink,1.2);a.line(x-4*s,y+5*s,x+8*s,y+13*s,C.ink,1.2);a.arrow(x,y+7.5*s,x+8*s,y+13*s,C.ink,1.2,3.2)}
function sq(a,x,y,lab,col,on){a.rect(x,y,10,6,on?'#d0eed0':'#fff',col||C.ink,0.8);a.text(lab,x+5,y+3,C.ink,3.6,'center',true)}
/* T21 switch */
R(I(21),{fig:'Figure 10.41 – Section 10.21',dur:30,caps:[
[0,'Transistor as a switch: small base current controls a large load.','டிரான்சிஸ்டர் சுவிட்ச்: சிறிய அடிவாய் மின்னோட்டம் பெரிய சுமையைக் கட்டுப்படுத்தும்.'],
[8,'Input LOW (0 V): transistor OFF (cut-off). Lamp off.','உள்ளீடு LOW (0 V): டிரான்சிஸ்டர் OFF; விளக்கு அணைவு.'],
[15,'Input HIGH: transistor ON (saturation). Lamp on.','உள்ளீடு HIGH: டிரான்சிஸ்டர் ON (செறிவு); விளக்கு எரியும்.'],
[22,'The output is the opposite of the input: used in logic circuits.','வெளியீடு உள்ளீட்டுக்கு எதிர்: தர்க்கச் சுற்றில் பயன்.']],
draw:function(a){
  var on=a.step===0?false:a.step===1?false:a.step===2?true:(Math.floor(a.t/2)%2===0);var x=80,y=50;npn(a,x,y,1.2);a.line(60,y,40,y,C.wire,1);a.text(on?'HIGH':'LOW',34,y-6,on?C.grn:C.pos,6,'center',true);
  a.wire([[x+10,y-16],[x+10,22],[110,22]]);K.bulb(a,110,32,7,on?1:0,'');a.wire([[110,40],[110,26]]);a.wire([[x+10,y+16],[x+10,80],[110,80],[110,40]]);a.rect(78,10,10,5,'#f8dd88',null);a.text('+V',100,12,C.ink,5.4,'center',true);
  if(on)a.flow([[x+10,22],[x+10,38]],3,0.05,C.pos,0.9);a.text(on?'ON':'OFF',60,80,on?C.grn:C.pos,7,'center',true);
}});
/* T22 amplifier */
R(I(22),{fig:'Figure 10.43 – Section 10.22',dur:38,caps:[
[0,'A small AC signal is added to the base bias.','சிறிய AC சைகை அடிவாய் ஒற்றுமின்னழுத்தத்துடன் சேரும்.'],
[10,'Base current changes a little; collector current changes a lot (β times).','அடிவாய் மின்னோட்டம் சிறிது மாறும்; சேகரிப்பி மின்னோட்டம் பெரிதாக (β மடங்கு).'],
[20,'The load resistor turns this into a large voltage swing.','சுமை மின்தடை அதை பெரிய மின்னழுத்த ஆட்டமாக்கும்.'],
[29,'Output is bigger and upside down (180° phase shift). A_v = −β R_L / R_in','வெளியீடு பெரியது; தலைகீழ் (180°). A_v = −βR_L/R_in']],
draw:function(a){
  npn(a,80,45,1.2);a.line(60,45,40,45,C.wire,1);a.line(100,31,110,20,C.wire,1);var i,p1=[],p2=[];ax(a,6,30,32,14,'','');for(i=0;i<=30;i++)p1.push([6+i,30-4*sin(i*0.4-a.t*3)]);a.poly(p1,null,C.fld,1.2,false);a.text('in',22,10,C.fld,5.4,'center',true);
  if(a.step>=1){for(i=0;i<=30;i++)p2.push([124+i,52-16*sin(i*0.4-a.t*3+PI)])}a.poly(p2,null,C.org,1.4,false);a.text('out',138,26,C.org,5.4,'center',true);
  if(a.step===3)a.tag('A_v = −β R_L / R_in',80,87,C.fld,6);
}});
/* T23 oscillator */
R(I(23),{fig:'Section 10.23',dur:32,caps:[
[0,'An oscillator makes AC from DC with no input signal.','அலைவி உள்ளீடு இல்லாமல் DC யிலிருந்து AC தருகிறது.'],
[9,'An LC tank circuit gives natural oscillations that slowly die out.','LC தொட்டிச் சுற்று இயற்கை அலைவுகளைத் தரும்; அவை மெதுவாக அடங்கும்.'],
[18,'A transistor amplifies and feeds a part of the output back in phase (positive feedback).','டிரான்சிஸ்டர் பெருக்கி, வெளியீட்டின் ஒரு பகுதியை ஒரே கட்டத்தில் திரும்ப அளிக்கும் (நேர் பின்னூட்டம்).'],
[25,'Now the oscillations are sustained. f = 1 / 2π√(LC)','இப்போது அலைவுகள் நிலைக்கும். f = 1/2π√(LC)']],
draw:function(a){
  var i,pts=[];ax(a,60,70,90,0,'t','');a.line(60,45,150,45,C.ink,0.4);var damp=a.step===1;for(i=0;i<=90;i++){var amp=a.step===0?0:a.step===1?30*Math.exp(-i*0.04):30;pts.push([60+i,45-amp*sin(i*0.35-a.t*0)])}if(a.step>=1)a.poly(pts,null,C.fld,1.4,false);
  K.coil(a,14,26,26,12,5);a.line(14,45,14,60,C.wire,1);a.line(40,45,40,60,C.wire,1);a.line(10,60,44,60,C.wire,1);a.line(22,64,22,72,C.ink,1.4);a.line(32,64,32,72,C.ink,1.4);a.text('L',26,22,C.ink,5.4,'center',true);a.text('C',27,80,C.ink,5.4,'center',true);
  if(a.step>=2){a.circ(34,10,3,null,C.org,1);a.text('Tr',34,10,C.org,4.6,'center',true);a.arrow(60,16,40,12,C.org,0.9,2.6);a.text('feedback',54,10,C.org,4.6,'center',true)}if(a.step===3)a.tag('f = 1/2π√LC',108,87,C.fld,6);
}});
/* T24 analog digital */
R(I(24),{fig:'Section 10.24',dur:28,caps:[
[0,'Analog signal: value changes smoothly and continuously (sound, temperature).','அனலாக் சைகை: மதிப்பு தொடர்ச்சியாக மாறும் (ஒலி, வெப்பநிலை).'],
[8,'Digital signal: only two levels, 0 and 1 (LOW, HIGH).','டிஜிட்டல் சைகை: 0, 1 என இரு நிலைகள் மட்டும் (LOW, HIGH).'],
[16,'Digital is easier to store and resists noise.','டிஜிட்டல் சேமிக்க எளிது; இரைச்சலை எதிர்க்கும்.'],
[22,'Computers use digital signals; binary numbers 0 and 1.','கணினி டிஜிட்டல் சைகை; இருமம் 0, 1.']],
draw:function(a){
  ax(a,14,40,132,26,'','');ax(a,14,82,132,26,'','');var i,p=[],q=[];for(i=0;i<=130;i++)p.push([14+i,40-18*sin(i*0.09)*Math.cos(i*0.03)]);a.poly(p,null,C.fld,1.5,false);a.text('analog',34,14,C.fld,5.6,'center',true);
  if(a.step>=1){var bits=[1,0,1,1,0,0,1,0,1,1],k;var f=a.step===1?a.p(8,15):1;for(k=0;k<10*f;k++){var x=14+k*13;a.line(x,bits[k]?60:82,x+13,bits[k]?60:82,C.org,1.6);if(k>0&&bits[k]!==bits[k-1])a.line(x,60,x,82,C.org,1.6);a.text(String(bits[k]),x+6.5,56+ (bits[k]?-0:0)+0,C.ink,5,'center')}a.text('digital',134,52,C.org,5.6,'center',true)}
}});
/* T25 logic gates */
R(I(25),{fig:'Section 10.25',dur:48,caps:[
[0,'OR gate: output 1 if at least one input is 1. Y = A + B.','OR: குறைந்தது ஒரு உள்ளீடு 1 ஆயின் வெளியீடு 1. Y = A + B.'],
[9,'AND gate: output 1 only if both inputs are 1. Y = A · B.','AND: இரண்டும் 1 ஆயின் மட்டும் 1. Y = A·B.'],
[18,'NOT gate: output is the opposite. Y = Ā.','NOT: எதிர் வெளியீடு. Y = Ā.'],
[26,'NAND = AND then NOT. NOR = OR then NOT. Universal gates.','NAND = AND பின் NOT. NOR = OR பின் NOT. அனைத்தும் உருவாக்கும் வாயில்கள்.'],
[35,'XOR: output 1 when inputs are different.','XOR: உள்ளீடுகள் வேறுபடும்போது 1.']],
draw:function(a){
  var g=['OR','AND','NOT','NAND/NOR','XOR'][a.step];var rows=a.step===2?[[0,1],[1,0]]:a.step===3?[[0,0,1,1],[0,1,1,0],[0,1,1,0],[1,0,0,0]]:null;
  var tt={OR:[[0,0,0],[0,1,1],[1,0,1],[1,1,1]],AND:[[0,0,0],[0,1,0],[1,0,0],[1,1,1]],XOR:[[0,0,0],[0,1,1],[1,0,1],[1,1,0]],NAND:[[0,0,1],[0,1,1],[1,0,1],[1,1,0]],NOR:[[0,0,1],[0,1,0],[1,0,0],[1,1,0]]};
  var sh=function(x,y,type){a.c.save();a.c.strokeStyle=C.ink;a.c.lineWidth=1.2;a.c.fillStyle='#fff';a.c.beginPath();if(type==='AND'||type==='NAND'){a.c.moveTo(x,y-10);a.c.lineTo(x+12,y-10);a.c.arc(x+12,y,10,-PI/2,PI/2);a.c.lineTo(x,y+10);a.c.closePath()}else if(type==='NOT'){a.c.moveTo(x,y-10);a.c.lineTo(x,y+10);a.c.lineTo(x+20,y);a.c.closePath()}else{a.c.moveTo(x,y-10);a.c.quadraticCurveTo(x+12,y-10,x+22,y);a.c.quadraticCurveTo(x+12,y+10,x,y+10);a.c.quadraticCurveTo(x+7,y,x,y-10)}a.c.fill();a.c.stroke();a.c.restore();if(type==='NAND'||type==='NOR'||type==='NOT')a.circ(x+(type==='NOT'?22:23),y,2,'#fff',C.ink,0.8);if(type==='XOR')a.line(x-4,y-10,x+3,y,C.ink,0.8)};
  var type=a.step===3?(Math.floor(a.t/3)%2?'NAND':'NOR'):g;sh(26,45,type);a.line(8,38,28,38,C.wire,1);if(type!=='NOT')a.line(8,52,28,52,C.wire,1);a.line(48,45,70,45,C.wire,1);a.text(type,36,70,C.fld,7,'center',true);a.text('A',6,34,C.ink,5,'center');if(type!=='NOT')a.text('B',6,56,C.ink,5,'center');a.text('Y',74,45,C.ink,5.4,'left',true);
  var tab=type==='NOT'?[[0,1],[1,0]]:tt[type];a.text(type==='NOT'?'A  Y':'A  B  Y',118,12,C.ink,5,'center',true);tab.forEach(function(r,i){a.text(r.join('  '),118,24+i*10,C.org,5.6,'center',true)});
}});
/* T26 Boolean */
R(I(26),{fig:'Section 10.26',dur:34,caps:[
[0,'Boolean algebra: variables are 0 or 1.','பூலியன் இயற்கணிதம்: மாறிகள் 0 அல்லது 1.'],
[8,'A + 0 = A,  A + 1 = 1,  A · 0 = 0,  A · 1 = A.','A + 0 = A, A + 1 = 1, A·0 = 0, A·1 = A.'],
[16,'A + A = A,  A · A = A,  A + Ā = 1,  A · Ā = 0.','A + A = A, A·A = A, A + Ā = 1, A·Ā = 0.'],
[24,'Commutative: A + B = B + A.  Distributive: A(B + C) = AB + AC.','பரிமாற்று: A + B = B + A. பங்கீடு: A(B + C) = AB + AC.']],
draw:function(a){
  var L=[['A + 0 = A','A + 1 = 1','A · 0 = 0','A · 1 = A'],['A + A = A','A · A = A','A + Ā = 1','A · Ā = 0'],['A + B = B + A','A · B = B · A','A(B + C) = AB + AC','(A + B)′ = Ā · B̄']];var set=a.step<=1?L[0]:a.step===2?L[1]:L[2];
  set.forEach(function(s,i){a.text(s,80,18+i*17,[C.fld,C.org,C.grn,C.pos][i],8,'center',true)});if(a.step===0)a.text('0 and 1 only',80,86,C.ink,6,'center',true);
}});
/* T27 De Morgan */
R(I(27),{fig:'Section 10.27',dur:30,caps:[
[0,'De Morgan 1: (A + B)′ = Ā · B̄  — NOR equals bubbled AND.','டி மார்கன் 1: (A + B)′ = Ā·B̄ — NOR = AND (எதிர் உள்ளீடு).'],
[9,'De Morgan 2: (A · B)′ = Ā + B̄  — NAND equals bubbled OR.','டி மார்கன் 2: (A·B)′ = Ā + B̄ — NAND = OR (எதிர் உள்ளீடு).'],
[18,'Check with a truth table: both sides match for every case.','உண்மை அட்டவணையில் சரிபார்க்க: அனைத்திலும் இருபக்கமும் ஒன்றே.'],
[24,'Break the bar, change the sign.','கோட்டை உடை; குறியை மாற்று.']],
draw:function(a){
  var s=a.step;if(s<=1){a.text(s===0?'(A + B)′  =  Ā · B̄':'(A · B)′  =  Ā + B̄',80,36,C.fld,10,'center',true);a.text(s===0?'NOR = bubbled AND':'NAND = bubbled OR',80,60,C.org,7,'center',true)}
  else{var rows=[[0,0],[0,1],[1,0],[1,1]];a.text('A B  (A+B)′  Ā·B̄',80,12,C.ink,5.4,'center',true);rows.forEach(function(r,i){var l=1-(r[0]|r[1]);var rr=(1-r[0])&(1-r[1]);a.text(r[0]+' '+r[1]+'     '+l+'       '+rr,80,26+i*12,l===rr?C.grn:C.pos,6,'center',true)});if(s===3)a.tag('break the bar, change the sign',80,86,C.fld,6)}
}});
/* T28 IC */
R(I(28),{fig:'Section 10.28',dur:30,caps:[
[0,'An integrated circuit (IC): thousands to billions of transistors on one tiny silicon chip.','ஒருங்கிணைந்த சுற்று (IC): ஒரு சிறு சிலிக்கன் சில்லில் ஆயிரம் முதல் பில்லியன் டிரான்சிஸ்டர்கள்.'],
[8,'Types: SSI, MSI, LSI, VLSI by number of components.','வகைகள்: SSI, MSI, LSI, VLSI (கூறுகளின் எண்ணிக்கை).'],
[16,'Advantages: small size, low power, cheap, reliable, fast.','நன்மை: சிறிய அளவு, குறைந்த மின்செலவு, மலிவு, நம்பகம், வேகம்.'],
[22,'Used in computers, phones and every modern device.','கணினி, கைப்பேசி, அனைத்து நவீன கருவிகளிலும்.']],
draw:function(a){
  var s=a.step;a.rect(56,24,48,40,'#333','#111',1,3);var i;for(i=0;i<5;i++){a.rect(50,28+i*7,6,3,'#bbb',null);a.rect(104,28+i*7,6,3,'#bbb',null)}if(s>=0){a.circ(64,32,2,'#999')}a.text('IC',80,44,'#ddd',9,'center',true);
  if(s===1){a.text('SSI · MSI · LSI · VLSI',80,76,C.fld,6.4,'center',true)}
  if(s===2)a.text('small · cheap · fast · reliable',80,76,C.grn,6.4,'center',true);if(s===3)a.text('📱  💻  🚗',80,80,C.ink,9,'center');
}});
/* T29 communication system */
R(I(29),{fig:'Section 10.29',dur:32,caps:[
[0,'Communication = sending information from one place to another.','தகவல் தொடர்பு = ஒரு இடத்திலிருந்து மற்றொன்றுக்குத் தகவல் அனுப்புதல்.'],
[8,'Transmitter: converts the message into a signal and sends it.','அனுப்பி: செய்தியைச் சைகையாக்கி அனுப்பும்.'],
[16,'Channel: the path (wire, air, fibre). Noise can enter here.','ஊடகம்: பாதை (கம்பி, காற்று, இழை). இரைச்சல் இங்கு சேரலாம்.'],
[24,'Receiver: picks up the signal and recovers the message.','பெறுவி: சைகையைப் பெற்று செய்தியை மீட்கும்.']],
draw:function(a){
  var s=a.step;[[8,'Source'],[52,'Transmitter'],[96,'Channel'],[126,'Receiver']].forEach(function(b,i){var on=s===0?i===0:(s===1?i<=1:s===2?i<=2:true);a.rect(b[0],34,i===0?30:i===2?24:28,22,on?'rgba(42,107,196,0.15)':'#f0f3f6',on?C.fld:'#c9d2da',on?1.4:0.6,3);a.text(b[1],b[0]+(i===0?15:i===2?12:14),45,on?C.fld:C.grey,4.4,'center',true)});
  var i;for(i=0;i<3;i++){var x=40+((a.t*14+i*30)%110);if(s>=1)a.circ(x,45,1.8,C.org)}if(s===2){a.text('noise',108,22,C.pos,5.6,'center',true)}
}});
/* T30 AM */
R(I(30),{fig:'Figure 10.52 – Section 10.30',dur:40,caps:[
[0,'Message signal: low frequency (e.g. voice).','செய்திச் சைகை: குறைந்த அதிர்வெண் (குரல்).'],
[9,'Carrier wave: high frequency (radio frequency).','ஏந்தி அலை: உயர் அதிர்வெண் (ரேடியோ).'],
[18,'Amplitude Modulation: the carrier\'s amplitude follows the message.','வீச்சுப் பண்பேற்றம்: ஏந்தியின் வீச்சு செய்தியைப் பின்பற்றும்.'],
[28,'Modulation index m = A_m / A_c  (keep ≤ 1). Used in AM radio.','பண்பேற்றக் குறியீடு m = A_m/A_c (≤ 1). AM ரேடியோவில்.'],
[34,'Side bands: f_c ± f_m. Bandwidth = 2 f_m.','பக்கப்பட்டைகள்: f_c ± f_m. அலைக்கற்றை = 2f_m.']],
draw:function(a){
  var s=a.step,i;function row(y,lab){a.line(10,y,150,y,'#cfd8df',0.3);a.text(lab,8,y-12,C.ink,5,'left',true)}
  var f=function(i){return i/130};row(18,'message');row(46,'carrier');row(76,'AM');
  var p1=[],p2=[],p3=[];for(i=0;i<=130;i++){var x=10+i;var m=sin(i*0.07);var c=sin(i*0.9);p1.push([x,18-8*m]);p2.push([x,46-8*c]);p3.push([x,76-12*(1+0.8*m)*0.5*1*c*1])}
  a.poly(p1,null,C.fld,1.4,false);if(s>=1)a.poly(p2,null,C.org,0.9,false);if(s>=2){a.poly(p3,null,C.grn,0.9,false);var e1=[],e2=[];for(i=0;i<=130;i++){var m=sin(i*0.07);e1.push([10+i,76-12*(1+0.8*m)*0.5]);e2.push([10+i,76+12*(1+0.8*m)*0.5])}a.poly(e1,null,C.pos,0.9,false);a.poly(e2,null,C.pos,0.9,false)}
  if(s===3)a.tag('m = A_m / A_c',120,88,C.fld,6);if(s===4)a.tag('BW = 2 f_m',120,88,C.fld,6.4);
}});
/* T31 FM PM */
R(I(31),{fig:'Section 10.31',dur:36,caps:[
[0,'Frequency Modulation: the carrier\'s frequency follows the message; amplitude is constant.','அதிர்வெண் பண்பேற்றம்: ஏந்தியின் அதிர்வெண் செய்தியைப் பின்பற்றும்; வீச்சு மாறாது.'],
[10,'Message high → waves close together; message low → waves spread.','செய்தி உயர்வு → அலைகள் நெருக்கம்; தாழ்வு → விரிவு.'],
[20,'FM is less affected by noise: better quality (FM radio).','FM க்கு இரைச்சல் பாதிப்பு குறைவு: தரம் அதிகம் (FM ரேடியோ).'],
[27,'Phase Modulation: the phase of the carrier changes with the message.','கட்டப் பண்பேற்றம்: ஏந்தியின் கட்டம் செய்தியுடன் மாறும்.']],
draw:function(a){
  var i,p1=[],p2=[];for(i=0;i<=130;i++){p1.push([10+i,18-8*sin(i*0.07)])}a.poly(p1,null,C.fld,1.4,false);a.text('message',8,8,C.ink,5,'left',true);
  var ph=0;var step=0.06;for(i=0;i<=130;i++){var m=sin(i*0.07);var fr=a.step<3?0.55+0.35*m:0.7;ph+=fr;var phase=a.step===3?0.9*m:0;p2.push([10+i,60-14*sin(ph+(a.step===3?phase*3:0))])}a.poly(p2,null,C.org,1,false);a.text(a.step<3?'FM':'PM',8,44,C.org,6,'left',true);
  if(a.step===2)a.tag('constant amplitude → less noise',100,88,C.fld,5.6);
}});
/* T32 elements */
R(I(32),{fig:'Figure 10.55 – Section 10.32',dur:40,caps:[
[0,'Transmitter: transducer (mic) → amplifier → modulator → antenna.','அனுப்பி: மாற்றி (மைக்) → பெருக்கி → பண்பேற்றி → ஆண்டெனா.'],
[10,'Channel: guided (wires, cables, fibre) or unguided (air, space).','ஊடகம்: வழிகாட்டப்பட்ட (கம்பி, இழை) அல்லது வழிகாட்டாத (காற்று, விண்வெளி).'],
[20,'Receiver: antenna → amplifier → demodulator → speaker.','பெறுவி: ஆண்டெனா → பெருக்கி → பண்பிறக்கி → ஒலிப்பெருக்கி.'],
[30,'Attenuation (loss), noise and distortion affect the signal on the way.','தேய்வு, இரைச்சல், சிதைவு சைகையைப் பாதிக்கும்.']],
draw:function(a){
  var T=['mic','amp','mod','ant'],Rr=['ant','amp','demod','speaker'];var s=a.step;T.forEach(function(t,i){var on=s===0;a.rect(6+i*20,18,17,14,on?'rgba(42,107,196,0.15)':'#f0f3f6',on?C.fld:'#c9d2da',on?1.2:0.6,2);a.text(t,14.5+i*20,25,on?C.fld:C.grey,4.2,'center',true)});Rr.forEach(function(t,i){var on=s===2;a.rect(76+i*20,58,17,14,on?'rgba(224,137,43,0.15)':'#f0f3f6',on?C.org:'#c9d2da',on?1.2:0.6,2);a.text(t,84.5+i*20,65,on?C.org:C.grey,4.2,'center',true)});
  a.arrow(88,32,100,52,'#9aa7b3',0.7,2.6);if(s>=1){var i;for(i=0;i<3;i++){var f=(a.t*0.25+i/3)%1;a.circ(86+f*0,0,0);a.circ(84+ f*10,34+f*16,1.8,C.org)}a.text('channel',112,44,C.ink,5.2,'center',true)}if(s===3){a.text('noise',50,50,C.pos,6,'center',true);a.text('attenuation',50,60,C.pos,5.4,'center',true)}
}});
/* T33 propagation */
R(I(33),{fig:'Figure 10.58 – Section 10.33',dur:42,caps:[
[0,'Ground (surface) wave: follows the Earth\'s surface. Low frequency (< 2 MHz): AM radio.','தரை அலை: புவிப்பரப்பைப் பின்பற்றும்; குறைந்த அதிர்வெண் (< 2 MHz): AM ரேடியோ.'],
[10,'Sky wave: bounces off the ionosphere. 3–30 MHz: shortwave, long distance.','வான் அலை: அயனிக்கோளத்திலிருந்து எதிரொளிக்கும்; 3–30 MHz: குறுகலை, நீண்ட தூரம்.'],
[20,'Space (line-of-sight) wave: straight lines. > 30 MHz: TV, FM, mobile. Needs tall towers.','விண்வெளி (நேர்பார்வை) அலை: நேர்கோடு; > 30 MHz: TV, FM, கைப்பேசி; உயர் கோபுரம் தேவை.'],
[30,'Range d = √(2 R h) for a tower of height h.','உயரம் h கோபுரத்துக்கு வீச்சு d = √(2Rh).']],
draw:function(a){
  a.c.save();a.c.fillStyle='#bfe0c5';a.c.beginPath();a.c.arc(80,200,130,PI,PI*2);a.c.fill();a.c.restore();a.line(0,70,160,70,'#cfd8df',0.4);a.rect(0,26,160,8,'rgba(150,120,230,0.25)',null);a.text('ionosphere',130,32,'#7a5ac8',4.6,'center',true);
  a.rect(18,56,3,14,'#555',null);a.rect(140,62,3,8,'#555',null);var s=a.step,i;
  if(s===0){for(i=0;i<4;i++){var x=20+((a.t*10+i*20)%110);a.circ(x,70-3*sin(x*0.06)+4,1.6,C.org)}a.line(20,70,130,76,C.org,0.8,[2,2])}
  if(s===1){var f=(a.t*0.2)%1;var x,y;if(f<0.5){x=20+f*2*55;y=58-f*2*30}else{x=75+(f-0.5)*2*55;y=28+(f-0.5)*2*30}a.circ(x,y,2,C.org);a.line(20,58,75,28,C.org,0.7,[2,2]);a.line(75,28,140,64,C.org,0.7,[2,2])}
  if(s>=2){a.line(21,58,140,64,C.org,0.9,[2,2]);var f=(a.t*0.3)%1;a.circ(21+f*119,58+f*6,2,C.org);a.text('TV tower',20,50,C.ink,4.6,'center',true)}if(s===3)a.tag('d = √(2Rh)',80,87,C.fld,6.6);
}});
/* T34 satellite */
R(I(34),{fig:'Section 10.34',dur:38,caps:[
[0,'Geostationary satellite: 36,000 km above the equator; period = 24 h, so it stays above one spot.','புவிநிலைச் செயற்கைக்கோள்: நிலநடுக்கோட்டுக்கு 36,000 km மேல்; சுற்றுக்காலம் 24 h; ஒரே இடத்தின் மேல் நிற்கும்.'],
[10,'Uplink: Earth station sends signals up. The satellite amplifies them.','மேல்இணைப்பு: தரை நிலையம் மேலே அனுப்பும்; செயற்கைக்கோள் பெருக்கும்.'],
[20,'Downlink: sends them to a different frequency back to Earth.','கீழ்இணைப்பு: வேறு அதிர்வெண்ணில் பூமிக்குத் திருப்பும்.'],
[28,'Uses: TV broadcast, phone, weather, GPS (other orbits), INSAT, GSAT.','பயன்: TV, தொலைபேசி, வானிலை, GPS, இன்சாட், ஜிசாட்.']],
draw:function(a){
  a.circ(48,60,22,'#5ba8e8','#2a6bc4',1);a.text('Earth',48,60,'#fff',5.6,'center',true);a.c.save();a.c.setLineDash([2,3]);a.circ(48,60,52,null,'#c9bcd8',0.6);a.c.restore();var an=-1.0;var sx=48+52*cos(an),sy=60+52*sin(an);a.rect(sx-4,sy-3,8,6,'#f0b030','#a67c10',0.6);a.rect(sx-10,sy-1,5,2,'#2a6bc4',null);a.rect(sx+5,sy-1,5,2,'#2a6bc4',null);
  var s=a.step;if(s>=1){var f=(a.t*0.4)%1;var ex=48+22*cos(0.2),ey=60+22*sin(0.2)*0-6;a.line(ex,ey,sx,sy,C.org,0.8,[2,2]);a.circ(ex+ (sx-ex)*f,ey+(sy-ey)*f,1.8,s>=2&&f>0?C.org:C.org)}
  if(s>=2){a.line(sx,sy,100,70,C.grn,0.8,[2,2]);a.circ(sx+(100-sx)*((a.t*0.4)%1),sy+(70-sy)*((a.t*0.4)%1),1.8,C.grn);a.rect(98,68,8,8,'#ccc','#888',0.5);a.text('home',102,84,C.ink,4.6,'center',true)}
  if(s===3)a.text('📡 TV · phone · weather',116,22,C.fld,5.6,'center',true);
}});
/* T35 fibre */
R(I(35),{fig:'Figure 10.60 – Section 10.35',dur:36,caps:[
[0,'Optical fibre: a thin glass core with a cladding of lower refractive index.','ஒளி இழை: மெல்லிய கண்ணாடி உள்ளகம்; குறைந்த ஒளிவிலகல் எண் உறை.'],
[9,'Light entering the core hits the boundary beyond the critical angle: total internal reflection.','உள்ளகத்தில் ஒளி அளவுக்கோணத்தை மீறி எல்லையில் பட: முழு அகஎதிரொளிப்பு.'],
[18,'It bounces along the fibre even around bends, with very little loss.','வளைவுகளிலும் இழப்பு மிகக் குறைவாக எதிரொளித்துச் செல்லும்.'],
[27,'Uses: internet, telephone, endoscopy. Very high bandwidth, no EM interference.','பயன்: இணையம், தொலைபேசி, எண்டோஸ்கோப்பி. அதிக அலைக்கற்றை; மின்காந்தத் தொந்தரவு இல்லை.']],
draw:function(a){
  a.rect(10,28,140,34,'rgba(150,200,230,0.3)','#6a9cc0',1);a.rect(10,38,140,14,'rgba(255,255,255,0.8)','#6a9cc0',0.6);a.text('cladding (n₂)',30,33,C.ink,4.8,'center',true);a.text('core (n₁ > n₂)',80,45,C.ink,4.8,'center',true);var s=a.step;
  if(s>=1){var pts=[[10,45],[40,38],[70,52],[100,38],[130,52],[150,45]];var k=s===1?a.p(9,16)*5:5;var i;for(i=0;i<5;i++){if(k>i){var fr=Math.min(1,k-i);a.line(pts[i][0],pts[i][1],pts[i][0]+(pts[i+1][0]-pts[i][0])*fr,pts[i][1]+(pts[i+1][1]-pts[i][1])*fr,C.org,1.4)}}if(s>=2){var f=(a.t*0.3)%1;var seg=Math.min(4,Math.floor(f*5));var u=f*5-seg;a.circ(pts[seg][0]+(pts[seg+1][0]-pts[seg][0])*u,pts[seg][1]+(pts[seg+1][1]-pts[seg][1])*u,2,C.org)}}
  if(s===3)a.text('🌐 internet · ☎ phone · 🏥 endoscope',80,80,C.fld,5.6,'center',true);if(s===1)a.text('TIR',80,74,C.org,6,'center',true);
}});
/* T36 RADAR */
R(I(36),{fig:'Figure 10.61 – Section 10.36',dur:34,caps:[
[0,'RADAR = Radio Detection And Ranging.','RADAR = ரேடியோ கண்டறிதல் மற்றும் தூரமறிதல்.'],
[8,'The antenna sends a short pulse of microwaves.','ஆண்டெனா நுண்ணலைத் துடிப்பை அனுப்பும்.'],
[16,'It hits an aircraft and reflects back (echo).','அது விமானத்தில் பட்டு எதிரொலிக்கும்.'],
[24,'Time t for the round trip gives distance: d = c t / 2.','சென்று வரும் நேரம் t தூரம் தரும்: d = ct/2.']],
draw:function(a){
  a.rect(14,52,10,18,'#888',null);a.circ(19,46,6,null,C.ink,1.2);a.line(19,40,28,34,C.ink,1.2);a.text('radar',19,78,C.ink,5,'center',true);a.text('✈',120,30,C.ink,12,'center');var s=a.step;
  var f=(a.t*0.25)%1;if(s>=1){var x=28+Math.min(1,f*2)*86;if(f<0.5)a.circ(x,36-Math.min(1,f*2)*4,2,C.org);else{a.circ(114-(f-0.5)*2*86,32+(f-0.5)*2*4,2,C.grn)}}
  if(s>=1)a.line(28,36,114,32,'#cfd8df',0.5,[2,2]);if(s===3){a.tag('d = c t / 2',80,86,C.fld,7)}if(s===2)a.text('echo',70,50,C.grn,6,'center',true);
}});
/* T37 mobile */
R(I(37),{fig:'Section 10.37',dur:36,caps:[
[0,'The area is divided into hexagonal cells; each has a base station (tower).','பரப்பு அறுகோணக் கலங்களாகப் பிரிக்கப்படும்; ஒவ்வொன்றுக்கும் அடிநிலையம் (கோபுரம்).'],
[9,'Your phone talks to the nearest tower by radio waves.','உங்கள் கைப்பேசி அருகிலுள்ள கோபுரத்துடன் ரேடியோ அலையில் பேசும்.'],
[18,'Moving to the next cell: the call is handed over automatically (handoff).','அடுத்த கலத்துக்குச் சென்றால் அழைப்பு தானாக மாற்றப்படும் (ஹேண்ட்ஆஃப்).'],
[26,'Same frequencies are reused in distant cells. 2G, 3G, 4G, 5G = faster data.','தொலைவு கலங்களில் அதே அதிர்வெண் மீண்டும் பயன். 2G → 5G: வேகமான தரவு.']],
draw:function(a){
  var cells=[[50,30],[80,30],[110,30],[35,50],[65,50],[95,50],[125,50],[50,70],[80,70],[110,70]];function hex(x,y,r,col,f){a.c.save();a.c.beginPath();var i;for(i=0;i<6;i++){var an=PI/6+i*PI/3;var px=x+r*cos(an),py=y+r*sin(an);i?a.c.lineTo(px,py):a.c.moveTo(px,py)}a.c.closePath();if(f){a.c.fillStyle=f;a.c.fill()}a.c.strokeStyle=col;a.c.lineWidth=0.8;a.c.stroke();a.c.restore()}
  cells.forEach(function(c){hex(c[0],c[1],16,'#9aa7b3',null);a.circ(c[0],c[1],1.8,'#444')});var s=a.step;var px=s<2?65:a.lerp(65,95,a.p(18,26));var py=s<2?50:50;if(s>=2&&a.t>26)px=95;
  if(s>=0){a.rect(px-2,py+8,4,7,'#222',null);a.rect(px-3,py+8,6,5,'#1a1a1a',null)}
  if(s>=1){var near=px<80?[65,50]:[95,50];a.line(near[0],near[1],px,py+8,C.org,0.9,[2,2]);hex(near[0],near[1],16,C.org,'rgba(224,137,43,0.18)')}
  if(s===3){hex(50,30,16,C.fld,'rgba(42,107,196,0.15)');hex(110,70,16,C.fld,'rgba(42,107,196,0.15)');a.text('f₁',50,30,C.fld,5,'center',true);a.text('f₁',110,70,C.fld,5,'center',true)}
}});
/* T38 internet */
R(I(38),{fig:'Section 10.38',dur:36,caps:[
[0,'Internet: a network of billions of computers joined together.','இணையம்: பில்லியன் கணினிகளின் வலையமைப்பு.'],
[9,'Information is split into small packets. Each has an address (IP).','தகவல் சிறு பொட்டலங்களாகப் பிரிக்கப்படும்; ஒவ்வொன்றுக்கும் முகவரி (IP).'],
[18,'Routers send the packets by different paths to the destination.','ரூட்டர்கள் பொட்டலங்களை வெவ்வேறு பாதைகளில் இலக்குக்கு அனுப்பும்.'],
[26,'At the destination they are put back together. TCP/IP are the rules.','இலக்கில் மீண்டும் இணைக்கப்படும். TCP/IP விதிகள்.']],
draw:function(a){
  var N=[[14,45],[44,22],[44,68],[80,16],[80,45],[80,76],[116,22],[116,68],[146,45]];var E=[[0,1],[0,2],[1,3],[1,4],[2,4],[2,5],[3,6],[4,6],[4,7],[5,7],[6,8],[7,8]];E.forEach(function(e){a.line(N[e[0]][0],N[e[0]][1],N[e[1]][0],N[e[1]][1],'#c9d2da',0.7)});N.forEach(function(n,i){a.circ(n[0],n[1],4,i===0||i===8?C.fld:'#fff',C.ink,0.8)});a.text('A',14,54,C.ink,5,'center',true);a.text('B',146,54,C.ink,5,'center',true);
  var paths=[[0,1,3,6,8],[0,2,5,7,8],[0,1,4,7,8]];var s=a.step;if(s>=1){paths.forEach(function(p,i){var f=((a.t*0.2+i*0.25)%1);if(s===1&&i>0)return;var seg=Math.min(3,Math.floor(f*4));var u=f*4-seg;var x=N[p[seg]][0]+(N[p[seg+1]][0]-N[p[seg]][0])*u,y=N[p[seg]][1]+(N[p[seg+1]][1]-N[p[seg]][1])*u;a.rect(x-2.5,y-2,5,4,[C.org,C.grn,C.pos][i],null)})}
  if(s===3)a.text('reassembled',140,70,C.fld,5,'center',true);
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(11,n)},C=TA.COL,sin=Math.sin,cos=Math.cos,PI=Math.PI;
function box(a,x,y,w,h,lab,col,on){a.rect(x,y,w,h,on?'rgba(42,107,196,0.15)':'#f0f3f6',on?(col||C.fld):'#c9d2da',on?1.2:0.6,2);a.text(lab,x+w/2,y+h/2,on?(col||C.fld):C.grey,4.6,'center',true)}
function tag(a,t,y){a.tag(t,80,y||87,C.fld,6)}
/* T01 */
R(I(1),{fig:'Section 11.1',dur:32,caps:[
[0,'1 nanometre = 10⁻⁹ m: one billionth of a metre.','1 நானோமீட்டர் = 10⁻⁹ மீ: மீட்டரின் நூறுகோடியில் ஒரு பங்கு.'],
[8,'A human hair is about 80,000 nm wide. A virus is about 100 nm.','மனித முடி ≈ 80,000 nm. வைரஸ் ≈ 100 nm.'],
[17,'Nanoscience studies materials of size 1–100 nm.','நானோ அறிவியல்: 1–100 nm அளவுப் பொருள்களை ஆராயும்.'],
[25,'Nanotechnology uses them to make useful products.','நானோ தொழில்நுட்பம்: அவற்றால் பயனுள்ள பொருள்கள் உருவாக்கல்.']],
draw:function(a){
  var items=[['hair',80000,26],['bacteria',2000,52],['virus',100,70],['atom',0.1,86]];var s=a.step;
  if(s===0){a.line(30,45,130,45,C.ink,1.4);a.text('1 m',30,36,C.ink,6,'center',true);a.text('1 nm = 10⁻⁹ m',130,36,C.org,6,'center',true);a.circ(130,45,1.5,C.org)}
  if(s>=1){items.forEach(function(it,i){var y=20+i*16;var w=Math.max(2,Math.log10(it[1]*10)*15);a.rect(50,y,w,8,i===0?'#9aa7b3':i===1?'#6a9cc0':i===2?C.org:C.pos,null,0);a.text(it[0],46,y+4,C.ink,5,'right',true);a.text(it[1]>=1000?(it[1]/1000+'k nm'):it[1]>=1?(it[1]+' nm'):'0.1 nm',54+w,y+4,C.ink,4.6,'left',true)})}
  if(s>=2){a.rect(50+Math.log10(10)*15,14,Math.log10(1000)*15-Math.log10(10)*15,64,'rgba(224,137,43,0.15)',C.org,0.8);a.text('1 – 100 nm',72,84,C.org,6,'center',true)}if(s===3)tag(a,'nanoscience → nanotechnology',89);
}});
/* T02 */
R(I(2),{fig:'Section 11.2',dur:36,caps:[
[0,'Small size, large surface area: more atoms are on the surface.','சிறிய அளவு, அதிகப் பரப்பு: அதிக அணுக்கள் மேற்பரப்பில்.'],
[9,'Colour changes with size (gold nanoparticles look red).','அளவுடன் நிறம் மாறும் (தங்க நானோ துகள் சிவப்பு).'],
[18,'Melting point is lower and strength is higher.','உருகுநிலை குறைவு; வலிமை அதிகம்.'],
[27,'Electrical, magnetic and chemical behaviour also change.','மின், காந்த, வேதியியல் பண்புகளும் மாறும்.']],
draw:function(a){
  var s=a.step;if(s===0){a.rect(14,24,40,40,'#9aa7b3','#556',1);a.text('1 big cube',34,72,C.ink,5,'center',true);var i,j;for(i=0;i<4;i++)for(j=0;j<4;j++)a.rect(82+i*17,24+j*10,14,8,'#9aa7b3','#556',0.6);a.text('many small cubes',112,72,C.ink,5,'center',true);a.text('same mass, more surface',80,86,C.org,6,'center',true)}
  if(s===1){[['bulk gold','#e6c34a'],['50 nm','#b85a3c'],['20 nm','#a0243c'],['10 nm','#6a2c8c']].forEach(function(c,i){a.circ(24+i*37,40,12-i*2,c[1]);a.text(c[0],24+i*37,64,C.ink,5,'center',true)})}
  if(s===2){a.text('Melting point',40,18,C.org,6,'center',true);a.rect(16,24,20,50,'#c9d2da',null);a.rect(42,40,20,34,C.pos,null);a.text('bulk',26,80,C.ink,5,'center',true);a.text('nano',52,80,C.ink,5,'center',true);a.text('Strength',116,18,C.fld,6,'center',true);a.rect(92,50,20,24,'#c9d2da',null);a.rect(118,24,20,50,C.grn,null);a.text('bulk',102,80,C.ink,5,'center',true);a.text('nano',128,80,C.ink,5,'center',true)}
  if(s===3){['electrical','magnetic','chemical','optical'].forEach(function(t,i){a.rect(20+(i%2)*62,24+Math.floor(i/2)*28,56,20,'rgba(42,107,196,0.12)',C.fld,0.8,3);a.text(t,48+(i%2)*62,34+Math.floor(i/2)*28,C.fld,6,'center',true)})}
}});
/* T03 */
R(I(3),{fig:'Section 11.3',dur:30,caps:[
[0,'Nanotechnology links many subjects.','நானோ தொழில்நுட்பம் பல பாடங்களை இணைக்கிறது.'],
[8,'Physics and chemistry: new materials and properties.','இயற்பியல், வேதியியல்: புதிய பொருள்கள், பண்புகள்.'],
[16,'Biology and medicine: drug delivery, sensors.','உயிரியல், மருத்துவம்: மருந்து எடுத்துச்செல்லல், உணரிகள்.'],
[23,'Engineering and electronics: tiny chips, machines.','பொறியியல், மின்னணுவியல்: நுண் சில்லுகள், இயந்திரங்கள்.']],
draw:function(a){
  var P=[['Physics',80,16],['Chemistry',32,40],['Biology',128,40],['Engineering',44,72],['Medicine',116,72]];P.forEach(function(p,i){var on=a.step===0||(a.step===1&&i<2)||(a.step===2&&(i===2||i===4))||(a.step===3&&(i===3||i===0));a.circ(p[1],p[2],11,on?'rgba(42,107,196,0.18)':'#f0f3f6',on?C.fld:'#c9d2da',on?1.4:0.6);a.text(p[0],p[1],p[2],on?C.fld:C.grey,4.4,'center',true);a.line(p[1],p[2]+11*0,80,46,on?C.org:'#e3e8ec',0.6)});a.circ(80,46,9,C.org);a.text('Nano',80,46,'#fff',5.6,'center',true);
}});
/* T04 */
R(I(4),{fig:'Section 11.4',dur:32,caps:[
[0,'Nature already uses nanostructures.','இயற்கை ஏற்கனவே நானோ அமைப்புகளைப் பயன்படுத்துகிறது.'],
[8,'Lotus leaf: tiny bumps repel water; dirt rolls off (self-cleaning).','தாமரை இலை: நுண் புடைப்புகள் நீரை விலக்கும்; அழுக்கு உருண்டோடும்.'],
[17,'Gecko foot: millions of nano-hairs grip walls.','பல்லிக் கால்: கோடிக்கணக்கான நானோ முடிகள் சுவரைப் பற்றும்.'],
[25,'Butterfly wing colour comes from nano structures, not pigment.','வண்ணத்துப்பூச்சி இறக்கை நிறம் நானோ அமைப்பால், நிறமியால் அல்ல.']],
draw:function(a){
  var s=a.step;if(s===1){a.poly([[30,60],[50,50],[70,60],[90,50],[110,60],[130,50],[130,70],[30,70]],'#7ac28a',null);var i;for(i=0;i<3;i++){var f=(a.t*0.3+i/3)%1;a.circ(40+i*30,10+f*38,3,'#6ab0e8');}a.text('water rolls off, dirt too',80,82,C.fld,5.6,'center',true)}
  if(s===2){a.rect(30,56,100,6,'#8a7a64',null);var i;for(i=0;i<20;i++)a.line(36+i*5,56,36+i*5,46-i%3,'#b8a888',0.5);a.rect(40,30,80,16,'#9bbf6a','#6a8a3a',0.8,3);a.text('gecko foot',80,38,C.ink,5.6,'center',true);a.text('nano-hairs',80,70,C.org,5.6,'center',true)}
  if(s===3){a.poly([[80,45],[40,20],[24,45],[40,72]],'#3a7be0','#245',0.8);a.poly([[80,45],[120,20],[136,45],[120,72]],'#3a7be0','#245',0.8);var i;for(i=0;i<5;i++){a.line(30+i*6,45,30+i*6,50,'#b0d0ff',0.5)}a.text('structural colour',80,84,C.fld,5.6,'center',true)}
  if(s===0){a.text('🪷  🦎  🦋',80,44,C.ink,16,'center')}
}});
/* T05 */
R(I(5),{fig:'Section 11.5',dur:32,caps:[
[0,'Ancient: Roman Lycurgus cup and Damascus steel used nano gold and carbon tubes.','பண்டைய: ரோம் லைகர்கஸ் கோப்பை, டமாஸ்கஸ் எஃகு நானோ தங்கம், கார்பன் குழாய் பயன்படுத்தின.'],
[8,'1959: Richard Feynman, "There\'s plenty of room at the bottom".','1959: ரிச்சர்ட் ஃபெயின்மன், "அடியில் நிறைய இடம் உள்ளது".'],
[17,'1981: Scanning tunnelling microscope. 1985: C₆₀ fullerene. 1991: carbon nanotubes.','1981: ஸ்கேனிங் டன்னலிங் நுண்ணோக்கி. 1985: C₆₀. 1991: கார்பன் நானோ குழாய்.'],
[25,'Today: used in electronics, medicine, energy.','இன்று: மின்னணு, மருத்துவம், ஆற்றலில் பயன்.']],
draw:function(a){
  a.line(14,50,146,50,C.ink,1);var ev=[[20,'~4th c.',0],[56,'1959',1],[88,'1981-91',2],[130,'today',3]];ev.forEach(function(e,i){var on=a.step>=e[2];a.circ(e[0],50,on?3.4:2,on?C.org:'#c9d2da');a.text(e[1],e[0],62,on?C.ink:C.grey,5.2,'center',true)});
  var lab=['Lycurgus cup','Feynman','STM · C₆₀ · CNT','chips · medicine'];a.text(lab[a.step],ev[a.step][0],38,C.fld,5.6,'center',true);
}});
/* T06 */
R(I(6),{fig:'Section 11.6',dur:34,caps:[
[0,'Two ways to make nanomaterials.','நானோ பொருள் உருவாக்க இரு வழிகள்.'],
[9,'Top-down: break a big piece into nano size (ball milling).','மேலிருந்து கீழ்: பெரிய துண்டை நானோ அளவுக்குச் சிதைத்தல் (பந்து அரைத்தல்).'],
[18,'Bottom-up: build atom by atom (chemical vapour deposition, sol-gel).','கீழிருந்து மேல்: அணு அணுவாகக் கட்டுதல் (CVD, சோல்-ஜெல்).'],
[26,'Tools: electron microscope (SEM/TEM) and STM to see and move atoms.','கருவிகள்: SEM/TEM, STM மூலம் அணுக்களைக் காணலாம், நகர்த்தலாம்.']],
draw:function(a){
  var s=a.step,i;if(s===1){a.rect(20,30,40,32,'#9aa7b3','#556',1);var f=a.p(9,17);a.text('→',80,46,C.org,10,'center',true);for(i=0;i<12;i++)a.circ(100+(i%4)*10,36+Math.floor(i/4)*10,Math.max(1,3-2*f)*1.2,'#9aa7b3');a.text('big → nano',80,76,C.fld,6,'center',true)}
  if(s===2){for(i=0;i<20;i++){var f=a.p(18,25);var tx=100+(i%5)*8,ty=28+Math.floor(i/5)*8;var sx=20+(i*37)%50,sy=24+(i*53)%44;a.circ(sx+(tx-sx)*f,sy+(ty-sy)*f,1.8,C.org)}a.text('atoms → structure',80,76,C.fld,6,'center',true)}
  if(s===3){a.rect(60,24,40,40,'#333','#111',1,3);a.circ(80,44,8,'#888');a.text('SEM · TEM · STM',80,78,C.fld,6,'center',true)}
  if(s===0){a.text('top-down',40,40,C.fld,8,'center',true);a.text('bottom-up',120,40,C.org,8,'center',true);a.text('↓',40,54,C.fld,9,'center');a.text('↑',120,54,C.org,9,'center')}
}});
/* T07 */
R(I(7),{fig:'Section 11.7',dur:34,caps:[
[0,'Medicine: nanoparticles carry drugs straight to cancer cells.','மருத்துவம்: நானோ துகள்கள் மருந்தைப் புற்றுச் செல்லுக்கு நேரடியாகக் கொண்டுசெல்லும்.'],
[9,'Electronics: smaller, faster chips and screens.','மின்னணு: சிறிய, வேகமான சில்லுகள், திரைகள்.'],
[18,'Energy: better solar cells and batteries.','ஆற்றல்: சிறந்த சூரிய மின்கலம், மின்கலன்.'],
[26,'Water, textiles, cosmetics: filters, stain-free clothes, sunscreen (ZnO, TiO₂).','நீர், துணி, அழகுசாதனம்: வடிகட்டி, கறைபடாத துணி, சன்ஸ்கிரீன் (ZnO, TiO₂).']],
draw:function(a){
  var s=a.step,i;if(s===0){a.circ(100,45,16,'#f0c0c0','#c44',1);a.text('cancer cell',100,68,C.pos,5,'center',true);for(i=0;i<4;i++){var f=(a.t*0.2+i*0.25)%1;a.circ(30+f*54,45+ (i-1.5)*4*(1-f),2.6,C.org)}a.text('drug nanoparticles',50,28,C.org,5.4,'center',true)}
  if(s===1){a.rect(36,30,50,30,'#333','#111',1,3);for(i=0;i<9;i++)a.rect(40+(i%3)*14,34+Math.floor(i/3)*9,10,6,'#5ad',null);a.rect(98,34,30,22,'#223','#111',1,2);a.text('chip',61,66,C.ink,5,'center',true);a.text('screen',113,66,C.ink,5,'center',true)}
  if(s===2){a.circ(30,18,7,'#ffc247');for(i=0;i<3;i++)a.line(34+i*3,22,50+i*8,38,'#f0b030',0.8);a.rect(44,38,60,14,'#2a4d8c','#123',1);a.rect(112,32,16,26,'#2ac04a','#173',1);a.text('solar / battery',80,72,C.fld,6,'center',true)}
  if(s===3){['water filter','clothes','sunscreen','paint'].forEach(function(t,i){a.rect(14+(i%2)*70,22+Math.floor(i/2)*28,64,22,'rgba(42,107,196,0.12)',C.fld,0.8,3);a.text(t,46+(i%2)*70,33+Math.floor(i/2)*28,C.fld,5.6,'center',true)})}
}});
/* T08 */
R(I(8),{fig:'Section 11.8',dur:32,caps:[
[0,'Nanoparticles are so small they can enter the body through lungs, skin or food.','நானோ துகள்கள் மிகச் சிறியவை; நுரையீரல், தோல், உணவு வழியாக உடலுக்குள் செல்லலாம்.'],
[9,'They can pass into blood and reach organs, even the brain.','இரத்தத்தில் கலந்து உறுப்புகள், மூளை வரை செல்லலாம்.'],
[18,'Possible harm: lung damage, toxicity, harm to environment and water life.','சாத்தியத் தீங்கு: நுரையீரல் பாதிப்பு, நச்சுத்தன்மை, சுற்றுச்சூழல், நீர்வாழ் உயிர் பாதிப்பு.'],
[26,'So we need safe rules and careful use.','எனவே பாதுகாப்பு விதிகளும் கவனமான பயன்பாடும் தேவை.']],
draw:function(a){
  var s=a.step,i;a.circ(80,46,18,'#f4d6c4','#b07a5a',1);a.text('body',80,46,C.ink,5.4,'center',true);var ent=[[20,20],[20,70],[140,46]];
  ent.forEach(function(e,i){var f=s===0?a.p(0,8):1;var x=e[0]+(80-e[0])*0.62*f,y=e[1]+(46-e[1])*0.62*f;a.circ(x,y,2.4,C.pos)});a.text('lungs',20,14,C.ink,5,'center',true);a.text('skin',20,80,C.ink,5,'center',true);a.text('food',140,38,C.ink,5,'center',true);
  if(s>=1){for(i=0;i<4;i++){var f=(a.t*0.3+i/4)%1;a.circ(80+ (i-1.5)*8*f,46+ (f*10),1.6,C.pos)}}if(s===2){a.text('⚠',80,18,C.pos,10,'center')}if(s===3)tag(a,'safe rules · careful use',88);
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(11,n)},C=TA.COL,sin=Math.sin,cos=Math.cos,PI=Math.PI;
function tag(a,t,y){a.tag(t,80,y||87,C.fld,6)}
function bot(a,x,y,s,col){s=s||1;a.rect(x-8*s,y-6*s,16*s,14*s,col||'#9aa7b3','#556',0.8,2);a.rect(x-5*s,y-14*s,10*s,8*s,col||'#9aa7b3','#556',0.8,2);a.circ(x-2*s,y-10*s,1.2*s,'#fff');a.circ(x+2*s,y-10*s,1.2*s,'#fff');a.line(x,y-14*s,x,y-18*s,'#556',0.8);a.circ(x,y-19*s,1.2*s,C.pos);a.line(x-8*s,y-3*s,x-13*s,y+4*s,'#556',1.2);a.line(x+8*s,y-3*s,x+13*s,y+4*s,'#556',1.2)}
/* T09 */
R(I(9),{fig:'Section 11.9',dur:30,caps:[
[0,'A robot is a machine that does tasks automatically.','ரோபோ என்பது தானாகப் பணிகளைச் செய்யும் இயந்திரம்.'],
[8,'It senses (sensors), thinks (computer) and acts (motors).','உணரும் (உணரிகள்), சிந்திக்கும் (கணினி), செயல்படும் (மோட்டார்).'],
[16,'Robotics = design, building and use of robots.','ரோபோடிக்ஸ் = ரோபோ வடிவமைப்பு, உருவாக்கம், பயன்பாடு.'],
[23,'Robots help where work is dangerous, hard or repetitive.','ஆபத்தான, கடினமான, திரும்பத்திரும்ப வரும் வேலைகளில் ரோபோ உதவும்.']],
draw:function(a){
  var s=a.step;bot(a,80,48,1.5+0*s);if(s>=1){[['sense',24,30],['think',80,12],['act',136,30]].forEach(function(b,i){a.text(b[0],b[1],b[2],[C.fld,C.org,C.grn][i],6.4,'center',true)});a.arrow(34,34,62,44,C.fld,0.8,2.5);a.arrow(88,18,86,28,C.org,0.8,2.5);a.arrow(100,44,124,34,C.grn,0.8,2.5)}if(s===3)tag(a,'dangerous · hard · repetitive',88);
}});
/* T10 */
R(I(10),{fig:'Section 11.10',dur:36,caps:[
[0,'Sensors: eyes and ears of the robot (camera, touch, distance).','உணரிகள்: ரோபோவின் கண், காது (கேமரா, தொடு, தூரம்).'],
[9,'Controller: the brain (computer, microprocessor).','கட்டுப்படுத்தி: மூளை (கணினி, நுண்செயலி).'],
[18,'Actuators: muscles (motors) move the parts.','இயக்கிகள்: தசை (மோட்டார்) உறுப்புகளை நகர்த்தும்.'],
[26,'Power supply (battery) and end effector (gripper, tool).','மின்சாரம் (மின்கலன்), முனைக் கருவி (பிடி, கருவி).']],
draw:function(a){
  var s=a.step;bot(a,80,52,1.6);var hl=function(on,x,y,t,c){if(on){a.circ(x,y,7,'rgba(224,137,43,0.2)',C.org,1.2);a.text(t,x,y+11,c||C.org,5.4,'center',true)}};
  hl(s===0,80,38,'sensors',C.fld);hl(s===1,80,25,'controller',C.org);hl(s===2,64,52,'actuators',C.grn);hl(s===2,96,52,'',C.grn);hl(s===3,56,72,'gripper',C.pos);hl(s===3,104,52,'battery',C.pos);
}});
/* T11 */
R(I(11),{fig:'Section 11.11',dur:36,caps:[
[0,'Industrial robot arm: welding, painting, assembly in factories.','தொழிற்சாலை ரோபோ கை: வெல்டிங், வண்ணம், பொருத்துதல்.'],
[9,'Mobile robot: moves on wheels or legs (rovers, delivery).','நகரும் ரோபோ: சக்கரம்/கால் (ரோவர், டெலிவரி).'],
[18,'Humanoid: looks and moves like a human.','மனித வடிவ ரோபோ: மனிதன் போல் தோற்றம், இயக்கம்.'],
[26,'Others: drones (flying), underwater, medical robots.','மற்றவை: ட்ரோன் (பறக்கும்), நீர்மூழ்கி, மருத்துவ ரோபோ.']],
draw:function(a){
  var s=a.step;if(s===0){var th=sin(a.t*1.5)*0.4;a.rect(50,70,30,8,'#556',null);a.line(65,70,65-10*cos(th+1),70-24*sin(th+1.2),'#e0892b',4);var ex=65-10*cos(th+1),ey=70-24*sin(th+1.2);a.line(ex,ey,ex+26*cos(th-0.5),ey-6-18*sin(th+0.6),'#2a6bc4',3.4);a.circ(ex,ey,3,'#333');a.text('industrial arm',100,70,C.ink,5.4,'left',true)}
  if(s===1){var x=40+((a.t*8)%70);a.rect(x,50,34,12,'#2a6bc4','#123',1,3);a.circ(x+7,64,5,'#333');a.circ(x+27,64,5,'#333');a.rect(x+10,42,14,8,'#9aa7b3','#556',0.8);a.text('rover',80,82,C.ink,5.6,'center',true)}
  if(s===2){bot(a,80,52,2);a.text('humanoid',80,84,C.ink,5.6,'center',true)}
  if(s===3){var y=28+3*sin(a.t*3);a.circ(40,y,3,'#556');a.line(30,y-3,50,y+3,'#556',0.8);a.line(30,y+3,50,y-3,'#556',0.8);a.text('drone',40,44,C.ink,5,'center',true);a.rect(70,52,28,10,'#2a6bc4','#123',0.8,4);a.text('underwater',84,70,C.ink,5,'center',true);a.circ(128,46,10,'rgba(196,60,60,0.2)',C.pos,0.8);a.text('medical',128,64,C.ink,5,'center',true)}
}});
/* T12 */
R(I(12),{fig:'Section 11.12',dur:34,caps:[
[0,'Industry: robots assemble cars faster and more exactly.','தொழில்: கார் பொருத்துதல் வேகமாக, துல்லியமாக.'],
[9,'Space and sea: Chandrayaan rover, Mars rovers, underwater robots.','விண்வெளி, கடல்: சந்திரயான் ரோவர், செவ்வாய் ரோவர், நீர்மூழ்கி.'],
[18,'Home and farm: vacuum cleaners, harvesting, spraying.','வீடு, விவசாயம்: தூசி உறிஞ்சி, அறுவடை, தெளிப்பு.'],
[26,'Medicine and rescue: surgery, entering dangerous places.','மருத்துவம், மீட்பு: அறுவை, ஆபத்தான இடங்களுக்குள் செல்லல்.']],
draw:function(a){
  var L=[['🏭','car assembly'],['🚀','space · sea'],['🌾','home · farm'],['🏥','surgery · rescue']];a.text(L[a.step][0],80,40,C.ink,22,'center');a.text(L[a.step][1],80,70,C.fld,7,'center',true);var i;for(i=0;i<4;i++)a.circ(60+i*14,86,i===a.step?3:1.6,i===a.step?C.org:'#c9d2da');
}});
/* T13 */
R(I(13),{fig:'Section 11.13',dur:34,caps:[
[0,'Physics gives medicine its tools.','இயற்பியல் மருத்துவத்துக்குக் கருவிகள் தருகிறது.'],
[8,'X-ray and CT: see inside the body using X-rays.','X-கதிர், CT: X-கதிரால் உடலுக்குள் பார்த்தல்.'],
[16,'MRI and ultrasound: magnetic field/radio waves and sound waves make images.','MRI, அல்ட்ராசவுண்ட்: காந்தப்புலம்/ரேடியோ அலை, ஒலி அலை படமாக்கும்.'],
[24,'Laser, radiotherapy and ECG treat and monitor the body.','லேசர், கதிர்வீச்சு சிகிச்சை, ECG: சிகிச்சை, கண்காணிப்பு.']],
draw:function(a){
  var s=a.step;if(s===0){a.text('Physics',40,45,C.fld,8,'center',true);a.text('→',80,45,C.org,10,'center',true);a.text('Medicine',122,45,C.grn,8,'center',true)}
  if(s===1){a.circ(30,45,5,C.org);var i;for(i=0;i<4;i++)a.line(35,45+(i-1.5)*3,100,45+(i-1.5)*8,'rgba(224,137,43,0.5)',0.6);a.rect(70,28,12,34,'#f4d6c4','#b07a5a',1,3);a.rect(104,26,20,38,'#222','#000',0.5);a.text('X-ray film',114,72,C.ink,4.8,'center',true);a.text('source',30,56,C.ink,4.8,'center',true)}
  if(s===2){a.circ(40,45,18,null,C.fld,2);a.circ(40,45,8,'#f4d6c4');a.text('MRI',40,70,C.fld,5.6,'center',true);var f=(a.t*0.4)%1;a.arrow(100,28,100,28+0*f,C.org,0,0);var i;for(i=0;i<3;i++)a.circ(104+((a.t*10+i*14)%40),36+i*6,0,0);a.line(100,38,140,38,C.org,0.8,[2,2]);a.text('ultrasound',120,30,C.org,5.4,'center',true);var j;for(j=0;j<3;j++)a.circ(104+((a.t*14+j*12)%32),50,2,C.org);a.circ(136,50,6,'#f4d6c4','#b07a5a',0.8)}
  if(s===3){a.text('laser',32,30,C.pos,6.4,'center',true);a.text('radiotherapy',80,30,C.org,6.4,'center',true);a.text('ECG',128,30,C.grn,6.4,'center',true);var i,pts=[];for(i=0;i<40;i++){var x=108+i*0.9;var k=i%20;var y=60-(k===8?-3:k===9?-16:k===10?10:k>=14&&k<=16?-4:0);pts.push([x,y])}a.poly(pts,null,C.grn,1.2,false);a.circ(32,58,3,C.pos)}
}});
/* T14 */
R(I(14),{fig:'Section 11.14',dur:30,caps:[
[0,'VR: a headset shows a 3D computer world; sensors track head movement.','VR: தலைக்கவசம் 3D கணினி உலகைக் காட்டும்; உணரிகள் தலை அசைவைப் பின்தொடரும்.'],
[8,'Training: students practise surgery in VR without risk.','பயிற்சி: மாணவர் ஆபத்தின்றி VR இல் அறுவை பழகுவர்.'],
[16,'Therapy: VR helps in pain relief, phobia and rehabilitation.','சிகிச்சை: வலி நீக்கம், பயம், மறுவாழ்வில் VR உதவும்.'],
[23,'Planning: doctors "walk through" a 3D model of the organ before surgery.','திட்டமிடல்: அறுவைக்கு முன் உறுப்பின் 3D மாதிரியில் மருத்துவர் "நடந்து" பார்ப்பார்.']],
draw:function(a){
  var s=a.step;a.rect(52,30,56,26,'#333','#111',1,6);a.circ(68,43,6,'#6ab0e8');a.circ(92,43,6,'#6ab0e8');a.line(52,40,40,36,'#555',2);a.line(108,40,120,36,'#555',2);
  var lab=['3D world','surgery practice','pain · phobia','3D organ model'][s];a.text(lab,80,70,C.fld,6.6,'center',true);if(s>=1){var i;for(i=0;i<3;i++)a.circ(80+ (i-1)*8+3*sin(a.t*2+i),18,2,C.org)}
}});
/* T15 */
R(I(15),{fig:'Section 11.15',dur:34,caps:[
[0,'Scan the patient (CT or MRI) to get a 3D digital model.','நோயாளியை ஸ்கேன் (CT/MRI) செய்து 3D மாதிரி பெறுதல்.'],
[9,'The printer builds the part layer by layer from plastic, metal or living cells.','அச்சுப்பொறி பிளாஸ்டிக், உலோகம், உயிர்ச்செல் மூலம் அடுக்கடுக்காகப் பாகத்தை உருவாக்கும்.'],
[18,'Result: custom implants, prosthetics, models of organs.','விளைவு: தனிப்பயன் உள்வைப்பு, செயற்கை உறுப்பு, உறுப்பு மாதிரி.'],
[26,'Cheaper, fitted exactly to each patient.','மலிவு; ஒவ்வொருவருக்கும் சரியாகப் பொருந்தும்.']],
draw:function(a){
  var s=a.step;if(s===0){a.circ(40,45,18,null,C.fld,2);a.circ(40,45,8,'#f4d6c4');a.text('→',80,45,C.org,10,'center',true);a.poly([[100,60],[110,30],[130,30],[140,60]],null,C.org,1,true);a.text('3D model',120,70,C.ink,5.4,'center',true)}
  if(s>=1){a.rect(40,70,80,4,'#556',null);var n=s===1?Math.floor(a.p(9,17)*10):10;var i;for(i=0;i<n;i++)a.rect(64,66-i*3,32,3,i%2?'#e0892b':'#f0a050',null);var hx=60+ ((a.t*30)%40);if(s===1){a.rect(hx,66-n*3-6,10,6,'#2a6bc4',null);a.line(30,66-n*3-6,130,66-n*3-6,'#9aa7b3',0.6)}}
  if(s>=2)a.text('implant',80,18,C.grn,6.4,'center',true);if(s===3)tag(a,'cheap · exact fit',88);
}});
/* T16 */
R(I(16),{fig:'Section 11.16',dur:34,caps:[
[0,'Robotic surgery: the surgeon sits at a console and controls robot arms.','ரோபோ அறுவை: அறுவை மருத்துவர் கன்சோலில் அமர்ந்து ரோபோ கைகளை இயக்குவார்.'],
[9,'Arms hold tiny tools and a 3D camera through small cuts.','கைகள் சிறு கருவிகள், 3D கேமராவைச் சிறு துளையுள் பிடிக்கும்.'],
[18,'Hand tremor is filtered; movements become very precise.','கை நடுக்கம் வடிகட்டப்படும்; அசைவு மிகத் துல்லியம்.'],
[26,'Benefits: small cuts, less pain, fast recovery. Da Vinci system.','நன்மை: சிறு வெட்டு, குறைவலி, விரைவு குணம். டா வின்சி அமைப்பு.']],
draw:function(a){
  var s=a.step;a.rect(14,50,34,18,'#556','#223',1,3);a.circ(26,44,5,'#f4d6c4');a.text('surgeon',31,76,C.ink,5,'center',true);a.line(48,56,84,40,C.fld,1,[2,2]);var i;for(i=0;i<2;i++){var th=0.2*sin(a.t*2+i);a.line(100+i*18,14,100+i*18-4,38,'#9aa7b3',3);a.line(100+i*18-4,38,92+i*18+8*th,52,'#6a7a8a',2.4)}a.rect(78,60,64,14,'#f4d6c4','#b07a5a',1,3);
  if(s===1)a.text('3D camera + tools',112,10,C.org,5.4,'center',true);if(s===2)a.text('tremor filtered ✓',112,10,C.grn,5.6,'center',true);if(s===3)tag(a,'small cuts · fast recovery',88);
}});
})();

(function(){
var R=TA.reg,I=function(n){return TA.id(11,n)},C=TA.COL,sin=Math.sin,cos=Math.cos,PI=Math.PI;
function tag(a,t,y){a.tag(t,80,y||87,C.fld,6)}
/* T17 */
R(I(17),{fig:'Section 11.17',dur:36,caps:[
[0,'Particle physics studies the smallest building blocks of matter.','துகள் இயற்பியல்: பொருளின் மிகச் சிறிய கட்டுமானக் கூறுகளை ஆராயும்.'],
[9,'Atom → nucleus → proton/neutron → quarks.','அணு → கரு → புரோட்டான்/நியூட்ரான் → குவார்க்.'],
[18,'Quarks and leptons (electron, neutrino) are fundamental particles.','குவார்க், லெப்டான் (எலக்ட்ரான், நியூட்ரினோ) அடிப்படைத் துகள்கள்.'],
[26,'Particles are studied by smashing them in accelerators (LHC) and detecting what comes out. Higgs boson found 2012.','முடுக்கிகளில் (LHC) மோதவைத்துக் கண்டறிவர். ஹிக்ஸ் போசான் 2012 இல்.']],
draw:function(a){
  var s=a.step;if(s<=1){var lv=s===0?0:Math.floor(a.p(9,17)*3.99);var R_=[34,20,10,4];var lab=['atom','nucleus','proton','quark'];var cols=['#cfe3f7','#f4c8a0','#e08a8a','#c44'];var i;for(i=0;i<=Math.max(lv,0);i++)a.circ(80,45,R_[i],cols[i],'#445',0.6);if(s===1){a.text(lab[lv],80,86,C.fld,6.4,'center',true)}else a.text('atom',80,86,C.fld,6.4,'center',true)}
  if(s===2){['u','d','e','ν'].forEach(function(t,i){a.circ(30+i*34,45,10,i<2?'#e08a8a':'#8ab0e0','#445',0.8);a.text(t,30+i*34,45,'#fff',7,'center',true)});a.text('quarks',47,66,C.pos,5.4,'center',true);a.text('leptons',115,66,C.fld,5.4,'center',true)}
  if(s===3){a.circ(80,45,28,null,'#c9d2da',1);var f=(a.t*0.5)%1;a.circ(80+28*cos(f*2*PI),45+28*sin(f*2*PI),2.6,C.org);a.circ(80+28*cos(f*2*PI+PI),45+28*sin(f*2*PI+PI),2.6,C.fld);if(f>0.46&&f<0.54)a.circ(80,45,9,'rgba(224,60,60,0.5)');a.text('LHC',80,86,C.ink,6,'center',true)}
}});
/* T18 */
R(I(18),{fig:'Section 11.18',dur:38,caps:[
[0,'Cosmology studies the origin, structure and future of the universe.','பிரபஞ்சத்தின் தோற்றம், அமைப்பு, எதிர்காலத்தை அண்டவியல் ஆராயும்.'],
[9,'Big Bang: about 13.8 billion years ago, a hot dense point began to expand.','பெருவெடிப்பு: ≈ 13.8 பில்லியன் ஆண்டுகளுக்கு முன் சூடான அடர் புள்ளி விரியத் தொடங்கியது.'],
[19,'Galaxies move away from each other: the universe is expanding (Hubble).','விண்மீன் திரள்கள் விலகுகின்றன: பிரபஞ்சம் விரிகிறது (ஹப்பிள்).'],
[28,'Dark matter and dark energy make up about 95 % of the universe.','கரும்பொருள், கருப்பு ஆற்றல் ≈ 95 % பிரபஞ்சம்.']],
draw:function(a){
  var s=a.step,i;if(s===0){for(i=0;i<30;i++){var x=(i*53)%150+5,y=(i*37)%80+5;a.circ(x,y,0.9,'#556')}a.text('universe',80,46,C.fld,8,'center',true)}
  if(s===1){var f=Math.min(1,a.p(9,18));a.circ(80,45,2+f*36,'rgba(224,137,43,'+(0.9-0.6*f)+')');a.text('Big Bang',80,86,C.org,6.4,'center',true)}
  if(s===2){var k=1+0.5*sin(a.t*0.8)+0.3;var gs=[[-1,-0.5],[0,0.7],[1,0],[-0.5,0.9],[0.6,-0.8],[-1.2,0.5]];gs.forEach(function(g){a.circ(80+g[0]*28*k,45+g[1]*22*k,2.4,'#b8a8e8','#557',0.5)});a.text('galaxies move apart',80,86,C.fld,6,'center',true)}
  if(s===3){[['normal 5%',5,C.org],['dark matter 27%',27,'#6a6aa8'],['dark energy 68%',68,'#333']].forEach(function(p,k){a.rect(54,20+k*20,p[1]*0.9,10,p[2],null);a.text(p[0],50,25+k*20,C.ink,5,'right',true)})}
}});
/* T19 */
R(I(19),{fig:'Section 11.19',dur:36,caps:[
[0,'A massive star runs out of fuel at the end of its life.','பெரிய விண்மீன் வாழ்வின் முடிவில் எரிபொருள் தீரும்.'],
[9,'It collapses under its own gravity into a tiny, very dense point.','சொந்த ஈர்ப்பால் சுருங்கி மிகச் சிறிய அடர்புள்ளி ஆகும்.'],
[18,'Black hole: gravity so strong that even light cannot escape.','கருந்துளை: ஈர்ப்பு மிக வலிது; ஒளியும் தப்ப முடியாது.'],
[27,'Event horizon is the boundary; Schwarzschild radius R_s = 2GM / c².','நிகழ்வு எல்லை: எல்லைக்கோடு; R_s = 2GM/c².']],
draw:function(a){
  var s=a.step;if(s===0)a.circ(80,45,26,'#ffcf55','#e09020',1);if(s===1){var f=a.p(9,17);a.circ(80,45,26-22*f,'#ffcf55','#e09020',1)}
  if(s>=2){a.circ(80,45,26,null,'#7a5ac8',0.9);a.circ(80,45,14,'#000');var i;for(i=0;i<3;i++){var f=(a.t*0.2+i/3)%1;a.circ(110-f*30,20+f*22,1.6,'#ffcf55')}a.circ(130,28,0,0)}
  if(s===3){a.tag('R_s = 2GM / c²',80,87,C.fld,6.4);a.text('event horizon',80,14,'#7a5ac8',5.6,'center',true)}
}});
/* T20 */
R(I(20),{fig:'Section 11.20',dur:34,caps:[
[0,'LIGO: gravitational waves from colliding black holes were detected in 2015.','LIGO: மோதும் கருந்துளைகளின் ஈர்ப்பலைகள் 2015 இல் கண்டறியப்பட்டன.'],
[9,'Exoplanets: thousands of planets around other stars found.','புறக்கோள்கள்: பிற விண்மீன்களைச் சுற்றும் ஆயிரக்கணக்கான கோள்கள்.'],
[18,'Quantum computers use qubits (0 and 1 together).','குவாண்டம் கணினி: க்யூபிட் (0, 1 இரண்டும் ஒரே நேரத்தில்).'],
[26,'Superconductors, graphene and fusion energy are active research.','மீக்கடத்தி, கிராஃபீன், இணைவு ஆற்றல்: தொடரும் ஆராய்ச்சி.']],
draw:function(a){
  var s=a.step,i;if(s===0){var p=[];for(i=0;i<=120;i++){var x=20+i;var A=Math.exp(-Math.abs(i-60)/30)*10*(i>40?1:0.3);p.push([x,45+A*sin(i*0.5-a.t*4)])}a.poly(p,null,C.fld,1.4,false);a.circ(50,24,4,'#222');a.circ(66,24,4,'#222');a.text('2 black holes merge',80,80,C.ink,5.6,'center',true)}
  if(s===1){a.circ(40,45,10,'#ffcf55');a.circ(40+26*cos(a.t),45+8*sin(a.t),3,'#3a7be0');a.circ(110,45,8,'#ffa855');a.circ(110+22*cos(a.t*1.4),45+7*sin(a.t*1.4),2.6,'#4a9');a.text('exoplanets',80,80,C.ink,5.6,'center',true)}
  if(s===2){['0','1','0+1'].forEach(function(t,i){a.circ(40+i*40,45,13,i===2?'rgba(224,137,43,0.3)':'rgba(42,107,196,0.2)',i===2?C.org:C.fld,1.2);a.text(t,40+i*40,45,C.ink,8,'center',true)});a.text('qubit',120,70,C.org,6,'center',true)}
  if(s===3){['superconductor','graphene','fusion'].forEach(function(t,i){a.rect(14+i*48,30,44,22,'rgba(42,107,196,0.12)',C.fld,0.8,3);a.text(t,36+i*48,41,C.fld,4.6,'center',true)})}
}});
})();
