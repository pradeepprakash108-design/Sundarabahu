/* Toppers material: handwriting and real equations (screen, PDF, Word). Needs fm.js (SBM.parse).
   SBT.html(text)          -> one line of writing as HTML: stacked fractions, roots, tall brackets, small letters
   SBT.steps(text)         -> the text as separate steps, one step on each line
   SBT.clean(text,ta)      -> without "Option (c)." (the card shows the option itself)
   SBT.opts(list)          -> the options without a printed "(a)", "(b)" ...
   SBT.page(list,answer)   -> the ruled page of an answer;  SBT.watch(node) keeps wide equations inside the page
   SBT.body(sections,ta)   -> the questions for the PDF;    SBT.docx(title,sections,ta) -> Promise of a Word file (.docx) */
(function(root){
'use strict';
var M=root.SBM,N='\u00A0',T='\u202F',D=root.document;
var REL='=≈≠≤≥∝⇒→≫≪<>',FN=/(?:^|[^A-Za-z])(?:sin|cos|tan|cot|log|ln)$/;
var UN='(?:k?V|[mμ]V|MV|[mμ]?A|[kM]?Ω|[kM]?W|mW|k?J|[μnp]?C|[μnp]?F|[mkμ]?H|m?T|N|[ckmnμ]?m|fm|m?s|min|d|h|[kMG]?Hz|[kMG]?eV|k?g|u|Å|D|m?Wb|rad|K|°C|days?|years?|electrons|turns)(?![A-Za-z\\u0370-\\u03FF])';
var U1=new RegExp('([0-9%)π]) (?='+UN+')','g'),U2=new RegExp('^ (?='+UN+')'),U3=new RegExp('((?:^|[ '+N+'])'+UN+') (?='+UN+')','g');
/* ---------- the text gets the same spelling everywhere ---------- */
function pre(s){
  return String(s==null?'':s).replace(/ +,/g,',').replace(/[ᵐˣ][⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]*/g,function(x){return '^{'+x.replace(/ᵐ/,'m').replace(/ˣ/,'x').replace(/⁻/,'−').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,function(c){return '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)})+'}'}).replace(/ᵧ/g,'_{y}')
    .replace(/√(\d+(?:\.\d+)?|[A-Zℓ](?![A-Za-z₀-₉]))/g,'√($1)').replace(/√([A-Z]{2})(?![A-Za-z])/g,'√($1)').replace(/T½/g,'T_{½}')}
/* blanks around the signs; blanks that must not break */
function space(L,inn){
  var o=[],last='',i,B=inn?N:' ';
  function words(x,first){
    var p=o[o.length-1],q=o[o.length-2];
    x=x.replace(/((?:^|[^A-Za-z])(?:sin|cos|tan|cot|log|ln))(?=[0-9\u0370-\u03FF])/g,'$1'+T).replace(/(^|[^A-Za-z\u0B80-\u0BFF])([A-Za-z0-9]{0,3}) (?=(?:sin|cos|tan|ln)(?![A-Za-z]))/g,'$1$2'+N).replace(/((?:sin|cos|tan|ln)) /g,'$1'+N);
    if(first&&p&&p[0]==='p'&&q&&q[0]==='t'&&FN.test(q[1])&&/^[0-9\u0370-\u03FF]/.test(x))x=T+x;
    x=x.replace(U1,'$1'+N).replace(U3,'$1'+N).replace(U3,'$1'+N).replace(/,(?=[A-Za-z])/g,', ');if(first&&(last==='x'||/[0-9]/.test(last)))x=x.replace(U2,N);
    return x}
  L.forEach(function(t,k){
    if(t[0]==='f'){o.push(['f',space(t[1],1),space(t[2],1)]);last='x';return}
    if(t[0]==='r'){o.push(['r',space(t[1],1)]);last='x';return}
    if(t[0]==='g'){o.push(['g',t[1],space(t[2],1),t[3]]);last='x';return}
    if(t[0]!=='t'){var z=[t[0],t[1].replace(/-/g,'−')],p=o[o.length-1],q=L[k+1],w=o[o.length-2];
      if(p&&((p[0]==='p'&&t[0]==='b')||(p[0]==='b'&&t[0]==='p'))){          /* small letters above and below at one place */
        var up=p[0]==='p'?p[1]:z[1],dn=p[0]==='p'?z[1]:p[1],nuc=q&&q[0]==='t'&&/^[A-Z]/.test(q[1])&&(!w||(w[0]==='t'&&/[\s(=]$/.test(w[1])));
        o.pop();o.push([nuc?'n':'s',up,dn])}
      else o.push(z);
      last='x';return}
    var s=t[1],r='',re=/(\s*)([=≈≠≤≥∝⇒→≫≪<>×÷+−±])(\s*)|([^=≈≠≤≥∝⇒→≫≪<>×÷+−±]+)/g,m;
    while((m=re.exec(s))){
      if(m[4]){var sp=/\s+$/.exec(m[4]),x=m[4],nx=s.charAt(re.lastIndex);if(sp&&nx){x=x.slice(0,-sp[0].length);re.lastIndex-=sp[0].length}
        if(x){r+=words(x,!r);last=x.replace(/\s+$/,'').slice(-1)||last}continue}
      var c=m[2],had=!!(o.length||r.trim());r=r.replace(/ +$/,'');var BB=(r.match(/[(\[]/g)||[]).length>(r.match(/[)\]]/g)||[]).length?N:B;
      if(REL.indexOf(c)>=0){r+=(had&&!/[(\[]$/.test(r)?(inn?N:' '):'')+c+(c==='→'&&!m[1]&&!m[3]?'':N);if(c==='→'&&!m[1]&&!m[3])r=r.replace(/[ \u00A0]→$/,'→');last=c}
      else if(c==='×'||c==='÷'){r+=N+c+N;last=c}
      else{var bin=/[A-Za-z0-9)\]}°′½¼|%\u00C0-\u024F\u0300-\u036F\u0370-\u03FF]/.test(last)&&!(m[1]&&!m[3]);
        if(bin){r+=BB+c+N;last=c}else{r+=(m[1]&&had&&!/[\u00A0 ]$/.test(r)?' ':'')+c;last=c}}}
    if(r)o.push(['t',r])});
  return o}
function tokens(s){return space(M.parse(pre(s)))}
function depth(L){var d=0;L.forEach(function(t){d=Math.max(d,t[0]==='f'?1+Math.max(depth(t[1]),depth(t[2])):t[0]==='r'?depth(t[1]):t[0]==='g'?depth(t[2]):0)});return d}
/* tokens -> words; a word never breaks */
function wordsOf(L){var o=[],c=[];function end(){if(c.length)o.push(c);c=[]}
  L.forEach(function(t){if(t[0]!=='t'){c.push(t);return}t[1].split(/( +)/).forEach(function(x){if(x==='')return;if(/^ +$/.test(x))end();else c.push(['t',x])})});end();
  /* the first sign stays with the letter before it: "v = ..." */
  var r=[];function sg(w){return w[0][0]==='t'&&REL.indexOf(w[0][1].charAt(0))>=0}
  o.forEach(function(w){var p=r[r.length-1];if(p&&sg(w)&&!sg(p)&&!p.j&&size(p)+size(w)<40){var q=p.concat([['t',N]],w);q.j=1;r[r.length-1]=q}else r.push(w)});
  /* a long product may go on in the next line, before a "×" (never between a number and its power of ten) */
  var f=[];r.forEach(function(w){if(size(w)<=22){f.push(w);return}
    var c=[],d=0;w.forEach(function(t,i){if(t[0]!=='t'){c.push(t);return}
      var x=t[1],a=0,k;for(k=0;k<x.length;k++){var h=x.charAt(k);if(h==='('||h==='[')d++;else if(h===')'||h===']')d--;
        else if(h==='×'&&!d&&(k>1||c.length)&&!(x.slice(k+2)==='10'&&w[i+1]&&w[i+1][0]==='p')){var z=x.slice(a,k-1);if(z)c.push(['t',z]);if(c.length)f.push(c);c=[];a=k}}
      if(x.slice(a))c.push(['t',x.slice(a)])});if(c.length)f.push(c)});
  return f}
function size(L){var n=0;L.forEach(function(t){n+=t[0]==='t'?t[1].length:t[0]==='f'?Math.max(size(t[1]),size(t[2])):t[0]==='r'?size(t[1])+1:t[0]==='g'?size(t[2])+2:.7*Math.max(t[1].length,(t[2]||'').length)});return n}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
/* ---------- on the page ---------- */
function put(L){return L.map(function(t){var k=t[0];
  if(k==='t')return esc(t[1]);if(k==='b')return '<sub>'+esc(t[1])+'</sub>';if(k==='p')return '<sup>'+esc(t[1])+'</sup>';
  if(k==='s'||k==='n')return '<span class="tkss'+(k==='n'?' n':'')+'"><span>'+esc(t[1])+'</span><span>'+esc(t[2])+'</span></span>';
  if(k==='f')return '<span class="fmf"><span class="fmn">'+put(t[1])+'</span><span class="fmd">'+put(t[2])+'</span></span>';
  if(k==='r')return '<span class="fmr"><span class="fms"></span><span class="fmi">'+put(t[1])+'</span></span>';
  var q=t[1]==='['?' sq':'';return '<span class="fmg"><span class="fmp'+q+'">'+t[1]+'</span><span class="fmb">'+put(t[2])+'</span><span class="fmp c'+q+'">'+t[3]+'</span></span>'}).join('')}
var MEM={};
function html(s){s=String(s==null?'':s);return MEM[s]||(MEM[s]=html0(s))}
function html0(s){return wordsOf(tokens(s)).map(function(w){var d=depth(w),r=w.some(function(t){return t[0]==='r'||t[0]==='g'});
  if(d)return '<span class="tkw k'+Math.min(4,d+1)+'"><span>'+put(w)+'</span></span>';
  if(r||w.length>1||w[0][1].indexOf(N)>=0)return '<span class="tkw">'+put(w)+'</span>';
  return put(w)}).join(' ')}
/* ---------- the steps ---------- */
var SPL=/([.;])\s+(?=[A-Z(\[|½√²³¹⁰-⁹^\u0370-\u03FF\u0B80-\u0BFF]|[a-zℓ][^\s=]{0,9}\s?=)/g;
function steps(s){
  var o=[];
  pre(s).split('\n').forEach(function(l){
    var a=[],i=0,m,d,x;SPL.lastIndex=0;
    while((m=SPL.exec(l))){x=l.slice(i,m.index);d=(l.slice(0,m.index).match(/[(\[]/g)||[]).length-(l.slice(0,m.index).match(/[)\]]/g)||[]).length;
      if(d>0||/(?:^|[\s(])(?:[JGMQ]|Fig|Q|No)$/.test(x))continue;
      if(m[1]===';'&&!/[=≈∝→]/.test(x))continue;
      a.push(x+(m[1]==='.'?'.':''));i=m.index+m[0].length}
    a.push(l.slice(i));
    a.forEach(function(y){y=y.trim();if(!y)return;var e=/[=≈∝⇒]/.test(y),p=o[o.length-1];
      if(e)o.push([1,/[A-Za-z\u0B80-\u0BFF]{4}[^=≈∝⇒]*$/.test(y.replace(/_\{[^}]*\}/g,''))?y.replace(/\s*;$/,'.'):y.replace(/\s*[.;]$/,'')]);else if(p&&!p[0]&&!p[2])p[1]+=' '+y;else o.push([0,y])});
    if(o.length)o[o.length-1][2]=1});
  return o.map(function(x){return x[1]})}
var TL='அஆஇஈஉ',LA='abcde';
function clean(t,ta){
  t=String(t==null?'':t).replace(/(^|[\s,;])(?:Correct option|Correct answer|Option|சரியான விடை|விடை|விருப்பம்)\s*:?\s*\([a-eஅஆஇஈஉ]\)\s*(?:\.(?=\s|$)|$)/g,'$1');
  if(ta)t=t.replace(/(விடை|தேர்வு|விருப்பம்)(\s*:?\s*)\(([a-e])\)/g,function(_,a,b,c){return a+b+'('+TL.charAt(LA.indexOf(c))+')'});
  return t.replace(/\s+$/,'').replace(/[ ]{2,}/g,' ').trim()}
function opts(o){var a=(o||[]).map(String),ok=a.length&&a.every(function(x,j){var m=/^\(?([a-eA-Eஅஆஇஈஉ])\)\s+/.exec(x);return m&&(m[1].toLowerCase()===LA.charAt(j)||m[1]===TL.charAt(j))});
  return ok?a.map(function(x){return x.replace(/^\(?[^\s)]\)\s+/,'')}):a}
function lab(j,ta){return '('+(ta?TL:LA).charAt(j)+')'}
function el(k,c,h){var e=D.createElement(k);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function lines(list){var o=[];(list||[]).forEach(function(t){steps(t).forEach(function(x){o.push(x)})});return o}
function page(list,ans){
  var p=el('div','tkp mxno');
  if(ans)p.append(el('p','tka',ans));
  lines(list).forEach(function(x){p.append(el('p','tks',html(x)))});
  return p}
/* an equation that is wider than the page is written smaller */
function fit(r){
  if(!r||!r.isConnected)return;
  r.querySelectorAll('.tkw').forEach(function(w){w.style.fontSize=''});
  var a=[];r.querySelectorAll('.tkw').forEach(function(w){var p=w.closest('p,.tkx,.tkn')||w.parentNode,c=getComputedStyle(p),in1=Math.max(0,parseFloat(c.paddingLeft)||0),av=p.clientWidth-in1-(parseFloat(c.paddingRight)||0),x=w.getBoundingClientRect().width;if(av>40&&x>av+.5)a.push([w,av/x])});
  a.forEach(function(z){z[0].style.fontSize=Math.max(.5,z[1]*.985).toFixed(3)+'em'})}
function watch(r){
  var w=0,t=0;function go(){clearTimeout(t);t=setTimeout(function(){fit(r)},40)}
  if(root.ResizeObserver){var ob=new ResizeObserver(function(){if(!r.isConnected){ob.disconnect();return}var x=r.clientWidth;if(x!==w){w=x;go()}});ob.observe(r)}else go();
  r.addEventListener('toggle',go,true);if(D.fonts&&D.fonts.ready)D.fonts.ready.then(go)}
/* ---------- PDF ---------- */
function body(secs,ta){
  return secs.map(function(S){var it=S.m||S.p||[];if(!it.length)return '';
    return '<h2>'+esc(S.t)+'</h2>'+it.map(function(q,i){
      var h='<div class="tkb"><p class="tkqt"><b class="hno">'+(i+1)+'.</b> '+html(q.q)+'</p>'+(q.fg||[]).map(function(s){return '<figure><img alt="" src="'+esc(s)+'"></figure>'}).join('');
      if(q.o&&q.o.length){var o=opts(q.o);h+='<p class="hopt tkho">'+o.map(function(x,j){return '<span class="tkx"><b>'+lab(j,ta)+'</b> '+html(x)+'</span>'}).join('')+'</p>';
        if(!q.noa)h+='<p class="tka">'+(ta?'விடை':'Answer')+': '+lab(q.a,ta)+' '+html(o[q.a]||'')+'</p>'}
      (q.ls||[]).forEach(function(t){lines([t]).forEach(function(x){h+='<p class="tks">'+html(x)+'</p>'})});
      return h+'</div>'}).join('')}).join('')}
/* ---------- Word (.docx) with real equations ---------- */
var TA=/[\u0B80-\u0BFF]/;
function rpr(o){o=o||{};var z=o.z||24;return '<w:rPr><w:rFonts w:ascii="Segoe Print" w:hAnsi="Segoe Print" w:eastAsia="Segoe Print" w:cs="Vijaya"/>'+(o.b?'<w:b/><w:bCs/>':'')+(o.i?'<w:i/><w:iCs/>':'')+(o.c?'<w:color w:val="'+o.c+'"/>':'')+'<w:sz w:val="'+z+'"/><w:szCs w:val="'+(z+6)+'"/>'+(o.v?'<w:vertAlign w:val="'+o.v+'"/>':'')+'</w:rPr>'}
/* Tamil letters go in runs of their own, so that Word takes Vijaya for them */
function runs(t,o){return String(t).split(/([\u0B80-\u0BFF\u200C\u200D]+(?:[ \u00A0][\u0B80-\u0BFF\u200C\u200D]+)*)/).map(function(x){if(!x)return '';var c=TA.test(x),r=rpr(o);if(c)r=r.replace('</w:rPr>','<w:cs/></w:rPr>').replace('w:ascii="Segoe Print" w:hAnsi="Segoe Print"','w:ascii="Vijaya" w:hAnsi="Vijaya"');return '<w:r>'+r+'<w:t xml:space="preserve">'+esc(x.replace(/\u202F/g,N))+'</w:t></w:r>'}).join('')}
function mr(t,o){return t===''?'':'<m:r><m:rPr><m:nor/></m:rPr>'+rpr(o)+'<m:t xml:space="preserve">'+esc(t.replace(/\u202F/g,N))+'</m:t></m:r>'}
function atom(s){var m=/(?:\d[\d.,]*|[^\d\s\u00A0])[\u0300-\u036F]*$/.exec(s);return m?m[0]:''}
function om(L,o,sub){
  var r=[];                                   /* pieces: [xml, text or null] */
  function base(){var p=r[r.length-1];if(!p)return '';if(p[1]!=null){var a=atom(p[1]);if(!a)return '';var k=p[1].slice(0,-a.length);p[1]=k;p[0]=mr(k,o);if(!k)r.pop();return mr(a,o)}r.pop();return p[0]}
  L.forEach(function(t){var k=t[0],b;
    if(k==='t'){r.push([mr(t[1],o),t[1]]);return}
    if(k==='f'){var z=sub?'':'<m:argPr><m:argSz m:val="1"/></m:argPr>';r.push(['<m:f><m:num>'+z+om(t[1],o,1)+'</m:num><m:den>'+z+om(t[2],o,1)+'</m:den></m:f>',null]);return}
    if(k==='r'){r.push(['<m:rad><m:radPr><m:degHide m:val="1"/></m:radPr><m:deg/><m:e>'+om(t[1],o,sub)+'</m:e></m:rad>',null]);return}
    if(k==='g'){r.push(['<m:d><m:dPr><m:begChr m:val="'+t[1]+'"/><m:endChr m:val="'+t[3]+'"/></m:dPr><m:e>'+om(t[2],o,sub)+'</m:e></m:d>',null]);return}
    if(k==='n'){r.push(['<m:sPre><m:sub>'+mr(t[2],o)+'</m:sub><m:sup>'+mr(t[1],o)+'</m:sup><m:e>'+mr('\u200B',o)+'</m:e></m:sPre>',null]);return}
    b=base()||mr('\u200B',o);
    if(k==='b')r.push(['<m:sSub><m:e>'+b+'</m:e><m:sub>'+mr(t[1],o)+'</m:sub></m:sSub>',null]);
    else if(k==='p')r.push(['<m:sSup><m:e>'+b+'</m:e><m:sup>'+mr(t[1],o)+'</m:sup></m:sSup>',null]);
    else r.push(['<m:sSubSup><m:e>'+b+'</m:e><m:sub>'+mr(t[2],o)+'</m:sub><m:sup>'+mr(t[1],o)+'</m:sup></m:sSubSup>',null])});
  return r.map(function(x){return x[0]}).join('')}
/* a line: words without fractions stay normal text, the others are equations */
function wline(s,o){
  var out='';
  wordsOf(tokens(s)).forEach(function(w,i){
    if(i)out+=runs(' ',o);
    if(w.some(function(t){return 'frgsn'.indexOf(t[0])>=0})){
      var a=0,z=w.length;                      /* Tamil words beside the equation stay outside it */
      while(a<z&&w[a][0]==='t'&&TA.test(w[a][1]))out+=runs(w[a++][1],o);
      var e='';while(z>a&&w[z-1][0]==='t'&&TA.test(w[z-1][1]))e=runs(w[--z][1],o)+e;
      out+='<m:oMath>'+om(w.slice(a,z),o)+'</m:oMath>'+e;return}
    w.forEach(function(t){out+=runs(t[1],t[0]==='t'?o:ext(o,t[0]==='b'?'subscript':'superscript'))})});
  return out}
function ext(o,v){var x={};for(var k in o||{})x[k]=o[k];x.v=v;return x}
function para(x,p){return '<w:p><w:pPr>'+(p||'')+'</w:pPr>'+x+'</w:p>'}
var RED='6B1D2A';
function docx(title,secs,ta){
  var pics=[],B=[],urls={};
  B.push(para(runs(title,{b:1,c:RED,z:34}),'<w:spacing w:after="160"/><w:jc w:val="center"/>'));
  secs.forEach(function(S){var it=S.m||S.p||[];if(!it.length)return;
    B.push(para(runs(S.t,{b:1,c:RED,z:28}),'<w:keepNext/><w:pBdr><w:bottom w:val="single" w:sz="8" w:space="2" w:color="'+RED+'"/></w:pBdr><w:spacing w:before="280" w:after="120"/><w:outlineLvl w:val="0"/>'));
    it.forEach(function(q,i){
      var hang='<w:keepLines/><w:spacing w:before="40" w:after="40"/><w:ind w:left="500" w:hanging="500"/>';
      B.push(para(runs((i+1)+'.',{b:1})+'<w:r><w:tab/></w:r>'+wline(q.q,{b:1}),'<w:keepNext/><w:keepLines/><w:tabs><w:tab w:val="left" w:pos="500"/></w:tabs><w:spacing w:before="200" w:after="60"/><w:ind w:left="500" w:hanging="500"/>'));
      (q.fg||[]).forEach(function(s){if(!urls[s]){urls[s]=pics.length+1;pics.push(s)}B.push('@@PIC'+urls[s]+'@@')});
      if(q.o&&q.o.length){var o=opts(q.o),lg=0;o.forEach(function(x){lg=Math.max(lg,x.length)});var n=lg>20||o.length>4?2:4,w=Math.floor(8900/n);
        var t='<w:tbl><w:tblPr><w:tblW w:w="8900" w:type="dxa"/><w:tblInd w:w="500" w:type="dxa"/><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>'+new Array(n+1).join('<w:gridCol w:w="'+w+'"/>')+'</w:tblGrid>';
        for(var j=0;j<o.length;j+=n){t+='<w:tr><w:trPr><w:cantSplit/></w:trPr>';for(var c=0;c<n;c++)t+='<w:tc><w:tcPr><w:tcW w:w="'+w+'" w:type="dxa"/><w:vAlign w:val="center"/></w:tcPr>'+para(o[j+c]!=null?runs(lab(j+c,ta)+' ',{b:1})+wline(o[j+c]):'','<w:keepNext/><w:spacing w:before="20" w:after="20"/>')+'</w:tc>';t+='</w:tr>'}
        B.push(t+'</w:tbl>');
        if(!q.noa)B.push(para(runs((ta?'விடை':'Answer')+': '+lab(q.a,ta)+' ',{b:1,c:'1B6B3A'})+wline(o[q.a]||'',{b:1,c:'1B6B3A'}),hang.replace(' w:hanging="500"','')));else B.push(para('','<w:spacing w:before="0" w:after="0" w:line="80" w:lineRule="exact"/>'))}
      (q.ls||[]).forEach(function(t){lines([t]).forEach(function(x){B.push(para(wline(x),'<w:keepLines/><w:spacing w:before="30" w:after="30"/><w:ind w:left="860" w:hanging="360"/>'))})})})});
  return Promise.all(pics.map(png)).then(function(P){
    var rel='',b=B.join('').replace(/@@PIC(\d+)@@/g,function(_,k){var p=P[k-1],z=Math.min(320/p.w,215/p.h),w=Math.round(p.w*z*12700),h=Math.round(p.h*z*12700);
      return para('<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="'+w+'" cy="'+h+'"/><wp:docPr id="'+k+'" name="Figure '+k+'"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="'+k+'" name="figure'+k+'.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="p'+k+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="'+w+'" cy="'+h+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>','<w:keepNext/><w:jc w:val="center"/>')});
    var X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n',O='http://schemas.openxmlformats.org/',W='xmlns:w="'+O+'wordprocessingml/2006/main" xmlns:r="'+O+'officeDocument/2006/relationships" xmlns:m="'+O+'officeDocument/2006/math" xmlns:wp="'+O+'drawingml/2006/wordprocessingDrawing"',R=O+'officeDocument/2006/relationships/',CT='application/vnd.openxmlformats-officedocument.wordprocessingml.';
    var bd=['top','left','bottom','right'].map(function(k){return '<w:'+k+' w:val="double" w:sz="6" w:space="20" w:color="'+RED+'"/>'}).join('');
    P.forEach(function(p,i){rel+='<Relationship Id="p'+(i+1)+'" Type="'+R+'image" Target="media/figure'+(i+1)+'.png"/>'});
    var F=[['[Content_Types].xml',X+'<Types xmlns="'+O+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="'+CT+'document.main+xml"/><Override PartName="/word/styles.xml" ContentType="'+CT+'styles+xml"/><Override PartName="/word/header1.xml" ContentType="'+CT+'header+xml"/><Override PartName="/word/footer1.xml" ContentType="'+CT+'footer+xml"/></Types>'],
      ['_rels/.rels',X+'<Relationships xmlns="'+O+'package/2006/relationships"><Relationship Id="r1" Type="'+R+'officeDocument" Target="word/document.xml"/></Relationships>'],
      ['word/_rels/document.xml.rels',X+'<Relationships xmlns="'+O+'package/2006/relationships"><Relationship Id="s1" Type="'+R+'styles" Target="styles.xml"/><Relationship Id="h1" Type="'+R+'header" Target="header1.xml"/><Relationship Id="f1" Type="'+R+'footer" Target="footer1.xml"/>'+rel+'</Relationships>'],
      ['word/styles.xml',X+'<w:styles '+W+'><w:docDefaults><w:rPrDefault>'+rpr()+'</w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="40" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style></w:styles>'],
      ['word/header1.xml',X+'<w:hdr '+W+'>'+para(runs('Sundarabahu',{i:1,c:RED,z:22}),'<w:jc w:val="right"/>')+'</w:hdr>'],
      ['word/footer1.xml',X+'<w:ftr '+W+'><w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r>'+rpr({z:18})+'<w:fldChar w:fldCharType="begin"/></w:r><w:r>'+rpr({z:18})+'<w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r>'+rpr({z:18})+'<w:fldChar w:fldCharType="separate"/></w:r><w:r>'+rpr({z:18})+'<w:t>1</w:t></w:r><w:r>'+rpr({z:18})+'<w:fldChar w:fldCharType="end"/></w:r></w:p></w:ftr>'],
      ['word/document.xml',X+'<w:document '+W+'><w:body>'+b+'<w:sectPr><w:headerReference w:type="default" r:id="h1"/><w:footerReference w:type="default" r:id="f1"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1250" w:right="1130" w:bottom="1130" w:left="1130" w:header="620" w:footer="560" w:gutter="0"/><w:pgBorders w:offsetFrom="page">'+bd+'</w:pgBorders></w:sectPr></w:body></w:document>']];
    var E=new TextEncoder();return zip(F.map(function(f){return {n:f[0],b:E.encode(f[1])}}).concat(P.map(function(p,i){return {n:'word/media/figure'+(i+1)+'.png',b:p.b}})))})}
function png(u){return new Promise(function(ok,no){var im=new Image();im.onerror=function(){no(new Error('picture'))};im.onload=function(){var w=im.naturalWidth,h=im.naturalHeight,k=Math.min(1,1000/w),c=D.createElement('canvas'),x;c.width=Math.round(w*k);c.height=Math.round(h*k);x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
  var s=atob(c.toDataURL('image/png').split(',')[1]),b=new Uint8Array(s.length),i;for(i=0;i<s.length;i++)b[i]=s.charCodeAt(i);ok({w:w,h:h,b:b})};im.src=u})}
var CR;function crc(b){var i,k,c;if(!CR){CR=[];for(i=0;i<256;i++){c=i;for(k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;CR[i]=c>>>0}}c=0xFFFFFFFF;for(i=0;i<b.length;i++)c=CR[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
function zip(F){
  var E=new TextEncoder(),out=[],dir=[],pos=0,s=0;
  function rec(sig,L){var n=4;L.forEach(function(x){n+=x[0]});var b=new DataView(new ArrayBuffer(n)),p=4;b.setUint32(0,sig,true);L.forEach(function(x){if(x[0]===2)b.setUint16(p,x[1],true);else b.setUint32(p,x[1],true);p+=x[0]});return new Uint8Array(b.buffer)}
  F.forEach(function(f){var n=E.encode(f.n),c=crc(f.b),z=f.b.length,h=[[2,20],[2,2048],[2,0],[2,0],[2,23585],[4,c],[4,z],[4,z],[2,n.length],[2,0]],a=rec(0x04034b50,h);out.push(a,n,f.b);var d=rec(0x02014b50,[[2,20]].concat(h,[[2,0],[2,0],[2,0],[4,0],[4,pos]]));dir.push(d,n);s+=d.length+n.length;pos+=a.length+n.length+z});
  return new Blob(out.concat(dir,[rec(0x06054b50,[[2,0],[2,0],[2,F.length],[2,F.length],[4,s],[4,pos],[2,0]])]),{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})}
root.SBT={html:html,steps:steps,clean:clean,opts:opts,lab:lab,page:page,lines:lines,fit:fit,watch:watch,body:body,docx:docx,tokens:tokens,el:el};
})(typeof window!=='undefined'?window:globalThis);
