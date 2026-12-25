(function(){var r=String.raw,R='#c2261b',B='#1d4ed8',G='#0a7050',O='#c2620a',P='#7c3aed',Y='#e39a00',S=Math.sin,C=Math.cos,D=Math.PI/180,PI=Math.PI;
function ray(d,p,c,w,o){o=o||{};var i,n=p.length/2,g=o.g===undefined?1:o.g,L=[],T=0,q=[p[0],p[1]];for(i=1;i<n;i++){L[i]=Math.hypot(p[2*i]-p[2*i-2],p[2*i+1]-p[2*i-1]);T+=L[i]}var left=T*g;for(i=1;i<n&&left>0;i++){var k=Math.min(1,left/L[i]);q.push(p[2*i-2]+(p[2*i]-p[2*i-2])*k,p[2*i-1]+(p[2*i+1]-p[2*i-1])*k);left-=L[i]}if(q.length>3)d.l(q,c||Y,w||4,o.d?{d:1}:undefined);left=T*g;
 for(i=1;i<n;i++){if(left>L[i]*.6&&!o.n)d.hd(p[2*i-2]+(p[2*i]-p[2*i-2])*.56,p[2*i-1]+(p[2*i+1]-p[2*i-1])*.56,Math.atan2(p[2*i+1]-p[2*i-1],p[2*i]-p[2*i-2])/D,c||Y,o.z||14);left-=L[i]}}
function tri(d,p,c,f){d.path('M'+p[0]+','+p[1]+' L'+p[2]+','+p[3]+' L'+p[4]+','+p[5]+' Z',c,3,{f:f})}
function lens(d,x,y,h,b){d.path('M'+x+','+(y-h)+' Q'+(x+b)+','+y+' '+x+','+(y+h)+' Q'+(x-b)+','+y+' '+x+','+(y-h)+' Z',B,3,{f:'rgba(125,175,240,.35)'})}
function eye(d,x,y){d.path('M'+(x-20)+','+y+' q20,-20 40,0 q-20,20 -40,0 Z','K',3,{f:'#fff'}).c(x+5,y,7,'#26344c')}
function lamp(d,x,y){d.c(x,y,11,'#ffd23f',Y,3);for(var k=0;k<8;k++)d.l([x+16*C(k*45*D),y+16*S(k*45*D),x+23*C(k*45*D),y+23*S(k*45*D)],Y,3)}
/* bright and dark bands on a screen seen from the front: fn(u) 0..1, u along the height */
function bands(d,x,y,w,h,fn,c,n){n=n||90;d.r(x,y,w,h,'#0b1220');for(var i=0;i<n;i++){var v=fn((i+.5)/n*2-1);if(v>.03)d.x('<rect x="'+x+'" y="'+(y+i*h/n).toFixed(1)+'" width="'+w+'" height="'+(h/n+.5).toFixed(1)+'" fill="'+(c||'#ffd84d')+'" opacity="'+(v*d.op).toFixed(2)+'"/>')}}

FM.q('u07-q1',{t:['Law of reflection: Huygens’ principle','எதிரொளிப்பு விதிகள்: ஹைகென்ஸ் தத்துவம்'],q:['Prove law of reflection using Huygens’ principle.','ஹைகென்ஸ் தத்துவத்தின் அடிப்படையில் எதிரொளிப்பு விதிகளை நிரூபி.'],c:{i:B,r:R},
s:r`# Incident wavefront | படும் அலைமுகப்பு
~ A touches the mirror first. B has still to travel BB′. | முதலில் A ஆடியைத் தொடுகிறது. B இன்னும் BB′ தொலைவு செல்ல வேண்டும்.
A parallel beam of light falls on a plane mirror XY. AB is the incident wavefront. It is perpendicular to the incident rays L and M. | இணை ஒளிக்கற்றை XY என்ற சமதள ஆடியின் மீது விழுகிறது. AB படும் அலைமுகப்பு. அது படுகதிர்கள் L, M க்குச் செங்குத்து.
# Reflected wavefront | எதிரொளிப்பு அலைமுகப்பு
~ Both points travel the same distance in the same time. | இரு புள்ளிகளும் ஒரே நேரத்தில் சம தொலைவைக் கடக்கின்றன.
When B touches the mirror at B′, A would have reached A′. So A′B′ is the reflected wavefront. | B ஆனது B′ இல் ஆடியைத் தொடும்போது, A ஆனது A′ ஐ அடைகிறது. எனவே A′B′ எதிரொளிப்பு அலைமுகப்பு.
Reflection happens in the same medium, so the speed is the same. The times taken are also the same. | எதிரொளிப்பு ஒரே ஊடகத்தில் நடைபெறுவதால் வேகம் மாறாது. எடுத்துக்கொள்ளும் நேரமும் சமம்.
= "AA′" = "BB′"
# First law | முதல் விதி
The incident rays, the reflected rays and the normal are in the same plane. | படுகதிர்கள், எதிரொளிப்புக் கதிர்கள், செங்குத்துக்கோடு அனைத்தும் ஒரே தளத்தில் உள்ளன.
# The angles | கோணங்கள்
Angle of incidence: | படுகோணம்:
= i = "∠NAL" = 90° - "∠NAB" = "∠BAB′"
Angle of reflection: | எதிரொளிப்புக் கோணம்:
= r = "∠N′B′M′" = 90° - "∠N′B′A′" = "∠A′B′A"
# Two congruent triangles | இரு சர்வசம முக்கோணங்கள்
~ The two shaded triangles are equal. | நிழலிட்ட இரு முக்கோணங்களும் சமம்.
In the right angled triangles ABB′ and B′A′A: | செங்கோண முக்கோணங்கள் ABB′, B′A′A இல்:
∠B = ∠A′ = 90°, AA′ = BB′ and the side AB′ is common. So the triangles are congruent. | ∠B = ∠A′ = 90°, AA′ = BB′, பக்கம் AB′ பொதுவானது. எனவே அவை சர்வசம முக்கோணங்கள்.
= "∠BAB′" = "∠A′B′A"
! i = r
The angle of incidence is equal to the angle of reflection. Hence the laws of reflection are proved. | படுகோணம் எதிரொளிப்புக் கோணத்துக்குச் சமம். எனவே எதிரொளிப்பு விதிகள் நிரூபிக்கப்பட்டன.`,
d:function(d,f){var y=330,A=[180,y],Bp=[420,y],a=32*D,sx=S(a),cy=C(a),L=240*sx,b=[Bp[0]-L*sx,y-L*cy],Ap=[A[0]+L*sx,y-L*cy],p=f.i===0?0:f.i===1?d.p(2,1,.4,3):1,i=f.i;
 if(i===4){d.a(5,1);tri(d,[A[0],y,b[0],b[1],Bp[0],y],B,'rgba(29,78,216,.16)');tri(d,[Bp[0],y,Ap[0],Ap[1],A[0],y],R,'rgba(194,38,27,.16)')}
 d.a(1);d.r(30,y,520,16,'#9fb0c8','K',2).m(40,y+44,'X','K',24).m(538,y+44,'Y','K',24);
 ray(d,[A[0]-170*sx,y-170*cy,A[0],y],Y,4);ray(d,[b[0]-150*sx,b[1]-150*cy,b[0],b[1]],Y,4);if(p<1&&p>0||i===0)d.l([b[0],b[1],Bp[0],y],'M',2,{d:1});if(p>0)ray(d,[b[0],b[1],b[0]+(Bp[0]-b[0])*p,b[1]+(y-b[1])*p],Y,4);
 d.a(1).l([A[0],y,b[0],b[1]],B,5).m(A[0]-6,y+44,'A','K',25).m(b[0]+4,b[1]-14,'B','K',25).m(Bp[0]+4,y+44,'B′','K',25).m(A[0]-170*sx-18,y-170*cy+8,'L','K',24).m(b[0]-150*sx-18,b[1]-150*cy+12,'M','K',24);
 if(p>0){d.a(2);d.arc(A[0],y,L*p,8,172,'#8fb4ea',2.4,{d:1});ray(d,[A[0],y,A[0]+L*sx*p,y-L*cy*p],R,4);if(p>=1)d.l([Ap[0],Ap[1],Bp[0],y],R,5).m(Ap[0]-10,Ap[1]-14,'A′','K',25)}
 if(i>=2){d.a(3);ray(d,[Ap[0],Ap[1],Ap[0]+130*sx,Ap[1]-130*cy],R,4);ray(d,[Bp[0],y,Bp[0]+150*sx,y-150*cy],R,4);d.m(Ap[0]+130*sx+14,Ap[1]-130*cy,'L′','K',24).m(Bp[0]+150*sx+12,y-150*cy-6,'M′','K',24).l([A[0],y,A[0],y-140],'K',2.2,{d:1}).l([Bp[0],y,Bp[0],y-140],'K',2.2,{d:1}).m(A[0]-16,y-130,'N','K',23).m(Bp[0]-18,y-130,'N′','K',23)}
 if(i>=3){d.a(4,1).arc(A[0],y,50,90,122,B,3.4).m(A[0]-22,y-64,'i',B,26).arc(A[0],y,64,0,32,B,3.4).m(A[0]+82,y-14,'i',B,26).a(4,3).arc(Bp[0],y,50,58,90,R,3.4).m(Bp[0]+28,y-60,'r',R,26).arc(Bp[0],y,64,148,180,R,3.4).m(Bp[0]-82,y-14,'r',R,26)}}});

FM.q('u07-q2',{t:['Law of refraction: Huygens’ principle','ஒளிவிலகல் விதிகள்: ஹைகென்ஸ் தத்துவம்'],q:['Prove law of refraction using Huygens’ principle.','ஹைகென்ஸ் தத்துவத்தின் அடிப்படையில் ஒளிவிலகல் விதிகளை நிரூபி.'],c:{i:B,r:R,'v_1':B,'v_2':R,'n_1':B,'n_2':R},
s:r`# Incident wavefront | படும் அலைமுகப்பு
~ Medium 1: rarer. Medium 2: denser. | ஊடகம் 1: அடர்குறை. ஊடகம் 2: அடர்மிகு.
A parallel beam of light falls on a refracting surface XY. The incident wavefront AB is in the rarer medium (1). It is perpendicular to the rays L and M. | இணை ஒளிக்கற்றை, ஒளிவிலகு பரப்பு XY மீது விழுகிறது. படும் அலைமுகப்பு AB அடர்குறை ஊடகம் (1) இல் உள்ளது. அது கதிர்கள் L, M க்குச் செங்குத்து.
# Refracted wavefront | விலகு அலைமுகப்பு
~ In the denser medium light is slower, so AA′ is shorter than BB′. | அடர்மிகு ஊடகத்தில் வேகம் குறைவு; எனவே AA′ < BB′.
When B touches the surface at B′, A would have reached A′ in the denser medium (2). A′B′ is the refracted wavefront. | B ஆனது B′ இல் பரப்பைத் தொடும்போது, A ஆனது அடர்மிகு ஊடகம் (2) இல் A′ ஐ அடைகிறது. A′B′ விலகு அலைமுகப்பு.
The speeds are $v_1$ and $v_2$ ($v_1$ > $v_2$). The time taken is the same. | வேகங்கள் $v_1$, $v_2$ ($v_1$ > $v_2$). எடுத்துக்கொள்ளும் நேரம் சமம்.
= t = ⟨"BB′"¦v_1⟩ = ⟨"AA′"¦v_2⟩ ⇒ ⟨"BB′"¦"AA′"⟩ = ⟨v_1¦v_2⟩
# First law | முதல் விதி
The incident rays, the refracted rays and the normal are in the same plane. | படுகதிர்கள், விலகுகதிர்கள், செங்குத்துக்கோடு அனைத்தும் ஒரே தளத்தில் உள்ளன.
# The angles | கோணங்கள்
Angle of incidence: | படுகோணம்:
= i = "∠NAL" = 90° - "∠NAB" = "∠BAB′"
Angle of refraction: | விலகுகோணம்:
= r = "∠N′B′M′" = 90° - "∠N′B′A′" = "∠A′B′A"
# Ratio of the sines | சைன் விகிதம்
~ AB′ is the common side of the two right angled triangles. | இரு செங்கோண முக்கோணங்களுக்கும் AB′ பொதுவான பக்கம்.
From the triangles ABB′ and AA′B′, | முக்கோணங்கள் ABB′, AA′B′ இலிருந்து,
= ⟨sin i¦sin r⟩ = ⟨"BB′"/"AB′"¦"AA′"/"AB′"⟩ = ⟨"BB′"¦"AA′"⟩ = ⟨v_1¦v_2⟩
# Law of refraction | ஒளிவிலகல் விதி
$c$ is the speed of light in vacuum. $⟨c¦v_1⟩$ = $n_1$ and $⟨c¦v_2⟩$ = $n_2$. | $c$ வெற்றிடத்தில் ஒளியின் வேகம். $⟨c¦v_1⟩$ = $n_1$, $⟨c¦v_2⟩$ = $n_2$.
= ⟨sin i¦sin r⟩ = ⟨c/v_2¦c/v_1⟩ = ⟨n_2¦n_1⟩
! n_1 sin i = n_2 sin r
Hence the laws of refraction are proved. | எனவே ஒளிவிலகல் விதிகள் நிரூபிக்கப்பட்டன.`,
d:function(d,f){var y=200,A=[170,y],Bp=[410,y],a=48*D,rr=Math.asin(S(a)/1.5),L=240*S(a),L2=L/1.5,b=[Bp[0]-L*S(a),y-L*C(a)],Ap=[A[0]+L2*S(rr),y+L2*C(rr)],i=f.i,p=i===0?0:i===1?d.p(2,1,.4,3):1;
 d.a(1);d.r(20,y,540,230,'rgba(125,175,240,.24)').l([20,y,560,y],B,3.4).m(34,y-12,'X','K',24).m(546,y-12,'Y','K',24).t(500,60,'medium (1)|ஊடகம் (1)',B,20).t(500,410,'medium (2)|ஊடகம் (2)',R,20);
 if(i===4){d.a(5,1);tri(d,[A[0],y,b[0],b[1],Bp[0],y],B,'rgba(29,78,216,.16)');tri(d,[Bp[0],y,Ap[0],Ap[1],A[0],y],R,'rgba(194,38,27,.16)')}
 d.a(1);ray(d,[A[0]-150*S(a),y-150*C(a),A[0],y],Y,4);ray(d,[b[0]-80*S(a),b[1]-80*C(a),b[0],b[1]],Y,4);if(p<1)d.l([b[0],b[1],Bp[0],y],'M',2,{d:1});if(p>0)ray(d,[b[0],b[1],b[0]+(Bp[0]-b[0])*p,b[1]+(y-b[1])*p],Y,4);
 d.a(1).l([A[0],y,b[0],b[1]],B,5).m(A[0]-22,y+26,'A','K',25).m(b[0]+20,b[1]-4,'B','K',25).m(Bp[0]+14,y-12,'B′','K',25).m(A[0]-150*S(a)-14,y-150*C(a)+20,'L','K',24).m(b[0]-80*S(a)-18,b[1]-80*C(a)+18,'M','K',24);
 if(p>0){d.a(2);d.arc(A[0],y,L2*p,190,350,'#e0958f',2.4,{d:1});ray(d,[A[0],y,A[0]+L2*S(rr)*p,y+L2*C(rr)*p],R,4);if(p>=1)d.l([Ap[0],Ap[1],Bp[0],y],R,5).m(Ap[0]-24,Ap[1]+16,'A′','K',25)}
 if(i>=2){d.a(3);ray(d,[Ap[0],Ap[1],Ap[0]+120*S(rr),Ap[1]+120*C(rr)],R,4);ray(d,[Bp[0],y,Bp[0]+190*S(rr),y+190*C(rr)],R,4);d.m(Ap[0]+120*S(rr)+18,Ap[1]+120*C(rr)+10,'L′','K',24).m(Bp[0]+190*S(rr)+18,y+190*C(rr)+6,'M′','K',24).l([A[0],y-130,A[0],y+70],'K',2.2,{d:1}).l([Bp[0],y-60,Bp[0],y+150],'K',2.2,{d:1}).m(A[0]-14,y-122,'N','K',23).m(Bp[0]-18,y+148,'N′','K',23)}
 if(i>=3){d.a(4,1).arc(A[0],y,46,90,138,B,3.4).m(A[0]-30,y-56,'i',B,26).arc(A[0],y,62,0,42,B,3.4).m(A[0]+80,y-18,'i',B,26).a(4,3).arc(Bp[0],y,54,270,270+rr/D,R,3.4).m(Bp[0]+18,y+80,'r',R,26).arc(Bp[0],y,76,180,180+rr/D,R,3.4).m(Bp[0]-94,y+28,'r',R,26)}}});

FM.q('u07-q3',{t:['Resultant intensity in interference','குறுக்கீட்டு விளைவில் தொகுபயன் ஒளிச்செறிவு'],q:['Obtain the equation for resultant intensity due to interference of light.','ஒளியின் குறுக்கீட்டு விளைவினால் பெறப்படும் தொகுபயன் ஒளிச் செறிவிற்கான கோவையைப் பெறுக.'],c:{'a_1':B,'a_2':R,'y_1':B,'y_2':R,A:P,ϕ:G,'I_1':B,'I_2':R},
s:r`# Two waves meet at P | இரு அலைகள் P இல் சந்தித்தல்
~ Blue: wave from $S_1$. Red: wave from $S_2$. | நீலம்: $S_1$ இன் அலை. சிவப்பு: $S_2$ இன் அலை.
Superposition of two light waves increases the intensity at some points and decreases it at some other points. This is interference of light. | இரண்டு ஒளி அலைகள் மேற்பொருந்துவதால் சில புள்ளிகளில் ஒளிச்செறிவு அதிகரிக்கும்; வேறு சில புள்ளிகளில் குறையும். இது ஒளியின் குறுக்கீட்டு விளைவு.
The waves from $S_1$ and $S_2$ at the point P at time $t$: | $t$ நேரத்தில் $S_1$, $S_2$ இலிருந்து P ஐ அடையும் அலைகள்:
= y_1 = a_1 sinωt , y_2 = a_2 sin(ωt + ϕ)
Here $ϕ$ is the phase difference. | இங்கு $ϕ$ கட்ட வேறுபாடு.
# Resultant amplitude | தொகுபயன் வீச்சு
~ Violet: the sum of the two waves. | ஊதா: இரு அலைகளின் கூடுதல்.
= y = y_1 + y_2 = a_1 sinωt + a_2 sin(ωt + ϕ)
On simplifying, | சுருக்கும்போது,
= y = A sin(ωt + θ)
= A = √{a_1^2 + a_2^2 + 2a_1a_2cosϕ} #1
= θ = tan^{-1}\p{⟨a_2sinϕ¦a_1 + a_2cosϕ⟩}
# Resultant intensity | தொகுபயன் ஒளிச்செறிவு
Intensity is proportional to the square of the amplitude: $I$ ∝ $A^2$. Square (1): | ஒளிச்செறிவு வீச்சின் இருமடிக்கு நேர்த்தகவு: $I$ ∝ $A^2$. (1) ஐ இருமடியாக்க,
! I = I_1 + I_2 + 2√{I_1I_2} cosϕ
# Constructive interference | ஆக்கக் குறுக்கீட்டு விளைவு
~ Crest meets crest. | முகடும் முகடும் சந்திக்கின்றன.
When $ϕ$ = 0, ±2π, ±4π, ... the intensity is maximum. | $ϕ$ = 0, ±2π, ±4π, ... எனில் ஒளிச்செறிவு பெருமம்.
= I_{max} ∝ (a_1 + a_2)^2
= I_{max} = I_1 + I_2 + 2√{I_1I_2}
# Destructive interference | அழிவுக் குறுக்கீட்டு விளைவு
~ Crest meets trough. | முகடும் அகடும் சந்திக்கின்றன.
When $ϕ$ = ±π, ±3π, ±5π, ... the intensity is minimum. | $ϕ$ = ±π, ±3π, ±5π, ... எனில் ஒளிச்செறிவு சிறுமம்.
= I_{min} ∝ (a_1 - a_2)^2
= I_{min} = I_1 + I_2 - 2√{I_1I_2}
# Special case: equal amplitudes | சிறப்பு நேர்வு: சம வீச்சுகள்
If $a_1$ = $a_2$ = $a$, | $a_1$ = $a_2$ = $a$ எனில்,
= A = √{2a^2(1 + cosϕ)} = 2a cos(ϕ/2)
! I = 4I_0 cos^2(ϕ/2)
$I_{max}$ = 4$I_0$ and $I_{min}$ = 0. So the phase difference $ϕ$ decides the intensity at that point. | $I_{max}$ = 4$I_0$; $I_{min}$ = 0. எனவே அப்புள்ளியின் ஒளிச்செறிவைக் கட்ட வேறுபாடு $ϕ$ தீர்மானிக்கிறது.`,
d:function(d,f){var i=f.i;
 if(i===0){var pt=[490,200];d.a(1);[[70,110,B,'S_1'],[70,330,R,'S_2']].forEach(function(s,k){var dx=pt[0]-s[0],dy=pt[1]-s[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,p=[],j;for(j=0;j<=90;j++){var q=j/90*L,w=(k?13:17)*S(q/L*(k?22:20)*PI-f.c*5);p.push(s[0]+ux*q-uy*w,s[1]+uy*q+ux*w)}d.a(1).l([s[0],s[1],pt[0],pt[1]],'M',1.6,{d:1}).l(p,s[2],3.4).c(s[0],s[1],9,s[2],'K',2).m(s[0]-34,s[1]+8,s[3],s[2],28)});d.c(pt[0],pt[1],10,Y,'K',2.6).m(pt[0]+30,pt[1]+10,'P','K',29);return}
 if(i===5){var X=function(u){return 290+u/(4*PI)*230},Yv=function(v){return 330-v*62},w=(f.c*1.2)%(8*PI)-4*PI;d.a(6).v(40,330,560,330,'K',2.6).v(290,350,290,50,'K',2.6).m(548,362,'ϕ',G,27).m(266,62,'I',P,29);d.a(6,1).cv(function(u){return 4*Math.pow(C(u/2),2)},-4*PI,4*PI,X,Yv,P,5,{k:120}).c(X(w),Yv(4*Math.pow(C(w/2),2)),9,Y,'K',2);d.l([46,Yv(4),540,Yv(4)],'M',2,{d:1}).m(330,Yv(4)-12,'4I_0',P,25);[[-4,'-4π'],[-2,'-2π'],[2,'2π'],[4,'4π']].forEach(function(q){d.m(X(q[0]*PI),362,q[1],'K',20)});bands(d,0,0,0,0,function(){return 0});for(var k=0;k<96;k++){var u=(k+.5)/96*8*PI-4*PI,v=Math.pow(C(u/2),2);d.r(X(u)-2.6,400,5.2,40,'#0b1220');if(v>.03)d.x('<rect x="'+(X(u)-2.6)+'" y="400" width="5.4" height="40" fill="#ffd84d" opacity="'+(v*d.op).toFixed(2)+'"/>')}return}
 var ph=i===1?70*D:i===2?70*D+S(f.c*.7)*60*D:i===3?0:PI,a1=46,a2=38;if(i===4)a2=34;var Xa=function(u){return 60+u/(4*PI)*470},s=f.c*2;d.a(i+1);
 [[90,'y_1',B,function(u){return a1*S(u-s)}],[215,'y_2',R,function(u){return a2*S(u-s+ph)}],[362,'y',P,function(u){return a1*S(u-s)+a2*S(u-s+ph)}]].forEach(function(z){d.l([50,z[0],550,z[0]],'M',1.8).cv(z[3],0,4*PI,Xa,function(v){return z[0]-v},z[2],z[0]>300?6:4,{k:100}).m(26,z[0]+8,z[1],z[2],28)});
 d.t(290,166,'+|+','K',30).t(290,274,'=|=','K',30);d.m(490,470,i===3?'ϕ = 0':i===4?'ϕ = π':'ϕ = '+Math.round(ph/D)+'°',G,27);if(i>2)d.t(200,470,i===3?'bright|பொலிவு':'dark|கருமை',i===3?O:'K',26)}});

/* double slit from the side */
function slits(d,x,y,h,s){d.r(x-5,y-h,10,h-s-6,'#33415c').r(x-5,y-s+6,10,2*s-12,'#33415c').r(x-5,y+s+6,10,h-s-6,'#33415c')}
FM.q('u07-q4',{t:['Young’s double slit experiment','யங் இரட்டைப் பிளவு ஆய்வு'],q:['Explain the Young’s double slit experimental setup and obtain the equation for path difference.','யங் இரட்டைப் பிளவு ஆய்வு அமைப்பை விளக்கி, பாதை வேறுபாட்டிற்கான கோவையைப் பெறுக.'],c:{δ:R,θ:G,y:O,D:B,d:P},
s:r`# The set up | ஆய்வு அமைப்பு
~ $S_1$ and $S_2$ are at the same distance from S. | $S_1$, $S_2$ இரண்டும் S இலிருந்து சம தொலைவில் உள்ளன.
Thomas Young used an opaque screen with two small openings $S_1$ and $S_2$ called double slit. They are at equal distance from a source S. | தாமஸ் யங் $S_1$, $S_2$ என்ற இரு சிறு துளைகளைக் கொண்ட ஒளிபுகாத் திரையைப் பயன்படுத்தினார். இது இரட்டைப் பிளவு. இவை S என்ற மூலத்திலிருந்து சம தொலைவில் உள்ளன.
Each slit is about 0.03 mm wide. They are about 0.3 mm apart. | ஒவ்வொரு பிளவின் அகலம் கிட்டத்தட்ட 0.03 mm; இடைவெளி 0.3 mm.
The waves at $S_1$ and $S_2$ are in phase. So they act as coherent sources. | $S_1$, $S_2$ இல் அலைகள் ஒரே கட்டத்தில் உள்ளன. எனவே அவை ஓரியல் மூலங்களாகச் செயல்படுகின்றன.
# Interference fringes | குறுக்கீட்டு வரிகள்
~ If one slit is closed, the fringes disappear. | ஒரு பிளவை மூடினால் வரிகள் மறைந்துவிடும்.
A screen is placed about 1 m away. Equally spaced bright and dark fringes appear on it alternately. | சுமார் 1 m தொலைவில் திரை வைக்கப்படுகிறது. அதில் சம அகலமுடைய பொலிவு, கருமை வரிகள் அடுத்தடுத்துத் தோன்றுகின்றன.
At the centre O the two waves travel equal distances and arrive in phase. So O is bright. It is the central bright fringe. | மையம் O ஐ இரு அலைகளும் சம தொலைவு கடந்து ஒரே கட்டத்தில் அடைகின்றன. எனவே O பொலிவாக இருக்கும். இது மையப் பொலிவு வரி.
# Path difference | பாதை வேறுபாடு
~ $S_2$M is the extra distance travelled by the wave from $S_2$. | $S_2$M என்பது $S_2$ அலை கூடுதலாகக் கடக்கும் தொலைவு.
$d$ is the distance between the slits and $D$ is the distance of the screen. P is a point at a distance $y$ from O. | $d$ பிளவுகளுக்கு இடைத்தொலைவு; $D$ திரையின் தொலைவு. O இலிருந்து $y$ தொலைவில் உள்ள புள்ளி P.
A perpendicular $S_1$M is drawn to $S_2$P. | $S_2$P க்கு $S_1$M என்ற செங்குத்து வரைக.
= δ = "S₂P" - "S₁P" = "S₂P" - "MP" = "S₂M"
The angles OCP and $S_2S_1$M are equal to $θ$. In the triangle $S_1S_2$M, | கோணங்கள் OCP, $S_2S_1$M இரண்டும் $θ$. முக்கோணம் $S_1S_2$M இல்,
= δ = d sinθ #1
# In terms of y and D | y, D மூலம்
If $θ$ is small, sin $θ$ ≈ tan $θ$. From the triangle OCP, | $θ$ சிறியது எனில் sin $θ$ ≈ tan $θ$. முக்கோணம் OCP இலிருந்து,
= tanθ = ⟨y¦D⟩
! δ = ⟨dy¦D⟩
# Bright and dark fringes | பொலிவு, கருமை வரிகள்
For a bright fringe at P, $δ$ = $nλ$ ($n$ = 0, 1, 2, ...) | P இல் பொலிவு வரி தோன்ற $δ$ = $nλ$ ($n$ = 0, 1, 2, ...)
= y_n = n⟨λD¦d⟩
For a dark fringe at P, $δ$ = $(2n - 1)⟨λ¦2⟩$ ($n$ = 1, 2, 3, ...) | P இல் கருமை வரி தோன்ற $δ$ = $(2n - 1)⟨λ¦2⟩$ ($n$ = 1, 2, 3, ...)
= y_n = ⟨(2n - 1)¦2⟩⟨λD¦d⟩`,
d:function(d,f){var i=f.i,k;
 if(i<2){var y=210;d.a(1);lamp(d,44,y);d.m(44,y+50,'S','K',26);slits(d,200,y,150,34);d.a(1,1).m(172,y-32,'S_1',B,26).m(172,y+50,'S_2',B,26);for(k=0;k<5;k++){var q=(f.c*.5+k/5)%1;d.a(1).arc(44,y,30+q*84,-28,28,Y,3)}for(k=0;k<6;k++){q=(f.c*.4+k/6)%1;d.a(1,3).arc(206,y-34,8+q*250,-34,34,B,2.4,{op:1-q*.6}).arc(206,y+34,8+q*250,-34,34,R,2.4,{op:1-q*.6})}
  d.a(2);d.r(470,y-150,12,300,'#fff','K',3);if(i>=1){d.a(2,1);bands(d,492,y-150,56,300,function(u){return Math.pow(C(u*3.5*PI),2)});d.a(2,2).m(462,y+8,'O','K',26).l([206,y-34,470,y],Y,2.6).l([206,y+34,470,y],Y,2.6).t(500,y+184,'fringes|வரிகள்','K',20)}return}
 var x=110,xs=500,yc=230,s=70,p=[xs,100],s1=[x,yc-s],s2=[x,yc+s],L=Math.hypot(xs-x,p[1]-s2[1]),ux=(xs-x)/L,uy=(p[1]-s2[1])/L,t=-2*s*uy,M=[s2[0]+t*ux,s2[1]+t*uy],th=Math.atan2(yc-p[1],xs-x)/D;
 d.a(3);if(i===2){d.a(3,3);tri(d,[s1[0],s1[1],s2[0],s2[1],M[0],M[1]],R,'rgba(194,38,27,.18)')}if(i===3){d.a(4,1);tri(d,[x,yc,xs,yc,p[0],p[1]],G,'rgba(10,112,80,.15)')}
 d.a(3);slits(d,x,yc,170,s);d.r(xs,60,12,320,'#fff','K',3);d.l([x,yc,xs,yc],'K',2.2,{d:1});ray(d,[s1[0],s1[1],p[0],p[1]],B,4);ray(d,[s2[0],s2[1],p[0],p[1]],R,4);d.l([x,yc,p[0],p[1]],'M',2.2,{d:1}).c(p[0],p[1],7,Y,'K',2).m(xs-4,p[1]-16,'P','K',26).m(xs-20,yc-10,'O','K',25).m(x-22,yc+8,'C','K',24).m(x-32,s1[1]+4,'S_1',B,25).m(x-32,s2[1]+18,'S_2',R,25);
 d.a(3,1).dm(44,s1[1],44,s2[1],'d',P).dm(x,430,xs,430,'D',B).dm(548,p[1],548,yc,'y',O);d.a(3,2).l([s1[0],s1[1],M[0],M[1]],'K',3).m(M[0]+20,M[1]+18,'M','K',24).a(3,3).l([s2[0],s2[1],M[0],M[1]],R,8).m((s2[0]+M[0])/2+14,(s2[1]+M[1])/2+32,'δ',R,30);
 d.a(3,4).arc(x,yc,90,0,th,G,3.4).m(x+108,yc-10,'θ',G,26).arc(s1[0],s1[1],44,270,270+th,G,3.4).m(s1[0]+16,s1[1]+66,'θ',G,24);
 if(i===4){d.a(5,1);bands(d,514,60,24,320,function(u){return Math.pow(C(u*160/65*PI/2*1),2)})}}});

FM.q('u07-q5',{t:['Bandwidth in Young’s experiment','யங் ஆய்வில் பட்டை அகலம்'],q:['Obtain the equation for bandwidth in Young’s double slit experiment.','யங் இரட்டைப் பிளவு ஆய்வில் பெறப்படும் பட்டை அகலத்திற்கான கோவையைப் பெறுக.'],c:{β:R,λ:G,D:B,d:P},
s:r`# Bandwidth | பட்டை அகலம்
~ $β$: distance from one bright fringe to the next | $β$: ஒரு பொலிவு வரியிலிருந்து அடுத்த பொலிவு வரிக்கு உள்ள தொலைவு
Bandwidth $β$ is the distance between any two consecutive bright or dark fringes. | இரண்டு அடுத்தடுத்த பொலிவு வரி அல்லது கருமை வரிகளுக்கு இடையே உள்ள தொலைவு பட்டை அகலம் $β$ எனப்படும்.
$D$ is the distance of the screen, $d$ is the distance between the slits and $λ$ is the wavelength. | $D$ திரையின் தொலைவு; $d$ பிளவுகளின் இடைத்தொலைவு; $λ$ அலைநீளம்.
# Position of the fringes | வரிகளின் நிலை
Path difference at a distance $y$ from the centre O: | மையம் O இலிருந்து $y$ தொலைவில் பாதை வேறுபாடு:
= δ = ⟨dy¦D⟩
Bright fringe ($δ$ = $nλ$): | பொலிவு வரி ($δ$ = $nλ$):
= y_n = n⟨λD¦d⟩ #1
Dark fringe ($δ$ = $(2n - 1)⟨λ¦2⟩$): | கருமை வரி ($δ$ = $(2n - 1)⟨λ¦2⟩$):
= y_n = ⟨(2n - 1)¦2⟩⟨λD¦d⟩ #2
# For bright fringes | பொலிவு வரிகளுக்கு
Distance between the ($n$ + 1)th and $n$th bright fringes: | ($n$ + 1) வது, $n$ வது பொலிவு வரிகளுக்கு இடையே உள்ள தொலைவு:
= β = y_{(n+1)} - y_n = \p{(n + 1)⟨λD¦d⟩} - \p{n⟨λD¦d⟩}
! β = ⟨λD¦d⟩
# For dark fringes | கருமை வரிகளுக்கு
Distance between the ($n$ + 1)th and $n$th dark fringes: | ($n$ + 1) வது, $n$ வது கருமை வரிகளுக்கு இடையே உள்ள தொலைவு:
= β = \p{⟨(2(n + 1) - 1)¦2⟩⟨λD¦d⟩} - \p{⟨(2n - 1)¦2⟩⟨λD¦d⟩}
! β = ⟨λD¦d⟩
So the bright and dark fringes have the same width. They are equally spaced on both sides of the central bright fringe. | எனவே பொலிவு, கருமை வரிகள் சம அகலமுடையவை. மையப் பொலிவு வரியின் இருபுறமும் சம இடைவெளியில் உள்ளன.
# To get clear and broad fringes | தெளிவான, அகலமான வரிகளைப் பெற
~ Watch: when $d$ becomes smaller, $β$ becomes bigger. | கவனிக்க: $d$ குறைந்தால் $β$ கூடுகிறது.
(i) The distance $D$ of the screen should be as large as possible. | (i) திரையின் தொலைவு $D$ மிக அதிகமாக இருக்க வேண்டும்.
(ii) The wavelength $λ$ should be as long as possible. | (ii) அலைநீளம் $λ$ மிக அதிகமாக இருக்க வேண்டும்.
(iii) The distance $d$ between the slits should be as small as possible. | (iii) பிளவுகளுக்கு இடைத்தொலைவு $d$ மிகக் குறைவாக இருக்க வேண்டும்.`,
d:function(d,f){var i=f.i,k,x0=290,be=i===4?78+26*S(f.c*.9):86;d.a(1);if(i===4){var s=26*78/be;slits(d,90,120,90,s);d.r(500,30,10,180,'#fff','K',3);d.l([95,120-s,500,120],Y,2.6).l([95,120+s,500,120],Y,2.6).dm(56,120-s,56,120+s,'d',P).dm(95,232,500,232,'D',B)}
 var y0=i===4?290:110,h=i===4?70:80;for(k=0;k<130;k++){var x=30+k*4,v=Math.pow(C((x-x0+2)/be*PI),2);d.r(x,y0,4.4,h,'#0b1220');if(v>.03)d.x('<rect x="'+x+'" y="'+y0+'" width="4.4" height="'+h+'" fill="#ffd84d" opacity="'+(v*d.op).toFixed(2)+'"/>')}
 if(i<4){var Yv=function(v){return 380-v*110};d.v(30,380,560,380,'K',2.6).v(x0,392,x0,232,'K',2.6).m(x0+22,244,'I','K',26).m(552,410,'y','K',25);d.cv(function(u){return Math.pow(C(u/be*PI),2)},-250,250,function(u){return x0+u},Yv,O,4.5,{k:140}).m(x0,410,'O','K',22);
  d.a(2,3);[1,2].forEach(function(n){d.m(x0+n*be,410,n===1?'y_1':'y_2',O,22)});
  if(i===0){d.a(1,1).dm(x0,84,x0+be,84,'β',R)}if(i===2)d.a(3,1).dm(x0+be,84,x0+2*be,84,'β',R).l([x0+be,90,x0+be,380],R,2,{d:1}).l([x0+2*be,90,x0+2*be,380],R,2,{d:1}).t(x0+1.5*be,64,'bright to bright|பொலிவு – பொலிவு',R,18);if(i===3)d.a(4,1).dm(x0+be/2,84,x0+1.5*be,84,'β',R).l([x0+be/2,90,x0+be/2,380],R,2,{d:1}).l([x0+1.5*be,90,x0+1.5*be,380],R,2,{d:1}).t(x0+be,64,'dark to dark|கருமை – கருமை',R,18)}
 else d.dm(x0,384,x0+be,384,'β',R).t(290,434,'smaller d, broader fringes|d குறைந்தால் வரிகள் அகலமாகும்','K',20)}});

FM.q('u07-q6',{t:['Interference in thin films','மெல்லேடுகளில் குறுக்கீட்டு விளைவு'],q:['Discuss the interference in thin films and obtain the equations for constructive and destructive interference for transmitted and reflected light.','மெல்லேடுகளில் ஏற்படும் குறுக்கீட்டு விளைவை விளக்கி, ஊடுருவிய மற்றும் எதிரொளித்த ஒளிக்கான ஆக்க, அழிவுக் குறுக்கீட்டு விளைவின் சமன்பாடுகளைப் பெறுக.'],c:{μ:B,d:G,λ:R},
s:r`# Light on a thin film | மெல்லேட்டின் மீது ஒளி
~ At each surface, light is partly reflected and partly refracted. | ஒவ்வொரு பரப்பிலும் ஒளி ஒரு பகுதி எதிரொளிக்கிறது; ஒரு பகுதி விலகுகிறது.
A parallel beam of light falls on a thin transparent film of refractive index $μ$ and thickness $d$. | $μ$ ஒளிவிலகல் எண்ணும் $d$ தடிமனும் கொண்ட மெல்லேட்டின் மீது இணை ஒளிக்கற்றை விழுகிறது.
The wave is divided into reflected and refracted parts again and again. Interference occurs in both the reflected and the transmitted light. | அலை மீண்டும் மீண்டும் எதிரொளித்த, விலகிய பகுதிகளாகப் பிரிகிறது. எதிரொளித்த ஒளி, ஊடுருவிய ஒளி இரண்டிலும் குறுக்கீட்டு விளைவு ஏற்படுகிறது.
# Transmitted light | ஊடுருவிய ஒளி
~ Extra path inside the film: BC + CD | மெல்லேட்டினுள் கூடுதல் பாதை: BC + CD
Consider the waves transmitted from B and D. For nearly normal incidence, the extra path is twice the thickness. | B, D இலிருந்து வெளிவரும் அலைகளைக் கருதுக. கிட்டத்தட்டச் செங்குத்தாக விழும்போது கூடுதல் பாதை தடிமனைப் போல் இரு மடங்கு.
= BC + CD = 2d ⇒ δ = 2μd
Constructive interference: | ஆக்கக் குறுக்கீட்டு விளைவு:
! 2μd = nλ
Destructive interference: | அழிவுக் குறுக்கீட்டு விளைவு:
! 2μd = (2n - 1)⟨λ¦2⟩
# Reflected light: phase change | எதிரொளித்த ஒளி: கட்ட மாற்றம்
~ The crest comes back as a trough. | முகடு, அகடாகத் திரும்புகிறது.
A wave going in a rarer medium and reflected by a denser medium undergoes a phase change of π. | அடர்குறை ஊடகத்தில் சென்று அடர்மிகு ஊடகத்தால் எதிரொளிக்கப்படும் அலை π கட்ட மாற்றம் அடையும்.
So an additional path difference of $⟨λ¦2⟩$ has to be taken for the light reflected at A. | எனவே A இல் எதிரொளிக்கும் ஒளிக்கு $⟨λ¦2⟩$ என்ற கூடுதல் பாதை வேறுபாட்டைக் கருத வேண்டும்.
# Reflected light: conditions | எதிரொளித்த ஒளி: நிபந்தனைகள்
~ Extra path inside the film: AB + BC | மெல்லேட்டினுள் கூடுதல் பாதை: AB + BC
Consider the waves coming out from A and C. | A, C இலிருந்து வெளிவரும் அலைகளைக் கருதுக.
= AB + BC = 2d ⇒ δ = 2μd
Constructive interference: | ஆக்கக் குறுக்கீட்டு விளைவு:
= 2μd + ⟨λ¦2⟩ = nλ
! 2μd = (2n - 1)⟨λ¦2⟩
Destructive interference: | அழிவுக் குறுக்கீட்டு விளைவு:
= 2μd + ⟨λ¦2⟩ = (2n + 1)⟨λ¦2⟩
! 2μd = nλ`.replace(/= BC \+ CD/,'= "BC" + "CD"').replace(/= AB \+ BC/,'= "AB" + "BC"'),
d:function(d,f){var i=f.i,y1=190,y2=300,t=110,a=42*D,rr=Math.asin(S(a)/1.45),w=t*Math.tan(rr),x=150,k;
 if(i===2){d.a(3);d.r(330,60,220,340,'rgba(125,175,240,.35)',B,3).t(440,430,'denser|அடர்மிகு',B,20).t(160,430,'rarer|அடர்குறை','M',20);var s=f.c*60;d.cv(function(u){return 30*S((u-s)/90*2*PI)},40,330,function(u){return u},function(v){return 140-v},Y,4.5,{k:100}).hd(200,96,0,Y,16).t(120,92,'incident|படும் அலை',Y,19);d.a(3,1).cv(function(u){return -30*S((u+s-660)/90*2*PI)},40,330,function(u){return u},function(v){return 290-v},R,4.5,{k:100}).hd(200,246,180,R,16).t(120,242,'reflected|எதிரொளித்த அலை',R,19).m(200,372,'π → λ/2',R,30);return}
 d.a(1);d.r(20,y1,540,t,'rgba(125,175,240,.32)',B,3).m(530,y1+64,'μ',B,30).dm(50,y1,50,y2,'d',G);
 var tr=i===1,rf=i===3,A=[x,y1],pts=[[x,y1],[x+w,y2],[x+2*w,y1],[x+3*w,y2],[x+4*w,y1],[x+5*w,y2]];
 ray(d,[x-150*S(a),y1-150*C(a),x,y1],Y,5);d.l([x,y1-120,x,y2],'K',2,{d:1}).arc(x,y1,54,90,132,'K',3).m(x-28,y1-66,'i','K',25);d.arc(x,y1,54,270,270+rr/D,'K',3).m(x+16,y1+78,'r','K',23);
 d.a(1,2);for(k=0;k<5;k++){var on=tr?(k===1||k===2):rf?(k<2):0;ray(d,[pts[k][0],pts[k][1],pts[k+1][0],pts[k+1][1]],on?R:Y,on?7:3.4)}
 [0,2,4].forEach(function(j){var on=rf&&j<4;ray(d,[pts[j][0],y1,pts[j][0]+130*S(a),y1-130*C(a)],on?G:Y,on?5.5:3)});[1,3,5].forEach(function(j){var on=tr&&j<5;ray(d,[pts[j][0],y2,pts[j][0]+110*S(a),y2+110*C(a)],on?G:Y,on?5.5:3)});
 'ABCDEF'.split('').forEach(function(z,j){d.a(1,2).m(pts[j][0]-(j%2?16:18),pts[j][1]+(j%2?26:-10),z,'K',24)});
 if(tr)d.a(2,1).t(440,440,'transmitted|ஊடுருவிய ஒளி',G,20);if(rf)d.a(4,1).t(470,60,'reflected|எதிரொளித்த ஒளி',G,20).m(x+20,y1-128,'+ λ/2',R,24)}});

FM.q('u07-q7',{t:['Diffraction at a single slit','ஒற்றைப் பிளவில் விளிம்பு விளைவு'],q:['Discuss the diffraction at single slit and obtain the condition for nth minimum.','ஒற்றைப் பிளவினால் ஏற்படும் விளிம்பு விளைவினை விவரித்து, n வது சிறுமத்திற்கான நிபந்தனையைப் பெறுக.'],c:{a:B,θ:G,λ:R},
s:r`# Single slit | ஒற்றைப் பிளவு
~ The curve on the right shows the brightness on the screen. | வலப்புற வளைகோடு திரையில் ஒளிச்செறிவைக் காட்டுகிறது.
A parallel beam of light falls normally on a slit AB of width $a$. The diffracted beam falls on a screen. C is the centre of the slit and O is the centre of the screen. | இணை ஒளிக்கற்றை $a$ அகலமுள்ள AB பிளவின் மீது செங்குத்தாக விழுகிறது. விளிம்பு விளைவடைந்த ஒளி திரையில் விழுகிறது. C பிளவின் மையம்; O திரையின் மையம்.
The light reaching a point P from different points of the slit makes an angle $θ$ with CO. These waves interfere at P. | பிளவின் வெவ்வேறு புள்ளிகளிலிருந்து P ஐ அடையும் ஒளி, CO உடன் $θ$ கோணத்தை ஏற்படுத்தும். இவ்வலைகள் P இல் குறுக்கிடுகின்றன.
To explain a minimum, the slit is divided into an even number of equal parts. | சிறுமத்தை விளக்க, பிளவை இரட்டைப்படை எண்ணிக்கையுள்ள சமபகுதிகளாகப் பிரிக்க வேண்டும்.
# First minimum | முதல் சிறுமம்
~ Points separated by $a$/2 are called corresponding points. | $a$/2 இடைவெளியில் உள்ள புள்ளிகள் ஒப்பு புள்ளிகள்.
Divide the slit into two halves AC and CB. Each has width $⟨a¦2⟩$. | பிளவை AC, CB என இரு சமபகுதிகளாகப் பிரிக்க. ஒவ்வொன்றின் அகலம் $⟨a¦2⟩$.
The waves from corresponding points interfere destructively at P. | ஒப்பு புள்ளிகளிலிருந்து வரும் அலைகள் P இல் அழிவுக் குறுக்கீட்டு விளைவை ஏற்படுத்துகின்றன.
= δ = ⟨a¦2⟩ sinθ = ⟨λ¦2⟩
! a sinθ = λ
# Second minimum | இரண்டாம் சிறுமம்
Divide the slit into four equal parts of width $⟨a¦4⟩$. | பிளவை $⟨a¦4⟩$ அகலமுள்ள நான்கு சமபகுதிகளாகப் பிரிக்க.
= δ = ⟨a¦4⟩ sinθ = ⟨λ¦2⟩
! a sinθ = 2λ
# Third minimum | மூன்றாம் சிறுமம்
Divide the slit into six equal parts. | பிளவை ஆறு சமபகுதிகளாகப் பிரிக்க.
= ⟨a¦6⟩ sinθ = ⟨λ¦2⟩ ⇒ a sinθ = 3λ
# nth minimum | n வது சிறுமம்
Divide the slit into $2n$ equal parts. The light from each point is cancelled by its corresponding point. | பிளவை $2n$ சமபகுதிகளாகப் பிரிக்க. ஒவ்வொரு புள்ளியின் ஒளியையும் அதன் ஒப்பு புள்ளியின் ஒளி அழிக்கிறது.
= ⟨a¦2n⟩ sinθ = ⟨λ¦2⟩
! a sinθ = nλ
Here $n$ = 1, 2, 3, ... is the order of the diffraction minimum. | இங்கு $n$ = 1, 2, 3, ... என்பது சிறுமத்தின் வரிசை.`,
d:function(d,f){var i=f.i,k,I=function(u){var b=u*PI;return Math.abs(b)<1e-3?1:Math.pow(S(b)/b,2)},yc=220,n=i===0?1:Math.min(4,i),un=42;
 if(i===0||i===4){var pu=i===0?1:1+Math.floor((f.t*.7)%4),py=yc-pu*un;d.a(i+1);d.r(116,yc-160,10,104,'#33415c').r(116,yc+56,10,104,'#33415c');for(k=0;k<7;k++)d.l([28+k*13-(f.c*20)%13,yc-52,28+k*13-(f.c*20)%13,yc+52],Y,3);d.hd(104,yc,0,Y,14);d.m(102,yc-62,'A','K',23).m(102,yc+78,'B','K',23).c(121,yc,4,'K').m(140,yc+28,'C','K',22).dm(13,yc-54,13,yc+54,'a',B);
  d.l([121,yc,400,yc],'K',2.2,{d:1}).r(400,yc-180,10,360,'#fff','K',3).m(386,yc+26,'O','K',23);d.a(i+1,i?0:2);[-46,0,46].forEach(function(q){d.l([124,yc+q,400,py],R,2.4)});d.c(400,py,7,R).m(384,py-14,'P','K',25).arc(121,yc,120,0,Math.atan2(yc-py,279)/D,G,3.4).m(262,yc-10,'θ',G,25);
  d.a(i+1);d.cv(I,-4.2,4.2,function(u){return 0},function(v){return 0},'N',.01);var p=[],j;for(j=0;j<=160;j++){var u=-4.2+8.4*j/160;p.push(424+120*Math.pow(I(u),.6),yc-u*un)}d.l(p,O,4);if(i===4)[1,2,3,4].forEach(function(z){d.l([412,yc-z*un,430,yc-z*un],R,3).l([430,yc-z*un,484,yc-z*un],'M',1.4,{d:1}).m(502,yc-z*un+7,z===1?'λ':z+'λ',R,20)});return}
 /* the slit, enlarged */
 var h=290,y0=130,x=150,N=2*n,th=24*D;if(i===3)N=6;d.a(i+1);d.r(x-8,60,14,y0-60,'#33415c').r(x-8,y0+h,14,44,'#33415c');d.dm(60,y0,60,y0+h,'a',B);var w=h/N,cols=[B,O,G,P,R,'#0e7490'];
 for(k=0;k<N;k++){d.a(i+1,1,k*.12);d.r(x-8,y0+k*w+2,14,w-4,k%2?'#ffd9b0':'#cfe0fb','K',1.6);d.m(x-30,y0+k*w+w/2+7,N===2?'a/2':N===4?'a/4':'a/6','K',N===6?17:20)}
 d.a(i+1,2);var np=N===2?3:N===4?2:1;for(k=0;k<N;k+=2)for(var z=0;z<np;z++){var cc=cols[(k/2*np+z)%6];[0,1].forEach(function(e){var yy=y0+3+(k+e)*w+z*w/np;ray(d,[x+6,yy,x+6+310*C(th),yy-310*S(th)],cc,3.2,{z:11})})}
 d.l([x+6,y0+3,x+6+w*S(th)*C(th),y0+3+w*C(th)*C(th)],'K',2.4).l([x+6,y0+3+w,x+6+w*S(th)*C(th),y0+3+w*C(th)*C(th)],R,7).m(x+40+w*.2,y0+w+16,'λ/2',R,24);d.t(440,440,'pairs cancel|இணைகள் அழிகின்றன','K',20);d.a(i+1,0).l([x+6,y0+h/2+60,x+6,y0+h/2+60],'N',1)}});

FM.q('u07-q8',{t:['Diffraction at a grating','கீற்றணியில் விளிம்பு விளைவு'],q:['Discuss the diffraction at a grating and obtain the condition for the mth maximum.','கீற்றணி ஒன்றில் நடைபெறும் விளிம்பு விளைவை விளக்கி, m வது பெருமத்திற்கான நிபந்தனையைப் பெறுக.'],c:{θ:G,λ:R,a:B,b:O},
s:r`# Diffraction grating | விளிம்பு விளைவுக் கீற்றணி
~ $a$: slit, $b$: ruling | $a$: பிளவு, $b$: ஒளிபுகாக் கோடு
A grating has many slits of equal width. It is a plane sheet of transparent material on which opaque rulings are made. | கீற்றணியில் சம அகலமுள்ள பல பிளவுகள் உள்ளன. இது ஒளிபுகாக் கோடுகள் வரையப்பட்ட ஒளிபுகும் பொருளாலான தளத்தகடு.
The width of a slit is $a$ and the width of a ruling is $b$. $e$ = $a + b$ is called grating element. | பிளவின் அகலம் $a$; கோட்டின் அகலம் $b$. $e$ = $a + b$ கீற்றணி மூலம் எனப்படும்.
Points on the slits separated by $a + b$ are corresponding points. | $a + b$ இடைவெளியில் உள்ள பிளவுப் புள்ளிகள் ஒப்பு புள்ளிகள் எனப்படும்.
# Path difference | பாதை வேறுபாடு
~ It is the same for every pair of neighbouring slits. | அடுத்தடுத்த ஒவ்வொரு இணைக்கும் இது சமம்.
A plane wavefront of wavelength $λ$ falls on the grating. A convex lens focuses the diffracted waves at a point P in the direction $θ$. | $λ$ அலைநீளமுள்ள சமதள அலைமுகப்பு கீற்றணி மீது விழுகிறது. விளிம்பு விளைவடைந்த அலைகளைக் குவிலென்ஸ் $θ$ திசையில் P இல் குவிக்கிறது.
= δ = (a + b) sinθ
P is a maximum when $δ$ = $mλ$. | $δ$ = $mλ$ எனில் P பெருமம்.
= (a + b) sinθ = mλ #1
$m$ = 0, 1, 2, 3, ... is the order of diffraction maximum. | $m$ = 0, 1, 2, 3, ... என்பது பெருமத்தின் வரிசை.
# Different orders | வெவ்வேறு வரிசைகள்
Zeroth (central) maximum, $m$ = 0: sin $θ$ = 0, so $θ$ = 0. | சுழி வரிசை (மையப்) பெருமம், $m$ = 0: sin $θ$ = 0; எனவே $θ$ = 0.
First maximum, $m$ = 1: | முதல் வரிசைப் பெருமம், $m$ = 1:
= (a + b) sinθ_1 = λ
Second maximum, $m$ = 2: | இரண்டாம் வரிசைப் பெருமம், $m$ = 2:
= (a + b) sinθ_2 = 2λ
# mth maximum | m வது பெருமம்
~ $N$: number of rulings per unit width | $N$: ஓரலகு அகலத்தில் உள்ள கோடுகளின் எண்ணிக்கை
Higher order maxima are formed on both sides of the central maximum. | மையப் பெருமத்தின் இருபுறமும் உயர் வரிசைப் பெருமங்கள் கிடைக்கின்றன.
= N = ⟨1¦a + b⟩
Put this in (1). | இதை (1) இல் பிரதியிட,
= ⟨1¦N⟩ sinθ = mλ
! sinθ = Nmλ`,
d:function(d,f){var i=f.i,k;
 if(i===0){d.a(1);for(k=0;k<6;k++){d.r(210,40+k*66,30,38,'#33415c','K',2).r(210,78+k*66,30,28,'#e8f1fd',B,1.4)}d.a(1,1);for(k=0;k<6;k++){for(var j=0;j<3;j++){var q=(f.c*.5+j/3)%1;d.arc(240,92+k*66,6+q*80,-60,60,Y,2.6,{op:1-q})}d.l([60,92+k*66,200,92+k*66],Y,3).hd(140,92+k*66,0,Y,12)}d.a(1,2);d.dm(180,78,180,106,'','K');d.m(166,98,'a',B,25).m(166,136,'b',O,25).dm(400,106,400,172,'a + b','K',38,0).l([246,106,408,106],'M',1.8,{d:1}).l([246,172,408,172],'M',1.8,{d:1}).t(225,460,'grating|கீற்றணி','K',21);return}
 if(i===1){var th=22*D,y0=120,s=66;d.a(2);for(k=0;k<4;k++)d.r(110,y0-52+k*s,16,40,'#33415c','K',2);d.r(110,y0-52+4*s,16,40,'#33415c','K',2);for(k=0;k<4;k++){var y=y0+k*s;d.l([30,y,106,y],Y,3).hd(74,y,0,Y,12);ray(d,[126,y,126+170*C(th),y-170*S(th)],R,3.4,{z:12});d.l([126+170*C(th),y-170*S(th),500,70],R,2.6)}d.l([126,y0+3*s,470,y0+3*s],'K',2,{d:1}).arc(126,y0+3*s,110,0,22,G,3.4).m(256,y0+3*s-14,'θ',G,27);lens(d,290,170,140,30);d.r(500,40,10,330,'#fff','K',3).c(500,70,7,R).m(526,78,'P','K',26);
  d.a(2,2).l([126,y0+2*s,126+s*S(th)*C(th),y0+2*s+s*C(th)*C(th)],'K',2.6).l([126,y0+3*s,126+s*S(th)*C(th),y0+2*s+s*C(th)*C(th)],B,7).m(230,440,'δ = (a + b) sinθ',B,26);return}
 var x=110,yc=225;d.a(i+1);for(k=0;k<9;k++)d.r(x-8,yc-78+k*18,14,10,'#33415c');for(k=0;k<3;k++)d.l([30,yc-40+k*40,x-14,yc-40+k*40],Y,3).hd(70,yc-40+k*40,0,Y,12);d.r(500,30,12,390,'#fff','K',3);
 [[0,0,1],[1,18,.8],[2,38,.55]].forEach(function(z){if(i===2)d.a(3,z[0]===0?1:z[0]*2);else d.a(4);(z[0]?[1,-1]:[1]).forEach(function(sg){var y=yc-sg*390*Math.tan(z[1]*D)*.62;d.l([x+8,yc,500,y],Y,z[0]?4:6).x('<rect x="516" y="'+(y-14)+'" width="22" height="28" fill="#e39a00" opacity="'+z[2]*d.op+'"/>').m(450,y+(sg>0?-12:26)+(z[0]?0:0),'m = '+z[0],'K',22)})});d.a(i+1,2);d.arc(x+8,yc,150,0,Math.atan(Math.tan(18*D)*.62)/D,G,3.4).m(x+184,yc-12,i===2?'θ_1':'θ',G,24)}});
