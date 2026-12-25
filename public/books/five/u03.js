(function(){var r=String.raw,R='#c2261b',B='#1d4ed8',G='#0a7050',O='#c2620a',P='#7c3aed',S=Math.sin,C=Math.cos,D=Math.PI/180;
function hl(d,y0,y1,k,x1,x2,c){for(var i=0;i<k;i++){var y=y0+(y1-y0)*i/(k-1);d.l([x1,y,x2,y],c||'#9db4d6',2).hd((x1+x2)/2-30,y,0,c||'#9db4d6',9)}}
/* flat ring (ellipse) with an arrow */
function ring(d,x,y,a,b,c,w,o,dir){d.path('M'+(x-a)+','+y+' a'+a+','+b+' 0 1 0 '+2*a+',0 a'+a+','+b+' 0 1 0 '+-2*a+',0',c,w||2.4,o);if(dir)d.hd(x,y+b,dir>0?0:180,c,10)}
function cross(d,x0,y0,nx,ny,dx,dy,s,c){for(var i=0;i<nx;i++)for(var j=0;j<ny;j++)d.fld(x0+i*dx,y0+j*dy,s,c,7)}

FM.q('u03-q1',{t:['Earth’s magnetic field','புவிகாந்தப்புலம்'],q:['Discuss Earth’s magnetic field in detail.','புவி காந்தப்புலத்தைப் பற்றி விரிவாக விளக்கவும்.'],c:{'B_H':B,'B_V':R,'B_E':G,I:O,D:P},
s:r`# The Earth is like a magnet | புவி ஒரு காந்தம் போன்றது
~ The magnetic south pole is near the geographic north pole. | காந்தத் தென்முனை, புவி வடமுனைக்கு அருகில் உள்ளது.
A freely suspended magnet always comes to rest along the north-south direction. So the Earth has a magnetic field. | தடையின்றித் தொங்கவிடப்பட்ட காந்தம் எப்போதும் வடக்கு – தெற்குத் திசையில் நிற்கும். எனவே புவிக்குக் காந்தப்புலம் உள்ளது.
The north pole of the needle is attracted by the magnetic south pole, which is near the geographic north pole. | காந்த ஊசியின் வடமுனை, புவி வடமுனைக்கு அருகில் உள்ள காந்தத் தென்முனையால் ஈர்க்கப்படுகிறது.
The branch of physics that deals with the Earth’s magnetic field is geomagnetism. It has three elements. | புவியின் காந்தப்புலம் பற்றிய இயற்பியல் பிரிவு புவிகாந்தவியல். இதன் கூறுகள் மூன்று.
# Magnetic declination (D) | காந்த ஒதுக்கம் (D)
~ $D$ is large at high latitudes and small near the equator. | $D$ உயர் குறுக்குக்கோடுகளில் அதிகம்; நடுவரைக்கு அருகில் குறைவு.
The angle between the magnetic meridian and the geographic meridian at a point is the declination. | ஒரு புள்ளியில் காந்தத் துருவத்தளத்துக்கும் புவி துருவத்தளத்துக்கும் இடையே உள்ள கோணம் காந்த ஒதுக்கம் ஆகும்.
# Magnetic dip (I) | காந்தச் சரிவு (I)
The angle between the Earth’s total field and the horizontal direction in the magnetic meridian is the dip or inclination. | புவியின் மொத்தக் காந்தப்புலம், காந்தத் துருவத்தளத்தின் கிடைத்தளத் திசையுடன் ஏற்படுத்தும் கோணம் காந்தச் சரிவு ஆகும்.
# Horizontal component | கிடைத்தளக்கூறு
The component of the Earth’s field along the horizontal direction in the magnetic meridian is $B_H$. | காந்தத் துருவத்தளத்தின் கிடைத்தளத் திசையில் உள்ள புவிகாந்தப்புலக் கூறு $B_H$ ஆகும்.
= B_H = B_E cosI #1
= B_V = B_E sinI #2
Divide (2) by (1): | (2) ஐ (1) ஆல் வகுக்க,
! tanI = ⟨B_V¦B_H⟩
# At the equator and at the poles | நடுவரையிலும் துருவங்களிலும்
~ Watch the needle: flat at the equator, upright at the pole. | ஊசியைக் கவனிக்க: நடுவரையில் கிடையாக, துருவத்தில் செங்குத்தாக.
At the magnetic equator, the field is horizontal: $I$ = 0°. | காந்த நடுவரையில் புலம் கிடைத்தளத்தில் உள்ளது: $I$ = 0°.
= B_H = B_E , B_V = 0
At the magnetic poles, the field is vertical: $I$ = 90°. | காந்தத் துருவங்களில் புலம் செங்குத்தாக உள்ளது: $I$ = 90°.
= B_H = 0 , B_V = B_E`,
d:function(d,f){
 d.s(1,function(){var x=290,y=235;d.a(1,1);[[190,20],[250,50],[320,84]].forEach(function(q,i){d.x('<g transform="rotate(-12 290 235)">');[-1,1].forEach(function(k){d.path('M'+(x+k*8)+','+(y-104)+' C'+(x+k*q[0])+','+(y-104-q[1])+' '+(x+k*q[0])+','+(y+104+q[1])+' '+(x+k*8)+','+(y+104),'#7da0d8',2.2).hd(x+k*(q[0]*.75+2),y,-90,'#7da0d8',11)});d.x('</g>')});
  d.a(1).c(x,y,108,'#cfe4f7',B,3).l([x,y-150,x,y+150],'K',2.4,{d:1}).t(x,y-164,'geographic north|புவி வடமுனை','K',18).t(x,y+176,'geographic south|புவி தென்முனை','K',18);
  d.a(1,1,.8).mag(x,y,150,34,'SN',78).a(1,2).t(x-180,y-128,'magnetic south pole|காந்தத் தென்முனை',B,17).l([x-104,y-124,x-22,y-92],B,2).t(x+184,y+130,'magnetic north pole|காந்த வடமுனை',R,17).l([x+108,y+124,x+20,y+92],R,2)});
 d.s(2,function(){var x=290,y=400;d.a(2).v(x,y,x,70,'K',4).t(x+10,52,'geographic north|புவி வடக்கு','K',19,'start').a(2,1,.6).v(x,y,x-125,96,P,4.5).t(x-150,74,'magnetic north|காந்த வடக்கு',P,19).a(2,1,1.4).arc(x,y,150,90,112,O,4).m(x-34,y-170,'D',P,34);d.x('<g transform="rotate(-22 290 400)">');d.a(2,1).path('M290,290 l13,60 h-26 Z',R,0,{f:R}).path('M290,410 l13,-60 h-26 Z',B,0,{f:B});d.x('</g>')});
 d.s(3,4,function(){var x=110,y=130,a=38*D,L=330;d.a(3).l([x-60,y,x+420,y],'M',2.4,{d:1}).t(500,y-18,'horizontal|கிடைத்தளம்','M',18,'middle');d.x('<g transform="translate(110 130) rotate(38)">');d.a(3).path('M0,-9 L78,0 L0,9 Z',R,0,{f:R}).path('M0,-9 L-78,0 L0,9 Z',B,0,{f:B});d.x('</g>');d.a(3).c(x,y,5,'K').a(3,1,.6).v(x,y,x+L*C(a),y+L*S(a),G,6).m(x+L*C(a)+24,y+L*S(a)+22,r`\v{B}_E`,G,30).a(3,1,1.4).arc(x,y,96,0,-38,O,3.6).m(x+122,y+44,'I',O,32);
  d.a(4,1).v(x,y,x+L*C(a),y,B,6).m(x+L*C(a)-44,y-16,r`\v{B}_H`,B,30).a(4,3).v(x+L*C(a),y,x+L*C(a),y+L*S(a)-6,R,6).m(x+L*C(a)+38,y+124,r`\v{B}_V`,R,30)});
 d.s(5,function(){var p=d.p(5,3,.2,1.6),x=290,y=230,a=90*p;d.a(5).l([80,y,500,y],'M',2.4,{d:1}).t(470,y-16,'horizontal|கிடைத்தளம்','M',18);d.x('<g transform="translate(290 230) rotate('+a+')">');d.a(5).path('M0,-13 L120,0 L0,13 Z',R,0,{f:R}).path('M0,-13 L-120,0 L0,13 Z',B,0,{f:B});d.x('</g>');d.a(5).c(x,y,6,'K').t(290,60,p<.5?'magnetic equator|காந்த நடுவரை':'magnetic pole|காந்தத் துருவம்','K',24).chip(290,420,'I = '+Math.round(a)+'°',O,130)})}});

FM.q('u03-q2',{t:['Field of a long straight conductor (Biot–Savart law)','நீண்ட நேர்க்கடத்தியின் காந்தப்புலம் (பயட்–சாவர்ட் விதி)'],q:['Deduce the relation for the magnetic field at a point due to an infinitely long straight conductor carrying current using Biot-Savart law.','பயட்–சாவர்ட் விதி உதவியுடன் மின்னோட்டம் பாயும் முடிவிலா நீளம் கொண்ட நேர்க்கடத்தியால் ஒரு புள்ளியில் ஏற்படும் காந்தப்புலத்துக்கான கோவையைப் பெறுக.'],c:{I:R,ϕ:O},
s:r`# Take a small element | சிறு கூறு ஒன்றைக் கருதுதல்
~ $\h{n}$ points into the page at P. | P இல் $\h{n}$ தாளின் உள்நோக்கி அமையும்.
YY′ is an infinitely long straight conductor with current $I$. P is at a distance $a$ from it. | YY′ என்பது $I$ மின்னோட்டம் பாயும் முடிவிலா நீண்ட நேர்க்கடத்தி. P அதிலிருந்து $a$ தொலைவில் உள்ளது.
Take a small element AB of length $dl$. By Biot-Savart law, the field at P due to it is | $dl$ நீளமுள்ள AB என்ற சிறு கூற்றைக் கருதுக. பயட்–சாவர்ட் விதிப்படி P இல் காந்தப்புலம்
= d\v{B} = ⟨μ_0¦4π⟩ ⟨Idlsinθ¦r^2⟩ \h{n} #1
# Change dl sin θ | dl sin θ ஐ மாற்றுதல்
~ AC is the perpendicular from A to BP. | AC என்பது A இலிருந்து BP க்கு வரைந்த செங்குத்து.
In triangle ABC, sin $θ$ = AC/AB. So AC = $dl$ sin $θ$. | ABC முக்கோணத்தில் sin $θ$ = AC/AB. எனவே AC = $dl$ sin $θ$.
$dϕ$ is the small angle between AP and BP. So AC = $r dϕ$. | $dϕ$ என்பது AP, BP க்கு இடையே உள்ள சிறு கோணம். எனவே AC = $r dϕ$.
= dlsinθ = rdϕ
= d\v{B} = ⟨μ_0¦4π⟩ ⟨I¦r^2⟩ (rdϕ) \h{n} = ⟨μ_0¦4π⟩ ⟨Idϕ¦r⟩ \h{n}
# Change r | r ஐ மாற்றுதல்
In triangle OPA, | OPA முக்கோணத்தில்,
= cosϕ = ⟨a¦r⟩ ⇒ r = ⟨a¦cosϕ⟩
= d\v{B} = ⟨μ_0I¦4πa⟩ cosϕ dϕ \h{n}
# Add for the whole conductor | முழுக் கடத்திக்கும் கூட்டுதல்
= \v{B} = ∫\I{-ϕ_1}{ϕ_2} ⟨μ_0I¦4πa⟩ cosϕ dϕ \h{n}
= \v{B} = ⟨μ_0I¦4πa⟩ (sinϕ_1 + sinϕ_2) \h{n}
For an infinitely long conductor, $ϕ_1$ = $ϕ_2$ = 90°. | முடிவிலா நீளக் கடத்திக்கு $ϕ_1$ = $ϕ_2$ = 90°.
= \v{B} = ⟨μ_0I¦4πa⟩ × 2 \h{n}
! \v{B} = ⟨μ_0I¦2πa⟩ \h{n}
The field is directly proportional to the current and inversely proportional to the distance. | காந்தப்புலம் மின்னோட்டத்துக்கு நேர்த்தகவிலும், தொலைவுக்கு எதிர்த்தகவிலும் இருக்கும்.`,
d:function(d,f){var x=130,O1=[x,260],p=[470,260],A=[x,165],b=[x,110];
 d.a(1).l([x,20,x,460],'K',5).m(x-24,36,'Y').m(x-26,462,'Y\'').hd(x,400,-90,R,16).m(x+30,406,'I',R,30).fl([x,460,x,20],40,R);
 d.a(1,1,.8).l([x,260,p[0],260],'M',2.6).c(p[0],p[1],6,'K').m(p[0]+22,p[1]+10,'P','K',28).m(300,288,'a','K',28).m(x-26,268,'O');
 d.a(1,2).l([A[0],A[1],b[0],b[1]],O,9).m(x-26,A[1]+10,'A').m(x-26,b[1]+6,'B').m(x-64,146,'dl',O,27).a(1,2,.8).l([A[0],A[1],p[0],p[1]],'K',2.8).l([b[0],b[1],p[0],p[1]],'K',2.8).m(300,238,'r','K',28);d.arc(b[0],b[1],36,-90,-23.8,'K',2.4).m(x+38,154,'θ','K',22);
 d.a(1,3).fld(p[0]+4,p[1]-34,'x',P,13).m(p[0]+44,p[1]-28,r`d\v{B}`,P,27);
 var u=[(p[0]-b[0]),(p[1]-b[1])],L=Math.hypot(u[0],u[1]);u=[u[0]/L,u[1]/L];var s=55*u[1],c=[b[0]+u[0]*s,b[1]+u[1]*s];
 d.a(2,1).l([A[0],A[1],c[0],c[1]],R,4).m(c[0]+16,c[1]-8,'C',R,25);d.a(2,2).arc(p[0],p[1],150,156.2,164.4,O,4).m(300,172,'dϕ',O,25);
 d.a(3,1).arc(p[0],p[1],96,164.4,180,O,3.4).m(352,252,'ϕ',O,25);d.hl([x,260,p[0],260,A[0],A[1],x,260],3,1,4,0,'#f9cf9a',9);
 d.a(4,1).l([x,24,p[0],p[1]],'M',2,{d:1}).l([x,456,p[0],p[1]],'M',2,{d:1}).arc(p[0],p[1],60,145,180,G,3).arc(p[0],p[1],60,180,210,B,3).m(396,206,'ϕ_2',G,24).m(396,318,'ϕ_1',B,24)}});

FM.q('u03-q3',{t:['Field on the axis of a circular coil','வட்டச் சுருளின் அச்சில் காந்தப்புலம்'],q:['Obtain a relation for the magnetic field at a point along the axis of a circular coil carrying current using Biot-Savart law.','பயட்–சாவர்ட் விதி உதவியுடன் மின்னோட்டம் பாயும் வட்டவடிவக் கம்பிச்சுருளின் அச்சில் ஒரு புள்ளியில் ஏற்படும் காந்தப்புலத்துக்கான கோவையைப் பெறுக.'],c:{I:R,ϕ:O},
s:r`# Two opposite elements of the loop | வளையத்தின் எதிரெதிர்க் கூறுகள்
~ C and D are at opposite ends of a diameter. | C, D ஆகியவை விட்டத்தின் எதிரெதிர் முனைகள்.
A current $I$ flows in a circular loop of radius $R$. P is on the axis at a distance $z$ from the centre O. | $R$ ஆரமுள்ள வட்ட வளையத்தில் $I$ மின்னோட்டம் பாய்கிறது. P அச்சில் மையம் O இலிருந்து $z$ தொலைவில் உள்ளது.
Take elements of length $dl$ at C and D. By Biot-Savart law, | C, D இல் $dl$ நீளக் கூறுகளைக் கருதுக. பயட்–சாவர்ட் விதிப்படி,
= d\v{B} = ⟨μ_0¦4π⟩ ⟨Id\v{l} × \h{r}¦r^2⟩
Here the angle between $d\v{l}$ and $\v{r}$ is 90°, so | இங்கு $d\v{l}$, $\v{r}$ க்கு இடையே கோணம் 90°. எனவே
= dB = ⟨μ_0¦4π⟩ ⟨Idl¦r^2⟩ #1
# Resolve dB into components | dB ஐக் கூறுகளாகப் பிரித்தல்
~ The side parts cancel. The upward parts add. | பக்கவாட்டுக் கூறுகள் நீங்கும். மேல்நோக்கிய கூறுகள் கூடும்.
The horizontal components $dB$ cos $ϕ$ of opposite elements cancel each other. | எதிரெதிர்க் கூறுகளின் கிடைத்தளக் கூறுகள் $dB$ cos $ϕ$ ஒன்றையொன்று சமன் செய்யும்.
Only the vertical components $dB$ sin $ϕ$ add up along the axis. | செங்குத்துக் கூறுகள் $dB$ sin $ϕ$ மட்டுமே அச்சின் வழியே கூடும்.
= \v{B} = ∫ dBsinϕ \h{k} = ⟨μ_0I¦4π⟩ ∫ ⟨dl¦r^2⟩ sinϕ \h{k} #2
# Put sin ϕ and r | sin ϕ, r ஐப் பிரதியிடல்
From triangle OCP, | OCP முக்கோணத்திலிருந்து,
= sinϕ = ⟨R¦(R^2+z^2)^{1/2}⟩ , r^2 = R^2 + z^2
= \v{B} = ⟨μ_0I¦4π⟩ ⟨R¦(R^2+z^2)^{3/2}⟩ \h{k} \p{∫dl}
For the whole loop, $∫dl$ = $2πR$. | முழு வளையத்துக்கு $∫dl$ = $2πR$.
! \v{B} = ⟨μ_0I¦2⟩ ⟨R^2¦(R^2+z^2)^{3/2}⟩ \h{k}
# Coil of N turns | N சுற்றுகள் கொண்ட சுருள்
= \v{B} = ⟨μ_0NI¦2⟩ ⟨R^2¦(R^2+z^2)^{3/2}⟩ \h{k}
At the centre of the coil, $z$ = 0: | சுருளின் மையத்தில் $z$ = 0:
! \v{B} = ⟨μ_0NI¦2R⟩ \h{k}`,
d:function(d,f){var x=290,y=390,Rx=170,p=[290,150],i,t;
 d.a(1);d.path('M'+(x-Rx)+','+y+' a'+Rx+',44 0 1 0 '+2*Rx+',0 a'+Rx+',44 0 1 0 '+-2*Rx+',0',R,5);d.m(x+20,y+76,'I',R,30).hd(x,y+44,0,R,17);
 for(i=0;i<10;i++){t=f.c*.7+i*Math.PI/5;d.c(x+Rx*C(t),y-44*S(t),5,B,'W',1.4)}
 d.a(1,1,.8).l([x,y,p[0],p[1]],'K',2.8).c(x,y,5,'K').m(x+20,y+18,'O').c(p[0],p[1],6,'K').m(p[0]+20,p[1]+24,'P').m(x+18,290,'z','K',28).l([x-Rx,y,x,y],'K',2.6).m(x-84,y-10,'R','K',26);
 d.a(1,2).c(x-Rx,y,8,O).c(x+Rx,y,8,O).m(x-Rx-28,y+10,'C').m(x+Rx+28,y+10,'D').l([x-Rx,y,p[0],p[1]],G,3).l([x+Rx,y,p[0],p[1]],G,3).m(x-112,262,'r',G,28).m(x+112,262,'r',G,28).m(x-Rx-10,y+44,'dl',O,25).m(x+Rx+12,y+44,'dl',O,25);
 d.a(1,2,1).arc(p[0],p[1],52,-125,-90,O,3).m(p[0]-24,p[1]+74,'ϕ',O,24);
 var u=[240/294,170/294],L=120;d.a(1,3).z(2,3).v(p[0],p[1],p[0]-u[0]*L,p[1]-u[1]*L,P,5).v(p[0],p[1],p[0]+u[0]*L,p[1]-u[1]*L,P,5).m(p[0]-u[0]*L-28,p[1]-u[1]*L-4,r`d\v{B}`,P,27).m(p[0]+u[0]*L+28,p[1]-u[1]*L-4,r`d\v{B}`,P,27);
 d.a(2,1).z(3).v(p[0],p[1],p[0]-u[0]*L,p[1],B,4).v(p[0],p[1],p[0]+u[0]*L,p[1],B,4).m(p[0]-150,p[1]+8,'dB cosϕ',B,20).m(p[0]+154,p[1]+8,'dB cosϕ',B,20);
 d.a(2,2).v(p[0],p[1],p[0],p[1]-u[1]*L-20,R,7).m(p[0],p[1]-u[1]*L-34,f.i<2?'dB sinϕ':r`\v{B}`,R,f.i<2?22:32);
 d.hl([x,y,x-Rx,y,p[0],p[1],x,y],3,1,4,0,'#f9cf9a',10)}});

FM.q('u03-q4',{t:['Torque on a magnetic needle','காந்த ஊசி மீதான திருப்பு விசை'],q:['Compute the torque experienced by a magnetic needle in a uniform magnetic field.','சீரான காந்தப்புலத்திலுள்ள காந்த ஊசி ஒன்றின் மீது செயல்படும் திருப்பு விசைக்கான கோவையைப் பெறுக.'],c:{},
s:r`# Forces on the poles | முனைகள் மீதான விசைகள்
~ $q_m$ is the pole strength. $2l$ is the length of the magnet. | $q_m$ என்பது முனைவலிமை. $2l$ என்பது காந்தத்தின் நீளம்.
A magnet of length $2l$ and pole strength $q_m$ is kept in a uniform magnetic field $\v{B}$ at an angle $θ$. | $2l$ நீளமும் $q_m$ முனைவலிமையும் கொண்ட காந்தம், சீரான காந்தப்புலம் $\v{B}$ உடன் $θ$ கோணத்தில் வைக்கப்பட்டுள்ளது.
Force on the north pole, along the field: | வடமுனை உணரும் விசை (புலத்தின் திசையில்):
= \v{F}_N = q_m\v{B}
Force on the south pole, opposite to the field: | தென்முனை உணரும் விசை (புலத்துக்கு எதிர்த்திசையில்):
= \v{F}_S = -q_m\v{B}
= \v{F} = \v{F}_N + \v{F}_S = 0
There is no net force. But the two forces form a couple and turn the magnet. | நிகர விசை சுழி. ஆனால் இவ்விசைகள் இரட்டையை உருவாக்கிக் காந்தத்தைச் சுழற்றும்.
# Torque about O | O வைப் பொருத்துத் திருப்பு விசை
~ $2l$ sin $θ$ is the perpendicular distance between the forces. | $2l$ sin $θ$ என்பது விசைகளுக்கு இடையே உள்ள செங்குத்துத் தொலைவு.
= \v{τ} = \v{ON} × q_m\v{B} + \v{OS} × (-q_m\v{B})
By the right hand rule, the torque acts into the page. Its magnitude is | வலக்கை விதிப்படி திருப்பு விசை தாளின் உள்நோக்கிச் செயல்படும். அதன் எண்மதிப்பு
= τ = l × q_mBsinθ + l × q_mBsinθ
= τ = 2l × q_mBsinθ
Magnetic dipole moment $p_m$ = $q_m$ × $2l$. | காந்த இருமுனை திருப்புத்திறன் $p_m$ = $q_m$ × $2l$.
= τ = p_mBsinθ
! \v{τ} = \v{p}_m × \v{B}
# Special cases | சிறப்பு நேர்வுகள்
~ The magnet turns until it lies along the field. | காந்தம் புலத்தின் திசையில் வரும் வரை சுழலும்.
When $θ$ = 90°, the torque is maximum: $τ$ = $p_mB$. | $θ$ = 90° எனில் திருப்பு விசை பெருமம்: $τ$ = $p_mB$.
When $θ$ = 0°, the torque is zero. The magnet lies along the field. | $θ$ = 0° எனில் திருப்பு விசை சுழி. காந்தம் புலத்தின் திசையில் அமையும்.`,
d:function(d,f){var th=f.i<2?45:45+45*d.p(3,1,.2,1.2)-90*d.p(3,2,.2,1.8),t=th*D,L=120,ox=290,oy=240,nx=ox+L*C(t),ny=oy-L*S(t),sx=ox-L*C(t),sy=oy+L*S(t);
 d.a(1).r(8,70,44,340,'lr',R,3,4).r(528,70,44,340,'lb',B,3,4).m(30,250,'N',R,34).m(550,250,'S',B,34);hl(d,90,390,7,54,526);d.m(486,76,r`\v{B}`,P,28);
 d.a(1,1);d.x('<g transform="translate(290 240) rotate('+-th+')"><rect x="-146" y="-19" width="146" height="38" rx="4" fill="#1d4ed8"/><rect x="0" y="-19" width="146" height="38" rx="4" fill="#c2261b"/></g>');d.m(nx,ny+9,'N','W',26).m(sx,sy+9,'S','W',26).c(ox,oy,5,'W').m(ox-26,oy-16,'O');
 d.a(1,2).v(nx+22,ny,nx+110,ny,R,6);d.a(1,4).v(sx-22,sy,sx-110,sy,B,6);
 if(f.i<2){d.a(1,2).m(nx+76,ny-18,r`q_m\v{B}`,R,26).a(1,4).m(sx-74,sy-18,r`-q_m\v{B}`,B,26).a(1,1).l([ox,oy,ox+110,oy],'M',2,{d:1}).arc(ox,oy,52,0,th,'K').m(ox+72,oy-18,'θ');d.a(2,3).l([sx,sy,nx,sy],'M',2.4,{d:1}).l([nx,sy,nx,ny],O,3,{d:1}).m(nx+10,oy+44,'2l sinθ',O,24,'start').a(2,2).fld(120,150,'x',G,15).m(154,158,r`\v{τ}`,G,30)}
 if(f.i===2)d.a(3).chip(290,446,th<4?'θ = 0°, τ = 0':th>85?'θ = 90°, τ = p_mB':'θ = '+Math.round(th)+'°',G,220)}});

FM.q('u03-q5',{t:['Field on the axial line of a bar magnet','சட்டகாந்தத்தின் அச்சுக்கோட்டில் காந்தப்புலம்'],q:['Calculate the magnetic field at a point on the axial line of a bar magnet.','சட்ட காந்தமொன்றின் அச்சுக்கோட்டில் ஏதேனும் ஒரு புள்ளியில் ஏற்படும் காந்தப்புலத்துக்கான கோவையைப் பெறுக.'],c:{'B_N':R,'B_S':B},
s:r`# Field due to each pole | ஒவ்வொரு முனையின் காந்தப்புலம்
~ C is at a distance $r$ from the centre O of the magnet. | C என்ற புள்ளி காந்தத்தின் மையம் O இலிருந்து $r$ தொலைவில் உள்ளது.
NS is a bar magnet of length $2l$ and pole strength $q_m$. C is a point on its axis, at a distance $r$ from O. A unit north pole is placed at C. | NS என்பது $2l$ நீளமும் $q_m$ முனைவலிமையும் கொண்ட சட்டகாந்தம். அச்சுக்கோட்டில் O இலிருந்து $r$ தொலைவில் உள்ள C இல் ஓரலகு வடமுனை வைக்கப்படுகிறது.
Field at C due to the north pole (distance $r - l$): | வடமுனையால் C இல் காந்தப்புலம் (தொலைவு $r - l$):
= \v{B}_N = ⟨μ_0¦4π⟩ ⟨q_m¦(r-l)^2⟩ \h{i} #1
Field at C due to the south pole (distance $r + l$): | தென்முனையால் C இல் காந்தப்புலம் (தொலைவு $r + l$):
= \v{B}_S = -⟨μ_0¦4π⟩ ⟨q_m¦(r+l)^2⟩ \h{i} #2
# Net field at C | C இல் நிகர காந்தப்புலம்
~ The north pole is nearer to C, so its field is stronger. | வடமுனை C க்கு அருகில் உள்ளதால் அதன் புலம் வலிமையானது.
= \v{B} = \v{B}_N + \v{B}_S
= \v{B} = ⟨μ_0q_m¦4π⟩ \p{⟨1¦(r-l)^2⟩ - ⟨1¦(r+l)^2⟩} \h{i}
= \v{B} = ⟨μ_0¦4π⟩ 2r \p{⟨q_m(2l)¦(r^2-l^2)^2⟩} \h{i}
Magnetic dipole moment $p_m$ = $q_m(2l)$. | காந்த இருமுனை திருப்புத்திறன் $p_m$ = $q_m(2l)$.
= \v{B}_{axis} = ⟨μ_0¦4π⟩ \p{⟨2rp_m¦(r^2-l^2)^2⟩} \h{i} #3
# For a short magnet | சிறிய காந்தத்துக்கு
If $r$ >> $l$, then $(r^2-l^2)^2$ ≈ $r^4$. | $r$ >> $l$ எனில் $(r^2-l^2)^2$ ≈ $r^4$.
! \v{B}_{axis} = ⟨μ_0¦4π⟩ ⟨2¦r^3⟩ \v{p}_m
The field is along the direction of $\v{p}_m$ (from S to N). | காந்தப்புலம் $\v{p}_m$ இன் திசையில் (S இலிருந்து N நோக்கி) அமையும்.`,
d:function(d,f){var y=170,xs=60,xn=230,xo=145,xc=440;
 d.a(1).l([20,y,565,y],'M',2.2,{d:1}).mag(145,y,204,46,'SN').c(xo,y,5,'W').m(xo,y-34,'O').m(xs,y-34,'S',B,24).m(xn,y-34,'N',R,24);
 d.a(1,1).c(xc,y,7,'K').m(xc,y-22,'C','K',27);d.a(1,1,.8).dm(xo,y+100,xc,y+100,'r').l([xo,y+30,xo,y+110],'M',1.8).l([xc,y+16,xc,y+190],'M',1.8);
 d.a(1,1).dm(xs,y+52,xo,y+52,'l').dm(xo,y+52,xn,y+52,'l').l([xs,y+26,xs,y+190],'M',1.8).l([xn,y+26,xn,y+150],'M',1.8);
 d.a(1,2).dm(xn,y+140,xc,y+140,'r - l',R);d.a(1,4).dm(xs,y+182,xc,y+182,'r + l',B);
 d.a(1,3).v(xc+8,y,xc+112,y,R,6).m(xc+84,y-20,r`\v{B}_N`,R,28);d.a(1,5).v(xc-8,y,xc-62,y,B,6).m(xc-44,y-22,r`\v{B}_S`,B,28);
 d.a(2,1).v(xc,y-88,xc+62,y-88,P,7).m(xc+88,y-78,r`\v{B}`,P,31);d.a(2,4).v(112,y-84,186,y-84,G,5).m(212,y-74,r`\v{p}_m`,G,28);
 d.a(3,2).chip(290,430,'B ∝ 1/r^3',P,150)}});

FM.q('u03-q6',{t:['Field on the equatorial line of a bar magnet','சட்டகாந்தத்தின் நடுவரைக்கோட்டில் காந்தப்புலம்'],q:['Obtain the magnetic field at a point on the equatorial line of a bar magnet.','சட்ட காந்தமொன்றின் நடுவரைக்கோட்டில் ஏதேனும் ஒரு புள்ளியில் ஏற்படும் காந்தப்புலத்துக்கான கோவையைப் பெறுக.'],c:{'B_N':R,'B_S':B},
s:r`# Field due to each pole | ஒவ்வொரு முனையின் காந்தப்புலம்
~ C is at the same distance $r'$ from N and S. | C ஆனது N, S இரண்டிலிருந்தும் ஒரே தொலைவு $r'$ இல் உள்ளது.
C is a point on the equatorial line, at a distance $r$ from O. A unit north pole is placed at C. | C என்பது நடுவரைக்கோட்டில் O இலிருந்து $r$ தொலைவில் உள்ள புள்ளி. அங்கு ஓரலகு வடமுனை வைக்கப்படுகிறது.
Distance from each pole: | ஒவ்வொரு முனையிலிருந்தும் தொலைவு:
= r' = (r^2 + l^2)^{1/2}
$\v{B}_N$ is along NC (away from N). $\v{B}_S$ is along CS (towards S). | $\v{B}_N$ ஆனது NC திசையிலும், $\v{B}_S$ ஆனது CS திசையிலும் அமையும்.
= B_N = B_S = ⟨μ_0¦4π⟩ ⟨q_m¦r'^2⟩ #1
# Resolve the fields | புலங்களைக் கூறுகளாகப் பிரித்தல்
~ The up and down parts cancel. The left parts add. | மேல், கீழ்க் கூறுகள் நீங்கும். இடப்புறக் கூறுகள் கூடும்.
= \v{B}_N = -B_Ncosθ \h{i} + B_Nsinθ \h{j}
= \v{B}_S = -B_Scosθ \h{i} - B_Ssinθ \h{j}
Adding these, the sin $θ$ terms cancel. | இவற்றைக் கூட்ட, sin $θ$ உறுப்புகள் நீங்கும்.
= \v{B} = -(B_N + B_S)cosθ \h{i} = -⟨2μ_0¦4π⟩ ⟨q_m¦(r^2+l^2)⟩ cosθ \h{i} #2
# Put cos θ | cos θ ஐப் பிரதியிடல்
In the right angled triangle NOC, | NOC செங்கோண முக்கோணத்தில்,
= cosθ = ⟨l¦r'⟩ = ⟨l¦(r^2+l^2)^{1/2}⟩
= \v{B} = -⟨μ_0¦4π⟩ ⟨q_m(2l)¦(r^2+l^2)^{3/2}⟩ \h{i}
Since $p_m$ = $q_m(2l)$, | $p_m$ = $q_m(2l)$ என்பதால்,
= \v{B}_{equ} = -⟨μ_0¦4π⟩ ⟨p_m¦(r^2+l^2)^{3/2}⟩ \h{i}
# For a short magnet | சிறிய காந்தத்துக்கு
If $r$ >> $l$, | $r$ >> $l$ எனில்,
! \v{B}_{equ} = -⟨μ_0¦4π⟩ ⟨\v{p}_m¦r^3⟩
The minus sign shows that the field is opposite to $\v{p}_m$. The axial field is twice the equatorial field. | எதிர்க்குறி, புலம் $\v{p}_m$ க்கு எதிர்த்திசையில் இருப்பதைக் காட்டுகிறது. அச்சுக்கோட்டின் புலம் நடுவரைக்கோட்டின் புலத்தைப் போல் இரு மடங்கு.`,
d:function(d,f){var y=380,cx=290,c=[290,150],xs=180,xn=400,u=[110/255,230/255],L=112;
 d.a(1).mag(cx,y,264,48,'SN').c(cx,y,5,'W').m(cx+16,y+50,'O').m(xs,y+54,'S',B,25).m(xn,y+54,'N',R,25);
 d.a(1,1).l([cx,y-24,cx,c[1]],'K',2.8).c(c[0],c[1],6,'K').m(c[0]+22,c[1]+4,'C').m(cx+18,284,'r','K',28).dm(cx,y+74,xn,y+74,'l');
 d.a(1,2).l([xs,y-24,c[0],c[1]],'M',2.4,{d:1}).l([xn,y-24,c[0],c[1]],'M',2.4,{d:1}).m(382,258,'r\'','K',27).arc(xn,y-24,42,117,180,'K').m(xn-46,y-54,'θ').arc(xs,y-24,42,0,63,'K').m(xs+50,y-50,'θ');
 d.a(1,4).v(c[0],c[1],c[0]-u[0]*L,c[1]-u[1]*L,R,5.5).m(c[0]-u[0]*L-32,c[1]-u[1]*L+4,r`\v{B}_N`,R,28).v(c[0],c[1],c[0]-u[0]*L,c[1]+u[1]*L,B,5.5).m(c[0]-u[0]*L-34,c[1]+u[1]*L+4,r`\v{B}_S`,B,28);
 d.a(2,1).z(3).v(c[0],c[1],c[0],c[1]-u[1]*L,O,3.4,{d:1}).v(c[0],c[1],c[0],c[1]+u[1]*L,O,3.4,{d:1}).m(c[0]+12,c[1]-76,'B_N sinθ',O,21,'start').m(c[0]+26,c[1]+66,'B_S sinθ',O,21,'start');
 d.a(2,4).v(c[0]-4,c[1],c[0]-130,c[1],P,7).m(c[0]-156,c[1]+10,r`\v{B}`,P,31);d.a(3,4).v(170,y+80,256,y+80,G,5).m(144,y+88,r`\v{p}_m`,G,26)}});

FM.q('u03-q7',{t:['Straight conductor by Ampere’s circuital law','ஆம்பியரின் சுற்றுவிதி: நீண்ட நேர்க்கடத்தி'],q:['Find the magnetic field due to a long straight conductor using Ampere’s circuital law.','ஆம்பியரின் சுற்றுவிதியைக் கொண்டு, மின்னோட்டம் பாயும் நீண்ட நேரான கடத்தியினால் ஏற்படும் காந்தப்புலத்தைக் காண்க.'],c:{I:R},
s:r`# Choose the Amperian loop | ஆம்பியரின் வளையத்தைத் தேர்தல்
~ The field lines are circles around the wire. | காந்தப்புலக் கோடுகள் கம்பியைச் சுற்றிய வட்டங்கள்.
A long straight wire carries a current $I$. | நீண்ட நேரான கம்பியில் $I$ மின்னோட்டம் பாய்கிறது.
The wire is symmetric about its axis. So we take a circular Amperian loop of radius $r$ around it. | கம்பி அதன் அச்சைப் பொருத்துச் சமச்சீரானது. எனவே $r$ ஆரமுள்ள வட்ட ஆம்பியர் வளையத்தைக் கருதுக.
# Ampere’s circuital law | ஆம்பியரின் சுற்றுவிதி
~ $\v{B}$ and $d\v{l}$ are in the same direction all along the circle. | வட்டம் முழுவதும் $\v{B}$, $d\v{l}$ ஒரே திசையில் உள்ளன.
= ∮ \v{B} . d\v{l} = μ_0I
$d\v{l}$ is along the tangent. $\v{B}$ is also along the tangent, so the angle between them is zero. | $d\v{l}$ தொடுகோட்டின் திசையில் உள்ளது. $\v{B}$ உம் தொடுகோட்டின் திசையில் உள்ளதால் இடைக்கோணம் சுழி.
= ∮ Bdl = μ_0I
# B is constant on the loop | வளையத்தில் B மாறிலி
By symmetry, $B$ has the same magnitude everywhere on the loop. So it comes out of the integral. | சமச்சீரின் காரணமாக வளையம் முழுவதும் $B$ இன் எண்மதிப்பு சமம். எனவே அது தொகையீட்டுக்கு வெளியே வரும்.
= B ∮ dl = μ_0I
The circumference of the loop is $2πr$. | வளையத்தின் சுற்றளவு $2πr$.
= B . 2πr = μ_0I
! B = ⟨μ_0I¦2πr⟩
In vector form: | வெக்டர் வடிவில்:
= \v{B} = ⟨μ_0I¦2πr⟩ \h{n}
$\h{n}$ is the unit vector along the tangent to the loop. | $\h{n}$ என்பது வளையத்தின் தொடுகோட்டுத் திசையில் உள்ள ஓரலகு வெக்டர்.`,
d:function(d,f){var x=290,y=250,i,t;
 d.a(1,1);d.l([x,470,x,20],'K',7).fl([x,470,x,20],50,R).hd(x,60,-90,R,18).m(x+30,68,'I',R,32);
 d.a(1,2);[70,125].forEach(function(a){ring(d,x,y,a,a*.36,'#7da0d8',2.4,null,1)});ring(d,x,y,190,68,B,4,null,1);d.a(1,2,.8).l([x,y,x+190,y],'M',2.6).m(x+110,y-10,'r','K',29).t(110,150,'Amperian loop|ஆம்பியர் வளையம்',B,20);
 d.a(2,2);t=-52*D;var px=x+190*C(t),py=y-68*S(t);d.v(px,py,px+96,py-42,P,6).m(px+118,py-40,r`\v{B}`,P,31).v(px,py,px+50,py-22,O,7).m(px+58,py+14,r`d\v{l}`,O,27).c(px,py,6,'K');
 d.a(3,1);if(d.is(3))for(i=0;i<8;i++){t=(i*45+f.c*24)*D;var X=x+190*C(t),Y=y+68*S(t);d.v(X,Y,X+S(t)*60,Y-C(t)*24,P,4,{full:1})}}});

FM.q('u03-q8',{t:['Cyclotron','சைக்ளோட்ரான்'],q:['Discuss the working of cyclotron in detail.','சைக்ளோட்ரான் இயங்கும் முறையை விரிவாக விளக்கவும்.'],c:{},
s:r`# Principle | தத்துவம்
~ It gives high kinetic energy to positive charges. | இது நேர் மின்துகள்களுக்கு அதிக இயக்க ஆற்றலைத் தரும்.
A cyclotron is a device used to accelerate charged particles and give them large kinetic energy. | மின்துகள்களை முடுக்குவித்து அதிக இயக்க ஆற்றலைப் பெறச் செய்யும் கருவி சைக்ளோட்ரான்.
When a charged particle moves perpendicular to a magnetic field, it experiences magnetic Lorentz force. | மின்துகள் காந்தப்புலத்துக்குச் செங்குத்தாகச் செல்லும்போது லாரன்ஸ் விசையை உணரும்.
# Construction | கட்டமைப்பு
Two semi-circular metal containers called Dees ($D_1$ and $D_2$) are kept in a vacuum chamber, with a small gap between them. | $D_1$, $D_2$ எனும் இரு அரைவட்ட உலோகக் கொள்கலன்கள் (Dக்கள்), வெற்றிட அறையில் சிறு இடைவெளியுடன் வைக்கப்பட்டுள்ளன.
An electromagnet gives a uniform magnetic field perpendicular to the plane of the Dees. | மின்காந்தம், Dக்களின் தளத்துக்குச் செங்குத்தாகச் சீரான காந்தப்புலத்தைத் தருகிறது.
A source S in the middle of the gap ejects the ions. The Dees are connected to a high frequency alternating potential. | இடைவெளியின் நடுவில் உள்ள மூலம் S அயனிகளை வெளியிடுகிறது. Dக்கள் உயர் அதிர்வெண் மாறுதிசை மின்னழுத்த மூலத்துடன் இணைக்கப்பட்டுள்ளன.
# Working | வேலை செய்யும் முறை
~ The ion gets a push each time it crosses the gap. | இடைவெளியைக் கடக்கும் ஒவ்வொரு முறையும் அயனி உந்தப்படுகிறது.
A positive ion from S is accelerated towards the Dee that is negative at that time. Inside the Dee, it moves in a semicircle because of the magnetic field. | S இலிருந்து வரும் நேர் அயனி, அப்போது எதிர் மின்னழுத்தத்தில் உள்ள D ஐ நோக்கி முடுக்கப்படுகிறது. D இன் உள்ளே காந்தப்புலத்தால் அரைவட்டப் பாதையில் செல்கிறது.
When it comes back to the gap, the polarity of the Dees is reversed. So it is accelerated again. | மீண்டும் இடைவெளிக்கு வரும்போது Dக்களின் துருவம் மாறுகிறது. எனவே அயனி மீண்டும் முடுக்கப்படுகிறது.
= ⟨mv^2¦r⟩ = qvB ⇒ r = ⟨m¦qB⟩v ⇒ r ∝ v #1
As the speed increases, the radius increases. The path is a spiral. Near the edge, a deflecting plate takes the ion out to hit the target T. | வேகம் அதிகரிக்க ஆரமும் அதிகரிக்கும். பாதை சுருள் வடிவமாகும். ஓரத்தில் விலக்கத்தகடு அயனியை வெளியேற்றி இலக்கு T மீது மோதச் செய்கிறது.
# Resonance condition | ஒத்திசைவு நிபந்தனை
The frequency of the ion in the magnetic field must be equal to the frequency of the oscillator. | காந்தப்புலத்தில் சுழலும் அயனியின் அதிர்வெண், அலையியற்றியின் அதிர்வெண்ணுக்குச் சமமாக இருக்க வேண்டும்.
! f_{osc} = ⟨qB¦2πm⟩
= T = ⟨2πm¦qB⟩
= KE = ⟨1¦2⟩mv^2 = ⟨q^2B^2r^2¦2m⟩
# Limitations | வரம்புகள்
The speed of the ion is limited. | அயனியின் வேகம் வரம்புக்குட்பட்டது.
Electrons cannot be accelerated. | எலக்ட்ரான்களை முடுக்குவிக்க இயலாது.
Uncharged particles cannot be accelerated. | மின்னூட்டமற்ற துகள்களை முடுக்குவிக்க இயலாது.`,
d:function(d,f){var x=280,y=205,R0=170,g=9,i,j;
 function pos(s){/* s counts half turns: position of the ion */var k=Math.floor(s),u=s-k,rr=22+k*20,side=k%2?-1:1,cy=y+(k%2?-10:10)*0;var a=(side>0?-90+180*u:90+180*u)*D;return [x+side*g+rr*C(a),cy+rr*S(a),rr]}
 d.a(2,1).path('M'+(x+g)+','+(y-R0)+' a'+R0+','+R0+' 0 0 1 0,'+2*R0+' Z',B,4,{f:'lb'}).path('M'+(x-g)+','+(y-R0)+' a'+R0+','+R0+' 0 0 0 0,'+2*R0+' Z',B,4,{f:'lb'}).m(x+130,y+150,'D_2',B,28).m(x-130,y+150,'D_1',B,28);
 if(f.i===0){d.a(1,1);cross(d,100,70,7,5,62,72,'.','M');d.a(1,2);var t=f.c*1.5;d.path('M190,215 a90,90 0 1 1 180,0 a90,90 0 1 1 -180,0',B,2.6,{d:1});d.q(280+90*C(t),215+90*S(t),'+',17);d.v(280+90*C(t),215+90*S(t),280+30*C(t),215+30*S(t),O,5,{full:1}).v(280+90*C(t),215+90*S(t),280+90*C(t)-S(t)*76,215+90*S(t)+C(t)*76,G,5,{full:1}).t(280,425,'force keeps it on a circle|விசை அதை வட்டப்பாதையில் வைக்கிறது','K',20)}
 d.a(2,2);[[-120,-70],[-60,-120],[-130,20],[-70,90],[-60,-20],[120,-70],[60,-120],[130,20],[70,90],[60,-20]].forEach(function(q){d.fld(x+q[0],y+q[1],'.','#9aa9bf',7)});if(f.i===1)d.a(2,2).t(x,20,'field out of the page|காந்தப்புலம் தாளிலிருந்து வெளிநோக்கி','M',18);
 d.a(2,3).c(x,y,6,R).m(x+24,y+7,'S',R,24).l([x-90,y+150,x-90,440,x-21,440],'K',3).l([x+90,y+150,x+90,440,x+21,440],'K',3).ac(x,440);
 var prog=f.i<2?0:f.i===2?Math.min(1,Math.max(0,(f.t-d.tm(3,1)-.3)/(d.tm(3,4)+3-d.tm(3,1)))):1,s=prog*7;
 if(f.i>=2){for(var P1='',q=0;q<=s+.001;q+=.04){var z=pos(Math.min(q,6.999));P1+=(q?' L':'M')+z[0].toFixed(1)+','+z[1].toFixed(1)}d.a(3).path(P1||'M0,0','R',3.4,{op:.999});
  if(prog<1){var w=pos(Math.min(s,6.999));d.a(3).q(w[0],w[1],'+',12)}
  var k=Math.floor(s)%2;if(f.i===2&&prog<1)d.a(3).t(x+130,y-150,k?'+':'−',k?R:B,44).t(x-130,y-150,k?'−':'+',k?B:R,44);
  d.a(3,4).l([x+g+142,y+8,x+g+142+60,y+46],R,3.4).v(x+g+160,y+20,x+264,y+76,R,4.5).r(x+262,y+66,14,40,'lo',O,2.6).m(x+269,y+130,'T',O,24)}
 if(f.i===3)d.a(4,2).chip(478,40,'f = qB/2πm',O,170)}});

FM.q('u03-q9',{t:['Tangent law','டேஞ்சன்ட் விதி'],q:['What is tangent law? Discuss in detail.','டேஞ்சன்ட் விதியைக் கூறி, அதனை விரிவாக விளக்கவும்.'],c:{B:B,'B_H':G,θ:O},
s:r`# Tangent law | டேஞ்சன்ட் விதி
~ The needle settles along the resultant of the two fields. | இரு புலங்களின் தொகுபயன் திசையில் ஊசி நிற்கும்.
When a magnetic needle is freely suspended in two uniform magnetic fields that are perpendicular to each other, it comes to rest in the direction of the resultant of the two fields. | ஒன்றுக்கொன்று செங்குத்தான இரு சீரான காந்தப்புலங்களில் தொங்கவிடப்பட்டுள்ள காந்த ஊசி, இவ்விரு புலங்களின் தொகுபயன் புலத்தின் திசையில் நிற்கும்.
= B = B_Htanθ #1
# Tangent galvanometer | டேஞ்சன்ட் கால்வனோமீட்டர்
~ It is used to measure very small currents. | இது மிகக்குறைந்த மின்னோட்டங்களை அளவிடும் கருவி.
A copper coil is wound on a vertical circular frame of brass or wood. A compass box with a pivoted needle is at its centre. | பித்தளை அல்லது மரத்தாலான செங்குத்து வட்டச் சட்டத்தில் தாமிரக் கம்பிச்சுருள் சுற்றப்பட்டுள்ளது. அதன் மையத்தில் காந்த ஊசிப்பெட்டி உள்ளது.
The base is kept horizontal and all magnetic materials are kept away. The plane of the coil is kept along the magnetic meridian. | அடித்தளம் கிடைமட்டமாக வைக்கப்பட்டு, காந்தப் பொருள்கள் அகற்றப்படுகின்றன. சுருளின் தளம் காந்தத் துருவத்தளத்தில் வைக்கப்படுகிறது.
# Two fields act on the needle | ஊசி மீது இரு புலங்கள்
~ No current: needle along $B_H$. With current: it turns by $θ$. | மின்னோட்டம் இல்லை: $B_H$ திசை. மின்னோட்டம் பாயும்போது $θ$ கோணம் திரும்பும்.
When no current flows, the needle is along the horizontal component of the Earth’s field $B_H$. | மின்னோட்டம் பாயாதபோது, ஊசி புவிகாந்தப்புலத்தின் கிடைத்தளக்கூறு $B_H$ திசையில் இருக்கும்.
When a current flows, the coil gives a field $B$ perpendicular to its plane. The needle turns through an angle $θ$. | மின்னோட்டம் பாயும்போது சுருளின் தளத்துக்குச் செங்குத்தாக $B$ புலம் உருவாகும். ஊசி $θ$ கோணம் விலகும்.
From tangent law: | டேஞ்சன்ட் விதியிலிருந்து:
= B = B_Htanθ
# Measure the current | மின்னோட்டத்தைக் கணக்கிடுதல்
Field at the centre of a coil of $N$ turns and radius $R$: | $N$ சுற்றுகளும் $R$ ஆரமும் கொண்ட சுருளின் மையத்தில் காந்தப்புலம்:
= B = μ_0⟨NI¦2R⟩ #2
From (1) and (2), | (1), (2) இலிருந்து,
= μ_0⟨NI¦2R⟩ = B_Htanθ
! B_H = ⟨μ_0N¦2R⟩ ⟨I¦tanθ⟩`,
d:function(d,f){
 function ndl(x,y,a,L){d.x('<g transform="translate('+x+' '+y+') rotate('+a+')">');d.path('M0,-'+L+' L10,0 L-10,0 Z',R,0,{f:R}).path('M0,'+L+' L10,0 L-10,0 Z',B,0,{f:B});d.x('</g>')}
 d.s(1,function(){var x=230,y=320,a=48;d.a(1).v(x,y,x,70,G,5.5).m(x-34,90,r`\v{B}_H`,G,30).v(x,y,x+277,y,B,5.5).m(x+270,y+38,r`\v{B}`,B,30);d.a(1,1,1.5).l([x,70,x+277,70,x+277,y],'M',2,{d:1}).v(x,y,x+270,78,P,4).a(1,1,2.4).arc(x,y,76,43,90,O,4).m(x+44,y-92,'θ',O,30);d.a(1);ndl(x,y,48*d.p(1,1,1.6,1.4),150);d.a(1).c(x,y,7,'W')});
 d.s(2,function(){d.a(2,1).path('M170,220 a120,120 0 1 1 240,0 a120,120 0 1 1 -240,0',O,15).path('M170,220 a120,120 0 1 1 240,0 a120,120 0 1 1 -240,0','#e5a05c',5).l([290,340,290,400],'K',9).r(180,400,220,20,'lk','K',3,6).a(2,1,1).c(290,220,48,'ly','K',3);ndl(290,220,0,40);d.t(460,120,'coil|கம்பிச்சுருள்',O,20).l([428,124,406,164],O,2).t(488,240,'compass box|காந்த ஊசிப்/பெட்டி','K',19).l([428,232,342,222],'M',2).a(2,2);[220,360].forEach(function(x){d.r(x-10,420,20,18,'cu','K',2)});d.t(290,464,'levelling screws|சரிசெய்யும் திருகுகள்','M',17)});
 d.s(3,4,function(){var a=46*d.p(3,2,.4,1.8),x=290,y=245;d.a(3).r(x-9,60,18,370,'lo',O,3,4).t(x,48,'coil (top view)|சுருள் (மேலிருந்து)',O,18).c(x,y,112,'ly','K',3);for(var i=0;i<24;i++){var t=i*15*D;d.l([x+104*C(t),y+104*S(t),x+112*C(t),y+112*S(t)],'K',2)}
  d.a(3).v(x,y,x,y-176,G,5).m(x-38,y-150,r`\v{B}_H`,G,29);d.a(3,2).v(x,y,x+182,y,B,5).m(x+206,y+10,r`\v{B}`,B,30);d.a(3,2,1).arc(x,y,66,90-46,90,O,4).m(x+32,y-78,'θ',O,27);d.a(3);ndl(x,y,a,92);d.c(x,y,6,'W');if(f.i===3)d.a(4,4).chip(470,430,'I ∝ tanθ',O,150)})}});

FM.q('u03-q10',{t:['Torque on a current loop','மின்னோட்டச் சுற்றின் மீதான திருப்பு விசை'],q:['Derive the expression for the torque on a current-carrying coil in a magnetic field.','காந்தப்புலத்தில் உள்ள மின்னோட்டச்சுற்றின் மீது செயல்படும் திருப்புவிசைக்கான கோவையை வருவி.'],c:{'F_PQ':R,'F_RS':B},
s:r`# The coil in the field | காந்தப்புலத்தில் சுருள்
~ $\h{n}$ is the unit vector perpendicular to the plane of the coil. | $\h{n}$ என்பது சுருளின் தளத்துக்குச் செங்குத்தான ஓரலகு வெக்டர்.
PQRS is a rectangular coil of length $a$ and breadth $b$, carrying a current $I$. It is in a uniform magnetic field $\v{B}$. | PQRS என்பது $a$ நீளம், $b$ அகலம் கொண்ட செவ்வகச் சுருள். அதில் $I$ மின்னோட்டம் பாய்கிறது. அது சீரான காந்தப்புலம் $\v{B}$ இல் உள்ளது.
The unit vector $\h{n}$ makes an angle $θ$ with the field. | ஓரலகு வெக்டர் $\h{n}$ காந்தப்புலத்துடன் $θ$ கோணத்தில் உள்ளது.
# Forces on the four sides | நான்கு பக்கங்கள் மீதான விசைகள்
Force on PQ is upward and force on RS is downward. | PQ மீதான விசை மேல்நோக்கியும், RS மீதான விசை கீழ்நோக்கியும் செயல்படும்.
= F_{PQ} = IaBsin90° = IaB
= F_{RS} = IaBsin90° = IaB
Forces on QR and SP are equal and opposite along the axis of the coil. They cancel each other. | QR, SP மீதான விசைகள் சமமாகவும் எதிரெதிராகவும் சுருளின் அச்சின் வழியே அமைவதால் சமன் செய்யப்படும்.
$F_{PQ}$ and $F_{RS}$ are equal and opposite but not in the same line. They form a couple. | $F_{PQ}$, $F_{RS}$ சமம், எதிரெதிர்; ஆனால் ஒரே கோட்டில் இல்லை. எனவே அவை இரட்டையை உருவாக்கும்.
# Torque about the axis | அச்சைப் பொருத்துத் திருப்பு விசை
~ This is the side view of the coil. | இது சுருளின் பக்கவாட்டுத் தோற்றம்.
The distance of each force from the axis is $⟨b¦2⟩$sin $θ$. | ஒவ்வொரு விசைக்கும் அச்சிலிருந்து தொலைவு $⟨b¦2⟩$sin $θ$.
= τ = \p{⟨b¦2⟩sinθ}F_{PQ} + \p{⟨b¦2⟩sinθ}F_{RS}
= τ = \p{⟨b¦2⟩sinθ}IaB + \p{⟨b¦2⟩sinθ}IaB
= τ = Ia(bsinθ)B
Area of the coil $A$ = $ab$. | சுருளின் பரப்பு $A$ = $ab$.
! τ = IABsinθ
In vector form, with $\v{p}_m$ = $I\v{A}$: | வெக்டர் வடிவில், $\v{p}_m$ = $I\v{A}$:
= \v{τ} = (I\v{A}) × \v{B} = \v{p}_m × \v{B}
For a coil of $N$ turns: | $N$ சுற்றுகள் கொண்ட சுருளுக்கு:
= τ = NIABsinθ
# Special cases | சிறப்பு நேர்வுகள்
~ Watch the coil turn. | சுருள் சுழல்வதைக் கவனிக்க.
When $θ$ = 90° (plane of the coil parallel to the field), the torque is maximum: $τ_{max}$ = $IAB$. | $θ$ = 90° (சுருளின் தளம் புலத்துக்கு இணை) எனில் திருப்பு விசை பெருமம்: $τ_{max}$ = $IAB$.
When $θ$ = 0° or 180° (plane perpendicular to the field), the torque is zero. | $θ$ = 0° அல்லது 180° (சுருளின் தளம் புலத்துக்குச் செங்குத்து) எனில் திருப்பு விசை சுழி.`,
d:function(d,f){
 d.s(1,2,function(){d.a(1).r(6,110,50,290,'lr',R,3,4).r(524,110,50,290,'lb',B,3,4).m(31,262,'N',R,34).m(549,262,'S',B,34);hl(d,130,380,6,58,522);d.m(478,108,r`\v{B}`,P,28);
  var p=[230,130],s=[400,176],q=[170,330],t=[340,376];d.a(1,1).l([p[0],p[1],q[0],q[1],t[0],t[1],s[0],s[1],p[0],p[1]],'cu',7).fl([p[0],p[1],q[0],q[1],t[0],t[1],s[0],s[1],p[0],p[1]],50,B);
  d.m(p[0]-6,p[1]-16,'P').m(q[0]-22,q[1]+18,'Q').m(t[0]+10,t[1]+32,'R').m(s[0]+22,s[1]+2,'S').m(182,234,'a','K',27).m(238,396,'b','K',27).m(404,290,'I',B,28);
  d.a(1,2).v(285,253,336,164,G,5).m(352,160,r`\h{n}`,G,28).l([285,253,380,253],'M',2,{d:1}).arc(285,253,42,0,60,'K').m(342,238,'θ','K',24);
  d.a(2,1).v(200,226,200,120,R,6).m(176,112,r`\v{F}_{PQ}`,R,27).v(370,280,370,400,B,6).m(410,420,r`\v{F}_{RS}`,B,27);
  d.a(2,4).v(255,353,232,432,O,4).v(315,153,340,76,O,4).m(200,444,r`\v{F}_{QR}`,O,22).m(384,76,r`\v{F}_{SP}`,O,22)});
 d.s(3,4,function(){var th=f.i===2?60:60+30*d.p(4,1,.2,1)-90*d.p(4,2,.2,1.8),x=290,y=240,L=f.i===2?150:116,a=(90-th)*D;/* coil line is perpendicular to n; n at angle th above B */
  d.a(3);hl(d,60,420,6,30,550);d.m(536,34,r`\v{B}`,P,28);var cx=L*C((90-th)*D),cy=L*S((90-th)*D);/* left end up */
  d.l([x-cx,y-cy,x+cx,y+cy],'cu',8).c(x,y,8,'K').c(x-cx,y-cy,11,R).c(x+cx,y+cy,11,B).v(x-cx,y-cy-12,x-cx,y-cy-(f.i===2?98:78),R,6).v(x+cx,y+cy+12,x+cx,y+cy+(f.i===2?98:78),B,6);
  d.v(x,y,x+112*C(th*D),y-112*S(th*D),G,5).m(x+134*C(th*D)+6,y-134*S(th*D)+8,r`\h{n}`,G,28);if(th>8)d.arc(x,y,46,0,th,'K').m(x+66,y-22,'θ','K',26);
  if(f.i===2){d.m(x-cx+48,y-cy-70,r`\v{F}_{PQ}`,R,27).m(x+cx-46,y+cy+80,r`\v{F}_{RS}`,B,27).m(x-60,y-50,'b/2','K',24).a(3,1).l([x-cx,y-cy,x-cx,y],'M',2,{d:1}).dm(x-cx,y+30,x,y+30,'(b/2) sinθ',O,0,30)}
  else d.a(4).chip(290,455,th<4?'θ = 0°, τ = 0':th>85?'θ = 90°, τ = IAB':'θ = '+Math.round(th)+'°',G,220)})}});

FM.q('u03-q11',{t:['Galvanometer into ammeter and voltmeter','கால்வனோமீட்டரை அம்மீட்டர், வோல்ட்மீட்டராக மாற்றுதல்'],q:['Discuss the conversion of galvanometer into an ammeter and also a voltmeter.','கால்வனோமீட்டர் ஒன்றை அம்மீட்டர் மற்றும் வோல்ட்மீட்டராக எவ்வாறு மாற்றுவது என்பதை விவரிக்கவும்.'],c:{'I_g':R,S:O,'R_h':O,'R_g':P},
s:r`# Galvanometer to ammeter | கால்வனோமீட்டர் → அம்மீட்டர்
~ $S$ is a very small resistance. Most of the current goes through it. | $S$ மிகக் குறைந்த மின்தடை. பெரும்பாலான மின்னோட்டம் அதன் வழியே செல்லும்.
An ammeter measures the current in a circuit. It is connected in series, so it must have very low resistance. | அம்மீட்டர் மின்சுற்றில் பாயும் மின்னோட்டத்தை அளக்கும். இது தொடராக இணைக்கப்படுவதால் மிகக் குறைந்த மின்தடையைப் பெற்றிருக்க வேண்டும்.
A galvanometer is converted into an ammeter by connecting a low resistance in parallel with it. This is called shunt resistance $S$. | கால்வனோமீட்டருடன் குறைந்த மின்தடையைப் பக்க இணைப்பில் இணைத்தால் அது அம்மீட்டராக மாறும். இந்த மின்தடை இணைதட மின்தடை $S$ எனப்படும்.
# Value of the shunt | இணைதட மின்தடையின் மதிப்பு
At A, the current $I$ divides: $I_g$ goes through the galvanometer and $(I - I_g)$ through $S$. | A இல் மின்னோட்டம் $I$ பிரிகிறது: $I_g$ கால்வனோமீட்டர் வழியே, $(I - I_g)$ ஆனது $S$ வழியே.
The potential difference across both is the same. | இரண்டின் குறுக்கேயும் மின்னழுத்த வேறுபாடு சமம்.
= I_gR_g = (I - I_g)S
! S = ⟨I_g¦(I - I_g)⟩R_g
Resistance of the ammeter: | அம்மீட்டரின் மின்தடை:
= ⟨1¦R_a⟩ = ⟨1¦R_g⟩ + ⟨1¦S⟩ ⇒ R_a = ⟨R_gS¦R_g + S⟩
$R_a$ is very small. An ideal ammeter has zero resistance. | $R_a$ மிகக் குறைவு. நல்லியல்பு அம்மீட்டரின் மின்தடை சுழி.
# Galvanometer to voltmeter | கால்வனோமீட்டர் → வோல்ட்மீட்டர்
~ $R_h$ is a very large resistance. Very little current is drawn. | $R_h$ மிக அதிக மின்தடை. மிகக் குறைந்த மின்னோட்டமே எடுக்கப்படும்.
A voltmeter measures the potential difference between two points. It is connected in parallel, so it must not draw current. It must have high resistance. | வோல்ட்மீட்டர் இரு புள்ளிகளுக்கிடையே மின்னழுத்த வேறுபாட்டை அளக்கும். இது பக்க இணைப்பில் இணைக்கப்படுவதால் மின்னோட்டத்தை எடுக்கக் கூடாது. எனவே உயர் மின்தடை வேண்டும்.
A galvanometer is converted into a voltmeter by connecting a high resistance $R_h$ in series with it. | கால்வனோமீட்டருடன் உயர் மின்தடை $R_h$ ஐத் தொடராக இணைத்தால் அது வோல்ட்மீட்டராக மாறும்.
# Value of the high resistance | உயர் மின்தடையின் மதிப்பு
The same current $I_g$ flows through both. | இரண்டின் வழியேயும் ஒரே மின்னோட்டம் $I_g$ பாயும்.
= I_g = ⟨V¦R_g + R_h⟩
! R_h = ⟨V¦I_g⟩ - R_g
= R_v = R_g + R_h
$R_v$ is very large. An ideal voltmeter has infinite resistance. | $R_v$ மிக அதிகம். நல்லியல்பு வோல்ட்மீட்டரின் மின்தடை முடிவிலி.`,
d:function(d,f){var y=280;
 d.s(1,2,function(){d.a(1).l([30,y,258,y],'K',3.2).l([322,y,550,y],'K',3.2).gal(290,y,34,26).m(290,y+66,'R_g',P,26);d.a(1,2).zz(150,140,430,140,O).l([150,y,150,140],'K',3.2).l([430,y,430,140],'K',3.2).m(290,108,'S',O,32).c(150,y,6,'K').c(430,y,6,'K').m(150,y+34,'A').m(430,y+34,'E').m(130,136,'C').m(452,136,'D').r(92,72,396,296,'none','M',2.4,10).t(290,398,'Ammeter|அம்மீட்டர்','K',23);
  d.a(2,1).fl([30,y,150,y],70,'K').fl([430,y,550,y],70,'K').fl([150,y,258,y],16,R).fl([322,y,430,y],16,R).fl([150,y,150,140,430,140,430,y],56,O).m(56,y-18,'I','K',29).m(204,y-18,'I_g',R,28).m(94+42,212,'I - I_g',O,24,'end')});
 d.s(3,4,function(){d.a(3).l([30,y,168,y],'K',3.2).gal(200,y,34,26).m(200,y+66,'R_g',P,26).l([234,y,280,y],'K',3.2);d.a(3,2).zz(280,y,440,y,O).l([440,y,550,y],'K',3.2).m(360,y-28,'R_h',O,32).r(92,190,396,176,'none','M',2.4,10).c(60,y,6,'K').c(520,y,6,'K').m(60,y+34,'A').m(520,y+34,'B').t(290,398,'Voltmeter|வோல்ட்மீட்டர்','K',23);
  d.a(4,1).fl([30,y,168,y],14,R).fl([234,y,550,y],14,R).m(126,y-18,'I_g',R,28);d.a(4,2).l([60,y-14,60,110],'M',2).l([520,y-14,520,110],'M',2).dm(60,120,520,120,'V',B)})}});

FM.q('u03-q12',{t:['Field of a long solenoid','நீண்ட வரிச்சுருளின் காந்தப்புலம்'],q:['Calculate the magnetic field inside and outside of the long solenoid using Ampere’s circuital law.','ஆம்பியரின் சுற்று விதியின் உதவியுடன் நீண்ட வரிச்சுருளின் உட்புறம் மற்றும் வெளிப்புறத்தில் ஏற்படும் காந்தப்புலத்தைக் கணக்கிடுக.'],c:{I:R,B:P},
s:r`# The solenoid and the loop abcd | வரிச்சுருளும் abcd சுற்றும்
~ Dots: current out of the page. Crosses: current into the page. | புள்ளிகள்: தாளிலிருந்து வெளிநோக்கி. பெருக்கல் குறிகள்: தாளின் உள்நோக்கி.
A solenoid of length $L$ has $N$ turns. Its length is very large compared with its diameter. | $L$ நீளமும் $N$ சுற்றுகளும் கொண்ட வரிச்சுருள். விட்டத்தை ஒப்பிட அதன் நீளம் மிக அதிகம்.
The field inside is uniform and parallel to the axis. The field outside is negligible. | உள்ளே காந்தப்புலம் சீரானது; அச்சுக்கு இணையானது. வெளியே காந்தப்புலம் புறக்கணிக்கத்தக்கது.
Take a rectangular loop abcd. By Ampere’s circuital law, | abcd என்ற செவ்வகச் சுற்றைக் கருதுக. ஆம்பியரின் சுற்று விதிப்படி,
= ∮ \v{B} . d\v{l} = μ_0I_{encl} #1
# Go round the loop | சுற்றைச் சுற்றி வருதல்
~ Only the side ab gives a value. | ab பக்கம் மட்டுமே மதிப்பைத் தரும்.
= ∮\v{B}.d\v{l} = ∫\I{a}{b}\v{B}.d\v{l} + ∫\I{b}{c}\v{B}.d\v{l} + ∫\I{c}{d}\v{B}.d\v{l} + ∫\I{d}{a}\v{B}.d\v{l}
Along bc and da, the field is perpendicular to $d\v{l}$. So these are zero. | bc, da வழியே காந்தப்புலம் $d\v{l}$ க்குச் செங்குத்து. எனவே இவை சுழி.
Along cd, the field outside is zero. So this is also zero. | cd வெளியே உள்ளது; அங்கு காந்தப்புலம் சுழி. எனவே இதுவும் சுழி.
= ∫\I{a}{b} \v{B} . d\v{l} = B∫\I{a}{b} dl = Bh
If the side ab is taken equal to the length $L$ of the solenoid, this becomes $BL$. | ab ஐ வரிச்சுருளின் நீளம் $L$ க்குச் சமமாக எடுத்தால் இது $BL$ ஆகும்.
# Field inside | உட்புறக் காந்தப்புலம்
The current enclosed by $N$ turns is $NI$. | $N$ சுற்றுகளால் சூழப்பட்ட மின்னோட்டம் $NI$.
= BL = μ_0NI ⇒ B = μ_0⟨NI¦L⟩
Number of turns per unit length $n$ = $⟨N¦L⟩$. | ஓரலகு நீளத்தில் சுற்றுகளின் எண்ணிக்கை $n$ = $⟨N¦L⟩$.
! B = μ_0nI
For a fixed current, $n$ and $μ_0$ are constants. So the field inside a long solenoid is uniform. | நிலையான மின்னோட்டத்துக்கு $n$, $μ_0$ மாறிலிகள். எனவே நீண்ட வரிச்சுருளின் உள்ளே காந்தப்புலம் சீரானது.
Outside the long solenoid, $B$ = 0. | நீண்ட வரிச்சுருளின் வெளியே $B$ = 0.`,
d:function(d,f){var y1=200,y2=360,i;
 d.a(1);for(i=0;i<16;i++)d.fld(56+i*31,y1,'.',R,11).fld(56+i*31,y2,'x',R,11);d.a(1,2);for(i=0;i<4;i++){var y=236+i*30;d.l([60,y,556,y],P,2.6).hd(120,y,0,P,10).hd(460,y,0,P,10)}d.m(32,290,r`\v{B}`,P,30);d.a(1,1).dm(41,410,536,410,'L');
 var a=[180,281],b=[400,281],c=[400,110],e=[180,110];d.a(1,3).l([a[0],a[1],b[0],b[1],c[0],c[1],e[0],e[1],a[0],a[1]],B,3.6).m(166,298,'a',B,27).m(416,298,'b',B,27).m(418,108,'c',B,27).m(162,108,'d',B,27).dm(180,84,400,84,'h');d.t(500,130,'outside: B = 0|வெளியே: B = 0','M',18);
 if(f.i===1){d.hl([b[0],b[1],c[0],c[1]],2,2,2,3,'#f9b9b0',16).hl([a[0],a[1],e[0],e[1]],2,2,2,3,'#f9b9b0',16).hl([c[0],c[1],e[0],e[1]],2,3,2,4,'#f9b9b0',16).hl([a[0],a[1],b[0],b[1]],2,4,3,0,'#8fd9b5',18);d.a(2,2).m(424,164,'0',R,28).m(156,164,'0',R,28).a(2,3).m(290,140,'0',R,28).a(2,4).m(290,314,'Bh',G,30)}
 if(f.i===2)d.a(3,4).chip(290,30,'B = μ_0nI',P,170)}});

FM.q('u03-q13',{t:['Force between two parallel currents','இரு இணைக் கடத்திகளுக்கிடையே விசை'],q:['Derive the expression for the force between two parallel, current-carrying conductors.','மின்னோட்டம் பாயும் இரு இணைக் கடத்திகளுக்கு இடையே உருவாகும் விசைக்கான கோவையைத் தருவி.'],c:{'I_1':R,'I_2':B,'B_1':R,'B_2':B},
s:r`# Field of conductor A | A கடத்தியின் காந்தப்புலம்
~ At B, the field of A points into the page. | B இல் A இன் புலம் தாளின் உள்நோக்கி உள்ளது.
Two long parallel conductors A and B are at a distance $r$ in air. Currents $I_1$ and $I_2$ flow in the same direction. | A, B என்ற நீண்ட இணைக் கடத்திகள் காற்றில் $r$ தொலைவில் உள்ளன. $I_1$, $I_2$ மின்னோட்டங்கள் ஒரே திசையில் பாய்கின்றன.
Field at B due to the current in A: | A இன் மின்னோட்டத்தால் B இல் காந்தப்புலம்:
= \v{B}_1 = ⟨μ_0I_1¦2πr⟩(-\h{i}) = -⟨μ_0I_1¦2πr⟩\h{i}
# Force on conductor B | B கடத்தி மீதான விசை
Lorentz force on a small element $dl$ of B: | B இன் $dl$ நீளச் சிறு கூறு உணரும் லாரன்ஸ் விசை:
= d\v{F} = (I_2d\v{l} × \v{B}_1) = -I_2dl⟨μ_0I_1¦2πr⟩(\h{k} × \h{i})
= d\v{F} = -⟨μ_0I_1I_2dl¦2πr⟩\h{j}
So B is pulled towards A. Force per unit length on B: | எனவே B ஆனது A ஐ நோக்கி ஈர்க்கப்படுகிறது. B இன் ஓரலகு நீளத்தின் மீதான விசை:
= ⟨\v{F}¦l⟩ = -⟨μ_0I_1I_2¦2πr⟩\h{j} #1
# Force on conductor A | A கடத்தி மீதான விசை
~ At A, the field of B comes out of the page. | A இல் B இன் புலம் தாளிலிருந்து வெளிநோக்கி உள்ளது.
Field at A due to the current in B: | B இன் மின்னோட்டத்தால் A இல் காந்தப்புலம்:
= \v{B}_2 = ⟨μ_0I_2¦2πr⟩\h{i}
In the same way, the force per unit length on A is | இதேபோல், A இன் ஓரலகு நீளத்தின் மீதான விசை
= ⟨\v{F}¦l⟩ = ⟨μ_0I_1I_2¦2πr⟩\h{j} #2
So A is pulled towards B. | எனவே A ஆனது B ஐ நோக்கி ஈர்க்கப்படுகிறது.
# Result | முடிவு
~ Same direction: attract. Opposite directions: repel. | ஒரே திசை: ஈர்ப்பு. எதிரெதிர்த் திசை: விலக்கு.
Two parallel conductors attract each other when the currents are in the same direction. | மின்னோட்டங்கள் ஒரே திசையில் பாய்ந்தால் இரு இணைக் கடத்திகளும் ஒன்றையொன்று ஈர்க்கும்.
They repel each other when the currents are in opposite directions. | மின்னோட்டங்கள் எதிரெதிர்த் திசைகளில் பாய்ந்தால் அவை ஒன்றையொன்று விலக்கும்.
! ⟨F¦l⟩ = ⟨μ_0I_1I_2¦2πr⟩`,
d:function(d,f){
 d.s(1,3,function(){var a=180,b=400;d.a(1).l([a,450,a,40],R,6).l([b,450,b,40],B,6).fl([a,450,a,40],48,'#fff').fl([b,450,b,40],48,'#fff').hd(a,96,-90,R,18).hd(b,96,-90,B,18).m(a-32,102,'I_1',R,30).m(b+34,102,'I_2',B,30).m(a,30,'A').m(b,30,'B').dm(a,424,b,424,'r');
  d.a(1,2).z(3);[[b,170],[b,330]].forEach(function(q){d.fld(q[0]+30,q[1],'x',R,13)});d.m(b+74,182,r`\v{B}_1`,R,29);d.a(2,1).r(b-6,226,12,48,O).m(b+34,262,'dl',O,27);d.a(2,3).v(b-10,250,b-104,250,G,7).m(b-62,228,r`\v{F}`,G,32);
  d.a(3,1);[[a,170],[a,330]].forEach(function(q){d.fld(q[0]-30,q[1],'.',B,13)});d.m(a-74,182,r`\v{B}_2`,B,29);d.a(3,3).v(a+10,250,a+104,250,G,7).m(a+58,228,r`\v{F}`,G,32)});
 d.s(4,function(){var w=6*S(f.c*2.4);[[1,95,1],[2,385,-1]].forEach(function(q){var x=q[1],k=q[2],m=k*w*.8+k*4;d.a(4,q[0]).l([x+m,400,x+m,90],R,6).l([x+100-m,400,x+100-m,90],B,6).hd(x+m,150,-90,R,18).hd(x+100-m,150,k>0?-90:90,B,18);if(k>0)d.v(x+12+m,250,x+42+m,250,G,6,{full:1}).v(x+88-m,250,x+58-m,250,G,6,{full:1});else d.v(x-10+m,250,x-52+m,250,G,6,{full:1}).v(x+110-m,250,x+152-m,250,G,6,{full:1});d.t(x+50,446,k>0?'attract|ஈர்ப்பு':'repel|விலக்கு','K',24)})})}});

FM.q('u03-q14',{t:['Magnetic Lorentz force','காந்தவியல் லாரன்ஸ் விசை'],q:['Give an account of magnetic Lorentz force.','காந்தவியல் லாரன்ஸ் விசையைப் பற்றிக் குறிப்பு வரைக.'],c:{F:O,B:P,v:G},
s:r`# Force on a moving charge | இயங்கும் மின்துகள் மீதான விசை
~ The force is perpendicular to both $\v{v}$ and $\v{B}$. | விசை $\v{v}$, $\v{B}$ இரண்டுக்கும் செங்குத்து.
When a charge $q$ moves with velocity $\v{v}$ in a magnetic field $\v{B}$, it experiences a force. This is the magnetic Lorentz force. | $q$ மின்துகள் $\v{v}$ திசைவேகத்தில் காந்தப்புலம் $\v{B}$ இல் இயங்கும்போது ஒரு விசையை உணரும். இது காந்தவியல் லாரன்ஸ் விசை.
= \v{F}_m = q(\v{v} × \v{B})
Its magnitude is | இதன் எண்மதிப்பு
! F_m = qvBsinθ
# What the force depends on | விசை சார்ந்துள்ள காரணிகள்
$F_m$ is directly proportional to the magnetic field $B$, the velocity $v$ and the charge $q$. | $F_m$ ஆனது காந்தப்புலம் $B$, திசைவேகம் $v$, மின்னூட்டம் $q$ ஆகியவற்றுக்கு நேர்த்தகவில் உள்ளது.
$F_m$ is directly proportional to sin $θ$, the sine of the angle between $\v{v}$ and $\v{B}$. | $F_m$ ஆனது $\v{v}$, $\v{B}$ க்கு இடையே உள்ள கோணத்தின் sin $θ$ க்கு நேர்த்தகவில் உள்ளது.
The force on a negative charge is opposite to that on a positive charge. | எதிர் மின்துகள் மீதான விசை, நேர் மின்துகள் மீதான விசைக்கு எதிர்த்திசையில் அமையும்.
# Special cases | சிறப்பு நேர்வுகள்
~ Watch the angle change. | கோணம் மாறுவதைக் கவனிக்க.
If the charge moves along the field ($θ$ = 0° or 180°), the force is zero. | மின்துகள் புலத்தின் திசையில் இயங்கினால் ($θ$ = 0° அல்லது 180°) விசை சுழி.
If the charge moves perpendicular to the field ($θ$ = 90°), the force is maximum: $F$ = $qvB$. | மின்துகள் புலத்துக்குச் செங்குத்தாக இயங்கினால் ($θ$ = 90°) விசை பெருமம்: $F$ = $qvB$.
If the charge is at rest, there is no force. | மின்துகள் ஓய்வில் இருந்தால் விசை இல்லை.
# Work done is zero | செய்யப்படும் வேலை சுழி
The force is always perpendicular to the velocity. So it changes only the direction, not the speed. | விசை எப்போதும் திசைவேகத்துக்குச் செங்குத்து. எனவே அது திசையை மட்டுமே மாற்றும்; வேகத்தை மாற்றாது.
Hence the magnetic Lorentz force does no work, and the kinetic energy of the charge does not change. | எனவே காந்தவியல் லாரன்ஸ் விசை வேலை செய்யாது; மின்துகளின் இயக்க ஆற்றல் மாறாது.
# Definition of tesla | டெஸ்லா வரையறை
One tesla is the field in which a unit charge moving perpendicular to it with unit velocity experiences a unit force. | ஓரலகு மின்துகள், புலத்துக்குச் செங்குத்தாக ஓரலகு திசைவேகத்தில் இயங்கி ஓரலகு விசையை உணர்ந்தால், அப்புலத்தின் வலிமை ஒரு டெஸ்லா.
= 1 "T" = ⟨1 "N"¦1 "A" . 1 "m"⟩ = 1 "N A^{-1} m^{-1}"`,
d:function(d,f){
 d.s(1,2,function(){var x=250,y=300;d.a(1).path('M60,300 L230,400 L540,330 L380,238 Z','M',1.6,{f:'#eef2f8'});d.q(x,y,'+',20).m(x-34,y+30,'q',R,30);d.a(1,1).v(x+20,y+4,x+190,y+44,G,6).m(x+218,y+56,r`\v{v}`,G,32).v(x+18,y-8,x+140,y-54,P,6).m(x+166,y-54,r`\v{B}`,P,32).arc(x,y,70,-12,20,'K',3).m(x+96,y+4,'θ');d.a(1,2).v(x,y-22,x,y-200,O,7).m(x+44,y-180,r`\v{F}_m`,O,34);if(f.i===1)d.a(2,3).z(3).q(470,150,'-',18).v(470,170,470,250,O,6).m(504,240,r`\v{F}_m`,O,28)});
 d.s(3,function(){var th=90*d.p(3,2,.2,1.8),x=200,y=280,F=130*S(th*D);d.a(3);hl(d,120,420,5,40,540);d.m(520,100,r`\v{B}`,P,30);d.v(x,y,x+170*C(th*D),y-170*S(th*D),G,6,{full:1}).m(x+196*C(th*D)+4,y-196*S(th*D)+8,r`\v{v}`,G,32).q(x,y,'+',20);if(th>6)d.arc(x,y,56,0,th,'K').m(x+66,y-34,'θ');d.chip(300,455,th<4?'θ = 0°, F = 0':th>86?'θ = 90°, F = qvB':'θ = '+Math.round(th)+'°',O,220);if(F>8)d.fld(x-60,y-60,'x',O,8+F/13).m(x-108,y-54,r`\v{F}`,O,30)});
 d.s(4,5,function(){var t=f.c*1.3,x=290,y=230,q=[x+130*C(t),y+130*S(t)];d.a(4);cross(d,70,50,8,6,63,72,'.','#9aa9bf');d.path('M160,230 a130,130 0 1 1 260,0 a130,130 0 1 1 -260,0',B,2.6,{d:1}).v(q[0],q[1],x+42*C(t),y+42*S(t),O,6,{full:1}).v(q[0],q[1],q[0]-S(t)*92,q[1]+C(t)*92,G,6,{full:1}).q(q[0],q[1],'+',19).m(q[0]-S(t)*116,q[1]+C(t)*116+8,r`\v{v}`,G,30).m(x+20*C(t),y+20*S(t)+8,r`\v{F}`,O,30)})}});

FM.q('u03-q15',{t:['Soft and hard ferromagnetic materials','மென், வன் ஃபெர்ரோ காந்தப் பொருள்கள்'],q:['Compare the properties of soft and hard ferromagnetic materials.','மென் மற்றும் வன் ஃபெர்ரோ காந்தப் பொருள்களின் பண்புகளை ஒப்பிடுக.'],c:{},
s:r`# Hysteresis loops | காந்தத் தயக்கக் கண்ணிகள்
~ Thin loop: soft material. Fat loop: hard material. | மெல்லிய கண்ணி: மென் பொருள். தடித்த கண்ணி: வன் பொருள்.
Ferromagnetic materials are of two types, based on the shape and size of the hysteresis loop. | காந்தத் தயக்கக் கண்ணியின் வடிவம், அளவு ஆகியவற்றின் அடிப்படையில் ஃபெர்ரோ காந்தப் பொருள்கள் இரு வகைப்படும்.
Soft materials have a small loop area. Hard materials have a large loop area. | மென் பொருள்களின் கண்ணிப் பரப்பு சிறியது. வன் பொருள்களின் கண்ணிப் பரப்பு பெரியது.
# When the external field is removed | புறக்காந்தப்புலத்தை நீக்கும்போது
~ Soft material loses its magnetism. Hard material keeps it. | மென் பொருள் காந்தத்தன்மையை இழக்கும். வன் பொருள் தக்கவைக்கும்.
Soft: the magnetisation disappears. | மென் பொருள்: காந்தத்தன்மை மறைந்துவிடும்.
Hard: the magnetisation stays. | வன் பொருள்: காந்தத்தன்மை மறையாது.
# Retentivity, coercivity and loss | காந்தத்தேக்குத்திறன், காந்தநீக்குத்திறன், இழப்பு
~ Height at $H$ = 0: retentivity. Width at $B$ = 0: coercivity. | $H$ = 0 இல் உயரம் காந்தத்தேக்குத்திறன். $B$ = 0 இல் அகலம் காந்தநீக்குத்திறன்.
**Retentivity:** low in soft, high in hard materials. | **காந்தத்தேக்குத்திறன்:** மென் பொருளில் குறைவு; வன் பொருளில் அதிகம்.
**Coercivity:** low in soft, high in hard materials. | **காந்தநீக்குத்திறன்:** மென் பொருளில் குறைவு; வன் பொருளில் அதிகம்.
**Hysteresis loss:** less in soft, more in hard materials. | **தயக்க இழப்பு:** மென் பொருளில் குறைவு; வன் பொருளில் அதிகம்.
**Susceptibility and permeability:** high in soft, low in hard materials. | **காந்த ஏற்புத்திறன், உட்புகுதிறன்:** மென் பொருளில் அதிகம்; வன் பொருளில் குறைவு.
# Uses and examples | பயன்களும் எடுத்துக்காட்டுகளும்
**Soft:** solenoid core, transformer core and electromagnets. Examples: soft iron, mumetal, stalloy. | **மென்:** வரிச்சுருள் உள்ளகம், மின்மாற்றி உள்ளகம், மின்காந்தங்கள். எ.கா: தேனிரும்பு, மியூமெட்டல், ஸ்டெல்லாய்.
**Hard:** permanent magnets. Examples: carbon steel, alnico, lodestone. | **வன்:** நிலையான காந்தங்கள். எ.கா: கார்பன் எஃகு, ஆல்நிக்கோ, காந்தக்கல் (Lodestone).`,
d:function(d,f){
 function loop(x,y,w,c,fl){/* upper and lower branches of a loop */var A=[],i,H=110,V=130;for(i=0;i<=40;i++){var h=1-i/20;A.push([h*H,-V*Math.tanh((h*2.2+w))/Math.tanh(2.2+w)])}for(i=0;i<=40;i++){var g=-1+i/20;A.push([g*H,-V*Math.tanh((g*2.2-w))/Math.tanh(2.2+w)])}return 'M'+A.map(function(q){return (x+q[0]).toFixed(1)+','+(y+q[1]).toFixed(1)}).join(' L')+' Z'}
 d.s(1,3,function(){d.a(1);[[150,.32,B,'soft|மென்','lb'],[430,1.35,R,'hard|வன்','lr']].forEach(function(q,i){var x=q[0],y=230;d.a(1).v(x-130,y,x+134,y,'K',2.4).v(x,y+158,x,y-160,'K',2.4).m(x+126,y+28,'H','K',24).m(x+20,y-146,'B','K',24).a(1,1,i*.9,1.4).path(loop(x,y,q[1],q[2]),q[2],4,{f:q[4],op:.9}).a(1,1,i*.9).t(x,430,q[3],q[2],27);
   var rb=130*Math.tanh(q[1])/Math.tanh(2.2+q[1]),rc=110*q[1]/2.2;d.a(3,1).z(3,2).l([x,y,x,y-rb],G,8).a(3,2).z(3,3).l([x,y,x-rc,y],O,8).a(3,3).z(3,4).path(loop(x,y,q[1]),q[2],4,{f:q[2],op:.35});
   if(f.i===1){d.a(2,1+i).c(x,y-rb,9,G);d.t(x,40,i?'stays magnetic|காந்தமாகவே இருக்கும்':'magnetism goes|காந்தத்தன்மை மறையும்',q[2],19)}});
  d.a(3,1).z(3,2).t(290,40,'retentivity|காந்தத்தேக்குத்திறன்',G,23).a(3,2).z(3,3).t(290,40,'coercivity|காந்தநீக்குத்திறன்',O,23).a(3,3).z(3,4).t(290,40,'loop area = energy lost|கண்ணியின் பரப்பு = இழக்கும் ஆற்றல்',P,23)});
 d.s(4,function(){d.a(4,1).l([60,90,60,330,180,330],'M',18,{op:.7}).l([60,90,180,90],'M',18,{op:.7}).l([180,90,180,330],'M',18,{op:.7}).coil(48,130,48,300,6,'cu',5,12).coil(192,300,192,130,6,'cu',5,12).t(120,390,'transformer core|மின்மாற்றி உள்ளகம்',B,20);d.a(4,2).mag(430,210,210,62,'NS').t(430,390,'permanent magnet|நிலையான காந்தம்',R,20)})}});

FM.q('u03-q16',{t:['Force on a current-carrying conductor','மின்னோட்டம் பாயும் கடத்தி மீதான விசை'],q:['Derive the expression for the force on a current-carrying conductor in a magnetic field.','காந்தப்புலத்தில் வைக்கப்பட்டுள்ள மின்னோட்டம் பாயும் கடத்தியின் மீது செயல்படும் விசைக்கான கோவையை வருவி.'],c:{I:B,F:O,B:P},
s:r`# Force on one electron | ஓர் எலக்ட்ரான் மீதான விசை
~ The force on the wire is the sum of the forces on its electrons. | கம்பியின் மீதான விசை = அதன் எலக்ட்ரான்கள் மீதான விசைகளின் கூடுதல்.
A conductor of area of cross section $A$ carries a current $I$ in a magnetic field $\v{B}$. Take a small segment of length $dl$. | $A$ குறுக்குவெட்டுப் பரப்புள்ள கடத்தியில் $I$ மின்னோட்டம் பாய்கிறது. அது காந்தப்புலம் $\v{B}$ இல் உள்ளது. $dl$ நீளச் சிறு பகுதியைக் கருதுக.
The electrons move opposite to the current with drift velocity $\v{v}_d$. | எலக்ட்ரான்கள் மின்னோட்டத்துக்கு எதிர்த்திசையில் $\v{v}_d$ இழுப்புத் திசைவேகத்தில் இயங்குகின்றன.
Force on one electron: | ஓர் எலக்ட்ரான் மீதான விசை:
= \v{F} = -e(\v{v}_d × \v{B})
# Force on the segment | சிறு பகுதி மீதான விசை
~ $n$ is the number of free electrons per unit volume. | $n$ என்பது ஓரலகு பருமனில் உள்ள கட்டுறா எலக்ட்ரான்களின் எண்ணிக்கை.
Volume of the segment is $Adl$. It has $nAdl$ electrons. | சிறு பகுதியின் பருமன் $Adl$. அதில் உள்ள எலக்ட்ரான்கள் $nAdl$.
= d\v{F} = -enAdl(\v{v}_d × \v{B}) #1
The current is $I$ = $neAv_d$. As a vector, $Id\v{l}$ = $-enA dl \v{v}_d$. | மின்னோட்டம் $I$ = $neAv_d$. வெக்டர் வடிவில் $Id\v{l}$ = $-enA dl \v{v}_d$.
= d\v{F} = (Id\v{l} × \v{B}) #2
# Force on the whole conductor | முழுக் கடத்தி மீதான விசை
For a straight conductor of length $l$ in a uniform field, | சீரான காந்தப்புலத்தில் உள்ள $l$ நீள நேர்க்கடத்திக்கு,
= \v{F}_{total} = (I\v{l} × \v{B})
! F_{total} = BIlsinθ
# Special cases | சிறப்பு நேர்வுகள்
~ Watch the conductor turn in the field. | புலத்தில் கடத்தி திரும்புவதைக் கவனிக்க.
Conductor along the field ($θ$ = 0°): the force is zero. | கடத்தி புலத்தின் திசையில் ($θ$ = 0°): விசை சுழி.
Conductor perpendicular to the field ($θ$ = 90°): the force is maximum, $F$ = $BIl$. | கடத்தி புலத்துக்குச் செங்குத்தாக ($θ$ = 90°): விசை பெருமம், $F$ = $BIl$.
# Fleming’s left hand rule | பிளெமிங்கின் இடக்கை விதி
~ Fore finger: field. Middle finger: current. Thumb: force. | ஆள்காட்டி விரல்: புலம். நடுவிரல்: மின்னோட்டம். பெருவிரல்: விசை.
Stretch the fore finger, middle finger and thumb of the left hand perpendicular to each other. If the fore finger shows the field and the middle finger shows the current, the thumb shows the force. | இடக்கையின் ஆள்காட்டி விரல், நடுவிரல், பெருவிரல் ஆகியவற்றை ஒன்றுக்கொன்று செங்குத்தாக நீட்டுக. ஆள்காட்டி விரல் காந்தப்புலத்தையும், நடுவிரல் மின்னோட்டத்தையும் காட்டினால், பெருவிரல் விசையைக் காட்டும்.`,
d:function(d,f){
 d.s(1,3,function(){var y=250,i;d.a(1);cross(d,60,70,8,2,66,80,'x','#b49be6');cross(d,60,350,8,2,66,80,'x','#b49be6');d.m(552,60,r`\v{B}`,P,30).r(50,y-34,480,68,'lo',O,3,8).fld(108,y,'x','#b49be6',7);d.v(90,y+62,190,y+62,B,5).m(214,y+72,'I',B,30);
  d.a(1,1).r(230,y-34,120,68,'#f8d39a',O,3).dm(230,y+66,350,y+66,'dl').m(500,y+9,'A','K',26);d.a(1,2);for(i=0;i<7;i++)for(var j=0;j<2;j++){var X=70+((440-((f.c*26+i*63+j*30)%440)));d.q(X,y-15+j*30,'-',10)}d.v(330,y-52,268,y-52,G,4.5).m(246,y-46,r`\v{v}_d`,G,25);
  d.a(1,3).z(3).v(290,y-36,290,y-130,O,6).m(322,y-110,r`\v{F}`,O,31);d.a(3,1);[120,205,290,375,460].forEach(function(x){d.v(x,y-36,x,y-130,O,5.5)});d.m(520,y-104,r`\v{F}`,O,31)});
 d.s(4,function(){var th=90*d.p(4,2,.2,1.8),x=290,y=250,L=150,F=S(th*D);d.a(4);hl(d,90,410,6,40,540,'#b49be6');d.m(552,80,r`\v{B}`,P,30).l([x-L*C(th*D),y+L*S(th*D),x+L*C(th*D),y-L*S(th*D)],O,13).fl([x-L*C(th*D),y+L*S(th*D),x+L*C(th*D),y-L*S(th*D)],50,B).m(x+(L+22)*C(th*D)+4,y-(L+22)*S(th*D)+8,'I',B,30);if(th>6)d.arc(x,y,60,0,th,'K').m(x+76,y-34,'θ');d.chip(290,452,th<4?'θ = 0°, F = 0':th>86?'θ = 90°, F = BIl':'θ = '+Math.round(th)+'°',O,220);if(F>.12)d.fld(x-74,y-70,'x',O,7+7*F).m(x-122,y-62,r`\v{F}`,O,30)});
 d.s(5,function(){var x=250,y=300;d.a(5,1).c(x,y,34,'#f0c9a4','#8a5a2b',3).path('M'+(x-26)+','+(y+22)+' q-60,60 -110,90 l50,50 q70,-40 100,-108',"#8a5a2b",3,{f:'#f0c9a4'}).l([x,y-20,x-6,y-170],'#8a5a2b',30).l([x,y-20,x-6,y-170],'#f0c9a4',24).l([x+20,y-8,x+200,y-60],'#8a5a2b',28).l([x+20,y-8,x+200,y-60],'#f0c9a4',22).l([x+16,y+16,x+140,y+110],'#8a5a2b',28).l([x+16,y+16,x+140,y+110],'#f0c9a4',22);
  d.a(5,1,1).v(x-6,y-186,x-8,y-260,O,6).t(x+70,y-240,'force|விசை',O,24).a(5,1,.4).v(x+216,y-64,x+286,y-84,P,6).t(x+250,y-114,'field|காந்தப்புலம்',P,24).a(5,1,.7).v(x+154,y+120,x+216,y+166,B,6).t(x+240,y+140,'current|மின்னோட்டம்',B,24)})}});

FM.q('u03-q17',{t:['Moving coil galvanometer','இயங்கு சுருள் கால்வனோமீட்டர்'],q:['Explain the principle and working of a moving coil galvanometer.','இயங்கு சுருள் கால்வனோமீட்டர் ஒன்றின் தத்துவம் மற்றும் இயங்கும் முறையை விளக்கவும்.'],c:{I:B,θ:O},
s:r`# Principle | தத்துவம்
~ It is used to detect the flow of current in a circuit. | இது மின்சுற்றில் மின்னோட்டத்தைக் கண்டறியும் கருவி.
When a current-carrying loop is placed in a uniform magnetic field, it experiences a torque. | மின்னோட்டம் பாயும் வளையத்தைச் சீரான காந்தப்புலத்தில் வைக்கும்போது அது திருப்புவிசையை உணரும்.
# Construction | அமைப்பு
~ The curved poles give a radial field. | வளைந்த முனைகள் ஆரவகைக் காந்தப்புலத்தைத் தரும்.
A rectangular coil PQRS of thin insulated copper wire has many turns. It is hung freely between the curved poles of a horse-shoe magnet, with a soft iron cylinder inside it. | மெல்லிய காப்பிடப்பட்ட தாமிரக் கம்பியாலான PQRS என்ற செவ்வகச் சுருள் பல சுற்றுகளைக் கொண்டது. அது குதிரைலாட காந்தத்தின் வளைந்த முனைகளுக்கு நடுவே தடையின்றித் தொங்கவிடப்பட்டுள்ளது. அதன் உள்ளே தேனிரும்பு உருளை உள்ளது.
The upper end hangs from a phosphor bronze strip and the lower end is joined to a phosphor bronze hair spring. A small plane mirror, with a lamp and scale, shows the deflection. | மேல்முனை பாஸ்பர் வெண்கல இழையாலும், கீழ்முனை பாஸ்பர் வெண்கலச் சுருள்வில்லாலும் இணைக்கப்பட்டுள்ளன. சிறிய சமதள ஆடி, விளக்கு – அளவுகோல் அமைப்பால் விலக்கம் அளவிடப்படுகிறது.
# Deflecting torque | விலக்கு திருப்புவிசை
~ PQ = RS = $l$ and QR = SP = $b$. | PQ = RS = $l$; QR = SP = $b$.
In the radial field, QR and SP are always parallel to $\v{B}$, so there is no force on them. PQ and RS are always perpendicular to $\v{B}$. | ஆரவகைப் புலத்தில் QR, SP எப்போதும் $\v{B}$ க்கு இணை; அவற்றின் மீது விசை இல்லை. PQ, RS எப்போதும் $\v{B}$ க்குச் செங்குத்து.
= τ = bF = bBIl = (lb)BI = ABI
For a coil of $N$ turns: | $N$ சுற்றுகள் கொண்ட சுருளுக்கு:
= τ = NABI #1
# Restoring torque | மீட்சி திருப்புவிசை
The coil twists the strip. The strip gives a restoring torque proportional to the angle of twist $θ$. | சுருள் இழையை முறுக்குகிறது. இழையில் உருவாகும் மீட்சி திருப்புவிசை, முறுக்குக் கோணம் $θ$ க்கு நேர்த்தகவில் இருக்கும்.
= τ = Kθ #2
$K$ is the restoring couple per unit twist. | $K$ என்பது ஓரலகு முறுக்கத்துக்கான மீட்சி இரட்டை.
# At equilibrium | சமநிலையில்
Deflecting torque = restoring torque | விலக்கு திருப்புவிசை = மீட்சி திருப்புவிசை
= NABI = Kθ
! I = ⟨K¦NAB⟩θ = Gθ
$G$ = $⟨K¦NAB⟩$ is the galvanometer constant. So the current is directly proportional to the deflection. | $G$ = $⟨K¦NAB⟩$ என்பது கால்வனோமீட்டர் மாறிலி. எனவே மின்னோட்டம் விலகலுக்கு நேர்த்தகவில் உள்ளது.`,
d:function(d,f){var x=290,y=270,a=f.i<2?0:34*d.p(3,2,.2,2.4),i;
 d.a(1).path('M70,150 H200 a130,130 0 0 0 0,240 H70 Z',R,3.4,{f:'lr'}).path('M510,150 H380 a130,130 0 0 1 0,240 H510 Z',B,3.4,{f:'lb'}).m(110,282,'N',R,40).m(470,282,'S',B,40);
 d.a(2,1);[-24,-8,8,24].forEach(function(t){d.l([x-118*C(t*D),y+118*S(t*D),x-64*C(t*D),y+64*S(t*D)],P,2.6).hd(x-88*C(t*D),y+88*S(t*D),-t,P,9).l([x+64*C(t*D),y+64*S(t*D),x+118*C(t*D),y+118*S(t*D)],P,2.6).hd(x+96*C(t*D),y+96*S(t*D),t,P,9)});d.c(x,y,56,'#cfd6e0','K',3).t(x,y+40,'soft iron|தேனிரும்பு','K',15);
 d.a(1);d.x('<g transform="rotate('+a+' '+x+' '+y+')">');d.l([x-82,y-10,x+82,y-10],'cu',5).l([x-82,y+10,x+82,y+10],'cu',5).c(x-82,y,15,'#f6dfc4','cu',4).c(x+82,y,15,'#f6dfc4','cu',4);if(f.i!==1){d.a(1,1).t(x+82,y+7,'×',B,24).c(x-82,y,5,B)}
 d.a(2,2).l([x,y,x,96],'K',4);d.x('</g>');
 d.a(2,2).path('M190,86 A220,220 0 0 1 390,86','K',3);for(i=-20;i<=20;i+=5){var t=(i-90)*D,q=[x+216*C(t),y+4+216*S(t)*.9];d.l([q[0],q[1]+4,q[0],q[1]-8],'K',2)}d.t(290,34,'scale|அளவுகோல்','M',18);
 d.a(3,2);var ca=C(a*D),sa=S(a*D);if(f.i>1){d.v(x-82*ca,y-82*sa-16,x-82*ca,y-82*sa-84,O,6).v(x+82*ca,y+82*sa+16,x+82*ca,y+82*sa+84,O,6).m(x-82*ca-26,y-82*sa-66,r`\v{F}`,O,28).m(x+82*ca+28,y+82*sa+80,r`\v{F}`,O,28)}
 d.a(4,1).z(9).path('M'+(x+44)+',420 a50,50 0 0 0 -88,0',G,4).hd(x-44,420,130,G,14).t(x,462,'spring pulls back|சுருள்வில் பின்னிழுக்கிறது',G,18)}});
})();
