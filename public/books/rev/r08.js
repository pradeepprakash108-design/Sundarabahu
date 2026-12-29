/* Revision notes, 2 marks: What is ...? (part 1) */
(function(){var r=String.raw,k=RK,q=k.q,B=k.B,G=k.G,R=k.R,O=k.O,P=k.P,M=k.M,K=k.K;
function lev(d,x1,x2){d.a(1,0,-9);[[310,'n = 1','−13.6 eV'],[190,'n = 2','−3.4 eV'],[140,'n = 3','−1.51 eV'],[70,'n = ∞','0']].forEach(function(z){d.l([x1,z[0],x2,z[0]],z[0]===70?M:B,z[0]===70?3:4,z[0]===70?{d:1}:0).m(x1-14,z[0]+8,z[1],K,21,'end').m(x2+14,z[0]+8,z[2],K,21,'start')})}
q('r08-q1',9,'Ionisation energy|அயனியாக்க ஆற்றல்','What is ionisation energy?|அயனியாக்க ஆற்றல் என்றால் என்ன?',r`#D
~ Lift the electron from $n$ = 1 to $n$ = ∞: the electron is free. | எலக்ட்ரானை $n$ = 1 இலிருந்து $n$ = ∞ க்கு உயர்த்தினால், அது விடுபடும்.
The minimum energy required to remove an electron from an atom in the ground state is called ionisation energy. | அடிநிலையில் உள்ள அணுவிலிருந்து ஓர் எலக்ட்ரானை வெளியேற்றத் தேவைப்படும் சிறும ஆற்றல் அயனியாக்க ஆற்றல் எனப்படும்.
#V
For hydrogen atom: 13.6 eV | ஹைட்ரஜன் அணுவிற்கு: 13.6 eV`,function(d){lev(d,170,410);d.a(1,1,0,1.4).v(290,304,290,40,R,6);d.a(1,0,-9);k.el(d,290,310,10);d.a(1,1,1).t(350,240,'13.6 eV',R,22).t(290,26,'free electron|கட்டுறா எலக்ட்ரான்',B,18)});
q('r08-q2',9,'Ionisation potential|அயனியாக்க மின்னழுத்தம்','What is ionisation potential?|அயனியாக்க மின்னழுத்தம் என்றால் என்ன?',r`#D
~ Energy in eV and potential in V have the same number. | eV இல் ஆற்றலும் V இல் மின்னழுத்தமும் ஒரே எண்ணாக இருக்கும்.
Ionisation potential is defined as ionisation energy per unit charge. | ஓரலகு மின்னூட்டத்திற்கான அயனியாக்க ஆற்றல், அயனியாக்க மின்னழுத்தம் எனப்படும்.
! V_{ion} = ⟨1¦e⟩ E_{ion}
#V
For hydrogen atom: 13.6 V | ஹைட்ரஜன் அணுவிற்கு: 13.6 V`,function(d,f){d.a(1,0,-9).c(150,180,84,0,B,2.4,1).c(150,180,17,'#e2574c',K,2.4).m(150,187,'+','W',24);var a=f.c*1.4;k.el(d,150+84*Math.cos(a),180-84*Math.sin(a),10);d.a(1,1).l([330,110,330,250],B,8).l([520,110,520,250],R,8).t(330,96,'−',B,26).t(520,96,'+',R,26);var x=330+((f.c*90)%180);k.el(d,x,180,10);d.v(360,216,490,216,B,4).t(425,300,'13.6 V',R,28)});
q('r08-q3',1,'Electrostatic induction|நிலைமின் தூண்டல்','What is electrostatic induction?|நிலைமின் தூண்டல் என்றால் என்ன?',r`#D
~ The negative rod pushes the electrons of the sphere to the far side. | எதிர் மின்னூட்டத் தண்டு, கோளத்தின் எலக்ட்ரான்களை மறுபக்கம் தள்ளும்.
Charging a conductor without actual contact with a charged body is called electrostatic induction. | மின்னூட்டம் பெற்ற பொருளுடன் நேரடித் தொடர்பு இல்லாமல் ஒரு கடத்தியை மின்னேற்றம் செய்வது நிலைமின் தூண்டல் எனப்படும்.`,function(d){d.a(1,0,-9).r(30,150,210,50,'#cbdafb',B,3,24);[60,95,130,165,200].forEach(function(x){d.t(x,183,'−',B,26)});d.c(400,175,92,'#eef1f6',K,3.4).l([400,267,400,320],K,5).l([360,322,440,322],K,6);d.a(1,1);[[322,130],[312,175],[322,220],[346,96],[346,254]].forEach(function(p){d.t(p[0],p[1]+8,'+',R,26)});[[478,130],[488,175],[478,220],[454,96],[454,254]].forEach(function(p){d.t(p[0],p[1]+8,'−',B,26)});d.v(372,175,440,175,B,4).t(406,160,'e⁻',B,19).t(270,110,'no contact|தொடர்பு இல்லை',G,19)});
q('r08-q4',1,'Corona discharge (action of points)|ஒளிவட்ட மின்னிறக்கம் (கூர்முனைச் செயல்பாடு)','What is corona discharge (or) action of points?|ஒளிவட்ட மின்னிறக்கம் அல்லது கூர்முனைச் செயல்பாடு என்றால் என்ன?',r`#D
~ At a sharp point the charge density and the field are very high. The air near it is ionised. | கூர்முனையில் மின்னூட்ட அடர்த்தியும் மின்புலமும் மிக அதிகம். அருகில் உள்ள காற்று அயனியாகும்.
Leakage of electric charges from the sharp points on a charged conductor is known as action of points or corona discharge. | மின்னூட்டம் பெற்ற கடத்தியின் கூர்முனையிலிருந்து மின்துகள்கள் கசிவது, கூர்முனைச் செயல்பாடு அல்லது ஒளிவட்ட மின்னிறக்கம் எனப்படும்.
#E
Lightning arrester, Van de Graaff generator | மின்னல் கடத்தி, வான் டி கிராப் மின்னியற்றி`,function(d,f){d.a(1,0,-9).path('M120,100 a80,80 0 0 0 0,160 C230,260 300,200 400,180 C300,160 230,100 120,100 Z','#6d7b8f',3.4,{f:'#e4e8ef'});[[70,140],[52,180],[70,220],[120,120],[120,240],[200,134],[200,226],[330,176]].forEach(function(p){d.t(p[0],p[1]+8,'+',R,24)});d.t(372,186,'+++',R,22);d.a(1,1);for(var i=0;i<7;i++){var a=(i-3)*.26,u=((f.c*.5+i*.31)%1);d.q(412+u*130*Math.cos(a),180+u*130*Math.sin(a),'+',9)}d.t(480,300,'charges leak|மின்துகள்கள் கசியும்',R,19)});
q('r08-q5',3,'Magnetic hysteresis|காந்தத் தயக்கம்','What is hysteresis?|காந்தத் தயக்கம் என்றால் என்ன?',r`#D
~ $B$ always comes late after $H$. | $B$ எப்போதும் $H$ க்குப் பின்தங்கியே வரும்.
The phenomenon of lagging of magnetic induction $B$ behind the magnetising field $H$ is called hysteresis. | காந்தத்தூண்டல் $B$, காந்தமாக்கு புலம் $H$ க்குப் பின்தங்கும் நிகழ்வு காந்தத் தயக்கம் எனப்படும்.
#N
Hysteresis means "lagging behind". | தயக்கம் என்றால் "பின்தங்குதல்" என்று பொருள்.`,function(d){d.a(1,0,-9).v(50,180,540,180,K,2.8).v(290,340,290,20,K,2.8).m(536,212,'H',K,26).m(262,38,'B',K,26);d.a(1,1,0,1.8).path('M470,56 C360,62 300,84 290,112 C250,170 230,220 214,250 C196,284 160,302 110,304 C220,298 280,276 290,248 C330,190 350,140 366,110 C384,76 420,58 470,56',R,5).a(1,1,1).hd(262,152,122,R,12).hd(318,208,-58,R,12).c(290,112,7,B).c(290,248,7,B).c(236,180+22,0,B)});
q('r08-q6',1,'Electric dipole|மின் இருமுனை','What is an electric dipole? Give examples.|மின் இருமுனை என்றால் என்ன? எடுத்துக்காட்டுகள் தருக.',r`#D
~ Total charge of a dipole is zero. | இருமுனையின் மொத்த மின்னூட்டம் சுழி.
Two equal and opposite charges separated by a small distance constitute an electric dipole. | சிறிய இடைத்தொலைவில் பிரித்து வைக்கப்பட்ட இரு சமமான, வேறின மின்துகள்கள் ஒரு மின் இருமுனையை உருவாக்கும்.
#E
Water, ammonia, HCl, CO | நீர், அம்மோனியா, HCl, CO`,function(d){d.a(1,1).l([170,120,410,120],M,3).q(170,120,'-',32).q(410,120,'+',32).m(170,190,'−q',B,27).m(410,190,'+q',R,27).dm(170,54,410,54,'2a');d.a(2,1).c(290,262,30,'#e2574c',K,2.4).c(242,296,20,'#f5f7fa',K,2.4).c(338,296,20,'#f5f7fa',K,2.4).t(290,270,'O','W',22).t(242,302,'H',K,18).t(338,302,'H',K,18).t(440,290,'water H_2O|நீர் H_2O',K,20)});
q('r08-q7',5,'Displacement current|இடப்பெயர்ச்சி மின்னோட்டம்','What is displacement current?|இடப்பெயர்ச்சி மின்னோட்டம் என்றால் என்ன?',r`#D
~ No charge moves between the plates; only the electric field changes. | தட்டுகளுக்கிடையே மின்துகள் நகராது; மின்புலம் மட்டும் மாறும்.
The displacement current is the current which comes into play in the region in which the electric field (or electric flux) is changing with time. | எந்தப் பகுதியில் மின்புலம் (அல்லது மின்பாயம்) காலத்தைப் பொருத்து மாறுகிறதோ, அப்பகுதியில் உருவாகும் மின்னோட்டம் இடப்பெயர்ச்சி மின்னோட்டம் எனப்படும்.
#F
! I_d = ε_0 ⟨dΦ_E¦dt⟩`,function(d,f){d.a(1,0,-9);k.plates(d,210,70,160,180,4);d.l([20,160,206,160],K,5).l([378,160,560,160],K,5);var n=1+Math.floor((f.c*1.2)%4);d.a(1,1);[96,136,184,224].slice(0,4).forEach(function(y,i){d.v(224,y,360,y,P,i<n?4.6:2)});d.m(290,168,'I_d',P,30).m(290,50,r`\v{E}`,P,26).t(290,300,'changing electric field|மாறும் மின்புலம்',P,20).v(70,130,140,130,R,4).v(440,130,510,130,R,4).m(104,114,'I_c',R,24).m(474,114,'I_c',R,24)});
function reac(d,part,col){d.a(1,0,-9);k.cir(d,40,70,190,200,{t:part,b:'AC'})}
q('r08-q8',4,'Inductive reactance|மின்தூண்டல் மின்மறுப்பு','What is inductive reactance? Give its unit.|மின்தூண்டல் மின்மறுப்பு என்றால் என்ன? அதன் அலகைத் தருக.',r`#D
~ Higher frequency, more opposition. For DC ($f$ = 0) there is no opposition. | அதிர்வெண் அதிகமானால் தடையும் அதிகம். DC க்கு ($f$ = 0) தடை இல்லை.
The resistance offered by the inductor to alternating current is called inductive reactance $X_L$. | மாறுதிசை மின்னோட்டத்திற்கு மின்தூண்டி அளிக்கும் தடை, மின்தூண்டல் மின்மறுப்பு $X_L$ எனப்படும்.
! X_L = ωL = 2πf L
#U
ohm ($Ω$) | ஓம் ($Ω$)`,function(d){reac(d,'L:L');d.a(1,0,-9).ax(320,280,220,210,'f','X_L').a(1,1,0,1.2).l([320,280,510,100],O,5.4)});
q('r08-q9',4,'Capacitive reactance|மின்தேக்கி மின்மறுப்பு','What is capacitive reactance? Give its unit.|மின்தேக்கி மின்மறுப்பு என்றால் என்ன? அதன் அலகைத் தருக.',r`#D
~ Higher frequency, less opposition. For DC ($f$ = 0) the opposition is infinite. | அதிர்வெண் அதிகமானால் தடை குறையும். DC க்கு ($f$ = 0) தடை முடிவிலி.
The resistance offered by the capacitor to alternating current is called capacitive reactance $X_C$. | மாறுதிசை மின்னோட்டத்திற்கு மின்தேக்கி அளிக்கும் தடை, மின்தேக்கி மின்மறுப்பு $X_C$ எனப்படும்.
! X_C = ⟨1¦ωC⟩ = ⟨1¦2πf C⟩
#U
ohm ($Ω$) | ஓம் ($Ω$)`,function(d){reac(d,'C:C');d.a(1,0,-9).ax(320,280,220,210,'f','X_C').a(1,1,0,1.2).cv(function(x){return 1/x},.45,5,function(x){return 320+x*38},function(y){return 280-y*80},B,5.4)});
q('r08-q10',1,'Polar molecule|மின்முனைவுள்ள மூலக்கூறு','What is a polar molecule? Give examples.|மின்முனைவுள்ள மூலக்கூறு என்றால் என்ன? எடுத்துக்காட்டுகள் தருக.',r`#D
~ It is a small natural dipole. | இது இயற்கையான ஒரு சிறிய இருமுனை.
In a polar molecule, the centres of the positive and negative charges are separated even in the absence of an external electric field. So it has a permanent dipole moment. | புற மின்புலம் இல்லாத நிலையிலும் நேர், எதிர் மின்னூட்ட மையங்கள் பிரிந்திருக்கும் மூலக்கூறு, மின்முனைவுள்ள மூலக்கூறு. இது நிலைத்த இருமுனைத் திருப்புத்திறனைப் பெற்றிருக்கும்.
#E
$"H"_2"O"$, $"N"_2"O"$, $"HCl"$, $"NH"_3$`,function(d){d.a(1,1).path('M170,130 a120,66 0 1 0 240,0 a120,66 0 1 0 -240,0 Z',M,3,{f:'#eef1f6'}).q(220,130,'-',24).q(360,130,'+',24).v(220,226,360,226,P,6).m(290,258,r`\v{p}`,P,28);d.a(2,1).t(290,320,'H_2O, HCl, NH_3',B,24)});
q('r08-q11',5,'Fraunhofer lines|ப்ரானோஃபர் வரிகள்','What are Fraunhofer lines?|ப்ரானோஃபர் வரிகள் என்றால் என்ன?',r`#D
~ Each dark line shows an element in the Sun's atmosphere. | ஒவ்வொரு கருமை வரியும் சூரிய வளிமண்டலத்தில் உள்ள ஒரு தனிமத்தைக் காட்டும்.
The dark lines in the solar spectrum are known as Fraunhofer lines. | சூரிய நிறமாலையில் காணப்படும் கருமை நிற வரிகள் ப்ரானோஃபர் வரிகள் எனப்படும்.
They are used to identify the elements present in the Sun's atmosphere. | சூரியனின் வளிமண்டலத்தில் உள்ள தனிமங்களைக் கண்டறிய இவை பயன்படுகின்றன.`,function(d){d.a(1,0,-9);k.sun(d,290,70,38);d.v(290,128,290,168,'#f0a417',5);d.x('<defs><linearGradient id="spc"><stop offset="0" stop-color="#6b21c8"/><stop offset=".18" stop-color="#2446e0"/><stop offset=".36" stop-color="#19a3d8"/><stop offset=".5" stop-color="#22b14c"/><stop offset=".66" stop-color="#f7e017"/><stop offset=".8" stop-color="#f28c1a"/><stop offset="1" stop-color="#d42020"/></linearGradient></defs><rect x="50" y="184" width="480" height="96" fill="url(#spc)" stroke="#14233b" stroke-width="2.4"/>');d.a(1,1);[86,110,176,214,282,300,372,396,470,508].forEach(function(x,i){d.l([x,185,x,279],'#0b0b14',i%3?3.4:5.4)});d.t(290,322,'dark lines|கருமை வரிகள்',K,21)});
q('r08-q12',6,'Optical path|ஒளிப்பாதை','What is optical path? Give its equation.|ஒளிப்பாதை என்றால் என்ன? அதன் சமன்பாட்டைத் தருக.',r`#D
~ Light is slow in glass, so in the same time it goes farther in vacuum. | கண்ணாடியில் ஒளி மெதுவாகச் செல்லும்; அதே நேரத்தில் வெற்றிடத்தில் அதிகத் தொலைவு செல்லும்.
Optical path of a medium is the distance $d'$ light travels in vacuum in the same time it travels a distance $d$ in the medium. | ஓர் ஊடகத்தில் $d$ தொலைவைக் கடக்க ஒளி எடுத்துக்கொள்ளும் அதே நேரத்தில், வெற்றிடத்தில் ஒளி கடக்கும் தொலைவு $d'$, அவ்வூடகத்தின் ஒளிப்பாதை எனப்படும்.
#F
! d' = nd`,function(d){d.a(1,0,-9).t(20,40,'medium (n)|ஊடகம் (n)','#2e7bbf',20,'start').r(140,58,200,74,'#cfe4f7','#2e7bbf',2.6).t(20,196,'vacuum|வெற்றிடம்',M,20,'start').r(140,214,330,74,'#fafbfd',M,2,0);d.a(1,1);k.wave(d,146,95,336,95,R,9,9);k.wave(d,146,251,466,251,R,9,9);d.dm(140,154,340,154,'d').dm(140,316,470,316,"d′")});
q('r08-q13',6,'Refractive index|ஒளிவிலகல் எண்','What is refractive index?|ஒளிவிலகல் எண் என்றால் என்ன?',r`#D
~ Bigger $n$: light is slower and bends more. | $n$ அதிகமானால் ஒளி மெதுவாகச் செல்லும்; அதிகம் வளையும்.
Refractive index of a transparent medium is the ratio of the speed of light in vacuum (or air) to the speed of light in that medium. | வெற்றிடத்தில் (அல்லது காற்றில்) ஒளியின் வேகத்திற்கும், ஊடகத்தில் ஒளியின் வேகத்திற்கும் உள்ள தகவு, அவ்வூடகத்தின் ஒளிவிலகல் எண் எனப்படும்.
#F
! n = ⟨c¦v⟩
It has no unit. | இதற்கு அலகு இல்லை.`,function(d){d.a(1,0,-9).r(290,40,260,270,'#cfe4f7','#2e7bbf',2.6);d.a(1,1);k.wave(d,30,130,290,130,R,4,12,3.4);k.wave(d,290,130,540,130,R,7,12,3.4);d.v(80,190,220,190,G,6).m(150,232,'c',G,30).v(370,190,450,190,G,6).m(410,232,'v',G,30).t(150,72,'vacuum|வெற்றிடம்',M,20).t(420,72,'medium|ஊடகம்','#2e7bbf',20).t(290,344,'faster  →  slower|வேகமாக  →  மெதுவாக',K,19)});
q('r08-q14',4,'Self-inductance|தன்மின்தூண்டல் எண்','What is self-inductance? Give its unit.|தன்மின்தூண்டல் எண் என்றால் என்ன? அதன் அலகைத் தருக.',r`#D
~ The coil makes a flux through itself. | சுருள் தன் வழியே தானே காந்தப்பாயத்தை உருவாக்கும்.
Self-inductance of a coil is the flux linkage of the coil when 1 A current flows through it. | ஒரு சுருளில் 1 A மின்னோட்டம் பாயும்போது, அச்சுருளுடன் தொடர்பு கொள்ளும் காந்தப்பாயம் அதன் தன்மின்தூண்டல் எண் எனப்படும்.
! L = ⟨NΦ_B¦i⟩
#U
henry (H) | ஹென்றி (H)`,function(d){d.a(1,1);[[-1,1],[1,1]].forEach(function(s){d.path('M450,170 C540,'+(170-s[0]*30)+' 540,'+(170-s[0]*140)+' 290,'+(170-s[0]*140)+' C40,'+(170-s[0]*140)+' 40,'+(170-s[0]*30)+' 130,170',B,3)});d.l([130,170,450,170],B,3).hd(300,170,0,B,12);d.a(1,0,-9);for(var i=0;i<8;i++)d.path('M'+(162+i*32)+',110 a14,60 0 1 0 .1,0',O,5);d.l([160,230,160,300,240,300],K,3).l([390,230,390,300,300,300],K,3).ce(270,300,0).m(200,330,'i',R,27).m(480,48,'Φ_B',B,28)});
q('r08-q15',4,'Mutual inductance|பரிமாற்று மின்தூண்டல் எண்','What is mutual inductance? Give its unit.|பரிமாற்று மின்தூண்டல் எண் என்றால் என்ன? அதன் அலகைத் தருக.',r`#D
~ Current in coil 1 makes a flux through coil 2. | சுருள் 1 இன் மின்னோட்டம், சுருள் 2 இன் வழியே காந்தப்பாயத்தை உருவாக்கும்.
Mutual inductance is the flux linkage of the coil 2 when 1 A current flows through coil 1. | சுருள் 1 இல் 1 A மின்னோட்டம் பாயும்போது, சுருள் 2 உடன் தொடர்பு கொள்ளும் காந்தப்பாயம் பரிமாற்று மின்தூண்டல் எண் எனப்படும்.
! M_{21} = ⟨N_2Φ_{21}¦i_1⟩
#U
henry (H) | ஹென்றி (H)`,function(d){d.a(1,1);[-46,-16,16,46].forEach(function(y){d.l([70,170+y,530,170+y*1.3],B,2.8).hd(300,170+y*1.15,0,B,10)});d.a(1,0,-9);for(var i=0;i<5;i++){d.path('M'+(120+i*24)+',100 a13,70 0 1 0 .1,0',R,5);d.path('M'+(384+i*24)+',100 a13,70 0 1 0 .1,0',G,5)}d.l([118,240,118,300,150,300],K,3).l([218,240,218,300,186,300],K,3).ce(168,300,0).l([382,240,382,300,412,300],K,3).l([482,240,482,300,454,300],K,3).met(433,300,'G',21).t(168,64,'coil 1|சுருள் 1',R,20).t(432,64,'coil 2|சுருள் 2',G,20).m(110,332,'i_1',R,25)});
q('r08-q16',9,'Distance of closest approach|மீச்சிறு அணுகு தொலைவு','What is distance of closest approach?|மீச்சிறு அணுகு தொலைவு என்றால் என்ன?',r`#D
~ The alpha particle stops here and turns back. | ஆல்பா துகள் இங்கு நின்று, திரும்பிச் செல்லும்.
The minimum distance between the centre of the nucleus and the alpha particle just before it gets reflected back through 180° is called distance of closest approach $r_0$. | 180° கோணத்தில் எதிரொளிக்கும் முன், அணுக்கருவின் மையத்திற்கும் ஆல்பா துகளுக்கும் இடையே உள்ள சிறுமத் தொலைவு, மீச்சிறு அணுகு தொலைவு $r_0$ எனப்படும்.
#F
! r_0 = ⟨1¦4πε_0⟩ ⟨2Ze^2¦E_k⟩`,function(d,f){var u=f.c%4/4,x=u<.5?60+u*2*230:290-(u-.5)*2*230;d.a(1,0,-9).q(470,170,'+',44).m(470,246,'+Ze',R,27).l([40,170,424,170],M,2.2,{d:1});d.a(1,1).q(x,170,'+',17).m(120,136,'α',R,30).v(70,206,180,206,G,5).v(180,232,70,232,O,5).dm(290,290,470,290,'r_0').l([290,190,290,280],M,2,{d:1})});
q('r08-q17',9,'Impact parameter|மோதல் காரணி','What is impact parameter?|மோதல் காரணி என்றால் என்ன?',r`#D
~ Small $b$: big deflection. Large $b$: small deflection. | $b$ குறைவு: விலகல் அதிகம். $b$ அதிகம்: விலகல் குறைவு.
The impact parameter $b$ is the perpendicular distance between the centre of the gold nucleus and the direction of the velocity vector of the alpha particle when it is at a large distance. | அதிகத் தொலைவில் உள்ள ஆல்பா துகளின் திசைவேக வெக்டரின் திசைக்கும், தங்க அணுக்கருவின் மையத்திற்கும் இடையே உள்ள செங்குத்துத் தொலைவு மோதல் காரணி $b$ எனப்படும்.`,function(d){d.a(1,0,-9).q(370,250,'+',36).t(370,322,'nucleus|அணுக்கரு',R,19).l([30,150,540,150],M,2.2,{d:1}).l([30,250,334,250],M,2.2,{d:1});d.a(1,1,0,1.4).path('M40,150 C250,150 340,146 430,40',B,5).q(56,150,'+',14).m(60,120,'α',R,28).a(1,1,.8).v(90,150,170,150,G,5).dm(210,150,210,250,'b',null,-22).a(1,1,1.2).hd(420,52,-50,B,13)});
q('r08-q18',1,'Surface charge density|மின்னூட்டப் பரப்படர்த்தி','What is surface charge density? Give its unit.|மின்னூட்டப் பரப்படர்த்தி என்றால் என்ன? அதன் அலகைத் தருக.',r`#D
~ How much charge is spread on 1 m$^2$. | 1 m$^2$ பரப்பில் எவ்வளவு மின்னூட்டம் உள்ளது என்பதைக் காட்டும்.
The charge per unit area of a surface is called surface charge density. | ஒரு பரப்பின் ஓரலகுப் பரப்பில் உள்ள மின்னூட்டம் மின்னூட்டப் பரப்படர்த்தி எனப்படும்.
! σ = ⟨Q¦A⟩
#U
C m$^{-2}$`,function(d){d.a(1,0,-9).l([60,280,180,90,530,90,410,280,60,280],K,3.4,{f:'#fde4e1'});d.a(1,1);for(var j=0;j<4;j++)for(var i=0;i<6;i++)d.t(176+i*56-j*29,122+j*46,'+',R,26);d.t(480,250,'area A|பரப்பு A',B,20).m(110,110,'Q',R,30)});
q('r08-q19',8,'Surface barrier|பரப்பு அரண்','What is surface barrier?|பரப்பு அரண் என்றால் என்ன?',r`#D
~ It is like a wall for the free electrons. | கட்டுறா எலக்ட்ரான்களுக்கு இது ஒரு சுவர் போன்றது.
The potential barrier which prevents free electrons from leaving the metallic surface is called surface barrier. | கட்டுறா எலக்ட்ரான்கள் உலோகப் பரப்பை விட்டு வெளியேறுவதைத் தடுக்கும் மின்னழுத்த அரண், பரப்பு அரண் எனப்படும்.`,function(d,f){d.a(1,0,-9).r(30,190,390,140,'#e4e8ef','#6d7b8f',3).t(110,316,'metal|உலோகம்','#4b5a6e',20);d.a(1,1).r(406,70,28,260,'#f3c1a8',O,3,4).t(420,50,'surface barrier|பரப்பு அரண்',O,20);for(var i=0;i<6;i++){var u=(f.c*.35+i*.21)%1,x=80+i*50+Math.sin(f.c*2+i)*16;k.el(d,x,224+(i*37)%70,9)}var w=Math.abs((f.c*.6)%2-1);k.el(d,300+w*86,206,11).v(386,170,330,170,B,4);d.t(510,210,'outside|வெளியே',M,19)});
q('r08-q20',10,'Barrier potential|அரண் மின்னழுத்தம்','What is barrier potential?|அரண் மின்னழுத்தம் என்றால் என்ன?',r`#D
~ It stops more electrons and holes from crossing the junction. | எலக்ட்ரான்களும் துளைகளும் மேலும் சந்தியைக் கடப்பதை இது தடுக்கும்.
The difference in potential across the depletion layer of a p-n junction is called barrier potential $V_b$. | p-n சந்தியின் இயக்கமில்லாப் பகுதிக்குக் குறுக்கே உள்ள மின்னழுத்த வேறுபாடு அரண் மின்னழுத்தம் $V_b$ எனப்படும்.
#V
Silicon: 0.7 V. Germanium: 0.3 V. | சிலிக்கான்: 0.7 V. ஜெர்மானியம்: 0.3 V.`,function(d){d.a(1,0,-9);k.pn(d,70,40,440,130,120);[62,96,130].forEach(function(y){d.t(252,y+16,'−',B,26).t(328,y+16,'+',R,26)});for(var i=0;i<6;i++){k.hole(d,110+(i%3)*42,84+Math.floor(i/3)*44,8);k.el(d,384+(i%3)*42,84+Math.floor(i/3)*44,8)}d.t(290,24,'depletion layer|இயக்கமில்லாப் பகுதி',M,18);d.a(1,1,0,1).l([70,310,230,310,350,230,510,230],P,5.4).a(1,1,.8).l([350,310,370,310],M,0).dm(410,310,410,230,'V_b',null,34).l([230,310,440,310],M,2,{d:1})});
q('r08-q21',10,'Solar cell|சூரிய மின்கலம்','What is a solar cell?|சூரிய மின்கலம் என்றால் என்ன?',r`#D
~ Light in, electricity out. No battery is needed. | ஒளி உள்ளே, மின்சாரம் வெளியே. மின்கலம் தேவையில்லை.
A solar cell is a p-n junction device which converts light energy directly into electricity. | ஒளி ஆற்றலை நேரடியாக மின்னாற்றலாக மாற்றும் p-n சந்தி சாதனம் சூரிய மின்கலம் ஆகும்.
It works on the principle of photovoltaic effect. | இது ஒளி வோல்டா விளைவின் அடிப்படையில் செயல்படுகிறது.`,function(d){d.a(1,0,-9);k.sun(d,80,64,30);d.r(150,150,260,50,'#d6e3fc',K,2.6).r(150,200,260,80,'#fbd9d5',K,2.6).r(150,280,260,12,'#6d7b8f').m(172,184,'n',B,25).m(172,250,'p',R,25);[190,250,310,370].forEach(function(x){d.r(x-12,140,24,10,'#6d7b8f')});d.a(1,1);[210,270,330].forEach(function(x,i){k.wave(d,x-90,60+i*4,x,138,O,3,6)});d.l([382,140,382,120,500,120,500,180],K,3).l([410,286,500,286,500,232],K,3).c(500,206,26,'#fff3b8',K,3).l([482,188,518,224],K,2.6).l([518,188,482,224],K,2.6).v(474,100,424,100,B,4).m(448,88,'I',B,24)});
})();
/* part 2 */
(function(){var r=String.raw,k=RK,q=k.q,B=k.B,G=k.G,R=k.R,O=k.O,P=k.P,M=k.M,K=k.K;
q('r08-q22',7,'Double refraction|இரட்டை ஒளிவிலகல்','What is double refraction?|இரட்டை ஒளிவிலகல் என்றால் என்ன?',r`#D
~ O: ordinary ray. E: extraordinary ray. | O – சாதாரண கதிர். E – அசாதாரண கதிர்.
When a ray of unpolarised light is incident on a calcite crystal, two refracted rays are produced. So two images of a single object are formed. This is double refraction. | தளவிளைவு அடையாத ஒளிக்கதிர் கால்சைட் படிகத்தின் மீது படும்போது, இரண்டு விலகுகதிர்கள் தோன்றும். எனவே ஒரு பொருளுக்கு இரண்டு பிம்பங்கள் தோன்றும். இதுவே இரட்டை ஒளிவிலகல்.
#E
Calcite, quartz, mica | கால்சைட், குவார்ட்ஸ், மைக்கா`,function(d){d.a(1,0,-9).l([150,270,210,80,450,80,390,270,150,270],'#2e7bbf',3.4,{f:'#e3f1fc'}).t(330,56,'calcite crystal|கால்சைட் படிகம்','#2e7bbf',19);d.a(1,1);k.ray(d,[20,176,180,176],O,4.4);k.ray(d,[180,176,419,176,550,176],B,4);k.ray(d,[180,176,434,128,550,128],G,4);d.m(556,206,'O',B,27).m(556,116,'E',G,27).t(290,324,'one ray becomes two|ஒரு கதிர் இரண்டாகும்',P,20)});
q('r08-q23',7,'Path difference|பாதை வேறுபாடு','What is path difference?|பாதை வேறுபாடு என்றால் என்ன?',r`#D
~ Extra length = $S_2 P − S_1 P$. | கூடுதல் நீளம் = $S_2 P − S_1 P$.
The difference between the distances travelled by two light waves to reach the same point is called path difference $δ$. | இரு ஒளி அலைகள் ஒரே புள்ளியை அடையக் கடந்த தொலைவுகளுக்கு இடையேயான வேறுபாடு பாதை வேறுபாடு $δ$ எனப்படும்.
#C
Bright: $δ$ = $nλ$. Dark: $δ$ = $(2n − 1) λ/2$. | பொலிவு: $δ$ = $nλ$. கருமை: $δ$ = $(2n − 1) λ/2$.`,function(d){d.a(1,0,-9).l([500,30,500,320],K,6).c(80,130,8,O).c(80,250,8,O).m(50,138,'S_1',O,26).m(50,258,'S_2',O,26).c(500,80,7,R).m(526,86,'P',R,27);d.a(1,1);k.ray(d,[80,130,500,80],B,4);k.ray(d,[80,250,500,80],G,4);d.a(1,1,.8).l([80,130,121,233],M,2.6,{d:1}).l([80,250,121,233],R,9).m(150,276,'δ',R,32)});
q('r08-q24',7,'Phase difference|கட்ட வேறுபாடு','What is phase difference?|கட்ட வேறுபாடு என்றால் என்ன?',r`#D
~ One wave starts a little later than the other. | ஓர் அலை மற்றொன்றை விடச் சற்றுத் தாமதமாகத் தொடங்கும்.
The angular difference between the positions of vibration of two waves at the same instant is called phase difference $φ$. | ஒரே கணத்தில் இரு அலைகளின் அதிர்வு நிலைகளுக்கு இடையேயான கோண வேறுபாடு கட்ட வேறுபாடு $φ$ எனப்படும்.
#F
! φ = ⟨2π¦λ⟩ × δ
$δ$ is the path difference. | $δ$ என்பது பாதை வேறுபாடு.`,function(d){var X=function(x){return 70+x*66},Y=function(y){return 180-y*100};d.a(1,0,-9).v(70,180,560,180,K,2.6);d.a(1,1,0,1.2).cv(Math.sin,0,7,X,Y,B,5).a(1,1,.4,1.2).cv(function(x){return Math.sin(x-.9)},.9,7,X,Y,R,5);d.a(1,1,1).dm(X(1.571),58,X(2.471),58,'',P).m(X(2.02),42,'φ',P,30).l([X(1.571),64,X(1.571),80],P,2).l([X(2.471),64,X(2.471),80],P,2)});
function quark(d,x,a,n,s,c){d.c(x,150,92,c,K,3);[[-38,-26],[38,-26],[0,40]].forEach(function(p,i){d.c(x+p[0],150+p[1],27,a[i]==='u'?'#e2574c':'#4f8fe0',K,2.2).t(x+p[0],158+p[1],a[i],'W',26)});d.t(x,284,n,K,21).t(x,316,s,K,20)}
q('r08-q25',9,'Quark model|குவார்க் மாதிரி','Write a note on quark model.|குவார்க் மாதிரி பற்றிக் குறிப்பு வரைக.',r`#X
~ Charge of u: +2e/3. Charge of d: −e/3. | u இன் மின்னூட்டம் +2e/3. d இன் மின்னூட்டம் −e/3.
Protons and neutrons are not fundamental particles. They are made up of quarks. | புரோட்டான்களும் நியூட்ரான்களும் அடிப்படைத் துகள்கள் அல்ல. அவை குவார்க்குகளால் ஆனவை.
Proton: two up quarks and one down quark. | புரோட்டான்: இரண்டு மேல் குவார்க்குகள், ஒரு கீழ் குவார்க்.
Neutron: one up quark and two down quarks. | நியூட்ரான்: ஒரு மேல் குவார்க், இரண்டு கீழ் குவார்க்குகள்.`,function(d){d.a(1,2);quark(d,150,['u','u','d'],'proton|புரோட்டான்','charge +e|மின்னூட்டம் +e','#fdebe8');d.a(1,3);quark(d,430,['u','d','d'],'neutron|நியூட்ரான்','charge 0|மின்னூட்டம் 0','#eaf1fc')});
function decay(d,f,o){d.a(1,0,-9);k.nuc(d,110,160,14,20,11);d.t(110,274,'parent|தாய்',K,19);d.a(1,1).v(196,160,262,160,K,5);k.nuc(d,350,160,o[0],o[1],11);d.a(1,1).t(350,274,'daughter|சேய்',K,19);o[2](1)}
q('r08-q26',9,'Alpha decay|ஆல்பா சிதைவு','What is alpha decay?|ஆல்பா சிதைவு என்றால் என்ன?',r`#D
~ An alpha particle is a helium nucleus: 2 protons and 2 neutrons. | ஆல்பா துகள் என்பது ஹீலியம் அணுக்கரு: 2 புரோட்டான், 2 நியூட்ரான்.
When an unstable nucleus decays by emitting an alpha particle, it loses two protons and two neutrons. | நிலையற்ற அணுக்கரு ஆல்பா துகளை உமிழ்ந்து சிதையும்போது, அது இரு புரோட்டான்களையும் இரு நியூட்ரான்களையும் இழக்கும்.
#F
! \n{A}{Z}X → \n{A-4}{Z-2}Y + \n{4}{2}He`,function(d,f){decay(d,f,[12,18,function(){d.a(1,1).c(500,130,12,'#e2574c',K,1.6).c(520,130,12,'#aab4c2',K,1.6).c(500,150,12,'#aab4c2',K,1.6).c(520,150,12,'#e2574c',K,1.6).v(436,150,478,146,P,5).m(514,206,'α',R,32).t(514,238,'helium/nucleus|ஹீலியம்/அணுக்கரு',R,17)}])});
q('r08-q27',9,'Beta decay|பீட்டா சிதைவு','What is beta decay?|பீட்டா சிதைவு என்றால் என்ன?',r`#D
~ $β^−$: a neutron becomes a proton. $β^+$: a proton becomes a neutron. | $β^−$: நியூட்ரான் புரோட்டானாக மாறும். $β^+$: புரோட்டான் நியூட்ரானாக மாறும்.
In beta decay, a radioactive nucleus emits either an electron or a positron. The mass number does not change; the atomic number changes by one. | பீட்டா சிதைவில், கதிரியக்க அணுக்கரு ஓர் எலக்ட்ரானையோ அல்லது பாசிட்ரானையோ உமிழும். நிறை எண் மாறாது; அணு எண் ஒன்று மாறும்.
#F
= \n{A}{Z}X → \n{A}{Z+1}Y + e^{-} + \o{ν}
= \n{A}{Z}X → \n{A}{Z-1}Y + e^{+} + ν`,function(d,f){decay(d,f,[15,19,function(){d.a(1,1);k.el(d,512,120,12);d.v(430,140,486,126,B,5).m(520,92,'e^−',B,28).a(1,1,.5).c(512,210,7,'#8b97a9').v(430,186,490,206,M,4).m(526,248,r`\o{ν}`,M,28)}])});
q('r08-q28',9,'Gamma decay|காமா சிதைவு','What is gamma decay (gamma emission)?|காமா உமிழ்வு என்றால் என்ன?',r`#D
~ * means the nucleus is in an excited state. | * என்பது கிளர்ச்சி நிலையில் உள்ள அணுக்கருவைக் குறிக்கும்.
In gamma decay, an excited nucleus comes to a lower state by emitting a highly energetic photon called gamma ray. | காமா உமிழ்வில், கிளர்ச்சி நிலையில் உள்ள அணுக்கரு, காமா கதிர் எனப்படும் உயர் ஆற்றல் ஃபோட்டானை உமிழ்ந்து குறைந்த ஆற்றல் நிலையை அடையும்.
The mass number and the atomic number do not change. | நிறை எண்ணும் அணு எண்ணும் மாறாது.
#F
! \n{A}{Z}X^* → \n{A}{Z}X + γ`,function(d,f){d.a(1,0,-9);k.nuc(d,110,160,14,20,11);d.c(110,160,84+4*Math.sin(f.c*5),0,O,3,1);d.t(110,282,'excited|கிளர்ச்சி நிலை',O,19);d.a(1,1).v(208,160,266,160,K,5);k.nuc(d,350,160,14,20,11);d.a(1,1).t(350,282,'lower state|குறைந்த நிலை',K,19);k.wave(d,432,150,560,96,P,5,9,3.6);d.m(520,166,'γ',P,34)});
q('r08-q29',9,'Proton–proton cycle|புரோட்டான் – புரோட்டான் சுற்று','What is proton–proton cycle?|புரோட்டான் – புரோட்டான் சுற்று என்றால் என்ன?',r`#D
~ This is how the Sun makes its energy. | சூரியன் இவ்வாறுதான் தன் ஆற்றலை உருவாக்குகிறது.
In stars like the Sun, four hydrogen nuclei join in steps to form one helium nucleus with the release of energy. This is proton–proton cycle. | சூரியன் போன்ற விண்மீன்களில், நான்கு ஹைட்ரஜன் அணுக்கருக்கள் படிப்படியாக இணைந்து ஒரு ஹீலியம் அணுக்கருவை உருவாக்கி ஆற்றலை வெளியிடும். இதுவே புரோட்டான் – புரோட்டான் சுற்று.
#F
= 4 \n{1}{1}H → \n{4}{2}He + 2e^{+} + 2ν + "27 MeV"`,function(d){d.a(1,0,-9);k.sun(d,500,60,32);d.a(1,1);[[70,80],[70,150],[70,220],[70,290]].forEach(function(p){d.q(p[0],p[1],'+',20);d.v(104,p[1],206,185+(p[1]-185)*.35,M,3.4)});d.t(150,340,'4 hydrogen nuclei|4 ஹைட்ரஜன் அணுக்கருக்கள்',R,18);d.a(1,1,1).c(262,170,20,'#e2574c',K,2).c(296,170,20,'#aab4c2',K,2).c(262,204,20,'#aab4c2',K,2).c(296,204,20,'#e2574c',K,2).t(280,262,'helium|ஹீலியம்',R,19);k.wave(d,330,170,450,130,O,3,9,3.6);k.wave(d,330,200,450,236,O,3,9,3.6);d.t(510,190,'energy/27 MeV|ஆற்றல்/27 MeV',O,21)});
q('r08-q30',9,'Nuclear fission|அணுக்கரு பிளவு','What is nuclear fission?|அணுக்கரு பிளவு என்றால் என்ன?',r`#D
~ One big nucleus breaks into two. | ஒரு பெரிய அணுக்கரு இரண்டாக உடையும்.
The process of breaking up of the nucleus of a heavier atom into two smaller nuclei with the release of a large amount of energy is called nuclear fission. | கனமான அணுவின் அணுக்கரு, அதிக ஆற்றலை வெளியிட்டு, இரு சிறிய அணுக்கருக்களாகப் பிளவுறும் நிகழ்வு அணுக்கரு பிளவு எனப்படும்.
#E
= \n{235}{92}U + \n{1}{0}n → \n{141}{56}Ba + \n{92}{36}Kr + 3 \n{1}{0}n + Q`,function(d){d.a(1,0,-9).c(40,180,9,'#aab4c2',K,1.6).v(56,180,104,180,M,4);k.nuc(d,180,180,18,26,10);d.m(180,300,r`^{235}U`,K,26);d.a(1,1).v(258,160,320,120,K,5).v(258,200,320,240,K,5);k.nuc(d,386,90,10,14,10);k.nuc(d,386,264,8,11,10);d.a(1,1).m(330,62,'Ba',K,24).m(330,316,'Kr',K,24).a(1,1,.8);[150,180,210].forEach(function(y){d.c(470,y,9,'#aab4c2',K,1.6).v(484,y,532,y+(y-180)*.6,M,4)});d.t(520,284,'energy/200 MeV|ஆற்றல்/200 MeV',O,20)});
q('r08-q31',9,'Nuclear fusion|அணுக்கரு இணைவு','What is nuclear fusion?|அணுக்கரு இணைவு என்றால் என்ன?',r`#D
~ It needs a very high temperature, about $10^7$ K. | இதற்கு மிக உயர்ந்த வெப்பநிலை (சுமார் $10^7$ K) தேவை.
When two or more light nuclei (A < 20) combine to form a heavier nucleus, it is called nuclear fusion. A large amount of energy is released. | இரண்டு அல்லது அதற்கு மேற்பட்ட இலேசான அணுக்கருக்கள் (A < 20) இணைந்து கனமான அணுக்கருவை உருவாக்கும் நிகழ்வு அணுக்கரு இணைவு எனப்படும். இதில் அதிக ஆற்றல் வெளிப்படும்.
#E
= \n{2}{1}H + \n{3}{1}H → \n{4}{2}He + \n{1}{0}n + "17.59 MeV"`,function(d){d.a(1,0,-9).c(84,90,18,'#e2574c',K,2).c(114,90,18,'#aab4c2',K,2).c(74,254,18,'#e2574c',K,2).c(104,254,18,'#aab4c2',K,2).c(90,282,18,'#aab4c2',K,2).m(100,54,r`^2H`,K,25).m(100,330,r`^3H`,K,25);d.a(1,1).v(144,110,226,160,K,5).v(144,250,226,200,K,5).c(272,166,18,'#e2574c',K,2).c(304,166,18,'#aab4c2',K,2).c(272,198,18,'#aab4c2',K,2).c(304,198,18,'#e2574c',K,2).m(288,246,r`^4He`,K,25).a(1,1,.8).c(400,240,15,'#aab4c2',K,2).v(330,204,378,230,M,4).m(430,250,'n',K,25);k.wave(d,336,166,456,120,O,3,9,3.6);d.t(510,96,'energy|ஆற்றல்',O,22)});
q('r08-q32',8,'Photocell and its types|ஒளி மின்கலம், அதன் வகைகள்','What is a photocell? Mention the different types of photocells.|ஒளி மின்கலம் என்றால் என்ன? அதன் வகைகளைக் கூறுக.',r`#D
~ It works on the photoelectric effect. | இது ஒளிமின் விளைவின் அடிப்படையில் செயல்படுகிறது.
Photo electric cell or photo cell is a device which converts light energy into electrical energy. | ஒளி ஆற்றலை மின்னாற்றலாக மாற்றும் சாதனம் ஒளி மின்கலம் எனப்படும்.
# Types | வகைகள்
(i) Photo emissive cell (ii) Photo voltaic cell (iii) Photo conductive cell | (i) ஒளி உமிழ்வு மின்கலம் (ii) ஒளி வோல்டா மின்கலம் (iii) ஒளி கடத்தும் மின்கலம்`,function(d,f){d.a(1,0,-9).path('M200,160 a90,110 0 1 1 180,0 V240 H200 Z',M,3,{f:'#f4f8fd'}).path('M226,100 a70,70 0 0 0 0,120',R,8).l([330,90,330,240],B,7).m(212,250+26,'C',R,24).m(350,276,'A',B,24).l([226,220,226,310,276,310],K,3).l([330,240,330,310,306,310],K,3).ce(290,310,0);k.wave(d,480,40,240,140,O,5,8,3.4);d.t(500,30,'light|ஒளி',O,21);d.a(1,1);[130,160,190].forEach(function(y,i){var u=(f.c*.6+i*.33)%1;k.el(d,232+u*88,y,7)})});
q('r08-q33',8,'Threshold frequency|பயன்தொடக்க அதிர்வெண்','What is threshold frequency?|பயன்தொடக்க அதிர்வெண் என்றால் என்ன?',r`#D
~ Below $ν_0$: no electron, even with very bright light. | $ν_0$ க்குக் கீழே: ஒளி எவ்வளவு பொலிவாக இருந்தாலும் எலக்ட்ரான் வெளிவராது.
For a given metallic surface, the emission of photoelectrons takes place only if the frequency of incident light is greater than a certain minimum frequency called the threshold frequency $ν_0$. | ஒரு குறிப்பிட்ட உலோகப் பரப்பில், படும் ஒளியின் அதிர்வெண் ஒரு குறிப்பிட்ட சிறும அதிர்வெண்ணை விட அதிகமாக இருந்தால் மட்டுமே ஒளி எலக்ட்ரான்கள் உமிழப்படும். இச்சிறும அதிர்வெண் பயன்தொடக்க அதிர்வெண் $ν_0$ எனப்படும்.`,function(d){k.T(d,'ν < ν₀','ν > ν₀',340);d.a(1,0,-9).r(30,250,230,40,'#dbe1ea','#6d7b8f',3).r(320,250,230,40,'#dbe1ea','#6d7b8f',3).t(145,277,'metal|உலோகம்','#4b5a6e',18).t(435,277,'metal|உலோகம்','#4b5a6e',18);d.a(1,1);k.wave(d,60,60,140,244,R,3,8,3.4);k.wave(d,345,60,425,244,P,8,8,3.4);d.t(196,170,'no/electron|எலக்ட்ரான்/இல்லை',R,19);d.a(1,1,.8);k.el(d,506,120,11);d.v(440,244,494,140,B,5).t(504,92,'electron|எலக்ட்ரான்',B,18)});
q('r08-q34',9,'Chain reaction|தொடர்வினை','What is chain reaction?|தொடர்வினை என்றால் என்ன?',r`#D
~ Neutrons increase as 1, 3, 9, 27 ... | நியூட்ரான்கள் 1, 3, 9, 27 ... எனப் பெருகும்.
The neutrons released in one fission cause further fissions, and the number of neutrons goes on increasing in geometric progression. This is called chain reaction. | ஒரு பிளவில் வெளிப்படும் நியூட்ரான்கள் மேலும் பல பிளவுகளை உருவாக்கும். நியூட்ரான்களின் எண்ணிக்கை பெருக்குத் தொடரில் அதிகரிக்கும். இது தொடர்வினை எனப்படும்.
#E
Atom bomb: uncontrolled. Nuclear reactor: controlled. | அணுகுண்டு: கட்டுப்பாடற்றது. அணுக்கரு உலை: கட்டுப்படுத்தப்பட்டது.`,function(d){d.a(1,1).c(26,180,8,'#aab4c2',K,1.6).v(40,180,84,180,M,3.6).c(112,180,25,'#f0a417',K,2.4).t(112,187,'U',K,20);[70,180,290].forEach(function(y,i){d.a(1,1,.6).v(140,180+(y-180)*.18,246,180+(y-180)*.86,M,3.4).c(276,y,24,'#f0a417',K,2.4).t(276,y+7,'U',K,20);[-34,0,34].forEach(function(z){d.a(1,1,1.4).v(304,y+z*.3,416,y+z*.95,M,3).c(438,y+z,13,'#f0a417',K,2).v(454,y+z,500,y+z-8,M,2).v(454,y+z,500,y+z+8,M,2)})})});
q('r08-q35',7,'Optic axis|ஒளியியல் அச்சு','What is optic axis?|ஒளியியல் அச்சு என்றால் என்ன?',r`#D
~ Along this direction there is no double refraction. | இத்திசையில் இரட்டை ஒளிவிலகல் நிகழாது.
Inside a doubly refracting crystal there is a particular direction in which both the ordinary ray and the extraordinary ray travel with the same velocity. This direction is called optic axis. | இரட்டை ஒளிவிலகல் படிகத்தின் உள்ளே, சாதாரண கதிரும் அசாதாரண கதிரும் ஒரே திசைவேகத்தில் செல்லும் ஒரு குறிப்பிட்ட திசை ஒளியியல் அச்சு எனப்படும்.`,function(d){d.a(1,0,-9).c(270,180,86,0,B,4,1).path('M270,94 a140,86 0 1 0 .1,0',G,4).c(270,180,7,K).m(300,200,'S',K,24).t(196,126,'O',B,24).t(424,120,'E',G,24);d.a(1,1).l([270,20,270,340],R,4,{d:'14 8'}).hd(270,24,-90,R,13).t(366,40,'optic axis|ஒளியியல் அச்சு',R,21).v(276,172,276,108,B,4).v(264,172,264,108,G,4)});
q('r08-q36',4,'LC oscillations|LC அலைவுகள்','What are LC oscillations?|LC அலைவுகள் என்றால் என்ன?',r`#D
~ Energy goes from $C$ to $L$ and back, like a pendulum. | ஆற்றல் $C$ இலிருந்து $L$ க்கும், மீண்டும் $C$ க்கும் ஊசல் போலச் செல்லும்.
When energy is given to a circuit containing an inductor $L$ and a capacitor $C$, the energy oscillates back and forth between the magnetic field of the inductor and the electric field of the capacitor. These are LC oscillations. | மின்தூண்டி $L$ மற்றும் மின்தேக்கி $C$ உள்ள சுற்றிற்கு ஆற்றல் அளிக்கும்போது, அது மின்தூண்டியின் காந்தப்புலத்திற்கும் மின்தேக்கியின் மின்புலத்திற்கும் இடையே முன்னும் பின்னும் அலைவுறும். இவை LC அலைவுகள் எனப்படும்.`,function(d,f){var a=f.c*1.3+.7,e=Math.pow(Math.cos(a),2);d.a(1,0,-9);k.cir(d,150,80,280,180,{l:'C:C',r:'L:L'});d.a(1,1).r(30,90,26,160,'#fff',M,2).r(30,250-160*e,26,160*e,B).r(524,90,26,160,'#fff',M,2).r(524,90+160*e,26,160*(1-e),O).m(43,290,'U_E',B,25).m(537,290,'U_B',O,25);d.v(240,176,340,176,P,5).v(340,206,240,206,P,5).t(290,154,'energy|ஆற்றல்',P,20)});
q('r08-q37',4,'Resonant frequency|ஒத்ததிர்வு அதிர்வெண்','What is resonant frequency?|ஒத்ததிர்வு அதிர்வெண் என்றால் என்ன?',r`#D
~ At this frequency $X_L$ = $X_C$ and the current is maximum. | இவ்வதிர்வெண்ணில் $X_L$ = $X_C$; மின்னோட்டம் பெருமம்.
When the frequency of the applied source is equal to the natural frequency of the RLC circuit, the current reaches its maximum value. This frequency is called resonant frequency. | செலுத்தப்படும் மூலத்தின் அதிர்வெண், RLC சுற்றின் இயல்பு அதிர்வெண்ணிற்குச் சமமாகும்போது, மின்னோட்டம் பெரும மதிப்பை அடையும். இவ்வதிர்வெண் ஒத்ததிர்வு அதிர்வெண் எனப்படும்.
#F
! f_r = ⟨1¦2π√{LC}⟩`,function(d){var X=function(x){return 80+x*220},Y=function(y){return 290-y*220};d.a(1,0,-9).ax(80,290,460,250,'f','I');d.a(1,1,0,1.4).cv(function(w){return 1/Math.sqrt(1+36*Math.pow(w-1/w,2))},.12,2,X,Y,R,5.4).a(1,1,1).l([X(1),290,X(1),70],M,2.2,{d:1}).l([80,70,X(1),70],M,2.2,{d:1}).m(X(1),324,'f_r',B,28).m(66,78,'I_m',B,25,'end').t(430,110,'maximum/current|பெரும/மின்னோட்டம்',R,20)});
q('r08-q38',4,'Inductance|மின்தூண்டல் எண்','What is inductance? Give its unit.|மின்தூண்டல் எண் என்றால் என்ன? அதன் அலகைத் தருக.',r`#D
~ An inductor stores energy in its magnetic field. | மின்தூண்டி தன் காந்தப்புலத்தில் ஆற்றலைச் சேமிக்கும்.
Inductance is the property of a coil (inductor) by which it opposes any change in the current through it. | ஒரு சுருள் (மின்தூண்டி) தன் வழியே பாயும் மின்னோட்டத்தில் ஏற்படும் எந்த மாற்றத்தையும் எதிர்க்கும் பண்பு மின்தூண்டல் எண் எனப்படும்.
! ε = −L ⟨di¦dt⟩
# Types | வகைகள்
Self-inductance and mutual inductance. Unit: henry (H). | தன்மின்தூண்டல் எண், பரிமாற்று மின்தூண்டல் எண். அலகு: ஹென்றி (H).`,function(d){d.a(1,0,-9);k.cir(d,60,110,200,160,{t:'L:L',b:'E',r:'K'});d.ax(330,280,220,210,'t','i');d.a(1,1,0,1.4).cv(function(x){return 1-Math.exp(-x)},0,4,function(x){return 330+x*50},function(y){return 280-y*160},R,5.4).a(1,1,.4).l([330,120,530,120],M,2.2,{d:1}).t(440,240,'current rises/slowly|மின்னோட்டம்/மெதுவாக உயரும்',R,18)});
q('r08-q40',4,'Transformer|மின்மாற்றி','What is a transformer? Give its principle.|மின்மாற்றி என்றால் என்ன? அதன் தத்துவத்தைக் கூறுக.',r`#D
~ More turns in the secondary: voltage increases (step-up). | துணைச்சுருளில் சுற்றுகள் அதிகம்: மின்னழுத்தம் உயரும் (ஏற்று மின்மாற்றி).
Transformer is a stationary device used to transfer electrical power from one circuit to another without changing its frequency. | அதிர்வெண்ணை மாற்றாமல், ஒரு சுற்றிலிருந்து மற்றொரு சுற்றிற்கு மின்திறனை மாற்றப் பயன்படும் நிலையான சாதனம் மின்மாற்றி ஆகும்.
# Principle | தத்துவம்
Mutual induction between two coils | இரு சுருள்களுக்கு இடையேயான பரிமாற்று மின்தூண்டல்
! ⟨V_s¦V_p⟩ = ⟨N_s¦N_p⟩`,function(d){d.a(1,0,-9).r(180,60,220,210,'#c5ccd6',K,3).r(228,108,124,114,'W',K,3);d.a(1,1);[110,146,182,218].forEach(function(y){d.l([170,y+14,238,y],R,6)});[92,112,132,152,172,192,212,232].forEach(function(y){d.l([342,y+12,410,y],B,5)});d.l([170,124,80,124,80,146],K,3).l([170,232,80,232,80,186],K,3).ac(80,166,20).l([410,92,500,92,500,140],K,3).l([410,232,500,232,500,190],K,3).r(488,140,24,50,'lo',O,3).t(110,304,'primary|முதன்மை',R,20).t(460,304,'secondary|துணை',B,20).m(50,130,'V_p',R,24).m(540,172,'V_s',B,24)});
q('r08-q41',10,'Oscillator|அலையியற்றி','What is an oscillator?|அலையியற்றி என்றால் என்ன?',r`#D
~ It needs no input signal. | இதற்கு உள்ளீட்டுச் சைகை தேவையில்லை.
An electronic oscillator converts dc energy into ac energy of frequency ranging from a few Hz to several MHz. | எலக்ட்ரானியல் அலையியற்றி, நேர்த்திசை (dc) ஆற்றலை சில Hz முதல் பல MHz அதிர்வெண் கொண்ட மாறுதிசை (ac) ஆற்றலாக மாற்றும்.
# Parts | பகுதிகள்
Tank circuit, amplifier, feedback circuit | தொட்டிச் சுற்று, பெருக்கி, பின்னூட்டச் சுற்று`,function(d,f){d.a(1,0,-9).blk(290,160,170,110,'oscillator|அலையியற்றி','B','lb');d.a(1,1).l([30,160,140,160],R,6).v(140,160,200,160,R,5).t(94,130,'dc',R,26).t(94,206,'steady|மாறாதது',R,18).cv(function(x){return Math.sin(x-f.c*4)},0,15,function(x){return 388+x*11},function(y){return 160-y*42},G,5).t(470,96,'ac',G,26).t(470,240,'oscillating|அலைவுறும்',G,18)});
})();
/* part 3 */
(function(){var r=String.raw,k=RK,q=k.q,B=k.B,G=k.G,R=k.R,O=k.O,P=k.P,M=k.M,K=k.K;
q('r08-q42',3,'Velocity selector|திசைவேகத் தேர்ந்தெடுப்பான்','What is a velocity selector?|திசைவேகத் தேர்ந்தெடுப்பான் என்றால் என்ன?',r`#D
~ The electric force and the magnetic force cancel each other. | மின்விசையும் காந்தவிசையும் ஒன்றையொன்று சமன் செய்யும்.
By proper choice of electric and magnetic fields kept at right angles to each other, particles with a particular speed can be selected. Such an arrangement is called velocity selector. | ஒன்றுக்கொன்று செங்குத்தான மின்புலத்தையும் காந்தப்புலத்தையும் தகுந்தவாறு தேர்வு செய்வதன் மூலம், ஒரு குறிப்பிட்ட வேகம் கொண்ட துகள்களைத் தேர்ந்தெடுக்கலாம். இவ்வமைப்பு திசைவேகத் தேர்ந்தெடுப்பான் எனப்படும்.
#C
qE = qvB
! v_0 = ⟨E¦B⟩`,function(d,f){var i,j;d.a(1,0,-9).r(150,60,300,14,'#f6c9c4',R,2.4).r(150,276,300,14,'#cbdafb',B,2.4);for(i=0;i<6;i++){d.t(180+i*48,54,'+',R,22).t(180+i*48,314,'−',B,22);for(j=0;j<3;j++)d.fld(180+i*48,112+j*64,'x',M,8)}d.a(1,1).l([30,176,560,176],G,3).v(500,176,560,176,G,5).q(40+(f.c*110%500),176,'+',13).path('M150,176 C260,176 350,200 420,262',R,3,{d:1}).path('M150,176 C260,176 350,150 420,88',O,3,{d:1}).m(490,150,'v_0',G,28).v(110,110,110,220,P,4.4).m(82,190,r`\v{E}`,P,25).m(490,112,r`\v{B}`,M,25)});
q('r08-q43',2,'Internal resistance|அகமின்தடை','What is internal resistance of a cell?|மின்கலத்தின் அகமின்தடை என்றால் என்ன?',r`#D
~ A fresh cell has low internal resistance. It increases with ageing. | புதிய மின்கலத்தின் அகமின்தடை குறைவு. நாளாக ஆக அது அதிகரிக்கும்.
A real battery is made of electrodes and electrolyte. There is a resistance to the flow of charges within the battery. This resistance is called internal resistance $r$. | மின்கலம் மின்வாய்களாலும் மின்பகுளியாலும் ஆனது. மின்கலத்தின் உள்ளே மின்துகள்களின் ஓட்டத்திற்கு ஏற்படும் தடை, அகமின்தடை $r$ எனப்படும்.
#F
! r = ⟨ε − V¦V⟩ R`,function(d){d.a(1,0,-9).l([120,230,60,230,60,90,520,90,520,230,460,230],K,3).r(120,176,340,110,'#fff8e6',O,2.6,10,{});d.l([120,230,190,230],K,3).ce(200,230,0).m(200,212-30,'ε',K,26).l([210,230,290,230],K,3);d.a(1,1).zz(290,230,440,230,R).m(365,272,'r',R,29);d.a(1,0,-9).l([440,230,460,230],K,3).l([250,90,330,90],'#fff',9).zz(230,90,350,90).m(290,64,'R',B,27).t(290,322,'cell|மின்கலம்',O,20)});
q('r08-q44',11,'Nanoparticles|நானோ துகள்கள்','What are nanoparticles?|நானோ துகள்கள் என்றால் என்ன?',r`#D
~ 1 nm = $10^{-9}$ m. A hair is about 80,000 nm thick. | 1 nm = $10^{-9}$ m. ஒரு தலைமுடியின் தடிமன் சுமார் 80,000 nm.
Particles of size 1 nm to 100 nm are called nanoparticles. | 1 nm முதல் 100 nm வரை அளவுள்ள துகள்கள் நானோ துகள்கள் எனப்படும்.
In nano form, a material shows very different properties from its bulk form. | நானோ வடிவில், ஒரு பொருள் தன் பேரளவு வடிவிலிருந்து மிகவும் மாறுபட்ட பண்புகளைக் காட்டும்.
#E
ZnO, gold nanoparticles | ZnO, தங்க நானோ துகள்கள்`,function(d){d.a(1,1);k.hexa(2,26).forEach(function(z){d.c(150+z[0],160+z[1],12.5,z[2]?'#f59a3c':'#4f8fe0',K,1.8)});d.dm(86,250,214,250,'').t(150,286,'1 – 100 nm',R,23).t(150,54,'nanoparticle|நானோ துகள்',K,20);d.a(1,2).c(430,160,104,'#cfe0f7','#2e62b0',3,1).t(430,166,'bulk/material|பேரளவுப்/பொருள்','#2e62b0',21)});
q('r08-q45',11,'Black holes|கருந்துளைகள்','What are black holes?|கருந்துளைகள் என்றால் என்ன?',r`#D
~ Even light cannot come out of it. | ஒளியும் கூட இதிலிருந்து வெளியேற முடியாது.
Black holes are the end stage of stars. They are highly dense massive objects. | கருந்துளைகள் விண்மீன்களின் இறுதி நிலை. அவை மிக அதிக அடர்த்தி கொண்ட மிகப் பெரிய நிறையுடைய பொருள்கள்.
Their gravitational force is so strong that no particle, not even light, can escape from them. | அவற்றின் ஈர்ப்பு விசை மிக வலிமையானது. எனவே எந்தத் துகளும், ஒளியும் கூட அவற்றிலிருந்து தப்ப முடியாது.`,function(d,f){d.a(1,0,-9).r(20,16,540,328,'#0d1326',0,0,14);for(var i=0;i<40;i++)d.c(30+(i*137)%520,26+(i*89)%308,1.6+(i%3)*.5,'#dfe7ff',0,0,1);var w=f.c*20;d.x('<g transform="translate(290 180)"><ellipse rx="170" ry="52" fill="none" stroke="#f59a3c" stroke-width="18" opacity=".85" transform="rotate(-12)"/><ellipse rx="140" ry="40" fill="none" stroke="#ffd23f" stroke-width="7" stroke-dasharray="60 24" stroke-dashoffset="'+(-w)+'" transform="rotate(-12)"/></g>').c(290,180,62,'#000','#5b6b8c',2,1);d.a(1,2);d.path('M40,60 C160,70 230,110 262,146','#ffe27a',4).hd(262,146,50,'#ffe27a',12).path('M540,70 C420,60 350,100 322,140','#ffe27a',4).hd(322,140,122,'#ffe27a',12);d.x('<text x="60" y="44" font-size="20" font-weight="600" fill="#ffe27a">'+(f.lang==='ta'?'ஒளி':'light')+'</text>')});
q('r08-q46',8,'X-rays|X – கதிர்கள்','What are X-rays?|X – கதிர்கள் என்றால் என்ன?',r`#D
~ X-rays pass through flesh but not through bone. | X – கதிர்கள் தசையை ஊடுருவும்; எலும்பை ஊடுருவாது.
X-rays are electromagnetic waves of short wavelength, from 0.1 Å to 100 Å. They are produced when fast moving electrons fall on a metal target. | வேகமாகச் செல்லும் எலக்ட்ரான்கள் உலோக இலக்கின் மீது மோதும்போது தோன்றும், 0.1 Å முதல் 100 Å வரை குறுகிய அலைநீளம் கொண்ட மின்காந்த அலைகள் X – கதிர்கள் ஆகும்.
They travel with the velocity of light and are not affected by electric and magnetic fields. | இவை ஒளியின் திசைவேகத்தில் செல்லும்; மின், காந்தப் புலங்களால் பாதிக்கப்படாது.`,function(d,f){d.a(1,0,-9).r(40,90,440,130,'#f4f8fd',M,2.6,60).l([90,130,90,180],R,9).l([390,120,350,190,430,190,430,120,390,120],K,2.6,{f:'#c98a4b'}).t(90,250,'cathode|கேதோடு',R,18).t(440,84,'target|இலக்கு','#8a5a24',18);d.a(1,1);for(var i=0;i<4;i++){var u=(f.c*.8+i*.25)%1;k.el(d,104+u*260,144+(i%3)*12,7)}[0,1,2].forEach(function(i){k.wave(d,352-i*12,186,300-i*50,320,P,6,6,3)});d.t(420,300,'X-rays|X – கதிர்கள்',P,24)});
q('r08-q47',2,'Superconductors|மீக்கடத்திகள்','What are superconductors?|மீக்கடத்திகள் என்றால் என்ன?',r`#D
~ Current flows for ever without any loss. | மின்னோட்டம் எந்த இழப்பும் இன்றித் தொடர்ந்து பாயும்.
The materials which exhibit zero resistance below a certain temperature (critical temperature $T_C$) are called superconductors. | ஒரு குறிப்பிட்ட வெப்பநிலைக்குக் (மாறுநிலை வெப்பநிலை $T_C$) கீழே சுழி மின்தடையைக் காட்டும் பொருள்கள் மீக்கடத்திகள் எனப்படும்.
#E
Mercury below 4.2 K | பாதரசம் (4.2 K க்குக் கீழே)`,function(d,f){d.a(1,0,-9).path('M130,180 a160,76 0 1 0 320,0 a160,76 0 1 0 -320,0',"#2e62b0",22).path('M130,180 a160,76 0 1 0 320,0 a160,76 0 1 0 -320,0','#bfe0fb',15);d.a(1,1);for(var i=0;i<12;i++){var a=i*Math.PI/6+f.c*.9;k.el(d,290+160*Math.cos(a),180+76*Math.sin(a),6.5)}d.t(290,176,'R = 0',G,32).m(290,214,'T < T_C',B,24);k.em(d,90,60,'❄️',46);d.t(290,320,'no loss, no heat|இழப்பு இல்லை, வெப்பம் இல்லை',K,20)});
q('r08-q48',2,'Thermistor|வெப்பமாறு மின்தடை (தெர்மிஸ்டர்)','What is a thermistor?|தெர்மிஸ்டர் என்றால் என்ன?',r`#D
~ Hot: low resistance. Cold: high resistance. | சூடு: மின்தடை குறைவு. குளிர்: மின்தடை அதிகம்.
A semiconductor with a negative temperature coefficient of resistance is called a thermistor. | எதிர்க்குறி வெப்பநிலை மின்தடை எண் கொண்ட குறைகடத்தி, தெர்மிஸ்டர் எனப்படும்.
#N
It is used to measure and control temperature. | வெப்பநிலையை அளக்கவும் கட்டுப்படுத்தவும் இது பயன்படுகிறது.`,function(d){d.a(1,0,-9).l([30,170,90,170],K,4).l([190,170,250,170],K,4).r(90,146,100,48,'#ffe9cc',K,3).l([72,216,196,124,216,124],R,4).m(224,112,'t°',R,24);d.a(1,0,-9).ax(330,290,220,230,'T','R');d.a(1,1,0,1.4).cv(function(x){return Math.exp(-x)},0,3.2,function(x){return 345+x*58},function(y){return 282-y*200},B,5.4)});
q('r08-q49',6,'Snell’s window|ஸ்னெல் சாளரம்','What is Snell’s window (or) radius of illumination?|ஸ்னெல் சாளரம் என்றால் என்ன?',r`#D
~ A fish sees the whole outside world inside this circle. | மீன், வெளி உலகம் முழுவதையும் இந்த வட்டத்திற்குள் காணும்.
When light comes from outside into water, the view for an eye inside the water is restricted to a particular angle equal to the critical angle $i_c$. The illuminated circular area through which the outside is seen is called Snell's window. | நீரின் உள்ளே இருந்து பார்க்கும்போது, வெளி உலகம் மாறுநிலைக் கோணத்திற்குள் ($i_c$) மட்டுமே தெரியும். வெளி உலகம் தெரியும் இந்த ஒளியூட்டப்பட்ட வட்டப் பரப்பு ஸ்னெல் சாளரம் எனப்படும்.`,function(d){d.a(1,0,-9).r(20,120,540,226,'#cfe7fb').l([20,120,560,120],'#2e7bbf',3);k.em(d,290,314,'🐟',46);d.a(1,1).path('M160,120 a130,18 0 1 0 260,0 a130,18 0 1 0 -260,0 Z','#f0a417',3.4,{f:'rgba(255,226,122,.75)'});k.ray(d,[40,112,160,120,280,296],R,3.4);k.ray(d,[540,112,420,120,300,296],R,3.4);k.ray(d,[250,20,272,120,288,292],O,3);k.ray(d,[330,20,308,120,292,292],O,3);d.l([290,120,290,296],M,2,{d:1}).arc(290,296,66,90,126,B,3).m(262,220,'i_c',B,25).t(290,168,'',K,1).t(478,92,'Snell’s window|ஸ்னெல் சாளரம்','#a86a00',19)});
q('r08-q50',7,'Coherent sources|ஓரியல் மூலங்கள்','What are coherent sources?|ஓரியல் மூலங்கள் என்றால் என்ன?',r`#D
~ Two different lamps can never be coherent. | இரு தனித்தனி விளக்குகள் ஒருபோதும் ஓரியல் மூலங்களாக இருக்க முடியாது.
Two light sources are said to be coherent if they produce waves which have the same phase or constant phase difference, same frequency (or wavelength), same waveform and preferably same amplitude. | ஒரே கட்டம் அல்லது மாறாத கட்ட வேறுபாடு, ஒரே அதிர்வெண் (அல்லது அலைநீளம்), ஒரே அலைவடிவம் மற்றும் முடிந்தவரை ஒரே வீச்சு கொண்ட அலைகளை உருவாக்கும் இரு ஒளிமூலங்கள் ஓரியல் மூலங்கள் எனப்படும்.`,function(d,f){d.a(1,0,-9).c(60,110,14,O).c(60,250,14,O).m(60,76,'S_1',O,25).m(60,216,'S_2',O,25);d.a(1,1,0,1.2).cv(function(x){return Math.sin(x-f.c*3)},0,18.8,function(x){return 84+x*24.6},function(y){return 110-y*30},B,4.6,{k:120}).cv(function(x){return Math.sin(x-f.c*3)},0,18.8,function(x){return 84+x*24.6},function(y){return 250-y*30},R,4.6,{k:120});d.t(310,326,'same frequency, same phase|ஒரே அதிர்வெண், ஒரே கட்டம்',G,21)});
q('r08-q51',9,'Crooke’s dark space|க்ரூக்ஸ் கருமைப் பகுதி','What is Crooke’s dark space?|க்ரூக்ஸ் கருமைப் பகுதி என்றால் என்ன?',r`#D
~ At this stage cathode rays are produced. | இந்நிலையில் கேதோடு கதிர்கள் உருவாகும்.
When the pressure in a discharge tube reaches around 0.01 mm of Hg, the positive column disappears. A dark space is formed between anode and cathode. It is called Crooke's dark space. | மின்னிறக்கக் குழாயில் அழுத்தம் சுமார் 0.01 mm Hg ஐ அடையும்போது, நேர்மின் ஒளித்தம்பம் மறைந்துவிடும். ஆனோடிற்கும் கேதோடிற்கும் இடையே ஒரு கருமைப் பகுதி தோன்றும். இது க்ரூக்ஸ் கருமைப் பகுதி எனப்படும்.
The walls of the tube appear green. | குழாயின் சுவர்கள் பச்சை நிறத்தில் ஒளிரும்.`,function(d){d.a(1,0,-9).r(50,90,480,120,'#1b2333','#3fb56b',9,58);d.l([100,122,100,178],R,9).l([480,122,480,178],B,9).l([20,150,100,150],K,3).l([480,150,560,150],K,3).t(100,252,'cathode −|கேதோடு −',R,19).t(480,252,'anode +|ஆனோடு +',B,19).l([290,210,290,262],K,4).t(290,290,'to pump (0.01 mm Hg)|பம்பிற்கு (0.01 mm Hg)',K,18);d.a(1,1).t(290,157,'dark space|கருமைப் பகுதி','W',24).a(1,2).t(290,62,'green walls|பச்சைச் சுவர்கள்','#23874a',20)});
q('r08-q52',9,'Cathode rays|கேதோடு கதிர்கள்','What are cathode rays?|கேதோடு கதிர்கள் என்றால் என்ன?',r`#D
~ J.J. Thomson found that they are electrons. | இவை எலக்ட்ரான்கள் என்பதை ஜெ.ஜெ. தாம்சன் கண்டறிந்தார்.
The invisible rays which come out from the cathode of a discharge tube at a very low pressure (about 0.01 mm of Hg) are called cathode rays. They are a beam of electrons. | மிகக் குறைந்த அழுத்தத்தில் (சுமார் 0.01 mm Hg) மின்னிறக்கக் குழாயின் கேதோடிலிருந்து வெளிவரும் கண்ணுக்குப் புலப்படாத கதிர்கள் கேதோடு கதிர்கள் எனப்படும். இவை எலக்ட்ரான் கற்றைகள் ஆகும்.`,function(d,f){d.a(1,0,-9).r(50,80,480,130,'#f4f8fd',M,3,60).l([104,114,104,176],R,9).l([480,114,480,176],B,9).l([20,145,104,145],K,3).l([480,145,560,145],K,3).t(104,250,'cathode −|கேதோடு −',R,19).t(476,250,'anode +|ஆனோடு +',B,19);d.a(1,1);for(var i=0;i<15;i++){var u=(f.c*.4+i/15)%1;k.el(d,120+u*344,122+(i%3)*23,7)}d.v(220,304,360,304,B,5).t(290,336,'electrons|எலக்ட்ரான்கள்',B,20)});
q('r08-q53',10,'Tank circuit|தொட்டிச் சுற்று','What is a tank circuit?|தொட்டிச் சுற்று என்றால் என்ன?',r`#D
~ $L$ and $C$ together fix the frequency of the oscillator. | அலையியற்றியின் அதிர்வெண்ணை $L$, $C$ இரண்டும் சேர்ந்து தீர்மானிக்கும்.
A circuit with an inductance $L$ and a capacitor $C$ connected in parallel, which generates electrical oscillations, is called LC tank circuit. | ஒரு மின்தூண்டி $L$ மற்றும் மின்தேக்கி $C$ பக்க இணைப்பில் இணைக்கப்பட்டு, மின் அலைவுகளை உருவாக்கும் சுற்று LC தொட்டிச் சுற்று எனப்படும்.
#F
! f = ⟨1¦2π√{LC}⟩`,function(d,f){d.a(1,0,-9);k.cir(d,60,80,190,190,{l:'C:C',r:'L:L'});d.a(1,1).ax(330,170,0,0).v(330,170,560,170,K,2.6).v(330,290,330,50,K,2.6).a(1,1,.2,1.4).cv(function(x){return Math.sin(x-f.c*3)},0,18.8,function(x){return 330+x*11.6},function(y){return 170-y*70},R,4.4,{k:120}).t(445,322,'oscillations|அலைவுகள்',R,20)});
q('r08-q54',7,'Rayleigh’s criterion|ராலேயின் நிபந்தனை','What is Rayleigh’s criterion?|ராலேயின் நிபந்தனையைக் கூறுக.',r`#S
~ Just resolved: we can just see that there are two points. | சரியாகப் பிரித்தறிதல்: இரு புள்ளிகள் உள்ளன என்பதை நாம் அறிய முடியும்.
Two points on an image are said to be just resolved when the central maximum of one diffraction pattern coincides with the first minimum of the other, and vice versa. | ஒரு விளிம்பு விளைவு அமைப்பின் மையப் பெருமம், மற்றொன்றின் முதல் சிறுமத்துடன் பொருந்தும்போது (மற்றும் இதன் மறுதலையாகவும்), பிம்பத்தில் உள்ள அவ்விரு புள்ளிகளும் சரியாகப் பிரித்தறியப்பட்டுள்ளன எனலாம்.`,function(d){var g=function(c){return function(x){var a=Math.PI*(x-c);return Math.abs(a)<1e-6?1:Math.pow(Math.sin(a)/a,2)}},X=function(x){return 290+x*88},Y=function(y){return 280-y*200};d.a(1,0,-9).l([30,280,550,280],K,2.6);d.a(1,1,0,1.2).cv(g(-.5),-2.8,2.8,X,Y,B,5,{k:120}).a(1,1,.4,1.2).cv(g(.5),-2.8,2.8,X,Y,R,5,{k:120});d.a(1,1,1.2).l([X(-.5),70,X(-.5),280],M,2.2,{d:1}).l([X(.5),70,X(.5),280],M,2.2,{d:1}).dm(X(-.5),312,X(.5),312,'r_0').t(120,130,'maximum of 1/minimum of 2|1 இன் பெருமம்/2 இன் சிறுமம்',B,18).t(462,130,'minimum of 1/maximum of 2|1 இன் சிறுமம்/2 இன் பெருமம்',R,18)});
q('r08-q55',7,'Airy’s discs|ஏரி வட்டுகள்','What are Airy’s discs?|ஏரி வட்டுகள் என்றால் என்ன?',r`#D
~ The image of a point through a round hole is not a point. | வட்டத் துளை வழியே ஒரு புள்ளியின் பிம்பம் புள்ளியாக இருக்காது.
A circular slit (aperture) produces a diffraction pattern of concentric circles. These are known as Airy's discs. | வட்ட வடிவத் துளை, பொதுமைய வட்டங்களாக அமைந்த விளிம்பு விளைவு அமைப்பை உருவாக்கும். இவை ஏரி வட்டுகள் எனப்படும்.
#C
First minimum: $a sin θ$ = $1.22 λ$ | முதல் சிறுமம்: $a sin θ$ = $1.22 λ$`,function(d){d.a(1,0,-9).r(40,70,16,90,K).r(40,200,16,90,K).t(60,330,'circular hole|வட்டத் துளை',K,18);k.ray(d,[10,180,48,180,210,180],O,3);d.a(1,1).r(240,30,300,300,'#17130a',K,2.4,8);[[132,.10],[112,0],[96,.24],[78,0],[56,1]].forEach(function(z){d.c(390,180,z[0],z[1]?'rgba(255,210,63,'+z[1]+')':'#17130a',0,0,1)})});
q('r08-q56',5,'Black body|கரும்பொருள்','What is a black body?|கரும்பொருள் என்றால் என்ன?',r`#D
~ A good absorber is also a good emitter. | நன்கு உட்கவரும் பொருள் நன்கு வெளிவிடும் பொருளாகவும் இருக்கும்.
A black body is an object that absorbs all electromagnetic radiations falling on it. It is a perfect absorber and a perfect radiator. | தன் மீது விழும் அனைத்து மின்காந்தக் கதிர்வீச்சுகளையும் உட்கவரும் பொருள் கரும்பொருள் எனப்படும். இது முழுமையான உட்கவர்வான் மற்றும் முழுமையான வெளியிடுவான் ஆகும்.
When heated, it gives a continuous spectrum. | வெப்பப்படுத்தும்போது இது தொடர் நிறமாலையைத் தரும்.`,function(d){d.a(1,0,-9).c(190,180,92,'#111318','#3c4658',4);d.a(1,1);[[20,60,R],[10,130,O],[8,200,G],[20,280,B]].forEach(function(z){k.wave(d,z[0],z[1],106,150+(z[1]-150)*.3,z[2],3,6,3.2)});d.a(1,2).ax(350,300,200,240,'λ','E');d.a(1,2,.2,1.4).cv(function(x){return 3.2*Math.pow(x,-5)/(Math.exp(2/x)-1)*1.1},.16,1.9,function(x){return 350+x*100},function(y){return 300-y*58},R,5)});
q('r08-q57',10,'Modulation|பண்பேற்றம்','What is modulation?|பண்பேற்றம் என்றால் என்ன?',r`#D
~ The high frequency wave carries the voice to long distances. | உயர் அதிர்வெண் அலை, குரலை நெடுந்தொலைவு சுமந்து செல்லும்.
For long distance transmission, the low frequency baseband signal (input signal) is superimposed onto a high frequency radio signal by a process called modulation. | நெடுந்தொலைவுப் பரப்புகைக்காக, குறைந்த அதிர்வெண் கொண்ட அடிக்கற்றைச் சைகையை (உள்ளீட்டுச் சைகை) உயர் அதிர்வெண் கொண்ட ரேடியோ சைகையின் மீது மேற்பொருத்தும் நிகழ்வு பண்பேற்றம் எனப்படும்.
# Types | வகைகள்
Amplitude, frequency and phase modulation | வீச்சு, அதிர்வெண், கட்டப் பண்பேற்றம்`,function(d){var X=function(x){return 200+x*28};function w(y,fn,c,t,z){d.a(1,1,z,1).l([190,y,550,y],M,1.6).cv(fn,0,12.56,X,function(v){return y-v*30},c,3.6,{k:260}).t(100,y+6,t,c,18)}w(66,function(x){return Math.sin(x)},B,'message signal|தகவல் சைகை',0);w(176,function(x){return .8*Math.sin(x*9)},O,'carrier wave|ஊர்தி அலை',.5);w(292,function(x){return (1+.75*Math.sin(x))*.85*Math.sin(x*9)},P,'modulated wave|பண்பேற்றப்பட்ட/அலை',1);d.t(100,122,'+',K,26).t(100,238,'=',K,26)});
q('r08-q58',10,'Doping|மாசூட்டல்','What is doping?|மாசூட்டல் என்றால் என்ன?',r`#D
~ About 100 atoms of impurity for 10 lakh atoms (100 ppm). | 10 இலட்சம் அணுக்களுக்குச் சுமார் 100 மாசு அணுக்கள் (100 ppm).
The process of adding impurities to the intrinsic semiconductor is called doping. | உள்ளார்ந்த குறைகடத்தியுடன் மாசுகளைச் சேர்க்கும் நிகழ்வு மாசூட்டல் எனப்படும்.
It increases the concentration of charge carriers and so the electrical conductivity. | இது மின்னூட்ட ஊர்திகளின் செறிவை அதிகரித்து, மின்கடத்தும் திறனை உயர்த்தும்.
#E
Phosphorus gives n-type. Boron gives p-type. | பாஸ்பரஸ்: n-வகை. போரான்: p-வகை.`,function(d){d.a(1,0,-9);for(var i=0;i<7;i++)for(var j=0;j<4;j++){var s=(i===2&&j===1)||(i===5&&j===2);d.c(80+i*70,90+j*64,22,'#e6d3bd','#8a6a48',2.4).t(80+i*70,97+j*64,'Si',K,18);if(s){d.a(1,1).c(80+i*70,90+j*64,24,P,K,2.6).t(80+i*70,98+j*64,'P','W',21).a(1,0,-9)}}d.a(1,1).v(150,20,206,124,P,4.4).t(120,20,'impurity|மாசு',P,21)});
q('r08-q59',10,'Rectification|திருத்துதல்','What is rectification?|திருத்துதல் என்றால் என்ன?',r`#D
~ A diode allows current in one direction only. | டையோடு மின்னோட்டத்தை ஒரே திசையில் மட்டுமே அனுமதிக்கும்.
The process of converting alternating current into direct current is called rectification. | மாறுதிசை மின்னோட்டத்தை நேர்த்திசை மின்னோட்டமாக மாற்றும் நிகழ்வு திருத்துதல் எனப்படும்.
The device used for this is called a rectifier (p-n junction diode). | இதற்குப் பயன்படும் சாதனம் அலைதிருத்தி (p-n சந்தி டையோடு) எனப்படும்.`,function(d){d.a(1,0,-9).l([20,180,190,180],M,1.8).cv(Math.sin,0,12.56,function(x){return 20+x*13.4},function(y){return 180-y*60},B,5,{k:100}).t(104,290,'ac',B,26);d.l([196,180,240,180],K,3).l([336,180,380,180],K,3);k.dio(d,288,180,0,1.25);d.a(1,1).l([390,180,560,180],M,1.8).cv(function(x){return Math.abs(Math.sin(x))},0,12.56,function(x){return 390+x*13.4},function(y){return 180-y*60},R,5,{k:120}).t(476,290,'dc (pulsating)|dc (துடிப்பு)',R,22)});
q('r08-q60',10,'Internet of Things (IoT)|பொருள்களின் இணையம் (IoT)','What is Internet of Things (IoT)?|பொருள்களின் இணையம் (IoT) என்றால் என்ன?',r`#D
~ Example: switch on the home light from anywhere with a phone. | எ.கா: எங்கிருந்தும் அலைபேசியால் வீட்டு விளக்கை இயக்குதல்.
Internet of Things makes it possible to control various devices from a single device through the internet. | பல்வேறு சாதனங்களை, இணையத்தின் வழியே ஒரே சாதனத்திலிருந்து கட்டுப்படுத்த உதவும் அமைப்பு பொருள்களின் இணையம் ஆகும்.
#E
Home automation using a mobile phone | அலைபேசி மூலம் வீட்டுச் சாதனங்களைத் தானாக இயக்குதல்`,function(d){d.a(1,1);[[290,60],[490,120],[470,290],[110,290],[90,120]].forEach(function(p,i){d.l([290,185,p[0],p[1]],'#9db8ee',4,{d:'9 8'})});d.a(1,0,-9).c(290,185,52,'#eef3fd',B,3);k.em(d,290,187,'📱',54);d.a(1,1,.4);[['💡',290,54],['🌀',494,116],['📺',474,292],['🔒',106,292],['❄️',86,116]].forEach(function(z){d.c(z[1],z[2],40,'W','#b9c3d1',2.4);k.em(d,z[1],z[2]+2,z[0],40)});});
q('r08-q61',9,'Radiocarbon dating|கதிரியக்கக் கார்பன் வயதுக் கணிப்பு','What is radiocarbon dating?|கதிரியக்கக் கார்பன் வயதுக் கணிப்பு என்றால் என்ன?',r`#D
~ After death, carbon-14 is not taken in; it only decays. | இறந்த பின், கார்பன் – 14 உள்ளே வராது; சிதைவு மட்டுமே நிகழும்.
Radioactive dating (or) carbon dating is the method of finding the age of ancient objects using the decay of carbon-14. | கார்பன் – 14 இன் சிதைவைப் பயன்படுத்தி, பழங்காலப் பொருள்களின் வயதைக் கண்டறியும் முறை கதிரியக்கக் கார்பன் வயதுக் கணிப்பு எனப்படும்.
#V
Half-life of carbon-14 = 5730 years | கார்பன் – 14 இன் அரை ஆயுட்காலம் = 5730 ஆண்டுகள்`,function(d){d.a(1,0,-9);k.em(d,90,90,'🌳',80);d.v(150,90,220,90,K,4.4);k.em(d,270,92,'🪵',62);d.v(326,90,396,90,K,4.4);k.em(d,450,92,'🏺',66);d.t(90,160,'living|உயிருள்ளது',G,18).t(270,160,'5730 years/after death|இறந்து 5730/ஆண்டுகளில்',M,17).t(450,160,'11460 years/after death|இறந்து 11460/ஆண்டுகளில்',O,17);d.a(1,1);[[90,16],[270,8],[450,4]].forEach(function(z){for(var i=0;i<16;i++)d.c(z[0]-49+(i%8)*14,206+Math.floor(i/8)*16,5.6,i<z[1]?R:'#e6e9ef',i<z[1]?0:'#c3ccd9',1)});d.t(90,262,'100%',R,20).t(270,262,'50%',R,20).t(450,262,'25%',R,20).m(270,318,r`^{14}C`,R,30)});
q('r08-q62',10,'GPS and its uses|GPS மற்றும் அதன் பயன்கள்','What is GPS? Give its uses.|GPS என்றால் என்ன? அதன் பயன்களைத் தருக.',r`#D
~ At least 4 satellites are needed to find a place. | ஓர் இடத்தைக் கண்டறியக் குறைந்தது 4 செயற்கைக்கோள்கள் தேவை.
GPS is Global Positioning System. It is a navigation satellite system that gives location and time information to a GPS receiver anywhere on or near the Earth. | GPS என்பது உலகளாவிய நிலை அறியும் அமைப்பு. புவியில் எங்கு இருந்தாலும், GPS ஏற்பிக்கு இடம் மற்றும் நேரத் தகவலைத் தரும் வழிகாட்டும் செயற்கைக்கோள் அமைப்பு இது.
# Uses | பயன்கள்
Tracking cars, trucks and buses; counting wild animals; making tunnels and bridges | கார், லாரி, பேருந்துகளைக் கண்காணித்தல்; வனவிலங்குகளைக் கணக்கிடுதல்; சுரங்கப்பாதை, பாலம் அமைத்தல்`,function(d){k.earth(d.a(1,0,-9),300,60);d.a(1,1);[[90,70],[220,36],[360,36],[490,70]].forEach(function(p){k.em(d,p[0],p[1],'🛰️',46);d.l([p[0],p[1]+30,290,258],P,2.6,{d:1})});k.em(d.a(1,0,-9),290,268,'🚗',44);d.a(2,1);k.em(d,120,300,'🚌',38);k.em(d,440,304,'🐘',40);d.t(290,336,'location, time|இடம், நேரம்',K,19)});
})();
