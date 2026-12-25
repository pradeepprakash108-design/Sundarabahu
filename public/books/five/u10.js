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

FM.q('u10-q9',{t:['Transistor as a switch','டிரான்சிஸ்டர் ஒரு சாவியாக'],q:['Transistor functions as a switch. Explain.','ஒரு டிரான்சிஸ்டர் சாவியாக செயல்படுவதை விவரி.'],c:{'I_B':B,'I_C':R,'V_0':G,'V_CC':O},
s:r`# Circuit | மின்சுற்று
~ Saturation region: closed switch. Cut-off region: open switch. | தெவிட்டிய பகுதி: மூடிய சாவி. வெட்டுப்பகுதி: திறந்த சாவி.
A transistor in the saturation region acts as a closed switch. In the cut-off region it acts as an open switch. | டிரான்சிஸ்டர் தெவிட்டிய நிலையில் மூடிய சாவியாகவும், வெட்டு நிலையில் திறந்த சாவியாகவும் செயல்படும்.
It works like an electronic switch that turns a circuit ON or OFF by a small control signal. | ஒரு சிறு கட்டுப்படுத்தும் சைகை மூலம் ஒரு மின்சுற்றை மூடும் (ON) அல்லது திறக்கும் (OFF) எலக்ட்ரானியல் சாவியாக இது செயல்படுகிறது.
= V_0 = V_{CC} - I_CR_C
# When the input is low (0 V) | உள்ளீடு சுழியாக உள்ளபோது (0 V)
~ Input low → output high | உள்ளீடு குறைவு → வெளியீடு அதிகம்
The base current is zero and the transistor is not properly forward biased. It is in the cut-off region. | அடிவாய் மின்னோட்டம் சுழி. டிரான்சிஸ்டர் முறையான முன்னோக்குச் சார்பில் அமையாமல் வெட்டு நிலையில் இருக்கும்.
So the collector current is zero and the voltage drop across $R_C$ is nearly zero. | எனவே ஏற்பான் மின்னோட்டம் சுழி; $R_C$ குறுக்கே மின்னழுத்த இறக்கமும் ஏறத்தாழ சுழி.
= I_C = 0 ⇒ V_0 = V_{CC}
No current flows through the transistor. It is switched off and acts as an **open switch**. | டிரான்சிஸ்டர் வழியே மின்னோட்டம் பாயாது. அது இயங்கா (OFF) நிலையில் **திறந்த சாவியாகச்** செயல்படுகிறது.
# When the input is high (+5 V) | உள்ளீடு அதிகமாக உள்ளபோது (+5 V)
~ Input high → output low | உள்ளீடு அதிகம் → வெளியீடு குறைவு
The base current increases and it increases the collector current to its maximum. The transistor moves into the saturation region. | அடிவாய் மின்னோட்டம் அதிகரித்து, ஏற்பான் மின்னோட்டத்தைப் பெரும மதிப்புக்கு உயர்த்துகிறது. டிரான்சிஸ்டர் தெவிட்டிய நிலைக்குச் செல்கிறது.
The voltage drop across $R_C$ increases. So the output voltage is lowered, close to zero. | $R_C$ குறுக்கே மின்னழுத்த இறக்கம் அதிகரிக்கிறது. எனவே வெளியீடு மின்னழுத்தம் குறைந்து சுழியை நெருங்கும்.
= V_0 = V_{CC} - I_CR_C ≈ 0
Maximum current flows through the transistor. It is switched on and acts as a **closed switch**. | டிரான்சிஸ்டர் வழியே பெரும மின்னோட்டம் பாய்கிறது. அது இயங்கு (ON) நிலையில் **மூடிய சாவியாகச்** செயல்படுகிறது.
# Conclusion | முடிவு
~ It works as a NOT gate. | இது NOT கேட்டாகச் செயல்படுகிறது.
A high input gives a low output and a low input gives a high output. The output voltage is opposite to the input voltage. | அதிக உள்ளீடு குறைந்த வெளியீட்டையும், குறைந்த உள்ளீடு அதிக வெளியீட்டையும் தருகிறது. வெளியீடு, உள்ளீட்டுக்கு எதிராக அமைகிறது.
So the transistor can be used as an inverter (NOT gate) in computer logic circuitry. | எனவே கணினி லாஜிக் சுற்றுகளில் டிரான்சிஸ்டர் புரட்டியாக (NOT கேட்) பயன்படுகிறது.`,
d:function(d,f){var i=f.i,on=i===2||(i!==1&&Math.floor(f.c*.4)%2===1);d.a(1);
 d.l([40,210,80,210],'K',3);d.zz(80,210,190,210,'K').m(135,184,'R_B','K',21);d.l([190,210,216,210],'K',3);npn(d,260,210,on);d.zz(274,60,274,162,on?O:'K').m(312,104,'R_C',O,23).l([274,60,274,46,440,46,440,196],'K',3).ce(440,210,-90).l([440,222,440,360,40,360],'K',3).m(480,218,'V_{CC}',O,23).l([274,258,274,360],'K',3).gnd(274,360);
 d.l([274,162,360,162],'K',3).c(362,162,5,'#fff','K',2.4).dm(362,176,362,350,'V_0',G).c(36,210,5,'#fff','K',2.4).c(36,360,5,'#fff','K',2.4).m(56,296,'V_{in}','K',22);
 if(i>=1||f.t>3){d.a(i+1);if(on)d.fl([274,46,274,162,250,190,252,232,274,258,274,360],70,R).fl([40,210,216,210,250,210],40,B)}
 d.a(1,1);d.c(520,330,30,on?'#ffe07a':'#eceff4',on?Y:'#8793a6',3).t(520,338,on?'ON|ON':'OFF|OFF',on?G:'M',18);
 d.t(60,170,on?'+5 V|+5 V':'0 V|0 V',on?R:'M',24).t(372,140,on?'output ≈ 0|வெளியீடு ≈ 0':'output = high|வெளியீடு = அதிகம்',on?'M':G,18);
 d.a(1,1);d.l(on?[170,440,290,440]:[170,440,280,412],'K',4.4).l([100,440,170,440],'K',4.4).l([290,440,360,440],'K',4.4).c(170,440,6,'K').c(290,440,6,'K').t(450,447,on?'closed switch|மூடிய சாவி':'open switch|திறந்த சாவி',on?G:R,20)}});

FM.q('u10-q10',{t:['Transistor as an amplifier','டிரான்சிஸ்டர் ஒரு பெருக்கியாக'],q:['Describe the function of a transistor as an amplifier with the neat circuit diagram. Sketch the input and output wave forms.','தெளிவான மின்சுற்று படத்துடன் டிரான்சிஸ்டர் பெருக்கியாகச் செயல்படுவதை விவரிக்கவும். உள்ளீடு மற்றும் வெளியீடு அலைவடிவங்களை வரைக.'],c:{'I_B':B,'I_C':R,'V_CE':G,'R_C':O,'V_S':B,β:P},
s:r`# Amplification | பெருக்கம்
~ Weak signal → strong signal | வலிமை குறைந்த சைகை → வலிமையான சைகை
Amplification is the process of increasing the signal strength (increase in the amplitude). A transistor operating in the active region can amplify weak signals. | சைகையின் வலிமையை (வீச்சினை) அதிகரிக்கும் செயல்முறை பெருக்கம் எனப்படும். செயல்படும் பகுதியில் உள்ள டிரான்சிஸ்டர் வலிமை குறைந்த சைகைகளைப் பெருக்கும்.
# Circuit | மின்சுற்று
~ NPN transistor in common emitter mode | பொது உமிழ்ப்பான் அமைப்பில் NPN டிரான்சிஸ்டர்
The operating point (Q point) is fixed to get the maximum signal swing. $R_C$ is connected in the collector circuit to measure the output voltage. | பெரும சைகை பெறுவதற்கு ஏற்ப செயல்படும் புள்ளி (Q) நிலைநிறுத்தப்படுகிறது. வெளியீட்டை அளவிட $R_C$ ஏற்பான் சுற்றில் இணைக்கப்படுகிறது.
$R_1$, $R_2$ and $R_E$ form the biasing and stabilization circuit. $C_1$ allows only the AC signal to pass through. | $R_1$, $R_2$, $R_E$ ஆகியவை சார்பளிக்கும் மற்றும் நிலைநிறுத்தும் சுற்றாகும். $C_1$ ஆனது AC சைகையை மட்டும் அனுமதிக்கும்.
$C_E$ provides a low reactance path to the amplified AC signal. $C_C$ couples one stage of the amplifier with the next stage. | $C_E$ பெருக்கப்பட்ட AC சைகைக்குக் குறைந்த மின்மறுப்புப் பாதையை அளிக்கிறது. $C_C$ பெருக்கியின் ஒரு நிலையை அடுத்த நிலையுடன் இணைக்கிறது.
= I_C = βI_B
= V_{CE} = V_{CC} - I_CR_C
# Positive half cycle | நேர் அரைச் சுற்று
~ Input rises → output falls | உள்ளீடு உயரும் → வெளியீடு குறையும்
The input signal $V_S$ increases the forward voltage across the emitter-base. So $I_B$ increases and $I_C$ increases $β$ times. | உள்ளீடு சைகை $V_S$, உமிழ்ப்பான்–அடிவாய் முன்னோக்கு மின்னழுத்தத்தை அதிகரிக்கிறது. இதனால் $I_B$ அதிகரித்து, $I_C$ ஆனது $β$ மடங்கு அதிகரிக்கிறது.
The voltage drop $I_CR_C$ increases, so $V_{CE}$ decreases. The positive half cycle of the input produces the negative half cycle at the output. | $I_CR_C$ மின்னழுத்த இறக்கம் அதிகரிப்பதால் $V_{CE}$ குறைகிறது. உள்ளீட்டின் நேர் அரைச்சுற்று, வெளியீட்டில் எதிர் அரைச்சுற்றை உருவாக்குகிறது.
# Negative half cycle | எதிர் அரைச் சுற்று
~ Input falls → output rises | உள்ளீடு குறையும் → வெளியீடு உயரும்
$V_S$ decreases the forward voltage. So $I_B$ decreases and $I_C$ decreases. | $V_S$ முன்னோக்கு மின்னழுத்தத்தைக் குறைக்கிறது. எனவே $I_B$ உம் $I_C$ உம் குறைகின்றன.
The drop across $R_C$ decreases, so $V_{CE}$ increases. The negative half cycle of the input produces the positive half cycle at the output. | $R_C$ குறுக்கே இறக்கம் குறைவதால் $V_{CE}$ அதிகரிக்கிறது. உள்ளீட்டின் எதிர் அரைச்சுற்று, வெளியீட்டில் நேர் அரைச்சுற்றை உருவாக்குகிறது.
# Result | முடிவு
~ Bigger wave, turned upside down | பெரிய அலை, தலைகீழாக
The output is an amplified signal with a phase reversal of 180° between input and output. | உள்ளீட்டுக்கும் வெளியீட்டுக்கும் இடையே 180° கட்ட வேறுபாட்டுடன் பெருக்கப்பட்ட சைகை வெளியீட்டில் கிடைக்கிறது.`,
d:function(d,f){var i=f.i,k;if(i===0||i===4){d.a(i+1);var ph=f.c*1.6,sg=i===4?-1:1;d.cv(function(t){return S(t*2*PI*1.5+ph)},0,1,function(t){return 30+t*150},function(v){return 200-v*22},B,4,{k:80});d.v(192,200,228,200,'K',4);d.path('M236,140 L350,200 L236,260 Z','K',3,{f:'#fff0cf'}).v(354,200,386,200,'K',4);d.cv(function(t){return sg*S(t*2*PI*1.5+ph)},0,1,function(t){return 396+t*160},function(v){return 200-v*88},R,4.6,{k:80});d.t(105,264,'input|உள்ளீடு',B,22).t(476,330,'output|வெளியீடு',R,22).t(284,207,'amplifier|பெருக்கி','K',17);if(i===4){d.a(5,1).t(290,400,'180° phase reversal|180° கட்ட வேறுபாடு',P,25)}return}
 var T=f.c*1.3,s=i===2?1:i===3?-1:S(T);d.a(2);
 d.l([190,34,360,34],'K',3).c(364,34,5,'#fff','K',2.4).m(408,40,'+V_{CC}',O,20);d.zz(190,34,190,210,'K').m(156,126,'R_1','K',20);d.zz(190,210,190,420,'K').m(156,322,'R_2','K',20).l([50,420,500,420],'K',3);
 d.l([190,210,256,210],'K',3).c(190,210,4.5,'K');npn(d,300,210,1);d.zz(314,34,314,150,O).m(350,98,'R_C',O,21).l([314,150,314,162],'K',3).l([314,258,314,276],'K',3);d.zz(314,276,314,420,'K').m(284,356,'R_E','K',20);
 d.l([314,276,380,276,380,336],'K',3).cap(380,346,90,{h:18,g:7}).l([380,353,380,420],'K',3).m(412,356,'C_E','K',20);
 d.l([50,210,110,210],'K',3).cap(120,210,0,{h:20,g:7}).l([128,210,190,210],'K',3).m(120,180,'C_1','K',20);d.l([50,210,50,280],'K',3).ac(50,300,20).l([50,320,50,420],'K',3).m(88,308,'V_S',B,21).gnd(250,420);
 d.c(314,156,4.5,'K').l([314,156,410,156],'K',3).cap(420,156,0,{h:20,g:7}).l([428,156,484,156],'K',3).m(420,126,'C_C','K',20).c(488,156,5,'#fff','K',2.4).c(500,420,0,'K').dm(488,170,488,410,'V_0',G);
 var w=2+3*(1+s);d.a(2,1);d.v(222,196,250,196,B,3).m(236,184,'I_B',B,19);d.v(334,120-0,334,146,R,w*.6+1.6).m(300,64,'I_C',R,20,'end');d.fl([314,34,314,150,290,190,292,232,314,258,314,420],20+35*(1+s),R);
 var u=(T/(2*PI))%1,X=function(t){return 18+t*110},X2=function(t){return 505+t*70};if(i>=2){u=i===2?(f.c*.25)%.5:.5+(f.c*.25)%.5}
 var hw=function(fn,x0,wd,y,A,c){d.l([x0,y,x0+wd,y],'M',1.6);var q=[],q2=[],k;for(k=0;k<=60;k++){var t=k/60,yy=y-A*fn(t);q.push(x0+wd*t,yy);if(t<=u&&(i<2||(i===2?t<=.5:t>=.5)))q2.push(x0+wd*t,yy)}d.l(q,'#c3cbd8',2.6);if(q2.length>3)d.l(q2,c,4.4)};
 d.a(2,1);hw(function(t){return S(2*PI*t)},16,110,96,22,B);d.t(70,54,'input|உள்ளீடு',B,17);hw(function(t){return -S(2*PI*t)},488,86,80,42,R);d.t(530,22,'output|வெளியீடு',R,17)}});

/* ---------- logic gates ---------- */
function gate(d,k,x,y,s){s=s||1;var X=function(a){return x+a*s},Yy=function(b){return y+b*s},P0=function(a,b){return X(a)+','+Yy(b)},f0='#fff3d6',tip;
 if(k==='AND'||k==='NAND'){d.path('M'+P0(-40,-32)+' H'+X(4)+' A'+32*s+','+32*s+' 0 0 1 '+P0(4,32)+' H'+X(-40)+' Z','K',3.2,{f:f0});tip=36}
 else if(k==='NOT'){d.path('M'+P0(-34,-30)+' L'+P0(26,0)+' L'+P0(-34,30)+' Z','K',3.2,{f:f0});tip=26}
 else{d.path('M'+P0(-42,-32)+' Q'+P0(12,-32)+' '+P0(38,0)+' Q'+P0(12,32)+' '+P0(-42,32)+' Q'+P0(-22,0)+' '+P0(-42,-32)+' Z','K',3.2,{f:f0});if(k==='EX-OR')d.path('M'+P0(-54,-32)+' Q'+P0(-34,0)+' '+P0(-54,32),'K',3.2);tip=38}
 if(k==='NAND'||k==='NOR'||k==='NOT'){d.c(X(tip+6),y,6*s,'#fff','K',3);tip+=12}return X(tip)}
var FN1={AND:function(a,b){return a&b},OR:function(a,b){return a|b},NOT:function(a){return 1-a},NAND:function(a,b){return 1-(a&b)},NOR:function(a,b){return 1-(a|b)},'EX-OR':function(a,b){return a^b}};
function lamp(d,x,y,v,r0){d.c(x,y,r0||17,v?'#ffd84a':'#e3e8ef',v?Y:'#8793a6',3).m(x,y+8,''+v,v?'K':'M',22)}
function table(d,x,y,hd,rows,cur,w,h,opt){opt=opt||{};var W=w*hd.length,i,j;d.r(x,y,W,h,'#dbe6fa',null,0);if(cur>=0)d.r(x,y+h*(cur+1),W,h,'#fff0b8',null,0);(opt.hl||[]).forEach(function(c){d.r(x+c*w,y+h,w,h*rows.length,'rgba(10,112,80,.13)',null,0)});for(j=0;j<=rows.length+1;j++)d.l([x,y+h*j,x+W,y+h*j],'#5b6b86',2);for(i=0;i<=hd.length;i++)d.l([x+w*i,y,x+w*i,y+h*(rows.length+1)],'#5b6b86',2);hd.forEach(function(s,c){d.m(x+w*c+w/2,y+h*.68,s,'K',opt.z||20)});rows.forEach(function(q,j){if(opt.n!==undefined&&j>=opt.n)return;q.forEach(function(v,c){d.m(x+w*c+w/2,y+h*(j+1)+h*.7,''+v,v===1?R:'K',21)})})}
var EQ={AND:'Y = A.B',OR:'Y = A + B',NOT:r`Y = \o{A}`,NAND:r`Y = \o{A.B}`,NOR:r`Y = \o{A+B}`,'EX-OR':'A ⊕ B'};
FM.q('u10-q11',{t:['Logic gates','லாஜிக் கேட்டுகள்'],q:['Give circuit symbol, logical operation, truth table, and Boolean expression of (i) AND gate (ii) OR gate (iii) NOT gate (iv) NAND gate (v) NOR gate and (vi) EX-OR gate.','பின்வரும் லாஜிக் கேட்டுகளின் மின்சுற்று குறியீடு, லாஜிக் செயல்பாடு, உண்மை அட்டவணை மற்றும் பூலியன் சமன்பாடுகளைத் தருக. (i) AND கேட் (ii) OR கேட் (iii) NOT கேட் (iv) NAND கேட் (v) NOR கேட் (vi) EX-OR கேட்'],c:{Y:R},
s:r`# (i) AND gate | (i) AND கேட்
~ 1 only when both inputs are 1 | இரு உள்ளீடுகளும் 1 எனில் மட்டுமே 1
**Boolean equation** (logical multiplication): | **பூலியன் சமன்பாடு** (லாஜிக் பெருக்கல்):
= Y = A.B
**Logic operation:** the output is high (1) only when all the inputs are high. In all other cases the output is low. | **லாஜிக் செயல்பாடு:** அனைத்து உள்ளீடுகளும் உயர் நிலையில் (1) இருந்தால் மட்டுமே வெளியீடு உயர் நிலையில் இருக்கும். பிற நேர்வுகளில் வெளியீடு தாழ்நிலையில் இருக்கும்.
# (ii) OR gate | (ii) OR கேட்
~ 1 when any input is 1 | ஏதேனும் ஒரு உள்ளீடு 1 எனில் 1
**Boolean equation** (logical addition): | **பூலியன் சமன்பாடு** (லாஜிக் கூட்டல்):
= Y = A + B
**Logic operation:** the output is high when either of the inputs or both are high. | **லாஜிக் செயல்பாடு:** உள்ளீடுகளில் ஏதேனும் ஒன்று அல்லது இரண்டுமே உயர் நிலையில் இருந்தால் வெளியீடு உயர் நிலையில் இருக்கும்.
# (iii) NOT gate | (iii) NOT கேட்
~ It turns 0 into 1 and 1 into 0. | 0 ஐ 1 ஆகவும் 1 ஐ 0 ஆகவும் மாற்றும்.
**Boolean equation:** | **பூலியன் சமன்பாடு:**
= Y = \o{A}
**Logic operation:** the output is the complement of the input. It is also called an inverter. | **லாஜிக் செயல்பாடு:** வெளியீடானது உள்ளீட்டின் நிரப்பி ஆகும். இது புரட்டி எனவும் அழைக்கப்படுகிறது.
# (iv) NAND gate | (iv) NAND கேட்
~ AND gate followed by NOT gate | AND கேட்டைத் தொடர்ந்து NOT கேட்
**Boolean equation:** | **பூலியன் சமன்பாடு:**
= Y = \o{A.B}
**Logic operation:** the output is the complement of AND operation. It is 0 only when all the inputs are high. In all other cases the output is high. | **லாஜிக் செயல்பாடு:** வெளியீடு AND செயல்பாட்டின் நிரப்பி. அனைத்து உள்ளீடுகளும் உயர் நிலையில் இருந்தால் மட்டுமே 0. பிற நேர்வுகளில் வெளியீடு உயர் நிலையில் இருக்கும்.
# (v) NOR gate | (v) NOR கேட்
~ OR gate followed by NOT gate | OR கேட்டைத் தொடர்ந்து NOT கேட்
**Boolean equation:** | **பூலியன் சமன்பாடு:**
= Y = \o{A + B}
**Logic operation:** the output is the complement of OR operation. It is high when all the inputs are low. In all other cases the output is low. | **லாஜிக் செயல்பாடு:** வெளியீடு OR செயல்பாட்டின் நிரப்பி. அனைத்து உள்ளீடுகளும் தாழ் நிலையில் இருந்தால் வெளியீடு உயர் நிலையில் இருக்கும். பிற நேர்வுகளில் தாழ் நிலையில் இருக்கும்.
# (vi) EX-OR gate | (vi) EX-OR கேட்
~ 1 when the two inputs are different | இரு உள்ளீடுகளும் வேறுபட்டால் 1
**Boolean equation:** | **பூலியன் சமன்பாடு:**
= Y = A.\o{B} + \o{A}.B
= Y = A ⊕ B
**Logic operation:** the output is high only when either of the two inputs is high. | **லாஜிக் செயல்பாடு:** இரு உள்ளீடுகளில் ஏதேனும் ஒன்று மட்டும் உயர் நிலையில் இருக்கும்போது வெளியீடு உயர் நிலையில் இருக்கும்.`,
d:function(d,f){var i=f.i,k=['AND','OR','NOT','NAND','NOR','EX-OR'][i],n=k==='NOT'?2:4,cur=Math.floor(f.c*.55)%n,A=n===2?cur:cur>>1,Bv=cur&1,v=n===2?FN1.NOT(A):FN1[k](A,Bv),y=112,w=function(q){return q?Y:'#9aa9bf'},rows=[],j;d.a(i+1);
 var inx=k==='AND'||k==='NAND'?-40:k==='NOT'?-34:-32;
 if(n===2)d.l([150,y,290+inx*1.5,y],w(A),5);else d.l([150,y-27,290+inx*1.5,y-27],w(A),5).l([150,y+27,290+inx*1.5,y+27],w(Bv),5);d.l([290+30,y,440,y],w(v),5);gate(d,k,290,y,1.5);
 if(n===2){lamp(d,140,y,A);d.m(104,y+8,'A','K',26)}else{lamp(d,140,y-27,A);lamp(d,140,y+27,Bv);d.m(104,y-19,'A','K',26).m(104,y+35,'B','K',26)}lamp(d,452,y,v,22);d.m(496,y+9,'Y',R,28).t(286,y+7,k+'|'+k,'K',17);
 for(j=0;j<n;j++)rows.push(n===2?[j,1-j]:[j>>1,j&1,FN1[k](j>>1,j&1)]);d.a(i+1,2);var W=n===2?120:104,hd=n===2?['A',EQ.NOT]:['A','B',EQ[k]];table(d,290-W*hd.length/2,216,hd,rows,cur,W,40)}});

FM.q('u10-q12',{t:['De Morgan’s theorems','டீ மார்கன் தேற்றங்கள்'],q:['State and prove De Morgan’s first and second theorem.','டீ மார்கன் முதல் மற்றும் இரண்டாவது தேற்றங்களை கூறி நிரூபிக்கவும்.'],c:{Y:R},
s:r`# First theorem: statement | முதல் தேற்றம்: கூற்று
~ Break the bar and change + to a dot | கோட்டைப் பிரித்து, + ஐப் புள்ளியாக மாற்றுக
The complement of the sum of two logical inputs is equal to the product of its complements. | இரு லாஜிக் உள்ளீடுகளின் கூடுதலின் நிரப்பியானது அவற்றின் நிரப்பிகளின் பெருக்கல்பலனுக்குச் சமம்.
! \o{A + B} = \o{A} . \o{B}
# Proof of the first theorem | முதல் தேற்றத்தின் நிரூபணம்
~ The two green columns are the same. | இரு பச்சை நிரல்களும் சமம்.
The Boolean equation for NOR gate is | NOR கேட்டின் பூலியன் சமன்பாடு:
= Y = \o{A + B}
The Boolean equation for a bubbled AND gate is | குமிழ் இணைக்கப்பட்ட AND கேட்டின் பூலியன் சமன்பாடு:
= Y = \o{A} . \o{B}
Both generate the same outputs for the same inputs, as seen in the truth table. | உண்மை அட்டவணையில் காண்பதுபோல், சமமான உள்ளீடுகளுக்கு இரண்டும் ஒரே வெளியீட்டைத் தருகின்றன.
# First theorem: circuit | முதல் தேற்றம்: சுற்று
~ NOR gate = bubbled AND gate | NOR கேட் = குமிழ் இணைக்கப்பட்ட AND கேட்
Thus the first theorem is proved. A NOR gate is equal to a bubbled AND gate. | இவ்வாறு முதல் தேற்றம் நிரூபிக்கப்பட்டது. ஒரு NOR கேட், குமிழ் இணைக்கப்பட்ட AND கேட்டுக்குச் சமம்.
# Second theorem: statement | இரண்டாம் தேற்றம்: கூற்று
~ Break the bar and change the dot to + | கோட்டைப் பிரித்து, புள்ளியை + ஆக மாற்றுக
The complement of the product of two inputs is equal to the sum of its complements. | இரு உள்ளீடுகளின் பெருக்கல்பலனின் நிரப்பியானது அவற்றின் நிரப்பிகளின் கூடுதலுக்குச் சமம்.
! \o{A . B} = \o{A} + \o{B}
# Proof of the second theorem | இரண்டாம் தேற்றத்தின் நிரூபணம்
~ The two green columns are the same. | இரு பச்சை நிரல்களும் சமம்.
The Boolean equation for NAND gate is | NAND கேட்டின் பூலியன் சமன்பாடு:
= Y = \o{A . B}
The Boolean equation for a bubbled OR gate is | குமிழ் இணைக்கப்பட்ட OR கேட்டின் பூலியன் சமன்பாடு:
= Y = \o{A} + \o{B}
Both generate the same outputs for the same inputs, as seen in the truth table. | உண்மை அட்டவணையில் காண்பதுபோல், சமமான உள்ளீடுகளுக்கு இரண்டும் ஒரே வெளியீட்டைத் தருகின்றன.
# Second theorem: circuit | இரண்டாம் தேற்றம்: சுற்று
~ NAND gate = bubbled OR gate | NAND கேட் = குமிழ் இணைக்கப்பட்ட OR கேட்
Thus the second theorem is proved. A NAND gate is equal to a bubbled OR gate. | இவ்வாறு இரண்டாம் தேற்றம் நிரூபிக்கப்பட்டது. ஒரு NAND கேட், குமிழ் இணைக்கப்பட்ட OR கேட்டுக்குச் சமம்.`,
d:function(d,f){var i=f.i,two=i>=3,j=i%3,cur=Math.floor(f.c*.5)%4,A=cur>>1,Bv=cur&1,k;d.a(i+1);
 if(j===0){var p=(f.c*.3)%1.6,br=K1(p*2-.4);function K1(z){return z<0?0:z>1?1:z}d.m(150,200,'A','K',60).m(290,200,br>.5?(two?'+':'.'):(two?'.':'+'),br>.5?R:'K',60).m(430,200,'B','K',60);if(br<.05)d.l([120,140,460,140],O,7);else d.l([120,140,290-104*br,140],O,7).l([290+104*br,140,460,140],O,7);d.t(290,290,br>.5?'separate bars, sign changed|தனித்தனிக் கோடுகள், குறி மாறியது':'one bar over both|இரண்டுக்கும் ஒரே கோடு',br>.5?R:O,21);return}
 if(j===1){var rows=[];for(k=0;k<4;k++){var a=k>>1,b=k&1,s=two?a&b:a|b;rows.push([a,b,s,1-s,1-a,1-b,two?(1-a)|(1-b):(1-a)&(1-b)])}var n=Math.floor(d.p(i+1,5,-6,8)*4.99);table(d,24,100,['A','B',two?'A.B':'A+B',two?r`\o{A.B}`:r`\o{A+B}`,r`\o{A}`,r`\o{B}`,two?r`\o{A}+\o{B}`:r`\o{A}.\o{B}`],rows,cur,76,52,{hl:[3,6],z:19});d.a(i+1,5);d.path('M290,366 V392 H518 V366',G,4).t(404,424,'same|சமம்',G,25);return}
 var y1=125,y2=335,v=two?1-(A&Bv):1-(A|Bv),w=function(q){return q?Y:'#9aa9bf'};[[y1,two?'NAND':'NOR',0],[y2,two?'OR':'AND',1]].forEach(function(z){var y=z[0];if(z[2])d.a(i+1,0,1.2);var ex=z[1]==='NOR'?250:z[1]==='OR'?238:230,g=z[2]?16:0;d.l([140,y-26,ex-g-2,y-26],w(A),5).l([140,y+26,ex-g-2,y+26],w(Bv),5).l([335,y,440,y],w(v),5);if(z[2]){d.c(ex-9,y-26,8,'#fff','K',3).c(ex-9,y+26,8,'#fff','K',3)}gate(d,z[1],290,y,1.5);lamp(d,130,y-26,A);lamp(d,130,y+26,Bv);lamp(d,452,y,v,22);d.m(96,y-18,'A','K',24).m(96,y+34,'B','K',24).m(496,y+9,'Y',R,27)});d.m(290,244,'=','K',44)}});

/* ---------- modulation ---------- */
function sig(d,y,A,fn,c,lab,g){d.v(70,y,560,y,'M',1.8).l([70,y+A+8,70,y-A-10],'M',1.8);d.m(40,y+7,lab,'K',23);d.cv(fn,0,Math.max(.01,g===undefined?1:g),function(t){return 70+t*470},function(v){return y-v*A},c,3,{k:560})}
function vs(t){return S(2*PI*2*t)}
FM.q('u10-q13',{t:['Amplitude modulation','வீச்சுப் பண்பேற்றம்'],q:['Explain the amplitude modulation with necessary diagrams.','வீச்சு பண்பேற்றத்தை தேவையான படங்களுடன் விவரி.'],c:{},
s:r`# Why modulation? | பண்பேற்றம் ஏன்?
~ The carrier wave carries the message, like a bus carries a passenger. | பேருந்து பயணியைச் சுமப்பதுபோல் ஊர்தி அலை தகவலைச் சுமக்கிறது.
For long distance transmission, the low frequency baseband signal (input signal) is superimposed onto a high frequency radio signal. This process is called modulation. | நெடுந்தொலைவு பரப்புகைக்குக் குறைந்த அதிர்வெண் கொண்ட அடிக்கற்றை சைகை (உள்ளீடு சைகை), அதிக அதிர்வெண் கொண்ட ரேடியோ சைகையின் மீது மேற்பொருத்தப்படுகிறது. இது பண்பேற்றம் எனப்படும்.
The high frequency signal is called the carrier signal. It is usually a sine wave. | அதிக அதிர்வெண் கொண்ட சைகை ஊர்தி சைகை எனப்படும். வழக்கமாக இது ஒரு சைன் அலை.
= e_c = E_csin(2πν_ct + ϕ)
# Amplitude modulation (AM) | வீச்சுப் பண்பேற்றம் (AM)
~ Only the amplitude changes. | வீச்சு மட்டுமே மாறும்.
If the amplitude of the carrier signal is modified in proportion to the instantaneous amplitude of the baseband signal, it is called amplitude modulation. | அடிக்கற்றை சைகையின் கணநேர வீச்சுக்கு ஏற்ப ஊர்தி அலையின் வீச்சு மாற்றப்பட்டால் அது வீச்சுப் பண்பேற்றம் எனப்படும்.
The frequency and the phase of the carrier signal remain constant. | ஊர்தி அலையின் அதிர்வெண்ணும் கட்டமும் மாறாமல் இருக்கும்.
AM is used in radio and TV broadcasting. | வானொலி, தொலைக்காட்சி ஒலிபரப்பில் AM பயன்படுகிறது.
# Advantages of AM | AM இன் நன்மைகள்
(i) Easy transmission and reception | (i) எளிதான பரப்புகையும் ஏற்பும்
(ii) Lesser bandwidth requirements | (ii) குறைவான பட்டை அகலத் தேவை
(iii) Low cost | (iii) குறைந்த விலை
# Limitations of AM | AM இன் வரம்புகள்
(i) Noise level is high | (i) இரைச்சல் அளவு அதிகம்
(ii) Low efficiency | (ii) குறைந்த செயல்திறன்
(iii) Small operating range | (iii) குறைவான செயல்நெடுக்கம்`,
d:function(d,f){var i=f.i,g=i===0?d.p(1,1,0,3):1;d.a(1);if(i<3)d.t(300,24,'baseband signal (message)|அடிக்கற்றை சைகை (தகவல்)',B,18);if(i<3)sig(d,78,34,vs,B,'e_s',i?1:d.p(1,1,-3,3));d.a(1,2,-1);if(i<3){d.t(300,146,'carrier signal|ஊர்தி சைகை',O,18);sig(d,206,40,function(t){return S(2*PI*30*t)},O,'e_c',1)}
 if(i===1||i===2){d.a(2);var u=i===1?d.p(2,1,0,4):1;d.t(300,278,'amplitude modulated signal|வீச்சுப் பண்பேற்றப்பட்ட சைகை',R,18);sig(d,370,72,function(t){return (1+.55*vs(t))/1.55*S(2*PI*30*t)},R,'e_m',u);if(u>.98){d.cv(function(t){return (1+.55*vs(t))/1.55},0,1,function(t){return 70+t*470},function(v){return 370-v*72},B,2.6,{d:1,k:120}).cv(function(t){return -(1+.55*vs(t))/1.55},0,1,function(t){return 70+t*470},function(v){return 370-v*72},B,2.6,{d:1,k:120})}}
 if(i===0){d.a(1,2,1);d.t(300,320,'message + carrier → modulated wave|தகவல் + ஊர்தி → பண்பேற்றப்பட்ட அலை','K',20)}
 if(i===3){d.a(4);var ns=function(t){return .16*S(t*913)*S(t*411+f.c*3)};d.t(300,40,'signal sent|அனுப்பிய சைகை','K',19);sig(d,130,60,function(t){return (1+.55*vs(t))/1.55*S(2*PI*30*t)},R,'');d.t(300,252,'signal received with noise|இரைச்சலுடன் பெறப்பட்ட சைகை','K',19);sig(d,350,62,function(t){return (1+.55*vs(t))/1.55*S(2*PI*30*t)+ns(t)*2},'#8a5a2b','')}}});

/* ---------- communication system ---------- */
FM.q('u10-q14',{t:['Elements of a communication system','தகவல்தொடர்பு அமைப்பின் உறுப்புகள்'],q:['Explain the basic elements of communication system with the necessary block diagram.','தகவல்தொடர்பு அமைப்பின் அடிப்படை உறுப்புகளைத் தேவையான கட்டப்படத்துடன் விவரி.'],c:{},
s:r`# Information and input transducer | தகவலும் உள்ளீடு ஆற்றல் மாற்றியும்
~ Example: microphone (sound → electrical signal) | எ.கா. ஒலிவாங்கி (ஒலி → மின்சைகை)
Information is in the form of speech, music, pictures or computer data. | தகவல் என்பது பேச்சு, இசை, படங்கள் அல்லது கணினித் தரவு வடிவில் இருக்கும்.
The input transducer converts the information into electrical signals. This electrical signal is called the baseband signal. | உள்ளீடு ஆற்றல் மாற்றி, தகவலை மின் சைகைகளாக மாற்றுகிறது. இந்த மின் சைகை அடிக்கற்றை சைகை எனப்படும்.
# Transmitter | பரப்பி
~ Amplifier + oscillator + modulator + power amplifier | பெருக்கி + அலையியற்றி + பண்பேற்றி + திறன்பெருக்கி
**Amplifier:** strengthens the weak output of the transducer. | **பெருக்கி:** ஆற்றல் மாற்றியின் வலிமை குறைந்த வெளியீட்டைப் பெருக்குகிறது.
**Oscillator:** generates the high frequency carrier wave. | **அலையியற்றி:** உயர் அதிர்வெண் ஊர்தி அலையை உருவாக்குகிறது.
**Modulator:** superimposes the baseband signal onto the carrier signal. | **பண்பேற்றி:** அடிக்கற்றை சைகையை ஊர்தி சைகையின் மீது மேற்பொருத்துகிறது.
**Power amplifier:** increases the power level to cover a large distance. | **திறன்பெருக்கி:** நீண்ட தொலைவு செல்லச் சைகையின் திறனை அதிகரிக்கிறது.
# Antenna and channel | விண்ணலைக்கம்பியும் வழித்தடமும்
~ Radio waves travel at the speed of light. | ரேடியோ அலைகள் ஒளியின் வேகத்தில் செல்லும்.
The transmitting antenna radiates the radio signal into space in all directions. | பரப்பும் விண்ணலைக்கம்பி, ரேடியோ சைகையை வெளியில் அனைத்துத் திசைகளிலும் பரப்புகிறது.
The communication channel carries the signal from transmitter to receiver. Examples: wires, cables, optical fibres (wireline) and free space (wireless). | தகவல்தொடர்பு வழித்தடம், பரப்பியிலிருந்து ஏற்பிக்குச் சைகையைக் கொண்டு செல்கிறது. எ.கா. கம்பிகள், கம்பி வடங்கள், ஒளி இழைகள் (கம்பிவழி); வெற்றிடம் (கம்பியில்லா).
# Receiver | ஏற்பி
~ Demodulator separates the message from the carrier. | பண்பிறக்கி தகவலை ஊர்தி அலையிலிருந்து பிரிக்கிறது.
The receiving antenna converts EM waves into RF signals and feeds the receiver. | ஏற்கும் விண்ணலைக்கம்பி மின்காந்த அலைகளை ரேடியோ அதிர்வெண் சைகைகளாக மாற்றி ஏற்பிக்கு அளிக்கிறது.
The demodulator extracts the baseband signal from the modulated signal. The amplifier strengthens it. | பண்பிறக்கி, பண்பேற்றப்பட்ட சைகையிலிருந்து அடிக்கற்றை சைகையைப் பிரிக்கிறது. பெருக்கி அதைப் பெருக்குகிறது.
# Repeater and output transducer | மறுபரப்பியும் வெளியீடு ஆற்றல் மாற்றியும்
~ Example: loudspeaker (electrical signal → sound) | எ.கா. ஒலிப்பான் (மின்சைகை → ஒலி)
Repeaters are used to increase the range. They receive, amplify and retransmit the signal. Example: communication satellite. | மறுபரப்பிகள் சைகை செல்லும் தொலைவை அதிகரிக்கின்றன. இவை சைகையை ஏற்று, பெருக்கி, மீண்டும் பரப்பும். எ.கா. தகவல்தொடர்பு செயற்கைக்கோள்.
The output transducer converts the electrical signal back to its original form such as sound, music or pictures. | வெளியீடு ஆற்றல் மாற்றி, மின் சைகையை மீண்டும் ஒலி, இசை, படங்கள் போன்ற தொடக்க வடிவத்துக்கு மாற்றுகிறது.`,
d:function(d,f){var i=f.i,bk=function(x,y,s,on,w){d.r(x-(w||116)/2,y-30,w||116,60,on?'#fff0b8':'#eef3fb',on?O:'#5b6b86',on?4:2.6,8).t(x,y+6,s,'K',15.5)};d.a(1);
 bk(76,70,'input/transducer|உள்ளீடு/ஆற்றல் மாற்றி',i===0);bk(220,70,'amplifier|பெருக்கி',i===1);bk(364,70,'modulator|பண்பேற்றி',i===1);bk(508,70,'power/amplifier|திறன்/பெருக்கி',i===1);bk(220,166,'oscillator|அலையியற்றி',i===1);
 d.v(135,70,160,70,'K',3).v(279,70,304,70,'K',3).v(423,70,448,70,'K',3).l([279,166,364,166],'K',3).v(364,166,364,102,'K',3);
 d.l([508,101,508,140],'K',3).path('M508,140 l-22,22 h44 Z',i===2?O:'K',3,{f:i===2?'#fff0b8':'#dfe6f1'}).path('M508,322 l-22,-22 h44 Z',i===2||i===3?O:'K',3,{f:i===2||i===3?'#fff0b8':'#dfe6f1'}).l([508,322,508,352],'K',3);
 bk(508,384,'receiver|ஏற்பி',i===3);bk(364,384,'demodulator|பண்பிறக்கி',i===3);bk(220,384,'amplifier|பெருக்கி',i===3);bk(76,384,'output/transducer|வெளியீடு/ஆற்றல் மாற்றி',i===4);d.v(449,384,424,384,'K',3).v(305,384,280,384,'K',3).v(161,384,136,384,'K',3);
 for(var k=0;k<4;k++){var s=(f.c*.5+k*.25)%1;d.arc(508,150,20+s*140,250,290,P,3.4,{op:1-s*.6})}
 d.t(380,240,'communication channel|தகவல்தொடர்பு வழித்தடம்',i===2?O:P,17);d.t(60,20,'sound|ஒலி',G,17).v(76,24,76,38,G,3);d.v(76,416,76,436,G,3).t(76,456,'sound|ஒலி',G,17);
 var L=[[76,30],[76,70],[220,70],[364,70],[508,70],[508,160],[508,310],[508,384],[364,384],[220,384],[76,384],[76,430]],tot=0,sg=[],j;for(j=1;j<L.length;j++){var q=Math.hypot(L[j][0]-L[j-1][0],L[j][1]-L[j-1][1]);sg.push(q);tot+=q}var z=(f.c*190)%tot;for(j=0;z>sg[j];j++)z-=sg[j];var u=z/sg[j];d.c(L[j][0]+(L[j+1][0]-L[j][0])*u,L[j][1]+(L[j+1][1]-L[j][1])*u,8,R,'#fff',2)}});

function tower(d,x,y,h,rot){d.x('<g transform="translate('+x+' '+y+') rotate('+(rot||0)+')"><path d="M-12,0 L0,'+-h+' L12,0 M-9,'+-h*.25+' H9 M-6,'+-h*.5+' H6 M-9,'+-h*.25+' L6,'+-h*.5+' M9,'+-h*.25+' L-6,'+-h*.5+'" fill="none" stroke="#14233b" stroke-width="3" stroke-linejoin="round"/><circle cy="'+-h+'" r="5" fill="#c2261b"/></g>')}
function earth(d,cx,cy,rr,a0,a1){var q=[],k,a;for(k=0;k<=40;k++){a=(a0+(a1-a0)*k/40)*D;q.push(cx+rr*S(a),cy-rr*C(a))}var q2=q.slice();for(k=40;k>=0;k--){a=(a0+(a1-a0)*k/40)*D;q2.push(cx+(rr-34)*S(a),cy-(rr-34)*C(a))}d.path('M'+q2.join(' ')+' Z',null,0,{f:'#cfe8d4'}).l(q,'#3f8a57',5)}
FM.q('u10-q15',{t:['Ground wave and space wave propagation','தரை அலை மற்றும் வெளி அலைப் பரவல்'],q:['Explain the ground wave propagation and space wave propagation of electromagnetic waves through space.','வெளியின் வழியாக மின்காந்த அலை பரவுதலில் தரை அலை பரவல் மற்றும் வெளி அலை பரவல் ஆகியவற்றை விவரி.'],c:{d:B,h:R,R:G},
s:r`# Ground wave propagation | தரை அலைப் பரவல்
~ Frequency: nearly 2 kHz to 2 MHz | அதிர்வெண்: ஏறத்தாழ 2 kHz முதல் 2 MHz
If the electromagnetic waves glide over the surface of the Earth to reach the receiver, it is called ground wave propagation or surface wave propagation. | பரப்பியிலிருந்து வரும் மின்காந்த அலைகள் புவியின் தரையைத் தழுவிக்கொண்டு ஏற்பியை அடைந்தால் அது தரை அலைப் பரவல் அல்லது மேற்பரப்பு அலைப் பரவல் எனப்படும்.
Both the transmitting and receiving antennas must be close to the Earth’s surface. | பரப்பும் மற்றும் ஏற்கும் விண்ணலைக்கம்பிகள் இரண்டும் புவிப்பரப்புக்கு அருகில் இருக்க வேண்டும்.
# Uses of ground waves | தரை அலைகளின் பயன்கள்
~ The wave becomes weaker as it moves away. | தொலைவு செல்லச்செல்ல அலை வலுவிழக்கும்.
It is mainly used in local broadcasting, radio navigation, and for ship-to-ship, ship-to-shore and mobile communication. | இது முக்கியமாக உள்ளூர் ஒலிபரப்பு, ரேடியோ வழி கடற்பயணம், கப்பல்–கப்பல், கப்பல்–கரை, செல்பேசித் தகவல்தொடர்பில் பயன்படுகிறது.
# Space wave propagation | வெளி அலைப் பரவல்
~ Frequency: nearly 30 MHz to 400 GHz | அதிர்வெண்: ஏறத்தாழ 30 MHz முதல் 400 GHz
The process of sending and receiving information signal through space is called space wave communication. Electromagnetic waves above 30 MHz are called space waves. | தகவல் சைகையை வெளியின் வழியே அனுப்பும் மற்றும் பெறும் செயல்முறை வெளி அலைப் பரவல் எனப்படும். 30 MHz க்கு மேற்பட்ட மின்காந்த அலைகள் வெளி அலைகள் எனப்படும்.
These waves travel in a straight line from the transmitter to the receiver. So it is used for line of sight (LOS) communication. | இந்த அலைகள் பரப்பியிலிருந்து ஏற்பிக்கு நேர்க்கோட்டில் செல்கின்றன. எனவே இது நேர்க்கோட்டுப் பார்வைத் தகவல்தொடர்புக்குப் (LOS) பயன்படுகிறது.
# Range of space waves | வெளி அலைகளின் தொலைவு
~ $h$: height of antenna, $R$: radius of the Earth | $h$: விண்ணலைக்கம்பியின் உயரம், $R$: புவியின் ஆரம்
The range or distance of coverage ($d$) depends on the height ($h$) of the antenna. | பரப்புகை நிகழும் தொலைவு ($d$) விண்ணலைக்கம்பியின் உயரத்தைப் ($h$) பொருத்தது.
! d = √{2Rh}
# Uses of space waves | வெளி அலைகளின் பயன்கள்
Television telecast, satellite communication and RADAR are based on space wave propagation. | தொலைக்காட்சி ஒளிபரப்பு, செயற்கைக்கோள் தகவல்தொடர்பு, ரேடார் ஆகியவை வெளி அலைப் பரவலை அடிப்படையாகக் கொண்டவை.`,
d:function(d,f){var i=f.i,k,cx=290,cy=900,rr=600,P1=function(a,h){return[cx+(rr+h)*S(a*D),cy-(rr+h)*C(a*D)]},line=function(a0,a1,h,c,w){var q=[],j;for(j=0;j<=30;j++){var z=P1(a0+(a1-a0)*j/30,h);q.push(z[0],z[1])}d.l(q,c,w)};
 if(i<2){d.a(1);earth(d,cx,cy,rr,-27,27);var a=P1(-21,0),b=P1(21,0);tower(d,a[0],a[1],78,-21);d.x('<g transform="translate('+b[0]+' '+b[1]+') rotate(21)"><path d="M-24,0 V-30 L0,-50 L24,-30 V0 Z" fill="#ffe7c2" stroke="#14233b" stroke-width="3"/><rect x="-7" y="-20" width="14" height="20" fill="#a9713f"/></g>');
  for(k=0;k<8;k++){var s=(f.c*.16+k/8)%1,an=-19+s*38,q=[],j;for(j=0;j<=8;j++){var h=6+j*8,z=P1(an+1.6*Math.pow(1-Math.abs(j-3)/5,1)*1,h);q.push(z[0],z[1])}d.l(q,P,4,{op:i===1?1-s*.75:.9-s*.4})}
  d.t(290,410,'Earth|புவி',G,22).t(290,150,'the wave hugs the ground|அலை தரையைத் தழுவிச் செல்கிறது',P,21);if(i===1){d.a(2);d.path('M180,60 h90 l-16,26 h-58 Z','K',2.6,{f:'#cfe0fb'}).l([222,60,222,26],'K',3).path('M340,60 h90 l-16,26 h-58 Z','K',2.6,{f:'#cfe0fb'}).l([382,60,382,26],'K',3);for(k=0;k<3;k++){var u=(f.c*.6+k/3)%1;d.arc(222,30,16+u*110,-20,20,P,3,{op:1-u})}}return}
 if(i===2||i===4){d.a(3);earth(d,cx,cy,rr,-27,27);var A=P1(-19,0),Bq=P1(19,0);tower(d,A[0],A[1],120,-19);tower(d,Bq[0],Bq[1],120,19);var At=P1(-19,120),Bt=P1(19,120);
  if(i===2){pho2(At,Bt,0);d.a(3,1);d.l([At[0],At[1],Bt[0],Bt[1]],P,2.4,{d:1}).t(290,At[1]-20,'direct wave (straight line)|நேர் அலை (நேர்க்கோடு)',P,20);d.a(3,1,1);d.v(At[0],At[1],290,300,O,3).v(290,300,Bt[0],Bt[1],O,3).t(290,258,'reflected wave|எதிரொலிக்கப்பட்ட அலை',O,18)}
  else{d.a(5);d.r(262,38,56,40,'#ffc93c','K',2.6,6).r(192,44,62,28,'#2f6bff','K',2).r(326,44,62,28,'#2f6bff','K',2).t(290,22,'satellite|செயற்கைக்கோள்','K',18);pho2(At,[276,84],0);pho2([304,84],Bt,.4);d.t(290,440,'TV, satellite, RADAR|தொலைக்காட்சி, செயற்கைக்கோள், ரேடார்','K',20)}
  d.t(A[0]+6,A[1]+56,'transmitter|பரப்பி','K',18).t(Bq[0]-6,Bq[1]+56,'receiver|ஏற்பி','K',18);return}
 function pho2(p,q,ph){for(var j=0;j<3;j++)pho(d,p[0],p[1],q[0],q[1],(f.c*.45+j/3+ph)%1,P,54,14,7)}
 d.a(4);var hh=70+50*(.5+.5*S(f.c*.8)),R0=600;earth(d,190,900,R0,-14,38);var top=[190,900-R0-hh],al=Math.acos(R0/(R0+hh)),tx=190+R0*S(al),ty=900-R0*C(al);tower(d,190,300,hh,0);d.l([top[0],top[1],tx,ty],P,4).c(tx,ty,7,P,'#fff',2);d.dm(140,300,140,300-hh,'h',R);d.a(4,1);d.v(top[0]+ (tx-top[0])/2,top[1]+(ty-top[1])/2-30,tx,ty-30,B,2.4).v(top[0]+(tx-top[0])/2,top[1]+(ty-top[1])/2-30,top[0]+8,top[1]-30,B,2.4).m((190+tx)/2+10,(top[1]+ty)/2-44,'d',B,28);d.t(330,440,'higher antenna → longer distance|உயரம் அதிகம் → தொலைவு அதிகம்','K',20)}});

function fmw(t){return S(2*PI*34*t-9*C(2*PI*2*t))}
FM.q('u10-q16',{t:['Frequency modulation: advantages and limitations','அதிர்வெண் பண்பேற்றம்: நன்மைகளும் வரம்புகளும்'],q:['List out the advantages and limitations of frequency modulation.','அதிர்வெண் பண்பேற்றத்தின் நன்மை மற்றும் தீமைகளை வரிசைப்படுத்து.'],c:{},
s:r`# Frequency modulation (FM) | அதிர்வெண் பண்பேற்றம் (FM)
~ Only the frequency changes. | அதிர்வெண் மட்டுமே மாறும்.
The frequency of the carrier signal is modified in proportion to the instantaneous amplitude of the baseband signal. The amplitude and phase of the carrier signal remain constant. | அடிக்கற்றை சைகையின் கணநேர வீச்சுக்கு ஏற்ப ஊர்தி சைகையின் அதிர்வெண் மாற்றப்படுகிறது. ஊர்தி சைகையின் வீச்சும் கட்டமும் மாறாமல் இருக்கும்.
# Advantages | நன்மைகள்
~ FM radio sounds clear. | FM வானொலியின் ஒலி தெளிவானது.
(i) There is a large decrease in noise. So the signal-noise ratio increases. | (i) இரைச்சல் மிகவும் குறைவு. எனவே சைகை–இரைச்சல் விகிதம் அதிகரிக்கிறது.
(ii) The operating range is quite large. | (ii) செயல்படும் நெடுக்கம் மிக அதிகம்.
(iii) The transmission efficiency is very high, as all the transmitted power is useful. | (iii) பரப்பப்பட்ட திறன் முழுதும் பயன்படுவதால் பரப்புகை பயனுறுதிறன் மிகவும் அதிகம்.
(iv) FM bandwidth covers the entire frequency range which humans can hear. So FM radio has better quality compared to AM radio. | (iv) FM பட்டை அகலம் மனிதனால் கேட்கக்கூடிய அதிர்வெண் நெடுக்கம் முழுவதையும் உள்ளடக்கியது. எனவே AM ஐ விட FM வானொலி சிறந்த தரம் கொண்டது.
# Limitations | வரம்புகள்
~ Costly and covers less area | விலை அதிகம்; பரப்பு குறைவு
(i) FM requires a much wider channel. | (i) FM க்கு மிகவும் அகலமான அலைவரிசை தேவை.
(ii) FM transmitters and receivers are more complex and costly. | (ii) FM பரப்பிகளும் ஏற்பிகளும் மிகவும் சிக்கலானவை; விலை அதிகமானவை.
(iii) In FM reception, less area is covered compared to AM. | (iii) AM உடன் ஒப்பிடும்போது FM ஏற்பில் பரப்பு குறைவு.`,
d:function(d,f){var i=f.i,k;if(i===0){d.a(1);d.t(300,24,'baseband signal|அடிக்கற்றை சைகை',B,18);sig(d,80,36,vs,B,'e_s',1);d.t(300,156,'carrier signal|ஊர்தி சைகை',O,18);sig(d,212,34,function(t){return S(2*PI*34*t)},O,'e_c',1);d.a(1,1);d.t(300,288,'frequency modulated signal|அதிர்வெண் பண்பேற்றப்பட்ட சைகை',R,18);sig(d,360,48,fmw,R,'e_m',d.p(1,1,.4,4));if(d.p(1,1,.4,4)>.98)d.t(130,436,'close waves|நெருக்கம்','K',16).t(246,436,'wide waves|அகலம்','K',16);return}
 if(i===1){d.a(2);d.r(60,60,200,110,'#3a4557','K',2.6,12).r(84,78,96,34,'#cdeccf','K',1.6,4).m(132,104,'FM 98.3','K',19).c(222,112,26,'#8793a6','K',2.6).c(222,112,10,'#3a4557');for(k=0;k<3;k++){var s=(f.c*.7+k/3)%1;d.arc(250,112,16+s*60,-45,45,G,4,{op:1-s})}d.t(430,122,'clear sound|தெளிவான ஒலி',G,23);
  d.a(2,1);d.t(90,240,'noise|இரைச்சல்',R,20);[['AM',190,R],['FM',34,G]].forEach(function(z,m){d.t(180,240+m*44,z[0]+'|'+z[0],'K',20).r(220,222+m*44,z[1],26,z[2],null,0,4)});d.a(2,3);d.t(90,366,'quality|தரம்',G,20);[['AM',120,R],['FM',280,G]].forEach(function(z,m){d.t(180,366+m*44,z[0]+'|'+z[0],'K',20).r(220,348+m*44,z[1],26,z[2],null,0,4)});return}
 d.a(3);d.t(290,40,'channel width needed|தேவையான அலைவரிசை அகலம்','K',20);d.r(265,64,50,40,'#f3b1aa',R,2.6,4).t(180,92,'AM|AM','K',21).r(170,124,240,40,'#bfe0cc',G,2.6,4).t(126,152,'FM|FM','K',21);d.a(3,2);d.t(290,220,'area covered|உள்ளடக்கும் பரப்பு','K',20);var z=.5+.5*S(f.c*1.5);d.c(180,350,96,'#fbe3df',R,3).c(420,350,52,'#dff0e6',G,3).c(180,350,96*((f.c*.4)%1),'none',R,2.4,1).c(420,350,52*((f.c*.4)%1),'none',G,2.4,1);tower(d,180,362,44);tower(d,420,362,36);d.t(180,440,'AM|AM',R,21).t(420,440,'FM|FM',G,21)}});

FM.q('u10-q17',{t:['Satellite communication','செயற்கைக்கோள் தகவல்தொடர்பு'],q:['What is meant by satellite communication? Give its applications.','செயற்கைக்கோள் தகவல்தொடர்பு என்பதன் பொருள் என்ன? அதன் பயன்பாடுகள் யாவை?'],c:{},
s:r`# Meaning | பொருள்
~ The satellite works as a relay station in the sky. | செயற்கைக்கோள் வானில் உள்ள இடைநிலையம் போலச் செயல்படுகிறது.
Satellite communication is a mode of transmission of the signal between transmitter and receiver via satellite. | செயற்கைக்கோள் தகவல்தொடர்பு என்பது செயற்கைக்கோள் வழியாகப் பரப்பி மற்றும் ஏற்பி இடையே சைகையைப் பரிமாற்றும் முறையாகும்.
# Uplink | மேலிணைப்பு
~ Uplink frequency band: 6 GHz | மேலிணைப்பு அதிர்வெண் பட்டை: 6 GHz
The message signal from the Earth station is transmitted to the satellite via an uplink (frequency band 6 GHz). | புவி நிலையத்திலிருந்து தகவல் சைகை, மேலிணைப்பு (அதிர்வெண் பட்டை 6 GHz) மூலம் செயற்கைக்கோளுக்குப் பரப்பப்படுகிறது.
# Transponder and downlink | டிரான்ஸ்பான்டரும் கீழிணைப்பும்
~ Downlink frequency band: 4 GHz | கீழிணைப்பு அதிர்வெண் பட்டை: 4 GHz
In the satellite it is amplified by a transponder. Then it is retransmitted to another Earth station via a downlink (frequency band 4 GHz). | செயற்கைக்கோளில் டிரான்ஸ்பான்டர் என்ற கருவி அதைப் பெருக்குகிறது. பின் கீழிணைப்பு (அதிர்வெண் பட்டை 4 GHz) மூலம் மற்றொரு புவி நிலையத்துக்கு மீண்டும் பரப்பப்படுகிறது.
# Applications | பயன்பாடுகள்
~ Weather, communication, navigation | வானிலை, தகவல்தொடர்பு, வழிநடத்தல்
**Weather satellites:** monitor the weather and climate of the Earth. By measuring cloud mass they help us to predict rain and dangerous storms. | **வானிலை செயற்கைக்கோள்கள்:** புவியின் வானிலையையும் தட்பவெப்ப நிலையையும் கண்காணிக்கின்றன. மேகங்களின் நிறையை அளந்து மழை, புயல், சூறாவளியை முன்கணிக்க உதவுகின்றன.
**Communication satellites:** transmit television, radio and internet signals. Many satellites are used for long distances. | **தகவல்தொடர்பு செயற்கைக்கோள்கள்:** தொலைக்காட்சி, வானொலி, இணையச் சைகைகளைப் பரப்புகின்றன. நீண்ட தொலைவுக்குப் பல செயற்கைக்கோள்கள் பயன்படுகின்றன.
**Navigation satellites:** find the geographic location of ships, aircraft or any other object. | **வழிநடத்தும் செயற்கைக்கோள்கள்:** கப்பல்கள், விமானங்கள் அல்லது வேறு எந்தப் பொருளின் புவிசார் அமைவிடத்தைக் கண்டறிகின்றன.`,
d:function(d,f){var i=f.i,k;function sat(x,y,s){d.r(x-26*s,y-20*s,52*s,40*s,'#ffc93c','K',2.6,6).r(x-96*s,y-14*s,62*s,28*s,'#2f6bff','K',2).r(x+34*s,y-14*s,62*s,28*s,'#2f6bff','K',2).l([x-34*s,y,x-26*s,y],'K',3).l([x+26*s,y,x+34*s,y],'K',3)}
 function dish(x,y,m){d.l([x,y,x,y-28],'K',5).path('M'+(x-26*m)+','+(y-62)+' Q'+(x-22*m)+','+(y-22)+' '+(x+22*m)+','+(y-24)+' Z','K',3,{f:'#dfe6f1'}).l([x-2*m,y-43,x+12*m,y-62],'K',3)}
 if(i<3){d.a(1);earth(d,290,1000,620,-26,26);sat(290,80,1);dish(100,412,1);dish(480,412,-1);d.t(100,458,'sending station|பரப்பும் நிலையம்','K',17).t(474,458,'receiving station|ஏற்கும் நிலையம்','K',17);var up=i===0||i===1,dn=i===0||i===2;if(up){d.a(1);for(k=0;k<3;k++)pho(d,118,346,262,108,(f.c*.4+k/3)%1,B,56,14,7)}if(dn){d.a(i===0?1:3,i===0?1:0);for(k=0;k<3;k++)pho(d,318,108,462,346,(f.c*.4+k/3+.15)%1,R,56,14,7)}
  if(i===1){d.a(2);d.t(110,206,'uplink|மேலிணைப்பு',B,23).t(110,236,'6 GHz|6 GHz',B,22)}if(i===2){d.a(3);d.c(290,80,34+5*S(f.c*5),'none',O,3.4).t(290,150,'amplified|பெருக்கப்படுகிறது',O,19);d.a(3,1);d.t(474,206,'downlink|கீழிணைப்பு',R,23).t(474,236,'4 GHz|4 GHz',R,22)}return}
 d.a(4);sat(100,70,.62);d.path('M190,70 a24,24 0 0 1 44,-14 a28,28 0 0 1 52,10 a20,20 0 0 1 4,40 h-96 a18,18 0 0 1 -4,-36 Z','K',2.6,{f:'#dfe6f1'});for(k=0;k<5;k++){var z=(f.c*.9+k*.2)%1;d.l([200+k*18,112+z*26,197+k*18,122+z*26],B,3)}d.t(440,90,'weather|வானிலை',G,24);
 d.a(4,2);sat(100,214,.62);d.r(200,186,92,60,'#222b3a','K',3,6).r(208,194,76,44,'#bfe0ff',null,0,2);d.path('M238,204 l22,12 -22,12 Z',null,0,{f:R}).l([232,246,224,258],'K',3).l([260,246,268,258],'K',3);for(k=0;k<2;k++)pho(d,136,214,196,214,(f.c*.7+k/2)%1,P,26,10,5);d.t(440,226,'communication|தகவல்தொடர்பு',B,24);
 d.a(4,3);sat(100,356,.62);d.path('M190,376 h110 l-18,30 h-74 Z','K',2.6,{f:'#cfe0fb'}).l([246,376,246,340],'K',3).path('M180,412 q15,-10 30,0 t30,0 t30,0 t30,0',B,3);d.path('M246,300 a17,17 0 0 1 17,17 q0,10 -17,28 q-17,-18 -17,-28 a17,17 0 0 1 17,-17 Z',R,2,{f:'#f08a80'}).c(246,317,6,'#fff');d.t(440,368,'navigation|வழிநடத்தல்',O,24)}});
})();
