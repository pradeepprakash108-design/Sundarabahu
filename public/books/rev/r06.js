/* Revision notes, 2 marks: One ... */
(function(){var r=String.raw,k=RK,q=k.q,B=k.B,G=k.G,R=k.R,O=k.O,P=k.P,M=k.M,K=k.K;
q('r06-q1',1,'One volt|ஒரு வோல்ட்','Define one volt.|ஒரு வோல்ட் – வரையறு.',r`#D
~ 1 V = 1 J C$^{-1}$ | 1 V = 1 J C$^{-1}$ ஆகும்.
The potential difference between two points is one volt if one joule of work is done to move a charge of one coulomb from one point to the other. | ஒரு கூலூம் மின்னூட்டத்தை ஒரு புள்ளியிலிருந்து மற்றொரு புள்ளிக்குக் கொண்டு செல்ல ஒரு ஜூல் வேலை செய்யப்பட்டால், அப்புள்ளிகளுக்கிடையேயான மின்னழுத்த வேறுபாடு ஒரு வோல்ட் ஆகும்.
#F
! 1 V = ⟨1 J¦1 C⟩`,function(d,f){var x=130+(f.c*60%320);d.a(1,0,-9).c(120,190,8,K).c(460,190,8,K).m(110,240,'B',K,28).m(470,240,'A',K,28).l([120,190,460,190],M,2.4,{d:1});d.a(1,1).q(Math.min(x,440),190,'+',24).t(290,130,'charge 1 C|மின்னூட்டம் 1 C',R,21).v(200,290,390,290,G,6).t(290,330,'work 1 J|வேலை 1 J',G,21).t(290,60,'potential difference 1 V|மின்னழுத்த வேறுபாடு 1 V',B,22)});
q('r06-q2',4,'One henry|ஒரு ஹென்றி','Define one henry.|ஒரு ஹென்றி – வரையறு.',r`#D
~ The unit of inductance is henry (H). | மின்தூண்டல் எண்ணின் அலகு ஹென்றி (H).
The self-inductance of a coil is one henry if a current changing at the rate of 1 A s$^{-1}$ induces an opposing emf of 1 V in it. | ஒரு சுருளில் பாயும் மின்னோட்டம் 1 A s$^{-1}$ என்ற வீதத்தில் மாறும்போது, அதில் 1 V எதிர் மின்னியக்கு விசை தூண்டப்பட்டால், அச்சுருளின் தன்மின்தூண்டல் எண் ஒரு ஹென்றி ஆகும்.
#F
! 1 H = 1 V s A^{-1}`,function(d){d.a(1,0,-9).l([40,200,150,200],K,4).l([430,200,540,200],K,4).coil(150,200,430,200,7,O,6,40).m(290,268,'L = 1 H',O,28).a(1,1).v(52,170,130,170,R,5).t(120,132,'changes by 1 A/in 1 s|1 s இல் 1 A/மாறும்',R,19).t(420,100,'induced emf 1 V|தூண்டப்பட்ட மின்னியக்கு/விசை 1 V',P,19)});
q('r06-q3',9,'One curie|ஒரு கியூரி','Define one curie.|ஒரு கியூரி – வரையறு.',r`#D
~ This is nearly the activity of 1 g of radium. | இது ஏறத்தாழ 1 g ரேடியத்தின் செயல்பாடு.
One curie is the activity of a source which gives $3.7 × 10^{10}$ decays per second. | ஒரு வினாடியில் $3.7 × 10^{10}$ சிதைவுகளைத் தரும் கதிரியக்கப் பொருளின் செயல்பாடு ஒரு கியூரி எனப்படும்.
#F
! 1 Ci = 3.7 × 10^{10} Bq`,function(d,f){d.a(1,0,-9);k.nuc(d,290,180,10,14,13);d.a(1,1);for(var i=0;i<8;i++){var a=i*Math.PI/4+.2,u=((f.c*.35+i*.29)%1);k.wave(d,290+Math.cos(a)*74,180+Math.sin(a)*74,290+Math.cos(a)*142,180+Math.sin(a)*142,i%2?P:O,2.5,5)}d.t(108,40,'decays in 1 s|1 s இல் சிதைவுகள்',K,20).m(108,76,'3.7 × 10^{10}',R,28)});
q('r06-q4',3,'One ampere|ஒரு ஆம்பியர்','Define one ampere.|ஒரு ஆம்பியர் – வரையறு.',r`#D
~ Same direction of current: the wires attract. | மின்னோட்டங்கள் ஒரே திசையில்: கம்பிகள் ஒன்றையொன்று கவரும்.
One ampere is the constant current which, when passed through two infinitely long, straight, parallel conductors kept 1 m apart in vacuum, makes each conductor feel a force of $2 × 10^{-7}$ N per metre length. | வெற்றிடத்தில் 1 m இடைவெளியில் உள்ள, முடிவிலா நீளமுடைய இரு இணை நேர்க்கடத்திகளில் செல்லும்போது, ஒவ்வொரு கடத்தியும் ஓரலகு நீளத்திற்கு $2 × 10^{-7}$ N விசையை உணரச் செய்யும் மாறா மின்னோட்டம் ஒரு ஆம்பியர் ஆகும்.`,function(d){d.a(1,0,-9).l([170,16,170,344],'#c98a4b',12).l([410,16,410,344],'#c98a4b',12);d.a(1,1).v(170,140,170,70,R,6).v(410,140,410,70,R,6).m(116,110,'1 A',R,28).m(466,110,'1 A',R,28).v(184,206,250,206,P,6).v(396,206,330,206,P,6).m(290,188,r`\v{F}`,P,27).t(290,250,'2 × 10⁻⁷ N/for 1 m|1 m க்கு/2 × 10⁻⁷ N',P,20).dm(170,310,410,310,'1 m')});
q('r06-q5',1,'One coulomb|ஒரு கூலூம்','Define one coulomb.|ஒரு கூலூம் – வரையறு.',r`#D
~ One coulomb is a very big charge. | ஒரு கூலூம் என்பது மிகப் பெரிய மின்னூட்டம்.
One coulomb is the charge which repels an equal and similar charge placed 1 m away in vacuum with a force of $9 × 10^9$ N. | வெற்றிடத்தில் 1 m தொலைவில் உள்ள, தனக்குச் சமமான ஓரின மின்துகளை $9 × 10^9$ N விசையுடன் விலக்கும் மின்னூட்டம் ஒரு கூலூம் ஆகும்.`,function(d){d.a(1,0,-9).q(170,160,'+',34).q(410,160,'+',34).a(1,1).m(170,232,'1 C',R,28).m(410,232,'1 C',R,28).v(132,160,40,160,P,7).v(448,160,540,160,P,7).m(84,130,'9 × 10^9 N',P,23).m(496,130,'9 × 10^9 N',P,23).dm(170,286,410,286,'1 m')});
q('r06-q6',3,'One tesla|ஒரு டெஸ்லா','Define one tesla.|ஒரு டெஸ்லா – வரையறு.',r`#D
~ The conductor, the current and the field are at right angles. | கடத்தியும் காந்தப்புலமும் ஒன்றுக்கொன்று செங்குத்து.
The magnetic field is one tesla if a conductor of length 1 m carrying a current of 1 A at right angles to the field feels a force of 1 N. | காந்தப்புலத்திற்குச் செங்குத்தாக வைக்கப்பட்ட, 1 A மின்னோட்டம் பாயும் 1 m நீளமுள்ள கடத்தி 1 N விசையை உணர்ந்தால், அக்காந்தப்புலத்தின் வலிமை ஒரு டெஸ்லா ஆகும்.
#F
! 1 T = 1 N A^{-1} m^{-1}`,function(d){var i,j;d.a(1,0,-9);for(i=0;i<8;i++)for(j=0;j<4;j++)d.fld(80+i*60,64+j*76,'x',B,9);d.m(544,60,r`\v{B}`,B,27);d.l([130,216,450,216],'#c98a4b',13).a(1,1).v(210,248,300,248,R,5).m(334,256,'1 A',R,26).v(290,206,290,96,P,7).m(330,120,'1 N',P,28).dm(130,310,450,310,'1 m')});
q('r06-q7',9,'One atomic mass unit|ஒரு அணுநிறை அலகு','Define atomic mass unit (u).|அணுநிறை அலகு (u) – வரையறு.',r`#D
~ It is used to measure very small masses like atoms. | அணுக்கள் போன்ற மிகச் சிறிய நிறைகளை அளக்கப் பயன்படும்.
One atomic mass unit is 1/12 of the mass of a carbon-12 atom. | கார்பன் – 12 அணுவின் நிறையில் 1/12 பங்கு ஒரு அணுநிறை அலகு எனப்படும்.
#V
! 1 u = 1.66 × 10^{-27} kg = 931 MeV/c^2`,function(d){d.a(1,0,-9);k.nuc(d,150,160,6,6,20);d.t(150,276,'carbon-12 atom|கார்பன் – 12 அணு',K,20).a(1,1).v(262,160,356,160,K,5).m(308,132,'÷ 12',R,28).c(440,160,26,'#e2574c',K,2.4).m(440,232,'1 u',R,30)});
})();
