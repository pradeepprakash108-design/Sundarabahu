/* 5-mark answers, animated: figure on the left, the answer building up point by point on the right.
   One player for every question. Each question is its own file (uNN-qN.js) that calls FM.add(id, {...}). */
(function(){'use strict';
var FM=window.FM=window.FM||{};FM.scenes=FM.scenes||{};
FM.add=function(id,d){FM.scenes[id]=d};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function grab(s,i){if(s[i]!=='{')return [s[i],i+1];for(var d=0,j=i;j<s.length;j++){if(s[j]==='{')d++;else if(s[j]==='}'&&!--d)return [s.slice(i+1,j),j+1]}return [s.slice(i+1),s.length]}
/* maths: letters slanted, _ below, ^ above, ⟨top¦bottom⟩ stacked fraction, ~{..} a part that can be struck out,
   \v{E} arrow on top, \h{r} hat, √{..} root, ∫\I{lo}{hi} limits, \n{238}{92} in front of a nuclide, \o{x} bar on top, \p{..} \b{..} \m{..} tall ( ) [ ] | |, "word" or "en|ta" upright words */
var COL=null,LG='en',FN=/^(sin|cos|tan|cot|log|ln|max|min|div)(?![a-z])/;
function mq(s){var o='',i=0,g,c,m,e;function w(k,x){return '<span class="'+k+'">'+x+'</span>'}
  while(i<s.length){c=s[i];
  if(c==='⟨'){for(var d=0,q=-1,e2=i;e2<s.length;e2++){if(s[e2]==='⟨')d++;else if(s[e2]==='⟩'){if(!--d)break}else if(s[e2]==='¦'&&d===1)q=e2}o+='<span class="fr"><span>'+mq(s.slice(i+1,q))+'</span><span>'+mq(s.slice(q+1,e2))+'</span></span>';i=e2+1}
  else if(c==='~'){g=grab(s,i+1);o+=w('x',mq(g[0]));i=g[1]}
  else if(c==='√'){g=grab(s,i+1);o+='<span class="rt"><svg viewBox="0 0 10 20" preserveAspectRatio="none"><path d="M0,12 L2.5,10.5 L6,19 L10,.6" fill="none" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg><span>'+mq(g[0])+'</span></span>';i=g[1]}
  else if(c==='\\'){e=s[i+1];g=grab(s,i+2);if(e==='I'){m=grab(s,g[1]);o+='<span class="lim"><span>'+mq(m[0])+'</span><span>'+mq(g[0])+'</span></span>';i=m[1]}else if(e==='n'){m=grab(s,g[1]);o+='<span class="lim nu"><span>'+esc(g[0].replace(/"/g,''))+'</span><span>'+esc(m[0].replace(/"/g,''))+'</span></span>';i=m[1]}else if(e==='o'){o+=w('ovl',mq(g[0]));i=g[1]}else{o+=w((e==='v'?'vec':e==='h'?'hat':e==='p'?'big p':e==='b'?'big b':'big m')+(/^[vh]$/.test(e)&&/^[aceg-hm-su-zτ]$/.test(g[0])?' lc':''),mq(g[0]));i=g[1]}}
  else if(c==='"'){e=s.indexOf('"',i+1);m=s.slice(i+1,e).split('|');o+=w('w',esc(LG==='ta'&&m[1]?m[1]:m[0]).replace(/\^(?:\{([^}]*)\}|(.))/g,function(z,a,b){return '<sup>'+(a||b).replace(/-/g,'−')+'</sup>'}));i=e+1}
  else if(c==='_'||c==='^'){g=grab(s,i+1);o+=(c==='_'?'<sub>':'<sup>')+(c==='_'&&g[0].indexOf('_')<0?esc(g[0].replace(/-/g,'−')):mq(g[0]))+(c==='_'?'</sub>':'</sup>');i=g[1]}
  else if((m=FN.exec(s.slice(i)))){o+=w('fn',m[1]);i+=m[1].length}
  else if(/[A-Za-zα-ωεϕΦφΨψ]/.test(c)){e=i+1;if(s[e]==='_'){g=grab(s,e+1);e=g[1]}m=s.slice(i,e).replace(/[{}]/g,'');q=COL&&(COL[m]||COL[c]);d='<i>'+c+'</i>';if(q)d='<span style="color:'+q+'">'+d+(e>i+1?'<sub>'+esc(g[0].replace(/-/g,'−'))+'</sub>':'')+'</span>';else e=i+1;o+=d;i=e}
  else{o+=c==='-'?'−':c==='\''?'′':c==='→'?w('w ar',c):esc(c);i++}}return o}
/* sentences: $maths$ and **bold** */
function mk(s,col){return s.split(/(\$[^$]+\$|\*\*[^*]+\*\*)/).map(function(p){
  if(p[0]==='$'){p=p.slice(1,-1);return '<span class="m"'+(col&&col[p]?' style="color:'+col[p]+'"':'')+'>'+mq(p)+'</span>'}
  return p.slice(0,2)==='**'?'<b>'+esc(p.slice(2,-2))+'</b>':esc(p)}).join('')}

/* ---------- drawing kit: each function gives back SVG text ---------- */
var K=FM.K={INK:'#14233b',BLUE:'#1d4ed8',GREEN:'#0a7050',RED:'#c2261b',AMB:'#d97706'};
var n=K.n=function(x){return Math.round(x*100)/100};
K.cl=function(x){return x<0?0:x>1?1:x};
K.ez=function(x){x=K.cl(x);return x*x*(3-2*x)};
K.lerp=function(a,b,p){return a+(b-a)*p};
K.pop=function(x){if(x<=0)return 0;if(x>=1)return 1;return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
K.line=function(p,o){o=o||{};var g=o.g===undefined?1:K.cl(o.g);if(g<=0||o.op===0)return '';return '<path d="M'+p.map(function(q){return n(q[0])+','+n(q[1])}).join(' L')+(o.z?' Z':'')+'" fill="'+(o.f||'none')+'" stroke="'+(o.c||K.INK)+'" stroke-width="'+(o.w===undefined?3:o.w)+'" stroke-linecap="round" stroke-linejoin="round"'+(o.op!==undefined?' opacity="'+n(o.op)+'"':'')+(g<1?' pathLength="1" stroke-dasharray="'+Math.round(g*1000)/1000+' 2"':'')+'/>'};
K.res=function(a,b,o){o=o||{};var dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),u=[dx/L,dy/L],s0=L/2-38,s1=L/2+38,g=o.g===undefined?1:K.cl(o.g),s='';if(g<=0)return s;
  function P(d,k){return [a[0]+u[0]*d-u[1]*k,a[1]+u[1]*d+u[0]*k]}
  for(var z=[P(s0,0)],i=0;i<6;i++)z.push(P(s0+6.3+i*12.7,i%2?11:-11));z.push(P(s1,0));
  if(o.glow>0)s+=K.line([P(s0-4,0),P(s1+4,0)],{c:o.c||K.AMB,w:42,op:.22*o.glow});
  return s+K.line([a,P(s0,0)],{g:g*3})+(g>.33?K.line(z,{g:(g-.33)*3}):'')+(g>.66?K.line([P(s1,0),b],{g:(g-.66)*3}):'')};
/* o.i = slanted symbol; _x sits below the line */
K.txt=function(x,y,s,o){o=o||{};if(o.op===0)return '';var z=o.z||24,b='',i=0,g,q,wd=0,hd=[],a=o.a||'middle',cw=function(t,k){return t.length*z*(o.i?.56:.53)*k};
  while(i<s.length){if(s[i]==='_'||s[i]==='^'){q=s[i]==='_'?.24:-.38;g=grab(s,i+1);b+='<tspan font-style="normal" dy="'+n(z*q)+'" font-size="'+n(z*.68)+'">'+esc(g[0].replace(/-/g,'−'))+'</tspan><tspan dy="'+n(-z*q)+'">\u200b</tspan>';wd+=cw(g[0],.68);i=g[1]}else if(s[i]==='\\'){g=grab(s,i+2);hd.push([s[i+1],wd,cw(g[0],1)]);b+=esc(g[0]);wd+=cw(g[0],1);i=g[1]}else{b+=s[i]==='-'&&o.i?'−':esc(s[i]);wd+=cw(s[i],1);i++}}
  var x0=a==='middle'?x-wd/2:a==='end'?x-wd:x,c=o.c||K.INK,h=hd.map(function(q){var l=x0+q[1]+z*.06,r=l+q[2],t=y-z*.86;if(q[0]==='o')return '<path d="M'+n(l-z*.04)+','+n(t+z*.06)+' H'+n(r)+'" stroke="'+c+'" stroke-width="'+n(z*.085)+'"/>';return q[0]==='h'?'<path d="M'+n((l+r)/2-z*.16)+','+n(t+z*.13)+' l'+n(z*.16)+','+n(-z*.13)+' l'+n(z*.16)+','+n(z*.13)+'" fill="none" stroke="'+c+'" stroke-width="'+n(z*.075)+'"/>':'<path d="M'+n(l)+','+n(t)+' H'+n(r)+' m'+n(-z*.16)+','+n(-z*.11)+' l'+n(z*.16)+','+n(z*.11)+' l'+n(-z*.16)+','+n(z*.11)+'" fill="none" stroke="'+c+'" stroke-width="'+n(z*.07)+'" stroke-linejoin="round"/>'}).join('');
  return '<g'+(o.op!==undefined?' opacity="'+n(o.op)+'"':'')+'>'+(o.halo===0?'':'<text class="ha'+(o.i?' sy':'')+'" x="'+n(x)+'" y="'+n(y)+'" font-size="'+n(z)+'" text-anchor="'+a+'" font-weight="'+(o.b||600)+'" fill="none" stroke="'+(o.halo||'#fff')+'" stroke-width="6" stroke-linejoin="round">'+b+'</text>')+'<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+n(z)+'" text-anchor="'+a+'" fill="'+c+'" font-weight="'+(o.b||600)+'"'+(o.i?' class="sy"':'')+'>'+b+'</text>'+h+'</g>'};
K.at=function(x,y,k,s,op){return k<=0||op===0?'':'<g transform="translate('+n(x)+' '+n(y)+') scale('+n(k)+')"'+(op!==undefined?' opacity="'+n(op)+'"':'')+'>'+s+'</g>'};
K.arrow=function(x,y,deg,len,c,k,op){return K.at(x,y,k,'<g transform="rotate('+n(deg)+')"><path d="M'+n(-len/2)+',0 L'+n(len/2-9)+',0" stroke="'+c+'" stroke-width="3.6" stroke-linecap="round"/><path d="M'+n(len/2)+',0 l-14,-7.5 v15 Z" fill="'+c+'"/></g>',op)};
K.dot=function(x,y,r,c,k){return k===0?'':'<circle cx="'+n(x)+'" cy="'+n(y)+'" r="'+n(r*(k===undefined?1:k))+'" fill="'+(c||K.INK)+'"/>'};
K.ring=function(x,y,r,c,op,w){return op>0?'<circle cx="'+n(x)+'" cy="'+n(y)+'" r="'+n(r)+'" fill="none" stroke="'+c+'" stroke-width="'+(w||4)+'" opacity="'+n(op)+'"/>':''};
K.on=function(p,s){for(var i=1;i<p.length;i++){var L=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(s<=L||i===p.length-1){var f=K.cl(s/L);return [K.lerp(p[i-1][0],p[i][0],f),K.lerp(p[i-1][1],p[i][1],f),Math.atan2(p[i][1]-p[i-1][1],p[i][0]-p[i-1][0])*180/Math.PI]}s-=L}};
K.len=function(p){for(var i=1,L=0;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L};
K.flow=function(p,off,c,op){if(!(op>0))return '';for(var L=K.len(p),g=44,s='',k=((off%g)+g)%g;k<L;k+=g){var q=K.on(p,k);s+='<circle cx="'+n(q[0])+'" cy="'+n(q[1])+'" r="5.4"/>'}return '<g fill="'+c+'" stroke="#fff" stroke-width="1.4" opacity="'+n(op)+'">'+s+'</g>'};
K.gal=function(x,y,r,deg,k){for(var s='<circle r="'+r+'" fill="#fff" stroke="'+K.INK+'" stroke-width="3.2"/>',a=-50;a<=50;a+=25){var q=(a-90)*Math.PI/180;s+='<path d="M'+n(Math.cos(q)*(r-7))+','+n(Math.sin(q)*(r-7))+' L'+n(Math.cos(q)*(r-(a?12:16)))+','+n(Math.sin(q)*(r-(a?12:16)))+'" stroke="'+(a?'#6b7a90':K.INK)+'" stroke-width="'+(a?2:3)+'" stroke-linecap="round"/>'}
  return K.at(x,y,k,s+'<g transform="translate(0 6) rotate('+n(deg)+')"><path d="M0,0 V'+n(-r+9)+'" stroke="'+K.RED+'" stroke-width="3.4" stroke-linecap="round"/></g><circle cy="6" r="4.4" fill="'+K.INK+'"/>'+K.txt(0,r-8,'G',{z:19,halo:0}))};
/* cell on a level wire, + side (long line) on the left */
K.cell=function(x,y,k){return K.at(x,y,k,'<rect x="-8" y="-9" width="16" height="18" fill="#fff"/><path d="M-8,-25 V25" stroke="'+K.INK+'" stroke-width="3.6" stroke-linecap="round"/><path d="M8,-13 V13" stroke="'+K.INK+'" stroke-width="6.5" stroke-linecap="round"/>'+K.txt(-24,-10,'+',{z:21,halo:0})+K.txt(24,-10,'−',{z:21,halo:0})+K.txt(0,47,'ε',{z:26,i:1,halo:0}))};

/* ---------- short way to write a question ----------
FM.q(id,{t:[en,ta],q:[en,ta],c:{symbol:colour},v:viewBox,s:`script`,d:function(d,f){...}})
script lines:  # heading | தலைப்பு      ~ tip | tip      = equation #number      ! boxed result      +2 wait      anything else: sentence | வாக்கியம்
In d, moments are named by step and line: d.a(2,1) = from line 1 of step 2 (line 0 = start of the step). */
FM.q=function(id,x){var st=[],s=null,t=0;function two(z){var k=z.indexOf(' | ');return k<0?{en:z.trim(),ta:z.trim()}:{en:z.slice(0,k).trim(),ta:z.slice(k+3).trim()}}
  function toks(z){for(var o=[],b='',d=0,q=0,i=0;i<z.length;i++){var c=z[i];if(c==='"')q=!q;if(!q){if(c==='{'||c==='⟨')d++;if(c==='}'||c==='⟩')d--}if(c===' '&&!d&&!q){if(b)o.push(b);b=''}else b+=c}if(b)o.push(b);return o}
  x.s.split('\n').forEach(function(z){z=z.trim();if(!z)return;var c=z[0],y=z.slice(1).trim(),o;
    if(c==='#'){if(s)s.dur=t+.7;s={n:two(y),tip:[],a:[],L:[0]};st.push(s);t=.5}
    else if(c==='~'){s.tip.push(Object.assign({at:s.tip.length?t:0},two(y)))}
    else if(c==='+'){t+=+y}
    else if(c==='!'){s.a.push({at:t,box:y});s.L.push(t);t+=2.2}
    else if(c==='='){var m=/ #(\d+)$/.exec(y),k,cut=0;if(m)y=y.slice(0,m.index);k=toks(y);var g=k.length>14?.2:.3;o={eq:k.map(function(u,i){var h=(u.match(/~/g)||[]).length,e=[t+i*g,u];if(h){cut=1;e[4]=h}return e})};var end=t+k.length*g+.5;if(cut)o.eq.forEach(function(e){if(e[4]){for(var a=[],i=0;i<e[4];i++)a.push(end+.3);e[4]=a}});if(m)o.no=m[1];s.a.push(o);s.L.push(t);t=end+(cut?1.5:.9)}
    else{o=two(z);o.at=t;s.a.push(o);s.L.push(t);t+=Math.max(1.5,o.en.replace(/\$[^$]*\$/g,'x').split(/\s+/).length*.27+.5)}
  });s.dur=t+1;st.forEach(function(q){if(!q.tip.length)q.tip.push({at:0,en:'',ta:''})});
  FM.scenes[id]={u:+id.slice(1,3),view:x.v||'0 0 580 480',t:{en:x.t[0],ta:x.t[1]},q:{en:x.q[0],ta:x.q[1]},col:x.c||{},steps:st,draw:function(K,f){var d=new B(K,f,st);x.d(d,f);return d.o}}};
/* the pencil: d.a(step,line,delay) says from when; everything after it appears from then on */
var C={R:'#c2261b',B:'#1d4ed8',G:'#0a7050',O:'#c2620a',P:'#7c3aed',K:K.INK,M:'#6b7a90',Y:'#f5b52e',W:'#fff',N:'none',lr:'#fde4e1',lb:'#e2eafd',lg:'#dcf3e8',lo:'#fdebd3',lp:'#ece4fd',ly:'#fff3cf',lk:'#e9edf3',cu:'#c98a4b'};
function col(c,k){return c===undefined||c===null||c===0?k:C[c]||c}
function B(K,f,st){this.K=K;this.f=f;this.st=st;this.o='';this.g=1;this.op=1;this.t0=[1,0,0]}
var P=B.prototype;
P.tm=function(k,j,dt){var L=this.st[k-1];return (L?L.L[j||0]||0:0)+(dt||0)};
/* how far along (0 to 1) something is that starts at step k, line j, after dt seconds, and takes len seconds */
P.p=function(k,j,dt,len){var a=this.tm(k,j,dt);return this.f.i<k-1?0:this.f.i>k-1?1:K.ez((this.f.t-a)/(len||.8))};
P.is=function(k){return this.f.i===k-1};
P.a=function(k,j,dt,len){this.g=this.p(k,j,dt,len);this.op=1;return this};
P.z=function(k,j,dt){this.op=1-this.p(k,j,dt,.4);return this};      /* ...until this moment */
P.dim=function(x){this.op*=x;return this};
P.x=function(s){this.o+=s;return this};
function pts(a){for(var o=[],i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);return o}
P.l=function(a,c,w,o){if(!(this.g>0&&this.op>0))return this;o=o||{};o=Object.assign({c:col(c,K.INK),w:w===undefined?3:w,g:o.d?1:this.g,op:this.op*(o.op||1)*(o.d?this.g:1)},o);if(o.f)o.f=col(o.f);var s=K.line(pts(a),o);if(o.d)s=s.replace('/>',' stroke-dasharray="'+(o.d===1?'8 7':o.d)+'"/>');return this.x(s)};
P.path=function(d,c,w,o){if(!(this.g>0&&this.op>0))return this;o=o||{};var g=this.g;return this.x('<path d="'+d+'" fill="'+col(o.f,'none')+'" stroke="'+col(c,K.INK)+'" stroke-width="'+(w===undefined?3:w)+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+n(this.op*(o.op||1)*(o.f||o.d?g:1))+'"'+(o.d?' stroke-dasharray="'+(o.d===1?'8 7':o.d)+'"':g<1&&!o.f?' pathLength="1" stroke-dasharray="'+Math.round(g*1000)/1000+' 2"':'')+'/>')};
P.v=function(x1,y1,x2,y2,c,w,o){if(!(this.g>.03&&this.op>0))return this;var g=o&&o.full?1:this.g,X=K.lerp(x1,x2,g),Y=K.lerp(y1,y2,g),L=Math.hypot(X-x1,Y-y1);w=w||4;c=col(c,K.INK);var h=Math.min(w*3.6,L),a=Math.atan2(Y-y1,X-x1),ux=Math.cos(a),uy=Math.sin(a);
  return this.x('<g opacity="'+n(this.op)+'">'+(L>h?'<path d="M'+n(x1)+','+n(y1)+' L'+n(X-ux*h*.8)+','+n(Y-uy*h*.8)+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"'+(o&&o.d?' stroke-dasharray="7 7"':'')+'/>':'')+'<path d="M'+n(X)+','+n(Y)+' L'+n(X-ux*h-uy*h*.5)+','+n(Y-uy*h+ux*h*.5)+' L'+n(X-ux*h+uy*h*.5)+','+n(Y-uy*h-ux*h*.5)+' Z" fill="'+c+'"/></g>')};
/* arrow head in the middle of a line, to show direction */
P.hd=function(x,y,deg,c,z){z=z||11;return this.g>.5&&this.op>0?this.x('<path transform="translate('+n(x)+' '+n(y)+') rotate('+n(deg)+')" d="M'+z+',0 L'+(-z*.7)+','+(-z*.62)+' L'+(-z*.7)+','+(z*.62)+' Z" fill="'+col(c,K.INK)+'" opacity="'+n(this.op)+'"/>'):this};
P.m=function(x,y,s,c,z,a){return this.g>0&&this.op>0?this.x(K.at(x,y,K.pop(this.g),K.txt(0,0,s,{i:1,c:col(c,K.INK),z:z||25,a:a,halo:c==='W'?0:undefined}),this.op)):this};
P.t=function(x,y,s,c,z,a,b){if(!(this.g>0&&this.op>0))return this;var q=s.split('|'),ta=this.f.lang==='ta'&&q[1]!==undefined,z1=(z||20)*(ta?.86:1),u=(ta?q[1]:q[0]).replace(/\/\//g,'\u2215').split('/'),me=this;u.forEach(function(e,i){me.x(K.at(x,y+(i-(u.length-1)/2)*z1*1.18,K.pop(me.g),K.txt(0,0,e,{c:col(c,K.INK),z:z1,a:a,b:b,halo:c==='W'?0:undefined}),me.op))});return this};
P.c=function(x,y,r,f,s,w,o){return this.g>0&&this.op>0?this.x('<circle cx="'+n(x)+'" cy="'+n(y)+'" r="'+n(r*(o===1?1:K.pop(this.g)))+'" fill="'+col(f,'none')+'"'+(s?' stroke="'+col(s)+'" stroke-width="'+(w||3)+'"':'')+' opacity="'+n(this.op*(o===1?this.g:1))+'"/>'):this};
P.r=function(x,y,w,h,f,s,sw,rx){return this.g>0&&this.op>0?this.x('<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" rx="'+(rx||0)+'" fill="'+col(f,'none')+'"'+(s?' stroke="'+col(s)+'" stroke-width="'+(sw||3)+'"':'')+' opacity="'+n(this.op*Math.min(1,this.g*1.4))+'"/>'):this};
/* a charge: '+' red, '-' blue, '0' grey */
P.q=function(x,y,s,r,lab,lx,ly){r=r||15;if(!(this.g>0&&this.op>0))return this;var c=s==='+'?C.R:s==='-'?C.B:'#8793a6',k=r*.5;this.x(K.at(x,y,K.pop(this.g),'<circle r="'+r+'" fill="'+c+'"/>'+(s==='0'?'':'<path d="M'+n(-k)+',0 H'+n(k)+(s==='+'?' M0,'+n(-k)+' V'+n(k):'')+'" stroke="#fff" stroke-width="'+n(Math.max(1.6,r*.19))+'" stroke-linecap="round"/>'),this.op));return lab?this.m(x+(lx||0),y+(ly===undefined?r+26:ly),lab,c):this};
P.arc=function(x,y,r,a0,a1,c,w,o){for(var p=[],i=0;i<=24;i++){var a=(a0+(a1-a0)*i/24)*Math.PI/180;p.push(x+r*Math.cos(a),y-r*Math.sin(a))}return this.l(p,c,w||2.5,o)};
/* measuring line with an arrow at each end and its name in the middle */
P.dm=function(x1,y1,x2,y2,s,c,ox,oy){if(!(this.g>0&&this.op>0))return this;c=c||'M';var mx=(x1+x2)/2,my=(y1+y2)/2,g=this.g;this.g=1;var op=this.op;this.op*=g;this.v(mx,my,x1,y1,c,2).v(mx,my,x2,y2,c,2);this.op=op;this.g=g;if(!s)return this;var X=mx+(ox||0),Y=my+(oy===undefined?7:oy),w=s.replace(/[_{}\\^]/g,'').length*12.5+8;return this.x('<rect x="'+n(X-w/2)+'" y="'+n(Y-18)+'" width="'+n(w)+'" height="24" fill="#fff" opacity="'+n(op*g)+'"/>').m(X,Y,s,c==='M'?'K':c,23)};
/* moving charges along a line */
P.fl=function(a,sp,c,o){return this.x(K.flow(pts(a),this.f.c*(sp||40),col(c,C.B),this.g*this.op*((o&&o.op)||1)))};
/* highlight band, only between two moments */
P.hl=function(a,k,j,k2,j2,c,w){var f=this.f,t1=this.tm(k,j),t2=j2===undefined?1e9:this.tm(k2,j2),on=(k2||k)===k?f.i===k-1&&f.t>=t1&&f.t<t2:(f.i===k-1&&f.t>=t1)||(f.i>k-1&&f.i<k2-1)||(f.i===k2-1&&f.t<t2);return on?this.x(K.line(pts(a),{c:col(c,C.Y),w:w||18,op:.42})):this};
P.zz=function(x1,y1,x2,y2,c,o){return this.op>0?this.x('<g opacity="'+n(this.op)+'">'+K.res([x1,y1],[x2,y2],Object.assign({g:this.g,c:col(c)},o))+'</g>'):this};
/* cell across a wire: long line at the + side, pointing along deg */
P.ce=function(x,y,deg,k){return this.op>0?this.x(K.at(x,y,K.pop(this.g),'<g transform="rotate('+(deg||0)+')"><rect x="-7" y="-9" width="14" height="18" fill="#fff"/><path d="M7,-22 V22" stroke="'+K.INK+'" stroke-width="3.6" stroke-linecap="round"/><path d="M-7,-12 V12" stroke="'+K.INK+'" stroke-width="6.5" stroke-linecap="round"/></g>',this.op)):this};
P.cap=function(x,y,deg,o){o=o||{};var h=o.h||26,g=o.g||8;return this.op>0?this.x(K.at(x,y,K.pop(this.g),'<g transform="rotate('+(deg||0)+')"><rect x="'+-g+'" y="-8" width="'+2*g+'" height="16" fill="#fff"/><path d="M'+-g+','+-h+' V'+h+' M'+g+','+-h+' V'+h+'" stroke="'+col(o.c,K.INK)+'" stroke-width="4.5" stroke-linecap="round"/></g>',this.op)):this};
P.coil=function(x1,y1,x2,y2,k,c,w,r){for(var L=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1)*180/Math.PI,s=L/k,d='M0,0',i=0;i<k;i++)d+=' a'+n(s/2)+','+n(r||s*.62)+' 0 0 1 '+n(s)+',0';return this.op>0&&this.g>0?this.x('<g transform="translate('+n(x1)+' '+n(y1)+') rotate('+n(a)+')">'+'<path d="'+d+'" fill="none" stroke="'+col(c,K.INK)+'" stroke-width="'+(w||3.4)+'" stroke-linecap="round" opacity="'+n(this.op)+'"'+(this.g<1?' pathLength="1" stroke-dasharray="'+n(this.g)+' 2"':'')+'/></g>'):this};
P.met=function(x,y,s,r,c){r=r||21;return this.op>0?this.x(K.at(x,y,K.pop(this.g),'<circle r="'+r+'" fill="#fff" stroke="'+col(c,K.INK)+'" stroke-width="3.2"/>'+K.txt(0,8,s,{z:r*1.05,c:col(c,K.INK),halo:0,b:700}),this.op)):this};
P.gal=function(x,y,r,deg){return this.op>0?this.x(K.gal(x,y,r||32,deg||0,K.pop(this.g))):this};
P.ac=function(x,y,r){r=r||21;return this.op>0?this.x(K.at(x,y,K.pop(this.g),'<circle r="'+r+'" fill="#fff" stroke="'+K.INK+'" stroke-width="3.2"/><path d="M'+-r*.6+',0 q'+r*.3+','+-r*.75+' '+r*.6+',0 t'+r*.6+',0" fill="none" stroke="'+K.INK+'" stroke-width="3"/>',this.op)):this};
/* plug key ( . ) on a level wire; small box with a name; ground sign */
P.key=function(x,y,on){return this.op>0?this.x(K.at(x,y,K.pop(this.g),'<rect x="-13" y="-12" width="26" height="24" fill="#fff"/><path d="M-6,-13 a16,16 0 0 0 0,26 M6,-13 a16,16 0 0 1 0,26" fill="none" stroke="'+K.INK+'" stroke-width="3"/>'+(on===0?'':'<circle r="4.5" fill="'+K.INK+'"/>'),this.op)):this};
P.bx=function(x,y,s,w,h,c,f){this.r(x-(w||50)/2,y-(h||30)/2,w||50,h||30,f||'lo',c||'O',2.6,4);return this.m(x,y+8,s,'K',21)};
P.gnd=function(x,y){return this.l([x,y,x,y+12],'K',3).l([x-20,y+12,x+20,y+12],'K',3.4).l([x-13,y+20,x+13,y+20],'K',3.4).l([x-6,y+28,x+6,y+28],'K',3.4)};
/* field into the page (x) or out of the page (.) */
P.fld=function(x,y,s,c,r){r=r||9;c=col(c,C.M);return this.g>0&&this.op>0?this.x('<g opacity="'+n(this.g*this.op)+'"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff" stroke="'+c+'" stroke-width="2"/>'+(s==='x'?'<path d="M'+(x-r*.55)+','+(y-r*.55)+' l'+r*1.1+','+r*1.1+' m0,'+-r*1.1+' l'+-r*1.1+','+r*1.1+'" stroke="'+c+'" stroke-width="2"/>':'<circle cx="'+x+'" cy="'+y+'" r="'+r*.34+'" fill="'+c+'"/>')+'</g>'):this};
P.mag=function(x,y,w,h,lab,rot){lab=lab||'NS';return this.op>0?this.x(K.at(x,y,K.pop(this.g),'<g transform="rotate('+(rot||0)+')"><rect x="'+-w/2+'" y="'+-h/2+'" width="'+w/2+'" height="'+h+'" fill="'+(lab[0]==='N'?C.R:C.B)+'"/><rect x="0" y="'+-h/2+'" width="'+w/2+'" height="'+h+'" fill="'+(lab[1]==='N'?C.R:C.B)+'"/>'+K.txt(-w/2+h*.45,h*.22,lab[0],{z:h*.62,c:'#fff',halo:0})+K.txt(w/2-h*.45,h*.22,lab[1],{z:h*.62,c:'#fff',halo:0})+'</g>',this.op)):this};
/* graph axes from corner (x,y), size w by h */
P.ax=function(x,y,w,h,xl,yl,o){this.v(x,y,x+w,y,'K',2.6).v(x,y,x,y-h,'K',2.6);if(xl)/[ |]/.test(xl)?this.t(x+w,y+28,xl,'K',18,'end'):this.m(x+w-4,y+29,xl,'K',23);if(yl)/[ |]/.test(yl)?this.t(x+6,y-h-14,yl,'K',18,'start'):this.m(x-20,y-h+12,yl,'K',23);return this};
/* curve y=fn(u) for u in [a,b]; X,Y turn values into places */
P.cv=function(fn,a,b,X,Y,c,w,o){for(var p=[],k=(o&&o.k)||60,i=0;i<=k;i++){var u=a+(b-a)*i/k;p.push(X(u),Y(fn(u)))}return this.l(p,c,w||4,o)};
P.chip=function(x,y,s,c,w){c=col(c,C.B);return this.op>0&&this.g>0?this.x(K.at(x,y,K.pop(this.g),'<rect x="'+-w/2+'" y="-21" width="'+w+'" height="42" rx="9" fill="#fff" stroke="'+c+'" stroke-width="2.6"/>'+K.txt(0,8,s,{i:1,z:24,c:c,halo:0}),this.op)):this};
P.blk=function(x,y,w,h,s,c,f){this.r(x-w/2,y-h/2,w,h,f||'lb',c||'B',2.6,7);return this.t(x,y+7,s,'K',18)};
/* only while the answer is at step a (or steps a to b) */
P.s=function(a,b,fn){if(typeof b==='function'){fn=b;b=a}if(this.f.i>=a-1&&this.f.i<=b-1){this.op=1;this.g=1;fn.call(this,this)}this.op=1;return this};
P.k=function(fn){fn.call(this,this);return this};

/* ---------- words ---------- */
/* the same few functions as an <audio> element, for a page that is not allowed to use one (a preview window) */
function Web(){var C=new(window.AudioContext||window.webkitAudioContext)(),buf=null,s=null,t0=0,off=0,on=false,src='',me=this;
  function halt(){if(s){s.onended=null;try{s.stop()}catch(e){}s=null}}
  function cur(){return on?Math.min(buf.duration,off+C.currentTime-t0):off}
  function run(){halt();s=C.createBufferSource();s.buffer=buf;s.connect(C.destination);s.onended=function(){off=buf.duration;on=false;me.ended=true};t0=C.currentTime;on=true;s.start(0,off)}
  me.ended=false;Object.defineProperty(me,'src',{set:function(u){halt();on=false;off=0;buf=null;src=u;me.ended=false}});
  Object.defineProperty(me,'currentTime',{get:cur,set:function(v){off=v}});
  me.pause=function(){off=cur();on=false;halt()};
  me.play=function(){var mine=src;C.resume();return new Promise(function(ok,no){var b=atob(src.split(',')[1]),a=new Uint8Array(b.length);for(var k=0;k<b.length;k++)a[k]=b.charCodeAt(k);
    if(buf)return ready(buf);C.decodeAudioData(a.buffer,ready,no);
    function ready(x){if(mine!==src)return no();buf=x;if(C.state==='running'){run();return ok()}setTimeout(function(){if(mine===src&&C.state==='running'){run();ok()}else no()},250)}})}}
/* handwriting: the same letters as the story books (Kalam, Ila Sundaram, Mynerve) and a few pen-drawn signs */
var pens=null;function hand(url,then){if(pens||!window.FontFace||!document.fonts)return pens&&pens.then(then);var u={unicodeRange:'U+31,U+49,U+5A,U+6C'},T={unicodeRange:'U+B80-BFF,U+200C,U+200D'};
  pens=Promise.all([['Kalam','kalam-400',{weight:'400'}],['Kalam','kalam-700',{weight:'700'}],['Kalam','clear-400',{weight:'400',unicodeRange:u.unicodeRange}],['Kalam','clear-700',{weight:'700',unicodeRange:u.unicodeRange}],['SbTam','tamil-hand',T],['SbMyn','greek-400',{}],['SbPen','pen-400',{}]].map(function(f){
    var x=new FontFace(f[0],'url('+url(f[1])+')',f[2]);return x.load().then(function(y){document.fonts.add(y)},function(){})}));return pens.then(then)}
var UI={en:{prev:'Previous',next:'Next',auto:'Auto play',pause:'Pause',reset:'Start again',full:'Full screen',nofull:'Close full screen',step:'Step',unit:'Unit',mark:'5-mark question',keys:'Space or → : next step',ques:'Question',open:'Opening…',bad:'This could not be opened. Please check the internet connection.',retry:'Try again',von:'Voice on',voff:'Voice off',vtap:'Tap to hear',vget:'Getting the voice…',cont:'Continue',dl:'Download',dlt:'Download as video',dls:'The video plays without internet, on a phone, a computer or a smart TV.',one:'This answer',all:'All answers of this unit',vids:'videos',dl1:'The video is being saved. Look in the Downloads folder.',dln:'Getting video {a} of {b}. Please keep this page open.',dlz:'Saved as one ZIP file. Look in the Downloads folder and open it to get the videos.',dlx:'This could not be downloaded. Please check the internet connection and try again.',shut:'Close'},
 ta:{prev:'முந்தைய படி',next:'அடுத்த படி',auto:'தானாக இயக்கு',pause:'நிறுத்து',reset:'மீண்டும் தொடங்கு',full:'முழுத்திரை',nofull:'முழுத்திரையை மூடு',step:'படி',unit:'அலகு',mark:'5 மதிப்பெண் வினா',keys:'Space அல்லது → : அடுத்த படி',ques:'வினா',open:'திறக்கிறது…',bad:'திறக்க முடியவில்லை. இணைய இணைப்பைச் சரிபாருங்கள்.',retry:'மீண்டும் முயல்க',von:'குரல் உண்டு',voff:'குரல் இல்லை',vtap:'குரலைக் கேட்க',vget:'குரல் வருகிறது…',cont:'தொடர்க',dl:'பதிவிறக்கு',dlt:'காணொலியாகப் பதிவிறக்கு',dls:'இந்தக் காணொலியை இணையம் இல்லாமலும் கைபேசி, கணினி, ஸ்மார்ட் டிவி ஆகியவற்றில் பார்க்கலாம்.',one:'இந்த விடை',all:'இந்த அலகின் எல்லா விடைகளும்',vids:'காணொலிகள்',dl1:'காணொலி சேமிக்கப்படுகிறது. Downloads கோப்புறையில் பார்க்கவும்.',dln:'காணொலி {a} / {b} வருகிறது. இந்தப் பக்கத்தை மூட வேண்டாம்.',dlz:'ஒரே ZIP கோப்பாகச் சேமிக்கப்பட்டது. Downloads கோப்புறையில் அதைத் திறந்தால் காணொலிகள் கிடைக்கும்.',dlx:'பதிவிறக்க முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலவும்.',shut:'மூடு'}};

var LES={en:['Electrostatics','Current Electricity','Magnetism and Magnetic Effects of Electric Current','Electromagnetic Induction and Alternating Current','Electromagnetic Waves','Ray Optics','Wave Optics','Dual Nature of Radiation and Matter','Atomic and Nuclear Physics','Electronics and Communication','Recent Developments in Physics'],
 ta:['நிலை மின்னியல்','மின்னோட்டவியல்','காந்தவியல் மற்றும் மின்னோட்டத்தின் காந்த விளைவுகள்','மின்காந்தத்தூண்டலும் மாறுதிசை மின்னோட்டமும்','மின்காந்த அலைகள்','கதிர் ஒளியியல்','அலை ஒளியியல்','கதிர்வீச்சு மற்றும் பருப்பொருளின் இருமைப்பண்பு','அணு மற்றும் அணுக்கரு இயற்பியல்','எலக்ட்ரானியல் மற்றும் தகவல் தொடர்பு அமைப்புகள்','இயற்பியலின் அண்மைக்கால வளர்ச்சிகள்']};
var CSS=':host{all:initial;display:block}*{box-sizing:border-box}[hidden]{display:none!important}'
+'.shell{--ink:#14233b;--mut:#51617a;--ln:#d5dce6;--acc:#1d4ed8;container-type:inline-size;font-family:"Source Sans 3","Noto Sans Tamil",system-ui,-apple-system,"Segoe UI","Nirmala UI",sans-serif;color:var(--ink);line-height:1.4;-webkit-text-size-adjust:100%;outline:0}'
+'button,select{font:inherit;color:inherit}button{cursor:pointer}:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}'
+'.fit{display:grid;gap:12px}.top{display:flex;gap:10px;justify-content:flex-end;align-items:center}.top.many{display:grid;grid-template-columns:1fr auto}.top.many #qs{grid-column:1/3;grid-row:2}.top select{width:100%;min-width:0;text-overflow:ellipsis;min-height:44px;padding:.35rem .6rem;border:1px solid var(--ln);border-radius:10px;background:#fff;font-size:1rem}'
+'.lang{display:flex;border:1.5px solid var(--ink);border-radius:11px;overflow:hidden;flex:none}.lang button{min-height:44px;min-width:5.6rem;padding:0 1rem;border:0;background:#fff;font-weight:700;font-size:1rem}.lang button[aria-pressed=true]{background:var(--ink);color:#fff}'
+'.card{background:#fff;border:1px solid var(--ln);border-radius:12px;overflow:hidden;display:grid;grid-template-rows:auto minmax(0,1fr) auto;box-shadow:0 2px 14px rgba(20,35,59,.09)}'
+'.hd{padding:.7rem 1rem .6rem;border-bottom:2.5px solid var(--ink);display:flex;flex-wrap:wrap;gap:.1rem 1rem;justify-content:space-between;align-items:baseline}.hd h2{margin:0;font-size:clamp(1.3rem,1rem + 1.5cqw,2.2rem);line-height:1.2}.hd small{font-size:clamp(.88rem,.75rem + .45cqw,1.15rem);color:var(--mut)}.hd p{margin:.15rem 0 0;flex:1 0 100%;font-size:clamp(1rem,.8rem + .6cqw,1.4rem);color:var(--ink)}'
+'.bd{display:grid;min-height:0}.fig{display:grid;grid-template-rows:minmax(0,1fr) auto;min-width:0;min-height:0}.fig svg{display:block;width:100%;height:auto;max-height:max(270px,calc(100vh - 470px));font-family:inherit}.fig svg .sy{font-family:"STIX Two Text",Cambria,"Times New Roman","Noto Serif",serif;font-style:italic}'
+'.tip{margin:0;padding:.35rem .8rem .55rem;text-align:center;font-size:clamp(.98rem,.8rem + .5cqw,1.3rem);line-height:1.35;color:var(--mut);min-height:3.6em;display:grid;place-items:center;text-wrap:balance}.tip b{color:var(--ink)}'
/* the answer is written by hand on a ruled page: every block is a whole number of ruled lines (see snap) */
+'.pw{position:relative;min-height:0;min-width:0;border-top:1px solid var(--ln);background:#fffdf5}.pg{--fs:clamp(1.06rem,.82rem + .7cqw,1.7rem);--L:calc(var(--fs)*1.64);--rule:rgba(74,120,190,.38);--hand:Kalam,SbTam,SbMyn,SbPen,"Segoe Print","Comic Sans MS","Noto Sans Tamil","Nirmala UI",cursive;margin:0;padding:calc(var(--L)*.5) 0 var(--L) 0;list-style:none;overflow:auto;height:19rem;font-family:var(--hand);font-size:var(--fs);line-height:var(--L);color:#1b2a55;scroll-behavior:smooth;overscroll-behavior:contain;background:linear-gradient(to right,transparent calc(var(--fs)*2.05),#e07b7b calc(var(--fs)*2.05),#e07b7b calc(var(--fs)*2.05 + 1.5px),transparent calc(var(--fs)*2.05 + 1.5px)) local,repeating-linear-gradient(to bottom,transparent 0,transparent calc(var(--L) - 1.2px),var(--rule) calc(var(--L) - 1.2px),var(--rule) var(--L)) 0 calc(var(--L)*.5 - var(--fs)*.47) local,#fffdf5}'
+'.pt{position:relative;padding:0 .6rem 0 calc(var(--fs)*2.45)}.pt.now{background:rgba(255,226,110,.2)}.pt h3{margin:0;font-size:1em;font-weight:700;line-height:var(--L);color:#8c1d2f}.pt .nm{position:absolute;left:0;width:calc(var(--fs)*1.95);text-align:center}.pt.now .nm::before{content:"";position:absolute;left:50%;top:50%;width:1.6em;height:1.5em;margin:-.72em 0 0 -.84em;border:.1em solid var(--acc);border-radius:48% 52% 45% 55%/55% 47% 53% 45%;transform:rotate(-8deg)}'
+'.r{opacity:0;transition:opacity .35s}.r.in{opacity:1}.pt p{margin:0}.m,.eq,.box{font-family:var(--hand);font-weight:400;white-space:nowrap}.m i,.eq i,.box i{font-style:normal}.m{padding:0 .06em}.pt p .fr{font-size:.82em;line-height:1}.pt p .m .fr>span:last-child{padding-top:.06em}'
+'.eq{display:flex;align-items:center;gap:.6em;margin:0;font-size:calc(var(--fs)*1.08);line-height:var(--L)}.eq>span:first-child{display:flex;flex-wrap:wrap;align-items:center;column-gap:.26em;flex:1;min-width:0}.eq em{font-style:normal;color:var(--mut);font-size:.92em}.eq .r{padding:0 .1em;border-radius:.2em;clip-path:inset(-60% 100% -60% -10%);transition:opacity .1s,clip-path .45s linear,background .5s}.eq .r.in{clip-path:inset(-60% -15% -60% -10%)}.eq .r.hot{background:rgba(255,221,110,.6)}.eq .go{color:var(--mut)}.eq .rs{display:inline-flex;align-items:center;column-gap:.3em}.eq.t,.box.t{padding-bottom:calc(var(--fs)*.42)}'
+'.cut,.x.cut{position:relative}.cut::after{content:"";position:absolute;left:0;right:0;top:50%;height:.11em;border-radius:1em;background:#e02d1f;transform:rotate(-16deg)}.x{position:relative}'
+'.box{display:flex;align-items:center;justify-content:center;width:fit-content;margin:0 auto;font-size:calc(var(--fs)*1.1);line-height:var(--L);max-width:100%;white-space:normal;text-align:center;position:relative;padding:0 1.1em}.box::before{content:"";position:absolute;inset:.06em 0 .12em;border:.11em solid var(--acc);border-radius:1.1em .5em 1.3em .4em/.5em 1.2em .4em 1.1em;background:rgba(255,255,255,.55);z-index:-1}.box{z-index:0}.box>span{display:block}.box .ovl{line-height:.98}.box:has(.ovl)::before{top:-.14em}'
+'.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.2;margin:.08em .12em}.fr>span{padding:0 .22em}.fr>span:first-child{border-bottom:.075em solid currentColor}.vec,.hat{position:relative;display:inline-block;line-height:1.2}.vec::before,.hat::before{content:"";position:absolute;left:.04em;right:-.1em;top:-.18em;height:.3em;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 30 12%27 preserveAspectRatio=%27none%27%3E%3Cpath d=%27M1 6h26M21 1.500l6.500 4.500-6.500 4.500%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%272.2%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 30 12%27 preserveAspectRatio=%27none%27%3E%3Cpath d=%27M1 6h26M21 1.500l6.500 4.500-6.500 4.500%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%272.2%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E") center/100% 100% no-repeat}.hat::before{left:.02em;right:-.1em;top:-.14em;height:.26em;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 20 10%27%3E%3Cpath d=%27M3 8l7-6 7 6%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%272.4%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 20 10%27%3E%3Cpath d=%27M3 8l7-6 7 6%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%272.4%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E") center/contain no-repeat}.lc::before{top:.03em}.rt{display:inline-flex;align-items:stretch;vertical-align:middle;margin:0 .1em}.rt svg{width:.62em;height:auto;flex:none;overflow:visible}.rt>span{border-top:.075em solid currentColor;padding:.06em .1em 0}.fn{padding:0 .12em}.ar{margin:0 .3em}.ovl{display:inline-block;border-top:.075em solid currentColor;line-height:1.05}.lim{display:inline-flex;flex-direction:column;vertical-align:middle;font-size:.62em;line-height:1.5;margin:0 .15em 0 -.05em}.lim.nu{text-align:right;margin:0 .06em 0 .1em}.lim>span:first-child{margin-left:.35em}.big{display:inline-flex;align-items:center;vertical-align:middle;white-space:pre}.big::before,.big::after{font-size:2em;line-height:1;font-weight:400;transform:scaleX(.7) translateY(-.05em)}.big.p::before{content:"("}.big.p::after{content:")"}.big.b::before{content:"["}.big.b::after{content:"]"}.big.m::before,.big.m::after{content:"|"}.w{font-size:.95em;white-space:normal}.fr sub,.fr sup{line-height:0}sub,sup{font-size:.68em;line-height:0;position:relative;vertical-align:baseline}sup{top:-.45em}sub{top:.24em}'
+'.ft{display:grid;grid-template-columns:auto 1fr auto;gap:.9rem;align-items:center;padding:.25rem 1rem;border-top:1px solid var(--ln);background:#f3f5f9;color:var(--mut);font-size:.95rem}.bar{display:flex;gap:4px}.bar button{flex:1;min-width:0;height:34px;padding:0;border:0;background:none;display:grid;align-items:center}.bar span{display:block;height:7px;border-radius:7px;background:var(--ln);overflow:hidden}.bar i{display:block;height:100%;width:0;background:var(--acc)}.ft kbd{font:inherit;display:none}'
+'.cw{display:contents}.ctl,.ctl2{display:grid;gap:8px;margin-top:10px;grid-template-columns:1fr 1fr 1fr}.ctl2{grid-template-columns:1fr 1fr}.ctl2.tri{grid-template-columns:1fr 1fr 1fr}.cw [data-do=voice][aria-pressed=true]{border-color:#0a7050;color:#0a7050;background:#eaf6f0}.cw [data-do=voice][aria-pressed=false]{color:#51617a}.ctl{position:sticky;bottom:calc(var(--fv-b,0px) + 6px);z-index:2}.cw button{min-height:50px;padding:.3rem .5rem;border-radius:11px;border:1.5px solid var(--ink);background:#fff;font-weight:700;font-size:1rem;line-height:1.2}.cw .nx{background:var(--acc);border-color:var(--acc);color:#fff}.cw button:disabled{color:#8b97a9;border-color:#b9c3d1;cursor:default}.cw .nx:disabled{background:#dfe5ee}'
+'.msg{padding:44px 16px;text-align:center}.msg button{min-height:44px;padding:.4rem 1.2rem;border-radius:11px;border:1.5px solid var(--ink);background:#fff;font-weight:700;margin-top:12px}'
+'@container (min-width:760px){.top.many{grid-template-columns:minmax(0,1fr) minmax(0,2fr) auto}.top.many #qs{grid-column:auto;grid-row:auto}.fig svg{max-height:max(290px,calc(100vh - 330px))}.bd{grid-template-columns:52fr 48fr}.pw{border-top:0;border-left:1px solid var(--ln)}.pg{position:absolute;inset:0;height:auto}.ft kbd{display:block}.cw{display:flex;justify-content:center;gap:8px;margin-top:10px}.ctl,.ctl2{position:static;display:flex;margin:0}.cw button{padding:.3rem 1.4rem}.tip{min-height:3.2em}}'
+'.shell.fullv{position:fixed;inset:0;z-index:9999;background:#e6ebf3}.fullv .fit{height:100%;grid-template-rows:auto minmax(0,1fr) auto auto;gap:8px;padding:8px max(8px,env(safe-area-inset-right,0px)) max(8px,env(safe-area-inset-bottom,0px)) max(8px,env(safe-area-inset-left,0px))}.fullv #body{display:contents}.fullv .cw,.fullv .ctl,.fullv .ctl2{margin-top:0}.fullv .top.many{grid-template-columns:1fr auto}.fullv .top.many #qs{display:none}.fullv .bd{grid-template-rows:minmax(0,57fr) minmax(0,43fr)}.fullv .hd p{display:none}.fullv .fig svg{height:100%;max-height:none}.fullv .pg{position:absolute;inset:0;height:auto}'
+'@container (min-width:760px){.fullv .bd{grid-template-rows:minmax(0,1fr)}.fullv .fit{grid-template-rows:minmax(0,1fr) auto}.fullv .top{position:absolute;right:max(8px,env(safe-area-inset-right,0px));bottom:max(8px,env(safe-area-inset-bottom,0px));height:50px}.fullv .top select{display:none}.fullv .hd p{display:block}}@container (min-width:760px) and (max-width:1100px){.fullv .top{top:14px;right:16px;bottom:auto}.fullv .hd{min-height:58px}.fullv .hd small{display:none}}@media(max-height:560px){.fullv .hd{padding:.25rem 1rem}.fullv .hd p,.fullv .tip,.fullv .ft kbd{display:none!important}.fullv .hd h2{font-size:1.2rem}.fullv .ft{padding:0 1rem}.fullv .cw button{min-height:42px;padding:.2rem .7rem}.fullv .top,.fullv .lang button{height:42px;min-height:0}.fullv .pg{font-size:1.05rem}}'
+'.ctl2.two{grid-template-columns:1fr 1fr}.fullv [data-do=dl],.fullv .dl{display:none!important}.cw [data-do=dl]{border-color:#7a1f2b;color:#7a1f2b}.dl{margin:12px auto 0;max-width:640px;background:#fff;border:1.5px solid var(--ln);border-radius:14px;padding:16px;font-size:1.05rem}.dl[hidden]{display:none}.dl h3{margin:0 0 4px;font-size:1.25rem}.dl p{margin:0 0 12px}.dl>b{display:block;margin:0 0 6px}.dg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 14px}.dl a,.dl button{display:grid;align-content:center;justify-items:center;min-height:56px;padding:.35rem .6rem;border-radius:11px;border:1.5px solid var(--acc);background:#fff;color:var(--acc);font:inherit;font-weight:700;line-height:1.25;text-align:center;text-decoration:none;cursor:pointer}.dl a:hover,.dl button:hover{background:#eef3fd}.dl small{font-weight:600;color:#51617a;font-size:.9rem}.dl .ds{min-height:1.5em;font-weight:600;color:#0a6a4a}.dl>button{min-height:44px;border-color:var(--ln);color:var(--ink);padding-inline:1.4rem}.top.one{grid-template-columns:minmax(0,1fr)!important}.top [hidden]{display:none!important}@container (min-width:760px){.fullv .top.one{display:none}}@media(prefers-reduced-motion:reduce){.r{transition:none!important}.pg{scroll-behavior:auto}}';

/* ---------- the player ---------- */
FM.mount=function(host,opt){
  opt=opt||{};var KEY=opt.key||'sbFive',st={id:'',lang:'en',voice:'1'};try{var sv=JSON.parse(localStorage.getItem(KEY)||'{}');for(var k in st)if(sv[k])st[k]=sv[k]}catch(e){}
  if(opt.lang)st.lang=opt.lang;if(!UI[st.lang])st.lang='en';
  function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
  var root=host.shadowRoot||host.attachShadow({mode:'open'}),$=function(q){return root.querySelector(q)},all=function(q){return [].slice.call(root.querySelectorAll(q))};
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,base=opt.base===undefined?'/books/five/':opt.base;
  root.innerHTML='<style>'+CSS+'</style><div class="shell" tabindex="-1"><div class="fit"><div class="top"><select id="us"></select><select id="qs"></select><div class="lang" role="group" aria-label="Language"><button type="button" data-l="en" lang="en">English</button><button type="button" data-l="ta" lang="ta">தமிழ்</button></div></div><div id="body"></div></div></div>';
  var S=$('.shell'),D=null,W=UI[st.lang],list=[],i=0,t=0,run=false,auto=false,hold=0,last=0,mem={},R=[],tipN=-1,scr='',clk=0;
  /* the teacher's voice: one clip per step, and a table that says where the drawing should be at each moment of the clip */
  var au=null,vs='',vt=null,vj={},vb={},vp={},sc={},vn=0,vq='',was=false,gap=15;   /* vs: '' none, load, late (still coming, the drawing has begun), play, pause, end, wait (a tap is needed) */
  function L(o){return o==null?'':typeof o==='string'?o:o[st.lang]}
  function lc(){LG=st.lang;COL=D?D.col:null}
  function pick(){W=UI[st.lang];S.lang=st.lang;all('.lang button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.l===st.lang))});
    if(!list.some(function(q){return q.id===st.id})&&list[0])st.id=list[0].id;var q=$('#qs'),u=$('#us'),me=list.filter(function(x){return x.id===st.id})[0],on=list.length>1;q.hidden=!on;u.hidden=!on||!!opt.one;$('.lang').hidden=opt.langs===false;$('.top').classList.toggle('one',!!opt.one);$('.top').classList.toggle('many',on);if(!on)return;
    q.setAttribute('aria-label',W.ques);u.setAttribute('aria-label',W.unit);
    u.innerHTML=LES[st.lang].map(function(x,k){return list.some(function(z){return z.u===k+1})?'<option value="'+(k+1)+'"'+(me.u===k+1?' selected':'')+'>'+(k+1)+'. '+esc(x)+'</option>':''}).join('');
    q.innerHTML=list.filter(function(x){return x.u===me.u}).map(function(x,k){return '<option value="'+x.id+'"'+(x.id===st.id?' selected':'')+'>'+(k+1)+'. '+(x.v&&opt.voice!==false?'\uD83D\uDD0A ':'')+esc(L(x))+'</option>'}).join('')}
  function bad(){$('#body').innerHTML='<div class="msg">'+W.bad+'<br><button type="button" data-do="load">'+W.retry+'</button></div>'}
  function hasV(){return !!(opt.voice!==false&&D&&vt&&vt[st.lang]&&vt[st.lang][i])}
  function clip(k){return st.id+'-'+st.lang+(k+1)+'.mp3'}
  function get(u,f){return fetch(u).then(function(r){if(!r.ok)throw 0;return r[f]()})}
  function twice(u,f){return get(u,f).catch(function(){return new Promise(function(ok){setTimeout(ok,1200)}).then(function(){return get(u,f)})})}
  function blob(f){return vb[f]||(vb[f]=(opt.audio&&opt.audio[f]?Promise.resolve(opt.audio[f]):twice(base+'voice/'+f+'?'+vq,'arrayBuffer').then(function(b){return URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}))})).then(function(u){vb[f].u=u;return u},function(e){delete vb[f];throw e}))}
  function table(les){return vj[les]?Promise.resolve():vp[les]||(vp[les]=twice(base+'voice/'+les+'.json','json').then(function(j){vj[les]=j},function(){delete vp[les]}))}
  function script(les){return sc[les]||(sc[les]=new Promise(function(ok,no){var s=document.createElement('script');s.src=base+les+'.js';s.onload=ok;s.onerror=function(){s.remove();delete sc[les];no()};document.head.appendChild(s)}))}
  function coming(){return vs==='load'||vs==='late'}
  function hush(){vn++;if(au)au.pause();vs=''}
  function ask(n){if(n===vn){vs='wait';run=t<D.steps[i].dur;labels()}}       /* no sound yet: the button says "Tap to hear" */
  function start(u,n){if(n!==vn)return;au.src=u;au.currentTime=0;var p=au.play();(p&&p.then?p:Promise.resolve()).then(function(){if(n!==vn)return;if(vs==='late')t=0;vs='play';labels();if(i<D.steps.length-1)blob(clip(i+1)).catch(function(){})},
    function(e){if(n===vn&&e&&e.name==='NotSupportedError'&&u.slice(0,5)==='data:'&&!(au instanceof Web)&&(window.AudioContext||window.webkitAudioContext)){au=new Web();return start(u,n)}ask(n)})}
  /* speak the step that is on screen; without a clip the drawing simply runs by its own clock */
  function speak(){hush();if(!hasV()||st.voice==='0')return;if(!au){au=new Audio();au.preload='auto'}var n=vn,f=clip(i),b=blob(f);vs='load';run=false;t=0;
    setTimeout(function(){if(n===vn&&vs==='load'){vs='late';run=true;labels()}},6000);   /* slow computer or slow internet: draw now, begin again with the voice when it comes */
    if(b.u)return start(b.u,n);b.then(function(u){start(u,n)},function(){ask(n)})}
  function at(c){var P=vt[st.lang][i],a=0,b=0,k,q;for(k=0;k<P.length;k++){q=[P[k][0],P[k][1]===undefined?D.steps[i].dur:P[k][1]];if(c<q[0])return b+(q[1]-b)*(c-a)/(q[0]-a);a=q[0];b=q[1]}return b}
  function stop(){was=auto;auto=false;run=false;if(coming()){vn++;if(au)au.pause();vs='wait';was=false}else if(vs==='play'){au.pause();vs='pause'}if(D)labels()}
  function load(){hush();vt=null;pick();D=null;auto=false;var id=st.id,row=list.filter(function(x){return x.id===id})[0],les=id.slice(0,3),V=!!(row&&row.v&&opt.voice!==false);vq=row&&row.v||'';
    if(V&&st.voice!=='0')blob(clip(0)).catch(function(){});                    /* everything is fetched together */
    if(FM.scenes[id]&&(!V||vj[les]))return open(id);$('#body').innerHTML='<div class="msg">'+W.open+'</div>';
    Promise.all([FM.scenes[id]?1:script(les),V?table(les):1]).then(function(){if(st.id===id&&!D)FM.scenes[id]?open(id):bad()},function(){if(st.id===id)bad()})}
  function open(id){D=FM.scenes[id];vt=(vj[id.slice(0,3)]||opt.times||{})[id]||null;mem={};i=0;t=0;run=true;build();speak();labels();setTimeout(reveal,900)}
  /* a sentence or an equation row, with the moments at which its parts appear */
  function part(x,k){function reg(at,cut,xs){R.push({k:k,at:at,cut:cut,xs:xs});return 'class="r" data-r="'+(R.length-1)+'"'}
    if(x.eq)return '<div class="eq"><span>'+x.eq.map(function(q){return (q[1]==='⇒'?'<span class="rs">':'')+'<span '+reg(q[0],q[3],q[4])+(q[2]?' style="color:'+q[2]+'"':'')+'>'+mq(q[1])+'</span>'}).join('')+(x.eq.some(function(q){return q[1]==='⇒'})?'</span>':'')+'</span>'+(x.no?'<em '+reg(x.eq[x.eq.length-1][0]+.4)+'>('+x.no+')</em>':'')+'</div>';
    if(x.box)return '<div '+reg(x.at).replace('"r"','"r box"')+'><span>'+mq(x.box)+'</span></div>';
    return '<p '+reg(x.at)+'>'+mk(L(x),D.col)+'</p>'}
  function row(){return list.filter(function(x){return x.id===st.id})[0]||{}}
  /* download: one video, or all videos of the lesson in one ZIP file */
  function mbs(n){return n<1e5?'0.1 MB':(n/1e6).toFixed(n<995e4?1:0)+' MB'}
  function vname(q,l,n){var d=FM.scenes[q.id],t=(d?d.t.en||d.t[0]:q.en)||q.en;return 'Unit '+q.u+' - '+(n<10?'0':'')+n+' '+String(t).replace(/[\u2018\u2019]/g,"'").replace(/[^\w\s,'().+-]/g,' ').replace(/\s+/g,' ').trim().slice(0,70)+(l==='ta'?' - Tamil':' - English')+'.mp4'}
  function vurl(q,l){return base+'video/'+q.id+'-'+l+'.mp4?'+q.d[2]}
  function panel(show){var P=$('.dl'),b=$('[data-do=dl]');if(!P||!b)return;P.hidden=!show;b.setAttribute('aria-expanded',String(show));if(!show)return;var me=row(),les=list.filter(function(x){return x.u===me.u&&x.d}),n=les.indexOf(me)+1,G=[['en','English'],['ta','தமிழ்']];
    P.innerHTML='<h3>'+W.dlt+'</h3><p>'+W.dls+'</p><b>'+W.one+'</b><div class="dg">'+G.map(function(g,k){return '<a href="'+vurl(me,g[0])+'" download="'+esc(vname(me,g[0],n))+'" data-one lang="'+g[0]+'">'+g[1]+'<small>'+mbs(me.d[k])+'</small></a>'}).join('')+'</div>'+(les.length>1?'<b>'+W.all+'</b><div class="dg">'+G.map(function(g,k){return '<button type="button" data-zip="'+g[0]+'" lang="'+g[0]+'">'+g[1]+'<small>'+les.length+' '+W.vids+', '+mbs(les.reduce(function(s,x){return s+x.d[k]},0))+'</small></button>'}).join('')+'</div>':'')+'<p class="ds" role="status"></p><button type="button" data-do="dl">'+W.shut+'</button>';P.scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'})}
  var CT=null;function crc(u){var c,n,k;if(!CT){CT=[];for(n=0;n<256;n++){c=n;for(k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;CT[n]=c>>>0}}c=-1;for(n=0;n<u.length;n++)c=CT[(c^u[n])&255]^(c>>>8);return (c^-1)>>>0}
  function zip(F){var E=new TextEncoder(),out=[],dir=[],pos=0,d=new Date(),dt=((d.getFullYear()-1980)<<25|(d.getMonth()+1)<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5)>>>0;
    function rec(sig,L){var b=new DataView(new ArrayBuffer(L.reduce(function(s,x){return s+x[0]},4))),p=4;b.setUint32(0,sig,true);L.forEach(function(x){x[0]===2?b.setUint16(p,x[1],true):b.setUint32(p,x[1],true);p+=x[0]});return b.buffer}
    F.forEach(function(f){var n=E.encode(f.n),c=crc(f.b),z=f.b.length,h=[[2,20],[2,2048],[2,0],[4,dt],[4,c],[4,z],[4,z],[2,n.length],[2,0]],a=rec(0x04034b50,h);out.push(a,n,f.b);dir.push(rec(0x02014b50,[[2,20]].concat(h,[[2,0],[2,0],[2,0],[4,0],[4,pos]])),n);pos+=a.byteLength+n.length+z});
    var s=dir.reduce(function(q,x){return q+(x.byteLength)},0);return new Blob(out.concat(dir,[rec(0x06054b50,[[2,0],[2,0],[2,F.length],[2,F.length],[4,s],[4,pos],[2,0]])]),{type:'application/zip'})}
  var busy=false;
  function many(l){if(busy)return;var me=row(),les=list.filter(function(x){return x.u===me.u&&x.d}),F=[],say=function(t){var e=$('.ds');if(e)e.textContent=t};busy=true;
    (function one(k){if(k===les.length)return Promise.resolve();say(W.dln.replace('{a}',k+1).replace('{b}',les.length));return twice(vurl(les[k],l),'arrayBuffer').then(function(b){F.push({n:vname(les[k],l,k+1),b:new Uint8Array(b)});return one(k+1)})})(0).then(function(){var a=document.createElement('a'),u=URL.createObjectURL(zip(F));a.href=u;a.download='Unit '+me.u+' - 5-mark animations - '+(l==='ta'?'Tamil':'English')+'.zip';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},60000);say(W.dlz)}).catch(function(){say(W.dlx)}).then(function(){busy=false})}
  function build(){lc();var N=D.steps.length;R=[];tipN=-1;scr='';
    $('#body').innerHTML='<div class="card"><div class="hd"><h2>'+esc(L(D.t))+'</h2><small>'+esc(opt.unit||W.unit)+' '+D.u+' · '+esc(D.les?L(D.les):LES[st.lang][D.u-1])+' · '+esc(opt.mark||W.mark)+'</small><p>'+esc(L(D.q))+'</p></div><div class="bd"><div class="fig"><svg viewBox="'+D.view+'" role="img" aria-label="'+esc(L(D.t))+'"></svg><p class="tip"></p></div><div class="pw"><ol class="pg" tabindex="0">'
      +D.steps.map(function(s,k){return '<li class="pt" data-k="'+k+'"><h3><span class="nm">'+(k+1)+'.</span>'+mk(L(s.n))+'</h3>'+s.a.map(function(x){return part(x,k)}).join('')+'</li>'}).join('')+'</ol></div></div>'
      +'<div class="ft"><span class="no"></span><div class="bar">'+D.steps.map(function(s,k){return '<button type="button" data-step="'+k+'" aria-label="'+W.step+' '+(k+1)+': '+esc(L(s.n))+'" title="'+(k+1)+'. '+esc(L(s.n))+'"><span><i></i></span></button>'}).join('')+'</div><kbd>'+W.keys+'</kbd></div></div>'
      +'<div class="cw"><div class="ctl"><button type="button" data-do="prev">\u2190 '+W.prev+'</button><button type="button" class="nx" data-do="next">'+W.next+' \u2192</button><button type="button" data-do="auto"></button></div><div class="ctl2'+(vt&&opt.voice!==false?row().d?' two':' tri':row().d?' tri':'')+'">'+(vt&&opt.voice!==false?'<button type="button" data-do="voice"></button>':'')+'<button type="button" data-do="reset">'+W.reset+'</button><button type="button" data-do="full"></button>'+(row().d?'<button type="button" data-do="dl" aria-expanded="false">↓ '+W.dl+'</button>':'')+'</div></div><div class="dl" hidden></div>';
    R.forEach(function(r,k){r.e=$('[data-r="'+k+'"]');r.xe=r.xs?[].slice.call(r.e.querySelectorAll('.x')):[];r.b=r.e.closest('p,.eq,.box')});labels();frame(0)}
  function labels(){if(!$('.ctl'))return;var vb2=$('[data-do=voice]'),on=st.voice!=='0';$('[data-do=auto]').textContent=vs==='wait'&&on?'\uD83D\uDD0A '+W.vtap:auto||vs==='play'?W.pause:'\u25B6 '+(vs==='pause'?W.cont:W.auto);if(vb2){vb2.setAttribute('aria-pressed',String(on));vb2.textContent=(on?'\uD83D\uDD0A ':'\uD83D\uDD07 ')+(on?coming()?W.vget:W.von:W.voff)}$('[data-do=full]').textContent=S.classList.contains('fullv')?W.nofull:W.full;$('[data-do=prev]').disabled=i===0;$('[data-do=next]').disabled=i===D.steps.length-1;$('.no').textContent=W.step+' '+(i+1)+' / '+D.steps.length}
  function frame(dt){lc();var s=D.steps[i],T=still?s.dur:t;clk+=still?0:dt;
    $('.fig svg').innerHTML=D.draw(K,{i:i,t:T,c:clk,dt:still?0:dt,mem:mem,lang:st.lang,
      p:function(k,a,b){return i<k?0:i>k?1:K.ez((T-a)/(b-a))},           /* 0 to 1 between two moments of step k */
      o:function(k,a){return i<k?0:i>k?1:K.pop((T-a)/.45)},              /* pop in at one moment of step k */
      in:function(k,a,b){return i===k&&T>=a&&T<b?Math.min(1,(T-a)/.3,(b-T)/.3):0}}); /* only between two moments */
    all('.pt').forEach(function(e,k){e.hidden=k>i;e.classList.toggle('now',k===i)});
    var pb=null;R.forEach(function(r){var d=r.k<i?1e9:r.k>i?-1:T,c=r.e.classList;if(r.b!==pb){pb=r.b;pb.hidden=d<r.at-.05}c.toggle('in',d>=r.at);c.toggle('hot',r.k===i&&d>=r.at&&d<r.at+.9);c.toggle('cut',r.cut!=null&&d>=r.cut);r.xe.forEach(function(x,j){x.classList.toggle('cut',d>=r.xs[j])})});
    for(var j=0,m=0;j<s.tip.length;j++)if(T>=s.tip[j].at)m=j;if(tipN!==i+':'+m){tipN=i+':'+m;$('.tip').innerHTML='<span>'+mk(L(s.tip[m]),D.col)+'</span>'}
    all('.bar i').forEach(function(e,k){e.style.width=(k<i?100:k>i?0:100*K.cl(t/s.dur))+'%'});
    snap();follow()}
  /* each block takes a whole number of ruled lines, so the writing stays on the lines */
  var Lp=0,wd=0;
  function unsnap(){all('.pg [data-s]').forEach(function(e){e.style.height=e.style.fontSize='';e.removeAttribute('data-s');e.classList.remove('t')});Lp=0;scr=''}
  function snap(){var g=$('.pg');if(!g||!g.clientWidth)return;if(g.clientWidth!==wd){wd=g.clientWidth;unsnap()}var q=all('.pt:not([hidden]) h3:not([data-s]),.pt:not([hidden]) p:not([data-s]):not([hidden]),.pt:not([hidden]) .eq:not([data-s]):not([hidden]),.pt:not([hidden]) .box:not([data-s]):not([hidden])');if(!q.length)return;
    if(!Lp)Lp=parseFloat(getComputedStyle(g).lineHeight)||28;
    q.forEach(function(e){if(!/eq|box/.test(e.className))return;var w=e.clientWidth,x=Math.max(e.scrollWidth,e.firstChild.scrollWidth+(e.children[1]?e.children[1].offsetWidth+10:0));if(x>w+1&&w>50)e.style.fontSize=(parseFloat(getComputedStyle(e).fontSize)*Math.max(.6,w/x*.985)).toFixed(2)+'px'});   /* a long equation is written smaller */
    var h=q.map(function(e){return e.offsetHeight});
    q.forEach(function(e,k){var n=Math.max(1,Math.ceil(h[k]/Lp-.14));e.setAttribute('data-s',n);e.style.height=n*Lp+'px';if(n===2&&!/^(P|H3)$/.test(e.tagName))e.classList.add('t')})}
  /* keep the line that has just been written in view */
  function follow(){if(!Lp)return;var g=$('.pg'),li=all('.pt')[i],r=null;R.forEach(function(x){if(x.k===i&&x.e.classList.contains('in'))r=x});
    var hid=Math.max(0,Math.round((g.getBoundingClientRect().bottom-$('.ctl').getBoundingClientRect().top+6)/8)*8);if(hid>g.clientHeight-90)hid=0; /* the part of the box behind the buttons on a phone */
    var vh=g.clientHeight-hid,key=i+':'+(r?R.indexOf(r):-1)+':'+vh;if(key===scr)return;scr=key;g.style.paddingBottom=hid?'calc(1rem + '+hid+'px)':'';
    var top=li.offsetTop-g.offsetTop-6,e=r?(r.e.closest('.eq,.box,p')||r.e):li,o=g.getBoundingClientRect(),b=e.getBoundingClientRect().bottom-o.top+g.scrollTop+14,want=Math.max(0,li.offsetHeight+12<=vh?li.offsetTop+li.offsetHeight+10-vh:Math.max(top,b-vh));g.scrollTop=Lp?Math.ceil(want/Lp-.05)*Lp:want}
  /* on a phone: bring the drawing and the page into view when the page is almost hidden behind the buttons */
  function reveal(){var g=$('.pg'),c=$('.ctl');if(!g||S.classList.contains('fullv')||!host.offsetWidth||host.offsetWidth>=760)return;var a=g.getBoundingClientRect().top,b=c.getBoundingClientRect().top;if(b-a<150&&b>200){var y=$('.bd').getBoundingClientRect().top-4;if(y>0)window.scrollTo({top:window.pageYOffset+Math.min(y,a-b+300),behavior:still?'auto':'smooth'})}}
  function go(k){i=Math.max(0,Math.min(D.steps.length-1,k));t=0;hold=0;run=true;speak();labels();frame(0);reveal()}
  function tick(now){if(opt.film)return;requestAnimationFrame(tick);if(now-last<gap)return;var dt=Math.min(.1,(now-last)/1000||0);last=now;if(!D)return;if(!host.offsetWidth){if(vs==='play'||coming())stop();return}
    if(vs==='play'){t=Math.max(t,at(au.currentTime));if(au.ended){t=D.steps[i].dur;vs='end';hold=.8;labels()}}
    else if(vs==='load'||vs==='pause'){if(vs==='load')dt=0}
    else if(run){t+=dt;if(t>=D.steps[i].dur){t=D.steps[i].dur;run=false;hold=0}}
    else if(auto){hold+=dt;if(hold>1.6&&vs!=='late'){if(i<D.steps.length-1)return go(i+1);auto=false;labels()}}
    if(run||vs==='play'||!still){var c0=performance.now();frame(dt);gap=gap*.85+.15*Math.max(15,Math.min(80,(performance.now()-c0)*3))}}   /* a slow computer draws fewer pictures, so the voice stays smooth */
  function full(){var on=!S.classList.contains('fullv');S.classList.toggle('fullv',on);document.documentElement.style.overflow=on?'hidden':'';scr='';
    if(on){if(host.requestFullscreen)host.requestFullscreen().then(function(){S.dataset.api='1'},function(){})}else{delete S.dataset.api;if(document.fullscreenElement)document.exitFullscreen().catch(function(){})}labels();S.focus({preventScroll:true})}
  document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&S.dataset.api&&S.classList.contains('fullv'))full()});
  function act(a){if(a==='load')return load();if(!D)return;
    if(a==='next'){if(i<D.steps.length-1)go(i+1)}else if(a==='prev'){if(i)go(i-1)}else if(a==='reset'){auto=false;mem={};go(0)}else if(a==='full')full();else if(a==='dl')panel($('.dl').hidden);
    else if(a==='voice'){if(vs==='wait'&&st.voice!=='0')return go(i);st.voice=st.voice==='0'?'1':'0';save();if(st.voice==='0'){hush();run=t<D.steps[i].dur;labels()}else go(i)}
    else if(a==='auto'){if(vs==='wait'&&st.voice!=='0')return go(i);if(vs==='play'||(coming()&&auto))return stop();if(vs==='pause'){auto=was;vs='play';au.play().catch(function(){});return labels()}
      if(auto){auto=false;run=false}else{auto=true;if(t>=D.steps[i].dur&&i===D.steps.length-1)go(0);else if(t<D.steps[i].dur)run=true;else hold=9}labels()}}
  root.addEventListener('click',function(e){var o=e.target.closest('[data-one]');if(o){$('.ds').textContent=W.dl1;return}var b=e.target.closest('button');if(!b)return;if(b.dataset.zip)return many(b.dataset.zip);
    if(b.dataset.l){if(b.dataset.l===st.lang)return;st.lang=b.dataset.l;save();pick();if(D){build();if(hasV()&&st.voice!=='0')go(i);else if(vs){hush();labels()}}else if(list.length)load()}
    else if(b.dataset.step!==undefined)go(+b.dataset.step);else if(b.dataset.do)act(b.dataset.do)});
  $('#qs').addEventListener('change',function(e){st.id=e.target.value;save();load()});
  $('#us').addEventListener('change',function(e){var q=list.filter(function(x){return x.u===+e.target.value})[0];st.id=q.id;save();load()});
  document.addEventListener('keydown',function(e){if(!D||!host.offsetWidth||e.ctrlKey||e.metaKey||e.altKey)return;var f=document.activeElement;if(f&&f!==document.body&&f!==host)return;
    var q=e.composedPath()[0],b=q&&/^(BUTTON|SELECT)$/.test(q.tagName||'');if(q&&q.tagName==='SELECT')return;
    if(e.key==='ArrowRight'||(e.key===' '&&!b)){e.preventDefault();act('next')}else if(e.key==='ArrowLeft'){e.preventDefault();act('prev')}else if(e.key==='Escape'&&S.classList.contains('fullv'))full()});
  document.addEventListener('visibilitychange',function(){if(document.hidden&&(vs==='play'||coming()))stop()});
  hand(opt.fonts?function(f){return opt.fonts[f]}:function(f){return base+'../fonts/'+f+'.woff2'},function(){if(D)unsnap()});
  requestAnimationFrame(tick);
  if(opt.list){list=opt.list;load()}else fetch(base+'index.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){list=d;load()}).catch(function(){pick();bad()});
  /* for making a video (books-src/five_film.py): one picture at second c of step k; tells if the picture has changed */
  var fs={y:0,goal:0,sig:''};
  function film(k,c,dt){var g=$('.pg'),a,n=0,z;if(k!==i){i=k;labels()}run=auto=false;vs='';t=hasV()?at(c):Math.min(c,D.steps[i].dur);g.style.scrollBehavior='auto';z=g.scrollTop;frame(dt);
    if(g.scrollTop!==z)fs.goal=g.scrollTop;fs.y=Math.abs(fs.goal-fs.y)<1?fs.goal:fs.y+(fs.goal-fs.y)*Math.min(1,dt*7);g.scrollTop=Math.round(fs.y);
    root.getAnimations().forEach(function(m){if(m.fm===undefined){m.pause();m.fm=0}m.fm+=dt*1000;n++;if(m.fm>=m.effect.getComputedTiming().endTime)m.finish();else m.currentTime=m.fm});
    all('.bar i').forEach(function(e,j){if(j===i)e.style.width=Math.round(25*K.cl(t/D.steps[i].dur))*4+'%'});
    a=$('.fig svg').innerHTML+'|'+R.map(function(q){return q.e.className}).join()+g.scrollTop+$('.tip').innerHTML+$('.bar').innerHTML+n;z=a!==fs.sig;fs.sig=a;return z||n>0}
  return {film:film,steps:function(){return D&&D.steps.map(function(q){return q.dur})},go:function(k,x){go(k);if(x!==undefined){t=Math.min(x,D.steps[i].dur);hush();run=false}frame(0)},state:function(){return {i:i,t:t,run:run,auto:auto,n:D?D.steps.length:0,voice:vs,clip:au?au.currentTime:0}},pause:function(){if(vs==='play'||coming())stop();auto=false;if(D)labels()}};
};
})();
