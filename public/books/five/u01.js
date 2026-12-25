(function(){var r=String.raw,R='#c2261b',B='#1d4ed8',G='#0a7050',O='#c2620a',P='#7c3aed';
/* straight field lines from left to right */
function fl(d,y0,y1,k,x1,x2,c){for(var i=0;i<k;i++){var y=y0+(y1-y0)*i/(k-1);d.l([x1,y,x2,y],c||'M',2).hd((x1+x2)/2-40,y,0,c||'M',9)}}
function row(d,s,x,y,dx,dy,k,z){for(var i=0;i<k;i++)d.t(x+dx*i,y+dy*i,s,s==='+'?'R':'B',z||20)}

FM.q('u01-q1',{t:['Properties of electric charge','மின்துகள்களின் அடிப்படைப் பண்புகள்'],q:['Discuss the basic properties of electric charges.','மின்துகள்களின் அடிப்படைப் பண்புகள் குறித்து விவாதிக்க.'],c:{},
s:r`# Electric charge | மின்னூட்டம்
~ Like charges push each other away. Unlike charges pull each other. | ஓரின மின்துகள்கள் விலக்குகின்றன. வேறின மின்துகள்கள் கவர்கின்றன.
Like mass, electric charge is a basic property of particles. Its SI unit is coulomb (C). | நிறையைப் போலவே, மின்னூட்டமும் துகள்களின் அடிப்படைப் பண்பு. இதன் SI அலகு கூலூம் (C).
There are two kinds of charge: positive (+) and negative (−). | மின்னூட்டம் இரு வகைப்படும்: நேர் மின்னூட்டம் (+), எதிர் மின்னூட்டம் (−).
Like charges repel. Unlike charges attract. | ஓரின மின்துகள்கள் ஒன்றையொன்று விலக்கும். வேறின மின்துகள்கள் ஒன்றையொன்று கவரும்.
# Conservation of charge | மின்னூட்ட மாறாத்தன்மை
~ Electrons only move from the glass to the silk. No charge is made or lost. | எலக்ட்ரான்கள் கண்ணாடியிலிருந்து பட்டுக்கு இடம் மாறுகின்றன. மின்னூட்டம் உருவாவதோ அழிவதோ இல்லை.
Electric charge can neither be created nor destroyed. It can only be transferred from one body to another. | மின்னூட்டத்தை ஆக்கவோ அழிக்கவோ இயலாது. ஒரு பொருளிலிருந்து மற்றொரு பொருளுக்கு இடமாற்றம் செய்ய மட்டுமே முடியும்.
When a glass rod is rubbed with silk, electrons go from the glass to the silk. | கண்ணாடித் தண்டைப் பட்டுத் துணியால் தேய்க்கும்போது, எலக்ட்ரான்கள் கண்ணாடியிலிருந்து பட்டுக்குச் செல்கின்றன.
The total charge in the universe is constant. In any process, the net change in charge is zero. | பிரபஞ்சத்தின் மொத்த மின்னூட்டம் மாறாது. எந்த நிகழ்விலும் மொத்த மின்னூட்ட மாற்றம் சுழி.
# Quantisation of charge | மின்னூட்டத்தின் குவாண்டமாக்கல்
~ Charge comes only in whole steps of $e$. There is no half $e$. | மின்னூட்டம் $e$ இன் முழு மடங்குகளாக மட்டுமே இருக்கும்.
The charge on any object is a whole-number multiple of the basic charge $e$. | எந்தப் பொருளின் மின்னூட்டமும் அடிப்படை மதிப்பு $e$ இன் முழு மடங்காகவே இருக்கும்.
= q = n e
Here $n$ is an integer: 0, ±1, ±2, ±3 ... | இங்கு $n$ ஒரு முழு எண்: 0, ±1, ±2, ±3 ...
= e = 1.6 × 10^{-19} "C"
The charge of an electron is $-e$ and that of a proton is $+e$. | எலக்ட்ரானின் மின்னூட்டம் $-e$; புரோட்டானின் மின்னூட்டம் $+e$.`,
d:function(d,f){
 d.s(1,function(){var w=14*Math.sin(f.c*2);
  d.a(1,2);[[90,'+','+',-1],[215,'-','-',-1],[340,'+','-',1]].forEach(function(a,i){d.a(1,2,i===0?0:i===1?.6:1);var m=d.p(1,3)*(18+w)*a[3],y=a[0];
   d.q(230+m,y,a[1],26).q(350-m,y,a[2],26);d.a(1,3);if(a[3]<0)d.v(195+m,y,125+m,y,O).v(385-m,y,455-m,y,O);else d.v(265+m,y,282+m,y,O,4,{full:1}).v(315-m,y,298-m,y,O,4,{full:1})});
  d.a(1,3,.4).t(290,150,'repel|விலக்கல்','K',20).t(290,275,'repel|விலக்கல்','K',20).t(290,400,'attract|கவர்தல்','K',20)});
 d.s(2,function(){d.a(2).r(60,110,460,54,'lb','B',3,27).t(290,84,'glass rod|கண்ணாடித் தண்டு','K',21).path('M150,320 q60,-34 140,0 t140,0 v80 q-70,30 -140,0 t-140,0 Z','P',3,{f:'lp'}).t(290,455,'silk cloth|பட்டுத் துணி','K',21);
  for(var i=0;i<4;i++){var p=d.p(2,2,i*.4,1.6),x=140+i*100;d.a(2).q(x,137,'+',13);d.x('<g transform="translate('+((195+i*63)-x-26)*p+' '+(360-137)*p+')">');d.q(x+26,137,'-',11);d.x('</g>')}
  d.a(2,3).m(505,212,'+4e',R,28).m(500,300,'-4e',B,28).t(110,240,'total/= 0|மொத்தம்/= 0','G',24)});
 d.s(3,function(){d.a(3);[1,2,3,4].forEach(function(n,i){d.a(3,2,i*.35);var x=95+i*130,h=n*52;d.v(x,400,x,392-h,R,5);for(var j=0;j<n;j++)d.q(x,374-j*52,'+',17);d.m(x,440,n===1?'e':n+'e',R,28)});
  d.a(3,2).l([30,400,550,400],'K',3).a(3,4).t(290,70,'one step = 1.6 × 10^{-19} C|ஒரு படி = 1.6 × 10^{-19} C','K',24)})}});

FM.q('u01-q2',{t:['Coulomb’s law','கூலூம் விதி'],q:['Explain in detail Coulomb’s law and its various aspects.','கூலூம் விதி மற்றும் அதன் பல்வேறு தன்மைகள் குறித்து விரிவாகக் கூறுக.'],c:{},
s:r`# Statement of the law | விதி
~ $\h{r}_{12}$ is the unit vector from $q_1$ to $q_2$. | $\h{r}_{12}$ என்பது $q_1$ இலிருந்து $q_2$ நோக்கிய ஓரலகு வெக்டர்.
Take two point charges $q_1$ and $q_2$ at rest in vacuum, at a distance $r$. | வெற்றிடத்தில் $r$ தொலைவில் நிலையாக உள்ள $q_1$, $q_2$ என்ற இரு புள்ளி மின்துகள்களைக் கருதுக.
The electrostatic force is directly proportional to the product of the charges and inversely proportional to the square of the distance. | நிலைமின் விசை, மின்துகள்களின் பெருக்கற்பலனுக்கு நேர்த்தகவிலும், தொலைவின் இருமடிக்கு எதிர்த்தகவிலும் இருக்கும்.
Force on $q_2$ due to $q_1$: | $q_1$ ஆல் $q_2$ மீது செயல்படும் விசை:
= \v{F}_{21} = k ⟨q_1q_2¦r^2⟩ \h{r}_{12} #1
# The constant k | மாறிலி k
The force acts along the line joining the two charges. | விசை, இரு மின்துகள்களை இணைக்கும் கோட்டின் வழியே செயல்படும்.
= k = ⟨1¦4πε_0⟩ = 9 × 10^9 "N m^2 C^{-2}"
$ε_0$ is the permittivity of free space. | $ε_0$ என்பது வெற்றிடத்தின் விடுதிறன்.
= ε_0 = 8.85 × 10^{-12} "C^2 N^{-1} m^{-2}"
# Force and distance | விசையும் தொலைவும்
~ Distance 2 times → force 4 times smaller. | தொலைவு 2 மடங்கு → விசை 4 மடங்கு குறையும்.
When the distance is doubled, the force becomes one-fourth. | தொலைவை இருமடங்காக்கினால், விசை நான்கில் ஒரு பங்காகும்.
= F ∝ ⟨1¦r^2⟩
# Force in a medium | ஊடகத்தில் விசை
In a medium of permittivity $ε$, | விடுதிறன் $ε$ கொண்ட ஊடகத்தில்,
= \v{F}_{21} = ⟨1¦4πε⟩ ⟨q_1q_2¦r^2⟩ \h{r}_{12}
Since $ε$ > $ε_0$, the force in a medium is always less than in vacuum. | $ε$ > $ε_0$ என்பதால், ஊடகத்தில் விசை வெற்றிடத்தில் உள்ளதை விடக் குறைவு.
= "Relative permittivity|சார்பு விடுதிறன்" ε_r = ⟨ε¦ε_0⟩
# Other aspects | பிற தன்மைகள்
~ The two forces are equal and opposite. | இரு விசைகளும் சமம்; எதிரெதிர்த் திசை.
It obeys Newton’s third law. | இது நியூட்டனின் மூன்றாம் விதிக்கு உட்பட்டது.
= \v{F}_{12} = -\v{F}_{21}
Gravitational force is always attractive. Coulomb force can attract or repel. | ஈர்ப்பு விசை எப்போதும் கவரும். கூலூம் விசை கவரலாம் அல்லது விலக்கலாம்.
Coulomb force is much stronger than gravitational force and it depends on the medium. | கூலூம் விசை ஈர்ப்பு விசையை விட மிக வலிமையானது; அது ஊடகத்தைச் சார்ந்தது.
The law is true only for point charges. | இவ்விதி புள்ளி மின்துகள்களுக்கு மட்டுமே பொருந்தும்.`,
d:function(d,f){
 var st=f.i+1,q=d.p(3,1,.4,1.6),x2=st===3?290+q*200:st>3?390:430,y=230,x1=st===3?90:130,F=st===3?120/Math.pow((290+q*200-90)/200,2):st===4?120-60*d.p(4,3):st===5?95:95;
 if(st===4)d.a(4,1).r(40,130,500,210,'lb','B',2,14).t(290,370,'medium (ε)|ஊடகம் (ε)','B',22);
 d.a(1,1).l([x1,y,x2,y],'M',2.5,{d:1}).q(x1,y,'+',26).q(x2,y,'+',26).m(x1,y+58,'q_1',R,28).m(x2,y+58,'q_2',R,28);
 d.a(1,1,.8).dm(x1,y-62,x2,y-62,'r').l([x1,y-34,x1,y-74],'M',2).l([x2,y-34,x2,y-74],'M',2);
 if(st<3)d.a(1,3).v(x2+30,y,x2+30+F,y,O,6).m(x2+80,y-22,r`\v{F}_{21}`,O,28);
 if(st===1)d.a(1,4).v(x1+30,y,x1+92,y,G,5).m(x1+64,y+36,r`\h{r}_{12}`,G,26);
 if(st===3){d.a(3).v(x2+30,y,x2+30+Math.min(F,520-x2+40),y,O,6,{full:1});d.a(3,1).m(290,370,q>.9?'F → F / 4':'F',O,34)}
 if(st===4)d.a(4).v(x2+30,y,x2+30+F,y,O,6,{full:1}).m(x2+70,y-22,r`\v{F}_{21}`,O,28);
 if(st===5)d.a(5,2).v(x2+30,y,x2+125,y,O,6).m(x2+78,y-22,r`\v{F}_{21}`,O,28).v(x1-30,y,x1-122,y,B,6).m(x1-74,y-22,r`\v{F}_{12}`,B,28);
}});

FM.q('u01-q3',{t:['Electric field','மின்புலம்'],q:['Define ‘electric field’ and discuss its various aspects.','மின்புலத்தை வரையறுத்து அதன் பல்வேறு தன்மைகளை விவாதிக்க.'],c:{},
s:r`# Definition | வரையறை
~ $q$ is the source charge. $q_0$ is a small test charge. | $q$ என்பது மூல மின்துகள். $q_0$ என்பது சிறிய சோதனை மின்துகள்.
The electric field at a point P is the force experienced by a unit charge placed at that point. | P என்ற புள்ளியில் வைக்கப்படும் ஓரலகு மின்துகள் உணரும் விசையே அப்புள்ளியின் மின்புலம் ஆகும்.
= \v{F} = ⟨1¦4πε_0⟩ ⟨qq_0¦r^2⟩ \h{r}
= \v{E} = ⟨\v{F}¦q_0⟩ = ⟨1¦4πε_0⟩ ⟨q¦r^2⟩ \h{r} #1
It is a vector. Its SI unit is newton per coulomb (N C⁻¹). | இது ஒரு வெக்டர் அளவு. SI அலகு நியூட்டன் / கூலூம் (N C⁻¹).
# Direction of the field | மின்புலத்தின் திசை
If $q$ is positive, the field points away from it. | $q$ நேர் மின்துகள் எனில், மின்புலம் வெளிநோக்கி இருக்கும்.
If $q$ is negative, the field points towards it. | $q$ எதிர் மின்துகள் எனில், மின்புலம் உள்நோக்கி இருக்கும்.
# Force on a charge in the field | மின்புலத்தில் உள்ள மின்துகள் மீது விசை
A charge $q_0$ placed in the field $\v{E}$ experiences a force | $\v{E}$ என்ற மின்புலத்தில் வைக்கப்படும் $q_0$ உணரும் விசை
= \v{F} = q_0 \v{E}
The field does not depend on $q_0$. It depends only on the source charge $q$. | மின்புலம் $q_0$ ஐச் சார்ந்ததல்ல. அது மூல மின்துகள் $q$ ஐ மட்டுமே சார்ந்தது.
$q_0$ must be very small, so that it does not disturb the source charge. | மூல மின்துகளைப் பாதிக்காத வகையில் $q_0$ மிகச் சிறியதாக இருக்க வேண்டும்.
# Field and distance | மின்புலமும் தொலைவும்
~ Longer arrow means stronger field. | நீளமான அம்புக்குறி என்றால் வலிமையான மின்புலம்.
As the distance increases, the strength of the field decreases. | தொலைவு அதிகரித்தால் மின்புலத்தின் வலிமை குறையும்.
= E ∝ ⟨1¦r^2⟩
# Two kinds of field | மின்புலத்தின் இரு வகைகள்
Uniform field: same magnitude and same direction at all points. | சீரான மின்புலம்: எல்லாப் புள்ளிகளிலும் ஒரே எண்மதிப்பும் ஒரே திசையும் இருக்கும்.
Non-uniform field: magnitude or direction changes from point to point. The field of a point charge is non-uniform. | சீரற்ற மின்புலம்: எண்மதிப்போ திசையோ புள்ளிக்குப் புள்ளி மாறும். புள்ளி மின்துகளின் மின்புலம் சீரற்றது.`,
d:function(d,f){
 function ray(x,y,s,r1,r2,c){for(var i=0;i<8;i++){var a=i*Math.PI/4+.4,cx=Math.cos(a),sy=Math.sin(a);if(s==='+')d.v(x+cx*r1,y+sy*r1,x+cx*r2,y+sy*r2,c,3.6);else d.v(x+cx*r2,y+sy*r2,x+cx*(r1+4),y+sy*(r1+4),c,3.6)}}
 d.s(1,function(){d.a(1).q(120,340,'+',30).m(120,404,'q',R,30).l([140,325,420,120],'M',2.5,{d:1}).a(1,1,1.2).q(420,120,'+',14).m(450,152,'P','K',25).m(396,98,'q_0',R,26).a(1,2).v(434,110,524,44,O,6).m(505,100,r`\v{F}`,O,28).a(1,1,2).v(150,318,206,277,G,4.5).m(196,322,r`\h{r}`,G,26).dm(104,296,384,92,'r',null,-14,-6);d.a(1,3).m(470,250,r`\v{E} = \v{F}/q_0`,'P',30)});
 d.s(2,function(){d.a(2,1).q(150,220,'+',30).m(150,440,'+q',R,30);ray(150,220,'+',38,128,P);d.a(2,2).q(430,220,'-',30).m(430,440,'-q',B,30);ray(430,220,'-',34,128,P)});
 d.s(3,function(){d.a(3).q(100,240,'+',30).m(100,304,'q',R,30).l([130,240,350,240],'M',2.5,{d:1}).q(350,240,'+',14+4*Math.sin(f.c*2)*d.p(3,3)).m(350,288,'q_0',R,28).v(368,226,440,226,P,5).m(420,204,r`\v{E}`,P,28).a(3,2).v(368,252,510,252,O,6).m(470,292,r`\v{F} = q_0\v{E}`,O,28)});
 d.s(4,function(){d.a(4).q(80,240,'+',32).m(80,306,'q',R,30).l([112,240,560,240],'M',2,{d:1});[[170,150],[290,72],[420,36]].forEach(function(p,i){d.a(4,1,i*.7).c(p[0],240,6,'K').m(p[0],280,['P','Q','R'][i],'K',26).v(p[0],240,p[0]+p[1]*.85,240,P,6).m(p[0]+p[1]*.42,212,r`\v{E}_`+'PQR'[i],P,25)})});
 d.s(5,function(){d.a(5,1);fl(d,70,180,5,60,520,P);d.t(290,224,'uniform field|சீரான மின்புலம்','K',21).a(5,2).q(290,350,'+',22);ray(290,350,'+',30,96,P);d.t(470,350,'non-uniform/field|சீரற்ற/மின்புலம்','K',21)})}});

function dip(d,xa,xb,y){d.q(xa,y,'-',17).q(xb,y,'+',17).m(xa,y+46,'-q',B).m(xb,y+46,'+q',R).m(xa,y-28,'A').m(xb,y-28,'B')}
FM.q('u01-q4',{t:['Electric field due to a dipole','மின் இருமுனையின் மின்புலம்'],q:['Calculate the electric field due to a dipole on its axial line and equatorial plane.','மின் இருமுனை ஒன்றினால் அதன் அச்சுக்கோடு மற்றும் நடுவரைக் கோட்டில் ஏற்படும் மின்புலத்தைக் கணக்கிடுக.'],c:{'E_+':R,'E_-':B,'E_tot':P},
s:r`# On the axial line | அச்சுக்கோட்டில்
~ C is at distance $r$ from the midpoint O. | C என்ற புள்ளி நடுப்புள்ளி O இலிருந்து $r$ தொலைவில் உள்ளது.
The charges $-q$ and $+q$ are at a distance $2a$. C is a point on the axis. | $-q$, $+q$ மின்துகள்கள் $2a$ தொலைவில் உள்ளன. C என்பது அச்சுக்கோட்டில் உள்ள புள்ளி.
Field at C due to $+q$, along BC: | $+q$ ஆல் C இல் மின்புலம் (BC திசையில்):
= \v{E}_+ = ⟨1¦4πε_0⟩ ⟨q¦(r-a)^2⟩ \h{p} #1
Field at C due to $-q$: | $-q$ ஆல் C இல் மின்புலம்:
= \v{E}_- = -⟨1¦4πε_0⟩ ⟨q¦(r+a)^2⟩ \h{p} #2
# Total field on the axis | அச்சுக்கோட்டில் மொத்த மின்புலம்
~ $+q$ is nearer to C, so $E_+$ is greater than $E_-$. | $+q$ மின்துகள் C க்கு அருகில் உள்ளதால் $E_+$ பெரியது.
By superposition principle, | மேற்பொருந்துதல் தத்துவப்படி,
= \v{E}_{tot} = \v{E}_+ + \v{E}_-
= \v{E}_{tot} = ⟨q¦4πε_0⟩ \p{⟨1¦(r-a)^2⟩ - ⟨1¦(r+a)^2⟩} \h{p}
= \v{E}_{tot} = ⟨1¦4πε_0⟩ q \p{⟨4ra¦(r^2-a^2)^2⟩} \h{p}
If $r$ >> $a$, then $(r^2-a^2)^2$ ≈ $r^4$. Also $2aq\h{p}$ = $\v{p}$. | $r$ >> $a$ எனில் $(r^2-a^2)^2$ ≈ $r^4$. மேலும் $2aq\h{p}$ = $\v{p}$.
! \v{E}_{tot} = ⟨1¦4πε_0⟩ ⟨2\v{p}¦r^3⟩
# On the equatorial plane | நடுவரைத் தளத்தில்
~ C is at the same distance from both charges, so the two fields are equal in size. | C இரு மின்துகள்களிலிருந்தும் சம தொலைவில் உள்ளதால் இரு மின்புலங்களும் சமம்.
C is at a distance $r$ from O, perpendicular to the axis. | C என்ற புள்ளி O இலிருந்து அச்சுக்குச் செங்குத்தாக $r$ தொலைவில் உள்ளது.
$\v{E}_+$ is along BC and $\v{E}_-$ is along CA. | $\v{E}_+$ ஆனது BC திசையிலும் $\v{E}_-$ ஆனது CA திசையிலும் இருக்கும்.
= E_+ = E_- = ⟨1¦4πε_0⟩ ⟨q¦(r^2+a^2)⟩ #3
The perpendicular components $E$sin θ cancel each other. The parallel components $E$cos θ add up. | செங்குத்துக் கூறுகள் $E$sin θ ஒன்றையொன்று சமன் செய்யும். இணைக்கூறுகள் $E$cos θ கூடும்.
= \v{E}_{tot} = -E_+cosθ \h{p} - E_-cosθ \h{p}
# Total field on the equatorial plane | நடுவரைத் தளத்தில் மொத்த மின்புலம்
Using equation (3), | சமன்பாடு (3) ஐப் பயன்படுத்த,
= \v{E}_{tot} = -⟨1¦4πε_0⟩ ⟨2qcosθ¦(r^2+a^2)⟩ \h{p}
= cosθ = ⟨a¦√{r^2+a^2}⟩
= \v{E}_{tot} = -⟨1¦4πε_0⟩ ⟨2qa¦(r^2+a^2)^{3/2}⟩ \h{p}
If $r$ >> $a$, | $r$ >> $a$ எனில்,
! \v{E}_{tot} = -⟨1¦4πε_0⟩ ⟨\v{p}¦r^3⟩
The axial field is twice the equatorial field, for the same large distance. | ஒரே தொலைவில், அச்சுக்கோட்டின் மின்புலம் நடுவரைத் தளத்தின் மின்புலத்தைப் போல் இரு மடங்கு.`,
d:function(d,f){
 d.s(1,2,function(){var y=230;d.a(1).l([20,y,565,y],'M',2.5);dip(d,70,210,y);d.a(1,1,.6).c(140,y,5,'K').m(140,y+34,'O').m(105,y-12,'a').m(176,y-12,'a').v(108,y-62,172,y-62,G,4.5).m(140,y-76,r`\v{p}`,G,28).c(420,y,6,'K').m(420,y+36,'C').a(1,1,1.5).dm(140,y+84,420,y+84,'r',null,0,26).l([140,y+46,140,y+94],'M',1.8).l([420,y+48,420,y+94],'M',1.8);
  d.a(1,2).v(426,y,540,y,R,6).m(506,y-20,r`\v{E}_+`,R,28).a(1,4).v(414,y,352,y,B,6).m(372,y-20,r`\v{E}_-`,B,28).a(2,2).v(426,y-86,484,y-86,P,7).m(456,y-106,r`\v{E}_{tot}`,P,30)});
 d.s(3,4,function(){var y=330,C=[290,130];d.a(3).l([40,y,545,y],'M',2.5);dip(d,170,410,y);d.a(3).c(290,y,5,'K').m(290,y+36,'O').m(230,y+32,'a').m(350,y+32,'a').v(262,y-14,318,y-14,G,4.5).m(336,y-6,r`\v{p}`,G,26).a(3,1,.5).l([290,y,C[0],C[1]],'M',2.4,{d:1}).m(306,250,'r').c(C[0],C[1],6,'K').m(C[0]+20,C[1]-14,'C').l([170,y,C[0],C[1]],'M',2.4,{d:1}).l([410,y,C[0],C[1]],'M',2.4,{d:1}).a(3,1,1.4).arc(170,y,34,0,58,'K').m(214,y-16,'θ').arc(410,y,34,122,180,'K').m(364,y-34,'θ');
  var L=112,u=[120/233.2,200/233.2];d.a(3,2).v(C[0],C[1],C[0]-u[0]*L,C[1]-u[1]*L,R,5.5).m(C[0]-u[0]*L-26,C[1]-u[1]*L+12,r`\v{E}_+`,R,27).v(C[0],C[1],C[0]-u[0]*L,C[1]+u[1]*L,B,5.5).m(C[0]-u[0]*L-28,C[1]+u[1]*L-2,r`\v{E}_-`,B,27);
  d.a(3,4).z(4,2).v(C[0],C[1],C[0],C[1]-u[1]*L,O,3.6,{d:1}).v(C[0],C[1],C[0],C[1]+u[1]*L,O,3.6,{d:1}).m(C[0]+12,C[1]-70,'E sinθ',O,22,'start').m(C[0]+12,C[1]+84,'E sinθ',O,22,'start');
  d.a(3,5).v(C[0]-3,C[1],C[0]-165,C[1],P,7).m(C[0]-190,C[1]-12,r`\v{E}_{tot}`,P,30)})}});

FM.q('u01-q5',{t:['Torque on a dipole in a uniform field','சீரான மின்புலத்தில் மின் இருமுனை மீதான திருப்பு விசை'],q:['Derive an expression for the torque experienced by a dipole due to a uniform electric field.','சீரான மின்புலத்தில் வைக்கப்படும் மின் இருமுனை மீது செயல்படும் திருப்பு விசையின் கோவையைப் பெறுக.'],c:{},
s:r`# Forces on the two charges | இரு மின்துகள்கள் மீதான விசைகள்
~ Two equal and opposite forces at different points turn the dipole. | வெவ்வேறு புள்ளிகளில் செயல்படும் சமமான எதிரெதிர் விசைகள் இருமுனையைச் சுழற்றும்.
A dipole of moment $\v{p}$ is placed in a uniform electric field $\v{E}$, at an angle $θ$ to the field. | $\v{p}$ திருப்புத்திறன் கொண்ட மின் இருமுனை, சீரான மின்புலம் $\v{E}$ உடன் $θ$ கோணத்தில் வைக்கப்படுகிறது.
Force on $+q$ is $q\v{E}$, along the field. | $+q$ மீதான விசை $q\v{E}$ (மின்புலத்தின் திசையில்).
Force on $-q$ is $-q\v{E}$, opposite to the field. | $-q$ மீதான விசை $-q\v{E}$ (மின்புலத்துக்கு எதிர்த்திசையில்).
The total force is zero. But the two forces act at different points, so they form a couple and give a torque. | மொத்த விசை சுழி. ஆனால் இவை வெவ்வேறு புள்ளிகளில் செயல்படுவதால் இரட்டை உருவாகி, திருப்பு விசை ஏற்படுகிறது.
# Torque about O | O வைப் பொருத்துத் திருப்பு விசை
= \v{τ} = \v{OA} × (-q\v{E}) + \v{OB} × q\v{E}
By the right hand rule, the torque is perpendicular to the plane of the paper and into it. | வலக்கை விதிப்படி, திருப்பு விசை தாளின் தளத்துக்குச் செங்குத்தாக உள்நோக்கி அமையும்.
Magnitude of the torque: | திருப்பு விசையின் எண்மதிப்பு:
= τ = OA (qE)sinθ + OB (qE)sinθ
= τ = qE . 2asinθ
# In terms of dipole moment | இருமுனை திருப்புத்திறன் வடிவில்
~ $2a$ sin θ is the perpendicular distance between the two forces. | $2a$ sin θ என்பது இரு விசைகளுக்கு இடையேயான செங்குத்துத் தொலைவு.
Since $p$ = $2aq$, | $p$ = $2aq$ என்பதால்,
= τ = pEsinθ
In vector form, | வெக்டர் வடிவில்,
! \v{τ} = \v{p} × \v{E}
# Special cases | சிறப்பு நேர்வுகள்
~ The torque turns the dipole until it lies along the field. | திருப்பு விசை, இருமுனையை மின்புலத்தின் திசையில் திருப்பும்.
Torque is maximum when $θ$ = 90°. | $θ$ = 90° ஆகும்போது திருப்பு விசை பெருமம்.
When the dipole is along the field ($θ$ = 0°), the torque is zero. | இருமுனை மின்புலத்தின் திசையில் ($θ$ = 0°) அமையும்போது திருப்பு விசை சுழி.
If the field is not uniform, there will be a net force also, in addition to the torque. | மின்புலம் சீரற்றதாக இருந்தால், திருப்பு விசையுடன் நிகர விசையும் செயல்படும்.`,
d:function(d,f){var th=f.i<3?40:40+50*d.p(4,1,.2,1.2)-90*d.p(4,2,.2,1.8),t=th*Math.PI/180,L=135,ox=280,oy=245,bx=ox+L*Math.cos(t),by=oy-L*Math.sin(t),ax=ox-L*Math.cos(t),ay=oy+L*Math.sin(t);
 d.a(1);fl(d,50,430,6,30,550,'#9db4d6');d.m(530,34,r`\v{E}`,P,28);
 d.a(1,1).l([ax,ay,bx,by],'K',4).c(ox,oy,5,'K').m(ox-16,oy-12,'O').q(ax,ay,'-',18).q(bx,by,'+',18);
 if(f.i<3)d.m(ax-6,ay+44,'-q',B).m(bx+8,by-30,'+q',R).m(ax+30,ay+30,'A').m(bx+32,by+34,'B');
 if(th>6)d.arc(ox,oy,44,0,th,'K').m(ox+62,oy-16,'θ').l([ox,oy,ox+90,oy],'M',2,{d:1});
 d.a(1,2).v(bx+20,by,bx+112,by,R,6).m(bx+82,by-18,r`q\v{E}`,R,27).a(1,3).v(ax-20,ay,ax-112,ay,B,6).m(ax-84,ay-18,r`-q\v{E}`,B,27);
 if(f.i<3){d.a(2,3).l([ax,ay,bx,ay],'M',2.4,{d:1}).l([bx,ay,bx,by],O,3,{d:1}).m(bx+10,(ax+oy)/2+100,'2a sinθ',O,24,'start');d.a(2,1).fld(78,oy+10,'x',G,14).m(108,oy+18,r`\v{τ}`,G,30)}
 if(f.i<1)d.a(1,4).path('M400,330 a150,150 0 0 1 -60,60',G,4).hd(338,391,160,G,12);
 if(f.i===3)d.a(4).chip(290,455,th<4?'θ = 0°, τ = 0':th>85?'θ = 90°, τ = pE':'θ = '+Math.round(th)+'°',G,210);
}});

FM.q('u01-q6',{t:['Potential due to a point charge','புள்ளி மின்துகளின் மின்னழுத்தம்'],q:['Derive an expression for electrostatic potential due to a point charge.','புள்ளி மின்துகள் ஒன்றினால் ஏற்படும் நிலை மின்னழுத்தத்திற்கான கோவையைத் தருவிக்க.'],c:{V:P},
s:r`# Meaning of potential at P | P இல் மின்னழுத்தம்
~ A unit positive charge is brought slowly from infinity to P. | ஓரலகு நேர் மின்துகள் முடிவிலாத் தொலைவிலிருந்து P க்கு மெதுவாகக் கொண்டுவரப்படுகிறது.
A positive charge $q$ is kept fixed at the origin. P is a point at distance $r$. | $q$ என்ற நேர் மின்துகள் ஆதிப்புள்ளியில் நிலையாக உள்ளது. P அதிலிருந்து $r$ தொலைவில் உள்ளது.
Potential at P is the work done to bring a unit positive charge from infinity to P. | ஓரலகு நேர் மின்துகளை முடிவிலாத் தொலைவிலிருந்து P க்குக் கொண்டுவரச் செய்யப்படும் வேலையே P இல் மின்னழுத்தம்.
= V = ∫\I{∞}{r} (-\v{E}) . d\v{r} = -∫\I{∞}{r} \v{E} . d\v{r} #1
# Put the field of the point charge | புள்ளி மின்துகளின் மின்புலத்தைப் பிரதியிடல்
= \v{E} = ⟨1¦4πε_0⟩ ⟨q¦r^2⟩ \h{r}
= V = -⟨1¦4πε_0⟩ ∫\I{∞}{r} ⟨q¦r^2⟩ \h{r} . d\v{r}
Here $d\v{r}$ = $dr\h{r}$ and $\h{r}$ . $\h{r}$ = 1 | இங்கு $d\v{r}$ = $dr\h{r}$ மற்றும் $\h{r}$ . $\h{r}$ = 1
= V = -⟨1¦4πε_0⟩ ∫\I{∞}{r} ⟨q¦r^2⟩ dr
# Integrate | தொகையிடல்
= V = -⟨1¦4πε_0⟩ q \b{-⟨1¦r⟩}\I{∞}{r}
! V = ⟨1¦4πε_0⟩ ⟨q¦r⟩
# Important points | முக்கியக் குறிப்புகள்
~ For a positive charge, the potential falls as we go away. | நேர் மின்துகளுக்கு, தொலைவு அதிகரிக்க மின்னழுத்தம் குறையும்.
If $q$ is positive, $V$ is positive. If $q$ is negative, $V$ is negative. | $q$ நேர்க்குறி எனில் $V$ நேர்க்குறி; $q$ எதிர்க்குறி எனில் $V$ எதிர்க்குறி.
Potential due to a positive charge decreases as the distance increases. At infinity, $V$ = 0. | நேர் மின்துகளின் மின்னழுத்தம் தொலைவு அதிகரிக்கக் குறையும். முடிவிலாத் தொலைவில் $V$ = 0.`,
d:function(d,f){
 d.s(1,3,function(){var y=250,x=540-235*d.p(1,2,.3,3.2);d.a(1).l([80,y,560,y],'M',2.4,{d:1}).q(80,y,'+',30).m(80,y+66,'q',R,30).a(1,1,.8).c(300,y,6,'K').m(300,y+40,'P','K',28).dm(80,y-74,300,y-74,'r').l([80,y-36,80,y-86],'M',2).l([300,y-14,300,y-86],'M',2).a(1,2).m(536,y+40,'∞','K',34).q(x,y,'+',13).m(x+6,y-28,'+1',R,24).z(1,2,3.2).v(x-16,y-54,x-76,y-54,O,5).t(x-44,y-76,'moved this way|கொண்டுவரும் திசை',O,17);
  d.a(1,3).v(306,y+80,386,y+80,P,5.5).m(410,y+90,r`\v{E}`,P,28);d.a(1,3,.6).t(290,430,'work is done against the field|மின்புலத்துக்கு எதிராக வேலை செய்யப்படுகிறது','K',20)});
 d.s(4,function(){d.a(4).ax(90,400,420,320,'r','V');var X=function(u){return 90+u*80},Y=function(v){return 400-v*56};d.a(4,1,0,2).cv(function(u){return 4.2/u},.82,5,X,Y,P,5).a(4,2);[1,2,4].forEach(function(u,i){d.a(4,2,i*.4).l([X(u),400,X(u),Y(4.2/u),90,Y(4.2/u)],'M',2,{d:1}).m(X(u),430,u===1?'r':u+'r','K',24).m(66,Y(4.2/u)+8,u===1?'V':'V/'+u,P,22)});d.a(4,1).m(360,190,'V ∝ 1/r',P,34)})}});

FM.q('u01-q7',{t:['Potential due to a dipole','மின் இருமுனையின் மின்னழுத்தம்'],q:['Derive an expression for electrostatic potential due to an electric dipole.','மின் இருமுனை ஒன்றினால் ஏற்படும் நிலை மின்னழுத்தத்திற்கான கோவையைப் பெறுக.'],c:{'r_1':R,'r_2':B,V:P},
s:r`# Potential due to the two charges | இரு மின்துகள்களின் மின்னழுத்தம்
~ $r_1$ is the distance from $+q$ and $r_2$ is the distance from $-q$. | $r_1$ என்பது $+q$ இலிருந்தும், $r_2$ என்பது $-q$ இலிருந்தும் உள்ள தொலைவு.
P is at a distance $r$ from the midpoint O of the dipole. $θ$ is the angle between OP and the axis AB. | P என்ற புள்ளி இருமுனையின் நடுப்புள்ளி O இலிருந்து $r$ தொலைவில் உள்ளது. OP க்கும் அச்சு AB க்கும் இடைப்பட்ட கோணம் $θ$.
Potential at P due to $+q$ is $⟨1¦4πε_0⟩⟨q¦r_1⟩$ and due to $-q$ is $-⟨1¦4πε_0⟩⟨q¦r_2⟩$. | P இல் $+q$ ஆல் மின்னழுத்தம் $⟨1¦4πε_0⟩⟨q¦r_1⟩$; $-q$ ஆல் மின்னழுத்தம் $-⟨1¦4πε_0⟩⟨q¦r_2⟩$.
= V = ⟨1¦4πε_0⟩ q \p{⟨1¦r_1⟩ - ⟨1¦r_2⟩} #1
# To find 1/r₁ | 1/r₁ காணல்
By the cosine law for triangle BOP, | BOP முக்கோணத்தில் கொசைன் விதிப்படி,
= r_1^2 = r^2 + a^2 - 2racosθ
= r_1^2 = r^2 \p{1 + ⟨a^2¦r^2⟩ - ⟨2a¦r⟩cosθ}
Since $r$ >> $a$, the term $a^2$/$r^2$ is very small and can be left out. | $r$ >> $a$ என்பதால் $a^2$/$r^2$ மிகச் சிறியது; அதைப் புறக்கணிக்கலாம்.
= ⟨1¦r_1⟩ = ⟨1¦r⟩ \p{1 - ⟨2a¦r⟩cosθ}^{-1/2}
Using the binomial theorem, | ஈருறுப்புத் தேற்றத்தைப் பயன்படுத்த,
= ⟨1¦r_1⟩ = ⟨1¦r⟩ \p{1 + ⟨a¦r⟩cosθ} #2
# To find 1/r₂ | 1/r₂ காணல்
In triangle AOP, the angle is 180° − $θ$ and cos(180° − $θ$) = −cos $θ$. | AOP முக்கோணத்தில் கோணம் 180° − $θ$; cos(180° − $θ$) = −cos $θ$.
= r_2^2 = r^2 + a^2 + 2racosθ
In the same way, | இதேபோல்,
= ⟨1¦r_2⟩ = ⟨1¦r⟩ \p{1 - ⟨a¦r⟩cosθ} #3
# Total potential | மொத்த மின்னழுத்தம்
Put (2) and (3) in (1). | (2), (3) ஐ (1) இல் பிரதியிட,
= V = ⟨q¦4πε_0⟩ \b{⟨1¦r⟩\p{1 + ⟨a¦r⟩cosθ} - ⟨1¦r⟩\p{1 - ⟨a¦r⟩cosθ}}
= V = ⟨1¦4πε_0⟩ ⟨2aqcosθ¦r^2⟩
Since $p$ = $2qa$, | $p$ = $2qa$ என்பதால்,
! V = ⟨1¦4πε_0⟩ ⟨pcosθ¦r^2⟩
= V = ⟨1¦4πε_0⟩ ⟨\v{p} . \h{r}¦r^2⟩ "(r >> a)"
# Special cases | சிறப்பு நேர்வுகள்
On the axis near $+q$, $θ$ = 0°: | $+q$ க்கு அருகில் அச்சுக்கோட்டில் $θ$ = 0°:
= V = ⟨1¦4πε_0⟩ ⟨p¦r^2⟩
On the axis near $-q$, $θ$ = 180°: | $-q$ க்கு அருகில் அச்சுக்கோட்டில் $θ$ = 180°:
= V = -⟨1¦4πε_0⟩ ⟨p¦r^2⟩
On the equatorial line, $θ$ = 90°: | நடுவரைக் கோட்டில் $θ$ = 90°:
= V = 0`,
d:function(d,f){var th=f.i<4?52:52-52*d.p(5,1,0,1)+180*d.p(5,3,0,1.4)-90*d.p(5,5,0,1),t=th*Math.PI/180,ox=270,oy=370,rr=f.i<4?330:210,px=ox+rr*Math.cos(t),py=oy-rr*Math.sin(t);
 d.a(1).l([60,oy,540,oy],'M',2.4).c(ox,oy,5,'K').m(ox,oy+36,'O');dip(d,170,370,oy);if(f.i<4)d.m(220,oy+28,'a').m(320,oy+28,'a');
 d.v(ox-34,oy+66,ox+34,oy+66,G,4.5).m(ox+56,oy+75,r`\v{p}`,G,25);
 d.a(1,1,.8).l([ox,oy,px,py],'K',3.4).c(px,py,6,'K').m(px+(th>120?-22:20),py-10,'P','K',28);
 if(f.i<4){d.m(ox+92,oy-130,'r','K',27).arc(ox,oy,42,0,th,'K').m(ox+54,oy-34,'θ');d.a(1,1,1.6).l([370,oy,px,py],R,3,{d:1}).m(446,oy-140,'r_1',R,28).l([170,oy,px,py],B,3,{d:1}).m(268,oy-162,'r_2',B,28)}
 d.a(3,1).z(4).arc(ox,oy,26,th,180,'K').m(ox-52,oy-34,'180° - θ','K',20);
 d.hl([370,oy,ox,oy,px,py,370,oy],2,1,3,0,'#f7b7ae',10).hl([170,oy,ox,oy,px,py,170,oy],3,1,4,0,'#a9c4f7',10);
 if(f.i===4){d.a(5,1);var v=Math.cos(t);d.chip(290,60,Math.abs(v)<.05?'V = 0':v>0?'V = +':'V = -',Math.abs(v)<.05?G:v>0?R:B,130)}
}});

FM.q('u01-q8',{t:['Potential energy of three charges','மூன்று மின்துகள்களின் நிலை மின்னழுத்த ஆற்றல்'],q:['Obtain an expression for potential energy due to a collection of three point charges which are separated by finite distances.','வரம்பிற்குட்பட்ட தொலைவுகளில் பிரித்து வைக்கப்பட்டுள்ள மூன்று புள்ளி மின்துகள்களின் தொகுப்பினால் ஏற்படும் நிலை மின்னழுத்த ஆற்றலுக்கான கோவையைப் பெறுக.'],c:{'q_1':R,'q_2':B,'q_3':G},
s:r`# Bring the first charge to A | முதல் மின்துகளை A க்குக் கொண்டுவருதல்
~ The charges are brought from infinity one by one. | மின்துகள்கள் முடிவிலாத் தொலைவிலிருந்து ஒவ்வொன்றாகக் கொண்டுவரப்படுகின்றன.
There is no other charge nearby, so no work is needed to bring $q_1$ from infinity to A. | அருகில் வேறு மின்துகள் இல்லாததால், $q_1$ ஐ முடிவிலாத் தொலைவிலிருந்து A க்குக் கொண்டுவர வேலை தேவையில்லை.
= W = 0
# Bring the second charge to B | இரண்டாவது மின்துகளை B க்குக் கொண்டுவருதல்
Work must be done against the field of $q_1$. | $q_1$ இன் மின்புலத்துக்கு எதிராக வேலை செய்ய வேண்டும்.
= W = q_2 V_{1B}
$V_{1B}$ is the potential at B due to $q_1$. This work is stored as potential energy. | $V_{1B}$ என்பது $q_1$ ஆல் B இல் உள்ள மின்னழுத்தம். இவ்வேலை நிலை மின்னழுத்த ஆற்றலாகச் சேமிக்கப்படும்.
= U_I = ⟨1¦4πε_0⟩ ⟨q_1q_2¦r_{12}⟩ #1
# Bring the third charge to C | மூன்றாவது மின்துகளை C க்குக் கொண்டுவருதல்
Now work must be done against the fields of both $q_1$ and $q_2$. | இப்போது $q_1$, $q_2$ இரண்டின் மின்புலங்களுக்கும் எதிராக வேலை செய்ய வேண்டும்.
= W = q_3 (V_{1C} + V_{2C})
= U_{II} = ⟨1¦4πε_0⟩ \p{⟨q_1q_3¦r_{13}⟩ + ⟨q_2q_3¦r_{23}⟩} #2
# Total potential energy | மொத்த நிலை மின்னழுத்த ஆற்றல்
~ One term for each pair of charges. | ஒவ்வொரு ஜோடி மின்துகளுக்கும் ஓர் உறுப்பு.
Add equations (1) and (2). | சமன்பாடுகள் (1), (2) ஐக் கூட்ட,
= U = U_I + U_{II}
! U = ⟨1¦4πε_0⟩ \p{⟨q_1q_2¦r_{12}⟩ + ⟨q_1q_3¦r_{13}⟩ + ⟨q_2q_3¦r_{23}⟩}
The same result is obtained in whatever order the charges are brought, because Coulomb force is conservative. | கூலூம் விசை ஆற்றல் மாற்றா விசை என்பதால், எந்த வரிசையில் கொண்டுவந்தாலும் இதே முடிவு கிடைக்கும்.`,
d:function(d,f){var A=[120,380],b=[460,380],C=[330,110],K=f;
 function mv(P,from,k,j,c,n,l){var p=d.p(k,j,.3,1.8),x=from[0]+(P[0]-from[0])*p,y=from[1]+(P[1]-from[1])*p;d.a(k,j).c(x,y,22,c).m(x,y+8,n,'W',22);d.m(P[0]+l[0],P[1]+l[1],l[2],'K',27)}
 d.a(3,3).l([A[0],A[1],C[0],C[1]],'M',3).m(196,236,'r_{13}','K',27).a(3,3,1).l([b[0],b[1],C[0],C[1]],'M',3).m(432,236,'r_{23}','K',27);d.a(2,3).l([A[0],A[1],b[0],b[1]],'M',3).m(290,416,'r_{12}','K',27);
 d.a(1);[A,b,C].forEach(function(q){d.c(q[0],q[1],8,'lk','M',2)});
 d.hl([A[0],A[1],b[0],b[1]],2,4,3,0).hl([C[0],C[1],A[0],A[1]],3,3,4,0).hl([C[0],C[1],b[0],b[1]],3,3,4,0).hl([A[0],A[1],b[0],b[1],C[0],C[1],A[0],A[1]],4,3);
 mv(A,[-30,200],1,1,R,'q_1',[-4,52,'A']);mv(b,[620,200],2,1,B,'q_2',[4,52,'B']);mv(C,[330,-30],3,1,G,'q_3',[42,0,'C']);
}});

FM.q('u01-q9',{t:['Potential energy of a dipole in a uniform field','சீரான மின்புலத்தில் இருமுனையின் நிலை மின்னழுத்த ஆற்றல்'],q:['Derive an expression for electrostatic potential energy of the dipole in a uniform electric field.','சீரான மின்புலத்தில் வைக்கப்படும் மின் இருமுனையின் நிலை மின்னழுத்த ஆற்றலுக்கான சமன்பாட்டை வருவிக்க.'],c:{},
s:r`# Work done by the external torque | புறத் திருப்பு விசை செய்யும் வேலை
~ We turn the dipole slowly against the torque of the field. | மின்புலத்தின் திருப்பு விசைக்கு எதிராக இருமுனையை மெதுவாகச் சுழற்றுகிறோம்.
In a uniform field $\v{E}$, a torque acts on the dipole and tries to turn it along the field. | சீரான மின்புலம் $\v{E}$ இல் இருமுனை மீது செயல்படும் திருப்பு விசை, அதை மின்புலத்தின் திசையில் திருப்ப முயல்கிறது.
An equal and opposite external torque turns it from angle $θ'$ to $θ$ at constant angular velocity. | சமமான, எதிர்த்திசையிலான புறத் திருப்பு விசை, இருமுனையை $θ'$ இலிருந்து $θ$ க்கு மாறாக் கோணத் திசைவேகத்தில் சுழற்றுகிறது.
= W = ∫\I{θ'}{θ} τ_{ext} dθ #1
# Put the value of the torque | திருப்பு விசையின் மதிப்பைப் பிரதியிடல்
= |\v{τ}_{ext}| = |\v{τ}_E| = |\v{p} × \v{E}| = pEsinθ
= W = ∫\I{θ'}{θ} pEsinθ dθ
= W = pE(cosθ' - cosθ)
# Potential energy | நிலை மின்னழுத்த ஆற்றல்
This work is equal to the difference in potential energy. | இந்த வேலை, நிலை மின்னழுத்த ஆற்றல் வேறுபாட்டுக்குச் சமம்.
= U(θ) - U(θ') = -pEcosθ + pEcosθ'
Take the initial angle $θ'$ = 90° as the reference. Then $U(θ')$ = $pE$ cos 90° = 0. | தொடக்கக் கோணம் $θ'$ = 90° ஐச் சுட்டுப்புள்ளியாகக் கொண்டால், $U(θ')$ = $pE$ cos 90° = 0.
! U = -pEcosθ = -\v{p} . \v{E}
# Maximum and minimum | பெருமம் மற்றும் சிறுமம்
~ Watch the energy bar as the dipole turns. | இருமுனை சுழலும்போது ஆற்றலைக் கவனிக்க.
When the dipole is opposite to the field ($θ$ = 180°), the energy is maximum. | இருமுனை மின்புலத்துக்கு எதிர்த்திசையில் ($θ$ = 180°) இருக்கும்போது ஆற்றல் பெருமம்.
When the dipole is along the field ($θ$ = 0°), the energy is minimum. | இருமுனை மின்புலத்தின் திசையில் ($θ$ = 0°) இருக்கும்போது ஆற்றல் சிறுமம்.`,
d:function(d,f){var th=35+30*d.p(1,2,.3,2)+115*d.p(4,1,0,1.8)-180*d.p(4,2,0,2.4),t=th*Math.PI/180,L=125,ox=250,oy=240,bx=ox+L*Math.cos(t),by=oy-L*Math.sin(t),ax=ox-L*Math.cos(t),ay=oy+L*Math.sin(t);
 d.a(1);fl(d,60,420,6,30,f.i===3?450:550,'#9db4d6');d.m(f.i===3?420:530,40,r`\v{E}`,P,28);
 if(f.i<3){d.a(1,2).l([ox-L*.82,oy+L*.57,ox+L*.82,oy-L*.57],'M',3,{d:1}).arc(ox,oy,84,0,35,B,2.6).m(ox+106,oy-24,'θ\'',B,24)}
 d.a(1,1).l([ax,ay,bx,by],'K',4).c(ox,oy,5,'K').q(ax,ay,'-',18).q(bx,by,'+',18).v(bx+(f.i<3?20:0),by-(f.i<3?0:24),bx+(f.i<3?96:62),by-(f.i<3?0:24),R,5.5).v(ax-(f.i<3?20:0),ay+(f.i<3?0:24),ax-(f.i<3?96:62),ay+(f.i<3?0:24),B,5.5);
 if(f.i<3)d.m(bx+70,by-16,r`q\v{E}`,R,26).m(ax-66,ay+38,r`-q\v{E}`,B,26).l([ox,oy,ox+110,oy],'M',2,{d:1}).arc(ox,oy,42,0,th,'K').m(ox+58,oy-44,'θ');
 if(f.i<3)d.a(1,2).arc(ox,oy,150,72,100,O,4).hd(ox-30,oy-147,190,O,13).t(ox-104,oy-160,'external torque|புறத் திருப்பு விசை',O,18);
 d.s(4,function(){d.a(4);var u=-Math.cos(t);d.l([520,90,520,390],'K',3).l([500,240,540,240],'K',3).r(506,u>0?240-u*130:240,28,Math.abs(u)*130,u>0?'R':'G',null,0,4).m(520,72,'U','K',28).m(556,248,'0','K',22).m(548,116,'+pE',R,20).m(548,380,'-pE',G,20).chip(250,455,'θ = '+Math.round(th)+'°','K',130)})}});

FM.q('u01-q10',{t:['Gauss law from Coulomb’s law','கூலூம் விதியிலிருந்து காஸ் விதி'],q:['Obtain Gauss law from Coulomb’s law.','கூலூம் விதியிலிருந்து காஸ் விதியைப் பெறுக.'],c:{},
s:r`# Draw an imaginary sphere | கற்பனைக் கோளம் வரைதல்
~ The field lines pass out through the sphere at right angles. | மின்புலக் கோடுகள் கோளப் பரப்பின் வழியே செங்குத்தாக வெளியேறுகின்றன.
A positive point charge $Q$ is at the centre of an imaginary sphere of radius $r$. | $Q$ என்ற நேர் புள்ளி மின்துகள், $r$ ஆரமுள்ள கற்பனைக் கோளத்தின் மையத்தில் உள்ளது.
Total electric flux through the closed surface: | மூடிய பரப்பின் வழியே செல்லும் மொத்த மின்பாயம்:
= Φ_E = ∮ \v{E} . d\v{A} = ∮ EdAcosθ #1
# Field is along the area vector | மின்புலமும் பரப்பு வெக்டரும் ஒரே திசையில்
The field is radially outward at every point. So $\v{E}$ and $d\v{A}$ are in the same direction and $θ$ = 0°. | மின்புலம் எல்லாப் புள்ளிகளிலும் ஆர வழியே வெளிநோக்கி உள்ளது. எனவே $\v{E}$, $d\v{A}$ ஒரே திசையில் அமையும்; $θ$ = 0°.
= Φ_E = ∮ EdA "since cos 0° = 1|(cos 0° = 1)"
$E$ is the same at all points on the sphere. So it comes out of the integral. | கோளப் பரப்பு முழுவதும் $E$ சீரானது. எனவே அது தொகையிடலுக்கு வெளியே வரும்.
= Φ_E = E ∮ dA #2
# Use Coulomb’s law | கூலூம் விதியைப் பயன்படுத்தல்
The surface area of the sphere is $4πr^2$. From Coulomb’s law, the field is | கோளத்தின் பரப்பு $4πr^2$. கூலூம் விதிப்படி மின்புலம்
= E = ⟨1¦4πε_0⟩ ⟨Q¦r^2⟩
= Φ_E = ⟨1¦~{4π}ε_0⟩ ⟨Q¦~{r^2}⟩ × ~{4πr^2}
! Φ_E = ⟨Q¦ε_0⟩
This is Gauss law. | இதுவே காஸ் விதி.
# Any closed surface | எந்த மூடிய பரப்புக்கும் பொருந்தும்
~ The same number of field lines crosses $A_1$, $A_2$ and $A_3$. | $A_1$, $A_2$, $A_3$ ஆகியவற்றை ஒரே எண்ணிக்கையிலான மின்புலக் கோடுகள் கடக்கின்றன.
The flux is the same for a closed surface of any shape around the charge. | மின்துகளைச் சூழ்ந்துள்ள எந்த வடிவ மூடிய பரப்புக்கும் மின்பாயம் சமம்.
! Φ_E = ∮ \v{E} . d\v{A} = ⟨Q_{encl}¦ε_0⟩
$Q_{encl}$ is the total charge inside the closed surface. | $Q_{encl}$ என்பது மூடிய பரப்பின் உள்ளே உள்ள மொத்த மின்னூட்டம்.`,
d:function(d,f){var x=280,y=235,i,a;
 d.s(1,3,function(){d.a(1,1);d.c(x,y,150,'lb','B',3).q(x,y,'+',24).m(x+6,y+54,'Q',R,28);d.a(1,1,.8).v(x-17,y-17,x-105,y-105,'K',3).m(x-72,y-46,'r').t(80,60,'Gaussian/sphere|காஸியன்/கோளம்',B,20);
  for(i=0;i<12;i++){a=i*Math.PI/6+.26;if(i===10)continue;d.a(1,2).v(x+30*Math.cos(a),y+30*Math.sin(a),x+205*Math.cos(a),y+205*Math.sin(a),'#a98be8',3)}
  a=-.52;d.a(2,1).l([x,y,x+150*Math.cos(a),y+150*Math.sin(a)],'M',2,{d:1}).r(x+150*Math.cos(a)-11,y+150*Math.sin(a)-11,22,22,'ly',O,3,3).v(x+158*Math.cos(a),y+158*Math.sin(a),x+215*Math.cos(a),y+215*Math.sin(a),O,6).m(x+205,y-70,r`d\v{A}`,O,26).v(x+160*Math.cos(a)-8,y+160*Math.sin(a)-12,x+262*Math.cos(a)-8,y+262*Math.sin(a)-12,P,6).m(x+212,y-156,r`\v{E}`,P,28)});
 d.s(4,function(){function sh(R0,k,ph){for(var p='',j=0;j<=60;j++){var t=j/60*2*Math.PI,q=R0*(1+k*Math.sin(3*t+ph)+k*.6*Math.cos(2*t));p+=(j?' L':'M')+(x+q*Math.cos(t)).toFixed(1)+','+(y+q*Math.sin(t)).toFixed(1)}return p+' Z'}
  d.a(4,1,.9).path(sh(182,.09,1),'G',2.6,{f:'lg'}).a(4,1,.5).path(sh(128,.1,2.4),'P',2.6,{f:'lp'}).a(4,1).path(sh(76,0,0),'B',2.6,{f:'lb'}).q(x,y,'+',22);for(i=0;i<10;i++){a=i*Math.PI/5+.3;d.a(4,1,1.3).v(x+28*Math.cos(a),y+28*Math.sin(a),x+224*Math.cos(a),y+224*Math.sin(a),'#8f98ad',2.6)}
  d.a(4,1).m(x-52,y+44,'A_1',B,25).a(4,1,.5).m(x-92,y+76,'A_2',P,25).a(4,1,.9).m(x-122,y+118,'A_3',G,25)})}});

FM.q('u01-q11',{t:['Field due to an infinitely long charged wire','மின்னூட்டம் பெற்ற முடிவிலா நீளக் கம்பியின் மின்புலம்'],q:['Obtain the expression for electric field due to an infinitely long charged wire.','மின்னூட்டம் பெற்ற முடிவிலா நீளமுள்ள கம்பியினால் ஏற்படும் மின்புலத்திற்கான சமன்பாட்டைப் பெறுக.'],c:{E:P,λ:R},
s:r`# Choose the Gaussian surface | காஸியன் பரப்பைத் தேர்தல்
~ $λ$ is the charge in one metre of the wire. | $λ$ என்பது ஒரு மீட்டர் நீளக் கம்பியில் உள்ள மின்னூட்டம்.
An infinitely long straight wire has uniform linear charge density $λ$. P is at a perpendicular distance $r$ from it. | முடிவிலா நீளமுடைய நேரான கம்பியின் சீரான மின்னூட்ட நீள் அடர்த்தி $λ$. P கம்பியிலிருந்து $r$ செங்குத்துத் தொலைவில் உள்ளது.
The field is radially outward and has the same magnitude at all points at distance $r$. So we choose a cylinder of radius $r$ and length $L$. | மின்புலம் ஆர வழியே வெளிநோக்கியும், $r$ தொலைவில் எங்கும் சம மதிப்புடனும் இருக்கும். எனவே $r$ ஆரமும் $L$ நீளமும் கொண்ட உருளையைத் தேர்வு செய்கிறோம்.
# Flux through the cylinder | உருளையின் வழியே மின்பாயம்
~ Top and bottom: field and area vector are at 90°, so the flux is zero. | மேல், கீழ்ப் பரப்புகள்: மின்புலமும் பரப்பு வெக்டரும் 90° இல் உள்ளதால் மின்பாயம் சுழி.
= Φ_E = ∮ \v{E} . d\v{A} = ∫\I{"curved|வளை"}{} \v{E} . d\v{A} + ∫\I{"top|மேல்"}{} \v{E} . d\v{A} + ∫\I{"bottom|கீழ்"}{} \v{E} . d\v{A}
Curved surface: $\v{E}$ is parallel to $d\v{A}$, so $\v{E}$ . $d\v{A}$ = $EdA$. | வளைபரப்பு: $\v{E}$ ஆனது $d\v{A}$ க்கு இணை. எனவே $\v{E}$ . $d\v{A}$ = $EdA$.
Top and bottom surfaces: $\v{E}$ is perpendicular to $d\v{A}$, so $\v{E}$ . $d\v{A}$ = 0. | மேல், கீழ்ப் பரப்புகள்: $\v{E}$ ஆனது $d\v{A}$ க்குச் செங்குத்து. எனவே $\v{E}$ . $d\v{A}$ = 0.
# Apply Gauss law | காஸ் விதியைப் பயன்படுத்தல்
$E$ is constant on the curved surface. The charge inside is $Q_{encl}$ = $λL$. | வளைபரப்பில் $E$ மாறிலி. உள்ளே உள்ள மின்னூட்டம் $Q_{encl}$ = $λL$.
= E ∫\I{"curved|வளை"}{} dA = ⟨λL¦ε_0⟩
Area of the curved surface = $2πrL$ | வளைபரப்பின் பரப்பு = $2πrL$
= E . 2πr~{L} = ⟨λ~{L}¦ε_0⟩
! E = ⟨1¦2πε_0⟩ ⟨λ¦r⟩
In vector form: | வெக்டர் வடிவில்:
= \v{E} = ⟨1¦2πε_0⟩ ⟨λ¦r⟩ \h{r}
# What the result tells | முடிவின் பொருள்
~ Point charge: $E$ ∝ 1/$r^2$. Long wire: $E$ ∝ 1/$r$. | புள்ளி மின்துகள்: $E$ ∝ 1/$r^2$. நீண்ட கம்பி: $E$ ∝ 1/$r$.
The field is inversely proportional to $r$. | மின்புலம் $r$ க்கு எதிர்த்தகவில் உள்ளது.
If $λ$ is positive, the field points away from the wire. If $λ$ is negative, it points towards the wire. | $λ$ > 0 எனில் மின்புலம் கம்பியிலிருந்து வெளிநோக்கியும், $λ$ < 0 எனில் கம்பியை நோக்கியும் இருக்கும்.`,
d:function(d,f){var x=250,i;
 d.a(1).r(x-11,20,22,440,'lr',R,2.6,6);for(i=0;i<11;i++)d.t(x,48+i*39,'+',R,20);d.m(x+30,48,'λ',R,28);
 d.a(1,1,.8).z(1,2).l([x+12,240,450,240],'M',2.4,{d:1}).c(450,240,6,'K').m(470,232,'P','K',27).m(350,230,'r');
 d.a(1,2,.8).path('M130,110 v260 a120,34 0 0 0 240,0 v-260',B,3).path('M130,110 a120,34 0 0 1 240,0 a120,34 0 0 1 -240,0 Z',B,3,{f:'rgba(29,78,216,.12)'}).path('M130,110 v260 a120,34 0 0 0 240,0 v-260 a120,34 0 0 1 -240,0 Z',B,0,{f:'rgba(29,78,216,.1)'}).path('M130,370 a120,34 0 0 1 240,0',B,2.2,{d:1}).dm(100,110,100,370,'L',null,-20,92).l([x,240,370,240],'M',2.4).m(312,230,'r');
 d.a(1,2).k(function(){[[-1,240],[1,240],[-1,310],[1,310],[-1,175],[1,175]].forEach(function(q){d.v(x+q[0]*122,q[1],x+q[0]*(q[1]===240?210:190),q[1],P,4.5)})}).m(484,248,r`\v{E}`,P,28);
 d.a(2,2).r(362,200,18,26,'ly',O,2.6).v(376,212,440,196,O,5).m(470,196,r`d\v{A}`,O,25);
 d.a(2,3).v(x+60,106,x+60,46,O,5).m(x+96,60,r`d\v{A}`,O,25).v(x+60,106,x+130,106,P,4.5).v(x+60,384,x+60,444,O,5).m(x+96,450,r`d\v{A}`,O,25);
}});

FM.q('u01-q12',{t:['Field due to a charged infinite plane sheet','மின்னூட்டம் பெற்ற முடிவிலா சமதளத் தட்டின் மின்புலம்'],q:['Obtain the expression for electric field due to a charged infinite plane sheet.','மின்னூட்டம் பெற்ற முடிவிலா சமதளப் பரப்பினால் ஏற்படும் மின்புலத்திற்கான சமன்பாட்டை வருவிக்க.'],c:{E:P,σ:R},
s:r`# Choose the Gaussian surface | காஸியன் பரப்பைத் தேர்தல்
~ $σ$ is the charge on one square metre of the sheet. | $σ$ என்பது ஒரு சதுர மீட்டர் பரப்பில் உள்ள மின்னூட்டம்.
An infinite plane sheet has uniform surface charge density $σ$. P is at a distance $r$ from the sheet. | முடிவிலா சமதளத் தட்டின் சீரான மின்னூட்டப் பரப்படர்த்தி $σ$. P தட்டிலிருந்து $r$ தொலைவில் உள்ளது.
The field is perpendicular to the sheet, outward on both sides. Choose a cylinder of length $2r$ and area of cross section $A$, passing through the sheet. | மின்புலம் தட்டுக்குச் செங்குத்தாக இருபுறமும் வெளிநோக்கி இருக்கும். தட்டின் வழியே செல்லும், $2r$ நீளமும் $A$ குறுக்குவெட்டுப் பரப்பும் கொண்ட உருளையைக் கருதுக.
# Flux through the cylinder | உருளையின் வழியே மின்பாயம்
= Φ_E = ∮ \v{E} . d\v{A} = ∫\I{"curved|வளை"}{} \v{E} . d\v{A} + ∫\I{"P"}{} \v{E} . d\v{A} + ∫\I{"P'"}{} \v{E} . d\v{A}
Curved surface: $\v{E}$ is perpendicular to $d\v{A}$. Flux = 0. | வளைபரப்பு: $\v{E}$ ஆனது $d\v{A}$ க்குச் செங்குத்து. மின்பாயம் = 0.
Flat faces P and P′: $\v{E}$ is parallel to $d\v{A}$. | தட்டையான பரப்புகள் P, P′: $\v{E}$ ஆனது $d\v{A}$ க்கு இணை.
= Φ_E = ∫\I{"P"}{} EdA + ∫\I{"P'"}{} EdA = 2EA
# Apply Gauss law | காஸ் விதியைப் பயன்படுத்தல்
Charge inside the cylinder: $Q_{encl}$ = $σA$ | உருளையின் உள்ளே உள்ள மின்னூட்டம்: $Q_{encl}$ = $σA$
= 2E~{A} = ⟨σ~{A}¦ε_0⟩
! E = ⟨σ¦2ε_0⟩
In vector form, with $\h{n}$ the outward unit vector: | வெக்டர் வடிவில் ($\h{n}$ வெளிநோக்கிய ஓரலகு வெக்டர்):
= \v{E} = ⟨σ¦2ε_0⟩ \h{n}
# What the result tells | முடிவின் பொருள்
~ There is no $r$ in the result. | முடிவில் $r$ இல்லை என்பதைக் கவனிக்க.
The field does not depend on the distance from the sheet. | மின்புலம் தட்டிலிருந்து உள்ள தொலைவைச் சார்ந்ததல்ல.
If $σ$ is positive, the field points away from the sheet. If $σ$ is negative, it points towards the sheet. | $σ$ > 0 எனில் மின்புலம் வெளிநோக்கியும், $σ$ < 0 எனில் உள்நோக்கியும் இருக்கும்.`,
d:function(d,f){var y=240,i,j;
 d.a(1,2,.8).path('M70,190 a18,50 0 0 0 0,100 L290,290 V190 Z',B,2.8,{f:'rgba(29,78,216,.13)'}).path('M70,190 a18,50 0 0 1 0,100',B,2.4,{d:1});
 d.a(1).path('M250,90 L330,40 V390 L250,440 Z',R,3,{f:'lr'});for(i=0;i<6;i++)for(j=0;j<2;j++)d.t(272+j*36,116+i*54-j*22,'+',R,22);d.m(352,64,'σ',R,30);
 d.a(1,2,.8).path('M300,190 H510 a18,50 0 0 1 0,100 H300 a18,50 0 0 1 0,-100 Z',B,2.8,{f:'rgba(29,78,216,.13)'}).path('M510,190 a18,50 0 0 0 0,100',B,2.4).m(474,248,'A',B,25);
 d.a(1,1,1).c(511,y,5,'K').m(520,176,'P','K',26).a(1,2,1.2).m(60,176,'P\'','K',26).dm(300,320,510,320,'r',null,0,26);
 d.a(1,2,1.6).v(530,y,572,y,P,5.5).v(50,y,8+18,y,P,5.5).m(556,222,r`\v{E}`,P,26).m(34,222,r`\v{E}`,P,26);
 d.a(2,2).v(400,190,400,134,O,5).m(434,146,r`d\v{A}`,O,25).v(400,214,456,214,P,4.5);
 d.a(2,3).v(530,264,570,264,O,5).m(548,300,r`d\v{A}`,O,24).v(50,264,14+10,264,O,5).m(40,300,r`d\v{A}`,O,24);
 d.a(4,1).chip(160,430,r`E = σ/2ε_0`,P,170).k(function(){}).a(4,1);
}});

FM.q('u01-q13',{t:['Field due to a charged spherical shell','மின்னூட்டம் பெற்ற கோளகக் கூட்டின் மின்புலம்'],q:['Obtain the expression for electric field due to a uniformly charged spherical shell.','மின்னூட்டம் சீராகப் பெற்ற ஒரு கோளகக் கூட்டினால் ஏற்படும் மின்புலத்திற்கான சமன்பாட்டைத் தருவிக்க.'],c:{E:P,Q:R},
s:r`# Point outside the shell (r > R) | கோளத்திற்கு வெளியே (r > R)
~ The dotted circle is the Gaussian sphere of radius $r$. | புள்ளிக் கோட்டு வட்டம் என்பது $r$ ஆரமுள்ள காஸியன் கோளம்.
A hollow spherical shell has radius $R$ and total charge $Q$, spread uniformly on its surface. | உள்ளீடற்ற கோளகக் கூட்டின் ஆரம் $R$; அதன் பரப்பில் சீராகப் பரவியுள்ள மொத்த மின்னூட்டம் $Q$.
Draw a Gaussian sphere of radius $r$ through P. By Gauss law, | P வழியே $r$ ஆரமுள்ள காஸியன் கோளம் வரைக. காஸ் விதிப்படி,
= ∮ \v{E} . d\v{A} = ⟨Q¦ε_0⟩
$\v{E}$ and $d\v{A}$ are in the same direction and $E$ is the same all over the surface. | $\v{E}$, $d\v{A}$ ஒரே திசையில் உள்ளன. பரப்பு முழுவதும் $E$ சமம்.
= E . 4πr^2 = ⟨Q¦ε_0⟩
! E = ⟨1¦4πε_0⟩ ⟨Q¦r^2⟩
It is as if the whole charge $Q$ is at the centre of the shell. | முழு மின்னூட்டம் $Q$ வும் கோளத்தின் மையத்தில் இருப்பது போன்றே இது அமைகிறது.
# Point on the surface (r = R) | கோளத்தின் பரப்பில் (r = R)
= \v{E} = ⟨1¦4πε_0⟩ ⟨Q¦R^2⟩ \h{r}
# Point inside the shell (r < R) | கோளத்திற்கு உள்ளே (r < R)
~ There is no charge inside this Gaussian sphere. | இந்தக் காஸியன் கோளத்தின் உள்ளே மின்னூட்டம் இல்லை.
Now the Gaussian sphere is inside the shell. There is no charge inside it, so $Q$ = 0. | இப்போது காஸியன் கோளம் கூட்டின் உள்ளே உள்ளது. அதன் உள்ளே மின்னூட்டம் இல்லை; எனவே $Q$ = 0.
= E . 4πr^2 = ⟨Q¦ε_0⟩ = 0
! E = 0
The field is zero at all points inside a uniformly charged shell. | சீராக மின்னூட்டம் பெற்ற கூட்டின் உள்ளே எல்லாப் புள்ளிகளிலும் மின்புலம் சுழி.
# Graph of E with distance | மின்புலம் – தொலைவு வரைபடம்
$E$ is zero up to $R$. It is maximum at the surface. After that, it falls as 1/$r^2$. | $R$ வரை $E$ சுழி. பரப்பில் பெருமம். பின்னர் 1/$r^2$ ஆகக் குறையும்.`,
d:function(d,f){var x=270,y=240,i,a;
 d.s(1,3,function(){d.a(1).c(x,y,100,'lr',R,5);for(i=0;i<14;i++){a=i*Math.PI/7;d.t(x+118*Math.cos(a),y+118*Math.sin(a)+7,'+',R,22)}d.c(x,y,4,'K').v(x,y,x-71,y+71,'K',3).m(x-24,y+58,'R','K',27).m(x-74,y-108,'Q',R,28);
  var g=f.i===0?182:f.i===1?100:56,L=f.i===2?'<':'>';
  if(f.i===0){d.a(1,2).path('M'+(x-g)+','+y+' a'+g+','+g+' 0 1 1 '+2*g+',0 a'+g+','+g+' 0 1 1 '+-2*g+',0',B,3,{d:1}).t(96,40,'Gaussian sphere|காஸியன் கோளம்',B,20).v(x,y,x+g*.86,y-g*.5,'K',3).m(x+86,y-68,'r','K',27).c(x+g*.866,y-g*.5,6,'K').m(x+g*.866-6,y-g*.5-20,'P','K',26).a(1,4).v(x+g*.866+6,y-g*.5-4,x+g*.866+92,y-g*.5-54,P,6).m(x+g*.866+70,y-g*.5-70,r`\v{E}`,P,28).v(x+g*.866+8,y-g*.5+8,x+g*.866+66,y-g*.5-26,O,5).m(x+g*.866+86,y-g*.5+4,r`d\v{A}`,O,25)}
  if(f.i===1){d.a(2).c(x+100,y,6,'K').m(x+136,y+36,'P','K',26);for(i=0;i<8;i++){a=i*Math.PI/4;d.v(x+134*Math.cos(a),y+134*Math.sin(a),x+206*Math.cos(a),y+206*Math.sin(a),P,4.5)}d.m(x+190,y-20,r`\v{E}`,P,28)}
  if(f.i===2){d.a(3,1).path('M'+(x-g)+','+y+' a'+g+','+g+' 0 1 1 '+2*g+',0 a'+g+','+g+' 0 1 1 '+-2*g+',0',B,3,{d:1}).v(x,y,x+48,y-28,'K',3).m(x+20,y-24,'r','K',25).m(x+70,y-34,'P','K',24).a(3,3).m(x,y+34,'E = 0',P,27).t(470,60,'Gaussian sphere/inside the shell|கூட்டின் உள்ளே/காஸியன் கோளம்',B,18)}});
 d.s(4,function(){d.a(4).ax(80,400,440,340,'r','E');var X=function(u){return 80+u*110},Y=function(v){return 400-v*260};d.a(4,1).l([80,400,190,400],P,7).m(136,376,'E = 0',P,24).a(4,1,1).l([190,400,190,140],'M',2.4,{d:1}).m(190,432,'R','K',27).a(4,1,1.6,1.6).cv(function(u){return 1/(u*u)},1,3.8,X,Y,P,5.5).a(4,1,2.6).m(370,250,'E ∝ 1/r^2',P,32)})}});

FM.q('u01-q14',{t:['Conductors in electrostatic equilibrium','நிலை மின் சமநிலையில் கடத்திகள்'],q:['Discuss the various properties of conductors in electrostatic equilibrium.','நிலை மின் சமநிலையில் உள்ள கடத்திகளின் பல்வேறு பண்புகளை விவாதிக்கவும்.'],c:{E:P,σ:R},
s:r`# Field inside is zero | உட்புறத்தில் மின்புலம் சுழி
~ Electrons move to the left and make an opposite field inside. | எலக்ட்ரான்கள் இடப்புறம் நகர்ந்து உள்ளே எதிர்மின்புலத்தை உருவாக்குகின்றன.
The electric field is zero everywhere inside the conductor, solid or hollow. | கடத்தியின் உட்புறத்தில் எல்லா இடங்களிலும் மின்புலம் சுழி. திண்மக் கடத்தி, உள்ளீடற்ற கடத்தி இரண்டுக்கும் இது பொருந்தும்.
In an external field $\v{E}$, free electrons move to one side. They set up an internal field $\v{E}_{int}$ that cancels $\v{E}$. | புற மின்புலம் $\v{E}$ இல் கட்டுறா எலக்ட்ரான்கள் ஒரு பக்கம் நகர்கின்றன. உருவாகும் அக மின்புலம் $\v{E}_{int}$, $\v{E}$ ஐச் சமன் செய்கிறது.
= \v{E} + \v{E}_{int} = 0
# No net charge inside | உட்புறத்தில் நிகர மின்னூட்டம் இல்லை
~ The dotted line is a Gaussian surface just inside. | புள்ளிக்கோடு என்பது பரப்புக்குச் சற்று உள்ளே உள்ள காஸியன் பரப்பு.
Draw a Gaussian surface just inside the conductor. $E$ = 0 on it, so the flux is zero. | கடத்தியின் பரப்புக்குச் சற்று உள்ளே காஸியன் பரப்பை வரைக. அங்கு $E$ = 0; எனவே மின்பாயம் சுழி.
= Φ_E = ⟨Q_{encl}¦ε_0⟩ = 0 ⇒ Q_{encl} = 0
So charges can stay only on the surface of the conductor. | எனவே மின்துகள்கள் கடத்தியின் புறப்பரப்பில் மட்டுமே இருக்க முடியும்.
# Field just outside | பரப்புக்குச் சற்று வெளியே மின்புலம்
~ Half of the small cylinder is inside the conductor. | சிறிய உருளையின் ஒரு பாதி கடத்தியின் உள்ளே உள்ளது.
The field outside is perpendicular to the surface. If it had a component along the surface, the charges would move. | வெளியே மின்புலம் பரப்புக்குச் செங்குத்தாக இருக்கும். பரப்புக்கு இணையான கூறு இருந்தால் மின்துகள்கள் நகரும்.
For the small cylinder of area $A$, only the outer flat face gives flux. | $A$ பரப்புள்ள சிறிய உருளையில் வெளித் தட்டைப் பரப்பு மட்டுமே மின்பாயம் தரும்.
= E~{A} = ⟨σ~{A}¦ε_0⟩
! E = ⟨σ¦ε_0⟩
# Same potential everywhere | எங்கும் ஒரே மின்னழுத்தம்
There is no field along the surface, so no work is done in moving a charge on the surface. | பரப்பின் வழியே மின்புலம் இல்லாததால், பரப்பில் மின்துகளை நகர்த்த வேலை தேவையில்லை.
So the potential is the same on the surface and inside. The conductor is equipotential. | எனவே பரப்பிலும் உட்புறத்திலும் மின்னழுத்தம் ஒன்றே. கடத்தி சம மின்னழுத்தத்தில் இருக்கும்.`,
d:function(d,f){var i;
 var blob='M300,70 C400,60 480,130 460,220 C445,300 500,350 420,400 C330,450 200,420 160,340 C120,260 130,180 180,130 C215,95 250,75 300,70 Z';
 d.s(1,function(){d.a(1);for(i=0;i<7;i++){var y=80+i*50;d.v(30,y,184,y,P,3).v(396,y,552,y,P,3)}d.m(60,54,r`\v{E}`,P,28).r(190,50,200,360,'lk','K',3.4,6).t(290,440,'conductor|கடத்தி','K',21);
  for(i=0;i<6;i++){var p=d.p(1,2,.3+i*.1,1.6);d.a(1).q(290-80*p+(1-p)*(i%2?30:-30),80+i*56,'-',12);d.a(1,2,1.4).t(368,88+i*56,'+',R,26)}
  d.a(1,2,2).v(340,236,250,236,B,5.5).m(296,216,r`\v{E}_{int}`,B,26).v(250,280,340,280,P,5.5).m(296,314,r`\v{E}`,P,26).a(1,3).m(290,380,'E = 0','K',28)});
 d.s(2,function(){d.a(2).path(blob,'K',3.6,{f:'lk'}).a(2,1).x('<g transform="translate(26 23) scale(.91)">').path(blob,B,3,{d:1}).x('</g>').t(290,40,'Gaussian surface|காஸியன் பரப்பு',B,20).a(2,2).m(300,236,'E = 0',P,30).m(300,286,'Q_{encl} = 0',R,30);
  d.a(2,3);[[310,86],[400,100],[456,170],[450,250],[446,350],[380,404],[290,410],[200,368],[152,290],[156,200],[210,120]].forEach(function(q){d.t(q[0]+(q[0]-300)*.13,q[1]+(q[1]-240)*.13+8,'+',R,26)})});
 d.s(3,function(){d.a(3).path('M20,470 V300 Q280,210 560,300 V470 Z','K',3.6,{f:'lk'}).t(120,420,'conductor|கடத்தி','K',21);for(i=0;i<9;i++){var x=50+i*60;d.t(x,Math.round(300-((1-Math.pow((x-290)/270,2))*45))+24,'+',R,24)}
  d.a(3,1);[90,190,390,490].forEach(function(x){d.v(x,300-(1-Math.pow((x-290)/270,2))*45-8,x+(x-290)*.12,120,P,4)});d.a(3,2).path('M250,170 V330 a40,12 0 0 0 80,0 V170',B,3,{f:'rgba(29,78,216,.15)'}).path('M250,170 a40,12 0 0 1 80,0 a40,12 0 0 1 -80,0 Z',B,3,{f:'lb'}).v(290,166,290,50,P,6).m(318,70,r`\v{E}`,P,30).m(350,180,'A',B,26).a(3,2,1.2).m(290,384,'E = 0',P,26)});
 d.s(4,function(){d.a(4).path(blob,'K',3.6,{f:'lg'}).a(4,1).c(200,150,8,'K').m(196,130,'V','K',27).c(430,370,8,'K').m(456,392,'V','K',27).c(300,250,8,'K').m(326,250,'V','K',27).v(200,150,300,250,'M',3,{d:1}).v(300,250,430,370,'M',3,{d:1}).a(4,2).t(300,455,'equal potential everywhere|எங்கும் சம மின்னழுத்தம்',G,22)})}});

FM.q('u01-q15',{t:['Electrostatic induction','நிலைமின் தூண்டல்'],q:['Explain the process of electrostatic induction.','நிலை மின் தூண்டல் செயல்முறையை விவரிக்கவும்.'],c:{},
s:r`# Charged rod near the sphere | மின்னூட்டம் பெற்ற தண்டு அருகில்
~ The rod does not touch the sphere at any time. | தண்டு எந்நேரமும் கோளத்தைத் தொடுவதில்லை.
Charging a body without actual contact is called electrostatic induction. | தொடுதல் இன்றியே ஒரு பொருளை மின்னேற்றம் பெறச் செய்யும் நிகழ்வு நிலைமின் தூண்டல் எனப்படும்.
Take an uncharged conducting sphere on an insulating stand. Bring a negatively charged rod near it. | மின்கடத்தாத் தாங்கியின் மீது உள்ள மின்னூட்டமற்ற கடத்திக் கோளத்தைக் கருதுக. எதிர் மின்னூட்டம் பெற்ற தண்டை அருகில் கொண்டு வருக.
The rod repels the electrons to the far side. So the near side becomes positive and the far side becomes negative. | தண்டு எலக்ட்ரான்களை எதிர்ப்பக்கத்துக்கு விரட்டுகிறது. எனவே அருகில் உள்ள பக்கம் நேர் மின்னூட்டமும், தொலைவில் உள்ள பக்கம் எதிர் மின்னூட்டமும் பெறும்.
The net charge is still zero. | நிகர மின்னூட்டம் இன்னும் சுழியே.
# Connect the sphere to the ground | தரையிணைப்பு
Connect the sphere to the ground by a wire. This is called grounding. | கோளத்தைக் கம்பி மூலம் தரையுடன் இணைக்க வேண்டும். இது தரையிணைப்பு எனப்படும்.
The electrons flow to the ground. The positive charges stay, because the rod attracts them. | எலக்ட்ரான்கள் தரைக்குச் செல்கின்றன. நேர் மின்துகள்கள் தண்டினால் கவரப்படுவதால் அங்கேயே இருக்கின்றன.
# Remove the wire | கம்பியை நீக்குதல்
Remove the grounding wire. The positive charges remain near the rod. | தரையிணைப்புக் கம்பியை நீக்குக. நேர் மின்துகள்கள் தண்டின் அருகிலேயே இருக்கும்.
# Remove the rod | தண்டை நீக்குதல்
~ The neutral sphere is now positively charged. | மின்நடுநிலையில் இருந்த கோளம் இப்போது நேர் மின்னூட்டம் பெற்றுள்ளது.
Take the rod away. The positive charges spread uniformly over the surface of the sphere. | தண்டை அப்புறப்படுத்துக. நேர் மின்துகள்கள் கோளத்தின் பரப்பில் சீராகப் பரவும்.
Thus the neutral sphere becomes positively charged. | இவ்வாறு மின்நடுநிலையில் இருந்த கோளம் நேர் மின்னூட்டம் பெறுகிறது.`,
d:function(d,f){var x=310,y=190,i,a;
 d.a(1,2).r(x-9,y+88,18,130,'lo',O,2.6,3).r(x-90,y+216,180,18,'lk','K',2.6,4).c(x,y,92,'lb','B',3.6).t(x+140,y+190,'insulating/stand|மின்கடத்தாத்/தாங்கி',O,18);
 var out=d.p(4,1,.2,1.4),rx=-190*out,ry=-90*out,inn=(1-d.p(1,2,.6,1.2))*-140;
 d.a(1,2,.5).dim(1-out).x('<g transform="translate('+(rx+inn)+' '+(ry+inn*.5)+') rotate(24 110 90)">').r(20,66,170,34,'lk','K',3,17);for(i=0;i<5;i++)d.q(46+i*30,83,'-',10);d.x('</g>');
 var sp=d.p(4,1,.6,1.6),gone=d.p(2,2,.2,1.8);
 for(i=0;i<7;i++){a=(140+i*13.5)*Math.PI/180;var b=(i*360/7)*Math.PI/180,A=a+(b+(b<a-Math.PI?2*Math.PI:0)-a)*sp;d.a(1,3).q(x+74*Math.cos(A)*1,y-74*Math.sin(A)*(1),'+',12)}
 for(i=0;i<7;i++){a=(-40+i*13.5)*Math.PI/180;var px=x+74*Math.cos(a),py=y-74*Math.sin(a),g=Math.max(0,Math.min(1,gone*1.9-i*.13));d.a(1,3);if(g>0){var q=f.i===1?FM.K.on([[px,py],[x+92,y+10],[x+190,y+40],[x+190,y+130]],g*(180+90)):null;if(q&&g<1)d.q(q[0],q[1],'-',12)}else d.q(px,py,'-',12)}
 d.a(2,1).z(3,1).l([x+92,y+8,x+190,y+38,x+190,y+128],'K',3.4).l([x+164,y+128,x+216,y+128],'K',4).l([x+173,y+138,x+207,y+138],'K',4).l([x+182,y+148,x+198,y+148],'K',4).t(x+206,y+70,'ground|தரை','K',18,'start');
 d.a(1,4).z(2).t(x,y+8,'net charge = 0|நிகர மின்னூட்டம் = 0','K',19);d.a(4,2).t(x,y+8,'positive|நேர் மின்னூட்டம்',R,21)}});

function mol(d,x,y,a,s){s=s||1;d.x('<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+a.toFixed(1)+') scale('+s+')"><ellipse rx="30" ry="15" fill="#e9edf3" stroke="#6b7a90" stroke-width="1.6"/><path d="M0,-15 A30,15 0 0 1 0,15 Z" fill="#f3b1aa"/><path d="M0,-15 A30,15 0 0 0 0,15 Z" fill="#a9c4f7"/><path d="M-21,0 h11 M10,0 h11 M15.500,-5.500 v11" stroke="#14233b" stroke-width="2.4"/></g>')}
FM.q('u01-q16',{t:['Dielectrics and the field inside them','மின்காப்பும் அதன் உள்ளே மின்புலமும்'],q:['Explain dielectrics in detail and how an electric field is induced inside a dielectric.','மின்காப்பை விளக்கி, எவ்வாறு மின்காப்பினுள் மின்புலம் தூண்டப்படுகிறது என்பதையும் விளக்கவும்.'],c:{},
s:r`# What is a dielectric? | மின்காப்பு என்றால் என்ன?
~ No external field: the two centres are together. In a field: they separate. | புலம் இல்லாதபோது மையங்கள் ஒன்றாக உள்ளன. புலத்தில் அவை பிரிகின்றன.
A dielectric is a non-conducting material. It has no free electrons. Examples: ebonite, glass and mica. | மின்காப்பு என்பது மின்னோட்டத்தைக் கடத்தாத பொருள். இதில் கட்டுறா எலக்ட்ரான்கள் இல்லை. எ.கா: எபோனைட், கண்ணாடி, மைக்கா.
Non-polar molecules: the centres of positive and negative charges coincide. No permanent dipole moment. Examples: H₂, O₂, CO₂. | மின்முனைவற்ற மூலக்கூறுகள்: நேர், எதிர் மின்னூட்ட மையங்கள் ஒன்றாகப் பொருந்தும். நிலைத்த இருமுனை திருப்புத்திறன் இல்லை. எ.கா: H₂, O₂, CO₂.
In an external field, the two centres separate by a small distance and a dipole moment is induced. | புற மின்புலத்தில் இரு மையங்களும் சிறிது விலகி, இருமுனை திருப்புத்திறன் தூண்டப்படுகிறது.
# Polar molecules | மின்முனைவுள்ள மூலக்கூறுகள்
~ The field turns the molecules into line. | மின்புலம் மூலக்கூறுகளை ஒரே திசையில் ஒருங்கமைக்கிறது.
Polar molecules: the centres of charges are separated even without a field. They have a permanent dipole moment. Examples: H₂O, N₂O, HCl, NH₃. | மின்முனைவுள்ள மூலக்கூறுகள்: புலம் இல்லாதபோதும் மின்னூட்ட மையங்கள் பிரிந்திருக்கும். நிலைத்த இருமுனை திருப்புத்திறன் உண்டு. எ.கா: H₂O, N₂O, HCl, NH₃.
Without a field they point in all directions, so the net dipole moment is zero. In a field, they line up along the field. | புலம் இல்லாதபோது வெவ்வேறு திசைகளில் அமைவதால் நிகர இருமுனை திருப்புத்திறன் சுழி. புலத்தில் அவை புலத்தின் திசையில் ஒருங்கமைகின்றன.
# Polarisation | மின்முனைவாக்கம்
The total dipole moment per unit volume is called polarisation $\v{P}$. | ஓரலகு பருமனில் உள்ள மொத்த இருமுனை திருப்புத்திறன் மின்முனைவாக்கம் $\v{P}$ எனப்படும்.
= \v{P} = χ_e \v{E}_{ext}
$χ_e$ is the electric susceptibility. | $χ_e$ என்பது மின் ஏற்புத்திறன்.
# Induced field inside | உள்ளே தூண்டப்படும் மின்புலம்
~ Inside, + and − cancel. Only the two end faces have charge. | உள்ளே + உம் − உம் சமன் செய்கின்றன. இரு விளிம்புகளில் மட்டுமே மின்னூட்டம் உள்ளது.
Place a dielectric slab between two oppositely charged plates. The field $\v{E}_{ext}$ polarises it. | எதிரெதிர் மின்னூட்டம் பெற்ற இரு தட்டுகளுக்கு இடையே மின்காப்புப் பாளத்தை வைக்கவும். $\v{E}_{ext}$ அதை மின்முனைவாக்குகிறது.
Bound charges $-σ_b$ and $+σ_b$ appear on the two faces. They cannot move freely. | இரு பக்கங்களிலும் $-σ_b$, $+σ_b$ என்ற கட்டுண்ட மின்துகள்கள் தோன்றுகின்றன. இவை தன்னிச்சையாக இயங்க முடியாது.
They produce an internal field $\v{E}_{int}$ opposite to $\v{E}_{ext}$. | இவை $\v{E}_{ext}$ க்கு எதிர்த்திசையில் அக மின்புலம் $\v{E}_{int}$ ஐ உருவாக்குகின்றன.
= E = E_{ext} - E_{int}
So the net field inside a dielectric is not zero, but it is less than the external field. | எனவே மின்காப்பின் உள்ளே நிகர மின்புலம் சுழியல்ல; ஆனால் புற மின்புலத்தை விடக் குறைவு.`,
d:function(d,f){var i,j;
 d.s(1,function(){var s=d.p(1,3,.3,1.2);d.a(1,2).c(150,220,88,'lb','B',3).q(150,220,'+',16).c(150,220,5,B).t(150,345,'no field|புலம் இல்லை','K',21).a(1,3).c(430,220,88,'lb','B',3).q(430-30*s,220,'-',16).q(430+30*s,220,'+',16).v(360,96,500,96,P,5).m(526,104,r`\v{E}`,P,28).v(404,268,458,268,G,4.5).m(484,276,r`\v{p}`,G,27).t(430,345,'in a field|மின்புலத்தில்','K',21)});
 d.s(2,function(){var s=d.p(2,2,1.4,1.8);d.a(2).r(80,90,420,300,'lk','M',2,10);var A=[30,140,250,-60,200,95,-120,310,170,-20,65,230];for(i=0;i<4;i++)for(j=0;j<3;j++)mol(d,145+i*97,145+j*96,A[i*3+j]*(1-s)+5*Math.sin(f.c*3+i*2+j)*(1-s*.6),1.05);d.a(2,2,1.2);[60,420].forEach(function(y){d.v(120,y,460,y,P,4)});d.m(490,66,r`\v{E}`,P,28)});
 d.s(3,4,function(){var pl=f.i===3;d.a(3).r(120,70,340,340,'lk','M',2,4);for(i=0;i<4;i++)for(j=0;j<4;j++)mol(d,168+i*81,116+j*83,0,1.05);
  d.a(3).v(150,42,430,42,P,4).m(460,50,r`\v{E}_{ext}`,P,26);if(!pl)d.a(3,1).v(210,446,370,446,G,6).m(400,454,r`\v{P}`,G,30);
  if(pl){d.a(4,1).r(58,50,22,380,'lr',R,3,3).r(500,50,22,380,'lb',B,3,3);for(i=0;i<8;i++)d.t(69,86+i*46,'+',R,22).t(511,86+i*46,'−',B,22);
   d.a(4,2).r(122,76,28,328,'none',B,3,14).r(430,76,28,328,'none',R,3,14).m(150,448,'-σ_b',B,26).m(434,448,'+σ_b',R,26).a(4,3).v(380,241,210,241,B,7).m(296,226,r`\v{E}_{int}`,B,30)}})}});

function plates(d,x,y1,y2,w){d.r(x-9,y1,18,y2-y1,'lr',R,3,3).r(x+w-9,y1,18,y2-y1,'lb',B,3,3);for(var i=0;i<7;i++){var y=y1+20+i*(y2-y1-32)/6;d.t(x,y+6,'+',R,20).t(x+w,y+6,'−',B,20)}}
FM.q('u01-q17',{t:['Capacitance of a parallel plate capacitor','இணைத்தட்டு மின்தேக்கியின் மின்தேக்குத்திறன்'],q:['Obtain the expression for capacitance for a parallel plate capacitor.','இணைத்தட்டு மின்தேக்கியின் மின்தேக்குத்திறனுக்கான கோவையைப் பெறுக.'],c:{E:P,V:O},
s:r`# The capacitor | மின்தேக்கி
~ The distance $d$ is very small compared with the size of the plates. | தட்டுகளின் அளவை ஒப்பிட, இடைத்தொலைவு $d$ மிகவும் சிறியது.
Two parallel plates, each of area $A$, are separated by a small distance $d$. | ஒவ்வொன்றும் $A$ பரப்பளவு கொண்ட இரு இணைத்தட்டுகள் $d$ இடைத்தொலைவில் உள்ளன.
They carry charges $+Q$ and $-Q$. The surface charge density is $σ$ = $Q$/$A$. | அவற்றின் மின்னூட்டங்கள் $+Q$, $-Q$. மின்னூட்டப் பரப்படர்த்தி $σ$ = $Q$/$A$.
# Electric field between the plates | தட்டுகளுக்கு இடையே மின்புலம்
The field between two infinite parallel plates is uniform. | இரு முடிவிலா இணைத்தட்டுகளுக்கு இடையே மின்புலம் சீரானது.
= E = ⟨σ¦ε_0⟩ = ⟨Q¦Aε_0⟩
# Potential difference | மின்னழுத்த வேறுபாடு
Since the field is uniform, | மின்புலம் சீரானது என்பதால்,
= V = Ed = ⟨Qd¦Aε_0⟩
# Capacitance | மின்தேக்குத்திறன்
= C = ⟨Q¦V⟩ = ⟨~{Q}¦⟨~{Q}d¦Aε_0⟩⟩
! C = ⟨ε_0A¦d⟩
# What the result tells | முடிவின் பொருள்
~ Bigger plates, more $C$. Closer plates, more $C$. | பெரிய தட்டுகள் → $C$ அதிகம். நெருக்கமான தட்டுகள் → $C$ அதிகம்.
Capacitance is directly proportional to the area $A$ of the plates. | மின்தேக்குத்திறன், தட்டுகளின் பரப்பு $A$ க்கு நேர்த்தகவில் உள்ளது.
Capacitance is inversely proportional to the distance $d$ between the plates. | மின்தேக்குத்திறன், தட்டுகளின் இடைத்தொலைவு $d$ க்கு எதிர்த்தகவில் உள்ளது.`,
d:function(d,f){var b=f.i===4?d.p(5,1,.3,1.2):0,c=f.i===4?d.p(5,2,.3,1.4):0,y1=90-30*b,y2=370+30*b,x=150+50*c,w=280-100*c,i;
 d.a(1);plates(d,x,y1,y2,w);d.a(1,1).m(x-46,240,'A','K',28).m(x+w+46,240,'A','K',28).a(1,1,1).dm(x,y2+36,x+w,y2+36,'d',null,0,28);d.a(1,2).m(x-6,y1-18,'+Q',R,28).m(x+w+8,y1-18,'-Q',B,28);
 d.a(2,1);for(i=0;i<7;i++)d.v(x+14,y1+24+i*(y2-y1-48)/6,x+w-14,y1+24+i*(y2-y1-48)/6,P,3);d.m(x+w/2,y1-14,r`\v{E}`,P,30);
 d.a(3,1).z(5).chip(290,240,'V = Ed',O,130);if(f.i===4)d.a(5,1).chip(290,240,c>.5?'d ▼   C ▲':b>.5?'A ▲   C ▲':'C',G,150)}});

FM.q('u01-q18',{t:['Energy stored in a capacitor','மின்தேக்கியில் சேமிக்கப்படும் ஆற்றல்'],q:['Obtain the expression for energy stored in the parallel plate capacitor.','இணைத்தட்டு மின்தேக்கியினுள் சேமித்து வைக்கப்படும் ஆற்றலுக்கான சமன்பாட்டைப் பெறுக.'],c:{V:O},
s:r`# Work done to charge the capacitor | மின்னேற்றம் செய்யத் தேவையான வேலை
~ The battery moves electrons from one plate to the other. | மின்கலன் ஒரு தட்டிலிருந்து மற்றொரு தட்டுக்கு எலக்ட்ரான்களை நகர்த்துகிறது.
When a battery is connected, it transfers charge from one plate to the other. For this, work is done. This work is stored as electrostatic potential energy. | மின்கலனை இணைக்கும்போது, அது ஒரு தட்டிலிருந்து மற்றொரு தட்டுக்கு மின்துகள்களை மாற்றுகிறது. இதற்குச் செய்யப்படும் வேலை, நிலை மின்னழுத்த ஆற்றலாகச் சேமிக்கப்படுகிறது.
Work done to transfer a small charge $dQ$ at potential difference $V$: | $V$ மின்னழுத்த வேறுபாட்டில் $dQ$ மின்னூட்டத்தை மாற்றச் செய்யப்படும் வேலை:
= dW = VdQ "where|இங்கு" V = ⟨Q¦C⟩
# Total work | மொத்த வேலை
~ The shaded area under the line is the work done. | கோட்டின் கீழ் நிழலிட்ட பரப்பு, செய்யப்பட்ட வேலையைக் குறிக்கிறது.
Total work done to give a charge $Q$: | $Q$ மின்னூட்டம் பெறச் செய்யப்படும் மொத்த வேலை:
= W = ∫\I{0}{Q} ⟨Q¦C⟩ dQ = ⟨Q^2¦2C⟩
! U_E = ⟨Q^2¦2C⟩ = ⟨1¦2⟩CV^2
Here $Q$ = $CV$. The energy is proportional to $C$ and to $V^2$. | இங்கு $Q$ = $CV$. ஆற்றல் $C$ க்கும் $V^2$ க்கும் நேர்த்தகவில் உள்ளது.
# Where is the energy stored? | ஆற்றல் எங்கே சேமிக்கப்படுகிறது?
~ The energy is in the space where the field is. | மின்புலம் உள்ள வெளியிலேயே ஆற்றல் உள்ளது.
Put $C$ = $⟨ε_0A¦d⟩$ and $V$ = $Ed$. | $C$ = $⟨ε_0A¦d⟩$, $V$ = $Ed$ எனப் பிரதியிட,
= U_E = ⟨1¦2⟩ \p{⟨ε_0A¦d⟩} (Ed)^2 = ⟨1¦2⟩ε_0(Ad)E^2
$Ad$ is the volume of the space between the plates. | $Ad$ என்பது தட்டுகளுக்கு இடையே உள்ள வெளியின் பருமன்.
# Energy density | ஆற்றல் அடர்த்தி
The energy stored per unit volume of space is the energy density. | ஓரலகு பருமனில் சேமிக்கப்படும் ஆற்றல், ஆற்றல் அடர்த்தி எனப்படும்.
! u_E = ⟨U_E¦"Volume|பருமன்"⟩ = ⟨1¦2⟩ε_0E^2
The energy is stored in the electric field between the plates. | ஆற்றல், தட்டுகளுக்கு இடையே உள்ள மின்புலத்தில் சேமிக்கப்படுகிறது.`,
d:function(d,f){var i;
 d.s(1,function(){var n=Math.floor(7*d.p(1,1,.6,4.5)+.01);d.a(1).l([200,240,90,240,90,410,268,410],'K',3.4).l([380,240,490,240,490,410,312,410],'K',3.4).ce(290,410,180).m(290,458,'V',O,28).t(250,392,'+','K',24).t(330,392,'−','K',24);d.r(200,70,18,300,'lr',R,3,3).r(362,70,18,300,'lb',B,3,3);
  for(i=0;i<n;i++)d.t(209,102+i*40,'+',R,24).t(371,102+i*40,'−',B,24);d.a(1,1,.4).m(180,60,'+Q',R,27).m(404,60,'-Q',B,27);if(n<7||f.t<99)d.a(1,1).fl([209,240,90,240,90,410,268,410],-50,B).fl([371,240,490,240,490,410,312,410],50,B);d.a(1,2).m(290,150,'dQ',G,30).v(330,170,250,170,G,4)});
 d.s(2,function(){d.a(2).ax(90,390,420,330,'Q','V');d.a(2,1,.3,1.6).l([90,390,430,130],O,5).a(2,2);d.x('<path d="M90,390 L430,130 V390 Z" fill="#fdebd3" opacity="'+.9*d.g+'"/>').l([90,390,430,130],O,5).l([430,390,430,130,90,130],'M',2,{d:1}).m(430,422,'Q','K',26).m(62,138,'V',O,26).m(330,330,'W = ½ QV',O,29).a(2,1,1).r(240,275,16,115,'G').m(262,424,'dQ',G,24)});
 d.s(3,4,function(){d.a(3);plates(d,150,80,360,280);for(i=0;i<6;i++)d.v(164,108+i*45,416,108+i*45,P,2.6);d.a(3,3).x('<rect x="162" y="82" width="256" height="276" fill="#7c3aed" opacity="'+.16*d.g+'"/>').dm(150,392,430,392,'d',null,0,28).m(104,226,'A','K',28).a(3,3,.5).t(290,60,'volume = Ad|பருமன் = Ad','K',22);d.a(4,1).r(262,196,56,56,'ly',O,3.4,4).m(290,232,'u_E',O,27)})}});

FM.q('u01-q19',{t:['Dielectric in a parallel plate capacitor','இணைத்தட்டு மின்தேக்கியில் மின்காப்பின் விளைவு'],q:['Explain in detail the effect of a dielectric placed in a parallel plate capacitor.','இணைத்தட்டு மின்தேக்கியினுள் மின்காப்பு வைக்கப்படுவதால் ஏற்படும் விளைவுகளை விரிவாக எழுதுக.'],c:{},
s:r`# Case 1: battery disconnected | நேர்வு 1: மின்கலன் துண்டிக்கப்பட்டது
~ The battery is removed. So the charge $Q_0$ cannot change. | மின்கலன் நீக்கப்பட்டதால் மின்னூட்டம் $Q_0$ மாறாது.
The capacitor is charged by a battery of voltage $V_0$. The charge is $Q_0$. | $V_0$ மின்னழுத்தமுள்ள மின்கலனால் மின்தேக்கி மின்னேற்றம் பெறுகிறது. மின்னூட்டம் $Q_0$.
= C_0 = ⟨Q_0¦V_0⟩
The battery is removed. Then a dielectric is inserted between the plates. The field decreases. | மின்கலன் நீக்கப்பட்ட பின், தட்டுகளுக்கு இடையே மின்காப்பு நுழைக்கப்படுகிறது. மின்புலம் குறைகிறது.
= E = ⟨E_0¦ε_r⟩ "since|ஏனெனில்" ε_r > 1, E < E_0
# V decreases, C increases | V குறையும், C அதிகரிக்கும்
The potential difference decreases. The charge $Q_0$ is constant. | மின்னழுத்த வேறுபாடு குறையும். மின்னூட்டம் $Q_0$ மாறாது.
= V = Ed = ⟨E_0¦ε_r⟩d = ⟨V_0¦ε_r⟩
= C = ⟨Q_0¦V⟩ = ε_r⟨Q_0¦V_0⟩ = ε_rC_0
! C = ⟨ε_rε_0A¦d⟩ = ⟨εA¦d⟩
# Energy decreases | ஆற்றல் குறையும்
~ The capacitor spends energy in pulling the dielectric in. | மின்காப்பை உள்ளே இழுக்க மின்தேக்கி ஆற்றலைச் செலவிடுகிறது.
= U_0 = ⟨1¦2⟩⟨Q_0^2¦C_0⟩
= U = ⟨1¦2⟩⟨Q_0^2¦C⟩ = ⟨1¦2⟩⟨Q_0^2¦ε_rC_0⟩ = ⟨U_0¦ε_r⟩
Since $ε_r$ > 1, $U$ < $U_0$. | $ε_r$ > 1 என்பதால் $U$ < $U_0$.
# Case 2: battery connected | நேர்வு 2: மின்கலன் இணைக்கப்பட்டுள்ளது
~ The battery stays connected. So the voltage $V_0$ cannot change. | மின்கலன் இணைப்பிலேயே உள்ளதால் மின்னழுத்தம் $V_0$ மாறாது.
The potential difference $V_0$ is constant. When the dielectric is inserted, the charge increases. | மின்னழுத்த வேறுபாடு $V_0$ மாறாது. மின்காப்பை நுழைக்கும்போது மின்னூட்டம் அதிகரிக்கிறது.
= Q = ε_rQ_0
= C = ⟨Q¦V_0⟩ = ε_r⟨Q_0¦V_0⟩ = ε_rC_0
Energy also increases: | ஆற்றலும் அதிகரிக்கிறது:
= U = ⟨1¦2⟩CV_0^2 = ⟨1¦2⟩ε_rC_0V_0^2 = ε_rU_0
# Summary | தொகுப்பு
In both cases the capacitance becomes $ε_r$ times. | இரு நேர்வுகளிலும் மின்தேக்குத்திறன் $ε_r$ மடங்காகிறது.`,
d:function(d,f){var c2=f.i===3,p=c2?d.p(4,1,1.2,1.8):d.p(1,3,1.4,1.8),i,dis=c2?0:d.p(1,3,0,.8),more=c2?d.p(4,2,0,1):0;
 d.s(1,4,function(){
  d.a(1).r(110,110,330,20,'lr',R,3,3).r(110,290,330,20,'lb',B,3,3);var n=8+Math.round(6*more);for(i=0;i<n;i++){var x=110+330*(i+.5)/n;d.t(x,127,'+',R,20).t(x,307,'−',B,20)}
  var m=c2?8:p>.5?4:8;for(i=0;i<m;i++){var X=130+290*(i+.5)/m;d.v(X,136,X,284,P,3)}
  d.a(1);if(p>0||c2)d.r(110+(1-p)*-420,136,330,148,'rgba(10,112,80,.2)',G,2.6,3);if(p>.6)d.m(400,250,'ε_r',G,30);
  d.m(80,216,'d','K',26).m(276,96,c2&&more>.5?'Q = ε_rQ_0':'Q_0',R,28).m(276,222,p>.6&&!c2?'E = E_0/ε_r':'E_0',P,28);
  var X0=440+0,sh=70*dis;d.a(1).l([440,120,480+sh,120,480+sh,190],'K',3.2,{op:1-dis*.75}).l([440,300,480+sh,300,480+sh,214],'K',3.2,{op:1-dis*.75}).dim(1-dis*.75).ce(480+sh,202,-90).m(524+sh*.2,176,'V_0',O,26);d.op=1;
  d.a(2,2).z(3).chip(180,400,'V = V_0/ε_r',O,180).a(2,3).z(3).chip(390,400,'C = ε_rC_0',G,180).a(3,2).z(4).chip(290,400,'U = U_0/ε_r',P,190).a(4,3).z(5).chip(180,400,'C = ε_rC_0',G,180).a(4,5).z(5).chip(390,400,'U = ε_rU_0',P,180);
  d.a(1).t(290,40,c2?'battery connected|மின்கலன் இணைப்பில் உள்ளது':dis>.5?'battery disconnected|மின்கலன் துண்டிக்கப்பட்டது':'charging|மின்னேற்றம்','K',21)});
 d.s(5,function(){d.a(5);var T=[['','battery off|துண்டிப்பு','battery on|இணைப்பு'],['Q','=','▲'],['V','▼','='],['E','▼','='],['C','▲','▲'],['U','▼','▲']];T.forEach(function(q,i){var y=70+i*66;d.a(5,0,i*.25);if(i)d.l([60,y-40,520,y-40],'M',1.6).m(110,y+6,q[0],'K',30);[1,2].forEach(function(k){var x=k===1?270:440;if(!i)d.t(x,y,q[k],'K',20);else if(q[k]==='=')d.t(x,y+4,'same|மாறாது','M',21);else d.m(x,y+8,q[k],q[k]==='▲'?R:B,28)})})})}});

FM.q('u01-q20',{t:['Capacitors in series and in parallel','தொடரிணைப்பிலும் பக்க இணைப்பிலும் மின்தேக்கிகள்'],q:['Derive the expression for resultant capacitance, when capacitors are connected in series and in parallel.','தொடரிணைப்பு மற்றும் பக்க இணைப்பில் மின்தேக்கிகள் இணைக்கப்படும்போது விளையும் தொகுபயன் மின்தேக்குத்திறனுக்கான சமன்பாடுகளைப் பெறுக.'],c:{'C_1':R,'C_2':B,'C_3':G,'V_1':R,'V_2':B,'V_3':G,'Q_1':R,'Q_2':B,'Q_3':G},
s:r`# Capacitors in series | தொடரிணைப்பில் மின்தேக்கிகள்
~ In series, the charge $Q$ is the same on every capacitor. | தொடரிணைப்பில் எல்லா மின்தேக்கிகளிலும் $Q$ சமம்.
$C_1$, $C_2$ and $C_3$ are connected in series with a battery of voltage $V$. | $C_1$, $C_2$, $C_3$ ஆகியவை $V$ மின்னழுத்தமுள்ள மின்கலனுடன் தொடரிணைப்பில் உள்ளன.
Each capacitor stores the same charge $Q$. The potential differences are different. | ஒவ்வொரு மின்தேக்கியும் ஒரே மின்னூட்டம் $Q$ ஐச் சேமிக்கிறது. மின்னழுத்த வேறுபாடுகள் வெவ்வேறானவை.
= V = V_1 + V_2 + V_3 #1
# Effective capacitance in series | தொடரிணைப்பின் தொகுபயன்
Since $Q$ = $CV$, | $Q$ = $CV$ என்பதால்,
= V = ⟨Q¦C_1⟩ + ⟨Q¦C_2⟩ + ⟨Q¦C_3⟩
If one capacitor $C_S$ replaces all the three, $V$ = $Q$/$C_S$. | மூன்றுக்கும் பதிலாக $C_S$ என்ற ஒரே மின்தேக்கி எனில், $V$ = $Q$/$C_S$.
= ⟨~{Q}¦C_S⟩ = ~{Q}\p{⟨1¦C_1⟩ + ⟨1¦C_2⟩ + ⟨1¦C_3⟩}
! ⟨1¦C_S⟩ = ⟨1¦C_1⟩ + ⟨1¦C_2⟩ + ⟨1¦C_3⟩
$C_S$ is always less than the smallest capacitance in the series. | $C_S$ இன் மதிப்பு, தொடரில் உள்ள மிகக் குறைந்த மின்தேக்குத்திறனை விட எப்போதும் குறைவு.
# Capacitors in parallel | பக்க இணைப்பில் மின்தேக்கிகள்
~ In parallel, the voltage $V$ is the same across every capacitor. | பக்க இணைப்பில் எல்லா மின்தேக்கிகளுக்கும் $V$ சமம்.
Now they are connected in parallel. The voltage across each is $V$. The charges are different. | இப்போது அவை பக்க இணைப்பில் உள்ளன. ஒவ்வொன்றின் குறுக்கேயும் $V$ சமம். மின்னூட்டங்கள் வெவ்வேறானவை.
= Q = Q_1 + Q_2 + Q_3 #2
# Effective capacitance in parallel | பக்க இணைப்பின் தொகுபயன்
= Q = C_1V + C_2V + C_3V
If one capacitor $C_P$ replaces all the three, $Q$ = $C_PV$. | மூன்றுக்கும் பதிலாக $C_P$ என்ற ஒரே மின்தேக்கி எனில், $Q$ = $C_PV$.
= C_P~{V} = C_1~{V} + C_2~{V} + C_3~{V}
! C_P = C_1 + C_2 + C_3
$C_P$ is always greater than the largest capacitance in the group. | $C_P$ இன் மதிப்பு, இணைப்பில் உள்ள மிக அதிக மின்தேக்குத்திறனை விட எப்போதும் அதிகம்.`,
d:function(d,f){var c=[R,B,G],i;
 d.s(1,2,function(){d.a(1).l([60,150,60,300,520,300,520,150],'K',3.2).l([60,150,520,150],'K',3.2).ce(290,300,180).m(290,350,'V',O,28).t(252,286,'+','K',22).t(330,286,'−','K',22);
  for(i=0;i<3;i++){var x=140+i*150;d.a(1,1,i*.5).cap(x,150,0,{h:38,g:13,c:c[i]}).m(x,92,'C_'+(i+1),c[i],28).a(1,2,.3).t(x-28,130,'+',R,22).t(x-28,186,'+',R,22).t(x+28,130,'−',B,22).t(x+28,186,'−',B,22).a(1,3).dm(x-44,214,x+44,214,'V_'+(i+1),c[i],0,30)}
  d.a(1,2,.6).z(1,3,2).fl([60,300,60,150,126,150],50,B).fl([153,150,276,150],50,B).fl([303,150,426,150],50,B).fl([453,150,520,150,520,300],50,B);
  d.a(2,3).l([170,430,410,430],'K',3.2).cap(290,430,0,{h:30,g:11,c:P}).m(290,392,'C_S',P,28)});
 d.s(3,4,function(){d.a(3).l([80,80,80,320,480,320,480,80,80,80],'K',3.2).ce(80,200,-90).m(40,208,'V',O,28).t(104,176,'+','K',22).t(104,236,'−','K',22);
  for(i=0;i<3;i++){var x=220+i*130;d.a(3,1,i*.5).l([x,80,x,320],'K',3.2).cap(x,200,90,{h:38,g:13,c:c[i]}).m(x+34,250,'C_'+(i+1),c[i],27).a(3,2).fl([80,190,80,80,x,80,x,186],45,c[i]).m(x+32,158,'Q_'+(i+1),c[i],27)}
  d.a(4,2).l([170,430,410,430],'K',3.2).cap(290,430,0,{h:30,g:11,c:P}).m(290,392,'C_P',P,28)})}});

FM.q('u01-q21',{t:['Charge distribution and lightning conductor','மின்துகள் பரவலும் மின்னல் கடத்தியும்'],q:['Explain in detail how charges are distributed in a conductor, and the principle behind the lightning conductor.','ஒரு கடத்தியில் மின்துகள்களின் பரவலைப் பற்றி விரிவாக எழுதுக. மின்னல் கடத்தியின் தத்துவத்தை விளக்குக.'],c:{'r_1':R,'r_2':B,'σ_1':R,'σ_2':B,'q_1':R,'q_2':B},
s:r`# Two charged spheres joined by a wire | கம்பியால் இணைக்கப்பட்ட இரு கோளங்கள்
~ Charges move through the wire until both spheres have the same potential. | இரு கோளங்களின் மின்னழுத்தமும் சமமாகும் வரை மின்துகள்கள் கம்பி வழியே செல்லும்.
Two conducting spheres A and B of radii $r_1$ and $r_2$ ($r_1$ > $r_2$) are joined by a thin wire. | $r_1$, $r_2$ ஆரங்கள் கொண்ட ($r_1$ > $r_2$) A, B என்ற இரு கடத்திக் கோளங்கள் மெல்லிய கம்பியால் இணைக்கப்பட்டுள்ளன.
A charge given to one sphere spreads over both, until their potentials are equal. | ஒரு கோளத்துக்கு அளிக்கும் மின்னூட்டம், மின்னழுத்தங்கள் சமமாகும் வரை இரண்டிலும் பரவும்.
= V_A = V_B
= ⟨1¦4πε_0⟩⟨q_1¦r_1⟩ = ⟨1¦4πε_0⟩⟨q_2¦r_2⟩ ⇒ ⟨q_1¦r_1⟩ = ⟨q_2¦r_2⟩ #1
# Surface charge density | மின்னூட்டப் பரப்படர்த்தி
~ Small radius, more crowded charges. | ஆரம் குறைவு → மின்துகள்கள் நெருக்கம்.
= q_1 = 4πr_1^2σ_1 "and|மற்றும்" q_2 = 4πr_2^2σ_2
Put these in (1). | இவற்றை (1) இல் பிரதியிட,
! σ_1r_1 = σ_2r_2 ⇒ σr = "constant|மாறிலி"
So the charge density is large where the radius of curvature is small. | எனவே வளைவு ஆரம் குறைவாக உள்ள இடத்தில் மின்னூட்டப் பரப்படர்த்தி அதிகம்.
# Action at points (corona discharge) | கூர்முனைச் செயல்பாடு (ஒளிவட்ட மின்னிறக்கம்)
~ At the sharp end, the field is very strong. | கூர்முனையில் மின்புலம் மிகவும் வலிமையானது.
Charges collect at the sharp end of a conductor. The strong field there ionises the air. | கடத்தியின் கூர்முனையில் மின்துகள்கள் குவிகின்றன. அங்குள்ள வலிமையான மின்புலம் காற்றை அயனியாக்கம் செய்கிறது.
Positive ions are repelled and negative ions are attracted by the sharp edge. So the charge at the edge leaks out. | நேர் அயனிகள் விலக்கப்படுகின்றன; எதிர் அயனிகள் கவரப்படுகின்றன. எனவே கூர்முனையின் மின்னூட்டம் குறைகிறது.
# Lightning conductor | மின்னல் கடத்தி
~ The electrons take the easy path to the ground. | எலக்ட்ரான்கள் எளிய வழியில் தரைக்குச் செல்கின்றன.
It is a long thick copper rod from the top of a building to the ground, with sharp needles at the top and a copper plate buried deep at the bottom. | இது கட்டடத்தின் உச்சியிலிருந்து தரை வரை செல்லும் நீண்ட தடித்த தாமிரத் தண்டு. மேல்முனையில் கூர் ஊசிகளும், அடியில் ஆழத்தில் புதைக்கப்பட்ட தாமிரத் தட்டும் உள்ளன.
A negatively charged cloud above induces positive charge on the needles. By action at points, the ionised air neutralises part of the charge of the cloud. | எதிர் மின்னூட்டம் பெற்ற மேகம் ஊசிகளில் நேர் மின்னூட்டத்தைத் தூண்டுகிறது. கூர்முனைச் செயல்பாட்டால் அயனியாக்கப்பட்ட காற்று, மேகத்தின் மின்னூட்டத்தில் ஒரு பகுதியைச் சமன் செய்கிறது.
The repelled electrons go through the rod to the ground. | விரட்டப்பட்ட எலக்ட்ரான்கள் தண்டு வழியே தரைக்குச் செல்கின்றன.
It does not stop the lightning. It diverts it to the ground and protects the building. | இது மின்னலைத் தடுப்பதில்லை; அதைத் தரைக்குத் திருப்பிக் கட்டடத்தைப் பாதுகாக்கிறது.`,
d:function(d,f){var i,a;
 d.s(1,2,function(){d.a(1).l([270,240,430,240],'K',4).c(170,240,100,'lr',R,3.6).c(460,240,50,'lb',B,3.6).v(170,240,170,142,'K',3).m(188,196,'r_1',R,27).v(460,240,460,192,'K',3).m(478,222,'r_2',B,25).m(170,386,'A','K',28).m(460,336,'B','K',28);
  d.a(1,2);for(i=0;i<10;i++){a=i*Math.PI/5;d.t(170+114*Math.cos(a),240+114*Math.sin(a)+8,'+',R,24)}d.a(1,2,1.4);for(i=0;i<9;i++){a=i*2*Math.PI/9;d.t(460+65*Math.cos(a),240+65*Math.sin(a)+8,'+',R,24)}d.a(1,2).z(1,3,1).fl([270,240,430,240],60,R);
  d.a(2,1).m(170,292,'q_1, σ_1',R,26).m(460,374,'q_2, σ_2',B,26).a(2,3).chip(290,430,'σ_2 > σ_1',G,150)});
 d.s(3,function(){var b='M70,240 C120,190 260,150 370,120 C480,110 520,180 520,240 C520,300 480,370 370,360 C260,330 120,290 70,240 Z';d.a(3).path(b,'K',3.6,{f:'lo'}).a(3,1);[[96,226],[96,262],[114,212],[114,276],[136,204],[136,286],[84,246]].forEach(function(q){d.t(q[0],q[1],'+',R,22)});[[250,176],[250,322],[360,142],[360,350],[470,160],[470,334],[506,246]].forEach(function(q){d.t(q[0],q[1],'+',R,22)});
  d.v(62,240,16,240,P,5).v(76,214,26,176,P,5).v(76,266,26,304,P,5).v(110,192,82,136,P,4).v(110,288,82,344,P,4).v(300,130,292,94,P,3).v(300,350,292,386,P,3).v(528,240,566,240,P,3).v(470,122,486,88,P,3).v(470,358,486,392,P,3).m(40,130,r`\v{E}`,P,28);
  d.a(3,2);var w=(f.c*30)%60;d.q(150-w*.6,60+w*.8,'-',9).q(60+w*.2,420-w*.9,'-',9).q(30+w*.1,110-w,'+',9).q(20,360+w,'+',9).t(290,440,'sharp end: strong field|கூர்முனை: வலிமையான மின்புலம்','K',20)});
 d.s(4,function(){d.a(4).path('M20,440 H560 V478 H20 Z','M',1,{f:'#ddd0bd'}).r(180,250,190,190,'lo',O,3).path('M160,250 L275,180 L390,250 Z',O,3,{f:'lr'});for(i=0;i<4;i++)d.r(205+(i%2)*90,280+Math.floor(i/2)*72,44,44,'lb',B,2.4);
  d.a(4,1).l([420,150,420,462],'cu',7).l([420,150,420,128],'cu',4).l([420,150,406,130],'cu',4).l([420,150,434,130],'cu',4).l([390,250,420,250],'cu',4).r(396,456,48,14,'cu','K',2).t(500,452,'copper plate|தாமிரத் தட்டு','K',17).t(498,250,'copper rod|தாமிரத் தண்டு','K',17).t(496,140,'needles|ஊசிகள்','K',17);
  d.a(4,2).path('M280,60 a34,34 0 0 1 60,-22 a42,42 0 0 1 82,2 a34,34 0 0 1 64,18 a26,26 0 0 1 -14,46 H300 a26,26 0 0 1 -20,-44 Z','M',3,{f:'#dfe4ec'});for(i=0;i<6;i++)d.q(310+i*32,86,'-',10);d.a(4,2,1.2);[[404,120],[420,114],[437,120]].forEach(function(q){d.t(q[0]-(q[0]-420)*.2+(q[0]-420)*.9,q[1]+2,'+',R,20)});d.a(4,3).fl([420,150,420,456],70,B)})}});

FM.q('u01-q22',{t:['Van de Graaff generator','வான் டி கிராப் மின்னியற்றி'],q:['Explain in detail the construction and working of a Van de Graaff generator.','வான் டி கிராப் இயற்றியின் அமைப்பு மற்றும் வேலை செய்யும் விதத்தை விரிவாக விளக்கவும்.'],c:{},v:'0 -28 580 496',
s:r`# Principle | தத்துவம்
~ It gives a very high voltage of about $10^7$ V. | இது சுமார் $10^7$ V அளவிலான மிக உயர் மின்னழுத்தத்தைத் தரும்.
It is a machine that produces a very large potential difference, about $10^7$ V. | இது $10^7$ V அளவிலான மிக அதிக மின்னழுத்த வேறுபாட்டை உருவாக்கும் கருவி.
It works by electrostatic induction and action at points. | நிலைமின் தூண்டல், கூர்முனைச் செயல்பாடு ஆகியவற்றின் அடிப்படையில் இது செயல்படுகிறது.
# Construction | அமைப்பு
A large hollow conducting sphere is fixed on an insulating stand. | பெரிய உள்ளீடற்ற கடத்திக் கோளம், மின்காப்புத் தாங்கியின் மீது பொருத்தப்பட்டுள்ளது.
Pulley B is at the centre of the sphere and pulley C is at the bottom. A silk or rubber belt runs over them. A motor drives pulley C. | கப்பி B கோளத்தின் மையத்திலும், கப்பி C அடிப்பகுதியிலும் உள்ளன. பட்டு அல்லது ரப்பர் பட்டை அவற்றின் வழியே செல்கிறது. கப்பி C ஐ மின்மோட்டார் இயக்குகிறது.
Two comb-shaped conductors D and E are fixed near the pulleys. D is kept at $10^4$ V. E is joined to the inside of the sphere. | சீப்பு வடிவக் கடத்திகள் D, E கப்பிகளின் அருகே உள்ளன. D ஆனது $10^4$ V மின்னழுத்தத்தில் உள்ளது. E கோளத்தின் உட்புறத்துடன் இணைக்கப்பட்டுள்ளது.
# Working: at comb D | செயல்பாடு: சீப்பு D இல்
~ The belt carries positive charges up. | பட்டை நேர் மின்துகள்களை மேலே கொண்டு செல்கிறது.
The strong field near D ionises the air. Positive charges are pushed on to the belt and stick to it. | D அருகே உள்ள வலிமையான மின்புலம் காற்றை அயனியாக்குகிறது. நேர் மின்துகள்கள் பட்டையில் ஒட்டிக்கொள்கின்றன.
The belt carries them up to comb E. | பட்டை அவற்றைச் சீப்பு E வரை மேலே கொண்டு செல்கிறது.
# Working: at comb E | செயல்பாடு: சீப்பு E இல்
By induction, E gets negative charge and the sphere gets positive charge. The positive charge spreads on the outer surface of the sphere. | தூண்டலால் E எதிர் மின்னூட்டமும், கோளம் நேர் மின்னூட்டமும் பெறுகின்றன. நேர் மின்னூட்டம் கோளத்தின் புறப்பரப்பில் பரவுகிறது.
By corona discharge at E, the negative charges neutralise the positive charges on the belt. So the belt comes down with almost no charge. | E இல் ஒளிவட்ட மின்னிறக்கத்தால், எதிர் மின்துகள்கள் பட்டையின் நேர் மின்துகள்களைச் சமன் செய்கின்றன. எனவே பட்டை மின்னூட்டமின்றிக் கீழே வருகிறது.
# High voltage and use | உயர் மின்னழுத்தமும் பயனும்
This goes on till the sphere reaches about $10^7$ V. After this, charge leaks to the air by ionisation. | கோளம் சுமார் $10^7$ V அடையும் வரை இது தொடர்கிறது. அதன் பின் காற்றின் அயனியாக்கத்தால் மின்துகள்கள் கசிகின்றன.
The leakage is reduced by keeping the machine in a steel chamber filled with gas at very high pressure. | உயர் அழுத்த வாயு நிரப்பிய எஃகுக் கலத்தில் கருவியை வைத்து, கசிவைக் குறைக்கலாம்.
**Use:** to accelerate positive ions (protons and deuterons) for nuclear disintegration. | **பயன்:** அணுக்கருப் பிளவுக்காக நேர் அயனிகளை (புரோட்டான், டியூட்ரான்) முடுக்குவிக்க.`,
d:function(d,f){var x=280,i,a,rot=f.c*90*(f.i>1?1:0),n=f.i<3?0:f.i>3?18:Math.round(18*d.p(4,1,.6,3));
 d.a(1).r(x-70,240,18,190,'lo',O,2.6).r(x+52,240,18,190,'lo',O,2.6).r(x-130,430,260,18,'lk','K',2.6,4).path('M'+(x-52)+',215 A110,110 0 1 1 '+(x+52)+',215','K',8).t(x-150,360,'insulating/stand|மின்காப்புத்/தாங்கி',O,17);
 d.t(x-176,60,'hollow metal/sphere|உள்ளீடற்ற/உலோகக் கோளம்','K',17);
 d.a(1).c(x,125,24,'lk','K',3).c(x,392,24,'lk','K',3).l([x-24,125,x-24,392],'K',4).l([x+24,125,x+24,392],'K',4).m(x,133,'B','K',22).m(x,400,'C','K',22);
 d.x('<g stroke="#14233b" stroke-width="2.4"><path d="M'+(x+17*Math.cos(rot/57))+','+(125-17*Math.sin(rot/57))+' L'+(x+23*Math.cos(rot/57))+','+(125-23*Math.sin(rot/57))+'"/><path d="M'+(x+17*Math.cos(rot/57))+','+(392-17*Math.sin(rot/57))+' L'+(x+23*Math.cos(rot/57))+','+(392-23*Math.sin(rot/57))+'"/></g>');
 d.a(2,2).t(x+128,268,'belt|பட்டை','K',18).l([x+100,264,x+28,264],'M',2);
 d.a(2,3);[350,362,374].forEach(function(y){d.l([x+30,y,x+44,y],'K',2.6)});d.l([x+44,346,x+44,378],'K',4).l([x+44,362,x+130,362,x+130,372],'K',3).ce(x+130,384,-90).l([x+130,396,x+130,430],'K',3).m(x+58,344,'D','K',24).t(x+196,390,'10^4 V',O,22);[150,162,174].forEach(function(y){d.l([x-30,y,x-44,y],'K',2.6)});d.l([x-44,146,x-44,178],'K',4).l([x-44,162,x-104,158],'K',3).m(x-58,142,'E','K',24);
 if(f.i>1){d.a(3,1);var L=230;for(i=0;i<8;i++){var u=((f.c*46+i*L/8)%L);if(f.i===2&&u>d.p(3,1,.4,3)*L)continue;d.x('<g>');d.q(x+34,362-u,'+',8);d.x('</g>')}d.v(x+9,310,x+9,240,R,4)}
 if(f.i>2){d.a(4,2).q(x-52,190,'-',8).q(x-70,176,'-',8).q(x-36,190,'-',8).v(x-9,240,x-9,310,'M',4)}
 d.a(4,1);for(i=0;i<n;i++){a=(-28+i*(236/17))*Math.PI/180;d.t(x+128*Math.cos(a),118-128*Math.sin(a)+8,'+',R,24)}
 d.a(5,1).chip(x+212,110,'10^7 V',R,120);d.a(5,2).z(9).path('M8,-8 H572 V460 H8 Z',P,3.4,{d:1}).t(486,20,'steel chamber/with gas|வாயு நிரப்பிய/எஃகுக் கலம்',P,17)}});
})();
