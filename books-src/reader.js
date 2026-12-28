/* ===== Story books: in-app reader (data in /books/*.json, PDFs beside them). Shadow DOM keeps its look separate from the app. ===== */
(function(){
  var HOST=document.getElementById('teach-books');if(!HOST)return;
  var LS='sbBooks',st={u:1,m:'en',l:'a',s:{},p:{},z:1,f:'k'};
  try{var o=JSON.parse(localStorage.getItem(LS)||'{}');if(o&&o.s){for(var k in o)st[k]=o[k]}}catch(e){}
  if(!st.p||typeof st.p!=='object')st.p={};U=st.u;if(st.m!=='ta')st.m='en';if(!st.p[K()])st.p[K()]=st.s;st.s=st.p[K()];
  /* lesson key: 1 = English medium, t1 = Tamil medium */
  function K(){return (st.m==='ta'?'t':'')+U}
  function save(){try{localStorage.setItem(LS,JSON.stringify(st))}catch(e){}}
  var LESSONS=['Electrostatics','Current Electricity','Magnetism and Magnetic Effects of Electric Current','Electromagnetic Induction and Alternating Current','Electromagnetic Waves','Ray Optics','Wave Optics','Dual Nature of Radiation and Matter','Atomic and Nuclear Physics','Electronics and Communication','Recent Developments in Physics'];
  var LTA=['நிலை மின்னியல்','மின்னோட்டவியல்','காந்தவியல் மற்றும் மின்னோட்டத்தின் காந்த விளைவுகள்','மின்காந்தத்தூண்டலும் மாறுதிசை மின்னோட்டமும்','மின்காந்த அலைகள்','கதிர் ஒளியியல்','அலை ஒளியியல்','கதிர்வீச்சு மற்றும் பருப்பொருளின் இருமைப்பண்பு','அணு மற்றும் அணுக்கரு இயற்பியல்','எலக்ட்ரானியல் மற்றும் தகவல் தொடர்பு அமைப்புகள்','இயற்பியலின் அண்மைக்கால வளர்ச்சிகள்'];
  var LVE={a:{n:'The lesson',d:'Every idea and every question, step by step'},b:{n:'Play with it',d:'What-ifs, things to try at home, small sums'},c:{n:'NEET and JEE',d:'Quick routes with their reasons, and practice'}};
  var LVT={a:{n:'பாடம்',d:'ஒவ்வொரு கருத்தும் ஒவ்வொரு வினாவும், படிப்படியாக'},b:{n:'விளையாட்டு',d:'இப்படி நடந்தால்?, வீட்டில் செய்து பார்ப்பவை, சின்னக் கணக்குகள்'},c:{n:'NEET, JEE',d:'காரணத்தோடு குறுக்கு வழிகள், நிறையப் பயிற்சி'}},LV=LVE;
  var EN={go:'Go to a concept',prep:' (being prepared)',plain:'Plain letters',hand:'Handwriting',full:'Full screen',nofull:'Close full screen',pdf:'Download as PDF',open:'Opening the book\u2026',see:'See it move',play:'Play with this idea',tough:'Tougher questions on this',read:'Read this in the lesson',prev:'Before this',next:'Next',show:'Show answer',hide:'Hide answer',tap:'Tap the answer you think is right',yes:'Yes, that is right.',no:'Not this one. Read why below.',close:'Close',small:'Smaller letters',big:'Bigger letters',which:'Choose a book'};
  var TA={go:'கருத்தைத் தேர்ந்தெடுக்க',prep:' (தயாராகிறது)',plain:'அச்செழுத்து',hand:'கையெழுத்து',full:'முழுத்திரை',nofull:'முழுத்திரையை மூடு',pdf:'PDF ஆகப் பதிவிறக்க',open:'நூல் திறக்கிறது\u2026',see:'இயங்குபடம்',play:'இதோடு விளையாடலாம்',tough:'இதில் கடினமான கேள்விகள்',read:'பாடத்தில் இதைப் படிக்க',prev:'முந்தையது',next:'அடுத்தது',show:'விடையைக் காட்டு',hide:'விடையை மறை',tap:'சரி என்று நினைக்கும் விடையைத் தொடுங்கள்',yes:'மிகச் சரி!',no:'இது இல்லை. காரணத்தைக் கீழே படியுங்கள்.',close:'மூடு',small:'எழுத்தைச் சிறிதாக்கு',big:'எழுத்தைப் பெரிதாக்கு',which:'நூலைத் தேர்ந்தெடுக்க'},W=EN;
  /* lesson data: /books/lessons.json = {no (t + no for Tamil medium):{f:file stem,v:animation id prefix,pdf:{a,b,c},a:[[name,[animation nos],page in b,page in c]],b:[[name,[..],page in a]],c:[..]}} */
  var BK=null;
  var COL=[['#ffe6d5','#8a2b12'],['#e2f0cf','#2f5a16'],['#fdf3bd','#6b4e00'],['#f3e2c6','#6a3a12']];
  var cache={},U,root,$,fontsOn=false,rt=0;
  var CSS=':host{all:initial;display:block;font-family:var(--body,system-ui,sans-serif);color:var(--ink,#2b1a17);-webkit-text-size-adjust:100%}*{box-sizing:border-box}[hidden]{display:none!important}'
  +'button,select{font:inherit;color:inherit}button{cursor:pointer}button:focus-visible,select:focus-visible,a:focus-visible{outline:3px solid var(--accent,#7a1f2b);outline-offset:2px}'
  +'.ctl{display:grid;gap:10px;background:var(--card,#fffbf4);border:1px solid var(--line,#e2d3bf);border-radius:16px;padding:14px}'
  +'.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}label{display:grid;gap:4px;font-size:.82rem;font-weight:600;color:var(--muted,#6b5650);min-width:0}'
  +'select{width:100%;min-height:44px;padding:.4rem .6rem;border:1px solid var(--line,#e2d3bf);border-radius:10px;background:var(--bg,#f5eddf);color:var(--ink,#2b1a17);font-size:1rem;text-overflow:ellipsis}'
  +'.lv{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.lv button{display:grid;gap:3px;align-content:start;text-align:left;padding:10px 12px;border-radius:12px;border:1.5px solid var(--line,#e2d3bf);background:var(--bg,#f5eddf);min-height:64px}.lv b{font-size:1rem}.lv span{font-size:.78rem;line-height:1.3;color:var(--muted,#6b5650)}'
  +'.lv button[aria-pressed=true]{border-color:var(--accent,#7a1f2b);background:var(--tint,#f1e4d1);box-shadow:inset 0 0 0 1px var(--accent,#7a1f2b)}'
  +'.ld{display:none;margin:-2px 0 0;font-size:.82rem;color:var(--muted,#6b5650)}.tools{display:flex;flex-wrap:wrap;gap:8px}.tools button,.tools a{min-height:40px;padding:.35rem .8rem;border-radius:999px;border:1px solid var(--line,#e2d3bf);background:var(--card,#fffbf4);font-size:.88rem;font-weight:600;color:var(--ink,#2b1a17);text-decoration:none;display:inline-flex;align-items:center}'
  +'.bar{height:4px;border-radius:4px;background:var(--line,#e2d3bf);overflow:hidden}.bar i{display:block;height:100%;background:var(--accent,#7a1f2b);transition:width .25s}'
  +'.nav{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.nav button{min-height:56px;padding:.5rem .9rem;border-radius:14px;border:0;background:var(--accent,#7a1f2b);color:var(--accent-ink,#fff);text-align:right;font-weight:700;line-height:1.25}.nav .pv{background:var(--card,#fffbf4);color:var(--ink,#2b1a17);border:1px solid var(--line,#e2d3bf);text-align:left}.nav small{display:block;font-weight:500;opacity:.85;font-size:.78rem}'
  +'.more{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.more button{min-height:44px;padding:.45rem .9rem;border-radius:12px;border:1.5px solid var(--accent,#7a1f2b);background:transparent;color:var(--accent,#7a1f2b);font-weight:700;font-size:.9rem;text-align:left}'
  +'.msg{padding:28px 16px;text-align:center;color:var(--muted,#6b5650)}'
  +'.full{position:fixed;inset:0;z-index:9999;overflow:auto;background:var(--bg,#f5eddf);padding:12px max(12px,env(safe-area-inset-right)) 40px max(12px,env(safe-area-inset-left))}.full .in{max-width:76rem;margin:0 auto}.full .ctl{margin-bottom:0}'
  /* the notebook page */
  +'.pp{--L:1.74em;margin-top:12px;border-radius:14px;position:relative;font-family:Kalam,SbTam,SbMyn,"Noto Sans",system-ui,sans-serif;font-size:calc(clamp(1.06rem,.6rem + 1.1vw,1.3rem)*var(--z,1));line-height:var(--L);color:#1f1f3a;background-color:var(--bg);padding:calc(var(--L)*1) .8em calc(var(--L)*1) 1.35em;box-shadow:0 1px 2px rgba(60,30,20,.12),0 10px 26px rgba(80,40,20,.12);background-image:linear-gradient(to right,transparent .72em,#dd6b6b .72em,#dd6b6b calc(.72em + 1.3px),transparent calc(.72em + 1.3px)),repeating-linear-gradient(to bottom,transparent 0,transparent calc(var(--L) - 1px),rgba(110,135,165,.34) calc(var(--L) - 1px),rgba(110,135,165,.34) var(--L));overflow-wrap:break-word}'
  +'.pp.plain{font-family:var(--body,system-ui),system-ui,sans-serif}'
  +'.b{position:relative}.mn{color:var(--hd);font-size:.8em;line-height:1.35;border-left:3px solid var(--hd);padding:.1em .5em;margin:.25em 0;font-weight:400;text-align:left;text-indent:0}'
  +'.wide .pp{padding-left:9.6em;padding-right:1.3em;background-image:linear-gradient(to right,transparent 8.6em,#dd6b6b 8.6em,#dd6b6b calc(8.6em + 1.3px),transparent calc(8.6em + 1.3px)),repeating-linear-gradient(to bottom,transparent 0,transparent calc(var(--L) - 1px),rgba(110,135,165,.34) calc(var(--L) - 1px),rgba(110,135,165,.34) var(--L))}.f,.ff,.ws>span{padding-top:.3em;margin-top:-.3em}#pg:not(.mid) table{font-size:.76em;line-height:1.35}#pg:not(.mid) td,#pg:not(.mid) th{padding:.25em .35em}#pg:not(.mid) .cap::after{content:" (tap to enlarge)";opacity:.75;font-size:.85em}#pg:not(.mid) .ta .cap::after{content:" (பெரிதாக்கத் தொடுங்கள்)"}.pp.ta{font-size:calc(clamp(1rem,.56rem + 1.05vw,1.24rem)*var(--z,1))}.wide .mn{position:absolute;right:100%;margin:0 1.6em 0 0;width:9.4em;border:0;padding:0;top:.2em}'
  +'.h,.title{font-weight:700;color:var(--hd);text-align:center;font-size:1.45em;line-height:1.2em}.title{font-size:2em}.subt{text-align:center;color:var(--hd)}.h{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.18em}'
  +'.t{font-weight:700;color:var(--hd);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.18em;font-size:1.06em}.t .mn{text-decoration:none;display:inline-block;width:100%}'
  +'.li{padding-left:1.1em;text-indent:-1.1em}.li::before{content:"\\2022";display:inline-block;width:1.1em;text-indent:0;color:var(--hd)}.li *,.st *,.pr *{text-indent:0}'
  +'.f{text-align:center;overflow-x:auto;overflow-y:hidden}.box>span{border:1.4px solid var(--hd);border-radius:.6em;padding:.3em .8em;display:inline-block;background:rgba(255,255,255,.45)}'
  +'.st,.pr{padding-left:2em;text-indent:-2em}.n{display:inline-block;font-style:normal;font-weight:700;color:var(--hd);width:2em;padding-right:.45em;text-align:right}.ff{text-align:center;overflow-x:auto;overflow-y:hidden;margin-left:-1em}'
  +'.q{font-weight:700}.ws{display:grid;grid-template-columns:1fr;column-gap:.7em}.ws .k{color:var(--hd);font-weight:400;font-size:.9em}.ws .k:empty{display:none}.ws>span{min-width:0;overflow-x:auto;overflow-y:hidden;padding-left:.9em}.an>span{font-weight:700}.mid .ws{grid-template-columns:6.4em 1fr;align-items:center}.mid .ws .k:empty{display:block}.mid .ws>span{padding-left:0}'
  +'.qq::before{content:"? ";color:var(--hd);font-weight:700}.aa{padding-left:1.1em;color:#3d3d5c}'
  +'.op{display:grid;grid-template-columns:1fr;gap:.35em;padding:.2em 0 .3em .4em}.mid .op:not(.op1){grid-template-columns:1fr 1fr}.op button{text-align:left;background:rgba(255,255,255,.5);border:1.3px solid rgba(70,60,60,.35);border-radius:.6em;padding:.15em .7em;font:inherit;line-height:1.6;min-height:44px;color:inherit}.op button.ok{border-color:#2f7a3f;background:#d9f0d9;font-weight:700}.op button.no{border-color:#b3372c;background:#fbdcd6}.op em{font-style:normal;font-size:.8em;color:var(--hd)}'
  +'.aw{padding-left:.5em;color:#33335a}.aw .k{color:var(--hd)}.sa{display:inline-block;margin:.1em 0;font:600 .82em/1.3 var(--body,system-ui),sans-serif;min-height:36px;padding:.3em .9em;border-radius:999px;border:1.3px solid var(--hd);background:rgba(255,255,255,.5);color:var(--hd)}.av{color:#26452c;background:rgba(255,255,255,.55);border-radius:.5em;padding:.1em .6em;margin:.2em 0}'
  +'.fig{text-align:center}.fig svg{display:block;margin:0 auto;width:min(100%,calc(var(--w)*.235em));height:auto;font-family:Kalam,SbTam,SbMyn,"Noto Sans",system-ui,sans-serif;cursor:zoom-in}.fig svg text{paint-order:stroke;stroke:var(--bg);stroke-width:.9px;stroke-linejoin:round}.cap{font-size:.86em;color:var(--hd);line-height:1.4}'
  +'.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.28em;margin:.12em .16em;font-size:.94em;position:relative;top:-.05em}.fr>span{padding:0 .22em;white-space:nowrap}.fr>span:first-child{border-bottom:1.2px solid currentColor;padding-bottom:.05em}.fr>span:last-child{padding-top:.12em}.fr .fr{line-height:1.2em;font-size:.84em}'
  +'sup,sub{font-size:.68em;line-height:0;position:relative;vertical-align:baseline;white-space:nowrap}sup{top:-.52em}sub{top:.28em}sup .fr{line-height:1.02em;font-size:1.05em;top:-.35em;margin:0 .05em}.fr>span:last-child:has(sup .fr){padding-top:.42em}'
  +'.rt{white-space:nowrap;display:inline-flex;align-items:center;vertical-align:middle}.rb{border-top:1.2px solid currentColor;padding:0 .15em;margin-left:-.06em;line-height:1.25}.rt:has(.fr) .rs{transform:scaleY(1.9)}.lim{display:inline-flex;flex-direction:column;vertical-align:middle;font-size:.66em;line-height:1.2em;margin:0 .25em 0 .1em}.nu{margin:0 .05em 0 .2em;text-align:right;line-height:1.12em}.br{border-top:1.2px solid currentColor;line-height:1;display:inline-block;margin:0 .06em;padding:.02em .04em 0}.br:has(.br){padding-top:.17em}'
  +'.vec,.hat{position:relative;white-space:nowrap}.hat{display:inline-block;line-height:1}.vec::before{content:"\\2192";position:absolute;left:50%;transform:translateX(-50%);top:-.62em;font-size:.72em;line-height:1;font-family:system-ui,sans-serif}.hat::before{content:"^";position:absolute;left:50%;transform:translateX(-50%);top:.02em;font-size:.85em;line-height:1}'
  +'.tb{overflow-x:auto;padding:.3em 0}table{border-collapse:collapse;width:100%;font-size:.92em;line-height:1.45}td,th{border:1px solid #77778c;padding:.25em .5em;text-align:left;vertical-align:middle;background:rgba(255,255,255,.45)}th{color:var(--hd)}'
  +'.zoom{position:fixed;inset:0;z-index:10000;background:rgba(20,12,10,.82);overflow:auto;display:grid;place-items:center;padding:16px}.zoom>div{border-radius:14px;padding:18px;width:min(1500px,max(96vw,46rem));font-size:16px}.zoom svg{display:block;width:100%;height:auto;max-height:80vh;font-family:Kalam,SbTam,SbMyn,"Noto Sans",system-ui,sans-serif}.zoom svg text{paint-order:stroke;stroke:var(--bg);stroke-width:.9px}.zoom button{margin-top:10px;min-height:44px;padding:.4rem 1.2rem;border-radius:999px;border:0;background:#7a1f2b;color:#fff;font:600 1rem system-ui,sans-serif}'
  +'@media (max-width:520px){.tb table{font-size:.8em}#pg:not(.mid) .ta table{font-size:.68em;overflow-wrap:anywhere}.tb td,.tb th{padding:.2em .32em}.lv button{min-height:44px;padding:8px;text-align:center;align-content:center}.lv b{font-size:.9rem}.lv span{display:none}.ld{display:block}.ctl{padding:12px}}@media (prefers-reduced-motion:reduce){*{transition:none!important}}';
  function face(f){try{var x=new FontFace(f[0],'url(/books/fonts/'+f[1]+'.woff2)',f[2]);document.fonts.add(x);x.load().then(later,function(){})}catch(e){}}
  var taOn=false;function tafont(){if(taOn||!window.FontFace||st.m!=='ta')return;taOn=true;face(['SbTam','tamil-hand',{unicodeRange:'U+B80-BFF,U+200C,U+200D'}])}
  function fonts(){if(fontsOn||!window.FontFace)return;fontsOn=true;[['Kalam','kalam-400',{weight:'400'}],['Kalam','kalam-700',{weight:'700'}],['Kalam','clear-400',{weight:'400',unicodeRange:'U+31,U+49,U+5A,U+6C'}],['Kalam','clear-700',{weight:'700',unicodeRange:'U+31,U+49,U+5A,U+6C'}],['SbMyn','greek-400',{}]].forEach(face)}
  function build(){
    root=HOST.attachShadow?(HOST.shadowRoot||HOST.attachShadow({mode:'open'})):HOST;
    root.innerHTML='<style>'+CSS+'</style><div class="shell"><div class="in"><div class="ctl"><div class="two"><label>Lesson<select id="les"></select></label><label>Medium<select id="med"><option value="en">English medium</option><option value="ta">Tamil medium (தமிழ் வழி)</option></select></label></div><div class="lv" role="group" aria-label="Choose a book"></div><p class="ld"></p><label><span id="cl">Go to a concept</span><select id="con"></select></label><div class="bar" aria-hidden="true"><i></i></div><div class="tools"><button type="button" id="zm" aria-label="Smaller letters">A\u2212</button><button type="button" id="zp" aria-label="Bigger letters">A+</button><button type="button" id="ft"></button><button type="button" id="fs">Full screen</button><a id="dl" download>Download as PDF</a></div></div><div id="pg" aria-live="polite"></div></div></div>';
    $=function(q){return root.querySelector(q)};
    words();
    $('.lv').addEventListener('click',function(e){var b=e.target.closest('button');if(b)go(b.dataset.l,st.s[b.dataset.l]||0)});
    $('#con').addEventListener('change',function(){go(st.l,+this.value)});
    $('#les').addEventListener('change',function(){U=st.u=+this.value;place()});
    $('#med').addEventListener('change',function(){st.m=this.value;if(!BK[K()]){for(var i=1;i<12;i++)if(BK[(st.m==='ta'?'t':'')+i]){U=st.u=i;break}}tafont();words();place()});
    $('#zm').onclick=function(){size(-.12)};$('#zp').onclick=function(){size(.12)};
    $('#ft').onclick=function(){st.f=st.f==='k'?'p':'k';save();look()};
    $('#fs').onclick=full;
    document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&$('.shell').classList.contains('full')&&$('#fs').dataset.api)full()});
    document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var z=$('.zoom');if(z)z.remove();else if($('.shell').classList.contains('full'))full()});
    if(window.ResizeObserver)new ResizeObserver(later).observe($('.in'));else window.addEventListener('resize',later);
    $('#pg').addEventListener('click',tap);
  }
  function place(){if(!st.p[K()])st.p[K()]={};st.s=st.p[K()];go(st.l,st.s[st.l]||0)}
  /* every word on the buttons, in the chosen medium */
  function words(){
    var t=st.m==='ta';W=t?TA:EN;LV=t?LVT:LVE;$('.shell').lang=t?'ta':'en';
    $('#les').innerHTML=(t?LTA:LESSONS).map(function(x,i){var on=BK[(t?'t':'')+(i+1)];return '<option value="'+(i+1)+'"'+(on?'':' disabled')+'>'+(i+1)+'. '+x+(on?'':W.prep)+'</option>'}).join('');
    $('#les').value=String(U);$('#med').value=st.m;
    $('.lv').innerHTML=['a','b','c'].map(function(k){return '<button type="button" data-l="'+k+'"><b>'+LV[k].n+'</b><span>'+LV[k].d+'</span></button>'}).join('');$('.lv').setAttribute('aria-label',W.which);
    $('#cl').textContent=W.go;$('#dl').textContent=W.pdf;$('#fs').textContent=$('.shell').classList.contains('full')?W.nofull:W.full;$('#zm').setAttribute('aria-label',W.small);$('#zp').setAttribute('aria-label',W.big);
  }
  function size(d){st.z=Math.min(2.2,Math.max(.8,Math.round((st.z+d)*100)/100));save();look()}
  function look(){var p=$('.pp');if(p){p.style.setProperty('--z',st.z);p.classList.toggle('plain',st.f!=='k')}$('#ft').textContent=st.f==='k'?W.plain:W.hand;later()}
  function full(){
    var s=$('.shell'),on=!s.classList.contains('full');s.classList.toggle('full',on);$('#fs').textContent=on?W.nofull:W.full;document.documentElement.style.overflow=on?'hidden':'';
    if(on){if(HOST.requestFullscreen){HOST.requestFullscreen().then(function(){$('#fs').dataset.api='1'},function(){})}}
    else{delete $('#fs').dataset.api;if(document.fullscreenElement)document.exitFullscreen().catch(function(){})}
    later();
  }
  /* keep every block a whole number of ruled lines, like a real notebook */
  function later(){clearTimeout(rt);rt=setTimeout(fit,60)}
  function fit(){
    var p=root&&$('.pp');if(!p||!p.offsetWidth)return;
    var fs=parseFloat(getComputedStyle(p).fontSize),em=p.offsetWidth/fs;$('#pg').classList.toggle('wide',em>44);$('#pg').classList.toggle('mid',em>27);
    var L=fs*1.74,bs=[].slice.call(p.querySelectorAll('.b'));
    bs.forEach(function(b){b.style.minHeight=''});
    var hs=bs.map(function(b){return b.getBoundingClientRect().height});
    bs.forEach(function(b,i){if(hs[i])b.style.minHeight=(Math.max(1,Math.ceil((hs[i]-4)/L))*L).toFixed(2)+'px'});
  }
  function load(l,ok,bad){
    var f=BK[K()].f+'-'+l;if(cache[f])return ok(cache[f]);
    fetch('/books/'+f+'.json').then(function(r){if(!r.ok||(r.headers.get('content-type')||'').indexOf('json')<0)throw r.status;return r.json()}).then(function(d){cache[f]=d;ok(d)}).catch(bad);
  }
  function name(l,i){var m=BK[K()][l][i];return m?m[0]:''}
  function go(l,i,quiet){
    st.l=l;st.s[l]=i;save();
    [].forEach.call(root.querySelectorAll('.lv button'),function(b){b.setAttribute('aria-pressed',b.dataset.l===l?'true':'false')});
    var n=BK[K()][l].length,a=$('#dl');$('.ld').textContent=LV[l].d;
    $('#con').innerHTML=BK[K()][l].map(function(m,j){return '<option value="'+j+'"'+(j===i?' selected':'')+'>'+(j?j+'. ':'')+m[0]+'</option>'}).join('');
    $('.bar i').style.width=(100*(i+1)/n)+'%';
    a.href='/books/'+BK[K()].f+'-'+l+'.pdf';a.setAttribute('download',BK[K()].pdf[l]+'.pdf');
    if(!cache[BK[K()].f+'-'+l])$('#pg').innerHTML='<div class="msg">'+W.open+'</div>';
    load(l,function(d){if(st.l===l&&st.s[l]===i)page(d,l,i,quiet)},function(e){
      $('#pg').innerHTML='<div class="msg">'+(e===401?'Your sign-in has ended. Please open the app again and sign in.':'The book could not be opened. Please check the internet connection.')+'<br><br><button type="button" class="sa" style="--hd:#7a1f2b" data-re="1">Try again</button></div>'});
  }
  function page(d,l,i,quiet){
    var s=d.secs[i],c=COL[i%4],m=BK[K()][l][i],n=d.secs.length,h='<div class="pp'+(st.m==='ta'?' ta':'')+'" style="--bg:'+c[0]+';--hd:'+c[1]+'">'+s.b.join('')+'</div>',x='';
    (m[1]||[]).forEach(function(t,k){var id=BK[K()].v+t;x+='<button type="button" data-vl="'+id+'">\u25B6 '+W.see+((m[1].length>1)?' ('+(k+1)+')':'')+'</button>'});
    if(l==='a'){if(m[2])x+='<button type="button" data-g="b'+m[2]+'">'+W.play+'</button>';if(m[3])x+='<button type="button" data-g="c'+m[3]+'">'+W.tough+'</button>'}
    else if(m[2])x+='<button type="button" data-g="a'+m[2]+'">'+W.read+'</button>';
    if(x)h+='<div class="more">'+x+'</div>';
    h+='<div class="nav">'+(i?'<button type="button" class="pv" data-g="'+l+(i-1)+'"><small>'+W.prev+'</small>'+name(l,i-1)+'</button>':'<span></span>')+(i+1<n?'<button type="button" data-g="'+l+(i+1)+'"><small>'+W.next+'</small>'+name(l,i+1)+'</button>':'<span></span>')+'</div>';
    $('#pg').innerHTML=h;
    [].forEach.call(root.querySelectorAll('.pp .pr'),function(p){var k=p.querySelector('.n').textContent;if(!d.ans[k])return;var w=document.createElement('div');w.innerHTML='<button type="button" class="sa" aria-expanded="false">'+W.show+'</button><div class="av" hidden>'+d.ans[k]+'</div>';p.appendChild(w)});
    [].forEach.call(root.querySelectorAll('.pp .op'),function(o){
      [].forEach.call(o.querySelectorAll(':scope>span'),function(q,j){var b=document.createElement('button');b.type='button';b.dataset.o=j;b.innerHTML=q.innerHTML;q.replaceWith(b)});
      var e=document.createElement('em');e.textContent=W.tap;o.appendChild(e);if(o.nextElementSibling&&o.nextElementSibling.classList.contains('aw'))o.nextElementSibling.hidden=true});
    look();fit();
    if(!quiet){var f=$('.shell').classList.contains('full');var y=$('#pg').getBoundingClientRect().top;if(f)$('.shell').scrollTop+=y-8;else{var tb=document.querySelector('.tabbar'),q=tb&&tb.getBoundingClientRect(),top=q&&q.top<10&&q.height<120?q.height:0;window.scrollTo(0,window.scrollY+y-top-4)}}
  }
  function tap(e){
    var b=e.target.closest('button'),v=e.target.closest('.fig svg');
    if(b&&b.dataset.re)return go(st.l,st.s[st.l]||0);
    if(b&&b.dataset.g)return go(b.dataset.g.charAt(0),+b.dataset.g.slice(1));
    if(b&&b.dataset.vl)return move(b.dataset.vl);
    if(b&&b.classList.contains('sa')){var a=b.nextElementSibling;a.hidden=!a.hidden;b.textContent=a.hidden?W.show:W.hide;b.setAttribute('aria-expanded',a.hidden?'false':'true');return fit()}
    if(b&&b.dataset.o){var o=b.parentNode,k=o.dataset.a;[].forEach.call(o.querySelectorAll('button'),function(q){q.classList.toggle('ok',q.dataset.o===k);q.classList.toggle('no',q===b&&q.dataset.o!==k)});var w=o.nextElementSibling;if(w)w.hidden=false;o.querySelector('em').textContent=b.dataset.o===k?W.yes:W.no;return fit()}
    if(v){var z=document.createElement('div'),pp=$('.pp');z.className='zoom';z.innerHTML='<div style="background:'+pp.style.getPropertyValue('--bg')+';--bg:'+pp.style.getPropertyValue('--bg')+'">'+v.outerHTML+'<button type="button">'+W.close+'</button></div>';z.onclick=function(q){if(q.target===z||q.target.tagName==='BUTTON')z.remove()};root.appendChild(z);z.querySelector('button').focus()}
  }
  function move(id){
    if($('.shell').classList.contains('full'))full();
    var a=document.querySelector('#mainSeg button[data-v="optics"]');if(!a)return;a.click();
    function see(){var p=document.getElementById('taPanel')||document.getElementById('teach-vl');if(!p)return;var y=p.getBoundingClientRect().top;window.scrollTo(0,window.scrollY+y-76)}
    setTimeout(function(){if(window.VL&&VL.goto)VL.goto(id);see();setTimeout(see,600)},80);
  }
  function lost(e){HOST.innerHTML='';if(!root)root=HOST.attachShadow?(HOST.shadowRoot||HOST.attachShadow({mode:'open'})):HOST;root.innerHTML='<p style="padding:24px;text-align:center;font:16px system-ui">'+(e===401?'Your sign-in has ended. Please open the app again and sign in.':'The books could not be opened. Please check the internet connection and tap Story books again.')+'</p>';root=null}
  function start(){if(!BK[K()]){U=st.u=1;if(!BK[K()])st.m='en'}if(!st.p[K()])st.p[K()]={};st.s=st.p[K()];tafont();if(!root)build();if(!$('.pp')){var l=LV[st.l]?st.l:'a';go(l,Math.min(st.s[l]||0,BK[K()][l].length-1),true)}else later()}
  window.bkOpen=function(){
    fonts();if(BK)return start();
    fetch('/books/lessons.json').then(function(r){if(!r.ok)throw r.status;return r.json()}).then(function(d){BK=d;start()}).catch(lost);
  };
})();
