(function(){var r=String.raw,R='#c2261b',B='#1d4ed8',G='#0a7050',O='#c2620a',P='#7c3aed',Y='#e39a00',S=Math.sin,C=Math.cos,D=Math.PI/180,PI=Math.PI;
function e1(d,x,y,q){d.c(x,y,q||7,B,'#fff',1.6);if(!q||q>5)d.l([x-3.4,y,x+3.4,y],'#fff',2)}
function pho(d,x0,y0,x1,y1,p,c,len,wl,A){var L=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/L,uy=(y1-y0)/L,h=L*p,t0=Math.max(0,h-(len||60)),q=[],k,N=36;if(h<8)return;for(k=0;k<=N;k++){var s=t0+(h-t0)*k/N,w=(A||6)*S(s/(wl||12)*2*PI);q.push(x0+ux*s-uy*w,y0+uy*s+ux*w)}d.l(q,c,3);d.hd(x0+ux*h,y0+uy*h,Math.atan2(uy,ux)/D,c,10)}
/* nucleus: n nucleons, z of them protons (red), ball size s */
function nuc(d,x,y,n,z,s,o){s=s||9;var k,a=[],m=0,sh=o&&o.sh||0;for(k=n-1;k>=0;k--){var rr=s*1.02*Math.sqrt(k+(n<5?.7:.3)),t=k*2.39996+(o&&o.r||0),pr=Math.floor((k+1)*z/n)>Math.floor(k*z/n);d.c(x+rr*C(t)+(sh?S(sh*9+k)*2.4:0),y+rr*S(t)+(sh?C(sh*8+k*2)*2.4:0),s,pr?'#e2574c':'#8fa6c8','#fff',1.4)}}
/* nuclide in a figure, and the antineutrino sign */
function nl(d,x,y,A,Z,s,c,z){z=z||26;var w=s.length*z*.3+z*.06+Math.max((''+A).length,(''+Z).length)*z*.17;d.t(x,y,s+'|'+s,c||'K',z).m(x-w,y-z*.44,''+A,c||'K',z*.6).m(x-w,y+z*.2,''+Z,c||'K',z*.6)}
function anu(d,x,y,z){z=z||26;d.m(x,y,'ν','#5b6b86',z).l([x-z*.24,y-z*.62,x+z*.3,y-z*.62],'#5b6b86',2.6)}
function proton(d,x,y,s){d.c(x,y,s||16,'#e2574c','#fff',2).t(x,y+(s||16)*.5,'+|+','W',(s||16)*1.5)}
function neutron(d,x,y,s){d.c(x,y,s||16,'#8fa6c8','#fff',2)}

function crt(d,f,o){var y=200;d.r(20,y-40,120,80,'rgba(125,175,240,.14)','K',3,26);d.path('M140,'+(y-18)+' H200 L250,'+(y-74)+' H430 L520,'+(y-150)+' V'+(y+150)+' L430,'+(y+74)+' H250 L200,'+(y+18)+' H140','K',3,{f:'rgba(125,175,240,.14)'});d.r(46,y-26,12,52,'#5b6b86','K',2).m(52,y-52,'C','K',24).r(146,y-30,10,24,'#5b6b86','K',1.6).r(146,y+6,10,24,'#5b6b86','K',1.6).m(152,y-50,'A','K',24);d.r(262,y-58,130,9,'#f3b1aa',R,2.4).r(262,y+49,130,9,'#b9cdf0',B,2.4).t(246,y-46,'+|+',R,26).t(246,y+62,'−|−',B,28);d.r(516,y-150,8,300,'#cdeccf',G,2).t(500,y+180,'screen|திரை',G,18)}
FM.q('u09-q1',{t:['J.J. Thomson’s experiment: e/m of electron','ஜே.ஜே. தாம்சன் ஆய்வு: எலக்ட்ரானின் மின்னூட்ட எண்'],q:['Explain the J.J. Thomson experiment to determine the specific charge of electron.','எலக்ட்ரானின் மின்னூட்ட எண்ணைக் கண்டறிய உதவும் ஜே.ஜே. தாம்சன் ஆய்வினை விவரிக்கவும்.'],c:{E:G,B:P,V:R},
s:r`# Principle and set up | தத்துவமும் அமைப்பும்
~ Specific charge = charge per unit mass = $⟨e¦m⟩$ | மின்னூட்ட எண் = ஓரலகு நிறைக்கான மின்னூட்டம் = $⟨e¦m⟩$
Cathode rays (electrons) are deflected by electric and magnetic fields. By varying these fields the specific charge is measured. | கேதோடு கதிர்கள் (எலக்ட்ரான்கள்) மின்புலத்தாலும் காந்தப்புலத்தாலும் விலகலடையும். இப்புலங்களை மாற்றி மின்னூட்ட எண் அளக்கப்படுகிறது.
In a highly evacuated discharge tube the electrons from the cathode C are attracted towards the anode disc A. A pin hole in A allows only a narrow beam. | உயர் வெற்றிட மின்னிறக்கக் குழாயில், கேதோடு C இலிருந்து வரும் எலக்ட்ரான்கள் ஆனோடு வட்டு A ஆல் கவரப்படுகின்றன. A இல் உள்ள சிறுதுளை குறுகிய கற்றையை மட்டும் அனுமதிக்கிறது.
The beam passes between two parallel plates kept between the poles of a magnet. The electric and magnetic fields are perpendicular to each other. The beam gives a bright spot on the screen coated with zinc sulphide. | கற்றை, காந்த முனைகளுக்கு இடையே உள்ள இரு இணைத் தட்டுகளுக்கு நடுவே செல்கிறது. மின்புலமும் காந்தப்புலமும் ஒன்றுக்கொன்று செங்குத்து. துத்தநாக சல்பைடு பூசிய திரையில் ஒளிர்வுப் புள்ளி தோன்றும்.
# (i) Velocity of the cathode rays | (i) கேதோடு கதிர்களின் திசைவேகம்
~ The two forces balance. The beam goes straight to O. | இரு விசைகளும் சமம்; கற்றை நேராக O ஐ அடைகிறது.
For a fixed electric field, the magnetic field is adjusted until the beam strikes the original position O. Now the electric force balances the magnetic force. | ஒரு குறிப்பிட்ட மின்புலத்தில், கற்றை முதலில் இருந்த O புள்ளியை அடையும் வரை காந்தப்புலம் சரிசெய்யப்படுகிறது. இப்போது மின்விசையும் காந்தவிசையும் சமம்.
= eE = eBv
= v = ⟨E¦B⟩ #1
# (ii) Specific charge | (ii) மின்னூட்ட எண்
~ $V$: potential difference between anode and cathode | $V$: ஆனோடுக்கும் கேதோடுக்கும் இடையே மின்னழுத்த வேறுபாடு
The potential energy at the cathode is converted into kinetic energy at the anode. | கேதோடில் உள்ள மின்னழுத்த ஆற்றல், ஆனோடில் இயக்க ஆற்றலாக மாறுகிறது.
= eV = ⟨1¦2⟩mv^2 ⇒ ⟨e¦m⟩ = ⟨v^2¦2V⟩
Put (1) in this. | இதில் (1) ஐப் பிரதியிட,
! ⟨e¦m⟩ = ⟨1¦2V⟩⟨E^2¦B^2⟩
= ⟨e¦m⟩ = 1.7 × 10^{11} "C kg⁻¹"
# (iii) Deflection by the electric field only | (iii) மின்புலத்தால் மட்டும் விலகல்
~ Magnetic field is off. | காந்தப்புலம் இல்லை.
When the magnetic field is turned off, the electron is deflected only by the electric force $F_e$ = $eE$. Its acceleration is | காந்தப்புலத்தை நிறுத்தினால், மின்விசை $F_e$ = $eE$ மட்டுமே எலக்ட்ரானை விலக்குகிறது. அதன் முடுக்கம்:
= a_e = ⟨eE¦m⟩
$l$ is the length of the plates. Time taken to cross them: $t$ = $⟨l¦v⟩$ | $l$ தட்டுகளின் நீளம். கடக்க எடுக்கும் நேரம்: $t$ = $⟨l¦v⟩$
= y' = ⟨1¦2⟩a_et^2 = ⟨1¦2⟩⟨e¦m⟩E⟨l^2¦v^2⟩ = ⟨1¦2⟩⟨e¦m⟩⟨l^2B^2¦E⟩
# Deflection on the screen | திரையில் விலகல்
The deflection on the screen is $y$ = $Cy'$, where $C$ is a constant which depends on the geometry of the tube. | திரையில் விலகல் $y$ = $Cy'$. $C$ என்பது குழாயின் வடிவமைப்பைப் பொருத்த மாறிலி.
= y = ⟨C¦2⟩⟨e¦m⟩⟨l^2B^2¦E⟩
! ⟨e¦m⟩ = ⟨2yE¦Cl^2B^2⟩
The value is $1.7 × 10^{11}$ C kg⁻¹. It does not depend on the gas used or the nature of the electrodes. | இதன் மதிப்பு $1.7 × 10^{11}$ C kg⁻¹. இது பயன்படுத்தும் வாயுவையோ மின்வாய்களின் இயல்பையோ சார்ந்ததல்ல.`,
d:function(d,f){var i=f.i,y=200,k,bend=i>=3,yy=function(x){return !bend||x<262?y:x<392?y-46*Math.pow((x-262)/130,2):y-46-(x-392)*.70};d.a(1);crt(d,f);
 d.a(1,3);if(i<3)for(k=0;k<9;k++)d.fld(280+(k%3)*46,y-32+Math.floor(k/3)*32,'x',P,7);d.a(1,1);var p=[],x;for(x=60;x<=516;x+=8)p.push(x,yy(x));d.a(1,2);d.l(p,'#8fb4ea',3);for(k=0;k<9;k++){x=62+((f.c*110+k*51)%454);e1(d,x,yy(x),5)}d.c(514,yy(514),9,'#7ef06a',G,2);
 if(i===0)d.a(1,3).t(330,y-88,'plates|தட்டுகள்','K',18);if(i>=1&&i<3){d.m(552,y+8,'O','K',24)}
 if(i===1){d.a(2);d.v(327,y-6,327,y-48,G,6).m(452,y-24,'eE',G,26).v(327,y+6,327,y+48,P,6).m(456,y+38,'eBv',P,26)}
 if(i===2){d.a(3);d.l([52,y+40,52,y+100,88,y+100],'K',3).l([128,y+100,152,y+100,152,y+32],'K',3).r(88,y+82,40,36,'#fff','K',3,5).m(108,y+109,'V',R,24).m(100,y+156,'eV → ½mv^2',R,24)}
 if(i>=3){d.a(4);d.l([262,y,514,y],'M',2,{d:1}).m(494,y+30,'O','K',24);d.a(4,2).dm(262,y+92,392,y+92,'l','K');d.a(4,3);d.dm(404,y,404,y-46,"","K").m(424,y-14,"y'",O,26);d.a(5,1).l([514,yy(514),552,yy(514)],'M',1.6,{d:1}).dm(548,y-4,548,yy(514),'',O).m(566,(y+yy(514))/2+6,'y',O,28)}}});

FM.q('u09-q2',{t:['Millikan’s oil drop experiment','மில்லிகன் எண்ணெய்த் துளி ஆய்வு'],q:['Discuss the Millikan’s oil drop experiment to determine the charge of an electron.','எலக்ட்ரானின் மின்னூட்ட மதிப்பைக் கண்டறிய உதவும் மில்லிகன் எண்ணெய்த் துளி ஆய்வினை விவரிக்கவும்.'],c:{'F_g':'K','F_b':G,'F_v':O,'F_e':R,E:R},
s:r`# Set up | அமைப்பு
~ By adjusting the electric field, a drop can be moved up, down or kept still. | மின்புலத்தை மாற்றித் துளியை மேலே, கீழே நகர்த்தலாம் அல்லது நிலையாக நிறுத்தலாம்.
There are two horizontal circular metal plates A and B, 1.5 cm apart, in a chamber with glass walls. A high potential difference (about 10 kV) gives an electric field acting vertically downward. | கண்ணாடிச் சுவர் கொண்ட கலனில் 1.5 cm இடைவெளியில் A, B என்ற இரு கிடைத்தள வட்ட உலோகத் தட்டுகள் உள்ளன. உயர் மின்னழுத்த வேறுபாடு (சுமார் 10 kV) செங்குத்தாகக் கீழ்நோக்கிய மின்புலத்தை உருவாக்குகிறது.
An atomizer sprays fine drops of oil above a small hole in the plate A. Some drops get a negative charge by friction or by X-rays. | நுண்தெளிப்பான், தட்டு A இல் உள்ள சிறு துளைக்கு மேல் நுண்ணிய எண்ணெய்த் துளிகளைத் தெளிக்கிறது. உராய்வாலோ X–கதிர்களாலோ சில துளிகள் எதிர்மின்னூட்டம் பெறுகின்றன.
The chamber is illuminated by light and the drops are seen through a microscope. | கலன் ஒளியூட்டப்பட்டு, நுண்ணோக்கி வழியே துளிகள் காணப்படுகின்றன.
# Forces on the drop | துளியின் மீதான விசைகள்
~ $ρ$: density of oil, $σ$: density of air | $ρ$: எண்ணெயின் அடர்த்தி, $σ$: காற்றின் அடர்த்தி
Gravitational force, electric force, buoyant force and viscous force: | ஈர்ப்பு விசை, மின்விசை, மிதப்பு விசை, பாகியல் விசை:
= F_g = mg = ρ\p{⟨4¦3⟩πr^3}g
= F_e = qE
= F_b = σ\p{⟨4¦3⟩πr^3}g
= F_v = 6πrvη
# (a) Radius of the drop | (அ) துளியின் ஆரம்
~ Electric field off. The drop falls with constant terminal velocity $v$. | மின்புலம் இல்லை. துளி மாறாத முற்றுத்திசைவேகம் $v$ உடன் விழுகிறது.
= F_g = F_b + F_v
= ⟨4¦3⟩πr^3(ρ - σ)g = 6πrvη
! r = \b{⟨9ηv¦2(ρ - σ)g⟩}^{1/2}
# (b) Charge of the drop | (ஆ) துளியின் மின்னூட்டம்
~ Electric field on. The drop is made stationary, so there is no viscous force. | மின்புலம் உள்ளது. துளி நிலையாக நிறுத்தப்படுவதால் பாகியல் விசை இல்லை.
= F_e + F_b = F_g
= qE = ⟨4¦3⟩πr^3(ρ - σ)g
= q = ⟨4¦3E⟩πr^3(ρ - σ)g
Put the value of $r$. | $r$ இன் மதிப்பைப் பிரதியிட,
! q = ⟨18π¦E⟩\b{⟨η^3v^3¦2(ρ - σ)g⟩}^{1/2}
# Result | முடிவு
Millikan repeated the experiment several times. The charge of any oil drop was an integral multiple of a basic value $-1.6 × 10^{-19}$ C. This is the charge of an electron. | மில்லிகன் ஆய்வைப் பலமுறை செய்தார். எந்த எண்ணெய்த் துளியின் மின்னூட்டமும் $-1.6 × 10^{-19}$ C என்ற அடிப்படை மதிப்பின் முழு மடங்காக இருந்தது. இதுவே எலக்ட்ரானின் மின்னூட்ட மதிப்பு.
= q = ne , e = -1.6 × 10^{-19} "C"`,
d:function(d,f){var i=f.i,k,x=250;
 if(i===4){d.a(5);[1,2,3,4].forEach(function(n){var X=80+(n-1)*140;d.c(X,190,44,'#ffe7a8',Y,3);for(k=0;k<n;k++)e1(d,X+(n===1?0:18*C(k*2*PI/n)),190+(n===1?0:18*S(k*2*PI/n)),9);d.m(X,280,n===1?'e':n+'e',B,30)});d.a(5,1).t(290,370,'always a whole number of e|எப்போதும் e இன் முழு மடங்கு','K',21);return}
 d.a(1);d.r(70,110,360,250,'rgba(125,175,240,.10)','K',2.6);d.r(80,130,155,12,'#f3b1aa',R,2.4).r(265,130,155,12,'#f3b1aa',R,2.4).r(80,320,340,12,'#b9cdf0',B,2.4).m(400,122,'A','K',22).m(400,356,'B','K',22);var on=i!==2;
 d.t(102,124,on?'+|+':'0|0',on?R:'M',24).t(102,356,on?'−|−':'0|0',on?B:'M',26);if(on&&i!==1){[110,170,340,390].forEach(function(X){d.v(X,150,X,310,'#e7a9a3',2.6)});d.m(126,240,r`\v{E}`,R,27)}
 d.a(1,2);d.path('M232,40 h34 l-6,40 h-22 Z','K',2.4,{f:'#ffe7a8'}).l([266,52,330,40],'K',6).c(350,36,20,'#f3b1aa','K',2.4).t(140,60,'atomizer|நுண்தெளிப்பான்','K',18);for(k=0;k<10;k++){var p=(f.c*.35+k*.1)%1;if(i===0||p<.32)d.c(x+16*S(k*2.4)*(1-p*.6),84+p*(i===0?230:150),3.4,Y)}
 d.a(1,3);d.c(26,235,14,'#ffd23f',Y,3);for(k=0;k<3;k++)d.l([44,222+k*13,66,222+k*13],Y,2.6);d.t(34,280,'light|ஒளி',O,17);d.r(436,220,70,30,'#aeb9ca','K',2.6,4).r(500,226,40,18,'#5b6b86','K',2).t(492,280,'microscope|நுண்ணோக்கி','K',17);
 if(i>=1){var fall=i===2?((f.c*22)%90)-30:0,Yd=i===2?205+fall:235;d.a(i+1);d.c(x,Yd,15,'#ffd66b',Y,3);if(i!==2)d.t(x,Yd+7,'−|−',B,20);d.v(x,Yd+18,x,Yd+86,'K',5.5).m(x+26,Yd+78,'F_g','K',24);d.v(x-6,Yd-18,x-6,Yd-52,G,5.5).m(x-32,Yd-34,'F_b',G,23);if(i===2)d.v(x+8,Yd-18,x+8,Yd-56,O,5.5).m(x+34,Yd-34,'F_v',O,23);if(i!==2)d.v(x+8,Yd-18,x+8,Yd-60,R,5.5).m(x+36,Yd-36,'F_e',R,23);
  d.t(250,420,i===2?'field off: falls at constant speed|புலம் இல்லை: மாறா வேகத்தில் விழுகிறது':i===3?'field on: drop at rest|புலம் உள்ளது: துளி நிலையாக':'',i===2?O:R,20)}}});

function orbit(d,f,x,y,rr,sp){d.c(x,y,rr,'none','#9aa9bf',2.4);var a=f.c*sp;return[x+rr*C(a),y-rr*S(a),a]}
FM.q('u09-q3',{t:['Energy of electron in hydrogen atom','ஹைட்ரஜன் அணுவில் எலக்ட்ரானின் ஆற்றல்'],q:['Derive the energy expression for an electron in the hydrogen atom using Bohr atom model.','போர் அணு மாதிரியைப் பயன்படுத்தி ஹைட்ரஜன் அணுவின் ஆற்றலுக்கான கோவையைத் தருவிக்கவும்.'],c:{'r_n':G,'v_n':B,'E_n':R,'U_n':P},
s:r`# Radius of the nth orbit | n ஆவது சுற்றுப்பாதையின் ஆரம்
~ Electrostatic attraction gives the centripetal force. | நிலைமின் கவர்ச்சி விசை மையநோக்கு விசையை அளிக்கிறது.
The nucleus of charge $+Ze$ is at rest. The electron revolves in a circular orbit of radius $r_n$ with velocity $v_n$. | $+Ze$ மின்னூட்டம் கொண்ட அணுக்கரு நிலையாக உள்ளது. எலக்ட்ரான் $r_n$ ஆரமுள்ள வட்டப்பாதையில் $v_n$ திசைவேகத்தில் சுற்றுகிறது.
= ⟨1¦4πε_0⟩⟨Ze^2¦r_n^2⟩ = ⟨mv_n^2¦r_n⟩ ⇒ r_n = ⟨4πε_0(mv_nr_n)^2¦Zme^2⟩
By Bohr’s assumption, $mv_nr_n$ = $⟨nh¦2π⟩$. So | போரின் எடுகோளின்படி $mv_nr_n$ = $⟨nh¦2π⟩$. எனவே
= r_n = \p{⟨ε_0h^2¦πme^2⟩}⟨n^2¦Z⟩ #1
# Potential energy | நிலை ஆற்றல்
= U_n = ⟨1¦4πε_0⟩⟨(+Ze)(-e)¦r_n⟩ = -⟨1¦4πε_0⟩⟨Ze^2¦r_n⟩
Put the value of $r_n$ from (1). | (1) இலிருந்து $r_n$ மதிப்பைப் பிரதியிட,
= U_n = -⟨1¦4ε_0^2⟩⟨Z^2me^4¦h^2n^2⟩
# Kinetic energy | இயக்க ஆற்றல்
= "KE"_n = ⟨1¦2⟩mv_n^2 = ⟨me^4¦8ε_0^2h^2⟩⟨Z^2¦n^2⟩
Comparing the two, | இரண்டையும் ஒப்பிட,
= U_n = -2"KE"_n
# Total energy | மொத்த ஆற்றல்
~ The negative sign shows that the electron is bound to the nucleus. | எதிர்க்குறி, எலக்ட்ரான் அணுக்கருவுடன் பிணைக்கப்பட்டுள்ளதைக் காட்டுகிறது.
= E_n = "KE"_n + U_n = "KE"_n - 2"KE"_n = -"KE"_n
= E_n = -⟨me^4¦8ε_0^2h^2⟩⟨Z^2¦n^2⟩
# Hydrogen atom | ஹைட்ரஜன் அணு
~ As $n$ increases the levels come closer. | $n$ அதிகரிக்கும்போது மட்டங்கள் நெருங்குகின்றன.
For hydrogen, $Z$ = 1. | ஹைட்ரஜனுக்கு $Z$ = 1.
= E_n = -⟨me^4¦8ε_0^2h^2⟩⟨1¦n^2⟩ "joule"
Put the values of $m$, $e$, $ε_0$ and $h$ and express in eV. | $m$, $e$, $ε_0$, $h$ மதிப்புகளைப் பிரதியிட்டு eV அலகில் எழுத,
! E_n = -13.6⟨1¦n^2⟩ "eV"
$E_1$ = −13.6 eV (ground state), $E_2$ = −3.4 eV, $E_3$ = −1.51 eV | $E_1$ = −13.6 eV (அடிநிலை), $E_2$ = −3.4 eV, $E_3$ = −1.51 eV`,
d:function(d,f){var i=f.i;
 if(i<4){var x=290,y=220,rr=150,o;d.a(1);o=orbit(d,f,x,y,rr,.9);proton(d,x,y,26);d.m(x-4,y+58,'+Ze',R,24);d.l([x,y,o[0],o[1]],G,2.4,{d:1}).m(x+rr*.55*C(o[2])-16*S(o[2]),y-rr*.55*S(o[2])-16*C(o[2])+8,'r_n',G,28);d.a(1);var ux=-S(o[2]),uy=-C(o[2]);d.v(o[0],o[1],o[0]+66*ux,o[1]+66*uy,B,5,{full:1}).m(o[0]+88*ux,o[1]+88*uy+8,'v_n',B,27);if(i===0)d.v(o[0]-14*C(o[2]),o[1]+14*S(o[2]),o[0]-66*C(o[2]),o[1]+66*S(o[2]),R,5,{full:1});e1(d,o[0],o[1],12);
  if(i>0){d.a(i+1);var KE=26,b=function(X,v,c,t){};d.l([400,392,570,392],'K',2.4)}if(i===1||i===2||i===3){var z=[['KE','#cfe0fb',B,18],['U','#e5d8fb',P,-36],['E','#f3b1aa',R,-18]];z.forEach(function(q,k){if(k===0&&i<2)return;if(k===2&&i<3)return;d.a(k===0?3:k===1?2:4,1);var X=414+k*54;d.r(X,q[3]>0?392-q[3]*1.2:392,38,Math.abs(q[3])*1.2,q[1],q[2],2.4).m(X+19,q[3]>0?352:k===1?458:436,q[0],q[2],20)})}return}
 var Yv=function(e){return 60-e*25},L=[[-13.6,'n = 1','−13.6 eV'],[-3.4,'n = 2','−3.4 eV'],[-1.51,'n = 3','−1.51 eV'],[-.85,'','' ],[-.54,'',''],[0,'n = ∞','0']];d.a(5);d.v(120,430,120,30,'K',2.6).m(92,50,'E','K',28);L.forEach(function(q,k){d.a(5,k<3?3:1,k<3?k*.5:0);d.l([150,Yv(q[0]),400,Yv(q[0])],k===0?R:k<3?B:'#9aa9bf',k<3?5:2.4);if(q[1])d.m(440,Yv(q[0])+7,q[1],'K',20);if(q[2])d.t(526,Yv(q[0])+7,q[2]+'|'+q[2],k===0?R:'K',21)});d.a(5,3).t(290,440,'ground state|அடிநிலை',R,20)}});

FM.q('u09-q4',{t:['Spectral series of hydrogen','ஹைட்ரஜனின் நிறமாலைத் தொடர்கள்'],q:['Discuss the spectral series of hydrogen atom.','ஹைட்ரஜன் அணுவின் நிறமாலை தொடர்களை விளக்குக.'],c:{λ:P,R:R},
s:r`# Spectral lines | நிறமாலை வரிகள்
~ An electron jumps down and gives out light. | எலக்ட்ரான் கீழே தாவி ஒளியை வெளிவிடுகிறது.
When an electron jumps from a higher orbit $m$ to a lower orbit $n$, a spectral line is emitted. Lines of hydrogen are grouped in separate series. | எலக்ட்ரான் $m$ என்ற உயர் சுற்றுப்பாதையிலிருந்து $n$ என்ற குறைந்த சுற்றுப்பாதைக்குத் தாவும்போது ஒரு நிறமாலை வரி வெளிவருகிறது. ஹைட்ரஜனின் வரிகள் தனித்தனி வரிசைகளாக உள்ளன.
The wave number of the lines is | வரிகளின் அலை எண்:
! \o{ν} = ⟨1¦λ⟩ = R\p{⟨1¦n^2⟩ - ⟨1¦m^2⟩}
$R$ is the Rydberg constant, $1.09737 × 10^7$ m⁻¹. $m$ > $n$. | $R$ ரிட்பெர்க் மாறிலி, $1.09737 × 10^7$ m⁻¹. $m$ > $n$.
# (a) Lyman series | (அ) லைமன் வரிசை
~ Ultraviolet region | புற ஊதாப் பகுதி
$n$ = 1 and $m$ = 2, 3, 4, ... | $n$ = 1, $m$ = 2, 3, 4, ...
= \o{ν} = R\p{⟨1¦1^2⟩ - ⟨1¦m^2⟩}
# (b) Balmer series | (ஆ) பாமர் வரிசை
~ Visible region | கண்ணுறு ஒளிப் பகுதி
$n$ = 2 and $m$ = 3, 4, 5, ... | $n$ = 2, $m$ = 3, 4, 5, ...
= \o{ν} = R\p{⟨1¦2^2⟩ - ⟨1¦m^2⟩}
# (c) Paschen series | (இ) பாஷன் வரிசை
~ Infrared region (near infrared) | அகச்சிவப்புப் பகுதி (அண்மை)
$n$ = 3 and $m$ = 4, 5, 6, ... | $n$ = 3, $m$ = 4, 5, 6, ...
= \o{ν} = R\p{⟨1¦3^2⟩ - ⟨1¦m^2⟩}
# (d) Brackett series | (ஈ) பிராக்கெட் வரிசை
~ Infrared region (middle infrared) | அகச்சிவப்புப் பகுதி (நடு)
$n$ = 4 and $m$ = 5, 6, 7, ... | $n$ = 4, $m$ = 5, 6, 7, ...
= \o{ν} = R\p{⟨1¦4^2⟩ - ⟨1¦m^2⟩}
# (e) Pfund series | (உ) ஃபண்ட் வரிசை
~ Infrared region (far infrared) | அகச்சிவப்புப் பகுதி (சேய்மை)
$n$ = 5 and $m$ = 6, 7, 8, ... | $n$ = 5, $m$ = 6, 7, 8, ...
= \o{ν} = R\p{⟨1¦5^2⟩ - ⟨1¦m^2⟩}`,
d:function(d,f){var i=f.i,Y1=[0,420,290,210,158,120,92,70],k,cs=[0,P,G,R,O,'#8a5a2b'],nm=['','Lyman|லைமன்','Balmer|பாமர்','Paschen|பாஷன்','Brackett|பிராக்கெட்','Pfund|ஃபண்ட்'],rg=['','ultraviolet|புற ஊதா','visible|கண்ணுறு ஒளி','infrared|அகச்சிவப்பு','infrared|அகச்சிவப்பு','infrared|அகச்சிவப்பு'];d.a(1);for(k=1;k<=7;k++){d.l([70,Y1[k],540,Y1[k]],k===i?cs[i]:'K',k===i?5:k>5?1.6:2.8);if(k<7)d.m(36,Y1[k]+7,'n = '+k,k===i?cs[i]:'K',k>5?16:19)}
 for(var n=1;n<=(i||0);n++){d.a(n+1,n===i?1:0);for(k=0;k<3;k++){var m=n+1+k;if(m>7)break;var x=90+(n-1)*92+k*24;d.a(n+1,n===i?1:0,n===i?k*.6:0);d.v(x,Y1[m],x,Y1[n]-4,n===i?cs[n]:'#c3cbd8',n===i?4.6:2.4)}}
 if(i===0){d.a(1,1);var T=2.4,p=(f.c%T)/T,X=290;d.l([X,Y1[3],X,Y1[2]],R,2.4,{d:1});if(p<.45)e1(d,X,Y1[3]+(Y1[2]-Y1[3])*p/.45,10);else{e1(d,X,Y1[2],10);pho(d,X+14,Y1[2]-8,540,330,(p-.45)/.55,R,70,16,8)}d.t(440,380,'light|ஒளி',R,20)}
 else{d.a(i+1);d.t(440,346,nm[i],cs[i],27).t(440,380,rg[i],'M',20);if(i===2)[['#dc2626',656],['#1fa7c9',486],['#4b4bdc',434]].forEach(function(z,q){d.a(3,1,q*.6);d.l([182+q*24,Y1[3+q],182+q*24,Y1[2]-14],z[0],5)})}}});

FM.q('u09-q5',{t:['Binding energy curve','பிணைப்பு ஆற்றல் வளைகோடு'],q:['Explain the variation of average binding energy with the mass number using graph and discuss about its features.','நிறை எண்ணைப் பொருத்துச் சராசரி பிணைப்பாற்றலின் மாறுபாட்டை வரைபடத்துடன் விளக்கி அதன் இயல்புகளை விளக்குக.'],c:{A:B},
s:r`# Average binding energy per nucleon | நியூக்ளியானுக்கான சராசரி பிணைப்பாற்றல்
~ Energy needed to take out one nucleon | ஒரு நியூக்ளியானை வெளியேற்றத் தேவைப்படும் ஆற்றல்
It is the average energy required to separate a single nucleon from the nucleus. | அணுக்கருவிலிருந்து ஒரு நியூக்ளியானை வெளியேற்றத் தேவைப்படும் சராசரி ஆற்றல்.
= \o{"BE"} = ⟨[Zm_H + Nm_n - M_A]c^2¦A⟩
A graph is drawn between $\o{"BE"}$ and the mass number $A$ for all known nuclei. | அனைத்து அணுக்கருக்களுக்கும் $\o{"BE"}$ க்கும் நிறை எண் $A$ க்கும் வரைபடம் வரையப்படுகிறது.
# (1) Rise and maximum | (1) அதிகரிப்பும் பெருமமும்
~ Iron is the most tightly bound. | இரும்பு மிக உறுதியாகப் பிணைக்கப்பட்டது.
$\o{"BE"}$ rises as the mass number increases. It reaches a maximum of 8.8 MeV for $A$ = 56 (iron) and then slowly decreases. | நிறை எண் அதிகரிக்கும்போது $\o{"BE"}$ அதிகரிக்கிறது. $A$ = 56 (இரும்பு) இல் 8.8 MeV என்ற பெரும மதிப்பை அடைந்து பின் மெதுவாகக் குறைகிறது.
# (2) Stable nuclei | (2) நிலையான அணுக்கருக்கள்
For $A$ between 40 and 120, $\o{"BE"}$ is about 8.5 MeV. These elements are comparatively more stable and not radioactive. | $A$ = 40 முதல் 120 வரை $\o{"BE"}$ சுமார் 8.5 MeV. இத்தனிமங்கள் அதிக நிலைத்தன்மை உடையவை; கதிரியக்கத்தன்மை அற்றவை.
# (3) Heavy nuclei | (3) கனமான அணுக்கருக்கள்
For higher mass numbers the curve drops slowly. For uranium it is about 7.6 MeV. Such nuclei are unstable and radioactive. | அதிக நிறை எண்களுக்கு வளைகோடு மெதுவாகக் குறைகிறது. யுரேனியத்துக்கு 7.6 MeV. இவை நிலைத்தன்மை அற்றவை; கதிரியக்கத் தன்மை உடையவை.
# (4) Fusion | (4) அணுக்கரு இணைவு
~ Light nuclei join: move up the curve | இலேசான அணுக்கருக்கள் இணைதல்: வளைகோட்டில் மேலே
When two light nuclei ($A$ < 28) combine to form a nucleus with $A$ < 56, $\o{"BE"}$ becomes more. A large amount of energy is released. This is the basis of nuclear fusion. | $A$ < 28 கொண்ட இரு இலேசான அணுக்கருக்கள் சேர்ந்து $A$ < 56 கொண்ட அணுக்கரு உருவாகும்போது $\o{"BE"}$ அதிகரிக்கிறது. ஏராளமான ஆற்றல் வெளிப்படும். இது அணுக்கரு இணைவின் அடிப்படை.
# (5) Fission | (5) அணுக்கரு பிளவு
~ A heavy nucleus splits: move up the curve | கனமான அணுக்கரு பிளத்தல்: வளைகோட்டில் மேலே
When a heavy nucleus is split into two or more nuclei of medium $A$, a large amount of energy is again released. This is the basis of nuclear fission. | கனமான அணுக்கரு இடைநிலை $A$ மதிப்புள்ள இரண்டு அல்லது அதற்கு மேற்பட்ட அணுக்கருக்களாகப் பிளவுறும்போதும் ஏராளமான ஆற்றல் வெளிப்படும். இது அணுக்கரு பிளவின் அடிப்படை.`,
d:function(d,f){var i=f.i,X=function(a){return 74+a*1.9},Yv=function(b){return 390-b*36},pt=[[2,1.1],[3,2.6],[4,7.07],[6,5.4],[9,6.4],[12,7.68],[16,7.98],[20,8.03],[28,8.45],[40,8.55],[56,8.8],[80,8.7],[100,8.6],[120,8.5],[150,8.24],[180,8.03],[208,7.87],[238,7.6]],k,g=i===0?d.p(1,3,.2,3):1,at=function(a){for(var j=1;j<pt.length;j++)if(a<=pt[j][0]){var q=(a-pt[j-1][0])/(pt[j][0]-pt[j-1][0]);return pt[j-1][1]+q*(pt[j][1]-pt[j-1][1])}return 7.6};
 d.a(1);if(i===2)d.a(3,1).r(X(40),Yv(9.4),X(120)-X(40),Yv(0)-Yv(9.4),'rgba(10,112,80,.14)').a(1);if(i===3)d.a(4,1).r(X(200),Yv(9.4),X(244)-X(200),Yv(0)-Yv(9.4),'rgba(194,38,27,.12)').a(1);
 d.v(74,390,564,390,'K',2.6).v(74,400,74,34,'K',2.6);[2,4,6,8].forEach(function(z){d.l([70,Yv(z),78,Yv(z)],'K',2).m(52,Yv(z)+7,''+z,'K',19)});[50,100,150,200].forEach(function(z){d.l([X(z),386,X(z),396],'K',2).m(X(z),416,''+z,'K',19)});d.t(170,28,'BE per nucleon (MeV)|நியூக்ளியானுக்கு (MeV)','K',17).m(552,420,'A',B,25);
 var p=[],n=2+Math.floor((pt.length-2)*g);d.a(1,3);for(k=0;k<n;k++)p.push(X(pt[k][0]),Yv(pt[k][1]));d.l(p,O,4.6);if(g>=1)[[4,'He',-2,-14],[16,'O',4,-14],[56,'Fe',0,-14],[120,'Sn',0,-14],[238,'U',4,-16]].forEach(function(z){d.c(X(z[0]),Yv(at(z[0])),5,'K').t(X(z[0])+z[2],Yv(at(z[0]))+z[3],z[1]+'|'+z[1],'K',18)});
 if(i===1)d.a(2,1).c(X(56),Yv(8.8),11,'none',R,4).t(X(56)+20,Yv(7.2),'8.8 MeV|8.8 MeV',R,24).l([X(56)+8,Yv(7.8),X(56)+2,Yv(8.45)],R,2.4);if(i===2)d.a(3,1).t(X(80),Yv(4),'stable|நிலையானவை',G,24);if(i===3)d.a(4,1).t(X(206),Yv(4),'unstable|நிலையற்றவை',R,21);
 var z=(f.c*.35)%1.3;if(i===4){d.a(5,1);var a0=4+z*44;if(z<1)d.c(X(Math.min(50,a0)),Yv(at(Math.min(50,a0))),10,G,'#fff',2);d.v(X(30),Yv(5.2),X(52),Yv(7.8),G,7,{full:1}).t(X(62),Yv(4.4),'fusion|இணைவு',G,26)}if(i===5){d.a(6,1);var a1=236-z*112;if(z<1)d.c(X(Math.max(124,a1)),Yv(at(Math.max(124,a1))),10,P,'#fff',2);d.v(X(215),Yv(5.6),X(150),Yv(7.4),P,7,{full:1}).t(X(200),Yv(4.6),'fission|பிளவு',P,26)}}});

FM.q('u09-q6',{t:['Nuclear force','அணுக்கரு விசை'],q:['Explain in detail the nuclear force.','அணுக்கரு விசையைப் பற்றி விளக்குக.'],c:{F:R},
s:r`# A question | ஒரு கேள்வி
~ Like charges repel. Then why does the nucleus not break? | ஒத்த மின்துகள்கள் விலக்கும். பின் ஏன் அணுக்கரு உடைவதில்லை?
The nucleus contains protons and neutrons. The protons are only a few fermi ($10^{-15}$ m) apart. So they repel each other very strongly. | அணுக்கருவில் புரோட்டான்களும் நியூட்ரான்களும் உள்ளன. புரோட்டான்கள் சில ஃபெர்மி ($10^{-15}$ m) தொலைவிலேயே உள்ளன. எனவே அவை ஒன்றையொன்று மிக வலிமையாக விலக்குகின்றன.
For two protons $10^{-15}$ m apart, | $10^{-15}$ m இடைவெளியில் உள்ள இரு புரோட்டான்களுக்கு,
= F = k⟨q^2¦r^2⟩ = 9 × 10^9 × ⟨(1.6 × 10^{-19})^2¦(10^{-15})^2⟩ ≈ 230 "N"
The acceleration of a proton due to this force is about $1.4 × 10^{29}$ m s⁻². If this were the only force, the nucleus would fly apart in an instant. | இவ்விசையால் புரோட்டானின் முடுக்கம் சுமார் $1.4 × 10^{29}$ m s⁻². இவ்விசை மட்டுமே இருந்தால் அணுக்கரு நொடியில் சிதறிவிடும்.
# Strong nuclear force | வலிமையான அணுக்கரு விசை
~ This strong pull holds the nucleons together. | இந்த வலிமையான கவர்ச்சி நியூக்ளியான்களைப் பிணைத்து வைக்கிறது.
So there must be a strong attractive force between the nucleons which overcomes the repulsive Coulomb force. This is called the strong nuclear force. | எனவே கூலூம் விலக்கு விசையை விஞ்சும் வலிமையான கவர்ச்சி விசை நியூக்ளியான்களுக்கு இடையே இருக்க வேண்டும். இது வலிமையான அணுக்கரு விசை எனப்படும்.
# (i) Short range, strongest | (i) குறுகிய எல்லை, மிக வலிமையானது
~ It acts only up to a few fermi. | சில ஃபெர்மி தொலைவு வரை மட்டுமே செயல்படும்.
It is of very short range, acting only up to a distance of a few fermi. | இது மிகக் குறுகிய எல்லை கொண்டது; சில ஃபெர்மி தொலைவு வரை மட்டுமே செயல்படும்.
Inside the nucleus the Coulomb force and the gravitational force are much weaker than the nuclear force. So it is the strongest force in nature. | அணுக்கருவினுள் கூலூம் விசையும் ஈர்ப்பு விசையும் அணுக்கரு விசையை விட மிகவும் வலிமை குறைந்தவை. எனவே இயற்கையிலேயே மிக வலிமையான விசை இதுவே.
# (ii) Same for all nucleon pairs | (ii) அனைத்து நியூக்ளியான் இணைகளுக்கும் சமம்
~ p–p, p–n, n–n: equal strength | p–p, p–n, n–n: சம வலிமை
It is attractive and acts with equal strength between proton-proton, proton-neutron and neutron-neutron. | இது கவர்ச்சி விசை. புரோட்டான்–புரோட்டான், புரோட்டான்–நியூட்ரான், நியூட்ரான்–நியூட்ரான் இடையே சம வலிமையுடன் செயல்படும்.
# (iii) No action on electrons | (iii) எலக்ட்ரான்கள் மீது செயல்படாது
It does not act on the electrons. So it does not alter the chemical properties of the atom. | இது எலக்ட்ரான்கள் மீது செயல்படாது. எனவே அணுவின் வேதியியல் பண்புகளை மாற்றாது.`,
d:function(d,f){var i=f.i,k,y=210,j=3*S(f.c*3);
 if(i===0){d.a(1);d.a(1,1);proton(d,220-Math.abs(j),y,44);proton(d,360+Math.abs(j),y,44);d.v(166,y,70,y,R,8).v(414,y,510,y,R,8).t(290,y-90,'repel|விலக்கு',R,24).dm(220,y+80,360,y+80,'10^{-15} m','K').a(1,2).m(290,390,'F ≈ 230 N',R,34);return}
 if(i===1){d.a(2);nuc(d,290,y,26,12,22,{sh:f.c*.4});d.a(2,1);for(k=0;k<8;k++){var a=k*45*D;d.v(290+190*C(a),y+190*S(a)*.95,290+140*C(a),y+140*S(a)*.95,G,6)}d.t(290,440,'strong attraction|வலிமையான கவர்ச்சி',G,23);return}
 if(i===2){var q=120+110*(.5-.5*C(f.c*.7)),near=q<160;d.a(3);proton(d,290-q/2-20,y,34);neutron(d,290+q/2+20,y,34);if(near){d.v(290-q/2+22,y,290-8,y,G,8,{full:1}).v(290+q/2-22,y,290+8,y,G,8,{full:1})}d.t(290,y-80,near?'near: strong force|அருகில்: வலிமையான விசை':'far: no force|தொலைவில்: விசை இல்லை',near?G:'M',23);d.a(3,2);[['nuclear|அணுக்கரு',250,G],['Coulomb|கூலூம்',60,R],['gravity|ஈர்ப்பு',4,'#5b6b86']].forEach(function(z,m){d.r(210,330+m*40,z[1],24,z[2],null,0,4).t(130,349+m*40,z[0],z[2],19)});return}
 if(i===3){d.a(4);[[90,'pp','p – p'],[210,'pn','p – n'],[330,'nn','n – n']].forEach(function(z,m){d.a(4,1,m*.6);var f1=z[1][0]==='p'?proton:neutron,f2=z[1][1]==='p'?proton:neutron;f1(d,170,z[0],32);f2(d,350,z[0],32);d.v(208,z[0],254,z[0],G,7).v(312,z[0],266,z[0],G,7).m(470,z[0]+9,z[2],'K',27)});d.a(4,1,2).t(290,430,'equal strength|சம வலிமை',G,23);return}
 d.a(5);nuc(d,290,y,14,7,13);d.c(290,y,150,'none','#9aa9bf',2.4,1);for(k=0;k<3;k++){var a=f.c*.9+k*2.094;e1(d,290+150*C(a),y-150*S(a),11)}d.c(290,y,72,'none',G,4);d.a(5,1).t(290,y+104,'nuclear force only here|அணுக்கரு விசை இங்கு மட்டும்',G,20).t(290,430,'electrons are not affected|எலக்ட்ரான்கள் பாதிக்கப்படுவதில்லை',B,21)}});
