/* Revision notes, 2 marks: Laws */
(function(){var r=String.raw,k=RK,q=k.q,B=k.B,G=k.G,R=k.R,O=k.O,P=k.P,M=k.M,K=k.K;
q('r01-q1',1,'Coulomb’s law|கூலூம் விதி','State Coulomb’s law in electrostatics.|நிலைமின்னியலில் கூலூம் விதியைக் கூறுக.',r`#S
~ Like charges repel. Unlike charges attract. | ஓரின மின்துகள்கள் விலக்கும். வேறின மின்துகள்கள் கவரும்.
The electrostatic force is directly proportional to the product of the two point charges. | நிலைமின் விசை, இரு புள்ளி மின்துகள்களின் மின்னூட்டங்களின் பெருக்கற்பலனுக்கு நேர்த்தகவில் இருக்கும்.
It is inversely proportional to the square of the distance between them. | அவற்றின் இடைத்தொலைவின் இருமடிக்கு எதிர்த்தகவில் இருக்கும்.
#F
! F = ⟨1¦4πε_0⟩ ⟨q_1q_2¦r^2⟩`,function(d){d.a(1,1).q(130,170,'+',30).q(450,170,'+',30).m(130,232,'q_1',R,28).m(450,232,'q_2',R,28).v(96,170,30,170,P,6).v(484,170,550,170,P,6).m(62,150,r`\v{F}`,P,26).m(518,150,r`\v{F}`,P,26).a(1,2).dm(130,280,450,280,'r')});
q('r01-q2',1,'Gauss law|காஸ் விதி','State Gauss law.|காஸ் விதியைக் கூறுக.',r`#S
~ Only the charge inside the closed surface is counted. | மூடிய பரப்பின் உள்ளே இருக்கும் மின்னூட்டம் மட்டுமே கணக்கில் வரும்.
The total electric flux through a closed surface is equal to $⟨1¦ε_0⟩$ times the net charge inside the surface. | ஒரு மூடிய பரப்பின் வழியே செல்லும் மொத்த மின்பாயம், அப்பரப்பின் உள்ளே உள்ள நிகர மின்னூட்டத்தின் $⟨1¦ε_0⟩$ மடங்கிற்குச் சமம்.
#F
! Φ_E = ∮ \v{E} . d\v{A} = ⟨Q_{encl}¦ε_0⟩`,function(d){d.a(1,0,-9).path('M130,180 C130,70 230,40 310,52 C420,66 460,130 440,200 C420,290 330,318 240,304 C170,294 130,260 130,180 Z',B,3.4,{f:'rgba(29,78,216,.10)'});d.a(1,1);for(var i=0;i<10;i++){var a=i*Math.PI/5;d.v(290+Math.cos(a)*32,180+Math.sin(a)*32,290+Math.cos(a)*(i%5?166:210),180+Math.sin(a)*(i%5?158:150),P,3.4)}d.a(1,0,-9).q(290,180,'+',22).m(338,170,'Q',R,27);d.a(1,1).t(505,60,'closed/surface|மூடிய/பரப்பு',B,19).m(488,300,r`\v{E}`,P,27)});
q('r01-q3',3,'Ampere’s circuital law|ஆம்பியரின் சுற்று விதி','State Ampere’s circuital law.|ஆம்பியரின் சுற்று விதியைக் கூறுக.',r`#S
~ Go once around the closed loop and add $\v{B}$ . $d\v{l}$. | மூடிய வளையத்தை ஒருமுறை சுற்றி $\v{B}$ . $d\v{l}$ மதிப்புகளைக் கூட்ட வேண்டும்.
The line integral of the magnetic field over a closed loop is $μ_0$ times the net current enclosed by the loop. | ஒரு மூடிய வளையத்தின் மீதான காந்தப்புலத்தின் கோட்டுவழித் தொகையீடு, அவ்வளையத்தால் சூழப்பட்ட நிகர மின்னோட்டத்தின் $μ_0$ மடங்கிற்குச் சமம்.
#F
! ∮ \v{B} . d\v{l} = μ_0 I_{encl}`,function(d){d.a(1,0,-9).l([290,350,290,226],K,9).a(1,1).path('M130,200 a160,58 0 1 0 320,0 a160,58 0 1 0 -320,0',B,4).a(1,0,-9).l([290,200,290,14],K,9).v(290,110,290,46,R,6).m(318,64,'I',R,30).a(1,1).hd(290,258,0,B,13).hd(290,142,180,B,13).m(470,176,r`\v{B}`,B,28).t(110,300,'closed loop|மூடிய வளையம்',B,19).a(1,1,.8).v(392,246,434,226,O,5).m(462,254,r`d\v{l}`,O,25)});
q('r01-q4',5,'Ampere–Maxwell law|ஆம்பியர் – மேக்ஸ்வெல் விதி','State Ampere–Maxwell law.|ஆம்பியர் – மேக்ஸ்வெல் விதியைக் கூறுக.',r`#S
~ Between the plates there is no moving charge, but the changing field gives a displacement current. | தட்டுகளுக்கிடையே மின்துகள் செல்லாது; ஆனால் மாறும் மின்புலம் இடப்பெயர்ச்சி மின்னோட்டத்தைத் தரும்.
A magnetic field is produced by the conduction current $I_c$ and also by the displacement current $I_d$. | கடத்து மின்னோட்டம் $I_c$ மற்றும் இடப்பெயர்ச்சி மின்னோட்டம் $I_d$ ஆகிய இரண்டும் காந்தப்புலத்தை உருவாக்கும்.
#F
! ∮ \v{B} . d\v{l} = μ_0 (I_c + I_d)
where $I_d$ = $ε_0 ⟨dΦ_E¦dt⟩$ | இங்கு $I_d$ = $ε_0 ⟨dΦ_E¦dt⟩$`,function(d,f){d.a(1,0,-9).l([20,180,226,180],K,6).l([354,180,560,180],K,6).r(214,70,14,220,'#f6c9c4',R,2.6).r(352,70,14,220,'#cbdafb',B,2.6);[100,140,180,220,260].forEach(function(y){d.t(202,y+7,'+',R,20).t(380,y+7,'−',B,20)});d.a(1,1);d.fl([20,180,214,180],50,R).fl([366,180,560,180],50,R).v(70,150,140,150,R,5).m(105,136,'I_c',R,26).v(430,150,500,150,R,5).m(465,136,'I_c',R,26).a(1,1,1.4);[105,145,215,255].forEach(function(y){d.v(236,y,344,y,P,3.4)});d.m(290,190,'I_d',P,28).m(290,54,r`\v{E}`,P,25)});
q('r01-q5',2,'Ohm’s law|ஓம் விதி','State Ohm’s law.|ஓம் விதியைக் கூறுக.',r`#S
~ The graph between $V$ and $I$ is a straight line. | $V$ – $I$ வரைபடம் ஒரு நேர்க்கோடு.
At constant temperature, the current through a conductor is directly proportional to the potential difference across its ends. | மாறாத வெப்பநிலையில், கடத்தியின் வழியே பாயும் மின்னோட்டம் அதன் முனைகளுக்கிடையேயான மின்னழுத்த வேறுபாட்டிற்கு நேர்த்தகவில் இருக்கும்.
#F
! V = I R
$R$ is the resistance of the conductor. | $R$ என்பது கடத்தியின் மின்தடை.`,function(d){d.a(1,0,-9);k.cir(d,40,90,200,170,{t:'R:R',b:'E',r:'A'});d.l([88,90,88,38,192,38,192,90],K,3).met(140,38,'V',20);d.a(1,1).v(60,150,60,200,R,4).m(82,184,'I',R,24).a(1,1,.6).ax(340,290,200,220,'I','V').a(1,1,1,1.2).l([340,290,520,110],B,5)});
q('r01-q6',4,'Lenz’s law|லென்ஸ் விதி','State Lenz’s law.|லென்ஸ் விதியைக் கூறுக.',r`#S
~ N pole comes near, so the near face of the coil becomes N and pushes it back. | வடமுனை நெருங்கும்போது, சுருளின் அருகு முகமும் வடமுனையாகி அதைத் தள்ளும்.
The direction of the induced current is such that it always opposes the cause of its production. | தூண்டப்பட்ட மின்னோட்டத்தின் திசை, அதை உருவாக்கிய காரணத்தை எப்போதும் எதிர்க்கும் விதத்தில் இருக்கும்.
#F
! ε = −⟨d(NΦ_B)¦dt⟩
The minus sign shows the opposition. | கழித்தல் குறி எதிர்ப்பைக் காட்டும்.`,function(d,f){var x=130+Math.min(1,f.c%4/2.4)*50;d.a(1,0,-9);for(var i=0;i<6;i++)d.path('M'+(370+i*26)+',90 a18,80 0 1 0 .1,0',O,5);d.mag(x,170,170,56,'SN').v(x-60,112,x+30,112,K,5).t(x-10,92,'moves in|உள்ளே வருகிறது',K,18).a(1,1).t(340,72,'N',R,28).v(330,240,262,240,P,6).t(300,282,'opposes|எதிர்க்கும்',P,20).l([372,250,372,310,500,310,500,250],K,3).met(436,310,'G',21)});
q('r01-q7',2,'Joule’s law of heating|ஜூல் வெப்ப விதி','State Joule’s law of heating.|ஜூல் வெப்ப விதியைக் கூறுக.',r`#S
~ More current, more resistance or more time gives more heat. | மின்னோட்டம், மின்தடை, நேரம் அதிகமானால் வெப்பமும் அதிகமாகும்.
The heat produced by a current is directly proportional to | மின்னோட்டத்தினால் உருவாகும் வெப்பம்,
(i) the square of the current, (ii) the resistance and (iii) the time of flow. | (i) மின்னோட்டத்தின் இருமடி, (ii) மின்தடை, (iii) மின்னோட்டம் பாயும் நேரம் ஆகியவற்றிற்கு நேர்த்தகவில் இருக்கும்.
#F
! H = I^2 R t`,function(d,f){d.a(1,0,-9).l([30,230,190,230],K,4).l([390,230,550,230],K,4);var w=.55+.25*Math.sin(f.c*3);d.a(1,1).r(180,180,220,100,'rgba(245,154,60,'+(w*.5).toFixed(2)+')',0,0,30);d.a(1,0,-9).l([190,230,205,195,235,265,265,195,295,265,325,195,355,265,375,195,390,230],R,6);d.m(290,310,'R',R,28).v(80,204,150,204,B,5).m(112,188,'I',B,28);d.a(1,1);[230,290,350].forEach(function(x,i){k.wave(d,x,166,x,92-(i%2)*20,O,2,7)});d.t(290,54,'heat|வெப்பம்',O,22)});
q('r01-q8',6,'Snell’s law|ஸ்னெல் விதி','State Snell’s law.|ஸ்னெல் விதியைக் கூறுக.',r`#S
~ $i$ and $r$ are measured from the normal. | $i$, $r$ கோணங்கள் செங்குத்துக்கோட்டிலிருந்து அளக்கப்படும்.
The ratio of the sine of the angle of incidence to the sine of the angle of refraction is equal to the ratio $n_2$ to $n_1$ of the refractive indices. | முதல் ஊடகத்தின் படுகோணத்தின் சைன் மதிப்பிற்கும், இரண்டாவது ஊடகத்தின் விலகுகோணத்தின் சைன் மதிப்பிற்கும் உள்ள தகவு, ஒளிவிலகல் எண்களின் தகவிற்குச் ($n_2$ : $n_1$) சமம்.
#F
! ⟨sin i¦sin r⟩ = ⟨n_2¦n_1⟩
or $n_1$ $sin i$ = $n_2$ $sin r$ | (அல்லது) $n_1$ $sin i$ = $n_2$ $sin r$`,function(d){d.a(1,0,-9).r(40,180,500,164,'#dbeefc').l([40,180,540,180],K,3).l([290,20,290,340],M,2.2,{d:1}).m(76,60,'n_1',K,26).m(76,320,'n_2',K,26).t(400,60,'air|காற்று',M,18).t(150,320,'water|நீர்',M,18);d.a(1,1);k.ray(d,[130,30,290,180],R,3.6);k.ray(d,[290,180,372,334],R,3.6);d.arc(290,180,56,90,137,B,3).m(256,108,'i',B,28).arc(290,180,60,270,298,G,3).m(314,266,'r',G,28)});
q('r01-q9',3,'Coulomb’s law of magnetism|காந்தவியலில் கூலூம் விதி','State Coulomb’s inverse square law of magnetism.|காந்தவியலின் கூலூம் எதிர்த்தகவு இருமடி விதியைக் கூறுக.',r`#S
~ Like poles repel. Unlike poles attract. | ஓரின முனைகள் விலக்கும். வேறின முனைகள் கவரும்.
The force between two magnetic poles is directly proportional to the product of their pole strengths. | இரு காந்த முனைகளுக்கு இடையேயான விசை, முனை வலிமைகளின் பெருக்கற்பலனுக்கு நேர்த்தகவில் இருக்கும்.
It is inversely proportional to the square of the distance between them. | அவற்றின் இடைத்தொலைவின் இருமடிக்கு எதிர்த்தகவில் இருக்கும்.
#F
! F = ⟨μ_0¦4π⟩ ⟨q_{mA} q_{mB}¦r^2⟩`,function(d){d.a(1,0,-9).mag(120,150,180,60,'SN').mag(460,150,180,60,'NS');d.a(1,1).v(180,92,100,92,P,6).v(400,92,480,92,P,6).m(140,74,r`\v{F}`,P,25).m(440,74,r`\v{F}`,P,25).m(190,222,'q_{mA}',R,26).m(390,222,'q_{mB}',R,26).a(1,2).dm(204,270,376,270,'r').t(290,330,'like poles repel|ஓரின முனைகள் விலக்கும்',P,20)});
q('r01-q11',3,'Fleming’s left hand rule|பிளெமிங்கின் இடக்கை விதி','State Fleming’s left hand rule.|பிளெமிங்கின் இடக்கை விதியைக் கூறுக.',r`# Stretch the thumb, forefinger and middle finger of the left hand at right angles to each other | இடக்கையின் பெருவிரல், சுட்டுவிரல், நடுவிரல் ஆகியவற்றை ஒன்றுக்கொன்று செங்குத்தாக நீட்டவும்
Forefinger: direction of the magnetic field | சுட்டுவிரல்: காந்தப்புலத்தின் திசை
Middle finger: direction of the current | நடுவிரல்: மின்னோட்டத்தின் திசை
Thumb: direction of the force on the conductor | பெருவிரல்: கடத்தி உணரும் விசையின் திசை`,function(d){d.a(1,0,-9).c(290,202,40,'#eab38c');d.a(1,3).l([290,196,290,62],'#eab38c',28).v(290,120,290,22,R,6).m(318,50,r`\v{F}`,R,28).t(400,50,'thumb|பெருவிரல்',R,20,'start');d.a(1,1).l([290,200,436,190],'#eab38c',26).v(400,192,510,184,B,6).m(538,192,r`\v{B}`,B,28).t(450,236,'forefinger|சுட்டுவிரல்',B,20);d.a(1,2).l([290,204,206,278],'#eab38c',26).v(228,258,146,330,G,6).m(126,340,'I',G,29).t(120,250,'middle finger|நடுவிரல்',G,20)});
q('r01-q12',4,'Fleming’s right hand rule|பிளெமிங்கின் வலக்கை விதி','State Fleming’s right hand rule.|பிளெமிங்கின் வலக்கை விதியைக் கூறுக.',r`# Stretch the thumb, forefinger and middle finger of the right hand at right angles to each other | வலக்கையின் பெருவிரல், சுட்டுவிரல், நடுவிரல் ஆகியவற்றை ஒன்றுக்கொன்று செங்குத்தாக நீட்டவும்
Forefinger: direction of the magnetic field | சுட்டுவிரல்: காந்தப்புலத்தின் திசை
Thumb: direction of motion of the conductor | பெருவிரல்: கடத்தி இயங்கும் திசை
Middle finger: direction of the induced current | நடுவிரல்: தூண்டப்பட்ட மின்னோட்டத்தின் திசை`,function(d){d.a(1,0,-9).c(290,202,40,'#eab38c');d.a(1,2).l([290,196,290,62],'#eab38c',28).v(290,120,290,22,R,6).m(318,50,r`\v{v}`,R,28).t(276,50,'thumb|பெருவிரல்',R,20,'end');d.a(1,1).l([290,200,144,190],'#eab38c',26).v(180,192,70,184,B,6).m(44,192,r`\v{B}`,B,28).t(130,236,'forefinger|சுட்டுவிரல்',B,20);d.a(1,3).l([290,204,374,278],'#eab38c',26).v(352,258,434,330,G,6).m(456,340,'I',G,29).t(462,252,'middle finger|நடுவிரல்',G,20)});
q('r01-q13',3,'Maxwell’s right hand cork screw rule|மேக்ஸ்வெல் வலக்கைத் திருகு விதி','State Maxwell’s right hand cork screw rule.|மேக்ஸ்வெல் வலக்கைத் திருகு விதியைக் கூறுக.',r`#S
~ Turn a screw: it goes forward with the current, and it turns with the field. | திருகு முன்னேறும் திசை மின்னோட்டம்; அது சுழலும் திசை காந்தப்புலம்.
Rotate a right-handed screw so that it advances in the direction of the current. | வலக்கைத் திருகை, அது மின்னோட்டத்தின் திசையில் முன்னேறுமாறு சுழற்றவும்.
The direction of rotation of the screw gives the direction of the magnetic field. | திருகு சுழலும் திசை, காந்தப்புலத்தின் திசையைக் கொடுக்கும்.`,function(d,f){d.a(1,0,-9).r(262,226,56,84,'#c98a4b',K,2.6,8);d.r(281,96,18,132,'#c5ccd6',K,2.4);for(var i=0;i<8;i++)d.l([279,214-i*15,301,206-i*15],K,2.4);d.l([281,96,290,70,299,96],K,2.4,{f:'#c5ccd6'});d.a(1,1).v(290,62,290,14,R,6).m(318,40,'I',R,30).a(1,2).path('M172,166 a118,36 0 0 0 236,0',B,4.4).path('M172,166 a118,36 0 0 1 96,-35 M312,131 a118,36 0 0 1 96,35',B,4.4,{d:1}).hd(300,202,0,B,14).m(440,172,r`\v{B}`,B,30).t(470,236,'direction of/rotation|சுழலும்/திசை',B,18)});
q('r01-q14',9,'Law of radioactive decay|கதிரியக்கச் சிதைவு விதி','State the law of radioactive decay.|கதிரியக்கச் சிதைவு விதியைக் கூறுக.',r`#S
~ More nuclei now, more decays per second now. | அணுக்கருக்கள் அதிகம் இருந்தால் சிதைவு வீதமும் அதிகம்.
At any instant, the number of decays per second is directly proportional to the number of nuclei present at that instant. | எந்த ஒரு கணத்திலும், ஓரலகு நேரத்தில் சிதைவடையும் அணுக்கருக்களின் எண்ணிக்கை, அக்கணத்தில் உள்ள மொத்த அணுக்கருக்களின் எண்ணிக்கைக்கு நேர்த்தகவில் இருக்கும்.
#F
! ⟨dN¦dt⟩ = −λN
This gives $N$ = $N_0 e^{-λt}$. | இதிலிருந்து $N$ = $N_0 e^{-λt}$.
$λ$ is the decay constant. | $λ$ என்பது சிதைவு மாறிலி.`,function(d){d.a(1,0,-9).ax(80,300,430,250,'t','N').m(52,92,'N_0',R,24);d.a(1,1,0,2).cv(function(x){return Math.exp(-x)},0,4,function(x){return 80+x*98},function(y){return 300-y*216},B,5);d.a(1,1,.4);for(var i=0;i<16;i++)d.c(300+(i%8)*26,86+Math.floor(i/8)*28,9,i<11?'#e2574c':'#dfe4ec',i<11?R:M,2);d.t(390,164,'nuclei left|மீதமுள்ள அணுக்கருக்கள்',R,18)});
})();
