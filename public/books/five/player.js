/* 5-mark answers, animated: figure on the left, the answer building up point by point on the right.
   One player for every question. Each question is its own file (uNN-qN.js) that calls FM.add(id, {...}). */
(function(){'use strict';
var FM=window.FM=window.FM||{};FM.scenes=FM.scenes||{};
FM.add=function(id,d){FM.scenes[id]=d};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function grab(s,i){if(s[i]!=='{')return [s[i],i+1];for(var d=0,j=i;j<s.length;j++){if(s[j]==='{')d++;else if(s[j]==='}'&&!--d)return [s.slice(i+1,j),j+1]}return [s.slice(i+1),s.length]}
/* maths: letters slanted, _ below, ^ above, ⟨top¦bottom⟩ stacked fraction, ~{..} a part that can be struck out */
function mq(s){var o='',i=0,g,c;while(i<s.length){c=s[i];
  if(c==='⟨'){for(var d=0,m=-1,e=i;e<s.length;e++){if(s[e]==='⟨')d++;else if(s[e]==='⟩'){if(!--d)break}else if(s[e]==='¦'&&d===1)m=e}o+='<span class="fr"><span>'+mq(s.slice(i+1,m))+'</span><span>'+mq(s.slice(m+1,e))+'</span></span>';i=e+1}
  else if(c==='~'){g=grab(s,i+1);o+='<span class="x">'+mq(g[0])+'</span>';i=g[1]}
  else if(c==='_'||c==='^'){g=grab(s,i+1);o+=(c==='_'?'<sub>':'<sup>')+esc(g[0])+(c==='_'?'</sub>':'</sup>');i=g[1]}
  else{o+=/[A-Za-zα-ωε]/.test(c)?'<i>'+c+'</i>':esc(c);i++}}return o}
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
K.txt=function(x,y,s,o){o=o||{};if(o.op===0)return '';var z=o.z||24,b='',i=0,g;while(i<s.length){if(s[i]==='_'){g=grab(s,i+1);b+='<tspan font-style="normal" dy="'+n(z*.24)+'" font-size="'+n(z*.68)+'">'+esc(g[0])+'</tspan><tspan dy="'+n(-z*.24)+'">\u200b</tspan>';i=g[1]}else{b+=esc(s[i]);i++}}
  return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+z+'" text-anchor="'+(o.a||'middle')+'" fill="'+(o.c||K.INK)+'" font-weight="'+(o.b||600)+'"'+(o.i?' class="sy"':'')+(o.op!==undefined?' opacity="'+n(o.op)+'"':'')+(o.halo===0?'':' style="paint-order:stroke;stroke:#fff;stroke-width:6px;stroke-linejoin:round"')+'>'+b+'</text>'};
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

/* ---------- words ---------- */
var UI={en:{prev:'Previous',next:'Next',auto:'Auto play',pause:'Pause',reset:'Start again',full:'Full screen',nofull:'Close full screen',step:'Step',unit:'Unit',mark:'5-mark question',keys:'Space or → : next step',ques:'Question',open:'Opening…',bad:'This could not be opened. Please check the internet connection.',retry:'Try again'},
 ta:{prev:'முந்தைய படி',next:'அடுத்த படி',auto:'தானாக இயக்கு',pause:'நிறுத்து',reset:'மீண்டும் தொடங்கு',full:'முழுத்திரை',nofull:'முழுத்திரையை மூடு',step:'படி',unit:'அலகு',mark:'5 மதிப்பெண் வினா',keys:'Space அல்லது → : அடுத்த படி',ques:'வினா',open:'திறக்கிறது…',bad:'திறக்க முடியவில்லை. இணைய இணைப்பைச் சரிபாருங்கள்.',retry:'மீண்டும் முயல்க'}};

var CSS=':host{all:initial;display:block}*{box-sizing:border-box}[hidden]{display:none!important}'
+'.shell{--ink:#14233b;--mut:#51617a;--ln:#d5dce6;--acc:#1d4ed8;container-type:inline-size;font-family:"Source Sans 3","Noto Sans Tamil",system-ui,-apple-system,"Segoe UI","Nirmala UI",sans-serif;color:var(--ink);line-height:1.4;-webkit-text-size-adjust:100%;outline:0}'
+'button,select{font:inherit;color:inherit}button{cursor:pointer}:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}'
+'.fit{display:grid;gap:12px}.top{display:flex;gap:10px;justify-content:flex-end;align-items:center}.top select{flex:1;min-width:0;min-height:44px;padding:.35rem .6rem;border:1px solid var(--ln);border-radius:10px;background:#fff;font-size:1rem}'
+'.lang{display:flex;border:1.5px solid var(--ink);border-radius:11px;overflow:hidden;flex:none}.lang button{min-height:44px;min-width:5.6rem;padding:0 1rem;border:0;background:#fff;font-weight:700;font-size:1rem}.lang button[aria-pressed=true]{background:var(--ink);color:#fff}'
+'.card{background:#fff;border:1px solid var(--ln);border-radius:12px;overflow:hidden;display:grid;grid-template-rows:auto minmax(0,1fr) auto;box-shadow:0 2px 14px rgba(20,35,59,.09)}'
+'.hd{padding:.7rem 1rem .6rem;border-bottom:2.5px solid var(--ink);display:flex;flex-wrap:wrap;gap:.1rem 1rem;justify-content:space-between;align-items:baseline}.hd h2{margin:0;font-size:clamp(1.3rem,1rem + 1.5cqw,2.2rem);line-height:1.2}.hd small{font-size:clamp(.88rem,.75rem + .45cqw,1.15rem);color:var(--mut)}.hd p{margin:.15rem 0 0;flex:1 0 100%;font-size:clamp(1rem,.8rem + .6cqw,1.4rem);color:var(--ink)}'
+'.bd{display:grid;min-height:0}.fig{display:grid;grid-template-rows:minmax(0,1fr) auto;min-width:0;min-height:0}.fig svg{display:block;width:100%;height:auto;max-height:max(270px,calc(100vh - 470px));font-family:inherit}.fig svg .sy{font-family:"STIX Two Text",Cambria,"Times New Roman","Noto Serif",serif;font-style:italic}'
+'.tip{margin:0;padding:.35rem .8rem .55rem;text-align:center;font-size:clamp(.98rem,.8rem + .5cqw,1.3rem);line-height:1.35;color:var(--mut);min-height:3.6em;display:grid;place-items:center;text-wrap:balance}.tip b{color:var(--ink)}'
+'.pw{position:relative;min-height:0;min-width:0;border-top:1px solid var(--ln);background:#fbfcfe}.pg{margin:0;padding:.55rem .6rem 1rem;list-style:none;overflow:auto;height:19rem;font-size:clamp(1.04rem,.8rem + .72cqw,1.75rem);line-height:1.42;scroll-behavior:smooth;overscroll-behavior:contain}'
+'.pt{padding:.4em .6em .45em .7em;border-left:4px solid transparent;border-radius:3px;margin-bottom:.15em}.pt.now{background:#e9effb;border-left-color:var(--acc)}.pt h3{margin:0;font-size:1em;font-weight:700;line-height:1.35}'
+'.r{opacity:0;transition:opacity .35s}.r.in{opacity:1}.pt p{margin:.12em 0}.m,.eq,.box{font-family:"STIX Two Text",Cambria,"Times New Roman","Noto Serif",serif;font-weight:600;white-space:nowrap}.m i,.eq i,.box i{font-style:italic}.m{padding-right:.1em}'
+'.eq{display:flex;align-items:center;gap:.6em;margin:.14em 0 .14em .3em;font-size:1.13em;min-height:1.55em}.eq>span:first-child{display:flex;flex-wrap:wrap;align-items:center;column-gap:.3em;flex:1;min-width:0}.eq em{font-style:normal;color:var(--mut);font-size:.9em}.eq .r{padding:0 .1em;border-radius:.2em;transition:opacity .3s,background .5s}.eq .r.hot{background:#ffe49a}.eq .go{color:var(--mut)}.eq .rs{display:inline-flex;align-items:center;column-gap:.3em}'
+'.cut,.x.cut{position:relative}.cut::after{content:"";position:absolute;left:0;right:0;top:50%;height:.11em;border-radius:1em;background:#e02d1f;transform:rotate(-16deg)}.x{position:relative}'
+'.box{display:table;margin:.35em auto .3em;padding:.12em 1em;border:2.5px solid var(--acc);border-radius:.45em;background:#fff;font-size:1.3em}'
+'.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.28;margin:.08em .12em}.fr>span{padding:0 .22em}.fr>span:first-child{border-bottom:.075em solid currentColor}sub,sup{font-size:.68em;line-height:0;position:relative;vertical-align:baseline}sup{top:-.45em}sub{top:.24em}'
+'.ft{display:grid;grid-template-columns:auto 1fr auto;gap:.9rem;align-items:center;padding:.25rem 1rem;border-top:1px solid var(--ln);background:#f3f5f9;color:var(--mut);font-size:.95rem}.bar{display:flex;gap:4px}.bar button{flex:1;min-width:0;height:34px;padding:0;border:0;background:none;display:grid;align-items:center}.bar span{display:block;height:7px;border-radius:7px;background:var(--ln);overflow:hidden}.bar i{display:block;height:100%;width:0;background:var(--acc)}.ft kbd{font:inherit;display:none}'
+'.cw{display:contents}.ctl,.ctl2{display:grid;gap:8px;margin-top:10px;grid-template-columns:1fr 1fr 1fr}.ctl2{grid-template-columns:1fr 1fr}.ctl{position:sticky;bottom:calc(var(--fv-b,0px) + 6px);z-index:2}.cw button{min-height:50px;padding:.3rem .5rem;border-radius:11px;border:1.5px solid var(--ink);background:#fff;font-weight:700;font-size:1rem;line-height:1.2}.cw .nx{background:var(--acc);border-color:var(--acc);color:#fff}.cw button:disabled{color:#8b97a9;border-color:#b9c3d1;cursor:default}.cw .nx:disabled{background:#dfe5ee}'
+'.msg{padding:44px 16px;text-align:center}.msg button{min-height:44px;padding:.4rem 1.2rem;border-radius:11px;border:1.5px solid var(--ink);background:#fff;font-weight:700;margin-top:12px}'
+'@container (min-width:760px){.fig svg{max-height:max(290px,calc(100vh - 330px))}.bd{grid-template-columns:52fr 48fr}.pw{border-top:0;border-left:1px solid var(--ln)}.pg{position:absolute;inset:0;height:auto}.ft kbd{display:block}.cw{display:flex;justify-content:center;gap:8px;margin-top:10px}.ctl,.ctl2{position:static;display:flex;margin:0}.cw button{padding:.3rem 1.4rem}.tip{min-height:3.2em}}'
+'.shell.fullv{position:fixed;inset:0;z-index:9999;background:#e6ebf3}.fullv .fit{height:100%;grid-template-rows:auto minmax(0,1fr) auto auto;gap:8px;padding:8px max(8px,env(safe-area-inset-right,0px)) max(8px,env(safe-area-inset-bottom,0px)) max(8px,env(safe-area-inset-left,0px))}.fullv #body{display:contents}.fullv .cw,.fullv .ctl,.fullv .ctl2{margin-top:0}.fullv .bd{grid-template-rows:minmax(0,57fr) minmax(0,43fr)}.fullv .hd p{display:none}.fullv .fig svg{height:100%;max-height:none}.fullv .pg{position:absolute;inset:0;height:auto}'
+'@container (min-width:760px){.fullv .bd{grid-template-rows:minmax(0,1fr)}.fullv .fit{grid-template-rows:minmax(0,1fr) auto}.fullv .top{position:absolute;right:max(8px,env(safe-area-inset-right,0px));bottom:max(8px,env(safe-area-inset-bottom,0px));height:50px}.fullv .top select{display:none}.fullv .hd p{display:block}}@container (min-width:760px) and (max-width:1100px){.fullv .top{top:14px;right:16px;bottom:auto}.fullv .hd{min-height:58px}.fullv .hd small{display:none}}@media(max-height:560px){.fullv .hd{padding:.25rem 1rem}.fullv .hd p,.fullv .tip,.fullv .ft kbd{display:none!important}.fullv .hd h2{font-size:1.2rem}.fullv .ft{padding:0 1rem}.fullv .cw button{min-height:42px;padding:.2rem .7rem}.fullv .top,.fullv .lang button{height:42px;min-height:0}.fullv .pg{font-size:1.05rem}}'
+'@media(prefers-reduced-motion:reduce){.r{transition:none!important}.pg{scroll-behavior:auto}}';

/* ---------- the player ---------- */
FM.mount=function(host,opt){
  opt=opt||{};var KEY='sbFive',st={id:'',lang:'en'};try{var sv=JSON.parse(localStorage.getItem(KEY)||'{}');for(var k in st)if(sv[k])st[k]=sv[k]}catch(e){}
  if(opt.lang)st.lang=opt.lang;if(!UI[st.lang])st.lang='en';
  function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
  var root=host.shadowRoot||host.attachShadow({mode:'open'}),$=function(q){return root.querySelector(q)},all=function(q){return [].slice.call(root.querySelectorAll(q))};
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,base=opt.base===undefined?'/books/five/':opt.base;
  root.innerHTML='<style>'+CSS+'</style><div class="shell" tabindex="-1"><div class="fit"><div class="top"><select id="qs"></select><div class="lang" role="group" aria-label="Language"><button type="button" data-l="en" lang="en">English</button><button type="button" data-l="ta" lang="ta">தமிழ்</button></div></div><div id="body"></div></div></div>';
  var S=$('.shell'),D=null,W=UI[st.lang],list=[],i=0,t=0,run=false,auto=false,hold=0,last=0,mem={},R=[],tipN=-1,scr='';
  function L(o){return o==null?'':typeof o==='string'?o:o[st.lang]}
  function pick(){W=UI[st.lang];S.lang=st.lang;all('.lang button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.l===st.lang))});
    if(!list.some(function(q){return q.id===st.id})&&list[0])st.id=list[0].id;var q=$('#qs'),u=0,h='';q.hidden=list.length<2;q.setAttribute('aria-label',W.ques);
    list.forEach(function(x){if(x.u!==u){h+=(u?'</optgroup>':'')+'<optgroup label="'+W.unit+' '+x.u+'">';u=x.u}h+='<option value="'+x.id+'"'+(x.id===st.id?' selected':'')+'>'+esc(L(x))+'</option>'});q.innerHTML=h+(u?'</optgroup>':'')}
  function bad(){$('#body').innerHTML='<div class="msg">'+W.bad+'<br><button type="button" data-do="load">'+W.retry+'</button></div>'}
  function load(){pick();D=null;auto=false;var id=st.id;if(FM.scenes[id])return open(id);$('#body').innerHTML='<div class="msg">'+W.open+'</div>';
    var s=document.createElement('script');s.src=base+id+'.js';s.onload=function(){if(st.id===id)FM.scenes[id]?open(id):bad()};s.onerror=function(){s.remove();bad()};document.head.appendChild(s)}
  function open(id){D=FM.scenes[id];mem={};i=0;t=0;run=true;build()}
  /* a sentence or an equation row, with the moments at which its parts appear */
  function part(x,k){function reg(at,cut,xs){R.push({k:k,at:at,cut:cut,xs:xs});return 'class="r" data-r="'+(R.length-1)+'"'}
    if(x.eq)return '<div class="eq"><span>'+x.eq.map(function(q){return (q[1]==='⇒'?'<span class="rs">':'')+'<span '+reg(q[0],q[3],q[4])+(q[2]?' style="color:'+q[2]+'"':'')+'>'+mq(q[1])+'</span>'}).join('')+(x.eq.some(function(q){return q[1]==='⇒'})?'</span>':'')+'</span>'+(x.no?'<em '+reg(x.eq[x.eq.length-1][0]+.4)+'>('+x.no+')</em>':'')+'</div>';
    if(x.box)return '<div '+reg(x.at).replace('"r"','"r box"')+'>'+mq(x.box)+'</div>';
    return '<p '+reg(x.at)+'>'+mk(L(x),D.col)+'</p>'}
  function build(){var N=D.steps.length;R=[];tipN=-1;scr='';
    $('#body').innerHTML='<div class="card"><div class="hd"><h2>'+esc(L(D.t))+'</h2><small>'+W.unit+' '+D.u+' · '+esc(L(D.les))+' · '+W.mark+'</small><p>'+esc(L(D.q))+'</p></div><div class="bd"><div class="fig"><svg viewBox="'+D.view+'" role="img" aria-label="'+esc(L(D.t))+'"></svg><p class="tip"></p></div><div class="pw"><ol class="pg" tabindex="0">'
      +D.steps.map(function(s,k){return '<li class="pt" data-k="'+k+'"><h3>'+(k+1)+'. '+mk(L(s.n))+'</h3>'+s.a.map(function(x){return part(x,k)}).join('')+'</li>'}).join('')+'</ol></div></div>'
      +'<div class="ft"><span class="no"></span><div class="bar">'+D.steps.map(function(s,k){return '<button type="button" data-step="'+k+'" aria-label="'+W.step+' '+(k+1)+': '+esc(L(s.n))+'" title="'+(k+1)+'. '+esc(L(s.n))+'"><span><i></i></span></button>'}).join('')+'</div><kbd>'+W.keys+'</kbd></div></div>'
      +'<div class="cw"><div class="ctl"><button type="button" data-do="prev">\u2190 '+W.prev+'</button><button type="button" class="nx" data-do="next">'+W.next+' \u2192</button><button type="button" data-do="auto"></button></div><div class="ctl2"><button type="button" data-do="reset">'+W.reset+'</button><button type="button" data-do="full"></button></div></div>';
    R.forEach(function(r,k){r.e=$('[data-r="'+k+'"]');r.xe=r.xs?[].slice.call(r.e.querySelectorAll('.x')):[];r.b=r.e.closest('p,.eq,.box')});labels();frame(0)}
  function labels(){if(!$('.ctl'))return;$('[data-do=auto]').textContent=auto?W.pause:'\u25B6 '+W.auto;$('[data-do=full]').textContent=S.classList.contains('fullv')?W.nofull:W.full;$('[data-do=prev]').disabled=i===0;$('[data-do=next]').disabled=i===D.steps.length-1;$('.no').textContent=W.step+' '+(i+1)+' / '+D.steps.length}
  function frame(dt){var s=D.steps[i],T=still?s.dur:t;
    $('.fig svg').innerHTML=D.draw(K,{i:i,t:T,dt:still?0:dt,mem:mem,lang:st.lang,
      p:function(k,a,b){return i<k?0:i>k?1:K.ez((T-a)/(b-a))},           /* 0 to 1 between two moments of step k */
      o:function(k,a){return i<k?0:i>k?1:K.pop((T-a)/.45)},              /* pop in at one moment of step k */
      in:function(k,a,b){return i===k&&T>=a&&T<b?Math.min(1,(T-a)/.3,(b-T)/.3):0}}); /* only between two moments */
    all('.pt').forEach(function(e,k){e.hidden=k>i;e.classList.toggle('now',k===i)});
    var pb=null;R.forEach(function(r){var d=r.k<i?1e9:r.k>i?-1:T,c=r.e.classList;if(r.b!==pb){pb=r.b;pb.hidden=d<r.at-.05}c.toggle('in',d>=r.at);c.toggle('hot',r.k===i&&d>=r.at&&d<r.at+.9);c.toggle('cut',r.cut!=null&&d>=r.cut);r.xe.forEach(function(x,j){x.classList.toggle('cut',d>=r.xs[j])})});
    for(var j=0,m=0;j<s.tip.length;j++)if(T>=s.tip[j].at)m=j;if(tipN!==i+':'+m){tipN=i+':'+m;$('.tip').innerHTML='<span>'+mk(L(s.tip[m]),D.col)+'</span>'}
    all('.bar i').forEach(function(e,k){e.style.width=(k<i?100:k>i?0:100*K.cl(t/s.dur))+'%'});
    follow()}
  /* keep the line that has just been written in view */
  function follow(){var g=$('.pg'),li=all('.pt')[i],r=null;R.forEach(function(x){if(x.k===i&&x.e.classList.contains('in'))r=x});var key=i+':'+(r?R.indexOf(r):-1)+':'+g.clientHeight;if(key===scr)return;scr=key;
    var top=li.offsetTop-g.offsetTop-6,e=r?(r.e.closest('.eq,.box,p')||r.e):li,o=g.getBoundingClientRect(),b=e.getBoundingClientRect().bottom-o.top+g.scrollTop+14,want=Math.max(0,li.offsetHeight+12<=g.clientHeight?li.offsetTop+li.offsetHeight+10-g.clientHeight:Math.max(top,b-g.clientHeight));g.scrollTop=want}
  function go(k){i=Math.max(0,Math.min(D.steps.length-1,k));t=0;hold=0;run=true;labels();frame(0)}
  function tick(now){requestAnimationFrame(tick);if(now-last<15)return;var dt=Math.min(.1,(now-last)/1000||0);last=now;if(!D||!host.offsetWidth)return;
    if(run){t+=dt;if(t>=D.steps[i].dur){t=D.steps[i].dur;run=false;hold=0}}
    else if(auto){hold+=dt;if(hold>1.6){if(i<D.steps.length-1)return go(i+1);auto=false;labels()}}
    if(run||!still)frame(dt)}
  function full(){var on=!S.classList.contains('fullv');S.classList.toggle('fullv',on);document.documentElement.style.overflow=on?'hidden':'';scr='';
    if(on){if(host.requestFullscreen)host.requestFullscreen().then(function(){S.dataset.api='1'},function(){})}else{delete S.dataset.api;if(document.fullscreenElement)document.exitFullscreen().catch(function(){})}labels();S.focus({preventScroll:true})}
  document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&S.dataset.api&&S.classList.contains('fullv'))full()});
  function act(a){if(a==='load')return load();if(!D)return;
    if(a==='next'){if(i<D.steps.length-1)go(i+1)}else if(a==='prev'){if(i)go(i-1)}else if(a==='reset'){auto=false;mem={};go(0)}else if(a==='full')full();
    else if(a==='auto'){if(auto){auto=false;run=false}else{auto=true;if(t>=D.steps[i].dur&&i===D.steps.length-1)go(0);else if(t<D.steps[i].dur)run=true;else hold=9}labels()}}
  root.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
    if(b.dataset.l){if(b.dataset.l===st.lang)return;st.lang=b.dataset.l;save();pick();if(D)build();else if(list.length)load()}
    else if(b.dataset.step!==undefined)go(+b.dataset.step);else if(b.dataset.do)act(b.dataset.do)});
  $('#qs').addEventListener('change',function(e){st.id=e.target.value;save();load()});
  document.addEventListener('keydown',function(e){if(!D||!host.offsetWidth||e.ctrlKey||e.metaKey||e.altKey)return;var f=document.activeElement;if(f&&f!==document.body&&f!==host)return;
    var q=e.composedPath()[0],b=q&&/^(BUTTON|SELECT)$/.test(q.tagName||'');if(q&&q.tagName==='SELECT')return;
    if(e.key==='ArrowRight'||(e.key===' '&&!b)){e.preventDefault();act('next')}else if(e.key==='ArrowLeft'){e.preventDefault();act('prev')}else if(e.key==='Escape'&&S.classList.contains('fullv'))full()});
  requestAnimationFrame(tick);
  if(opt.list){list=opt.list;load()}else fetch(base+'index.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){list=d;load()}).catch(function(){pick();bad()});
  return {go:function(k,x){go(k);if(x!==undefined){t=Math.min(x,D.steps[i].dur);run=false}frame(0)},state:function(){return {i:i,t:t,run:run,auto:auto,n:D?D.steps.length:0}},pause:function(){auto=false;if(D)labels()}};
};
})();
