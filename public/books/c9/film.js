/* Lesson films: a drawn film that speaks, stops and asks. One stage (1600 x 900) and one player for every lesson.
   A lesson file calls C9.film('u06',{t:title,ch:[{t,say:[..],q:{q,o,a,w},d:function(s,f){}}]}).
   In a sentence {shown|spoken} gives different words for the caption and for the voice. */
(function(){'use strict';
var C9=window.C9=window.C9||{};C9.films=C9.films||{};C9.film=function(id,d){C9.films[id]=d};
var W=1600,H=900,PI=Math.PI,D=PI/180;
var C=C9.C={ray:'#ffd23f',out:'#6fd0ff',img:'#ff9fbd',wh:'#f4f8ff',dim:'#9db4d8',mir:'#d6e6ff',ok:'#7fe3a6',no:'#ff8f7a',water:'#2f7fc4',glass:'#8fd3d1',gold:'#ffb938',mar:'#8c2438'};
function cl(x){return x<0?0:x>1?1:x}function ez(x){x=cl(x);return x*x*(3-2*x)}function lp(a,b,p){return a+(b-a)*p}
C9.u={cl:cl,ez:ez,lp:lp,D:D};
function Stage(cv){this.cv=cv;this.g=cv.getContext('2d');this.k=1}
C9.Stage=Stage;var P=Stage.prototype;
P.fit=function(q){var w=this.cv.clientWidth||800,r=Math.min(q||1.5,window.devicePixelRatio||1),pw=Math.round(w*r),ph=Math.round(pw*H/W);if(this.cv.width!==pw||this.cv.height!==ph){this.cv.width=pw;this.cv.height=ph}this.k=pw/W;return this};
P.begin=function(kind){var g=this.g;g.setTransform(this.k,0,0,this.k,0,0);g.globalAlpha=1;g.lineCap='round';g.lineJoin='round';
  if(!this.bgs)this.bgs={};var b=this.bgs[kind||'n'];if(!b){b=g.createRadialGradient(W*.5,H*.42,80,W*.5,H*.5,W*.72);if(kind==='day'){b.addColorStop(0,'#bfe6ff');b.addColorStop(1,'#6fb4e6')}else{b.addColorStop(0,'#1c3566');b.addColorStop(1,'#0a1428')}this.bgs[kind||'n']=b}
  g.fillStyle=b;g.fillRect(0,0,W,H);return this};
/* everything drawn inside fn has this strength (0 to 1) */
P.al=function(a,fn){if(a<=.004)return this;var g=this.g,o=g.globalAlpha;g.globalAlpha=o*cl(a);fn.call(this,this);g.globalAlpha=o;return this};
P.move=function(x,y,k,rot,fn){var g=this.g;g.save();g.translate(x,y);if(rot)g.rotate(rot);if(k!==1)g.scale(k.length?k[0]:k,k.length?k[1]:k);fn.call(this,this);g.restore();return this};
P.path=function(p){var g=this.g;g.beginPath();for(var i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);return g};
P.line=function(p,c,w,dash){var g=this.path(p);g.strokeStyle=c||C.wh;g.lineWidth=w||4;if(dash)g.setLineDash(dash===1?[14,13]:dash);g.stroke();if(dash)g.setLineDash([]);return this};
P.poly=function(p,f,c,w){var g=this.path(p);g.closePath();if(f){g.fillStyle=f;g.fill()}if(c){g.strokeStyle=c;g.lineWidth=w||4;g.stroke()}return this};
P.rect=function(x,y,w,h,f,r,c,lw){var g=this.g;g.beginPath();if(r&&g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);if(f){g.fillStyle=f;g.fill()}if(c){g.strokeStyle=c;g.lineWidth=lw||4;g.stroke()}return this};
P.circ=function(x,y,r,f,c,w){var g=this.g;g.beginPath();g.arc(x,y,Math.max(0,r),0,PI*2);if(f){g.fillStyle=f;g.fill()}if(c){g.strokeStyle=c;g.lineWidth=w||4;g.stroke()}return this};
P.ell=function(x,y,a,b,f,c,w,rot){var g=this.g;g.beginPath();g.ellipse(x,y,a,b,rot||0,0,PI*2);if(f){g.fillStyle=f;g.fill()}if(c){g.strokeStyle=c;g.lineWidth=w||4;g.stroke()}return this};
P.svg=function(d,f,c,w){var g=this.g,p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(c){g.strokeStyle=c;g.lineWidth=w||4;g.stroke(p)}return this};
P.glow=function(x,y,r,c,a){var g=this.g,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');var o=g.globalAlpha;g.globalAlpha=o*(a===undefined?1:a);g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,PI*2);g.fill();g.globalAlpha=o;return this};
/* words: _x below, ^x above ({..} for more than one letter); o.b = dark plate behind */
P.txt=function(x,y,s,z,c,al,o){o=o||{};z=z||40;var g=this.g,m=String(s).match(/[_^]\{[^}]*\}|[_^].|[^_^]+/g)||[],wt=o.w||600,w=0,i,q,F=function(k){return (o.i?'italic ':'')+wt+' '+z*k+'px "Source Sans 3","Segoe UI",system-ui,sans-serif'};
  g.textBaseline='alphabetic';g.textAlign='left';var L=m.map(function(t){var k=/^[_^]/.test(t)?.66:1,v=k<1?t.slice(1).replace(/[{}]/g,''):t;g.font=F(k);var r=[v,k,t[0],g.measureText(v).width];w+=r[3];return r});
  var X=al==='l'?x:al==='r'?x-w:x-w/2;if(o.b){this.rect(X-z*.4,y-z*.98,w+z*.8,z*1.34,o.b===1?'rgba(6,14,32,.78)':o.b,z*.3)}
  for(i=0;i<L.length;i++){q=L[i];g.font=F(q[1]);var yy=y+(q[1]<1?(q[2]==='_'?z*.2:-z*.36):0);if(!o.b&&!o.flat){g.strokeStyle='rgba(8,16,36,.75)';g.lineWidth=z*.18;g.strokeText(q[0],X,yy)}g.fillStyle=c||C.wh;g.fillText(q[0],X,yy);X+=q[3]}return this};
P.tw=function(s,z,wt){this.g.font=(wt||600)+' '+z+'px "Source Sans 3","Segoe UI",system-ui,sans-serif';return this.g.measureText(s).width};
/* a stacked fraction in canvas */
P.frac=function(x,y,a,b,z,c){z=z||48;var w=Math.max(this.tw(String(a),z),this.tw(String(b),z))+z*.3;this.txt(x,y-z*.3,a,z,c).line([x-w/2,y,x+w/2,y],c||C.wh,z*.07).txt(x,y+z*.92,b,z,c);return w};
/* sums on one line: 'a¦b' is a fraction, everything else plain */
P.sum=function(x,y,L,z,c,al){z=z||52;var me=this,w=L.map(function(t){var q=String(t).split('¦');return (q[1]?Math.max(me.tw(q[0],z*.86),me.tw(q[1],z*.86))+z*.26:me.tw(q[0].replace(/[_^{}]/g,''),z))+z*.34}),T=w.reduce(function(a,b){return a+b},0),X=al==='l'?x:x-T/2;
  L.forEach(function(t,i){var q=String(t).split('¦');if(q[1])me.frac(X+w[i]/2,y,q[0],q[1],z*.86,c);else me.txt(X+w[i]/2,y+z*.33,t,z,c);X+=w[i]});return T};
/* light: p of the way along; arrow heads in the middle of every part */
P.ray=function(p,pr,c,o){o=o||{};if(pr===undefined)pr=1;if(pr<=0)return this;var n=p.length/2,L=[],T=0,i,q=[p[0],p[1]];for(i=1;i<n;i++){L[i]=Math.hypot(p[2*i]-p[2*i-2],p[2*i+1]-p[2*i-1]);T+=L[i]}var left=T*pr;
  for(i=1;i<n&&left>0;i++){var k=Math.min(1,left/(L[i]||1));q.push(lp(p[2*i-2],p[2*i],k),lp(p[2*i-1],p[2*i+1],k));left-=L[i]}
  c=c||C.ray;var w=o.w||6,g=this.g,a=g.globalAlpha;if(!o.d){g.globalAlpha=a*.16;this.line(q,c,w*4.6);g.globalAlpha=a*.28;this.line(q,c,w*2.4);g.globalAlpha=a}this.line(q,c,w,o.d?[16,14]:0);
  if(!o.n&&!o.d){left=T*pr;for(i=1;i<n;i++){var h=o.at||.55;if(left>L[i]*(h+.03)&&L[i]>70)this.head(lp(p[2*i-2],p[2*i],h),lp(p[2*i-1],p[2*i+1],h),Math.atan2(p[2*i+1]-p[2*i-1],p[2*i]-p[2*i-2]),c,w*3.1);left-=L[i]}}
  if(pr<1&&!o.d&&!o.q)this.glow(q[q.length-2],q[q.length-1],w*5,c,.9);return this};
P.head=function(x,y,a,c,z){return this.move(x,y,1,a,function(){this.poly([z,0,-z*.7,-z*.62,-z*.35,0,-z*.7,z*.62],c)})};
P.arrow=function(x1,y1,x2,y2,c,w,pr){pr=pr===undefined?1:pr;if(pr<=0)return this;var X=lp(x1,x2,pr),Y=lp(y1,y2,pr),a=Math.atan2(Y-y1,X-x1),h=(w||8)*2.6;this.line([x1,y1,X-Math.cos(a)*h*.8,Y-Math.sin(a)*h*.8],c,w||8);return this.head(X-Math.cos(a)*h*.6,Y-Math.sin(a)*h*.6,a,c,h)};
/* angle mark at (x,y) from a to b, in screen degrees; label in the middle */
P.ang=function(x,y,r,a,b,c,lab,z,pr){pr=pr===undefined?1:pr;if(pr<=0)return this;var g=this.g,e=lp(a,b,pr);g.beginPath();g.moveTo(x,y);g.arc(x,y,r,a*D,e*D,b<a);g.closePath();g.fillStyle=c;var o=g.globalAlpha;g.globalAlpha=o*.28;g.fill();g.globalAlpha=o;g.beginPath();g.arc(x,y,r,a*D,e*D,b<a);g.strokeStyle=c;g.lineWidth=5;g.stroke();
  if(lab&&pr>.6){var m=(a+b)/2*D,R=r+(z||44)*.78;this.txt(x+Math.cos(m)*R,y+Math.sin(m)*R+(z||44)*.33,lab,z||44,c)}return this};
/* flat mirror from (x1,y1) to (x2,y2); the dull back is on the left of that direction when side=-1 */
P.plane=function(x1,y1,x2,y2,side,c){var L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L,nx=-uy*(side||1),ny=ux*(side||1);for(var s=10;s<L;s+=24)this.line([x1+ux*s,y1+uy*s,x1+ux*(s-12)+nx*18,y1+uy*(s-12)+ny*18],'rgba(190,210,240,.55)',3);return this.line([x1,y1,x2,y2],c||C.mir,9)};
/* curved mirror with pole (x,y), radius R, half height h. kind 1 = concave (looks left, centre on the left), -1 = convex (centre on the right) */
P.dome=function(x,y,R,h,kind,pr){pr=pr===undefined?1:pr;if(pr<=0)return this;var cx=x-R*kind,A=Math.asin(Math.min(.98,h/R))*pr,g=this.g,i,n=22,b=kind>0?0:PI;for(i=0;i<=n;i++){var a=b-A+2*A*i/n,X=cx+Math.cos(a)*R,Y=y+Math.sin(a)*R;this.line([X,Y,X+16,Y+(kind>0?11:11)],'rgba(190,210,240,.5)',3)}
  g.beginPath();g.arc(cx,y,R,b-A,b+A);g.strokeStyle=C.mir;g.lineWidth=10;g.stroke();return this};
P.dot=function(x,y,lab,c,dy,z){return this.circ(x,y,8,c||C.wh).txt(x,y+(dy||52),lab,z||42,c||C.wh)};
/* things */
P.candle=function(x,y,h,t,o){o=o||{};var k=h/100,f=o.still?0:Math.sin(t*9)*2+Math.sin(t*23)*1.2,c=o.c;return this.move(x,y,[Math.abs(k)*(o.sx||1),k],0,function(){if(!o.noglow)this.glow(0,-84,60,o.img?'rgba(255,150,190,.5)':'rgba(255,190,60,.55)');this.rect(-10,-58,20,58,c||'#f6efe2',4).rect(-10,-58,7,58,'rgba(0,0,0,.10)',3).line([0,-58,0,-66],'#3a2a22',3);this.svg('M0,-100 C'+(7+f)+',-86 11,-78 0,-65 C-11,-78 '+(-7+f)+',-86 0,-100Z',o.img?'#ffb3cb':'#ffb938').svg('M0,-88 C4,-80 5,-74 0,-67 C-5,-74 -4,-80 0,-88Z','#fff3c4')})};
P.sun=function(x,y,r,t){this.glow(x,y,r*3,'rgba(255,200,70,.6)');for(var i=0;i<12;i++){var a=i*PI/6+(t||0)*.15;this.line([x+Math.cos(a)*r*1.2,y+Math.sin(a)*r*1.2,x+Math.cos(a)*r*1.5,y+Math.sin(a)*r*1.5],'#ffc94a',7)}return this.circ(x,y,r,'#ffd257')};
P.eye=function(x,y,k,flip){return this.move(x,y,[k*(flip?-1:1),k],0,function(){this.svg('M-60,0 Q0,-52 60,0 Q0,52 -60,0Z','#fff','#26334d',5).circ(12,0,24,'#6b4a2b').circ(16,0,12,'#17100b').circ(21,-6,4,'#fff')})};
/* a school girl, front view: x,y = feet, h = height. up = 'r' or 'l' lifts that hand (her own right or left) */
P.girl=function(x,y,h,o){o=o||{};var k=h/300;return this.move(x,y,[k*(o.flip?-1:1),k],0,function(){var s='#c98d62',m='#8c2438',hr='#2a1a16',g=this;
  g.rect(-24,-60,16,56,s,6).rect(8,-60,16,56,s,6).rect(-28,-10,24,12,'#22242e',5).rect(4,-10,24,12,'#22242e',5);
  g.svg('M-34,-172 L34,-172 L50,-52 L-50,-52Z',m).rect(-36,-196,72,34,'#fbf7ef',10).svg('M-20,-196 L0,-150 L20,-196Z',m);
  /* arms: left on the picture is her right */
  if(o.up==='r')g.line([-34,-184,-62,-214,-58,-262],s,15).circ(-58,-268,11,s);else g.line([-34,-184,-52,-146,-50,-112],s,15).circ(-50,-108,10,s);
  if(o.up==='l')g.line([34,-184,62,-214,58,-262],s,15).circ(58,-268,11,s);else g.line([34,-184,52,-146,50,-112],s,15).circ(50,-108,10,s);
  g.rect(-9,-212,18,20,s,5).ell(0,-244,36,40,hr).ell(0,-238,30,34,s);g.svg('M-31,-242 C-30,-282 30,-282 31,-242 C16,-262 -16,-262 -31,-242Z',hr);
  g.line([-34,-226,-40,-186,-36,-168],hr,11).line([34,-226,40,-186,36,-168],hr,11).circ(-37,-172,8,'#e8405a').circ(37,-172,8,'#e8405a');
  if(!o.back){g.circ(-11,-240,4,'#1c1210').circ(11,-240,4,'#1c1210').circ(0,-256,3,'#b3202f');g.g.beginPath();g.g.arc(0,-228,9,.2*PI,.8*PI);g.g.strokeStyle='#7a2f22';g.g.lineWidth=3;g.g.stroke()}else g.ell(0,-244,33,37,hr)})};
P.car=function(x,y,k,c,flip){return this.move(x,y,[k*(flip?-1:1),k],0,function(){this.svg('M-120,-30 C-118,-62 -92,-66 -72,-68 L-44,-104 C-38,-112 -30,-114 -20,-114 L40,-114 C52,-114 58,-110 64,-102 L88,-68 C112,-64 122,-54 122,-30 L122,-18 L-120,-18Z',c||'#d0483e').svg('M-56,-68 L-32,-98 L4,-98 L4,-68Z M14,-98 L40,-98 L66,-68 L14,-68Z','#cfeaff').circ(-68,-16,24,'#1c2230').circ(-68,-16,10,'#aab4c8').circ(70,-16,24,'#1c2230').circ(70,-16,10,'#aab4c8').rect(-122,-52,12,14,'#ffe9a3',4)})};
P.torch=function(x,y,a,k){return this.move(x,y,k||1,a,function(){this.rect(-120,-17,78,34,'#5d6b86',7).poly([-42,-17,-8,-32,-8,32,-42,17],'#8291ae').rect(-10,-33,10,66,'#ffe9a3',4).rect(-96,-22,20,8,'#e0524a',3)})};
P.card=function(x,y,w,h,o){o=o||{};return this.rect(x,y,w,h,o.f||'rgba(8,18,40,.82)',o.r||22,o.c||'rgba(150,185,240,.35)',o.w||3)};

/* mirror sums: u = distance of the object, f = focal length (both plain numbers), kind 1 concave, -1 convex. v above 0 = in front */
C9.mir=function(u,f,kind){var F=f*kind,v=Math.abs(u-F)<1e-6?Infinity:u*F/(u-F);return {v:v,m:-v/u}};
/* the whole bench: axis, mirror, C F P, object, rays and image. b:{x,y,f,h,kind,u}; o: r1 r2 (0..1 rays), im (0..1 image), obj 'candle'|'arrow' */
P.bench=function(b,o){o=o||{};var x=b.x,y=b.y,f=b.f,R=2*f,k=b.kind||1,u=b.u,ob=b.h||90,t=o.t||0,q=u?C9.mir(u,f,k):null,me=this,half=b.half||230;
  this.line([40,y,W-30,y],'rgba(200,218,250,.45)',3);this.dome(x,y,R,half,k);
  this.dot(x-f*k,y,'F',C.gold).dot(x-R*k,y,'C',C.gold).dot(x,y,'P',C.gold,52);if(!u)return q;
  var OX=x-u,OY=y-ob,mx=function(yy){return x-k*(R-Math.sqrt(Math.max(0,R*R-(yy-y)*(yy-y))))},inf=!isFinite(q.v),IX=inf?0:x-q.v,IY=inf?0:y-q.m*ob,M1=[mx(OY),OY],M2=[x,y];
  function back(M,p,c){var dx,dy,far=[];if(inf){dx=-1;dy=ob/f*1;if(M===M2){dy=ob/u}}else if(q.v>0){dx=IX-M[0];dy=IY-M[1]}else{dx=M[0]-IX;dy=M[1]-IY}
    var s=Math.max(1.12*(q.v>0&&!inf?1:0),q.v>0&&!inf?Math.min(2.2,1.12+120/Math.hypot(dx,dy)):0)||((M[0]-30)/Math.abs(dx||1));far=[M[0]+dx*s,M[1]+dy*s];me.ray([M[0],M[1],far[0],far[1]],p,c||C.out,{at:inf||q.v<0?.4:.5});
    if((inf===false)&&q.v<0&&p>.3)me.al((p-.3)/.5,function(){me.ray([M[0],M[1],IX,IY],1,C.out,{d:1,w:4})})}
  var g=this.g;g.save();g.beginPath();g.rect(0,0,W,H);g.clip();
  if(o.r1>0){this.ray([OX,OY,M1[0],M1[1]],cl(o.r1*2));if(o.r1>.5)back(M1,cl(o.r1*2-1))}
  if(o.r2>0){this.ray([OX,OY,M2[0],M2[1]],cl(o.r2*2));if(o.r2>.5)back(M2,cl(o.r2*2-1))}
  if(o.im>0&&!inf)this.al(o.im,function(){if(o.obj==='arrow')me.arrow(IX,y,IX,IY,C.img,9);else me.candle(IX,y,q.m*ob/.98,t,{img:1,noglow:Math.abs(q.m)>4,sx:1})});g.restore();
  if(o.obj==='arrow')this.arrow(OX,y,OX,OY,C.ok,9);else this.candle(OX,y,ob/.98,t);return q};
/* light at a flat surface between two media. n1 above or below; i in degrees from the normal. Gives r or null when it is totally reflected */
C9.snell=function(i,n1,n2){var s=Math.sin(i*D)*n1/n2;return Math.abs(s)>1?null:Math.asin(s)/D};

/* ---------- the film player ---------- */
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function shown(s){return s.replace(/\{([^|}]*)\|[^}]*\}/g,'$1')}
C9.say=function(s){return s.replace(/\{[^|}]*\|([^}]*)\}/g,'$1')};C9.shown=shown;
C9.frame=function(st,ch,T,tm,clk){var k=0;while(k+1<ch.say.length&&T>=tm[k+1])k++;st.begin(ch.bg);
  ch.d(st,{t:T,k:k,c:clk,at:function(a,dt,len){return ez((T-tm[a]-(dt||0))/(len||.9))},li:function(a,dt,len){return cl((T-tm[a]-(dt||0))/(len||.9))},sp:function(a){return cl((T-tm[a])/((tm[a+1]||tm[a]+4)-tm[a]))},s:function(a,dt){return T-tm[a]-(dt||0)},is:function(a,b){return k>=a&&k<=(b===undefined?a:b)}})};
/* one still picture of a film, for plans and lists */
C9.still=function(cv,id,c,k,p){var F=C9.films[id],ch=F.ch[c],tm=C9.times(id,c),s=new Stage(cv).fit(1.5);C9.frame(s,ch,lp(tm[k],tm[k+1],p===undefined?.95:p),tm,1.3)};
C9.vt={};
C9.times=function(id,c){var v=C9.vt[id]&&C9.vt[id]['f'+(c+1)];if(v)return v;var t=.4,o=[];C9.films[id].ch[c].say.forEach(function(s){o.push(t);t+=1.1+C9.say(s).split(/\s+/).length*.42});o.push(t);return o};
/* text for the page: 1/f and -v/u become stacked fractions; units such as m/s stay in one line */
C9.fx=function(s){return esc(s).replace(/ × /g,'\u00a0×\u00a0').replace(/(−?)([0-9]{1,3}|[a-zμ]′?|km)\/([0-9]{1,3}|[a-z]′?)(?![0-9a-z(])([.,?]?)/g,function(m,g,a,b,z){var f='<span class="fr"><span>'+g+a+'</span><span>'+b+'</span></span>';return a==='m'||a==='km'?m:z?'<span style="white-space:nowrap">'+f+z+'</span>':f})};
C9.mountFilm=function(host,id,opt){opt=opt||{};var F=C9.films[id],N=F.ch.length,c=0,t=0,on=false,clk=0,last=0,asked=false,mode='ready',au=new Audio(),vOK={},still=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,gap=0,av=0,q15=1.5,seen=opt.seen||{},sp=1,mute=false,dead=false,cap=-1;
  try{mute=localStorage.getItem('c9mute')==='1';sp=+(localStorage.getItem('c9speed')||1)||1}catch(e){}
  host.innerHTML='<div class="cf"><div class="cf-top"><b class="cf-no"></b><span class="cf-t"></span></div><div class="cf-stage"><canvas class="cf-cv" role="img"></canvas><button type="button" class="cf-big" aria-label="Play the film"><span>\u25B6</span></button><div class="cf-ask" hidden></div></div><p class="cf-cap" aria-live="off"></p><div class="cf-bar" role="group" aria-label="Parts of the film"></div>'
   +'<div class="cf-ctl"><button type="button" data-f="back" aria-label="Previous sentence">\u23EA<span>Back</span></button><button type="button" data-f="play" class="cf-main"></button><button type="button" data-f="fwd" aria-label="Next sentence">\u23E9<span>Next</span></button><button type="button" data-f="voice"></button><button type="button" data-f="speed"></button><button type="button" data-f="full">Full screen</button></div><p class="cf-tip">For a bigger picture, tap Full screen and turn the phone.</p></div>';
  var B=host.firstChild,$=function(s){return B.querySelector(s)},S=new Stage($('canvas')),Q=$('.cf-ask');
  $('.cf-bar').innerHTML=F.ch.map(function(h,i){return '<button type="button" data-c="'+i+'" title="'+esc((i+1)+'. '+h.t)+'" aria-label="Part '+(i+1)+': '+esc(h.t)+'"><i></i><em>'+(i+1)+'</em></button>'}).join('');
  function tm(){return C9.times(id,c)}
  function end(){var a=tm();return a[a.length-1]}
  function url(k){return '/books/c9/voice/'+id+'-f'+(k+1)+'.mp3?'+((C9.vt[id]||{}).v||'')}
  function hasA(){return !!(C9.vt[id]&&C9.vt[id]['f'+(c+1)])}
  /* each part's voice is loaded whole, so that Back, Next and the bar work on every server */
  var bl={},sq=0;
  function blob(k){return bl[k]||(bl[k]=fetch(url(k)).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){return bl[k].u=URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}))}).catch(function(e){delete bl[k];throw e}))}
  function src(){if(hasA())blob(c).catch(function(){})}
  function speak(){var n=++sq,k=c,q;vOK={w:1};function go2(u){if(n!==sq||!on)return;if(au.dataset.u!==u){au.dataset.u=u;au.src=u}au.playbackRate=sp;au.muted=mute;try{au.currentTime=t}catch(e){}
      (au.play()||Promise.resolve()).then(function(){if(n!==sq)return;if(!on)return au.pause();if(Math.abs(au.currentTime-t)>.5)try{au.currentTime=t}catch(e){}vOK={on:1};if(C9.vt[id]['f'+(k+2)])blob(k+1).catch(function(){})},function(){if(n===sq)vOK={}})}
    if(bl[k]&&bl[k].u)return go2(bl[k].u);setTimeout(function(){if(n===sq&&vOK.w)vOK={}},5000);   /* slow internet: the film goes on, and the voice joins it */
    blob(k).then(go2,function(){if(n===sq)vOK={}})}
  function labels(){B.classList.toggle('asking',mode==='ask');$('.cf-no').textContent=(c+1)+' of '+N;$('.cf-t').textContent=F.ch[c].t;$('[data-f=play]').textContent=mode==='ask'?'Go on':on?'\u275A\u275A Pause':'\u25B6 Play';$('[data-f=voice]').textContent=mute?'\uD83D\uDD07 Voice off':'\uD83D\uDD0A Voice on';$('[data-f=voice]').setAttribute('aria-pressed',String(!mute));$('[data-f=speed]').textContent='Speed '+sp+'\u00D7';$('.cf-big').hidden=on||mode==='ask';
    B.querySelectorAll('.cf-bar button').forEach(function(b,i){b.classList.toggle('now',i===c);b.classList.toggle('seen',!!seen[i])})}
  function play(){if(mode==='ask')return go(c+1,true);if(t>=end()-.05){if(c===N-1){go(0,true);return}}on=true;mode='play';if(hasA())speak();else vOK={};labels()}
  function pause(){on=false;sq++;au.pause();vOK={};labels()}
  function go(k,run){sq++;au.pause();vOK={};c=Math.max(0,Math.min(N-1,k));t=0;cap=-1;mode='ready';Q.hidden=true;on=false;src();if(opt.onpart)opt.onpart(c);if(run)play();else labels();draw()}
  function seek(x){t=Math.max(0,Math.min(end(),x));cap=-1;if(mode==='ask'){mode='ready';Q.hidden=true}if(hasA()&&on)speak();draw();labels()}
  function ask(){var q=F.ch[c].q;on=false;sq++;au.pause();vOK={};seen[c]=1;if(opt.onseen)opt.onseen(c,N);if(!q){if(c<N-1)return go(c+1,true);mode='done';labels();if(opt.ondone)opt.ondone();return}
    mode='ask';Q.hidden=false;Q.innerHTML='<div class="cf-q"><small>Stop and think</small><h3>'+C9.fx(q.q)+'</h3><div class="cf-o">'+q.o.map(function(o,i){return '<button type="button" data-o="'+i+'">'+C9.fx(o)+'</button>'}).join('')+'</div><p class="cf-w" hidden></p><button type="button" class="cf-go" data-go hidden>'+(c<N-1?'Go on \u25B6':'Finish')+'</button></div>';labels()}
  function answer(i){var q=F.ch[c].q,bs=Q.querySelectorAll('[data-o]');if(bs[q.a].classList.contains('yes'))return;var right=i===q.a;bs[i].classList.add(right?'yes':'nope');if(!Q.dataset.f)Q.dataset.f='1';if(opt.onans&&!Q.dataset['c'+c]){Q.dataset['c'+c]='1';opt.onans(c,right)}
    var w=Q.querySelector('.cf-w');w.hidden=false;if(right){w.innerHTML='<b>Yes!</b> '+C9.fx(q.w);Q.querySelector('[data-go]').hidden=false;bs.forEach(function(b){b.disabled=true})}else{w.innerHTML='<b>Not this one.</b> Think again and choose another.';bs[i].disabled=true}}
  function draw(){S.fit(q15);var T=still?Math.min(t+1.2,end()):t,a=tm(),k=0;C9.frame(S,F.ch[c],T,a,still?0:clk);while(k+1<F.ch[c].say.length&&t>=a[k+1])k++;if(cap!==k){cap=k;$('.cf-cap').innerHTML=C9.fx(shown(F.ch[c].say[k]));S.cv.setAttribute('aria-label',shown(F.ch[c].say[k]))}
    B.querySelectorAll('.cf-bar button i').forEach(function(e,i){e.style.width=(i<c||seen[i]&&i!==c?100:i>c?0:100*cl(t/end()))+'%'})}
  function tick(now){if(dead)return;requestAnimationFrame(tick);if(!B.isConnected){dead=true;au.pause();return}if(now-last<gap)return;var dt=Math.min(.12,(now-last)/1000||0);last=now;if(!B.offsetWidth){if(on)pause();return}clk+=dt;
    if(on){if(vOK.on&&!au.paused)t=Math.max(t,au.currentTime);else if(!vOK.w)t+=dt*sp;if(t>=end()||(vOK.on&&au.ended)){t=end();draw();return ask()}}
    if(!on&&still)return;var z=performance.now();draw();av=av*.9+(performance.now()-z)*.1;gap=on?Math.min(60,av*1.6):Math.max(33,Math.min(90,av*2));q15=av>16?1:av<8?1.5:q15}
  B.addEventListener('click',function(e){var b=e.target.closest('button');if(!b){if(e.target===S.cv)on?pause():play();return}
    if(b.dataset.c!==undefined)return go(+b.dataset.c,true);if(b.dataset.o!==undefined)return answer(+b.dataset.o);if(b.hasAttribute('data-go')){if(c<N-1)return go(c+1,true);Q.hidden=true;mode='done';labels();if(opt.ondone)opt.ondone();return}
    if(b.classList.contains('cf-big'))return play();var a=tm(),k=0,d=b.dataset.f;while(k+1<F.ch[c].say.length&&t>=a[k+1]-.05)k++;
    if(d==='play')on?pause():play();else if(d==='back'){if(t-a[k]<1.2&&k===0&&c>0)go(c-1,on);else seek(t-a[k]<1.2&&k>0?a[k-1]:a[k])}else if(d==='fwd'){if(mode==='ask')go(c+1,true);else if(k+1<F.ch[c].say.length)seek(a[k+1]);else{t=end();draw();ask()}}
    else if(d==='voice'){mute=!mute;au.muted=mute;try{localStorage.setItem('c9mute',mute?'1':'0')}catch(x){}labels()}
    else if(d==='speed'){sp=sp===1?1.25:sp===1.25?.8:1;au.playbackRate=sp;try{localStorage.setItem('c9speed',sp)}catch(x){}labels()}
    else if(d==='full'){if(document.fullscreenElement)document.exitFullscreen();else{B.classList.toggle('cf-full');if(B.classList.contains('cf-full')&&B.requestFullscreen)B.requestFullscreen().then(function(){try{screen.orientation.lock('landscape').catch(function(){})}catch(x){}},function(){})}b.textContent=B.classList.contains('cf-full')?'Close full screen':'Full screen'}});
  document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&B.isConnected){B.classList.remove('cf-full');$('[data-f=full]').textContent='Full screen'}});
  document.addEventListener('keydown',function(e){if(dead||!B.offsetWidth||e.ctrlKey||e.altKey||e.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test((e.target||{}).tagName||''))return;if(e.key===' '&&!(e.target.closest&&e.target.closest('button'))){e.preventDefault();on?pause():play()}else if(e.key==='ArrowRight'){e.preventDefault();$('[data-f=fwd]').click()}else if(e.key==='ArrowLeft'){e.preventDefault();$('[data-f=back]').click()}});
  document.addEventListener('visibilitychange',function(){if(document.hidden&&on)pause()});
  labels();src();draw();requestAnimationFrame(tick);
  return {go:go,play:play,pause:pause,seek:function(k,x){if(k!==c)go(k,false);seek(x)},state:function(){return {c:c,t:t,on:on,mode:mode,voice:!!vOK.on,end:end(),ms:av}},stop:function(){dead=true;au.pause()}}};
})();
