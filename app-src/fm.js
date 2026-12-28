/* Formulas for the slides, the lesson plans and the PowerPoint files.
   SBM.parse('E = kq/r²') -> tokens: ['t',text] ['b',sub] ['p',sup] ['f',num,den] ['r',inside] ['g',open,inside,close] (tall brackets)
   SBM.dom(text)          -> document fragment (classes fmf, fmr, fmg)
   SBM.deck(P,D)          -> writes the deck with real fractions, subscripts and superscripts; every piece stays normal text that can be edited. */
(function(root){
var SUP={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'−','⁼':'=','⁽':'(','⁾':')','ⁿ':'n','ⁱ':'i'};
var SUB={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','₊':'+','₋':'−','₌':'=','₍':'(','₎':')','ₐ':'a','ₑ':'e','ₒ':'o','ₓ':'x','ₕ':'h','ₖ':'k','ₗ':'l','ₘ':'m','ₙ':'n','ₚ':'p','ₛ':'s','ₜ':'t','ᵢ':'i','ⱼ':'j','ᵣ':'r','ᵤ':'u','ᵥ':'v'};
var OPC=/[A-Za-z0-9\u0391-\u03A9\u03B1-\u03C9\u03D1\u03D5ℓħ√∂½¼¾µ∞Å.·∙×′″°'^_\u00B2\u00B3\u00B9\u2070-\u209F\u1D62-\u1D65\u2C7C\u0300-\u036F\u20D0-\u20D7]/;
var U={};('m s N C V J K A T W Hz kg g cm mm km Wb H F Ω mol rad eV keV MeV GeV mA μA nm kV min h hr L mL Pa atm cal kcal u sec day yr ms μs ns mT μF pF nF kΩ mV dB lm lx cd dm pm fm Å mg μg kW MW kJ mJ Wh kWh bar G Bq Ci Gy Sv ml deg div nucleon electron electrons photon photons second metre meter hour year unit line lines turn turns kmol mSv μC nC pC μT cc').split(' ').forEach(function(x){U[x]=1});
var FN=/(?:^|[^A-Za-z])(?:sin|cos|tan|cot|sec|cosec|ln|log|exp)$/;
function pair(s,i,o,c,d){var n=0,k=i;while(k>=0&&k<s.length){var x=s.charAt(k);if(x===(d>0?o:c))n++;else if(x===(d>0?c:o)){n--;if(!n)return k}k+=d}return -1}
var CL={')':'(',']':'[','}':'{'},OP={'(':')','[':']','{':'}'};
function back(s,i,lo){            /* start of the operand that ends just before i */
  var j=i-1,c,o;
  while(j>=lo){c=s.charAt(j);
    if(CL[c]){o=pair(s,j,CL[c],c,-1);if(o<lo)break;j=o-1;continue}
    if(OPC.test(c)){j--;continue}
    if((c==='-'||c==='−')&&/[\^_]/.test(s.charAt(j-1)||'')){j--;continue}
    if(/[\u0B80-\u0BFF]/.test(c)){o=/_[\u0B80-\u0BFF]+$/.exec(s.slice(lo,j+1));if(o){j-=o[0].length;continue}break}
    if(c===' '&&FN.test(s.slice(lo,j))&&j+1<i){j--;continue}
    break}
  return j+1}
function fwd(s,i){                /* end of the operand that starts at i */
  var k=i,c,m,d=0;
  while(k<s.length){c=s.charAt(k);
    if(OP[c]){m=pair(s,k,c,OP[c],1);if(m<0)break;k=m+1;continue}
    if(OPC.test(c)){k++;continue}
    if((c==='-'||c==='−')&&(/[\^_]/.test(s.charAt(k-1)||'')||k===i)){k++;continue}
    if(c===' '&&FN.test(s.slice(i,k))&&/[A-Za-z0-9(\u03B1-\u03C9]/.test(s.charAt(k+1))){k++;continue}
    break}
  return k}
function bare(x){x=x.trim();while(OP[x.charAt(0)]&&pair(x,0,x.charAt(0),OP[x.charAt(0)],1)===x.length-1)x=x.slice(1,-1).trim();return x}
function ub(x){return x.replace(/\u00B5/g,'μ').replace(/^[0-9.×·∙]+/,'').replace(/[\u00B2\u00B3\u00B9\u2070-\u209F^0-9\-−]+$/,'')}
function isU(x){if(/[_\u2080-\u209F\u1D62-\u1D65√]/.test(x))return false;x=x.replace(/^\(|\)$/g,'');return x!==''&&x.split(/[ ·]+/).every(function(y){return U[ub(y)]===1})}
var WORD=/^[A-Z]?[a-z]{3,}$/;
function wordy(x){return WORD.test(x)&&!/^(?:sin|cos|tan|ln|log)/.test(x)&&!/^d[a-zA-Z]$/.test(x)}
function frac(s,i,lo,ctx){            /* the fraction around the slash at i, or null */
  var a=i,b=i+1,sp=false,st,en,num,den,pre,m;
  if(s.charAt(i-1)==='/'||s.charAt(i+1)==='/'||s.charAt(i-1)===':'||i===0||i===s.length-1)return null;
  if(s.charAt(i-1)===' '&&s.charAt(i+1)===' '){sp=true;a=i-1;b=i+2}else if(s.charAt(i-1)===' '||s.charAt(i+1)===' ')return null;
  st=back(s,a,lo);en=fwd(s,b);
  num=s.slice(st,a);den=s.slice(b,en);
  m=/^[.×·∙'′]+/.exec(num);if(m){st+=m[0].length;num=num.slice(m[0].length)}
  m=/[.×·∙]+$/.exec(den);if(m){en-=m[0].length;den=den.slice(0,-m[0].length)}
  if(!num||!den)return null;
  /* a number with its power of ten is one number: 50 × 10⁻³/3.1 × 10⁻¹⁹ */
  if(/^\d+(?:\.\d+)?$/.test(den)){m=/^\s?×\s?10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/.exec(s.slice(en));if(m){en+=m[0].length;den=s.slice(b,en)}}
  if(!sp&&/^10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+$/.test(num)){m=/(?:^|[^\d.])(\d+(?:\.\d+)?\s×\s)$/.exec(s.slice(lo,st));if(m){st-=m[1].length;num=s.slice(st,a)}}
  pre=s.slice(lo,st).replace(/\s+$/,'');
  if(sp){                         /* "a b × c / d": the whole product is on top; "speed = distance / time": the words */
    var q=st,w;
    while(true){w=/(?:^|\s)(\S+)\s$/.exec(s.slice(lo,q));if(!w)break;
      if(/[=≈≠<>≤≥∝⇒→,;:+(\[]$/.test(w[1])||/^[−\-+±=]$/.test(w[1]))break;
      if(/^\(\S{1,2}\)$/.test(w[1])||/[\u0B80-\u0BFF]/.test(w[1])&&!/_[\u0B80-\u0BFF]+$/.test(w[1]))break;
      if(!/^[×·∙]$/.test(w[1])&&wordy(w[1])&&!/=\s*(?:[A-Za-z]+\s){0,4}$/.test(s.slice(lo,q)))break;
      q-=w[1].length+1;if(q<=lo){q=lo;break}}
    if(/=\s*$/.test(s.slice(lo,q))||!/[A-Za-z]{4,}/.test(s.slice(q,st))){st=q;num=s.slice(st,a).trim()}
    st=s.length-s.slice(st).trimStart().length;
    pre=s.slice(lo,st).replace(/\s+$/,'');
    if(wordy(den)&&/=$/.test(pre)){m=/^(?:\s[a-z]+){1,4}(?=$|[.,;)])/.exec(s.slice(en));if(m){en+=m[0].length;den=s.slice(b,en)}}
  }
  if(!sp&&wordy(num)){m=/=\s*((?:[a-z]+ ){1,4})$/.exec(s.slice(lo,st));if(m){st-=m[1].length;num=s.slice(st,a);pre=s.slice(lo,st).replace(/\s+$/,'')}}
  if(!sp&&/=$/.test(pre)&&wordy(den)){m=/^\s[a-z]{4,}(?=$|[.,;)])/.exec(s.slice(en));if(m){en+=m[0].length;den=s.slice(b,en)}}
  var eq=ctx||/[=≈∝]$/.test(pre);
  if(!ctx&&isU(num)&&isU(den)&&!(eq&&!/^[0-9]/.test(num)))return null;
  if(wordy(num)||wordy(den)){if(!eq)return null}
  if(/^[A-Z]{2,}$/.test(num)&&/^[A-Z]{2,}$/.test(den)&&!eq)return null;
  if(/^\d+$/.test(num)&&/^\d+$/.test(den)&&(num.length>2||den.length>2)&&!eq&&!/^\s*=/.test(s.slice(en))&&!/[(×]$/.test(pre))return null;
  if(/^[A-Za-z]{2,}$/.test(num)&&/^[A-Za-z]{2,}$/.test(den)&&!eq&&(num.length>3||den.length>3))return null;
  return {s:st,e:en,n:bare(num),d:bare(den)}}
var RS=/([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱ]+)|([₀-₉₊₋₌₍₎ₐₑₒₓₕₖₗₘₙₚₛₜᵢⱼᵣᵤᵥ]+)|\^(?:\{([^}]*)\}|\(([^()]*)\)|([+\-−]?(?:[0-9]+|[A-Za-z\u03B1-\u03C9])))|_(?:\{([^}]*)\}|(rms|max|min|enclosed|enc|out|in|ext|int|eq|tot|avg|av|CE|BE|CB|CC|BB|BC|[0-9]+(?=[A-Za-z\u0391-\u03C9])|[A-Za-z\u03B1-\u03C9][a-z]{2,}|[A-Za-z0-9\u03B1-\u03C9]|[\u0B80-\u0BFF]+))/g;
function scr(t,out){var i=0,m,x;RS.lastIndex=0;function T(z){if(z){var l=out[out.length-1];if(l&&l[0]==='t')l[1]+=z;else out.push(['t',z])}}
  while((m=RS.exec(t))){T(t.slice(i,m.index));i=RS.lastIndex;
    if(m[1])out.push(['p',m[1].split('').map(function(c){return SUP[c]||c}).join('')]);
    else if(m[2])out.push(['b',m[2].split('').map(function(c){return SUB[c]||c}).join('')]);
    else if((x=m[3]!=null?m[3]:m[4]!=null?m[4]:m[5])!=null)out.push(['p',x.replace(/^-/,'−')]);
    else out.push(['b',m[6]!=null?m[6]:m[7]])}
  T(t.slice(i))}
function hasF(s){var L=parse(s);return L.some(function(t){return t[0]==='f'||t[0]==='g'||t[0]==='r'})}
function parse(s,ctx){
  var out=[],cur=0,i=0,n=s.length,f,c,m,x;
  function top(k,e){var q=/^ ?\/ ?/.exec(s.slice(e)),g=q&&frac(s,e+q[0].indexOf('/'),cur,ctx);if(!g||g.s>k)return false;scr(s.slice(cur,g.s),out);out.push(['f',parse(g.n,1),parse(g.d,1)]);cur=i=g.e;return true}
  while(i<n){c=s.charAt(i);
    if(c==='^'&&OP[s.charAt(i+1)]){m=pair(s,i+1,s.charAt(i+1),OP[s.charAt(i+1)],1);if(m>0){i=m+1;continue}}
    if(c==='√'&&(s.charAt(i+1)==='('||s.charAt(i+1)==='[')){m=pair(s,i+1,s.charAt(i+1),OP[s.charAt(i+1)],1);        /* a root over a bracket: unless it is the top or bottom of a fraction */
      if(m>0){if(top(i,fwd(s,i)))continue;x=parse(bare(s.slice(i+1,m+1)),1);scr(s.slice(cur,i),out);out.push(['r',x]);cur=i=m+1;continue}}
    if(c==='('||c==='['){m=pair(s,i,c,OP[c],1);
      if(m>0){if(top(i,fwd(s,i)))continue;
        {x=parse(s.slice(i+1,m));
          if(x.some(function(t){return t[0]==='f'||t[0]==='g'})&&/(?:^|[\s(])[A-Za-z]{4,}(?=[\s,.:;)]|$)|[\u0B80-\u0BFF]{2}/.test(s.slice(i+1,m).replace(/_[A-Za-z]+/g,''))){scr(s.slice(cur,i+1),out);x.forEach(function(t){var l=out[out.length-1];if(t[0]==='t'&&l&&l[0]==='t')l[1]+=t[1];else out.push(t)});cur=m;i=m+1;continue}
          if(x.some(function(t){return t[0]==='f'||t[0]==='g'})){
            var bf=s.slice(cur,i),af=s.charAt(m+1),one=x.length===1&&x[0][0]==='f';
            scr(bf,out);
            var pv=i?s.charAt(i-1):'';
            if(one&&!FN.test(bf)&&pv!=='√'&&!/[\^²³¹⁰⁴-⁹⁻′ⁿ]/.test(af||' ')&&((/[A-Za-z0-9\u0391-\u03C9)\]\u2080-\u209F²³]/.test(pv))||(/[A-Za-z0-9\u0391-\u03C9(\[√]/.test(af||' '))||/[=×·]\s*$/.test(bf)))out.push(x[0]);
            else out.push(['g',c,x,OP[c]]);
            cur=i=m+1;continue}}}}
    if(c==='/'){f=frac(s,i,cur,ctx);
      if(f){scr(s.slice(cur,f.s),out);out.push(['f',parse(f.n,1),parse(f.d,1)]);cur=i=f.e;continue}}
    i++}
  scr(s.slice(cur),out);
  return out}
/* ---------- on the page ---------- */
function dom(s){
  var D=root.document;function el(c,k){var e=D.createElement(k||'span');if(c)e.className=c;return e}
  function put(L,h){L.forEach(function(t){var e;
    if(t[0]==='t')h.append(D.createTextNode(t[1]));
    else if(t[0]==='b'||t[0]==='p'){e=el('',t[0]==='b'?'sub':'sup');e.textContent=t[1];h.append(e)}
    else if(t[0]==='f'){e=el('fmf');put(t[1],e.appendChild(el('fmn')));put(t[2],e.appendChild(el('fmd')));h.append(e)}
    else if(t[0]==='r'){e=el('fmr');e.append(el('fms'));put(t[1],e.appendChild(el('fmi')));h.append(e)}
    else{e=el('fmg');var a=el('fmp'+(t[1]==='['?' sq':''));a.textContent=t[1];var b=el('fmp c'+(t[1]==='['?' sq':''));b.textContent=t[3];e.append(a);put(t[2],e.appendChild(el('fmb')));e.append(b);h.append(e)}});return h}
  return put(glue(parse(s),1),D.createDocumentFragment())}
var TEST=/[_^/√\u2070-\u209F\u1D62-\u1D65\u00B2\u00B3\u00B9\u2C7C]/;
function walk(r){var D=root.document,w=D.createTreeWalker(r,4,null),L=[],n;
  while((n=w.nextNode())){var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|text|tspan)$/i.test(p.nodeName)||p.closest('svg,sub,sup,.fmx,.fmf,.eqx,.eqf,.mx,.mfr'))continue;if(TEST.test(n.nodeValue))L.push(n)}
  L.forEach(function(t){var e=D.createElement('span');e.className='fmx';e.append(dom(t.nodeValue));t.parentNode.replaceChild(e,t)})}
/* ---------- PowerPoint ---------- */
var W={"r":[[32,[226,326,401,498,507,715,682,221,303,303,498,498,250,306,252,386,507,507,507,507,507,507,507,507,507,507,268,268,498,498,498,463,894,579,544,533,615,488,459,631,623,252,319,520,420,855,646,662,517,673,543,459,487,642,567,890,519,487,468,307,386,307,498,498,291,479,525,423,525,498,305,471,525,229,239,455,229,799,525,527,525,525,349,391,335,525,452,715,433,453,395,314,460,314,498]],[160,[226,326,498,507,498,507,498,498,393,834,402,512,498,0,507,394,339,498,336,334,292,550,586,252,307,246,422,512,636,671,675,463,579,579,579,579,579,579,763,533,488,488,488,488,252,252,252,252,625,646,662,662,662,662,662,498,664,642,642,642,642,487,517,527,479,479,479,479,479,479,773,423,498,498,498,498,229,229,229,229,525,525,527,527,527,527,527,498,529,525,525,525,525,453,525,453]],[913,[579,544,416,564,488,468,623,662,252,520,573,855,646,492,662,623,517,0,458,487,487,759,519,750,664,252,487,567,456,537,274,542,567,531,446,523,456,348,537,532,274,455,463,550,449,376,527,553,509,411,532,387,542,651,426,708,696]]],"b":[[32,[226,326,438,498,507,729,705,233,312,312,498,498,258,306,267,430,507,507,507,507,507,507,507,507,507,507,276,276,498,498,498,463,898,606,561,529,630,488,459,637,631,267,331,547,423,874,659,676,532,686,563,473,495,653,591,906,551,520,478,325,430,325,498,498,300,494,537,418,537,503,316,474,537,246,255,480,246,813,537,538,537,537,355,399,347,537,473,745,459,474,397,344,475,344,498]],[160,[226,326,498,507,498,507,498,498,415,834,416,539,498,0,507,390,342,498,338,336,301,563,598,268,303,252,435,539,658,691,702,463,606,606,606,606,606,606,775,529,488,488,488,488,267,267,267,267,639,659,676,676,676,676,676,498,681,653,653,653,653,520,532,555,494,494,494,494,494,494,775,418,503,503,503,503,246,246,246,246,537,537,538,538,538,538,538,498,544,537,537,537,537,474,537,474]],[913,[606,561,410,578,488,478,631,676,267,547,594,874,659,492,676,631,532,0,470,495,520,801,551,808,681,267,520,591,458,544,286,548,591,545,467,533,458,364,544,545,286,480,486,563,471,385,538,579,530,407,544,393,548,699,451,738,718]]],"x":{"c":"ĀħΩϑϕᴬᵒᵗᵢᵣ–—‘’“”•…″⁄⁰⁴⁵⁶⁷⁸⁹⁺⁻ⁿ₀₁₂₃₄₅₆₉₊₋ₑℓ⅓⅔←↑→↓↔∂∆∏∑−√∞∫≈≠≤≥","r":[579,533,664,559,654,370,362,236,173,245,498,905,250,250,418,418,498,690,400,336,391,357,331,359,321,360,359,364,359,362,391,246,336,334,357,331,359,359,364,359,340,502,676,723,905,905,905,905,1288,533,564,799,541,498,498,853,366,498,498,498,498],"b":[606,547,681,590,704,384,370,247,185,250,498,905,258,258,435,435,498,711,408,355,398,366,337,361,327,366,361,355,352,372,398,252,338,336,366,337,361,361,355,352,340,528,697,747,905,905,905,905,1310,537,578,782,550,498,498,838,375,498,498,498,498]}};            /* widths of the Calibri letters, in thousandths of the size */
var MW={r:{},b:{}};['r','b'].forEach(function(k){W[k].forEach(function(z){z[1].forEach(function(w,i){if(w)MW[k][String.fromCharCode(z[0]+i)]=w})});W.x.c.split('').forEach(function(c,i){if(W.x[k][i])MW[k][c]=W.x[k][i]})});
'≫1000≪1000∝720∠750∥500∮520⊕860⊥800⟂800′260″430ₙ340✓700⇌900★900'.replace(/(\D)(\d+)/g,function(_,c,w){['r','b'].forEach(function(k){if(MW[k][c]==null)MW[k][c]=+w})});
['r','b'].forEach(function(k){MW[k]['\u00A0']=MW[k][' ']});
var TAMIL=/[\u0B80-\u0BFF]/;
function font(t){return TAMIL.test(t||'')?'Vijaya':'Calibri'}
function tw(t,b){var m=MW[b?'b':'r'],n=0,i,c,o;for(i=0;i<t.length;i++){c=t.charAt(i);o=t.charCodeAt(i);
  n+=m[c]!=null?m[c]:(o>=0x300&&o<=0x36F)||(o>=0x20D0&&o<=0x20FF)||o===0xBCD||o===0x200C||o===0x200D?0:o>=0xBBE&&o<=0xBCC?430:o>=0xB80&&o<=0xBFF?760:c==='\t'?900:620}
  return n/1000}
var SC=.667,ASC=.952,LH=1.2207;   /* size of a small letter; where the line of the letters is in a text box */
/* one row of tokens, not broken: {w,a,d,it:[...]} in inches; a and d are measured from the line of the letters */
function row(L,fs,b,tight){
  var em=fs/72,it=[],w=0,a=(tight?.70:.93)*em,d=(tight?.19:.27)*em,run=null;
  function txt(t,s){var x=tw(t,b)*em*(s?SC:1);if(!run){run={k:'x',x:w,w:0,runs:[]};it.push(run)}run.runs.push([t,s]);run.w+=x;w+=x;if(tight&&s===1)a=Math.max(a,.80*em);if(s===-1)d=Math.max(d,(tight?.33:.34)*em)}
  L.forEach(function(t){
    if(t[0]==='t')txt(t[1],0);else if(t[0]==='b')txt(t[1],-1);
    else if(t[0]==='p'){var g=it[it.length-1];if(!run&&g&&g.k==='g'){var pw=tw(t[1],b)*em*SC;it.push({k:'x',x:w,w:pw,up:g.a-.42*em,fs:fs*SC,runs:[[t[1],0]]});a=Math.max(a,g.a+.12*em);w+=pw}else txt(t[1],1)}
    else if(t[0]==='f'){run=null;var f2=Math.max(9,fs*.9),n=row(t[1],f2,b,1),m=row(t[2],f2,b,1),ww=Math.max(n.w,m.w)+.16*em,ax=.27*em,gp=.075*em;
      it.push({k:'f',x:w+.07*em,w:ww,n:n,m:m,ax:ax,yn:-(ax+gp+n.d),ym:-ax+gp+m.a});
      a=Math.max(a,ax+gp+n.d+n.a);d=Math.max(d,-ax+gp+m.a+m.d);w+=ww+.14*em}
    else if(t[0]==='r'){run=null;var r=row(t[1],fs,b,1),rs=.42*em;it.push({k:'r',x:w+.04*em,w:r.w+rs+.08*em,s:rs,r:r,a:r.a+.09*em,d:r.d});a=Math.max(a,r.a+.13*em);d=Math.max(d,r.d);w+=r.w+rs+.16*em}
    else{run=null;var q=row(t[2],fs,b,1),h=q.a+q.d,pw2=Math.min(.42*em,.2*em+h*.07);it.push({k:'g',x:w,w:q.w+2*pw2,p:pw2,o:t[1],r:q,a:q.a,d:q.d});a=Math.max(a,q.a);d=Math.max(d,q.d);w+=q.w+2*pw2+.02*em}});
  return {w:w,a:a,d:d,it:it,fs:fs}}
/* blanks that must not break: "V = ", "6 × 10", "3 kg" */
function glue(L,li){var pv='';return L.map(function(t,i){
  if(t[0]!=='t'){pv=t[0]==='b'?pv:t[0]==='p'?pv+(t[1].slice(-1)):'x';return t}
  var s=t[1],o='',k,c,b,f,nx=L[i+1];
  for(k=0;k<s.length;k++){c=s.charAt(k);if(c!==' '){o+=c;continue}
    b=(pv+o).split(/[ ]/).pop();f=(s.slice(k+1).split(' ')[0]);
    var op=/^[=≈×·≠≤≥∝≫≪<>±]$/;
    if(li?(f==='='&&/^[^\s0-9(=\u00A0]{1,5}$/.test(b))||/(^|[^0-9]) ?=$/.test(b.replace(/\u00A0/g,' '))&&b.length<9||(f==='×'&&/[0-9]$/.test(b))||(/[0-9]\u00A0×$/.test(b))||(/[0-9]$/.test(b)&&f&&isU(f.replace(/[.,;:)]+$/,''))):(op.test(f)&&b.length<=14)||op.test(b.split('\u00A0').pop())||(/^[+−]$/.test(b)&&k+1<s.length+(nx?1:0))||(/[0-9]$/.test(b)&&f&&isU(f.replace(/[.,;:)]+$/,''))))o+='\u00A0';else o+=' '}
  pv=(pv+o).slice(-24);return ['t',o]})}
/* tokens -> words (no blanks inside) */
function words(L){var o=[],cur=[];function end(){if(cur.length){o.push(cur);cur=[]}}
  glue(L).forEach(function(t){if(t[0]!=='t'){cur.push(t);return}
    t[1].split(/( +|\n)/).forEach(function(x){if(x==='')return;if(x==='\n'){end();o.push(null)}else if(/^ +$/.test(x))end();else cur.push(['t',x])})});
  end();return o}
function join(ws){var o=[];ws.forEach(function(w,i){if(i){var l=o[o.length-1];if(l&&l[0]==='t')l[1]+=' ';else o.push(['t',' '])}w.forEach(function(t){var l=o[o.length-1];if(t[0]==='t'&&l&&l[0]==='t')l[1]+=t[1];else o.push(t[0]==='t'?['t',t[1]]:t)})});return o}
function breakUp(L,fs,b,maxw){var ws=words(L),lines=[],cur=[],w=0,sp=tw(' ',b)*fs/72;
  ws.forEach(function(x){if(x===null){lines.push(cur);cur=[];w=0;return}
    var y=row(x,fs,b).w;
    if(y>maxw){ /* a long formula: break it at its own blanks */
      var pt=[],q=[];x.forEach(function(t){if(t[0]!=='t'){q.push(t);return}t[1].split(/(\u00A0)/).forEach(function(z){if(z==='\u00A0'){if(q.length)pt.push(q);q=[]}else if(z)q.push(['t',z])})});if(q.length)pt.push(q);
      pt.forEach(function(z){var v=row(z,fs,b).w;if(cur.length&&w+sp+v>maxw){lines.push(cur);cur=[z];w=v}else{w+=(cur.length?sp:0)+v;cur.push(z)}});return}
    if(cur.length&&w+sp+y>maxw){lines.push(cur);cur=[x];w=y}else{w+=(cur.length?sp:0)+y;cur.push(x)}});
  if(cur.length)lines.push(cur);
  return lines.map(function(l){return row(join(l),fs,b)})}
function tall(L){return L.some(function(t){return t[0]==='f'||t[0]==='r'||t[0]==='g'})}
/* lays out paragraphs {tok,b,color,mark} in a box; returns the height */
function measure(ps,fs,w,gap){var y=0;ps.forEach(function(p,i){var ind=p.mark?p.ind(fs):0;p.fs=fs*(p.k||1);p.lines=breakUp(p.tok,p.fs,p.b,w-ind);p.in=ind;p.y=y;p.h=0;p.lines.forEach(function(l){p.h+=l.a+l.d+(p.t?.05*fs/72:0)});y+=p.h+(i<ps.length-1?gap*fs/72:0)});return y}
function runsOf(rs,o){return rs.map(function(r){var x={fontFace:font(r[0]),color:o.color,bold:!!o.b};if(o.i)x.italic=true;if(r[1])x.baseline=r[1]>0?600:-500;return {text:r[0],options:x}})}
function draw(P,s,R,x,y,o){        /* R: a row; x,y: start and line of the letters */
  R.it.forEach(function(t){var X=x+t.x;
    if(t.k==='x'){var fs=t.fs||R.fs,em=fs/72,yy=y-(t.up||0);s.addText(runsOf(t.runs,o),{x:X,y:yy-ASC*em,w:t.w+.12*em,h:LH*em,margin:0,inset:0,wrap:false,fontSize:fs,valign:'top',align:'left'})}
    else if(t.k==='f'){draw(P,s,t.n,X+(t.w-t.n.w)/2,y+t.yn,o);draw(P,s,t.m,X+(t.w-t.m.w)/2,y+t.ym,o);s.addShape('line',{x:X,y:y-t.ax,w:t.w,h:0,line:{color:o.color,width:Math.max(.75,R.fs/18)}})}
    else if(t.k==='r'){var h=t.a+t.d,z=t.s;s.addShape('custGeom',{x:X,y:y-t.a,w:t.w,h:h,line:{color:o.color,width:Math.max(.75,R.fs/18)},points:[{x:0,y:h*.62,moveTo:true},{x:z*.28,y:h*.55},{x:z*.58,y:h},{x:z*.95,y:0},{x:t.w,y:0}]});draw(P,s,t.r,X+t.s,y,o)}
    else{var H=t.a+t.d,ins=t.p*.3,br=t.o==='[';[0,1].forEach(function(k){var l=k?X+t.w-t.p+ins*.4:X+ins,w=t.p-1.4*ins,a=k?0:w,b2=k?w:0;s.addShape('custGeom',{x:l,y:y-t.a,w:w,h:H,line:{color:o.color,width:Math.max(.75,R.fs/18)},points:br?[{x:a,y:0,moveTo:true},{x:b2,y:0},{x:b2,y:H},{x:a,y:H}]:[{x:a,y:0,moveTo:true},{x:b2,y:H*.5,curve:{type:'cubic',x1:b2,y1:H*.2,x2:b2,y2:H*.35}},{x:a,y:H,curve:{type:'cubic',x1:b2,y1:H*.65,x2:b2,y2:H*.8}}]})});draw(P,s,t.r,X+t.p,y,o)}})}
/* puts paragraphs in a box at the largest size that fits. Without fractions it is one normal text box with real bullets. */
function flow(P,s,ps,B){
  var gap=B.gap==null?.32:B.gap,fs=B.max,h,m=B.pad||0,w=B.w-2*m,hh=B.h-2*m;
  ps.forEach(function(p){p.tok=p.tok||parse(p.text);p.t=tall(p.tok);p.color=p.color||B.color||'222222';p.ind=function(f){return (p.mark==='•'?1.15:1.75)*f/72}});
  for(;;){h=measure(ps,fs,w*.985,gap);if(h<=hh||fs<=B.min)break;fs-=.5}
  if(B.dry)return {fs:fs,h:h,ok:h<=hh};
  var y0=B.y+m+(B.mid?Math.max(0,(hh-h)/2):0),x0=B.x+m;
  if(!ps.some(function(p){return p.t})){
    var R=[];ps.forEach(function(p,i){var L=[];glue(p.tok).forEach(function(t){L.push([t[1],t[0]==='b'?-1:t[0]==='p'?1:0])});if(!L.length)L=[['',0]];
      var r=runsOf(L,p);if(p.mark)r[0].options.bullet=p.mark==='•'?{indent:p.fs*1.05}:{type:'number',indent:p.fs*1.6};
      r.forEach(function(z){z.options.fontSize=p.fs});r[0].options.paraSpaceAfter=i<ps.length-1?gap*fs:0;r[r.length-1].options.breakLine=i<ps.length-1;r.forEach(function(z){z.options.paraSpaceAfter=i<ps.length-1?gap*fs:0});R=R.concat(r)});
    s.addText(R,{x:x0,y:B.mid?B.y+m:y0,w:w,h:hh,margin:0,inset:0,fontSize:fs,valign:B.mid?'middle':'top',align:'left',fit:'shrink'});return {fs:fs,h:h,ok:h<=hh}}
  ps.forEach(function(p,i){var y=y0+p.y,em=p.fs/72;
    if(!p.t){var L=glue(p.tok).map(function(t){return [t[1],t[0]==='b'?-1:t[0]==='p'?1:0]});
      if(p.mark)s.addText(p.mark,{x:x0,y:y+p.lines[0].a-ASC*em,w:p.in,h:LH*em,margin:0,inset:0,wrap:false,fontSize:p.fs,color:p.color,fontFace:'Calibri',valign:'top'});
      s.addText(runsOf(L,p),{x:x0+p.in,y:y+p.lines[0].a-ASC*em,w:w*.985-p.in+.02,h:p.h,margin:0,inset:0,fontSize:p.fs,valign:'top',align:'left'});return}
    p.lines.forEach(function(l,k){y+=l.a;
      if(!k&&p.mark)s.addText(p.mark,{x:x0,y:y-ASC*em,w:p.in,h:LH*em,margin:0,inset:0,wrap:false,fontSize:p.fs,color:p.color,fontFace:'Calibri',valign:'top'});
      draw(P,s,l,x0+p.in,y,p);y+=l.d+.05*fs/72})});
  return {fs:fs,h:h,ok:h<=hh}}
var DK='0F3D3E',AC='0B6B6B',TINT='E3F0F0',WARM='FBEFD5',GOLD='E9C46A';
function findSec(BOOK,no){for(var i=0;i<BOOK.units.length;i++){var u=BOOK.units[i];for(var j=0;j<u.secs.length;j++)if(u.secs[j].no===no)return {u:u,sc:u.secs[j]}}return null}
/* Turn one book concept (and optionally one part) into a deck the viewer and builder both understand. */
function makeDeck(u,sc,part){
  var pt={};sc.parts.forEach(function(p){pt[p.no]=p.no+'  '+p.title});
  var slides=sc.slides.filter(function(s){return !part||s.s===part}).map(function(s){return {title:s.t,points:s.p,example:s.e||'',quest:s.q||'',partLabel:part?'':(pt[s.s]||'')}});
  return {topic:sc.title+(part?' – '+pt[part].replace(/^\S+\s+/,''):''),kicker:'Unit '+u.no+'  ·  '+u.title+'  ·  '+sc.no+(part?'  ·  '+part:''),sub:'Class 12 Physics',slides:slides,key:sc.no+(part?'-'+part:'')}}
var LOG=null;
/* the picture keeps its own shape */
function pic(s,sl,x,y,w,h){try{var k=sl.iw&&sl.ih?Math.min(w/sl.iw,h/sl.ih):0,a=k?sl.iw*k:w,b=k?sl.ih*k:h;s.addImage({data:sl.img,x:x+(w-a)/2,y:y+(h-b)/2,w:a,h:b})}catch(e){}}
function buildDeck(P,D){
  P.layout='LAYOUT_16x9';
  var sub=D.sub||(D.cls?'Class '+D.cls+' Physics  |  '+D.board:'');
  var s0=P.addSlide();s0.background={color:DK};
  if(D.kicker)s0.addText(D.kicker,{x:.6,y:.8,w:8.8,h:.5,fontSize:14,color:GOLD,fontFace:'Calibri',bold:true,fit:'shrink'});
  flow(P,s0,[{text:D.topic,b:1,color:'FFFFFF'}],{x:.7,y:1.4,w:8.6,h:1.7,max:36,min:20,mid:1});
  if(sub)s0.addText(sub,{x:.6,y:3.3,w:8.8,h:.9,fontSize:16,color:'D9E8E8',fontFace:'Calibri',valign:'top'});
  function note(sl,w,r){if(LOG&&r&&!r.ok)LOG.push([sl.title,w,r.fs,r.h])}
  function bar(s,c){s.addShape('rect',{x:0,y:0,w:10,h:.14,fill:{color:c},line:{color:c}})}
  D.slides.forEach(function(sl){
    var s=P.addSlide(),r;s.background={color:'FFFFFF'};
    if(sl.kind==='fig'){
      bar(s,DK);s.addText(sl.title,{x:.5,y:.3,w:9,h:.6,fontSize:25,bold:true,color:DK,fontFace:'Calibri',fit:'shrink'});
      pic(s,sl,1.2,1.0,7.6,3.9);
      if(sl.cap)s.addText(sl.cap,{x:.5,y:5.0,w:9,h:.4,fontSize:11,italic:true,color:'555555',fontFace:'Calibri'});
      return}
    if(sl.kind==='qa'){
      var QC=sl.marks>=5?'7A1F2B':sl.marks===3?'B8860B':'0B6B6B',img=!!sl.img,tw2=img?5.4:9,ps=sl.steps.map(function(p,k){return {text:p,mark:sl.steps.length>1?(k+1)+'.':''}}),part=0;
      do{ /* an answer that is too long for one slide goes on to the next slide */
        if(part){s=P.addSlide();s.background={color:'FFFFFF'}}
        bar(s,QC);s.addText(sl.partLabel+(part?' (continued)':''),{x:.5,y:.2,w:9,h:.3,fontSize:12,bold:true,color:QC,fontFace:'Calibri',margin:0});
        note(sl,'title',flow(P,s,[{text:sl.title,b:1,color:DK}],{x:.5,y:.52,w:9,h:.98,max:20,min:12,mid:1}));
        s.addShape('rect',{x:.5,y:1.6,w:tw2,h:3.6,fill:{color:'F4F9F9'},line:{color:'F4F9F9'}});
        var B={x:.5,y:1.6,w:tw2,h:3.6,pad:.13,max:18,min:13,gap:.4},take=ps.length;
        while(take>1&&!flow(P,s,ps.slice(0,take),Object.assign({dry:1},B)).ok)take--;
        if(take<ps.length&&take===1&&!flow(P,s,ps.slice(0,1),Object.assign({dry:1},B)).ok)B.min=9;
        if(ps.length===1)B.min=9;
        note(sl,'answer',flow(P,s,ps.slice(0,take),B));ps=ps.slice(take);
        if(img&&!part)pic(s,sl,6.1,1.6,3.4,3.6);
        part++}while(ps.length);
      return}
    bar(s,DK);
    if(sl.partLabel)s.addText(sl.partLabel,{x:.5,y:.2,w:9,h:.3,fontSize:11,bold:true,color:AC,fontFace:font(sl.partLabel),margin:0,fit:'shrink'});
    note(sl,'title',flow(P,s,[{text:sl.title,b:1,color:DK}],{x:.5,y:.5,w:9,h:.78,max:25,min:14,mid:1}));
    var qq=sl.quest||sl.ask,boxes=!!(sl.example||qq),bh=boxes?1.35:0,bx=[],bot=sl.board?4.95:5.3;
    if(boxes){var both=!!(sl.example&&qq);
      if(sl.example)bx.push(['EXAMPLE',sl.example,.5,both?4.4:9,TINT]);if(qq)bx.push(['QUESTION',qq,both?5.1:.5,both?4.4:9,WARM]);
      /* the boxes are as high as their text needs */
      bx.forEach(function(b){b.ps=function(){return [{text:b[0],b:1,color:AC,k:.72},{text:b[1]}]};var h=1.05;while(h<2.1&&!flow(P,s,b.ps(),{x:b[2],y:0,w:b[3],h:h,pad:.12,max:15,min:h<1.9?14:11,gap:.12,dry:1}).ok)h+=.1;bh=Math.max(b===bx[0]?0:bh,h)})}
    note(sl,'points',flow(P,s,sl.points.map(function(p){return {text:p,mark:'•'}}),{x:.5,y:1.38,w:9,h:bot-1.38-(boxes?bh+.12:0),max:boxes?20:23,min:11,gap:.35}));
    bx.forEach(function(b){var y=bot-bh;s.addShape('rect',{x:b[2],y:y,w:b[3],h:bh,fill:{color:b[4]},line:{color:b[4]}});note(sl,b[0],flow(P,s,b.ps(),{x:b[2],y:y,w:b[3],h:bh,pad:.12,max:15,min:10,gap:.12}))});
    if(sl.board)flow(P,s,[{text:'Board: '+sl.board,color:'555555',i:1}],{x:.5,y:5.0,w:9,h:.45,max:11,min:8,mid:1});
    if(sl.say)s.addNotes(sl.say)})}
root.SBM={parse:parse,dom:dom,walk:walk};
var KT={font:font,findSec:findSec,makeDeck:makeDeck,buildDeck:buildDeck,log:function(a){LOG=a}};
if(typeof module!=='undefined'&&module.exports)module.exports=KT;else root.KT=KT;
})(typeof window!=='undefined'?window:this);
