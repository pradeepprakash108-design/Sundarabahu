(function(){var r=String.raw,R='#c2261b',B='#1d4ed8',G='#0a7050',O='#c2620a',P='#7c3aed',Y='#e39a00',S=Math.sin,C=Math.cos,D=Math.PI/180,PI=Math.PI;
function e1(d,x,y,q){d.c(x,y,q||7,B,'#fff',1.6);d.l([x-(q||7)*.48,y,x+(q||7)*.48,y],'#fff',2)}
function ho(d,x,y,q){d.c(x,y,q||7,'#fff',R,2.4)}
function ion(d,x,y,s,q){q=q||10;var c=s==='+'?'#d9694f':'#5b82c9';d.c(x,y,q,s==='+'?'#fde2da':'#dbe6fa',c,2).l([x-q*.45,y,x+q*.45,y],c,2.2);if(s==='+')d.l([x,y-q*.45,x,y+q*.45],c,2.2)}
function pho(d,x0,y0,x1,y1,p,c,len,wl,A){var L=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/L,uy=(y1-y0)/L,h=L*p,t0=Math.max(0,h-(len||60)),q=[],k,N=30;if(h<8)return;for(k=0;k<=N;k++){var s=t0+(h-t0)*k/N,w=(A||6)*S(s/(wl||12)*2*PI);q.push(x0+ux*s-uy*w,y0+uy*s+ux*w)}d.l(q,c,3);d.hd(x0+ux*h,y0+uy*h,Math.atan2(uy,ux)/D,c,10)}
/* diode pointing along deg (screen degrees) */
function dio(d,x,y,deg,on,s){s=s||1;var a=(deg||0)*D,c=C(a),q=S(a),f=function(u,v){return [x+(u*c-v*q)*s,y+(u*q+v*c)*s]},A=f(-16,-17),B1=f(16,0),C1=f(-16,17),E=f(16,-18),F=f(16,18);d.path('M'+A+' L'+B1+' L'+C1+' Z','K',2.8,{f:on?'#ffc36b':'#dfe6f1'}).l([E[0],E[1],F[0],F[1]],'K',4)}
/* npn transistor: base at (x-44,y), collector (x+14,y-48), emitter (x+14,y+48) */
function npn(d,x,y,on,lab){d.c(x,y,34,on?'#fff0cf':'#f4f7fb','K',2.4).l([x-44,y,x-8,y],'K',3).l([x-8,y-19,x-8,y+19],'K',5).l([x-8,y-8,x+14,y-26,x+14,y-48],'K',3).l([x-8,y+8,x+14,y+26,x+14,y+48],'K',3).hd(x+6,y+19.5,39,'K',9);if(lab!==0)d.m(x-30,y-10,'B','K',19).m(x+34,y-30,'C','K',19).m(x+34,y+44,'E','K',19)}
/* p-n block, half width of the empty region = dep */
function pnb(d,x,y,w,h,dep,o){o=o||{};var m=x+w/2;d.r(x,y,w/2,h,'#fdeeea','K',2.6).r(m,y,w/2,h,'#e8f0fd','K',2.6);if(dep>0)d.r(m-dep,y+2,2*dep,h-4,'#fff',null,0).l([m-dep,y,m-dep,y+h],'M',2,{d:1}).l([m+dep,y,m+dep,y+h],'M',2,{d:1}).l([m,y,m,y+h],'K',2.6);if(!o.nl)d.m(x+22,y+28,'p',R,26).m(x+w-22,y+28,'n',B,26)}

function lattice(d,f,free){var X=[130,290,450],Yy=[80,215,350],i,j;for(j=0;j<3;j++)for(i=0;i<3;i++){[[1,0],[0,1]].forEach(function(q){var a=X[i],b=Yy[j],a2=X[i+q[0]],b2=Yy[j+q[1]];if(a2===undefined||b2===undefined)return;var mx=(a+a2)/2,my=(b+b2)/2;d.path(q[0]?'M'+(a+26)+','+(b-8)+' Q'+mx+','+(b-26)+' '+(a2-26)+','+(b-8)+' M'+(a+26)+','+(b+8)+' Q'+mx+','+(b+26)+' '+(a2-26)+','+(b+8):'M'+(a-8)+','+(b+26)+' Q'+(a-26)+','+my+' '+(a-8)+','+(b2-26)+' M'+(a+8)+','+(b+26)+' Q'+(a+26)+','+my+' '+(a+8)+','+(b2-26),'#b7c2d2',2);if(q[0]){e1(d,mx-10,my,6);e1(d,mx+10,my,6)}else{e1(d,mx,my-10,6);e1(d,mx,my+10,6)}})}
 for(j=0;j<3;j++)for(i=0;i<3;i++){var c=i===1&&j===1&&free;d.c(X[i],Yy[j],28,c?'#ffd9a0':'#dfe6f1',c?O:'#5b6b86',2.6).t(X[i],Yy[j]-1,c?'P|P':'Si|Si','K',19).m(X[i],Yy[j]+18,c?'+5':'+4',c?O:'M',15)}}
FM.q('u10-q1',{t:['n-type extrinsic semiconductor','n–வகை புறவியலான குறைகடத்தி'],q:['Elucidate the formation of n-type extrinsic semiconductors.','n–வகை புறவியலான குறைகடத்திகள் உருவாக்கப்படுவதை விளக்கமாக எழுதுக.'],c:{},
s:r`# Doping | மாசூட்டுதல்
~ Silicon has 4 valence electrons. | சிலிக்கானுக்கு 4 இணைதிறன் எலக்ட்ரான்கள்.
The process of adding impurities to the intrinsic semiconductor is called doping. It increases the number of charge carriers and so the electrical conductivity. | உள்ளார்ந்த குறைகடத்தியுடன் மாசுகளைச் சேர்க்கும் நிகழ்வு மாசூட்டுதல் எனப்படும். இது மின்னூட்ட ஊர்திகளின் செறிவையும் மின்கடத்துதிறனையும் அதிகரிக்கிறது.
# Adding a pentavalent atom | ஐந்து இணைதிறன் அணுவைச் சேர்த்தல்
~ Phosphorus has 5 valence electrons. | பாஸ்பரசுக்கு 5 இணைதிறன் எலக்ட்ரான்கள்.
An n-type semiconductor is obtained by doping a pure silicon or germanium crystal with pentavalent impurity atoms such as phosphorus, arsenic and antimony. | தூய சிலிக்கான் அல்லது ஜெர்மானியம் படிகத்துடன் பாஸ்பரஸ், ஆர்சனிக், ஆண்டிமனி போன்ற ஐந்து இணைதிறன் மாசு அணுக்களை மாசூட்டும்போது n–வகை குறைகடத்தி பெறப்படுகிறது.
# The fifth electron | ஐந்தாவது எலக்ட்ரான்
~ Four are used in bonds. One is left free. | நான்கு பிணைப்பில் உள்ளன. ஒன்று கட்டுறாமல் உள்ளது.
Four of the five valence electrons of the impurity atom form covalent bonds with four silicon atoms. | மாசு அணுவின் ஐந்து இணைதிறன் எலக்ட்ரான்களில் நான்கு, அருகிலுள்ள நான்கு சிலிக்கான் அணுக்களுடன் சகப்பிணைப்பை ஏற்படுத்துகின்றன.
The fifth electron is not used in the bond. It is only loosely attached to the nucleus. | ஐந்தாவது எலக்ட்ரான் பிணைப்பில் பயன்படுவதில்லை. அது அணுக்கருவுடன் தளர்வாகவே பிணைக்கப்பட்டுள்ளது.
# Donor energy level | கொடையாளி ஆற்றல் நிலை
~ Energy needed: only 0.01 eV for Ge and 0.05 eV for Si | தேவையான ஆற்றல்: Ge க்கு 0.01 eV, Si க்கு 0.05 eV மட்டுமே
The energy level of the fifth electron is just below the conduction band edge. It is called the donor energy level. | ஐந்தாவது எலக்ட்ரானின் ஆற்றல் நிலை, கடத்து பட்டையின் விளிம்புக்குச் சற்று கீழே உள்ளது. இது கொடையாளி ஆற்றல் நிலை எனப்படும்.
At room temperature these electrons easily move to the conduction band by absorbing thermal energy. | அறை வெப்பநிலையில் இந்த எலக்ட்ரான்கள் வெப்ப ஆற்றலை உட்கவர்ந்து எளிதில் கடத்து பட்டையை அடைகின்றன.
The pentavalent atoms donate electrons to the conduction band. So they are called donor impurities. | ஐந்து இணைதிறன் மாசு அணுக்கள் கடத்து பட்டைக்கு எலக்ட்ரானை அளிப்பதால் கொடையாளி மாசுகள் எனப்படும்.
# Charge carriers | மின்னூட்ட ஊர்திகள்
~ Many electrons, few holes | அதிக எலக்ட்ரான்கள், சில துளைகள்
Each impurity atom gives one extra electron, in addition to the thermally generated electrons. The thermally generated electrons leave holes in the valence band. | வெப்பத்தால் உருவான எலக்ட்ரான்களுடன் கூடுதலாக ஒவ்வொரு மாசு அணுவும் ஓர் எலக்ட்ரானை அளிக்கிறது. வெப்பத்தால் உருவான எலக்ட்ரான்கள் இணைதிறன் பட்டையில் துளைகளை உண்டாக்கும்.
So electrons are the majority carriers and holes are the minority carriers. | எனவே எலக்ட்ரான்கள் பெரும்பான்மை ஊர்திகள்; துளைகள் சிறுபான்மை ஊர்திகள்.`,
d:function(d,f){var i=f.i,k;if(i<3){d.a(1);lattice(d,f,i>0);if(i>=1){d.a(i+1,i===2?2:1);if(i===1)d.c(290,215,46+4*S(f.c*4),'none',O,4);if(i===2){var a=f.c*1.2;d.c(290,215,58,'none','#aab6c8',2,1);e1(d,290+58*C(a),215+58*S(a),10);d.t(290,440,'the fifth electron is free to move|ஐந்தாவது எலக்ட்ரான் எளிதில் நகரும்',B,21)}else d.t(290,440,'phosphorus in place of one silicon|ஒரு சிலிக்கானுக்குப் பதில் பாஸ்பரஸ்',O,20)}else d.t(290,440,'pure silicon crystal|தூய சிலிக்கான் படிகம்','K',20);return}
 d.a(i+1);d.r(90,50,400,90,'#dbe6fa','K',2.6).r(90,320,400,100,'#fde2da','K',2.6);d.t(290,40,'conduction band|கடத்து பட்டை',B,20).t(290,448,'valence band|இணைதிறன் பட்டை',R,20);if(i===3){d.dm(60,140,60,320,'E_g','K')}d.a(i+1);d.l([90,172,490,172],O,3,{d:1}).t(290,212,'donor energy level|கொடையாளி ஆற்றல் நிலை',O,20);
 for(k=0;k<8;k++){var q=i===3?Math.max(0,Math.min(1,((f.c*.4+k*.21)%1.8)-.3)):1;ho,e1(d,120+k*48,172-q*(50+(k%3)*18),9)}if(i===4){[[180,370],[390,380]].forEach(function(p,m){ho(d,p[0],p[1],10);e1(d,p[0]+20,80,9)});d.a(5,1).t(290,370,'few holes|சில துளைகள்',R,21).t(290,240,'','K',10)}}});

FM.q('u10-q2',{t:['Depletion region and barrier potential','இயக்கமில்லா பகுதியும் மின்னழுத்த அரணும்'],q:['Explain the formation of depletion region and barrier potential in PN junction diode.','ஒரு PN சந்தி டையோடின் இயக்கமில்லாத பகுதி மற்றும் மின்னழுத்த அரண் ஆகியவை உருவாவதை விவரி.'],c:{},
s:r`# p-n junction | p–n சந்தி
~ White: holes. Blue: electrons. | வெள்ளை: துளைகள். நீலம்: எலக்ட்ரான்கள்.
A single semiconductor crystal is doped such that one side is p-type and the other side is n-type. The contact surface between the two is called the p-n junction. | ஒரே குறைகடத்திப் படிகத்தின் ஒரு பகுதி p–வகையாகவும் மறுபகுதி n–வகையாகவும் மாசூட்டப்படுகிறது. இரு பகுதிகளுக்கு இடையேயுள்ள தொடும் பரப்பு p–n சந்தி எனப்படும்.
# Diffusion | விரவல்
~ From higher concentration to lower concentration | அதிகச் செறிவிலிருந்து குறைந்த செறிவுக்கு
The n-side has more electrons and the p-side has more holes. So electrons diffuse from n-side to p-side and holes diffuse from p-side to n-side. | n–பகுதியில் எலக்ட்ரான் செறிவும் p–பகுதியில் துளைச் செறிவும் அதிகம். எனவே எலக்ட்ரான்கள் n–பகுதியிலிருந்து p–பகுதிக்கும், துளைகள் p–பகுதியிலிருந்து n–பகுதிக்கும் விரவுகின்றன.
The current due to the diffusion of majority carriers is called diffusion current. | பெரும்பான்மை ஊர்திகளின் விரவலால் ஏற்படும் மின்னோட்டம் விரவல் மின்னோட்டம் எனப்படும்.
# Depletion region | இயக்கமில்லா பகுதி
~ The ions cannot move. | அயனிகளால் நகர இயலாது.
When an electron leaves the n-side, a pentavalent atom becomes a positive ion. The electron combines with a hole in the p-side and a trivalent atom becomes a negative ion. | எலக்ட்ரான் n–பகுதியை விட்டு வெளியேறும்போது ஐந்து இணைதிறன் அணு நேர் அயனியாகிறது. அது p–பகுதியில் துளையுடன் இணையும்போது மூன்று இணைதிறன் அணு எதிர் அயனியாகிறது.
A layer of positive ions and a layer of negative ions form on either side of the junction. This thin region, free from charge carriers, is called the depletion region. | சந்தியின் இருபுறமும் நேர் அயனி அடுக்கும் எதிர் அயனி அடுக்கும் உருவாகின்றன. மின்னூட்ட ஊர்திகளற்ற இந்த மெல்லிய பகுதி இயக்கமில்லா பகுதி எனப்படும்.
# Drift current | இழுப்பு மின்னோட்டம்
~ At equilibrium: diffusion current = drift current | சமநிலையில்: விரவல் மின்னோட்டம் = இழுப்பு மின்னோட்டம்
The ions set up an electric field from the n-side to the p-side. It drives the minority carriers across the junction. This current is called drift current. | அயனிகள் n–பகுதியிலிருந்து p–பகுதிக்கு ஒரு மின்புலத்தை ஏற்படுத்துகின்றன. இது சிறுபான்மை ஊர்திகளைச் சந்தியின் வழியே இழுக்கிறது. இம்மின்னோட்டம் இழுப்பு மின்னோட்டம் எனப்படும்.
Diffusion current and drift current flow in opposite directions. When they become equal, no net current flows across the junction. | விரவல் மின்னோட்டமும் இழுப்பு மின்னோட்டமும் எதிரெதிர் திசையில் பாய்கின்றன. இரண்டும் சமமாகும்போது சந்தியின் குறுக்கே நிகர மின்னோட்டம் இல்லை.
# Barrier potential | மின்னழுத்த அரண்
~ At 25 °C: 0.7 V for silicon, 0.3 V for germanium | 25 °C இல்: சிலிக்கானுக்கு 0.7 V, ஜெர்மானியத்துக்கு 0.3 V
The immobile ions on both sides produce a potential difference across the junction. It stops further diffusion of charges. | இருபுறமும் உள்ள நகர இயலாத அயனிகள் சந்தியின் குறுக்கே மின்னழுத்த வேறுபாட்டை ஏற்படுத்துகின்றன. இது மேலும் ஊர்திகள் விரவுவதைத் தடுக்கிறது.
This potential difference across the depletion layer is called the barrier potential $V_b$. | இயக்கமில்லா பகுதியின் குறுக்கே உள்ள இந்த மின்னழுத்த வேறுபாடு மின்னழுத்த அரண் $V_b$ எனப்படும்.`,
d:function(d,f){var i=f.i,k,j,x=40,y=90,w=500,h=210,m=290,dep=i<2?0:i===2?62*d.p(3,1,.3,2):62;d.a(1);pnb(d,x,y,w,h,dep);
 for(j=0;j<4;j++)for(k=0;k<5;k++){var a=x+58+k*40,b=m+30+k*40,Y1=y+52+j*42,jx=5*S(f.c*2+k*3+j*5);if(a<m-dep-8)ho(d,a+jx,Y1+jx*.5,8);else if(i>=2)0;if(b>m+dep+8&&b<x+w-14)e1(d,b-jx,Y1-jx*.5,8)}
 if(dep>20)for(j=0;j<4;j++)[[-46,'-'],[-18,'-'],[18,'+'],[46,'+']].forEach(function(q){if(Math.abs(q[0])<dep)ion(d,m+q[0],y+52+j*42,q[1],11)});
 if(i===0)d.t(290,340,'junction|சந்தி','K',21).v(290,322,290,304,'K',3.4);
 if(i===1){d.a(2);for(j=0;j<3;j++){var p=(f.c*.35+j*.33)%1;e1(d,m+110-p*220,y+74+j*50,10);ho(d,m-110+p*220,y+94+j*50,10)}d.a(2,1);d.v(210,340,330,340,R,5).t(130,347,'holes|துளைகள்',R,20).v(370,376,250,376,B,5).t(440,383,'electrons|எலக்ட்ரான்கள்',B,20)}
 if(i===2){d.a(3,2);d.dm(m-62,y+h+22,m+62,y+h+22,'','K').t(290,y+h+58,'depletion region|இயக்கமில்லா பகுதி',G,24)}
 if(i===3){d.a(4);d.v(m+58,y-20,m-58,y-20,G,6).m(m,y-32,r`\v{E}`,G,28);d.a(4,1);d.v(170,350,410,350,O,8).t(290,336,'diffusion current|விரவல் மின்னோட்டம்',O,20).v(410,410,170,410,P,8).t(290,396,'drift current|இழுப்பு மின்னோட்டம்',P,20)}
 if(i===4){d.a(5);d.l([80,430,m-62,430],R,5).path('M'+(m-62)+',430 C'+(m-20)+',430 '+(m+20)+',350 '+(m+62)+',350',G,5).l([m+62,350,500,350],B,5);d.dm(520,430,520,350,'V_b',G,8);d.l([500,430,532,430],'M',1.6,{d:1})}}});

/* ---------- rectifiers ---------- */
function wave(d,X0,W,y,A,fn,u,c,lab){d.v(X0,y,X0+W+22,y,'K',2.2).v(X0,y+A+6,X0,y-A-14,'K',2.2);var q=[],q2=[],k;for(k=0;k<=150;k++){var t=3*k/150;q.push(X0+W*t/3,y-A*fn(t));if(t<=u)q2.push(X0+W*t/3,y-A*fn(t))}d.l(q,'#c3cbd8',2.4);if(q2.length>3)d.l(q2,c,4.4);d.m(X0-24,y-A+2,lab,'K',23)}
function trans(d,x,y0,y1){d.coil(x,y0,x,y1,6,'#a9713f',3.4).coil(x+44,y1,x+44,y0,6,'#a9713f',3.4).l([x+18,y0,x+18,y1],'#5b6b86',3).l([x+26,y0,x+26,y1],'#5b6b86',3)}
FM.q('u10-q3',{t:['Half wave rectifier','அரை அலைதிருத்தி'],q:['Draw the circuit diagram of a half wave rectifier and explain its working.','ஒரு அரை அலைதிருத்தியின் படம் வரைந்து அதன் செயல்பாட்டினை விளக்குக.'],c:{'R_L':O,'V_0':G},
s:r`# Circuit | மின்சுற்று
~ Rectification: changing AC into DC | திருத்துதல்: AC ஐ DC ஆக மாற்றுதல்
The circuit has a transformer, a p-n junction diode and a load resistor $R_L$. | இச்சுற்றில் ஒரு மின்மாற்றி, ஒரு p–n சந்தி டையோடு, ஒரு பளு மின்தடை $R_L$ உள்ளன.
Only one half of the AC input is passed by the diode; the other half is blocked. So it is called a half wave rectifier. | AC உள்ளீட்டின் ஒரு பாதியை மட்டும் டையோடு அனுமதிக்கிறது; மறுபாதி தடுக்கப்படுகிறது. எனவே இது அரை அலைதிருத்தி எனப்படும்.
# Positive half cycle | நேர் அரைச் சுற்று
~ Forward bias: diode conducts | முன்னோக்குச் சார்பு: டையோடு கடத்தும்
The terminal A becomes positive with respect to B. The diode is forward biased, so it conducts. | A முனை, B முனையைப் பொருத்து நேர்மின் முனையாகிறது. டையோடு முன்னோக்குச் சார்பில் அமைந்து மின்னோட்டத்தைக் கடத்துகிறது.
Current flows through $R_L$. The voltage developed across $R_L$ is the output voltage $V_0$. | $R_L$ வழியே மின்னோட்டம் பாய்கிறது. $R_L$ குறுக்கே உருவாகும் மின்னழுத்தமே வெளியீட்டு மின்னழுத்தம் $V_0$.
# Negative half cycle | எதிர் அரைச் சுற்று
~ Reverse bias: diode does not conduct | பின்னோக்குச் சார்பு: டையோடு கடத்தாது
The terminal A is negative with respect to B. The diode is reverse biased and does not conduct. | A முனை, B முனையைப் பொருத்து எதிர்மின் முனையாகிறது. டையோடு பின்னோக்குச் சார்பில் அமைந்து மின்னோட்டத்தைக் கடத்தாது.
No current passes through $R_L$. So the negative half cycle does not appear in the output. | $R_L$ வழியே மின்னோட்டம் பாயாது. எனவே எதிர் அரைச்சுற்று வெளியீட்டில் பெறப்படாது.
# Output and efficiency | வெளியீடும் பயனுறுதிறனும்
~ $η$ = output DC power ÷ input AC power | $η$ = வெளியீடு DC திறன் ÷ உள்ளீடு AC திறன்
The output is not a steady DC voltage; it is a pulsating wave. Filter circuits and voltage regulator circuits are needed to get a steady voltage. | வெளியீடு மாறாத DC மின்னழுத்தம் அல்ல; துடிப்பு அலை. மாறாத மின்னழுத்தத்தைப் பெற வடிகட்டிச் சுற்றும் மின்னழுத்தக் கட்டுப்படுத்திச் சுற்றும் தேவை.
! "Efficiency of half wave rectifier|அரை அலைதிருத்தியின் பயனுறுதிறன்" = 40.6 %`,
d:function(d,f){var i=f.i,u=(f.c*.32)%3,ph=u%1;if(i===1){u=ph<.5?ph:.5;ph=(f.c*.2)%.5;u=ph}if(i===2){ph=.5+(f.c*.2)%.5;u=ph}var pos=ph<.5;d.a(1);
 d.l([50,102,50,70,110,70],'K',3).l([50,144,50,200,110,200],'K',3).ac(50,123,21);trans(d,110,72,198);d.l([154,70,440,70,440,86],'K',3).l([154,200,440,200,440,184],'K',3);d.zz(440,70,440,200,O);dio(d,280,70,0,i>0&&pos);
 d.m(176,56,'A','K',23).m(176,226,'B','K',23).m(478,142,'R_L',O,24).m(538,142,'V_0',G,25);d.l([440,70,512,70],'K',2.4).l([440,200,512,200],'K',2.4).c(514,70,5,'#fff','K',2.4).c(514,200,5,'#fff','K',2.4);
 if(i>0){d.a(2);d.t(204,58,pos?'+|+':'−|−',pos?R:B,28).t(204,230,pos?'−|−':'+|+',pos?B:R,28);if(pos){d.fl([154,70,440,70,440,200,154,200],70,G);d.t(290,120,'conducts|கடத்தும்',G,20)}else d.t(290,120,'blocks|தடுக்கும்',R,20)}else d.t(280,112,'diode|டையோடு','K',18);
 d.a(1,1);wave(d,60,430,310,38,function(t){return S(2*PI*t)},u,B,'v_i');wave(d,60,430,436,38,function(t){return Math.max(0,S(2*PI*t))},u,G,'v_0');d.t(540,340,'time|நேரம்','M',16)}});

FM.q('u10-q4',{t:['Full wave rectifier','முழு அலைதிருத்தி'],q:['Explain the construction and working of a full wave rectifier.','ஒரு முழு அலைதிருத்தியின் அமைப்பு மற்றும் செயல்படும் விதத்தினை விளக்குக.'],c:{'R_L':O,'D_1':R,'D_2':B},
s:r`# Construction | அமைப்பு
~ C is the centre tap (zero volt). | C என்பது மையச் சாவி (சுழி வோல்ட்).
It has two p-n junction diodes $D_1$ and $D_2$, a centre tap transformer and a load resistor $R_L$. | இதில் $D_1$, $D_2$ என்ற இரு p–n சந்தி டையோடுகள், ஒரு மையச்சாவி மின்மாற்றி, ஒரு பளு மின்தடை $R_L$ உள்ளன.
The centre is taken as the ground or zero voltage reference point. Each diode rectifies one half of the total secondary voltage. | மையம் தரையிணைப்பு அல்லது சுழி மின்னழுத்தக் குறிப்புப் புள்ளியாகக் கருதப்படுகிறது. ஒவ்வொரு டையோடும் மொத்தத் துணைச்சுற்று மின்னழுத்தத்தில் ஒரு பாதியைத் திருத்துகிறது.
# Positive half cycle | நேர் அரைச் சுற்று
~ Path: $M D_1 A B C$ | பாதை: $M D_1 A B C$
M is positive, C is at zero and N is at negative potential. $D_1$ is forward biased and $D_2$ is reverse biased. | M நேர்மின் முனையாகவும், C சுழி மின்னழுத்தமாகவும், N எதிர்மின் முனையாகவும் அமைகின்றன. $D_1$ முன்னோக்குச் சார்பிலும் $D_2$ பின்னோக்குச் சார்பிலும் உள்ளன.
So $D_1$ conducts and current flows along the path $M D_1 A B C$. | எனவே $D_1$ கடத்துகிறது; மின்னோட்டம் $M D_1 A B C$ பாதையில் பாய்கிறது.
# Negative half cycle | எதிர் அரைச் சுற்று
~ Path: $N D_2 A B C$ | பாதை: $N D_2 A B C$
N is positive, C is at zero and M is at negative potential. $D_2$ is forward biased and $D_1$ is reverse biased. | N நேர்மின் முனையாகவும், C சுழி மின்னழுத்தமாகவும், M எதிர்மின் முனையாகவும் அமைகின்றன. $D_2$ முன்னோக்குச் சார்பிலும் $D_1$ பின்னோக்குச் சார்பிலும் உள்ளன.
So $D_2$ conducts and current flows along the path $N D_2 A B C$. | எனவே $D_2$ கடத்துகிறது; மின்னோட்டம் $N D_2 A B C$ பாதையில் பாய்கிறது.
# Output and efficiency | வெளியீடும் பயனுறுதிறனும்
~ Both halves appear in the output. | இரு அரைச்சுற்றுகளும் வெளியீட்டில் கிடைக்கும்.
In both half cycles the current flows through the load in the same direction. The output is still pulsating. | இரு அரைச்சுற்றுகளிலும் பளு வழியே மின்னோட்டம் ஒரே திசையில் பாய்கிறது. வெளியீடு இன்னும் துடிப்புத்தன்மையுடனே இருக்கும்.
! "Efficiency of full wave rectifier|முழு அலைதிருத்தியின் பயனுறுதிறன்" = 81.2 %
It is twice that of a half wave rectifier. | இது அரை அலைதிருத்தியைப் போல் இருமடங்கு.`,
d:function(d,f){var i=f.i,u=(f.c*.32)%3,ph=u%1;if(i===1){ph=(f.c*.2)%.5;u=ph}if(i===2){ph=.5+(f.c*.2)%.5;u=ph}var pos=ph<.5;d.a(1);
 d.l([50,112,50,54,110,54],'K',3).l([50,154,50,216,110,216],'K',3).ac(50,133,21);trans(d,110,56,214);d.l([154,54,470,54,470,72],'K',3).l([154,216,350,216,350,54],'K',3).l([154,135,341,135],'K',3).arc(350,135,9,180,0,'K',3).l([359,135,400,135,400,216,470,216,470,200],'K',3).c(350,54,4.6,'K').zz(470,54,470,216,O);dio(d,260,54,0,i>0&&pos);dio(d,260,216,0,i>0&&!pos);
 d.m(174,42,'M','K',22).m(174,127,'C','K',22).m(174,242,'N','K',22).m(260,28,'D_1',R,23).m(260,190,'D_2',B,23).m(470,40,'A','K',22).m(470,242,'B','K',22).m(508,144,'R_L',O,24).gnd(420,216);
 if(i>0){d.a(2);d.t(208,46,pos?'+|+':'−|−',pos?R:B,26).t(208,246,pos?'−|−':'+|+',pos?B:R,26);d.fl(pos?[154,54,470,54,470,216,400,216,400,135,154,135]:[154,216,350,216,350,54,470,54,470,216,400,216,400,135,154,135],80,G)}
 d.a(1,1);wave(d,60,430,322,34,function(t){return S(2*PI*t)},u,B,'v_i');wave(d,60,430,440,38,function(t){return Math.abs(S(2*PI*t))},u,G,'v_0');d.t(540,350,'time|நேரம்','M',16)}});

/* ---------- light devices ---------- */
function bands2(d,x,y){d.path('M'+x+','+y+' H'+(x+170)+' L'+(x+270)+','+(y+50)+' H'+(x+440),B,4.4);d.path('M'+x+','+(y+150)+' H'+(x+170)+' L'+(x+270)+','+(y+200)+' H'+(x+440),R,4.4)}
FM.q('u10-q5',{t:['Light emitting diode (LED)','ஒளி உமிழ் டையோடு (LED)'],q:['What is an LED? Give the principle of its operation with a diagram.','ஒளி உமிழ் டையோடு என்றால் என்ன? செயல்படும் தத்துவத்தைப் படத்துடன் தருக.'],c:{},
s:r`# What is an LED? | LED என்றால் என்ன?
~ Arrows pointing out: light is given out. | வெளிநோக்கிய அம்புகள்: ஒளி உமிழப்படுகிறது.
LED is a p-n junction diode which emits visible or invisible light when it is forward biased. | LED என்பது முன்னோக்குச் சார்பில் கட்புலனாகும் அல்லது கட்புலனாகாத ஒளியை உமிழும் p–n சந்தி டையோடு ஆகும்.
Electrical energy is converted into light energy. So this process is also called electroluminescence. | மின்னாற்றல் ஒளியாற்றலாக மாறுகிறது. எனவே இது மின் ஒளிர்வு எனவும் அழைக்கப்படுகிறது.
# Forward bias | முன்னோக்குச் சார்பு
~ + to p-side, − to n-side | p–பகுதிக்கு +, n–பகுதிக்கு −
When the junction is forward biased, electrons from the n-side and holes from the p-side diffuse across the junction. | சந்தி முன்னோக்குச் சார்பில் உள்ளபோது, n–பகுதியின் எலக்ட்ரான்களும் p–பகுதியின் துளைகளும் சந்தியின் குறுக்கே விரவுகின்றன.
After crossing, they become excess minority carriers (electrons in p-side and holes in n-side). | சந்தியைக் கடந்தபின் அவை மிகுதியான சிறுபான்மை ஊர்திகளாகின்றன (p–பகுதியில் எலக்ட்ரான்கள், n–பகுதியில் துளைகள்).
# Recombination | மறு இணைப்பு
~ The electron falls into a hole and gives out a photon. | எலக்ட்ரான் துளையுடன் இணைந்து ஃபோட்டானை உமிழ்கிறது.
These excess minority carriers recombine with the majority carriers. That is, electrons in the conduction band recombine with holes in the valence band. | இவை பெரும்பான்மை ஊர்திகளுடன் மறு இணைப்பில் ஈடுபடுகின்றன. அதாவது கடத்து பட்டை எலக்ட்ரான்கள் இணைதிறன் பட்டைத் துளைகளுடன் இணைகின்றன.
During recombination energy is released as light (radiative) or heat (non-radiative). In radiative recombination a photon of energy $hν$ is emitted. | மறு இணைப்பின்போது ஆற்றல் ஒளியாகவோ (கதிர்வீச்சு) வெப்பமாகவோ (கதிர்வீச்சற்ற) வெளிப்படும். கதிர்வீச்சு மறு இணைப்பில் $hν$ ஆற்றலுள்ள ஃபோட்டான் வெளிவிடப்படுகிறது.
= hν = E_g
# Colour | நிறம்
The colour of the light is determined by the energy band gap of the material. | வெளிவிடப்படும் ஒளியின் நிறம் பொருளின் ஆற்றல் பட்டை இடைவெளியைப் பொருத்தது.
Blue (SiC), green (AlGaP), red (GaAsP) and white (GaInN) LEDs are available. | நீலம் (SiC), பச்சை (AlGaP), சிவப்பு (GaAsP), வெள்ளை (GaInN) LED கள் கிடைக்கின்றன.
# Applications | பயன்பாடுகள்
Indicator lamps on the front panel of laboratory equipment; seven-segment displays. | ஆய்வகக் கருவிகளின் முகப்புப் பலகையில் சுட்டு விளக்கு; ஏழு உறுப்புக் காட்சித்திரை.
Traffic signals, emergency vehicle lighting; remote control of television, air conditioner etc. | போக்குவரத்துச் சைகை விளக்குகள், அவசரகால ஊர்தி விளக்குகள்; தொலைக்காட்சி, குளிரூட்டி ஆகியவற்றின் தொலை இயக்கி.`,
d:function(d,f){var i=f.i,k;if(i===0){d.a(1);d.l([120,220,460,220],'K',3.4);dio(d,290,220,0,1,2.4);d.m(110,214,'p',R,30).m(474,214,'n',B,30);d.a(1,1);for(k=0;k<2;k++)pho(d,320+k*30,160,390+k*30,60,(f.c*.7+k*.3)%1,R,50,14,6);d.v(330,160,372,100,R,3).v(362,170,404,110,R,3);d.t(290,340,'circuit symbol|சுற்றுக் குறியீடு','K',21);return}
 if(i===1){d.a(2);var x=70,y=190,m=290;pnb(d,x,y,440,150,16);for(k=0;k<4;k++){var p=(f.c*.3+k*.25)%1;ho(d,x+40+p*250,y+40+k*28,8);e1(d,x+400-p*250,y+52+k*26,8)}d.l([70,265,30,265,30,90,270,90],'K',3).l([310,90,550,90,550,265,510,265],'K',3).ce(290,90,180).l([270,90,284,90],'K',3).l([296,90,310,90],'K',3).t(258,72,'+|+',R,24).t(322,72,'−|−',B,24);d.t(180,372,'holes →|துளைகள் →',R,20).t(400,372,'← electrons|← எலக்ட்ரான்கள்',B,20);return}
 if(i===2){d.a(3);bands2(d,70,110);d.t(420,196,'conduction band|கடத்து பட்டை',B,19).t(170,316,'valence band|இணைதிறன் பட்டை',R,19).m(110,94,'p',R,27).m(480,94,'n',B,27);for(k=0;k<3;k++){var q=(f.c*.35+k*.34)%1,ex=500-q*2*240;if(q<.5)e1(d,ex-k*6,(ex>340?148:148-(340-ex)*.5)-0,9);else if(q<.75)e1(d,250+k*14,112+(q-.5)*4*136,9);if(q>.5&&q<.75)d.c(250+k*14,262,8,'#fff',R,2.4);if(q>=.72)pho(d,240+k*14,190,60,190+k*20,(q-.72)/.28,O,70,16,8)}for(k=0;k<4;k++)ho(d,90+k*36,276,8);d.a(3,2);d.dm(545,164,545,306,'E_g','K',-4,8);d.t(90,240,'light|ஒளி',O,22);d.m(290,430,'hν = E_g',O,30);return}
 if(i===3){d.a(4);[['#2f6bff','SiC',B],['#22b45a','AlGaP',G],['#ef3b2d','GaAsP',R],['#fff7d6','GaInN','#5b6b86']].forEach(function(z,m){d.a(4,1,m*.5);var x=90+m*134,g=.5+.5*S(f.c*3+m);d.c(x,150,56+8*g,z[0]+'22',null,0);d.path('M'+(x-26)+',190 V146 a26,26 0 0 1 52,0 V190 Z','K',2.6,{f:z[0]}).r(x-32,190,64,12,z[0],'K',2.6,3).l([x-12,202,x-12,270],'#8793a6',4).l([x+12,202,x+12,250],'#8793a6',4).t(x,310,z[1]+'|'+z[1],z[2],22)});d.a(4,1,2).t(290,390,'bigger gap → bluer light|இடைவெளி அதிகம் → நீல ஒளி','K',20);return}
 d.a(5);d.r(50,60,200,130,'#eceff4','K',2.6,10);[['#22b45a',0],['#ef3b2d',1],['#ffb400',2]].forEach(function(z){d.c(95+z[1]*55,110,14,S(f.c*2+z[1])>0?z[0]:'#cfd6e0','K',2)});d.r(80,145,140,20,'#cfd6e0','K',1.6,3).t(150,218,'indicator lamps|சுட்டு விளக்குகள்','K',18);
 var dg=[[1,1,1,1,1,1,0],[0,1,1,0,0,0,0],[1,1,0,1,1,0,1],[1,1,1,1,0,0,1],[0,1,1,0,0,1,1],[1,0,1,1,0,1,1],[1,0,1,1,1,1,1],[1,1,1,0,0,0,0],[1,1,1,1,1,1,1],[1,1,1,1,0,1,1]][Math.floor(f.c)%10],sg=[[400,70,450,70],[454,74,454,120],[454,130,454,176],[400,180,450,180],[396,130,396,176],[396,74,396,120],[400,125,450,125]];d.r(372,52,106,146,'#222b3a','K',2.4,8);sg.forEach(function(s,k){d.l(s,dg[k]?'#ff5a4a':'#3b4557',9)});d.t(425,218,'number display|எண் காட்சித்திரை','K',18);
 d.a(5,1);d.r(118,262,64,150,'#222b3a','K',2.4,10);['#ef3b2d','#ffb400','#22b45a'].forEach(function(z,k){d.c(150,288+k*49,19,Math.floor(f.c*.6)%3===k?z:'#4a566a','#111',1.4)});d.t(150,440,'traffic signal|போக்குவரத்துச் சைகை','K',18);d.r(400,290,50,120,'#3a4557','K',2.4,10);for(k=0;k<6;k++)d.c(415+(k%2)*20,330+Math.floor(k/2)*24,6,'#cfd6e0');for(k=0;k<2;k++)pho(d,425,284,425,232,(f.c*.8+k*.5)%1,R,30,10,5);d.t(425,440,'remote control|தொலை இயக்கி','K',18)}});

FM.q('u10-q6',{t:['Photodiode','ஒளி டையோடு'],q:['Write a note on photodiode.','ஒளி டையோடு என்பதனைப் பற்றிக் குறிப்பெழுதுக.'],c:{},
s:r`# What is a photodiode? | ஒளி டையோடு என்றால் என்ன?
~ Arrows pointing in: light falls on the diode. | உள்நோக்கிய அம்புகள்: ஒளி டையோடு மீது படுகிறது.
A p-n junction diode which converts an optical signal into an electric signal is known as a photodiode. | ஒளியியல் சைகைகளை மின் சைகைகளாக மாற்றும் p–n சந்தி டையோடு, ஒளி டையோடு எனப்படும்.
Its operation is exactly opposite to that of an LED. It works in reverse bias. | இதன் செயல்பாடு LED இன் செயல்பாட்டுக்கு நேர் எதிரானது. இது பின்னோக்குச் சார்பில் செயல்படும்.
# Construction | அமைப்பு
It has a p-n junction made of photosensitive semiconductor material, kept safely inside a plastic case. A small transparent window allows light to fall on the junction. | ஒளி உணர்வு உள்ள குறைகடத்திப் பொருளால் ஆன p–n சந்தி, ஒரு நெகிழிப் பெட்டியில் பாதுகாப்பாக வைக்கப்பட்டுள்ளது. சிறிய ஒளி ஊடுருவும் சன்னல் வழியே சந்தி மீது ஒளி படும்.
# Electron-hole pairs | எலக்ட்ரான்–துளை இணைகள்
~ More light, more pairs | அதிக ஒளி, அதிக இணைகள்
When a photon of sufficient energy ($hν$) strikes the depletion region, valence band electrons go to the conduction band and leave holes. This creates electron-hole pairs. | போதுமான ஆற்றல் ($hν$) கொண்ட ஃபோட்டான் இயக்கமில்லா பகுதி மீது படும்போது, இணைதிறன் பட்டை எலக்ட்ரான்கள் கடத்து பட்டைக்குச் சென்று துளைகளை உருவாக்கும். இவை எலக்ட்ரான்–துளை இணைகள்.
The number of pairs depends on the intensity of the light. | இணைகளின் எண்ணிக்கை ஒளியின் செறிவைப் பொருத்தது.
# Photocurrent | ஒளி மின்னோட்டம்
~ Holes → p-side, electrons → n-side | துளைகள் → p–பகுதி, எலக்ட்ரான்கள் → n–பகுதி
Before they recombine, the electric field due to the reverse voltage sweeps the holes towards the p-side and the electrons towards the n-side. | மறு இணைப்பு ஏற்படும் முன்பே, பின்னோக்குச் சார்பு மின்புலம் துளைகளை p–பகுதிக்கும் எலக்ட்ரான்களை n–பகுதிக்கும் இழுக்கிறது.
Electrons flow through the external circuit and constitute the photocurrent. | எலக்ட்ரான்கள் புற மின்சுற்றில் பாய்ந்து ஒளி மின்னோட்டத்தை ஏற்படுத்துகின்றன.
The very small reverse current when there is no light is called dark current. It is due to thermally generated minority carriers. | ஒளி படாதபோது ஏற்படும் மிகச்சிறிய பின்னோக்கு மின்னோட்டம் இருள் மின்னோட்டம் எனப்படும். இது வெப்பத்தால் உருவான சிறுபான்மை ஊர்திகளால் ஏற்படுகிறது.
# Applications | பயன்பாடுகள்
~ Example: counting items on a conveyor belt | எ.கா. இயங்குபட்டையில் பொருள்களை எண்ணுதல்
Alarm systems, counting items on a conveyor belt, photoconductors, compact disc players, smoke detectors. | எச்சரிக்கை மணி அமைப்பு, இயங்குபட்டையில் பொருள்களை எண்ணுதல், ஒளி கடத்திகள், குறுந்தகடு இயக்கிகள், புகை உணர்விகள்.
Medical applications such as detectors for computed tomography. | கணினி வழி உடல் வரைபடக் கருவியின் உணர்வி போன்ற மருத்துவப் பயன்பாடுகள்.`,
d:function(d,f){var i=f.i,k;if(i===0){d.a(1);d.l([120,230,460,230],'K',3.4);dio(d,290,230,0,0,2.4);d.m(110,224,'p',R,30).m(474,224,'n',B,30);d.a(1);d.v(200,70,256,150,O,4).v(236,56,292,136,O,4);d.t(150,60,'light|ஒளி',O,22).t(290,350,'circuit symbol|சுற்றுக் குறியீடு','K',21);return}
 if(i===1){d.a(2);d.path('M190,380 V190 Q190,130 250,130 H330 Q390,130 390,190 V380 Z','K',3,{f:'#e6eaf1'});d.path('M232,130 Q290,84 348,130','#4d8fd6',5,{f:'#cfe6fb'});d.r(230,220,60,60,'#fdeeea','K',2.6).r(290,220,60,60,'#e8f0fd','K',2.6).m(258,258,'p',R,26).m(322,258,'n',B,26);d.l([240,280,240,440],'#8793a6',5).l([340,280,340,440],'#8793a6',5);for(k=0;k<3;k++)pho(d,250+k*40,20,250+k*40,210,(f.c*.5+k*.3)%1,O,60,15,7);d.t(480,120,'window|சன்னல்',B,20).l([430,116,352,116],B,2.4).t(480,300,'case|பெட்டி','K',20).l([446,296,392,296],'K',2.4);return}
 if(i===4){d.a(5);d.r(40,330,500,14,'#5b6b86','K',2).c(60,352,18,'#cfd6e0','K',3).c(520,352,18,'#cfd6e0','K',3);var n=Math.floor(f.c*.5),bl=false;for(k=-1;k<5;k++){var x=40+k*120+((f.c*60)%120);if(x>30&&x<500){d.r(x-26,280,52,50,'#d9b483','#7a4d24',2.6,4);if(Math.abs(x-290)<30)bl=true}}d.r(262,70,56,40,'#ffd23f',Y,3,6).t(410,96,'light source|ஒளி மூலம்','K',19);d.r(262,390,56,36,'#dfe6f1','K',3,6).t(420,416,'photodiode|ஒளி டையோடு','K',19);d.l([290,110,290,bl?278:390],O,4,{d:1});d.c(150,120,46,bl?'#cdeccf':'#fff','K',3).m(150,132,'+1',bl?G:'#c3cbd8',32);return}
 d.a(i+1);var x0=70,y=150,h=150,m=290,on=!(i===3&&d.p(4,2,0,.3)>.5);pnb(d,x0,y,440,h,64);[0,1,2].forEach(function(j){[[-48,'-'],[-22,'-'],[22,'+'],[48,'+']].forEach(function(q){ion(d,m+q[0],y+34+j*42,q[1],10)})});
 if(on)for(k=0;k<3;k++){var p=(f.c*.4+k*.33)%1,X=m-30+k*30;if(p<.4)pho(d,X-60,20,X,y+66,p/.4,O,60,14,7);else{var q=(p-.4)/.6,Y2=y+56+k*18;if(i===2){ho(d,X-q*30,Y2,9);e1(d,X+q*30,Y2,9)}else{ho(d,X-q*200,Y2,9);e1(d,X+q*200,Y2,9)}}}
 if(i===3){d.l([70,225,36,225,36,400,250,400],'K',3).l([330,400,544,400,544,225,510,225],'K',3).ce(290,400,0).l([250,400,284,400],'K',3).l([296,400,330,400],'K',3).t(256,382,'−|−',B,24).t(324,382,'+|+',R,24);d.met(440,400,'μA',22,G);if(on)d.fl([510,225,544,225,544,400,36,400,36,225,70,225],60,B);d.t(180,342,on?'photocurrent|ஒளி மின்னோட்டம்':'dark current (tiny)|இருள் மின்னோட்டம் (மிகச்சிறியது)',on?G:'#5b6b86',21)}else d.t(290,345,'depletion region|இயக்கமில்லா பகுதி','K',20)}});

function solar(d,f,o){var x=70,w=440,k;d.r(x,130,w,14,'#7fd3c8','K',2);for(k=0;k<5;k++)d.r(x+30+k*90,114,34,30,'#8793a6','K',2);d.r(x,144,w,66,'#e8f0fd','K',2.4).r(x,210,w,34,'#fff','K',2.4).r(x,244,w,86,'#fdeeea','K',2.4).r(x,330,w,16,'#8793a6','K',2);d.m(x+w-24,184,'n',B,27).m(x+w-24,300,'p',R,27);for(k=0;k<10;k++){ion(d,x+30+k*42,219,'+',7);ion(d,x+30+k*42,236,'-',7)}}
FM.q('u10-q7',{t:['Solar cell','சூரிய மின்கலம்'],q:['Explain the working principle of a solar cell. Mention its applications.','சூரிய மின்கலம் வேலை செய்யும் தத்துவத்தை விவரி. அதன் பயன்பாடுகளைக் குறிப்பிடுக.'],c:{},
s:r`# Principle | தத்துவம்
~ Light → emf (photovoltaic effect) | ஒளி → மின்னியக்கு விசை (ஒளி வோல்டா விளைவு)
A solar cell, also known as photovoltaic cell, works on the principle of photovoltaic effect. | சூரிய மின்கலம் அல்லது ஒளி வோல்டா மின்கலம், ஒளி வோல்டா விளைவு என்ற தத்துவத்தில் செயல்படுகிறது.
The p-n junction of the solar cell generates emf when solar radiation falls on it. | சூரிய மின்கலத்தின் p–n சந்தி மீது சூரிய ஒளி படும்போது மின்னியக்கு விசை உருவாகிறது.
# Light makes pairs | ஒளியால் இணைகள் உருவாதல்
Electron-hole pairs are generated near the junction due to the absorption of light. | சந்திக்கு அருகில் உட்கவரப்படும் ஒளியினால் எலக்ட்ரான்–துளை இணைகள் உருவாகின்றன.
# Charges separate | ஊர்திகள் பிரிதல்
~ Electrons go to n-side, holes go to p-side. | எலக்ட்ரான்கள் n–பகுதிக்கு, துளைகள் p–பகுதிக்கு.
The electric field of the depletion region separates them. Electrons move towards the n-type silicon and holes move towards the p-type silicon. | இயக்கமில்லா பகுதியின் மின்புலம் அவற்றைப் பிரிக்கிறது. எலக்ட்ரான்கள் n–வகை சிலிக்கானை நோக்கியும், துளைகள் p–வகை சிலிக்கானை நோக்கியும் நகர்கின்றன.
Electrons are collected by the front contact and holes by the back contact. Thus a potential difference is developed across the cell. | எலக்ட்ரான்களை முன்புற மின் இணைப்பும், துளைகளைப் பின்புற மின் இணைப்பும் சேகரிக்கின்றன. இதனால் மின்கலத்தின் குறுக்கே மின்னழுத்த வேறுபாடு உருவாகிறது.
# Current through the load | பளு வழியே மின்னோட்டம்
When an external load is connected, photocurrent flows through the load. | வெளிப்புறப் பளு இணைக்கப்படும்போது அதன் வழியே ஒளி மின்னோட்டம் பாயும்.
Many solar cells connected in series or parallel form a solar panel. Many panels connected together form a solar array. | பல சூரிய மின்கலங்கள் தொடராகவோ பக்க இணைப்பாகவோ இணைந்து சூரியப் பலகையாகும் (solar panel). பல பலகைகள் இணைந்து சூரியத் தகடுகளின் தொகுப்பாகும் (solar array).
# Applications | பயன்பாடுகள்
(i) Calculators, watches, toys, portable power supplies. | (i) கணிப்பான்கள், கடிகாரங்கள், பொம்மைகள், எடுத்துச்செல்லும் மின்வழங்கிகள்.
(ii) Satellites and space applications. | (ii) செயற்கைக்கோள்கள், விண்வெளிப் பயன்பாடுகள்.
(iii) Solar panels are used for commercial production of electricity. | (iii) சூரியப் பலகைகள் வணிகரீதியான மின் உற்பத்தியில் பயன்படுகின்றன.`,
d:function(d,f){var i=f.i,k;if(i<4){d.a(1);solar(d,f);d.c(70,46,28,'#ffd23f',Y,3);for(k=0;k<4;k++)pho(d,120+k*95,24,150+k*95,i===0?110:225,(f.c*.5+k*.27)%1,O,56,14,7);
  if(i===0){d.t(290,378,'n-layer, junction, p-layer|n–அடுக்கு, சந்தி, p–அடுக்கு','K',20)}
  if(i>=1){d.a(i+1);for(k=0;k<4;k++){var p=(f.c*.4+k*.25)%1,x=120+k*95,s=i===1?14:1;if(i===1){if(p>.4){e1(d,x,226-(p-.4)*24,9);ho(d,x+18,226+(p-.4)*24,9)}}else{e1(d,x,222-p*74,9);ho(d,x+20,234+p*90,9)}}}
  if(i===1)d.t(290,378,'electron + hole|எலக்ட்ரான் + துளை','K',21);
  if(i>=2){d.a(3,1);d.t(538,136,'−|−',B,34).t(538,350,'+|+',R,30);if(i===2)d.t(290,378,'potential difference|மின்னழுத்த வேறுபாடு',G,21)}
  if(i===3){d.a(4);d.l([510,120,556,120,556,430,390,430],'K',3).l([190,430,30,430,30,338,70,338],'K',3).l([190,430,250,430],'K',3).l([330,430,390,430],'K',3).c(290,420,30,'#fff0b0',Y,3).path('M276,430 q14,-40 28,0',O,3).l([250,430,262,430],'K',3).l([318,430,330,430],'K',3).fl([510,120,556,120,556,430,320,430],60,B).fl([260,430,30,430,30,338,70,338],60,B);d.t(420,400,'load|பளு','K',20)}return}
 d.a(5);d.r(50,60,130,150,'#3a4557','K',2.6,10).r(66,76,98,22,'#1c2b4a','#7fb2ee',1.6,3).r(66,106,98,26,'#cdeccf','K',1.6,3).m(136,128,''+(Math.floor(f.c*3)%90+10),'K',20);for(k=0;k<8;k++)d.r(68+(k%4)*25,142+Math.floor(k/4)*28,18,18,'#dfe6f1','K',1,3);d.t(115,240,'calculator|கணிப்பான்','K',19);d.a(5,1);var y=130+6*S(f.c);d.r(390,y-26,52,52,'#ffc93c','K',2.6,6);[[290,1],[452,1]].forEach(function(z){d.r(z[0],y-20,90,40,'#2f6bff','K',2.4);for(var j=1;j<4;j++)d.l([z[0]+j*22,y-20,z[0]+j*22,y+20],'#bcd4ff',1.6)});d.l([380,y,390,y],'K',3).l([442,y,452,y],'K',3);d.t(416,240,'satellite|செயற்கைக்கோள்','K',19);d.a(5,2);for(k=0;k<4;k++){var X=60+k*122;d.path('M'+X+',400 L'+(X+30)+',310 H'+(X+110)+' L'+(X+80)+',400 Z','K',2.4,{f:'#2f6bff'}).l([X+15,355,X+95,355],'#bcd4ff',2).l([X+70,310,X+40,400],'#bcd4ff',2)}d.t(290,440,'solar panels|சூரியப் பலகைகள்','K',19)}});

/* ---------- common emitter transistor ---------- */
FM.q('u10-q8',{t:['Common emitter characteristics','பொது உமிழ்ப்பான் சிறப்பியல்புகள்'],q:['Sketch the static characteristics of a common emitter transistor and bring out the essential features of input and output characteristics.','பொது உமிழ்ப்பான் டிரான்சிஸ்டரின் நிலை சிறப்பியல்புகளை வரைந்து உள்ளீடு மற்றும் வெளியீடு சிறப்பியல்புகளின் முக்கியமான கருத்துகளைத் தருக.'],c:{'I_B':B,'I_C':R,'V_BE':P,'V_CE':G},
s:r`# Circuit | மின்சுற்று
~ $V_{BB}$ and $V_{CC}$ are the bias supply voltages. | $V_{BB}$, $V_{CC}$ ஆகியவை சார்பு மின்னழுத்தங்கள்.
An NPN transistor is connected in the common emitter mode. Using the rheostats $R_1$ and $R_2$, the base current $I_B$ and the collector current $I_C$ are varied. | NPN டிரான்சிஸ்டர் பொது உமிழ்ப்பான் அமைப்பில் இணைக்கப்படுகிறது. $R_1$, $R_2$ மின்தடை மாற்றிகளால் அடிவாய் மின்னோட்டம் $I_B$, ஏற்பான் மின்னோட்டம் $I_C$ மாற்றப்படுகின்றன.
# Input characteristics | உள்ளீடு சிறப்பியல்பு
~ $I_B$ against $V_{BE}$ at constant $V_{CE}$ | $V_{CE}$ மாறாதபோது $V_{BE}$ உடன் $I_B$
$V_{CE}$ is kept at a particular value. $V_{BE}$ is increased in steps and $I_B$ is recorded. This is repeated for other values of $V_{CE}$. | $V_{CE}$ ஒரு குறிப்பிட்ட மதிப்பில் வைக்கப்படுகிறது. $V_{BE}$ படிப்படியாக அதிகரிக்கப்பட்டு $I_B$ குறிக்கப்படுகிறது. $V_{CE}$ இன் வேறு மதிப்புகளுக்கும் இது திரும்பச் செய்யப்படுகிறது.
# Features of the input curves | உள்ளீடு வளைகோட்டின் கருத்துகள்
~ Knee voltage: 0.7 V for Si, 0.3 V for Ge | வளைவுப் பகுதி மின்னழுத்தம்: Si க்கு 0.7 V, Ge க்கு 0.3 V
The curve looks like the forward characteristics of a p-n junction diode. | வளைகோடு p–n சந்தி டையோடின் முன்னோக்குச் சார்பு சிறப்பியல்பைப் போன்றது.
Below the knee voltage the base current is very small. Beyond it, the base current increases with $V_{BE}$. | வளைவுப் பகுதி மின்னழுத்தத்துக்குக் கீழே அடிவாய் மின்னோட்டம் மிகச் சிறியது. அதற்கு மேல் $V_{BE}$ உடன் அதிகரிக்கிறது.
When $V_{CE}$ increases, the base current decreases and the curve shifts outward. | $V_{CE}$ அதிகரிக்கும்போது அடிவாய் மின்னோட்டம் குறைந்து வளைகோடு வெளிப்புறமாக நகரும்.
= "Input impedance|உள்ளீட்டு மின்னெதிர்ப்பு" r_i = \p{⟨ΔV_{BE}¦ΔI_B⟩}_{V_{CE}}
# Output characteristics | வெளியீடு சிறப்பியல்பு
~ $I_C$ against $V_{CE}$ at constant $I_B$ | $I_B$ மாறாதபோது $V_{CE}$ உடன் $I_C$
$I_B$ is kept at a particular value. $V_{CE}$ is increased in steps and $I_C$ is recorded. This is repeated for other values of $I_B$. | $I_B$ ஒரு குறிப்பிட்ட மதிப்பில் வைக்கப்படுகிறது. $V_{CE}$ படிப்படியாக அதிகரிக்கப்பட்டு $I_C$ குறிக்கப்படுகிறது. $I_B$ இன் வேறு மதிப்புகளுக்கும் இது திரும்பச் செய்யப்படுகிறது.
# Regions of the output curves | வெளியீடு வளைகோட்டின் பகுதிகள்
**Saturation region:** $I_C$ rises rapidly with $V_{CE}$, up to the knee point A. | **தெவிட்டிய பகுதி:** A புள்ளி வரை $V_{CE}$ உடன் $I_C$ வேகமாக அதிகரிக்கிறது.
**Cut-off region:** below the curve for $I_B$ = 0. The main collector current is cut off. | **வெட்டுப்பகுதி:** $I_B$ = 0 வளைகோட்டுக்குக் கீழுள்ள பகுதி. ஏற்பான் மின்னோட்டம் நிறுத்தப்படுகிறது.
**Active region:** the central part. The base-emitter junction is forward biased and the collector-emitter junction is reverse biased. Used for amplification. | **செயல்படும் பகுதி:** மையப்பகுதி. அடிவாய்–உமிழ்ப்பான் சந்தி முன்னோக்குச் சார்பிலும், ஏற்பான்–உமிழ்ப்பான் சந்தி பின்னோக்குச் சார்பிலும் இருக்கும். பெருக்கத்துக்குப் பயன்படுகிறது.
**Breakdown region:** if $V_{CE}$ is too high, $I_C$ increases enormously and damages the transistor. | **முறிவுப் பகுதி:** $V_{CE}$ மிக அதிகமானால் $I_C$ மிகப்பெரிய அளவு அதிகரித்து டிரான்சிஸ்டரைச் சேதமடையச் செய்யும்.
= "Output impedance|வெளியீடு மின்னெதிர்ப்பு" r_o = \p{⟨ΔV_{CE}¦ΔI_C⟩}_{I_B}`,
d:function(d,f){var i=f.i,k;if(i===0){d.a(1);d.l([60,190,60,90,150,90,150,120],'K',3).l([60,246,60,400,520,400,520,266],'K',3).ce(60,218,-90).l([60,190,60,206],'K',3).l([60,230,60,246],'K',3).m(24,226,'V_{BB}','K',20);d.zz(150,120,150,320,'K').l([150,320,150,400],'K',3).m(122,262,'R_1','K',20);d.v(196,220,170,220,'K',3.4).l([196,220,218,220],'K',3).met(238,220,'μA',21,B).l([258,220,290,220],'K',3);npn(d,320,220,0);d.l([334,268,334,400],'K',3).l([334,172,334,90,372,90],'K',3).met(394,90,'mA',22,R).l([416,90,452,90],'K',3);d.l([452,90,452,150],'K',3);d.zz(452,150,452,330,'K').l([452,330,452,400],'K',3).m(424,284,'R_2','K',20).l([452,90,520,90,520,212],'K',3).ce(520,240,-90).l([520,212,520,228],'K',3).l([520,252,520,268],'K',3).m(552,248,'V_{CC}','K',20).gnd(334,400);d.v(236,184,278,184,B,3.4).m(258,172,'I_B',B,21).v(372,58,326,58,R,3.4).m(350,46,'I_C',R,21);d.fl([334,90,334,172,334,268,334,400],40,R);return}
 if(i<3){var X=function(v){return 90+v*400},Yv=function(q){return 390-q*3.3},fn=function(s){return function(v){return Math.min(100,.05*Math.exp((v-s)*13)-.0)}},g1=i===1?d.p(2,1,.3,1.8):1,g2=i===1?d.p(2,1,2,1.8):1;d.a(2);d.ax(90,390,440,350,'V_{BE} (V)','');d.m(56,40,'I_B',B,24).t(56,66,'(μA)|(μA)','M',15);d.cv(fn(.42),0,.42+(.585)*g1,X,Yv,B,4.6).cv(fn(.54),0,.54+(.585)*g2,X,Yv,P,4.6);if(g1>.9)d.t(400,46,'','K',10).m(X(.985)-46,44,'V_{CE} = 1 V',B,19);if(g2>.9)d.m(X(1.1)-14,76,'2 V',P,20);
  if(i===2){d.a(3,2);d.l([X(.72),390,X(.72),300],O,3,{d:1}).t(X(.72)-60,284,'knee voltage|வளைவுப் பகுதி/மின்னழுத்தம்',O,19);d.a(3,3);d.v(X(.95),180,X(1.05),180,P,5);d.a(3,4);d.l([X(.93),Yv(fn(.42)(.93)),X(.985),Yv(fn(.42)(.93)),X(.985),Yv(fn(.42)(.985))],R,3).m(X(.96),Yv(fn(.42)(.93))+24,'ΔV_{BE}',R,18).m(X(.985)+0,Yv(fn(.42)(.985))-12,'',R,18).m(X(.8)+6,Yv(38),'ΔI_B',R,18)}return}
 d.a(4);var X2=function(v){return 80+v*88},Y2=function(q){return 390-q*78},cu=function(n){return function(v){return n===0?.12*Math.min(1,v*6):n*(1-Math.exp(-v*7))*(1+.028*v)}};
 if(i===4){d.a(5,1);d.path('M80,390 L'+X2(.55)+','+Y2(4)+' H80 Z',null,0,{f:'#fbe3bd'});d.a(5,2);d.r(80,Y2(.12),440,390-Y2(.12),'#d5dce6',null,0);d.a(5,3);d.r(X2(.62),Y2(4.4),330,Y2(.2)-Y2(4.4),'rgba(10,112,80,.10)')}
 d.a(4);d.ax(80,390,470,360,'V_{CE} (V)','');d.m(46,38,'I_C',R,24).t(46,64,'(mA)|(mA)','M',15);for(k=0;k<=4;k++){var g=i===3?d.p(4,1,.2+k*.6,1):1;if(g>0){d.a(4);d.cv(cu(k),0,4.6*g,X2,Y2,k?R:'#5b6b86',4,{k:90});if(g>.95)d.m(X2(4.6)+6,Y2(cu(k)(4.6))-9,k===4?'I_B = 40 μA':k?k*10+' μA':'0',B,k===4?17:18,'end')}}
 if(i===4){d.a(5,1).t(X2(.3)+44,30,'saturation|தெவிட்டிய பகுதி',O,18);d.a(5,2).t(330,438,'cut-off|வெட்டுப்பகுதி','#5b6b86',19).v(330,422,330,392,'#5b6b86',3);d.a(5,3).t(340,Y2(2.45),'active region|செயல்படும் பகுதி',G,22);d.a(5,1).c(X2(.62),Y2(4),6,'K').m(X2(.62)+4,Y2(4)-14,'A','K',21)}}});
