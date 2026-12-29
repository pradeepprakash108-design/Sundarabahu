/* Revision notes, 3 marks, Differences. One question = FM.q(id,{h:[names of the two columns],...}); how to write: books-src/README.md */
(function(){var r=String.raw,B='#1d4ed8',G='#0a7050',R='#c2261b',O='#c2620a',P='#7c3aed',M='#6b7a90',K='#14233b';
/* the two names on top, a dashed line between the two halves */
function two(d,a,b){return d.a(1,0,-9).t(145,28,a,B,22).t(435,28,b,G,22).l([290,10,290,470],'#c3ccd9',2,{d:1})}
function frac(d,x,y,lead,num,den,c,w){return d.m(x-w/2-8,y+8,lead,c,25,'end').m(x,y-9,num,c,24).l([x-w/2,y,x+w/2,y],c,2.4).m(x,y+26,den,c,24)}
function lens(d,x,y,h,w,c){return d.path('M'+x+','+(y-h)+' Q'+(x+w)+','+y+' '+x+','+(y+h)+' Q'+(x-w)+','+y+' '+x+','+(y-h)+' Z',c||'#2e7bbf',2.4,{f:'#cfe4f7'})}
function hollow(d,x,y,h,w){return d.path('M'+(x-w)+','+(y-h)+' H'+(x+w)+' Q'+(x+1)+','+y+' '+(x+w)+','+(y+h)+' H'+(x-w)+' Q'+(x-1)+','+y+' '+(x-w)+','+(y-h)+' Z','#2e7bbf',2.4,{f:'#cfe4f7'})}
function wave(d,x1,y1,x2,y2,c){var L=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1),p=[],i,u,v;for(i=0;i<=40;i++){u=(L-12)*i/40;v=Math.sin(i/40*Math.PI*6)*5.5;p.push(x1+u*Math.cos(a)-v*Math.sin(a),y1+u*Math.sin(a)+v*Math.cos(a))}return d.l(p,c,2.8).hd(x2-Math.cos(a)*6,y2-Math.sin(a)*6,a*180/Math.PI,c,9)}
function hole(d,x,y,s){return d.c(x,y,s||7,'W',R,2.8)}
function el(d,x,y,s){return d.c(x,y,s||7,B)}

FM.q('r16-q1',{u:1,h:[['Coulomb force','Gravitational force'],['கூலூம் விசை','ஈர்ப்பு விசை']],t:['Coulomb force and gravitational force','கூலூம் விசை, ஈர்ப்பு விசை'],q:['Distinguish between Coulomb force and gravitational force.','கூலூம் விசை மற்றும் ஈர்ப்பு விசையை வேறுபடுத்துக.'],
s:r`# Acts between | எவற்றுக்கு இடையே
~ Charges feel the Coulomb force. Masses feel the gravitational force. | மின்துகள்களுக்கு இடையே கூலூம் விசை. நிறைகளுக்கு இடையே ஈர்ப்பு விசை.
& It acts between two charges. || It acts between two masses. | இரு மின்துகள்களுக்கு இடையே செயல்படும். || இரு நிறைகளுக்கு இடையே செயல்படும்.
# Nature | இயல்பு
~ Unlike charges attract. Like charges repel. Masses never repel. | வேறின மின்துகள்கள் கவரும். ஓரின மின்துகள்கள் விலக்கும். நிறைகள் ஒருபோதும் விலக்குவதில்லை.
& It can be attractive or repulsive. || It is always attractive. | கவரும் விசையாகவோ விலக்கு விசையாகவோ இருக்கும். || எப்போதும் கவரும் விசை.
# Strength | விசையின் மதிப்பு
~ $k$ is very much greater than $G$. | $k$ இன் மதிப்பு $G$ ஐ விட மிகவும் அதிகம்.
& It is greater for small objects. $k = 9 × 10^9$ $"N m"^2" C"^{-2}$ || It is smaller for small objects. $G = 6.67 × 10^{-11}$ $"N m"^2" kg"^{-2}$ | சிறிய பொருள்களுக்கு மிக அதிகம். $k = 9 × 10^9$ $"N m"^2" C"^{-2}$ || சிறிய பொருள்களுக்கு மிகக் குறைவு. $G = 6.67 × 10^{-11}$ $"N m"^2" kg"^{-2}$
# Medium | ஊடகம்
~ Put both in water: the Coulomb force becomes less, the gravitational force does not change. | நீரில் வைத்தால் கூலூம் விசை குறையும்; ஈர்ப்பு விசை மாறாது.
& It depends on the medium. || It does not depend on the medium. | ஊடகத்தின் தன்மையைச் சார்ந்தது. || ஊடகத்தைச் சார்ந்ததல்ல.`,
d:function(d){two(d,'Coulomb force|கூலூம் விசை','Gravitational force|ஈர்ப்பு விசை');
 d.a(1,1).q(62,84,'+',19).q(228,84,'-',19).m(62,128,'q_1',R,23).m(228,128,'q_2',B,23);
 d.a(1,2).c(352,84,21,'#8793a6',K,2.4).c(518,84,21,'#8793a6',K,2.4).m(352,130,'m_1',K,23).m(518,130,'m_2',K,23);
 d.a(2,1).v(86,84,132,84,P,5).v(204,84,158,84,P,5).t(145,126,'attract|கவரும்',P,19).a(2,1,.8).q(112,176,'+',19).q(178,176,'+',19).v(88,176,38,176,O,5).v(202,176,252,176,O,5).t(145,220,'repel|விலக்கும்',O,19);
 d.a(2,2).v(378,84,424,84,P,5).v(492,84,446,84,P,5).t(435,126,'attract|கவரும்',P,19).a(2,2,.8).t(435,182,'no repulsion|விலக்கு விசை இல்லை',M,19);
 d.a(3,1);frac(d,166,276,'F = k','q_1 q_2','r^2',B,66);d.t(145,336,'greater|அதிகம்',B,19);
 d.a(3,2);frac(d,460,276,'F = G','m_1 m_2','r^2',G,74);d.t(435,336,'smaller|குறைவு',G,19);
 d.a(4,1).r(22,358,246,106,'#dbeefc','#7fb4dc',2.4,6).q(62,396,'+',16).q(228,396,'-',16).v(82,396,106,396,P,4).v(208,396,184,396,P,4).t(145,446,'in water: less force|நீரில்: விசை குறையும்',K,17);
 d.a(4,2).r(312,358,246,106,'#dbeefc','#7fb4dc',2.4,6).c(352,396,17,'#8793a6',K,2.4).c(518,396,17,'#8793a6',K,2.4).v(373,396,424,396,P,5).v(497,396,446,396,P,5).t(435,446,'in water: same force|நீரில்: விசை மாறாது',K,17)}});

FM.q('r16-q2',{u:7,h:[['Fresnel diffraction','Fraunhofer diffraction'],['ப்ரெனல் விளிம்பு விளைவு','ப்ரானோஃபர் விளிம்பு விளைவு']],t:['Fresnel and Fraunhofer diffraction','ப்ரெனல், ப்ரானோஃபர் விளிம்பு விளைவு'],q:['Distinguish between Fresnel diffraction and Fraunhofer diffraction.','ப்ரெனல் மற்றும் ப்ரானோஃபர் விளிம்பு விளைவுகளை வேறுபடுத்துக.'],
s:r`# Wavefront | அலைமுகப்பு
~ S is the source of light. The curved and straight lines are wavefronts. | S என்பது ஒளிமூலம். வளைந்த, நேரான கோடுகள் அலைமுகப்புகள்.
& Spherical or cylindrical wavefront undergoes diffraction. || Plane wavefront undergoes diffraction. | கோளக (அல்லது) உருளை வடிவ அலைமுகப்பு விளிம்பு விளைவிற்கு உட்படும். || சமதள அலைமுகப்பு விளிம்பு விளைவிற்கு உட்படும்.
# Source of light | ஒளிமூலம்
~ Light from a very far source comes as parallel rays. | மிகத் தொலைவில் உள்ள மூலத்திலிருந்து ஒளி இணைக்கதிர்களாக வரும்.
& The source is at a finite distance. || The source is at infinity. | ஒளிமூலம் வரம்புக்குட்பட்ட தொலைவில் இருக்கும். || ஒளிமூலம் ஈறிலாத் தொலைவில் இருக்கும்.
# Lens | லென்ஸ்
~ In the laboratory, the first lens makes the rays parallel. The second lens brings them to the screen. | ஆய்வகத்தில் முதல் லென்ஸ் கதிர்களை இணையாக்கும். இரண்டாவது லென்ஸ் அவற்றைத் திரையில் குவிக்கும்.
& Convex lenses are not needed. || Convex lenses are used in the laboratory. | குவிலென்ஸ்கள் தேவையில்லை. || ஆய்வகத்தில் குவிலென்ஸ்கள் பயன்படுத்தப்படும்.
# Observation | உற்று நோக்கல்
& Difficult to observe and analyse. || Easy to observe and analyse. | உற்று நோக்கல் மற்றும் ஆய்வு செய்வது கடினம். || உற்று நோக்கல் மற்றும் ஆய்வு செய்வது எளிது.`,
d:function(d){var i,x=300,s=530,y=126,Y=366;
 function set(y,n,c){d.a(1,0,-9).t(20,y-94,n,c,22,'start').l([x,y-76,x,y-22],K,8).l([x,y+22,x,y+76],K,8).l([s,y-76,s,y+76],K,8).t(x,y+100,'slit|பிளவு',K,17).t(s,y+100,'screen|திரை',K,17)}
 set(y,'Fresnel|ப்ரெனல்',B);set(Y,'Fraunhofer|ப்ரானோஃபர்',G);d.l([10,242,570,242],'#c3ccd9',2,{d:1});
 d.a(1,1).c(38,y,7,O).m(38,y-14,'S',O,24);for(i=0;i<5;i++)d.l([38,y,x,y-18+i*9],'#e2574c',1.8);[60,110,160,210].forEach(function(q){d.arc(38,y,q,-24+q*.05,24-q*.05,B,3)});for(i=0;i<5;i++)d.a(1,1,.9).l([x,y-18+i*9,s-4,y-44],'#e2574c',1.8);d.c(s-4,y-44,5,R).m(s+22,y-38,'P',K,22);
 d.a(1,2);for(i=0;i<5;i++)d.l([150,Y-18+i*9,x,Y-18+i*9],'#e2574c',1.8);[190,215,240,265].forEach(function(q){d.l([q,Y-34,q,Y+34],G,3)});
 d.a(2,1).dm(38,y+64,x-8,y+64,'','M').t(168,y+86,'finite distance|வரம்புக்குட்பட்ட தொலைவு',K,16);
 d.a(2,2).z(3,2);for(i=0;i<5;i++)d.l([14,Y-18+i*9,150,Y-18+i*9],'#e2574c',1.8);d.hd(80,Y-18,0,'#e2574c',9).hd(80,Y+18,0,'#e2574c',9);d.a(2,2).z(3,2).t(92,Y+62,'source at infinity/(very far)|மூலம் ஈறிலாத்/தொலைவில்',K,16);
 d.a(3,1).t(415,y+58,'no lens|லென்ஸ் இல்லை',B,18);
 d.a(3,2);for(i=0;i<5;i++)d.l([38,Y,130,Y-18+i*9,150,Y-18+i*9],'#e2574c',1.8);d.c(38,Y,7,O).m(38,Y-14,'S',O,24);lens(d,130,Y,44,17);d.a(3,2,.8);for(i=0;i<5;i++)d.l([x,Y-18+i*9,420,Y-36+i*9,s-4,Y-44],'#e2574c',1.8);lens(d,420,Y-14,48,17).c(s-4,Y-44,5,R).m(s+22,Y-38,'P',K,22).t(130,Y+72,'convex lens|குவிலென்ஸ்',G,16).t(420,Y+72,'convex lens|குவிலென்ஸ்',G,16);
 d.a(4,1).t(415,y-82,'difficult|கடினம்',O,19);d.a(4,2).t(415,Y-82,'easy|எளிது',G,19)}});

FM.q('r16-q3',{u:2,h:[['Drift velocity','Mobility'],['இழுப்புத் திசைவேகம்','இயக்க எண்']],t:['Drift velocity and mobility','இழுப்புத் திசைவேகம், இயக்க எண்'],q:['Distinguish between drift velocity and mobility.','இழுப்புத் திசைவேகம் மற்றும் இயக்க எண்ணை வேறுபடுத்துக.'],c:{E:P},
s:r`# Meaning | வரையறை
~ In a field $\v{E}$, the electrons move slowly in the opposite direction. | $\v{E}$ மின்புலத்தில் எலக்ட்ரான்கள் எதிர்த்திசையில் மெதுவாக நகரும்.
& Average velocity of the electrons in a conductor when it is in an electric field. || Magnitude of the drift velocity for unit electric field. | மின்புலத்தில் உள்ள கடத்தியில் எலக்ட்ரான்கள் பெறும் சராசரித் திசைவேகம். || ஓரலகு மின்புலத்தினால் ஏற்படும் இழுப்புத் திசைவேகத்தின் எண்மதிப்பு.
# Formula | சமன்பாடு
~ The slope of the straight line gives the mobility $μ$. | நேர்க்கோட்டின் சாய்வு இயக்க எண் $μ$ ஐத் தரும்.
& $\v{v}_d$ = $-⟨eτ¦m⟩ \v{E}$ || $μ$ = $⟨v_d¦E⟩$ = $⟨eτ¦m⟩$
# SI unit | SI அலகு
& m s$^{-1}$ || m$^2$ V$^{-1}$ s$^{-1}$`,
d:function(d,f){var i,x,c=f.c;
 d.a(1,0,-9).t(20,28,'Drift velocity|இழுப்புத் திசைவேகம்',B,22,'start').t(20,246,'Mobility|இயக்க எண்',G,22,'start').l([10,218,570,218],'#c3ccd9',2,{d:1});
 d.a(1,0,-9).r(50,82,480,74,'#fbead3','#c98a4b',3,14);
 d.a(1,1).v(210,58,370,58,P,5).m(396,66,r`\v{E}`,P,27);
 for(i=0;i<6;i++){x=498-((i*63+c*26+12)%378);d.a(1,1,.2+i*.12).v(x-13,119+(i%2?14:-14),x-42,119+(i%2?14:-14),B,3).q(x,119+(i%2?14:-14),'-',11)}
 d.a(1,1,1).v(345,182,225,182,B,5).m(196,190,r`\v{v}_d`,B,27);
 d.a(1,2).ax(130,440,320,160,'E','v_d').a(1,2,.6).l([130,440,410,300],G,5);
 d.a(2,2).l([330,340,330,440],M,2,{d:1}).l([130,340,330,340],M,2,{d:1}).c(330,340,6,G);frac(d,520,330,'μ =','v_d','E',G,34);d.t(505,384,'(slope)|(சாய்வு)',G,18);
 d.a(3,1).t(108,340,'m s^{-1}',B,17,'end');d.a(3,2).t(330,466,'V m^{-1}',P,17)}});

function strip(id,fn,x0,x1){for(var s='<defs><linearGradient id="'+id+'">',i=0;i<=80;i++)s+='<stop offset="'+(i/80).toFixed(4)+'" stop-color="#ffd23f" stop-opacity="'+Math.min(1,fn(x0+(x1-x0)*i/80)).toFixed(3)+'"/>';return s+'</linearGradient></defs>'}
function I1(x){return Math.pow(Math.cos(Math.PI*(x-145)/34),2)}
function I2(x){var a=Math.PI*(x-435)/40;return Math.abs(a)<1e-6?1:Math.pow(Math.sin(a)/a,2)}
var g1=strip('fr1',I1,26,264),g2=strip('fr2',function(x){return Math.pow(I2(x),.5)},316,554);
FM.q('r16-q4',{u:7,h:[['Interference','Diffraction'],['குறுக்கீட்டு விளைவு','விளிம்பு விளைவு']],t:['Interference and diffraction','குறுக்கீட்டு விளைவு, விளிம்பு விளைவு'],q:['Distinguish between interference and diffraction.','குறுக்கீட்டு விளைவு மற்றும் விளிம்பு விளைவை வேறுபடுத்துக.'],
s:r`# What happens | என்ன நிகழ்கிறது
~ Interference: two waves meet. Diffraction: one wave bends at the edges. | குறுக்கீடு: இரு அலைகள் சந்திக்கும். விளிம்பு விளைவு: ஓர் அலை விளிம்பில் வளையும்.
& Two light waves superpose. || Light bends at the edges of an obstacle. | இரு ஒளி அலைகள் மேற்பொருந்தும். || தடையின் விளிம்பில் ஒளி வளைந்து செல்லும்.
# Width of the fringes | வரிகளின் அகலம்
& Bright and dark fringes are equally spaced. || The central bright fringe is double the size of the other fringes. | பொலிவு மற்றும் கருமை வரிகள் ஒரே அகலம் கொண்டவை. || மற்ற வரிகளை விட மைய வரியின் அகலம் இரு மடங்கு.
# Intensity | ஒளிச்செறிவு
~ The curve shows how bright each fringe is. | ஒவ்வொரு வரியும் எவ்வளவு பொலிவானது என்பதை வளைகோடு காட்டும்.
& All bright fringes have equal intensity. || Intensity falls rapidly for higher order fringes. | எல்லாப் பொலிவு வரிகளும் கிட்டத்தட்ட ஒரே ஒளிச்செறிவு கொண்டவை. || உயர் வரிசை வரிகளின் ஒளிச்செறிவு வேகமாகக் குறையும்.
# Number of fringes | வரிகளின் எண்ணிக்கை
& Large number of fringes. || Less number of fringes. | ஒளி வரிகளின் எண்ணிக்கை அதிகம். || ஒளி வரிகளின் எண்ணிக்கை குறைவு.`,
d:function(d){two(d,'Interference|குறுக்கீட்டு விளைவு','Diffraction|விளிம்பு விளைவு');
 function inc(x,k){d.a(1,k);[56,70,84].forEach(function(y){d.l([x-55,y,x+55,y],O,2.6)})}
 function bow(x,q,a,c){d.arc(x,104,q,180+a,360-a,c,2.4)}
 inc(145,1);d.l([25,102,116,102],K,7).l([128,102,162,102],K,7).l([174,102,265,102],K,7).a(1,1,.6);[22,40,58,76].forEach(function(q){bow(122,q,18,B);bow(168,q,18,R)});
 inc(435,2);d.l([315,102,417,102],K,7).l([453,102,555,102],K,7).a(1,2,.6);[22,40,58,76].forEach(function(q){bow(435,q,12,G)});
 function show(k,j,x,g,id){d.a(k,j);if(d.g>0)d.x('<g opacity="'+Math.min(1,d.g*1.3).toFixed(2)+'">'+g+'<rect x="'+x+'" y="318" width="238" height="50" rx="4" fill="#1c1508"/><rect x="'+x+'" y="318" width="238" height="50" rx="4" fill="url(#'+id+')"/></g>')}
 show(2,1,26,g1,'fr1');d.a(2,1,.7);for(var i=-3;i<3;i++)d.l([145+i*34,376,145+i*34,390],K,2.2).l([179+i*34,376,179+i*34,390],K,2.2).l([145+i*34,383,179+i*34,383],K,2.2);d.t(145,414,'equal width|சம அகலம்',B,18);
 show(2,2,316,g2,'fr2');d.a(2,2,.7).l([395,376,395,390],K,2.2).l([475,376,475,390],K,2.2).l([395,383,475,383],K,3).l([515,376,515,390],K,2.2).l([355,376,355,390],K,2.2).l([475,383,515,383],K,2.2).l([355,383,395,383],K,2.2).m(435,414,'2x',G,22).m(376,414,'x',G,22).m(496,414,'x',G,22);
 d.a(3,1,0,1.4).l([20,300,270,300],M,2).cv(I1,26,264,function(x){return x},function(y){return 300-y*82},B,3,{k:140});
 d.a(3,2,0,1.4).l([310,300,560,300],M,2).cv(function(x){return Math.pow(I2(x),.72)},316,554,function(x){return x},function(y){return 300-y*82},G,3,{k:140});
 d.a(4,1).t(145,452,'many fringes|அதிக வரிகள்',B,20);d.a(4,2).t(435,452,'few fringes|குறைந்த வரிகள்',G,20)}});

FM.q('r16-q5',{u:10,h:[['Photodiode','Light emitting diode (LED)'],['ஒளி டையோடு','ஒளி உமிழ் டையோடு (LED)']],t:['Photodiode and LED','ஒளி டையோடு, ஒளி உமிழ் டையோடு'],q:['Distinguish between photodiode and light emitting diode (LED).','ஒளி டையோடு மற்றும் ஒளி உமிழ் டையோடை (LED) வேறுபடுத்துக.'],
s:r`# Function | செயல்பாடு
~ One takes in light. The other gives out light. | ஒன்று ஒளியைப் பெறும். மற்றொன்று ஒளியைத் தரும்.
& It converts light into an electric signal. || It converts electrical energy into light. | ஒளியியல் சைகையை மின் சைகையாக மாற்றும். || மின்னாற்றலை ஒளி ஆற்றலாக மாற்றும்.
# Biasing | சார்பு
~ Look at the cell. Reverse bias: + is joined to n. Forward bias: + is joined to p. | மின்கலத்தைக் காண்க. பின்னோக்குச் சார்பு: + முனை n உடன். முன்னோக்குச் சார்பு: + முனை p உடன்.
& It works in reverse bias. || It works in forward bias. | பின்னோக்குச் சார்பில் செயல்படும். || முன்னோக்குச் சார்பில் செயல்படும்.
# Working | செயல்படும் விதம்
~ Blue dot: electron. Red ring: hole. | நீலப் புள்ளி: எலக்ட்ரான். சிவப்பு வளையம்: துளை.
& Light falls on the junction and makes electron–hole pairs. || Electrons and holes recombine and light comes out. | சந்தியில் ஒளி விழும்போது எலக்ட்ரான் – துளை இணைகள் உருவாகும். || எலக்ட்ரான்களும் துளைகளும் மறு இணைப்பு அடைந்து ஒளியைத் தரும்.
# Arrows in the symbol | குறியீட்டில் அம்புக்குறி
& Arrows point towards the diode. || Arrows point away from the diode. | அம்புக்குறிகள் டையோடை நோக்கி இருக்கும். || அம்புக்குறிகள் டையோடிலிருந்து வெளிநோக்கி இருக்கும்.`,
d:function(d,f){two(d,'Photodiode|ஒளி டையோடு','LED|ஒளி உமிழ் டையோடு');
 d.a(1,1).t(62,76,'light|ஒளி',O,20).v(96,70,140,70,K,4).t(200,76,'electric/signal|மின்/சைகை',B,20);
 d.a(1,2).t(364,76,'electric/energy|மின்/ஆற்றல்',B,20).v(414,70,458,70,K,4).t(502,76,'light|ஒளி',O,20);
 function jn(x,k,j){d.a(1,0,-9).r(x,150,98,74,'#fbd9d5',K,2.4).r(x+98,150,98,74,'#d6e3fc',K,2.4).r(x+82,150,32,74,'#f1f3f7',M,1.6).m(x+18,175,'p',R,24).m(x+180,175,'n',B,24)}
 jn(47);jn(337);
 function bat(x,k,j,deg,s,c){d.a(k,j).l([x,187,x-22,187,x-22,266,x+218,266,x+218,187,x+196,187],K,3).ce(x+98,266,deg).t(x+98+(deg?-28:28),252,'+',R,22).t(x+98+(deg?28:-28),252,'−',B,22).t(x+98,310,s,c,18)}
 bat(47,2,1,0,'reverse bias|பின்னோக்குச் சார்பு',B);bat(337,2,2,180,'forward bias|முன்னோக்குச் சார்பு',G);
 var s=(f.c*.34+.62)%1,i;
 d.a(3,1);wave(d,92,104,138,158,O);wave(d,118,100,160,152,O);d.a(3,1,.6);[[170,0],[200,.45]].forEach(function(q){var u=(s+q[1])%1;d.dim(u>.9?(1-u)*10:1);el(d,145+u*82,q[0]+18);d.op=1;d.dim(u>.9?(1-u)*10:1);hole(d,145-u*82,q[0]+18);d.op=1});
 d.a(3,2);[[170,.1],[200,.55]].forEach(function(q){var u=(s+q[1])%1;if(u<.92){el(d,435+(1-u)*78+4,q[0]+18);hole(d,435-(1-u)*78-4,q[0]+18)}else d.c(435,q[0]+18,13,'#ffe27a')});d.a(3,2,.7);wave(d,420,148,376,102,O);wave(d,448,146,416,96,O);
 function sym(x,k,j,out){d.a(k,j).l([x-88,412,x-26,412],K,3).l([x+26,412,x+88,412],K,3).path('M'+(x-26)+',384 L'+(x+26)+',412 L'+(x-26)+',440 Z',K,3,{f:'#ffe2b8'}).l([x+26,382,x+26,442],K,4.4).m(x-98,404,'p',R,23).m(x+98,404,'n',B,23);
  [[-14,372],[14,376]].forEach(function(q){var a=[x+q[0]+30,q[1]-32],b=[x+q[0]+4,q[1]+4];if(out)d.v(b[0],b[1],a[0],a[1],O,3.6);else d.v(a[0],a[1],b[0],b[1],O,3.6)})}
 sym(145,4,1,0);sym(435,4,2,1)}});

FM.q('r16-q6',{u:10,h:[['Avalanche breakdown','Zener breakdown'],['சரிவு முறிவு','செனார் முறிவு']],t:['Avalanche and Zener breakdown','சரிவு முறிவு, செனார் முறிவு'],q:['Distinguish between avalanche breakdown and Zener breakdown.','சரிவு முறிவு மற்றும் செனார் முறிவை வேறுபடுத்துக.'],
s:r`# Doping | மாசூட்டல்
~ Dots show the impurity atoms in the p–n junction. | புள்ளிகள் p–n சந்தியில் உள்ள மாசு அணுக்களைக் காட்டும்.
& It occurs in a lightly doped junction. || It occurs in a heavily doped junction. | குறைந்த அளவு மாசூட்டப்பட்ட சந்தி. || அதிக அளவு மாசூட்டப்பட்ட சந்தி.
# Depletion region | இயக்கமில்லாப் பகுதி
& It is wide. || It is narrow ($< 10^{-6}" m"$). | அகலமானது. || மெல்லியது ($10^{-6}" m"$ க்கும் குறைவு).
# How it occurs | நிகழும் விதம்
~ Left: one electron makes many. Right: the strong field pulls the electron out of the bond. | இடது: ஓர் எலக்ட்ரான் பலவற்றை உருவாக்கும். வலது: வலிமையான மின்புலம் பிணைப்பை முறிக்கும்.
& Minority charge carriers gain speed, hit the atoms and break the covalent bonds. || A very strong electric field directly breaks the covalent bonds. | சிறுபான்மை மின்னூட்ட ஊர்திகள் முடுக்கப்பட்டு, அணுக்களுடன் மோதி, சகப்பிணைப்பை முறிக்கும். || வலிமையான மின்புலம் சகப்பிணைப்பை நேரடியாக முறிக்கும்.
# Reverse voltage | பின்னோக்கு மின்னழுத்தம்
& It needs a higher reverse voltage. || It usually occurs at a lower reverse voltage. | அதிக மின்னழுத்தத்தில் நிகழும். || பொதுவாகக் குறைந்த மின்னழுத்தத்தில் நிகழும்.`,
d:function(d,f){two(d,'Avalanche breakdown|சரிவு முறிவு','Zener breakdown|செனார் முறிவு');
 function jn(x,w,n,k){d.a(1,0,-9).r(x,54,120,72,'#fbd9d5',K,2.4).r(x+120,54,120,72,'#d6e3fc',K,2.4);d.a(2,k).r(x+120-w/2,54,w,72,'#f1f3f7',M,2);d.a(1,k);var i,j,q=n>9?[8,3]:[2,2];for(i=0;i<q[0];i++)for(j=0;j<q[1];j++){var a=x+120/q[0]*(i+.5),b=54+72/q[1]*(j+.5)+(i%2?3:-3);if(a-x>27||b>88)d.c(a,b,4.2,R);if(a-x<93||b>88)d.c(a+120,b,4.2,B)}
  d.a(2,k).dm(x+120-w/2,142,x+120+w/2,142,'',K);d.a(1,0,-9).m(x+14,80,'p',R,22).m(x+226,80,'n',B,22)}
 jn(25,116,6,1);jn(315,30,24,2);d.a(2,1).t(145,168,'wide|அகலம்',B,18);d.a(2,2).t(435,168,'narrow|மெல்லியது',G,18);
 d.a(3,1);var T=[[40,250],[92,250],[150,218],[150,282],[206,198],[206,236],[206,264],[206,302]],i;[[0,1],[1,2],[1,3],[2,4],[2,5],[3,6],[3,7]].forEach(function(q,k){d.a(3,1,.2+(k<1?0:k<3?.8:1.6)).v(T[q[0]][0]+11,T[q[0]][1],T[q[1]][0]-13,T[q[1]][1],M,2.6)});
 [1,2,3].forEach(function(k){d.a(3,1).c(T[k][0],T[k][1],14,'#f0c9a0','#a9683a',2.4)});d.a(3,1);el(d,T[0][0],T[0][1],8);d.a(3,1,2);for(i=4;i<8;i++)el(d,T[i][0]+4,T[i][1],8);d.a(3,1,2.2).t(145,332,'many electrons|பல எலக்ட்ரான்கள்',B,17);
 d.a(3,2);[196,300].forEach(function(y){d.v(545,y,330,y,P,4)});d.m(560,206,r`\v{E}`,P,25).c(388,250,20,'#f0c9a0','#a9683a',2.6).c(482,250,20,'#f0c9a0','#a9683a',2.6).t(388,257,'Si',K,17).t(482,257,'Si',K,17).l([410,243,460,243],K,2.4).l([410,257,460,257],K,2.4);el(d,424,250,6);d.a(3,2,1).l([428,232,442,268],R,4).l([442,232,428,268],R,4);d.a(3,2,1.3);el(d,470+44,276,8);d.v(446,262,502,275,B,2.6);d.t(435,332,'bond breaks|பிணைப்பு முறியும்',G,17);
 function iv(x,k,v,s,c){d.a(4,k).v(x+110,366,x-108,366,K,2.6).v(x+110,356,x+110,464,K,2.6).m(x-112,392,'V',K,21).m(x+92,460,'I',K,21).a(4,k,.5).l([x+110,370,v+8,372,v+2,378,v,396,v-3,460],c,4.6).t(x+(k===1?16:-10),428,s,c,17)}
 iv(145,1,72,'at higher/voltage|அதிக/மின்னழுத்தத்தில்',B);iv(435,2,506,'at lower/voltage|குறைந்த/மின்னழுத்தத்தில்',G)}});

FM.q('r16-q7',{u:7,h:[['Short-sightedness (myopia)','Long-sightedness (hypermetropia)'],['கிட்டப்பார்வை','தூரப்பார்வை']],t:['Short-sightedness and long-sightedness','கிட்டப்பார்வை, தூரப்பார்வை'],q:['Distinguish between short-sightedness (myopia) and long-sightedness (hypermetropia).','கிட்டப்பார்வை மற்றும் தூரப்பார்வையை வேறுபடுத்துக.'],
s:r`# Difficulty | குறைபாடு
~ Short sight: only near objects are clear. Long sight: only far objects are clear. | கிட்டப்பார்வை: அருகில் உள்ளவை மட்டும் தெளிவு. தூரப்பார்வை: தொலைவில் உள்ளவை மட்டும் தெளிவு.
& Distant objects are not seen clearly. || Nearby objects are not seen clearly. | தொலைவில் உள்ள பொருள்கள் தெளிவாகத் தெரியாது. || அருகில் உள்ள பொருள்கள் தெளிவாகத் தெரியாது.
# Cause | காரணம்
& Focal length of the eye lens is short, or the eyeball is larger than usual. || Focal length of the eye lens is long, or the eyeball is shorter than usual. | விழிலென்சின் குவியத்தூரம் குறைவு (அல்லது) விழிக்கோளம் பெரிது. || விழிலென்சின் குவியத்தூரம் அதிகம் (அல்லது) விழிக்கோளம் சுருங்கி இருக்கும்.
# Where the rays meet | கதிர்கள் குவியும் இடம்
~ For clear sight, the rays must meet on the retina. | தெளிவாகக் காண, கதிர்கள் விழித்திரையில் குவிய வேண்டும்.
& In front of the retina. || Behind the retina. | விழித்திரைக்கு முன்பே குவியும். || விழித்திரைக்குப் பின்புறம் குவியும்.
# Correction | சரிசெய்தல்
~ With the correct lens, the rays meet on the retina. | சரியான லென்சு இருந்தால் கதிர்கள் விழித்திரையில் குவியும்.
& Concave lens is used. || Convex lens is used. | குழிலென்சு பயன்படும். || குவிலென்சு பயன்படும்.`,
d:function(d){two(d,'Myopia|கிட்டப்பார்வை','Hypermetropia|தூரப்பார்வை');var y=136,Y=368,c='#e2574c';
 function eye(x,y,r){d.c(x,y,r,'W',K,3,1);d.arc(x,y,r-1,-42,42,'#a33a2c',6);lens(d,x-r+7,y,24,8)}
 function ray(p){d.l(p,c,2.4)}
 d.a(1,0,-9);eye(200,y,62);eye(482,y,50);
 d.a(1,1);[-17,17].forEach(function(q){ray([18,y+q,145,y+q]);d.hd(80,y+q,0,c,8)});d.t(72,y+50,'from a/far object|தொலைவில் உள்ள/பொருளிலிருந்து',K,16);
 d.a(1,2).c(318,y,6,O);[-17,17].forEach(function(q){ray([318,y,439,y+q]);d.hd(380,y+q*.52,q>0?8:-8,c,8)});d.t(352,y+50,'near/object|அருகில்/உள்ள பொருள்',K,16);
 d.a(2,1).dm(140,y+80,260,y+80,'',B).t(200,y+104,'large eyeball|விட்டம் அதிகம்',B,16);d.a(2,2).dm(433,y+80,531,y+80,'',G).t(482,y+104,'short eyeball|விட்டம் குறைவு',G,16);
 d.a(3,1);[-17,17].forEach(function(q){ray([145,y+q,216,y,259,y-q*.6])});d.a(3,1,.6).c(216,y,6,B).l([216,y-8,216,y-36],B,2).t(206,y-41,'in front|முன்பே',B,15);
 d.a(3,2);[-17,17].forEach(function(q){ray([439,y+q,531,y+q*.3])});[-17,17].forEach(function(q){d.l([531,y+q*.3,562,y],c,2.2,{d:1})});d.a(3,2,.6).c(562,y,6,G).t(556,y-22,'behind|பின்',G,15);
 d.a(4,1);eye(200,Y,62);[-17,17].forEach(function(q){ray([18,Y+q*.72,86,Y+q*.72,145,Y+q*1.05,261,Y]);d.hd(50,Y+q*.72,0,c,8)});hollow(d,86,Y,36,9);d.c(261,Y,6,B).t(100,Y+88,'concave lens|குழிலென்சு',B,18);
 d.a(4,2);eye(482,Y,50);[-17,17].forEach(function(q){ray([318,Y,394,Y+q*.95,439,Y+q*1.05,531,Y]);d.hd(358,Y+q*.5,q>0?11:-11,c,8)});d.c(318,Y,6,O);lens(d,394,Y,36,14);d.c(531,Y,6,G).t(400,Y+88,'convex lens|குவிலென்சு',G,18)}});

FM.q('r16-q8',{u:10,h:[['p-type semiconductor','n-type semiconductor'],['p-வகை குறைகடத்தி','n-வகை குறைகடத்தி']],t:['p-type and n-type semiconductors','p-வகை, n-வகை குறைகடத்திகள்'],q:['Distinguish between p-type and n-type semiconductors.','p-வகை மற்றும் n-வகை குறைகடத்திகளை வேறுபடுத்துக.'],
s:r`# Impurity added | சேர்க்கப்படும் மாசு
~ A few silicon atoms are replaced by the impurity atoms. | சில சிலிக்கான் அணுக்களுக்குப் பதிலாக மாசு அணுக்கள் சேர்க்கப்படும்.
& Trivalent atoms: boron, aluminium, gallium, indium. || Pentavalent atoms: phosphorus, arsenic, antimony. | மூன்று இணைதிறன் மாசு: போரான், அலுமினியம், கேலியம், இண்டியம். || ஐந்து இணைதிறன் மாசு: பாஸ்பரஸ், ஆர்சனிக், ஆண்டிமனி.
# Name of the impurity | மாசுவின் பெயர்
~ Boron needs one more electron. Phosphorus has one extra electron. | போரானுக்கு ஓர் எலக்ட்ரான் தேவை. பாஸ்பரஸில் ஓர் எலக்ட்ரான் கூடுதல்.
& Acceptor impurity: it accepts an electron. || Donor impurity: it donates an electron. | ஏற்பான் மாசு: எலக்ட்ரானை ஏற்கும். || கொடையாளி மாசு: எலக்ட்ரானை அளிக்கும்.
# Energy level | ஆற்றல் நிலை
~ The dotted line is the new energy level made by the impurity. | புள்ளிக் கோடு மாசுவினால் உருவான புதிய ஆற்றல் நிலை.
& Acceptor level is just above the valence band. || Donor level is just below the conduction band. | ஏற்பான் ஆற்றல் நிலை: இணைதிறன் பட்டைக்குச் சற்று மேலே. || கொடையாளி ஆற்றல் நிலை: கடத்துப் பட்டைக்குச் சற்றுக் கீழே.
# Charge carriers | மின்னூட்ட ஊர்திகள்
~ Blue dot: electron. Red ring: hole. | நீலப் புள்ளி: எலக்ட்ரான். சிவப்பு வளையம்: துளை.
& Majority: holes. Minority: electrons. || Majority: electrons. Minority: holes. | பெரும்பான்மை: துளைகள். சிறுபான்மை: எலக்ட்ரான்கள். || பெரும்பான்மை: எலக்ட்ரான்கள். சிறுபான்மை: துளைகள்.`,
d:function(d){two(d,'p-type|p-வகை','n-type|n-வகை');
 function lat(x,k,s,c,p){var X=[x-76,x,x+76],Y=[66,130,194],i,j;d.a(1,0,-9);
  for(i=0;i<3;i++)for(j=0;j<3;j++){if(i<2)d.l([X[i]+17,Y[j]-5,X[i+1]-17,Y[j]-5],M,1.8).l([X[i]+17,Y[j]+5,X[i+1]-17,Y[j]+5],M,1.8);if(j<2)d.l([X[i]-5,Y[j]+17,X[i]-5,Y[j+1]-17],M,1.8).l([X[i]+5,Y[j]+17,X[i]+5,Y[j+1]-17],M,1.8)}
  for(i=0;i<3;i++)for(j=0;j<3;j++){if(i<2){d.c(X[i]+38,Y[j]-5,4.5,B);if(!(p&&i===0&&j===1))d.c(X[i]+38,Y[j]+5,4.5,B)}if(j<2)d.c(X[i]-5,Y[j]+34,4.5,B).c(X[i]+5,Y[j]+34,4.5,B);if(i!==1||j!==1)d.c(X[i],Y[j],17,'#e6d3bd','#8a6a48',2).t(X[i],Y[j]+6,'Si',K,16)}
  d.c(x,130,17,'#e6d3bd','#8a6a48',2);d.a(1,k).c(x,130,21,c,K,2.4).t(x,137,s,'W',19)}
 lat(145,1,'B',O,1);lat(435,2,'P',P,0);
 d.a(2,1);hole(d,107,136,7);d.a(2,1,.5);hole(d,112,234,7);d.t(126,240,'hole|துளை',R,18,'start');
 d.a(2,2);el(d,474,163,8);d.a(2,2,.5);el(d,366,234,8);d.t(380,240,'free electron|கட்டுறா எலக்ட்ரான்',B,18,'start');
 function band(x,k,y,s,c){d.a(3,k).r(x-112,276,224,34,'#d6e3fc',B,2).r(x-112,414,224,34,'#d9e2ea',M,2).t(x,268,'conduction band|கடத்துப் பட்டை',K,16).t(x,467,'valence band|இணைதிறன் பட்டை',K,16).a(3,k,.4).l([x-112,y,x+112,y],c,3.4,{d:1}).t(x,y+(y>360?-10:24),s,c,17)}
 band(145,1,397,'acceptor level|ஏற்பான் ஆற்றல் நிலை',O);band(435,2,327,'donor level|கொடையாளி ஆற்றல் நிலை',P);
 d.a(4,1);[0,1,2,3,4,5,6].forEach(function(i){hole(d,55+i*30,431,7)});el(d,145,293,7);
 d.a(4,2);[0,1,2,3,4,5,6].forEach(function(i){el(d,345+i*30,293,7)});hole(d,435,431,7)}});

function hexa(n,s){var a=[],q,r;for(q=-n;q<=n;q++)for(r=-n;r<=n;r++)if(Math.abs(q+r)<=n)a.push([s*(q+r/2),s*r*.866,Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))===n]);return a}
var H1=hexa(1,30),H2=hexa(4,16);
FM.q('r16-q9',{u:11,h:[['Nano solid','Bulk solid'],['நானோ திண்மம்','பேரளவு திண்மம்']],t:['Nano solid and bulk solid','நானோ திண்மம், பேரளவு திண்மம்'],q:['Distinguish between nano solid and bulk solid.','நானோ திண்மம் மற்றும் பேரளவு திண்மத்தை வேறுபடுத்துக.'],
s:r`# Particle size | துகளின் அளவு
~ A solid is made up of particles. 1 nm = $10^{-9}$ m. | திண்மங்கள் துகள்களால் ஆனவை. 1 nm = $10^{-9}$ m.
& Size of the particle is less than 100 nm. || Size of the particle is more than 100 nm. | துகளின் அளவு 100 nm ஐ விடக் குறைவு. || துகளின் அளவு 100 nm ஐ விட அதிகம்.
# Properties | பண்புகள்
~ Both may have the same chemical composition. Example: ZnO. | இரண்டும் ஒரே வேதியியல் கலவையாக இருக்கலாம். எ.கா: ZnO.
& Properties are very different from the bulk form. || It has the usual properties of the material. | பேரளவு வடிவை விட மிகவும் மாறுபட்ட பண்புகள் கொண்டது. || பொருளின் இயல்பான பண்புகள் கொண்டது.
# Special effects | சிறப்பு விளைவுகள்
~ Orange: atoms on the surface. Blue: atoms inside. | ஆரஞ்சு: மேற்பரப்பில் உள்ள அணுக்கள். நீலம்: உள்ளே உள்ள அணுக்கள்.
& Quantum confinement effects and surface effects are important. || These effects are not important. | குவாண்டம் வரையறை விளைவுகளும் மேற்பரப்பு விளைவுகளும் முக்கியமானவை. || இந்த விளைவுகள் முக்கியமானவை அல்ல.`,
d:function(d){two(d,'Nano solid|நானோ திண்மம்','Bulk solid|பேரளவு திண்மம்');var i,j;
 d.a(1,0,-9).r(60,48,170,144,'#f7f3e6',M,2.4,6).r(350,48,170,144,'#f7f3e6',M,2.4,6);
 d.a(1,1);for(j=0;j<7;j++)for(i=0;i<8;i++)if(!(j%2&&i===7))d.c(74+i*20.4+(j%2?10:0),61+j*19.6,8.4,'#9cc3f3','#2e62b0',1.6);d.t(145,222,'less than 100 nm|100 nm ஐ விடக் குறைவு',B,18);
 d.a(1,2);[[392,86,33],[466,84,34],[398,154,32],[470,152,30]].forEach(function(q){d.c(q[0],q[1],q[2],'#a9dcc4','#0a7050',2.4)});d.t(435,222,'more than 100 nm|100 nm ஐ விட அதிகம்',G,18);
 d.a(2,1).r(38,242,214,50,'#eef3fd',B,2.2,9).t(145,274,'ZnO: new properties|ZnO: மாறுபட்ட பண்புகள்',B,17);d.a(2,2).r(328,242,214,50,'#e8f6ef',G,2.2,9).t(435,274,'ZnO: usual properties|ZnO: இயல்பான பண்புகள்',G,17);
 d.a(3,1);H1.forEach(function(q){d.c(145+q[0],366+q[1],14,q[2]?'#f59a3c':'#4f8fe0',K,1.6)});d.t(145,462,'most atoms are/on the surface|பெரும்பாலான அணுக்கள்/மேற்பரப்பில்',O,16);
 d.a(3,2);H2.forEach(function(q){d.c(435+q[0],366+q[1],7.6,q[2]?'#f59a3c':'#4f8fe0',K,1)});d.t(435,462,'most atoms/are inside|பெரும்பாலான அணுக்கள்/உள்ளே',B,16)}});

FM.q('r16-q10',{u:1,h:[['Polar molecule','Non-polar molecule'],['மின்முனைவுள்ள மூலக்கூறு','மின்முனைவற்ற மூலக்கூறு']],t:['Polar and non-polar molecules','மின்முனைவுள்ள, மின்முனைவற்ற மூலக்கூறுகள்'],q:['Distinguish between polar and non-polar molecules.','மின்முனைவுள்ள மற்றும் மின்முனைவற்ற மூலக்கூறுகளை வேறுபடுத்துக.'],
s:r`# Centres of charge | மின்னூட்ட மையங்கள்
~ There is no external electric field now. | இப்போது புற மின்புலம் இல்லை.
& Centres of positive and negative charges are separated. || Centres of positive and negative charges coincide. | நேர், எதிர் மின்னூட்ட மையங்கள் பிரிந்து இருக்கும். || நேர், எதிர் மின்னூட்ட மையங்கள் ஒரே புள்ளியில் இருக்கும்.
# Permanent dipole moment | நிலைத்த இருமுனை திருப்புத்திறன்
~ The dipole moment $\v{p}$ points from the negative charge to the positive charge. | இருமுனை திருப்புத்திறன் $\v{p}$ இன் திசை: எதிர் மின்துகளிலிருந்து நேர் மின்துகளுக்கு.
& It has a permanent dipole moment. || It has no permanent dipole moment. | நிலைத்த இருமுனை திருப்புத்திறன் உண்டு. || நிலைத்த இருமுனை திருப்புத்திறன் இல்லை.
# In an electric field | புற மின்புலத்தில்
& The dipoles align along the field. || The centres separate and a dipole moment is induced. | இருமுனைகள் புலத்தின் திசையில் ஒருங்கமையும். || மையங்கள் பிரிந்து, இருமுனை திருப்புத்திறன் தூண்டப்படும்.
# Examples | எடுத்துக்காட்டுகள்
& $"H"_2"O"$, $"N"_2"O"$, $"HCl"$, $"NH"_3$ || $"H"_2$, $"O"_2$, $"CO"_2$`,
d:function(d){two(d,'Polar|மின்முனைவுள்ள','Non-polar|மின்முனைவற்ற');
 d.a(1,0,-9).path('M60,108 a85,46 0 1 0 170,0 a85,46 0 1 0 -170,0 Z',M,2.6,{f:'#eef1f6'}).path('M377,108 a58,50 0 1 0 116,0 a58,50 0 1 0 -116,0 Z',M,2.6,{f:'#eef1f6'});
 d.a(1,1).q(98,108,'-',17).q(192,108,'+',17);d.a(1,2).q(435,108,'+',22);d.a(1,2).path('M435,86 a22,22 0 0 0 0,44 Z',B,0,{f:B}).l([417,108,428,108],'#fff',4).l([441,108,453,108],'#fff',4).l([447,102,447,114],'#fff',4);
 d.a(2,1).v(100,176,190,176,P,5).m(214,184,r`\v{p}`,P,26);d.a(2,2).m(435,188,'p = 0',P,26);
 d.a(3,0,.3);[222,252,282,312].forEach(function(y){d.v(20,y,276,y,'#e3a9a3',2.4).v(306,y,562,y,'#e3a9a3',2.4)});d.m(30,344,r`\v{E}`,R,23).m(316,344,r`\v{E}`,R,23);
 d.a(3,1);[[84,238],[204,238],[84,296],[204,296]].forEach(function(q){d.path('M'+(q[0]-42)+','+q[1]+' a42,20 0 1 0 84,0 a42,20 0 1 0 -84,0 Z',M,2.2,{f:'#eef1f6'}).q(q[0]-22,q[1],'-',10).q(q[0]+22,q[1],'+',10)});
 d.a(3,2);[[374,238],[494,238],[374,296],[494,296]].forEach(function(q){d.path('M'+(q[0]-34)+','+q[1]+' a34,23 0 1 0 68,0 a34,23 0 1 0 -68,0 Z',M,2.2,{f:'#eef1f6'}).q(q[0]-11,q[1],'-',10).q(q[0]+11,q[1],'+',10)});
 d.a(4,1).c(145,384,24,'#e2574c',K,2).c(108,410,16,'#f5f7fa',K,2).c(182,410,16,'#f5f7fa',K,2).t(145,391,'O','W',20).t(108,416,'H',K,16).t(182,416,'H',K,16).t(145,456,'H_2O',B,22);
 d.a(4,2).l([385,390,485,390],K,7).c(435,390,20,'#4b5563',K,2).c(385,390,24,'#e2574c',K,2).c(485,390,24,'#e2574c',K,2).t(435,397,'C','W',19).t(385,397,'O','W',20).t(485,397,'O','W',20).t(435,456,'CO_2',G,22)}});
})();
