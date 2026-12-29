/* Drawing helpers and the short way to write a question of the revision notes. d = the pencil of the player (see five/player.js).
   RK.q(id,unit,'title|தலைப்பு','question|வினா',`script`,function(d,f){figure},{h:two columns, l:1 list, v:viewBox})
   In the script: #D #S #F #U #E #R #X #V #C are ready headings, "- sentence | வாக்கியம்" is one point of a list. */
(function(){var B='#1d4ed8',G='#0a7050',R='#c2261b',O='#c2620a',P='#7c3aed',M='#6b7a90',K='#14233b',X=window.RK={B:B,G:G,R:R,O:O,P:P,M:M,K:K};
var HD={D:'Definition | வரையறை',S:'Statement | கூற்று',F:'Formula | சமன்பாடு',U:'SI unit | SI அலகு',E:'Example | எடுத்துக்காட்டு',R:'Reason | காரணம்',X:'Explanation | விளக்கம்',V:'Value | மதிப்பு',C:'Condition | நிபந்தனை',N:'Note | குறிப்பு',A:'Result | முடிவு'};
X.q=function(id,u,t,q,s,d,o){o=o||{};s=s.split('\n').map(function(z){z=z.trim();if(/^#[A-Z]$/.test(z))return '# '+HD[z[1]];return z.slice(0,2)==='- '?'# '+z.slice(2):z}).join('\n');
  var x={u:u,t:t.split('|'),q:q.split('|'),s:s,d:d,v:o.v||'0 0 580 360',l:o.l,c:o.c};if(o.h)x.h=o.h;FM.q(id,x)};
/* two names on top and a dashed line between the two halves */
X.T=function(d,a,b,h){return d.a(1,0,-9).t(145,28,a,B,22).t(435,28,b,G,22).l([290,10,290,h||350],'#c3ccd9',2,{d:1})};
X.frac=function(d,x,y,lead,num,den,c,w){w=w||40;if(lead)d.m(x-w/2-8,y+8,lead,c,25,'end');return d.m(x,y-9,num,c,24).l([x-w/2,y,x+w/2,y],c||K,2.4).m(x,y+26,den,c,24)};
X.lens=function(d,x,y,h,w,c){return d.path('M'+x+','+(y-h)+' Q'+(x+w)+','+y+' '+x+','+(y+h)+' Q'+(x-w)+','+y+' '+x+','+(y-h)+' Z',c||'#2e7bbf',2.4,{f:'#cfe4f7'})};
X.hollow=function(d,x,y,h,w){return d.path('M'+(x-w)+','+(y-h)+' H'+(x+w)+' Q'+(x+1)+','+y+' '+(x+w)+','+(y+h)+' H'+(x-w)+' Q'+(x-1)+','+y+' '+(x-w)+','+(y-h)+' Z','#2e7bbf',2.4,{f:'#cfe4f7'})};
/* a light or radio wave with an arrow head; n = number of waves, a = height */
X.wave=function(d,x1,y1,x2,y2,c,n,a,w){var L=Math.hypot(x2-x1,y2-y1),g=Math.atan2(y2-y1,x2-x1),p=[],i,u,v,k=Math.max(40,(n||3)*14);for(i=0;i<=k;i++){u=(L-12)*i/k;v=Math.sin(i/k*Math.PI*2*(n||3))*(a||5.5);p.push(x1+u*Math.cos(g)-v*Math.sin(g),y1+u*Math.sin(g)+v*Math.cos(g))}return d.l(p,c,w||2.8).hd(x2-Math.cos(g)*6,y2-Math.sin(g)*6,g*180/Math.PI,c,9)};
X.hole=function(d,x,y,s){return d.c(x,y,s||7,'W',R,2.8)};X.el=function(d,x,y,s){return d.c(x,y,s||7,B)};
/* a straight ray with an arrow head in the middle */
X.ray=function(d,p,c,w){d.l(p,c||'#e2574c',w||2.6);for(var i=0;i<p.length-2;i+=2){var a=Math.atan2(p[i+3]-p[i+1],p[i+2]-p[i]);if(Math.hypot(p[i+2]-p[i],p[i+3]-p[i+1])>50)d.hd((p[i]+p[i+2])/2,(p[i+1]+p[i+3])/2,a*180/Math.PI,c||'#e2574c',9)}return d};
/* diode symbol; type: '' , 'led', 'photo', 'zener' */
X.dio=function(d,x,y,deg,z,ty){z=z||1;var g=function(a){return d.op>0&&d.g>0?d.x('<g transform="translate('+x+' '+y+') rotate('+(deg||0)+') scale('+z+')" opacity="'+Math.min(1,d.g*d.op)+'">'+a+'</g>'):d},s='<path d="M-44,0 H44" stroke="'+K+'" stroke-width="3"/><path d="M-20,-20 L18,0 L-20,20 Z" fill="#ffe2b8" stroke="'+K+'" stroke-width="3" stroke-linejoin="round"/><path d="'+(ty==='zener'?'M10,-26 L18,-20 V20 L26,26':'M18,-21 V21')+'" fill="none" stroke="'+K+'" stroke-width="4" stroke-linecap="round"/>';
  if(ty==='led'||ty==='photo')[[0,-26],[18,-24]].forEach(function(q){var a=ty==='led'?[q[0],q[1],q[0]+18,q[1]-24]:[q[0]+18,q[1]-24,q[0],q[1]],w=Math.atan2(a[3]-a[1],a[2]-a[0])*180/Math.PI;s+='<path d="M'+a[0]+','+a[1]+' L'+a[2]+','+a[3]+'" stroke="'+O+'" stroke-width="3"/><path transform="translate('+a[2]+' '+a[3]+') rotate('+w+')" d="M6,0 L-6,-5 V5 Z" fill="'+O+'"/>'});return g(s)};
/* a closed circuit: rectangle with parts in the middle of its sides. o={t:'R:R',b:'AC',l:..,r:..}; two parts on one side: 'R:R,L:L'
   parts: R C L E(cell) EE(battery) AC A V G D LED ZEN K(key) B(bulb) */
X.cir=function(d,x,y,w,h,o){d.l([x,y,x+w,y,x+w,y+h,x,y+h,x,y],K,3);['t','r','b','l'].forEach(function(s){if(!o[s])return;var H=s==='t'||s==='b',Q=o[s].split(',');Q.forEach(function(e,i){var m=e.split(':'),f=(i+1)/(Q.length+1),X1=H?x+w*f:s==='l'?x:x+w,Y1=H?(s==='t'?y:y+h):y+h*f,a=H?0:90,z=function(L){return H?[X1-L,Y1,X1+L,Y1]:[X1,Y1-L,X1,Y1+L]},k=m[0],q;
   if(k==='R'){q=z(38);d.l(q,'#fff',9).zz(q[0],q[1],q[2],q[3])}
   else if(k==='L'){q=z(38);d.l(q,'#fff',9);H?d.coil(q[0],q[1],q[2],q[3],4,K,3.4):d.coil(q[2],q[3],q[0],q[1],4,K,3.4)}
   else if(k==='C')d.cap(X1,Y1,a);else if(k==='E')d.ce(X1,Y1,a+(m[2]==='r'?180:0));else if(k==='EE'){q=z(14);d.ce(q[0],q[1],a).ce(q[2],q[3],a)}
   else if(k==='AC')d.ac(X1,Y1,20);else if(k==='D')X.dio(d,X1,Y1,a+(m[2]==='r'?180:0),.8);else if(k==='LED'||k==='ZEN')X.dio(d,X1,Y1,a+(m[2]==='r'?180:0),.8,k==='LED'?'led':'zener');else if(k==='K')d.key(X1,Y1);
   else if(k==='B'){d.c(X1,Y1,19,'#fff3b8',K,3,1).l([X1-13,Y1-13,X1+13,Y1+13],K,2.6).l([X1+13,Y1-13,X1-13,Y1+13],K,2.6)}
   else d.met(X1,Y1,k,20);
   if(m[1]&&m[1]!=='-'){var off={t:[0,-28],b:[0,46],l:[-30,8],r:[30,8]}[s];d.m(X1+off[0],Y1+off[1],m[1],B,23,s==='l'?'end':s==='r'?'start':undefined)}})});return d};
/* a picture sign (emoji) */
X.em=function(d,x,y,c,z){return d.op>0&&d.g>0?d.x('<text x="'+x+'" y="'+y+'" font-size="'+(z||54)+'" text-anchor="middle" dominant-baseline="central" opacity="'+Math.min(1,d.g*d.op).toFixed(2)+'" style="font-family:&quot;Apple Color Emoji&quot;,&quot;Segoe UI Emoji&quot;,&quot;Noto Color Emoji&quot;,sans-serif">'+c+'</text>'):d};
/* tiles with a picture and a name, one for each step: X.tiles(d,[['📷','camera flash|கேமரா'],...]) */
X.tiles=function(d,a,y0,H){var n=a.length,c=n===4||n===2?2:3,r=Math.ceil(n/c),W=c===2?240:176,g=(580-c*W)/(c+1),h=((H||360)-(y0||0)-12*(r+1))/r;h=Math.min(h,r===1?210:168);var top=(y0||0)+((H||360)-(y0||0)-r*h-(r-1)*12)/2;a.forEach(function(q,i){var row=Math.floor(i/c),k=row===r-1&&n%c?n%c:c,gx=(580-k*W-(k-1)*g)/2,x=gx+(i%c)*(W+g),y=top+row*(h+12);d.a(q[2]||i+1);d.r(x,y,W,h,['#eef3fd','#e8f6ef','#fdf1e3','#f1ebfd','#fdecea','#eef1f6'][i%6],['#9db8ee','#8fcdb2','#eebf8a','#c3aef2','#efaaa3','#b9c3d1'][i%6],2.4,12);X.em(d,x+W/2,y+h*.38,q[0],Math.min(62,h*.42));d.t(x+W/2,y+h*.83,q[1],K,17)});return d};
/* nucleus: p protons (red), n neutrons (grey) */
X.nuc=function(d,x,y,p,n,r){r=r||9;var N=p+n,i,a,q,L=[];for(i=0;i<N;i++){q=r*1.12*Math.sqrt(i+.3);a=i*2.39996;L.push([x+q*Math.cos(a),y+q*Math.sin(a),(i*p)%N<p])}L.reverse().forEach(function(z){d.c(z[0],z[1],r,z[2]?'#e2574c':'#aab4c2',K,1.3)});return d};
/* ball of atoms */
X.hexa=function(n,s){var a=[],q,r;for(q=-n;q<=n;q++)for(r=-n;r<=n;r++)if(Math.abs(q+r)<=n)a.push([s*(q+r/2),s*r*.866,Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))===n]);return a};
/* two charged parallel plates (upright), plus on the left */
X.plates=function(d,x,y,w,h,n){d.r(x-6,y,10,h,'#f6c9c4',R,2.4).r(x+w-4,y,10,h,'#cbdafb',B,2.4);for(var i=0;i<(n||4);i++)d.t(x-20,y+h*(i+.5)/(n||4)+7,'+',R,21).t(x+w+18,y+h*(i+.5)/(n||4)+7,'−',B,21);return d};
/* p-n junction block */
X.pn=function(d,x,y,w,h,dep){d.r(x,y,w/2,h,'#fbd9d5',K,2.4).r(x+w/2,y,w/2,h,'#d6e3fc',K,2.4);if(dep)d.r(x+w/2-dep/2,y,dep,h,'#f1f3f7',M,1.6);return d.m(x+16,y+26,'p',R,24).m(x+w-16,y+26,'n',B,24)};
/* round sun, eye, Earth's surface */
X.sun=function(d,x,y,r){for(var i=0;i<12;i++){var a=i*Math.PI/6;d.l([x+Math.cos(a)*(r+6),y+Math.sin(a)*(r+6),x+Math.cos(a)*(r+15),y+Math.sin(a)*(r+15)],'#f0a417',3.4)}return d.c(x,y,r,'#ffd23f','#f0a417',3)};
X.earth=function(d,y,h){return d.path('M0,'+(y+h)+' Q290,'+(y-h*.4)+' 580,'+(y+h)+' V400 H0 Z','#2f8a5b',3,{f:'#cdebd6'})};
})();
