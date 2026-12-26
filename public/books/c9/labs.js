/* Class 9 Science: experiments on the screen. C9.labs[lesson] = [lab...]; C9.mountLab(host, lab, {done, onwin}) */
(function(){'use strict';var C9=window.C9,C=C9.C,cl=C9.u.cl,D=C9.u.D,PI=Math.PI,sin=Math.sin,cos=Math.cos;
C9.labs=C9.labs||{};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function deg(x){return Math.round(x)+'°'}
function sg(x,d){var r=(Math.abs(x)).toFixed(d===undefined?1:d);return (+r===0?'':x<0?'−':'+')+r}

C9.mountLab=function(host,L,opt){opt=opt||{};var done=opt.done||{},s=L.init(),clk=0,last=0,hold={},drag=false,dirty=true;
  host.innerHTML='<div class="lb"><p class="lb-in">'+esc(L.how)+'</p><div class="lb-g"><div class="lb-l"><canvas class="lb-cv" role="img" aria-label="'+esc(L.t)+'"></canvas><div class="lb-rd"></div><div class="lb-ct"></div></div><div class="lb-r"><h3>Can you do this?</h3><ol class="lb-go"></ol><p class="lb-w" hidden></p></div></div></div>';
  var B=host.firstChild,$=function(q){return B.querySelector(q)},S=new C9.Stage($('canvas')),cv=S.cv;
  function ctl(){$('.lb-ct').innerHTML=L.ctl.map(function(c,i){if(c.o)return '<div class="lb-op"><span>'+esc(c.l)+'</span><div role="group" aria-label="'+esc(c.l)+'">'+c.o.map(function(o,j){return '<button type="button" data-k="'+c.k+'" data-v="'+j+'" aria-pressed="false">'+esc(o)+'</button>'}).join('')+'</div></div>';return '<label class="lb-sl"><span>'+esc(c.l)+'</span><input type="range" data-s="'+c.k+'" min="'+c.a+'" max="'+c.b+'" step="'+c.st+'"><output></output></label>'}).join('')}
  function goals(){var n=0;$('.lb-go').innerHTML=L.goals.map(function(g,i){var d=!!done[i];if(d)n++;return '<li class="'+(d?'ok':'')+'"><b>'+(d?'\u2713':i+1)+'</b><div><p>'+esc(g.t)+'</p>'+(g.o&&!d?'<div class="lb-ya">'+g.o.map(function(o,j){return '<button type="button" data-g="'+i+'" data-j="'+j+'">'+esc(o)+'</button>'}).join('')+'</div>':'')+(d?'<small>'+esc(g.w)+'</small>':'')+'</div></li>'}).join('');var w=$('.lb-w');w.hidden=n<L.goals.length;if(n===L.goals.length)w.innerHTML='<b>You found it!</b> '+esc(L.end)}
  function win(i){if(done[i])return;done[i]=1;goals();var li=$('.lb-go').children[i];li.classList.add('new');if(opt.onwin)opt.onwin(i,Object.keys(done).length,L.goals.length)}
  function sync(){L.ctl.forEach(function(c){if(c.o)B.querySelectorAll('[data-k="'+c.k+'"]').forEach(function(b,j){var on=s[c.k]===j;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))});else{var e=B.querySelector('[data-s="'+c.k+'"]');if(document.activeElement!==e||+e.value!==s[c.k])e.value=s[c.k];e.nextElementSibling.textContent=c.f?c.f(s[c.k]):s[c.k]+(c.u||'')}});
    $('.lb-rd').innerHTML=L.read(s).map(function(r){return '<div'+(r[2]?' class="'+r[2]+'"':'')+'><span>'+r[0]+'</span><b>'+r[1]+'</b></div>'}).join('')}
  function set(k,v){s[k]=v;if(L.fix)L.fix(s,k);s.moved=1;dirty=true;sync()}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1600/r.width,(e.clientY-r.top)*900/r.height]}
  cv.addEventListener('pointerdown',function(e){drag=true;try{cv.setPointerCapture(e.pointerId)}catch(x){}var p=pos(e);L.drag(s,p[0],p[1],set);e.preventDefault()});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);L.drag(s,p[0],p[1],set)});
  ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){cv.addEventListener(n,function(){drag=false})});
  B.addEventListener('input',function(e){if(e.target.dataset.s)set(e.target.dataset.s,+e.target.value)});
  B.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.k)return set(b.dataset.k,+b.dataset.v);if(b.dataset.g!==undefined){var g=L.goals[+b.dataset.g];if(+b.dataset.j===g.a)win(+b.dataset.g);else{b.disabled=true;b.textContent+=' \u2717'}}});
  function tick(now){if(!B.isConnected)return;requestAnimationFrame(tick);if(!B.offsetWidth||now-last<33)return;var dt=Math.min(.1,(now-last)/1000);last=now;clk+=dt;S.fit(1.5).begin();L.draw(S,s,clk);if(s.moved)L.goals.forEach(function(g,i){if(done[i]||!g.ok)return;if(g.ok(s)){hold[i]=(hold[i]||0)+dt;if(hold[i]>.6)win(i)}else hold[i]=0})}
  ctl();goals();sync();S.fit(1.5).begin();L.draw(S,s,0);requestAnimationFrame(tick);
  return {state:s,set:set,done:done}};

/* 1. torch and flat mirror */
var star=[0,0];(function(){var a=52*D;star=[800+590*sin(a),720-590*cos(a)]})();
var torch={id:'torch',t:'Torch and mirror',how:'Pull the torch around. Watch the two angles.',init:function(){return {i:62}},
 ctl:[{k:'i',l:'Angle of incidence, i',a:0,b:80,st:1,f:deg}],
 read:function(s){return [['Angle i',deg(s.i),'y'],['Angle r',deg(s.i),'b']]},
 drag:function(s,x,y,set){var a=Math.atan2(800-x,720-Math.min(y,710))/D;set('i',Math.round(Math.max(0,Math.min(80,Math.abs(a)))))},
 draw:function(s,q,t){var X=800,Y=720,L=560,i=q.i,A=[X-L*sin(i*D),Y-L*cos(i*D)],hit=Math.abs(i-52)<1.6;s.plane(260,Y,1340,Y,1);s.line([X,Y,X,120],C.wh,4,1).txt(X+18,110,'normal',42,C.wh,'l');
  s.ang(X,Y,170,-90,-90-i,C.ray,i>9?'i':'',60,1);s.ang(X,Y,170,-90,-90+i,C.out,i>9?'r':'',60,1);
  s.glow(star[0],star[1],hit?150:70,hit?'rgba(255,225,110,1)':'rgba(255,225,110,.35)',hit?.8+.2*sin(t*8):1);s.move(star[0],star[1],hit?1.25:1,sin(t)*.1,function(){for(var p=[],k=0;k<10;k++){var r=k%2?17:40,a=-PI/2+k*PI/5;p.push(cos(a)*r,sin(a)*r)}s.poly(p,hit?'#ffe066':'#7d8db0','#fff',3)});
  s.ray([X,Y,X+(L+(hit?30:140))*sin(i*D),Y-(L+(hit?30:140))*cos(i*D)],1,C.out,{at:.45});s.ray([A[0],A[1],X,Y],1);s.torch(A[0],A[1],Math.atan2(cos(i*D),sin(i*D)),1.35);
  if(!q.moved)s.al(.6+.4*sin(t*4),function(){s.circ(A[0]-50*sin(i*D),A[1]-50*cos(i*D),86,0,C.wh,5)})},
 goals:[{t:'Make the angle of incidence 30°. What is angle r?',ok:function(s){return s.i===30},w:'Angle r is also 30°. The two angles are always equal.'},{t:'Hit the star with the reflected ray.',ok:function(s){return Math.abs(s.i-52)<1.6},w:'The star is 52° from the normal, so angle i must also be 52°.'},{t:'Send the light straight back into the torch.',ok:function(s){return s.i===0},w:'Along the normal, angle i is 0°. So angle r is also 0°, and the ray comes back the same way.'}],
 end:'The angle of incidence is always equal to the angle of reflection.'};

/* 2. mirror bench */
var MX=1120,MY=470,PX=17;
function im(q){return C9.mir(q.u,q.f,q.k?-1:1)}
var bench={id:'mirror',t:'Candle and curved mirror',how:'Pull the candle to and fro. Change the mirror too.',init:function(){return {k:0,u:45,f:14}},
 ctl:[{k:'k',l:'Mirror',o:['Concave','Convex']},{k:'u',l:'Candle to mirror',a:4,b:60,st:.5,u:' cm'},{k:'f',l:'Focal length',a:8,b:20,st:1,u:' cm'}],
 read:function(q){var r=im(q),inf=!isFinite(r.v)||Math.abs(r.v)>900,real=r.v>0;return [['u','−'+q.u+' cm','y'],['f',(q.k?'+':'−')+q.f+' cm'],['v',inf?'no image':sg(-r.v)+' cm','p'],['m = −v/u',inf?'–':sg(r.m,2),'p'],['Image',inf?'The rays are parallel':(real?'Real, inverted':'Virtual, erect')+', '+(Math.abs(Math.abs(r.m)-1)<.03?'same size':Math.abs(r.m)>1?'magnified':'smaller'),'w']]},
 drag:function(q,x,y,set){set('u',Math.max(4,Math.min(60,Math.round((MX-x)/PX*2)/2)))},
 draw:function(s,q,t){var r=s.bench({x:MX,y:MY,f:q.f*PX,kind:q.k?-1:1,h:120,u:q.u*PX,half:280},{r1:1,r2:1,im:1,t:t});var X=MX-q.u*PX;s.arrow(X,MY+300,X-60,MY+300,C.wh,6).arrow(X,MY+300,X+60,MY+300,C.wh,6);if(isFinite(r.v)&&MX-r.v<0)s.txt(30,MY+120,'\u2190 the image is '+Math.round(r.v/PX)+' cm away',40,C.img,'l',{b:1});
  if(!isFinite(r.v))s.txt(500,150,'The rays never meet: no image on the screen',44,C.img,'c',{b:1});if(!q.moved)s.al(.6+.4*sin(t*4),function(){s.circ(X,MY-50,80,0,C.wh,5)});s.txt(MX,60,q.k?'Convex mirror':'Concave mirror',46,C.mir)},
 goals:[{t:'With the concave mirror, make an image of the same size as the candle.',ok:function(q){var r=im(q);return !q.k&&Math.abs(r.m+1)<.03},w:'The candle is at C, two times the focal length away. The image is also at C.'},{t:'Make the image vanish from every screen.',ok:function(q){return !q.k&&Math.abs(q.u-q.f)<.26},w:'The candle is at F. The reflected rays are parallel and never meet.'},{t:'Make a big image that is not upside down.',ok:function(q){var r=im(q);return !q.k&&r.m>1.2},w:'The candle is between F and P. This is how a make-up mirror works.'},{t:'Choose the convex mirror and move the candle everywhere. Can it ever give an inverted image?',o:['Yes','No'],a:1,w:'A convex mirror always gives a virtual, erect and smaller image.'}],
 end:'The place of the candle decides the place, the size and the nature of the image.'};

/* 3. light tank */
var M=[['Air',1,'rgba(0,0,0,0)','3 × 10⁸'],['Water',4/3,'rgba(47,127,196,.45)','2.25 × 10⁸'],['Glass',1.5,'rgba(100,185,185,.42)','2 × 10⁸'],['Diamond',2.42,'rgba(205,190,255,.34)','1.24 × 10⁸']];
var tank={id:'tank',t:'Light tank',how:'Pull the torch around. Choose what the light goes through.',init:function(){return {a:1,b:0,i:25}},
 ctl:[{k:'a',l:'Light starts in',o:['Air','Water','Glass','Diamond']},{k:'b',l:'Light goes into',o:['Air','Water','Glass','Diamond']},{k:'i',l:'Angle of incidence, i',a:0,b:89,st:.5,f:function(x){return x+'°'}}],
 read:function(q){var r=C9.snell(q.i,M[q.a][1],M[q.b][1]);return [['Angle i',q.i+'°','y'],['Angle r',r===null?q.i+'° (reflected)':r.toFixed(1)+'°','b'],['Speed in '+M[q.a][0].toLowerCase(),M[q.a][3]+' m/s'],['Speed in '+M[q.b][0].toLowerCase(),M[q.b][3]+' m/s'],['What happens',q.a===q.b?'Same medium: no bending':q.i===0?'Goes straight: no bending':r===null?'Total internal reflection':M[q.b][1]>M[q.a][1]?'Bends towards the normal':'Bends away from the normal','w']]},
 drag:function(q,x,y,set){var a=Math.atan2(800-x,Math.max(5,y-450))/D;set('i',Math.round(Math.max(0,Math.min(89,Math.abs(a)))*2)/2)},
 draw:function(s,q,t){var X=800,Y=450,i=q.i,n1=M[q.a][1],n2=M[q.b][1],r=C9.snell(i,n1,n2),L=410,c=n1>n2?Math.asin(n2/n1)/D:0,A=[X-350*sin(i*D),Y+350*cos(i*D)];s.rect(0,0,1600,Y,M[q.b][2]).rect(0,Y,1600,450,M[q.a][2]).line([0,Y,1600,Y],'#9fd0ff',5).line([X,70,X,830],C.wh,4,1);
  s.txt(40,Y-36,M[q.b][0],50,C.wh,'l').txt(40,Y+74,M[q.a][0],50,C.wh,'l');
  if(r!==null){s.line([X,Y,X+L*sin(i*D),Y-L*cos(i*D)],'rgba(255,210,63,.4)',4,1);var w=i>0?Math.pow(i/(c||90),4)*.5+.12:.1;s.al(Math.min(.6,w),function(){s.ray([X,Y,X+L*sin(i*D),Y+L*cos(i*D)],1,C.out,{w:4})});s.ray([X,Y,X+(L+60)*sin(r*D),Y-(L+20)*cos(r*D)],1,C.out);s.ang(X,Y,140,-90,-90+r,C.out,r>12?'r':'',54,1)}
  else{s.ray([X,Y,X+(L+60)*sin(i*D),Y+(L+20)*cos(i*D)],1,C.out);s.ang(X,Y,140,90,90-i,C.out,'r',54,1);s.txt(1130,150,'All the light is trapped inside',46,C.gold,'c',{b:1})}
  s.ang(X,Y,140,90,90+i,C.ray,i>12?'i':'',54,1);s.ray([A[0],A[1],X,Y],1);s.torch(A[0],A[1],Math.atan2(-cos(i*D),sin(i*D)),1.2);if(!q.moved)s.al(.6+.4*sin(t*4),function(){s.circ(A[0]-40*sin(i*D),A[1]-10,84,0,C.wh,5)})},
 goals:[{t:'Make the light bend towards the normal.',ok:function(q){return M[q.b][1]>M[q.a][1]&&q.i>5},w:'It happens when light goes from a rarer to a denser medium.'},{t:'Make the light cross without bending.',ok:function(q){return q.i===0&&q.a!==q.b},w:'Along the normal, angle i is 0° and the light goes straight.'},{t:'Water to air: find the angle where r becomes almost 90°.',ok:function(q){return q.a===1&&q.b===0&&q.i>=48&&q.i<=49},w:'This is the critical angle of water, about 48.6°.'},{t:'Trap the light with angle i smaller than 30°.',ok:function(q){return q.i<30&&C9.snell(q.i,M[q.a][1],M[q.b][1])===null},w:'In diamond the critical angle is only about 24°. So light is trapped easily, and a diamond sparkles.'}],
 end:'Light bends when its speed changes. From a denser to a rarer medium, beyond the critical angle, it cannot come out.'};

/* 4. optical fibre: the ray is followed from wall to wall */
var CR=Math.asin(1/1.5)/D;
function fibre(q){var N=220,W=52,b=q.b/100,p=[],k,x,y,A=[],Z=[],h=0,step=1260/N,i;x=0;y=0;for(k=0;k<=N;k++){p.push([x,y,h]);var u=k/N,cur=b*3.1*(u<.3?0:u<.65?1:-1)*(u<.34?cl((u-.3)/.04):u>.61&&u<.69?Math.abs(u-.65)/.04:1);h+=cur*step/ (1260*.35);x+=cos(h)*step;y+=sin(h)*step}
  var sy=0;p.forEach(function(o){sy+=o[1]});sy/=p.length;var ex=p[N][0],off=[(1600-ex)/2-10,450-sy];p=p.map(function(o){return [o[0]+off[0],o[1]+off[1],o[2]]});p.forEach(function(o){A.push([o[0]+sin(o[2])*W,o[1]-cos(o[2])*W]);Z.push([o[0]-sin(o[2])*W,o[1]+cos(o[2])*W])});
  var P=[p[0][0],p[0][1]],a=q.a*D,d=[cos(a),sin(a)],R=[P[0],P[1]],n=0,leak=null,out=false,lw=-1,mi=90;
  for(i=0;i<80;i++){var best=1e9,hit=null;[A,Z].forEach(function(w,wi){for(var k=0;k<N;k++){if(wi===lw&&Math.abs(k-hit0)<1)continue;var s1=w[k],s2=w[k+1],ex=s2[0]-s1[0],ey=s2[1]-s1[1],dn=d[0]*ey-d[1]*ex;if(Math.abs(dn)<1e-9)continue;var tt=((s1[0]-P[0])*ey-(s1[1]-P[1])*ex)/dn,uu=((s1[0]-P[0])*d[1]-(s1[1]-P[1])*d[0])/dn;if(tt>.5&&uu>=-.001&&uu<=1.001&&tt<best){best=tt;hit={w:wi,k:k,n:[wi?-sin(p[k][2]+.0):sin(p[k][2]),wi?cos(p[k][2]):-cos(p[k][2])]}}}});
    var e=p[N],ed=[cos(e[2]),sin(e[2])],den=d[0]*ed[0]+d[1]*ed[1],te=den>0?((e[0]-P[0])*ed[0]+(e[1]-P[1])*ed[1])/den:1e9;
    var ox=P[0]+d[0]*te,oy=P[1]+d[1]*te;if(te<best&&Math.hypot(ox-e[0],oy-e[1])<W+3){R.push(ox,oy);out=true;R.d=d;break}
    if(!hit)break;var hit0=hit.k;lw=hit.w;P=[P[0]+d[0]*best,P[1]+d[1]*best];R.push(P[0],P[1]);n++;var c=d[0]*hit.n[0]+d[1]*hit.n[1],ang=Math.acos(Math.min(1,Math.abs(c)))/D;mi=Math.min(mi,ang);if(ang<CR){var si=Math.min(1,sin(ang*D)*1.5),ta=[d[0]-c*hit.n[0],d[1]-c*hit.n[1]],tl=Math.hypot(ta[0],ta[1])||1,co=Math.sqrt(1-si*si);leak=[P[0],P[1],P[0]+230*(ta[0]/tl*si+hit.n[0]*co),P[1]+230*(ta[1]/tl*si+hit.n[1]*co)];n--;break}d=[d[0]-2*c*hit.n[0],d[1]-2*c*hit.n[1]]}
  return {p:p,A:A,Z:Z,R:R,n:n,leak:leak,out:out,mi:mi}}
var fib={id:'fibre',t:'Optical fibre',how:'Bend the glass fibre and turn the light. Does the light reach the other end?',init:function(){return {b:0,a:20}},
 ctl:[{k:'b',l:'Bend the fibre',a:0,b:100,st:2,u:'%'},{k:'a',l:'Turn the light',a:5,b:60,st:1,u:'°'}],
 read:function(q){var r=fibre(q);return [['Reflections inside',r.n,'y'],['Smallest angle i',r.mi<90?r.mi.toFixed(0)+'°':'–','b'],['Critical angle of this glass','42°'],['Result',r.out?'The light reached the other end':'The light leaked out',r.out?'w g':'w r']]},
 drag:function(q,x,y,set){set('b',Math.max(0,Math.min(100,Math.round((y-120)/660*50)*2)))},
 draw:function(s,q,t){var r=fibre(q),f=function(w){return [].concat.apply([],w)};s.poly(f(r.A).concat([].concat.apply([],r.Z.slice().reverse())),'rgba(190,235,255,.22)');s.line(f(r.A),'#cfeeff',5).line(f(r.Z),'#cfeeff',5);s.ray(r.R,1,C.ray,{w:6});var st=r.p[0];s.torch(st[0]-4,st[1],q.a*D,1.1);
  if(r.leak){s.ray(r.leak,1,C.no,{w:7});s.glow(r.leak[0],r.leak[1],70,'rgba(255,120,90,.9)',.6+.4*sin(t*8));s.txt(Math.max(200,Math.min(1400,r.leak[2])),Math.max(70,Math.min(860,r.leak[3]+(r.leak[3]<r.leak[1]?-22:52))),'light leaks out',44,C.no,'c',{b:1})}
  var e=r.p[r.p.length-1];if(r.out){s.glow(e[0]+10,e[1],130,'rgba(255,235,140,1)',.8+.2*sin(t*6));s.ray([e[0],e[1],e[0]+110*cos(e[2]),e[1]+110*sin(e[2])],1,C.ray,{n:1,w:8})}
  s.txt(Math.min(1420,e[0]-20),e[1]-100,r.out?'light comes out':'dark',44,r.out?C.ok:C.dim,'c',{b:1})},
 goals:[{t:'Bend the fibre a little and still get the light to the other end.',ok:function(q){var r=fibre(q);return r.out&&q.b>=14},w:'At every wall, angle i is greater than the critical angle. So no light is lost.'},{t:'Make the light reflect 10 times or more, and still come out at the end.',ok:function(q){var r=fibre(q);return r.out&&r.n>=10},w:'Hundreds of reflections are not a problem for light. This is how a fibre works over many kilometres.'},{t:'Now make the light leak out.',ok:function(q){return !!fibre(q).leak},w:'When angle i becomes smaller than the critical angle, the light escapes. So fibres are never bent sharply.'}],
 end:'Total internal reflection carries light along a glass fibre, even around a bend.'};
C9.fibre=fibre;C9.labs.u06=[torch,bench,tank,fib];
})();
