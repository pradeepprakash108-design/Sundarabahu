/* Drawing kit for the short films (all Class 9 lessons except Light). Needs film.js.
   C9.short('u01',[part,part,...]); a part is a list with one drawing for each line of the voice: function(s,q){...}, or 0 = the drawing before goes on.
   q.w('word',len,dt) grows from 0 to 1 when that word is spoken ('word#2' = second time); q.n('word') seconds since the word; q.a(dt,len) from the start of the drawing;
   q.l(j) from line j of this drawing; q.t seconds; q.c clock; q.k line. */
(function(){'use strict';
var C9=window.C9,C=C9.C,U=C9.u,cl=U.cl,ez=U.ez,lp=U.lp,D=U.D,PI=Math.PI,P=C9.Stage.prototype,sin=Math.sin,cos=Math.cos;
C.org='#ff9d4d';C.pur='#b79bff';C.grn='#7fe3a6';C.red='#ff6b5e';C.cy='#6fd0ff';C.yel='#ffd23f';C.pk='#ff9fbd';C.met='#b9c6dc';C.wood='#9a683f';C.sk='#c98d62';
C9.rnd=function(i){var v=sin(i*12.9898+4.1)*43758.545;return v-Math.floor(v)};
C9.words=C9.words||{};C9.pk=C9.pk||{};C9.data=C9.data||{};
var im={};
C9.addPics=function(o){for(var k in o)C9.pk[k]=o[k]};
function img(n){var m=im[n];if(m)return m.c;if(!C9.pk[n]){if(C9.strict)throw Error('no picture '+n);return null}m=im[n]={c:null};var i=new Image(),v=C9.pk[n];i.onload=function(){var c=document.createElement('canvas');c.width=c.height=360;c.getContext('2d').drawImage(i,0,0,360,360);m.c=c};i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="360" height="360" viewBox="0 0 '+v[0]+' '+v[0]+'">'+v[1]+'</svg>');return null}
C9.warm=function(id){(C9.pl||{})[id]&&C9.pl[id].forEach(img)};
C9.picsReady=function(){return Object.keys(im).every(function(k){return im[k].c})};
/* picture from the free set, centre x,y, size z. o: a strength, r turn, f mirrored */
P.pic=function(n,x,y,z,o){o=o||{};var c=img(n),g=this.g,a=o.a===undefined?1:cl(o.a);if(!c||a<=.004)return this;g.save();g.globalAlpha*=a;g.translate(x,y);if(o.r)g.rotate(o.r);if(o.f)g.scale(-1,1);if(o.k)g.scale(o.k[0],o.k[1]);g.drawImage(c,-z/2,-z/2,z,z);g.restore();return this};
P.T=function(x,y,t,z,c,a,al){return this.al(a===undefined?1:a,function(){this.txt(x,y,t,z||44,c||C.wh,al||'c')})};
P.tg=function(x,y,t,a,c,z,al){return this.al(a===undefined?1:a,function(){this.txt(x,y,t,z||46,c||C.wh,al||'c',{b:1})})};
P.cd=function(x,y,w,h,a,o,fn){o=o||{};return this.al(a===undefined?1:a,function(){this.card(x,y,w,h,o);if(fn)fn.call(this,this)})};
/* a formula on a card; 'a¦b' is a stacked fraction */
P.sw=function(L,z){var me=this;return L.reduce(function(t,x){var q=String(x).split('¦');return t+(q[1]?Math.max(me.tw(q[0],z*.86),me.tw(q[1],z*.86))+z*.26:me.tw(q[0].replace(/[_^{}]/g,''),z))+z*.34},0)};
P.eq=function(x,y,L,a,z,c){z=z||60;return this.al(a===undefined?1:a,function(){var f=L.some(function(t){return String(t).indexOf('¦')>0}),w=this.sw(L,z)+z*.9,h=z*(f?2.5:1.6);this.card(x-w/2,y-h/2,w,h,{f:'rgba(6,14,32,.86)',c:c||C.yel,r:18}).sum(x,y,L,z,c||C.yel)})};
/* a measured length: arrows at both ends */
P.dim=function(x1,y1,x2,y2,t,a,c,z,o){o=o||{};a=a===undefined?1:a;if(a<=0)return this;c=c||C.yel;var mx=(x1+x2)/2,my=(y1+y2)/2,X1=lp(mx,x1,a),X2=lp(mx,x2,a),Y1=lp(my,y1,a),Y2=lp(my,y2,a),an=Math.atan2(y2-y1,x2-x1);this.line([X1,Y1,X2,Y2],c,5);if(Math.hypot(X2-X1,Y2-Y1)>50)this.head(X1+cos(an)*14,Y1+sin(an)*14,an+PI,c,18).head(X2-cos(an)*14,Y2-sin(an)*14,an,c,18);if(t)this.tg(mx+(o.dx||0),my+(o.dy===undefined?-26:o.dy),t,a,c,z||44);return this};
P.ruler=function(x,y,cm,n,o){o=o||{};var i,j,h=o.h||96;this.rect(x-14,y,cm*n+28,h,'#f3d58b',8,'#c79a3e',3);for(i=0;i<=n;i++){this.line([x+i*cm,y,x+i*cm,y+34],'#4a3310',4);this.txt(x+i*cm,y+72,(o.from||0)+i,Math.min(36,cm*.5),'#4a3310','c',{flat:1});if(o.mm&&i<n)for(j=1;j<10;j++)this.line([x+(i+j/10)*cm,y,x+(i+j/10)*cm,y+(j===5?26:17)],'#4a3310',2.4)}return this};
P.ground=function(y,c,c2){this.rect(-5,y,1610,905-y,c||'#3c6e47');return this.line([-5,y,1605,y],c2||'#7fc08d',6)};
P.sky=function(a,b,h){var g=this.g,q=g.createLinearGradient(0,0,0,h||900);q.addColorStop(0,a||'#5fb4ea');q.addColorStop(1,b||'#d6f0ff');g.fillStyle=q;g.fillRect(0,0,1600,h||900);return this};
P.table=function(x,y,w,o){o=o||{};return this.rect(x,y,w,26,C.wood,8).rect(x+30,y+26,24,o.h||190,'#7a5030').rect(x+w-54,y+26,24,o.h||190,'#7a5030')};
/* glass vessel with liquid. x,y = middle of the bottom */
P.beaker=function(x,y,w,h,lv,c,o){o=o||{};var t=h*lv;if(lv>0)this.rect(x-w/2+6,y-t,w-12,t-6,c||'rgba(80,170,240,.65)',[0,0,14,14]).line([x-w/2+8,y-t,x+w/2-8,y-t],'rgba(255,255,255,.7)',4);if(o.in)o.in.call(this,this);return this.svg('M'+(x-w/2-10)+','+(y-h)+' L'+(x-w/2)+','+(y-h+12)+' L'+(x-w/2)+','+(y-16)+' Q'+(x-w/2)+','+y+' '+(x-w/2+16)+','+y+' L'+(x+w/2-16)+','+y+' Q'+(x+w/2)+','+y+' '+(x+w/2)+','+(y-16)+' L'+(x+w/2)+','+(y-h+12)+' L'+(x+w/2+10)+','+(y-h),0,'#dff1ff',6)};
P.flask=function(x,y,k,lv,c){return this.move(x,y,k,0,function(){if(lv>0){var h=170*lv,w=110-h*.5;this.svg('M-104,0 L104,0 L'+w+','+(-h)+' L'+(-w)+','+(-h)+'Z',c||'rgba(80,170,240,.65)')}this.svg('M-26,-260 L-26,-180 L-112,-14 Q-116,2 -98,2 L98,2 Q116,2 112,-14 L26,-180 L26,-260 M-36,-262 L36,-262',0,'#dff1ff',6)})};
P.flame=function(x,y,k,t){var f=sin(t*11)*4+sin(t*27)*2;return this.move(x,y,k,0,function(){this.glow(0,-40,90,'rgba(255,170,60,.5)').svg('M0,-110 C'+(16+f)+',-70 34,-50 26,-18 C20,4 -20,4 -26,-18 C-34,-50 '+(-16+f)+',-70 0,-110Z','#ff9d3a').svg('M0,-66 C10,-44 16,-30 12,-12 C8,2 -8,2 -12,-12 C-16,-30 -10,-44 0,-66Z','#ffe48a')})};
P.thermo=function(x,y,h,v,c){return this.rect(x-17,y-h,34,h,'#eef5ff',17,'#8fa5c8',4).circ(x,y+18,34,c||C.red,'#8fa5c8',4).rect(x-8,y-h*v,16,h*v+14,c||C.red,8)};
/* many small balls in a box; fn(i,x,y) may move them. md: 'gas' | 'liquid' | 'solid' */
P.balls=function(x,y,w,h,n,r,c,t,o){o=o||{};for(var i=0;i<n;i++){var a=C9.rnd(i),b=C9.rnd(i+77),X,Y,v=o.v===undefined?1:o.v;if(o.solid){var m=o.solid,rw=Math.floor(i/m);X=x+r+(i%m)*r*2.08+(rw%2)*r*.0+sin(t*14+i*2)*2.4*v;Y=y+h-r-rw*r*2.08+cos(t*15+i*3)*2.4*v}else{X=x+r+(w-2*r)*(.5-.5*cos(PI*((a*2+t*.11*v*(1+b))%2)));Y=y+r+(h-2*r)*(.5-.5*cos(PI*((b*2+t*.09*v*(1+a))%2)))}if(o.f)o.f.call(this,i,X,Y);else this.circ(X,Y,r,typeof c==='function'?c(i):c)}return this};
/* a wave line; o: ph phase, d damping */
P.wave=function(x1,y,x2,A,L,ph,c,w,p){for(var a=[],x=x1,e=lp(x1,x2,p===undefined?1:p);x<=e;x+=6)a.push(x,y-A*sin((x-x1)/L*2*PI-(ph||0)));if(a.length>3)this.line(a,c||C.cy,w||7);return this};
/* axes; fn(px,py) gives stage points. o: xl, yl labels, nx, ny ticks */
P.axes=function(x,y,w,h,o){o=o||{};var a=o.a===undefined?1:o.a;this.arrow(x,y,x+w*a,y,C.wh,6).arrow(x,y,x,y-h*a,C.wh,6);if(o.xl)this.T(x+w,y+58,o.xl,40,C.dim,a,'r');if(o.yl)this.T(x+10,y-h-22,o.yl,40,C.dim,a,'c');return function(u,v){return [x+u*w,y-v*h]}};
P.curve=function(f,p,c,w,fn){p=cl(p);if(p<=0)return this;for(var a=[],i=0;i<=40*p;i++){var u=i/40;var q=f(u,fn(u));a.push(q[0],q[1])}if(a.length>3)this.line(a,c||C.yel,w||8);return this};
/* electric parts */
P.cell=function(x,y,a,o){o=o||{};return this.move(x,y,o.k||1,a||0,function(){this.line([-60,0,-12,0],C.wh,6).line([12,0,60,0],C.wh,6).line([-12,-46,-12,46],C.red,7).line([12,-24,12,24],C.cy,12).txt(-34,-34,'+',46,C.red).txt(36,-30,'−',46,C.cy)})};
P.bulb=function(x,y,k,on,t){return this.move(x,y,k,0,function(){if(on>0)this.glow(0,-52,170*(.9+.1*on),'rgba(255,215,90,.75)',on);this.circ(0,-52,48,on>.4?'#ffe88f':'#dfe9f7','#8fa5c8',4).rect(-20,-10,40,34,'#9fb0cc',6).line([-18,2,18,2],'#6b7c9c',4).line([-18,13,18,13],'#6b7c9c',4).line([-14,-10,-14,-44,-6,-58,0,-44,6,-58,14,-44,14,-10],on>.4?'#d9731a':'#7a6a5a',4)})};
P.meter=function(x,y,r,v,t,o){o=o||{};this.circ(x,y,r,'#f6f9ff','#8fa5c8',7);var a=(-90+cl(v===undefined?.5:v)*100-50)*D;for(var i=0;i<=8;i++){var b=(-140+i*12.5)*D;this.line([x+cos(b)*r*.78,y+sin(b)*r*.78,x+cos(b)*r*.9,y+sin(b)*r*.9],'#33425e',4)}this.line([x,y+r*.15,x+cos(a)*r*.72,y+r*.15+sin(a)*r*.72],C.red,6).circ(x,y+r*.15,8,'#33425e');if(t)this.txt(x,y+r*.72,t,r*.52,'#26334d','c',{flat:1,w:800});return this};
P.res=function(x,y,w,c,lab){this.line([x-w/2-50,y,x-w/2,y],C.wh,6).line([x+w/2,y,x+w/2+50,y],C.wh,6);for(var a=[x-w/2,y],i=0;i<8;i++)a.push(x-w/2+(i+.5)*w/8,y+(i%2?22:-22));a.push(x+w/2,y);this.line(a,c||C.org,7);if(lab)this.T(x,y-44,lab,46,c||C.org);return this};
/* small charges moving along a closed path (list of points). n balls */
P.flow=function(p,n,t,c,r,o){o=o||{};var L=[0],i;for(i=2;i<p.length;i+=2)L.push(L[L.length-1]+Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]));var T=L[L.length-1];for(var k=0;k<n;k++){var d=((k/n+t)%1+1)%1*T;for(i=1;i<L.length-1&&L[i]<d;i++);var u=(d-L[i-1])/(L[i]-L[i-1]||1),X=lp(p[2*i-2],p[2*i],u),Y=lp(p[2*i-1],p[2*i+1],u);this.circ(X,Y,r||11,c||C.cy);if(o.s)this.txt(X,Y+(r||11)*.62,o.s,(r||11)*1.9,'#0a1428','c',{flat:1,w:800})}return this};
P.chg=function(x,y,r,s,o){return this.circ(x,y,r,s==='+'?C.red:s==='-'?'#4c9df0':'#9fb0cc','rgba(255,255,255,.7)',Math.max(2,r*.1)).txt(x,y+r*.42,s==='-'?'−':s,r*1.25,'#fff','c',{flat:1,w:800})};
P.mag=function(x,y,w,h,o){o=o||{};return this.move(x,y,1,o.r||0,function(){this.rect(-w/2,-h/2,w/2,h,o.f?'#4c86d9':'#e2574a',[8,0,0,8]).rect(0,-h/2,w/2,h,o.f?'#e2574a':'#4c86d9',[0,8,8,0]);var z=Math.min(h*.62,w*.3);this.txt(-w*.3,z*.34,o.f?'S':'N',z,'#fff','c',{flat:1,w:800}).txt(w*.3,z*.34,o.f?'N':'S',z,'#fff','c',{flat:1,w:800})})};
/* needle: a = angle of its north end, degrees, 0 = right, clockwise */
P.comp=function(x,y,r,a){this.circ(x,y,r,'#f6f1e3','#b08a48',r*.12);return this.move(x,y,r/60,a*D,function(){this.poly([48,0,0,-12,0,12],'#e2574a').poly([-48,0,0,-12,0,12],'#5c7aa8').circ(0,0,5,'#33302a')})};
/* coil seen from the side: n turns between x1 and x2 */
P.coil=function(x1,x2,y,h,n,c,w,o){o=o||{};var d=(x2-x1)/n,g=this.g,i;for(i=0;i<n;i++){g.beginPath();g.ellipse(x1+d*(i+.5),y,d*.42,h/2,0,PI*.5,PI*1.5);g.strokeStyle='rgba(180,110,50,.55)';g.lineWidth=w||9;g.stroke()}if(o.in)o.in.call(this,this);for(i=0;i<n;i++){g.beginPath();g.ellipse(x1+d*(i+.5),y,d*.42,h/2,0,-PI*.5,PI*.5);g.strokeStyle=c||'#f0a050';g.lineWidth=w||9;g.stroke();if(i<n-1)this.line([x1+d*(i+.5),y+h/2,x1+d*(i+1.5),y-h/2+1],'rgba(180,110,50,.0)',1)}return this};
/* atom: sh = electrons in each shell. o: nu label, t turn, r0, dr, a = strength of each shell */
P.atom=function(x,y,sh,o){o=o||{};var r0=o.r0||70,dr=o.dr||44,t=o.t||0,me=this;sh.forEach(function(n,i){var r=r0+i*dr;me.al(o.a?o.a(i):1,function(){me.circ(x,y,r,0,o.rc||'rgba(160,190,240,.6)',3);for(var k=0;k<n;k++){var a=k/n*2*PI+(o.ph?o.ph[i]:t*(i%2?-.5:.6)+i*.5);if(o.skip&&o.skip(i,k))continue;me.circ(x+cos(a)*r,y+sin(a)*r,o.er||12,(o.ec&&o.ec(i,k))||C.cy)}})});return this.circ(x,y,o.nr||38,o.nc||'#e2574a').txt(x,y+(o.nz||36)*.36,o.nu||'+',o.nz||36,'#fff','c',{flat:1,w:800})};
/* element card */
P.ec=function(x,y,k,sym,no,name,c,o){o=o||{};return this.move(x,y,k,0,function(){this.rect(-70,-86,140,172,o.f||'#fffaf0',14,c||C.yel,6);if(no!==undefined)this.txt(-56,-46,no,32,'#4a4038','l',{flat:1});this.txt(0,26,sym,74,o.tc||'#2b1a17','c',{flat:1,w:800});if(name)this.txt(0,68,name,o.nz||26,'#4a4038','c',{flat:1})})};
/* molecule: atoms [x,y,symbol,colour,r], bonds [a,b,n] */
P.mol=function(x,y,k,A,B,o){o=o||{};return this.move(x,y,k,o.r||0,function(){var me=this;(B||[]).forEach(function(b){var p=A[b[0]],q=A[b[1]],n=b[2]||1,L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=-(q[1]-p[1])/L,v=(q[0]-p[0])/L;for(var i=0;i<n;i++){var d=(i-(n-1)/2)*18;me.line([p[0]+u*d,p[1]+v*d,q[0]+u*d,q[1]+v*d],o.bc||'#dbe6fb',b[3]||9)}});A.forEach(function(a){var r=a[4]||(a[2]==='H'?26:38);me.circ(a[0],a[1],r,a[3]||AT[a[2]]||'#9fb0cc','rgba(255,255,255,.35)',3);if(a[2])me.txt(a[0],a[1]+r*.4,a[2],r*1.15,a[2]==='H'||a[2]==='S'?'#26334d':'#fff','c',{flat:1,w:800})})})};
var AT=C9.AT={H:'#f4f8ff',C:'#4a5470',O:'#e2574a',N:'#4c7fe0',Cl:'#4fae6a',Na:'#9b7be0',S:'#ffd23f'};
P.leaf=function(x,y,k,r,c){return this.move(x,y,k,r||0,function(){this.svg('M0,0 C40,-70 130,-80 200,0 C130,80 40,70 0,0Z',c||'#4fae6a','#2f7f49',5).line([-30,0,180,0],'#2f7f49',6);for(var i=0;i<4;i++)this.line([40+i*34,0,66+i*34,-30+i*3],'#2f7f49',4).line([40+i*34,0,66+i*34,30-i*3],'#2f7f49',4)})};
/* plant cell with wall, or animal cell */
P.cellp=function(x,y,w,h,f,c,o){o=o||{};this.rect(x-w/2,y-h/2,w,h,f||'#bfe6a8',o.r===undefined?14:o.r,c||'#4f9a55',o.lw||7);if(!o.nn)this.circ(x+(o.nx||0),y+(o.ny||0),o.nr||Math.min(w,h)*.16,o.nc||'#7a5bb8');return this};
P.drop=function(x,y,k,c){return this.move(x,y,k,0,function(){this.svg('M0,-40 C16,-14 26,0 26,16 C26,32 14,42 0,42 C-14,42 -26,32 -26,16 C-26,0 -16,-14 0,-40Z',c||'#4ea3e8').ell(-9,18,5,10,'rgba(255,255,255,.6)')})};
P.tick=function(x,y,k,a){return this.al(a===undefined?1:a,function(){this.circ(x,y,34*k,'#2f8a4f').line([x-15*k,y+1*k,x-4*k,y+13*k,x+17*k,y-13*k],'#fff',8*k)})};
P.crs=function(x,y,k,a){return this.al(a===undefined?1:a,function(){this.circ(x,y,34*k,'#c0392b').line([x-13*k,y-13*k,x+13*k,y+13*k],'#fff',8*k).line([x+13*k,y-13*k,x-13*k,y+13*k],'#fff',8*k)})};
/* a row of cards that come one by one. L: [picture or function, words, colour]; as: strengths */
P.row=function(L,y,o){o=o||{};var n=L.length,w=o.w||Math.min(340,1480/n-24),h=o.h||360,g=o.g||24,x0=800-(n*w+(n-1)*g)/2,me=this;L.forEach(function(q,i){var a=o.a?.25+.75*o.a(i):1;me.al(a,function(){var x=x0+i*(w+g);me.card(x,y,w,h,{c:q[2]||undefined});if(typeof q[0]==='function')me.move(x+w/2,y+h*.42,1,0,function(){q[0].call(me,me)});else if(q[0])me.pic(q[0],x+w/2,y+h*.42,Math.min(w*.72,h*.62));me.txt(x+w/2,y+h-34,q[1],o.z||40,q[2]||C.wh)})});return this};
P.star=function(x,y,r,c){for(var p=[],i=0;i<10;i++){var a=-PI/2+i*PI/5,R=i%2?r*.45:r;p.push(x+cos(a)*R,y+sin(a)*R)}return this.poly(p,c||'#fff')};
P.stars=function(n,t,h){for(var i=0;i<n;i++){var x=((sin(i*12.9898)*43758.545)%1+1)%1*1600,y=((sin(i*78.233)*12543.85)%1+1)%1*(h||900),r=1.5+(i*37%5)*.7;this.al(.45+.5*Math.abs(sin((t||0)*.8+i*1.7)),function(){this.circ(x,y,r,'#fff')})}return this};
P.earth=function(x,y,r,t){this.glow(x,y,r*1.5,'rgba(80,160,255,.35)').circ(x,y,r,'#2b73c9');var g=this.g;g.save();g.beginPath();g.arc(x,y,r,0,PI*2);g.clip();for(var i=0;i<5;i++){var q=((i*.27+(t||0)*.03)%1.1)*2.6*r-1.3*r;this.ell(x+q,y+(i%2?-.35:.25)*r,r*.3,r*.4,'#4fae6a',0,0,.4)}g.restore();return this};
/* a person made of simple lines, for diagrams */
P.txs=function(x,y,L,z,c,a,o){o=o||{};var me=this;L.forEach(function(t,i){me.T(x,y+i*(o.h||z*1.45),t,z,(c&&c.pop?c[i]:c),a?a(i):1,o.al||'l')});return this};

/* ---------- the lines of the voice and the clock of the words ---------- */
function wt(id,c,tm,j,f){var v=C9.vt[id],b=v&&v['b'+(c+1)],p=[0,tm[j]],i;b=b?b[j]:[[1,tm[j+1]-1]];for(i=0;i<b.length;i++){if(f<=b[i][0])return lp(p[1],b[i][1],(f-p[0])/((b[i][0]-p[0])||1));p=b[i]}return p[1]}
function Q(id,c,say,sc,i,T,clk,tm){var e=i+1;while(e<say.length&&!sc[e])e++;this.id=id;this.p=c;this.y=say;this.i=i;this.e=e;this.T=T;this.tm=tm;this.t=T-tm[i];this.c=clk;var k=i;while(k+1<e&&T>=tm[k+1])k++;this.k=k-i;this.len=tm[e]-tm[i]}
Q.prototype={
 n:function(w){var m=/^(.*?)(?:#(\d))?$/.exec(w),n=+(m[2]||1),s=m[1].toLowerCase();for(var j=this.i;j<this.e;j++){var x=C9.say(this.y[j]).toLowerCase(),p=-1;while((p=x.indexOf(s,p+1))>=0)if(!--n)return this.T-wt(this.id,this.p,this.tm,j,p/x.length)}if(C9.strict)throw Error(this.id+' part '+(this.p+1)+' line '+(this.i+1)+': the word "'+w+'" is not spoken here');return this.t-1},
 w:function(w,len,dt){return ez((this.n(w)-(dt||0)+.12)/(len||.55))},
 a:function(dt,len){return ez((this.t-(dt||0))/(len||.6))},
 l:function(j,dt,len){return ez((this.T-this.tm[Math.min(this.i+j,this.tm.length-1)]-(dt||0))/(len||.6))},
 s:function(j){return this.T-this.tm[this.i+j]}};
function draw(id,c,ch){return function(s,f){var sc=ch.sc,T=f.t,tm=[],j,i=f.k,me=this;for(j=0;j<=ch.say.length;j++)tm.push(T-f.s(j));while(i>0&&!sc[i])i--;var x=ez((T-tm[i])/.45),o=i-1;while(o>0&&!sc[o])o--;if(i>0&&x<1&&!(sc[i].keep)){s.al(1-x,function(){sc[o](s,new Q(id,c,ch.say,sc,o,T,f.c,tm))});s.al(x,function(){sc[i](s,new Q(id,c,ch.say,sc,i,T,f.c,tm))})}else sc[i](s,new Q(id,c,ch.say,sc,i,T,f.c,tm))}}
/* when a lesson has no drawings yet: the words on a card, lit as they are spoken */
function words(s,q){var w=C9.say(q.y[q.i]).split(' '),z=62,L=[[]],W=0,n=0,tot=w.join(' ').length;s.g.font='600 '+z+'px "Source Sans 3",sans-serif';w.forEach(function(t){var k=s.g.measureText(t+' ').width;if(W+k>1240){L.push([]);W=0}L[L.length-1].push([t,W,n/tot]);W+=k;n+=t.length+1});var h=L.length*92,y=450-h/2;s.card(120,y-70,1360,h+110,{});L.forEach(function(r,i){r.forEach(function(t){var on=q.T>=wt(q.id,q.p,q.tm,q.i,t[2])-.05;s.txt(180+t[1],y+38+i*92,t[0],z,on?C.wh:'rgba(157,180,216,.45)','l',{flat:1})})})}
C9.short=function(id,parts){var M=C9.meta[id],W=C9.words[id],n=0;C9.data[id]={no:+id.slice(1),t:M.t,short:1};
  C9.film(id,{no:+id.slice(1),t:M.t,ch:M.p.map(function(p,c){var ch={t:p[0],say:W.slice(n,n+=p[1]),q:{q:p[2],o:p[3],a:p[4],w:p[5]}};ch.sc=(parts&&parts[c])||ch.say.map(function(){return words});if(ch.sc.length!==ch.say.length)throw Error(id+' part '+(c+1)+': '+ch.sc.length+' drawings for '+ch.say.length+' lines');ch.d=draw(id,c,ch);return ch})})};
})();
(function(){'use strict';var P=window.C9.Stage.prototype,C=window.C9.C;
/* speech bubble; tail points down to (x,y) */
P.bub=function(x,y,t,a,z){z=z||48;return this.al(a===undefined?1:a,function(){var w=this.tw(t,z)+z*.9,h=z*1.6;this.rect(x-w/2,y-h-26,w,h,'#fffdf6',20).poly([x-14,y-28,x+16,y-28,x,y],'#fffdf6').txt(x,y-26-h*.33,t,z,'#2b1a17','c',{flat:1})})};
/* list of ticks */
P.ticks=function(x,y,L,z,a,o){o=o||{};var me=this;L.forEach(function(t,i){me.tick(x,y+i*z*1.9,z/44,a(i)).T(x+z*1.1,y+i*z*1.9+z*.35,t,z,o.c||C.wh,a(i),'l')});return this};
})();
