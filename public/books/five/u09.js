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
 for(var n=1;n<=(i||0);n++){d.a(n+1,n===i?1:0);for(k=0;k<3;k++){var m=n+1+k;if(m>7)break;var x=90+(n-1)*92+k*24;d.a(n+1,n===i?1:0,n===i?k*.6:0);d.v(x,Y1[m],x,Y1[n]-4,n===i||i===5?cs[n]:'#c3cbd8',n===i?4.6:i===5?3:2.4)}if(i===5&&n<5)d.a(6,0).t([0,114,214,322,414][n],Y1[n]+[0,20,20,19,15][n],nm[n],cs[n],[0,18,18,17,14][n])}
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

function burst(d,x,y,rr,c){for(var k=0;k<10;k++){var a=k*36*D;d.l([x+rr*C(a),y+rr*S(a),x+(rr+16)*C(a),y+(rr+16)*S(a)],c||Y,4)}}
function decay(d,f,o){ /* parent on the left, daughter + particles on the right */
 var T=o.T||5,p=(f.c%T)/T,q=Math.max(0,(p-.3)/.7),y=o.y||190;
 if(p<.3)nuc(d,190,y,o.n,o.z,o.s||12,{sh:f.c*1.6});else{nuc(d,190-26*q,y,o.n2||o.n,o.z2||o.z,o.s||12);if(q<.16)burst(d,190,y,74,Y);(o.out||[]).forEach(function(w){w(d,q,y)})}}

FM.q('u09-q7',{t:['Alpha decay','ஆல்பா சிதைவு'],q:['Discuss the alpha decay process with example.','ஆல்பா சிதைவு நிகழ்வினை எடுத்துக்காட்டுடன் விளக்குக.'],c:{Q:R},
s:r`# What happens | நிகழ்வது என்ன
~ An alpha particle is a helium nucleus: 2 protons + 2 neutrons. | ஆல்பா துகள் என்பது ஹீலியம் அணுக்கரு: 2 புரோட்டான் + 2 நியூட்ரான்.
When an unstable nucleus emits an α particle ($\n{4}{2}"He"$), it loses two protons and two neutrons. | நிலைத்தன்மையற்ற அணுக்கரு α–துகளை ($\n{4}{2}"He"$) வெளியிடும்போது, இரு புரோட்டான்களையும் இரு நியூட்ரான்களையும் இழக்கிறது.
So its atomic number $Z$ decreases by 2 and its mass number $A$ decreases by 4. | எனவே அணு எண் $Z$ இரண்டும், நிறை எண் $A$ நான்கும் குறையும்.
! \n{"A"}{"Z"}X → \n{"A−4"}{"Z−2"}Y + \n{4}{2}"He"
$X$ is the parent nucleus and $Y$ is the daughter nucleus. | $X$ என்பது தாய் அணுக்கரு, $Y$ என்பது சேய் அணுக்கரு.
# Example | எடுத்துக்காட்டு
~ Uranium changes to thorium. | யுரேனியம், தோரியமாக மாறுகிறது.
Uranium $\n{238}{92}"U"$ decays to thorium $\n{234}{90}"Th"$ by emitting an α particle. | யுரேனியம் $\n{238}{92}"U"$, α–துகளை உமிழ்ந்து தோரியம் $\n{234}{90}"Th"$ ஆகச் சிதைவுறுகிறது.
= \n{238}{92}"U" → \n{234}{90}"Th" + \n{4}{2}"He"
# Disintegration energy | சிதைவு ஆற்றல்
~ The lost mass comes out as energy. | இழந்த நிறை ஆற்றலாக வெளிப்படுகிறது.
The total mass of the daughter nucleus and the α particle is less than the mass of the parent nucleus. | சேய் அணுக்கரு மற்றும் α–துகளின் மொத்த நிறை, தாய் அணுக்கருவின் நிறையை விடக் குறைவு.
= Δm = m_X - m_Y - m_α
This difference in mass is released as energy, called the disintegration energy $Q$. | இந்த நிறை வேறுபாடு ஆற்றலாக வெளிப்படுகிறது. இது சிதைவு ஆற்றல் $Q$ எனப்படும்.
! Q = (m_X - m_Y - m_α)c^2
# When does it happen? | எப்போது நிகழும்?
~ Most of the energy goes to the light α particle. | பெரும்பகுதி ஆற்றல் இலேசான α–துகளுக்குச் செல்கிறது.
For spontaneous decay $Q$ > 0. If the parent is at rest, $Q$ is the total kinetic energy of the daughter nucleus and the α particle. | தன்னியல்பான சிதைவுக்கு $Q$ > 0. தாய் அணுக்கரு ஓய்வில் இருந்தால், $Q$ என்பது சேய் அணுக்கரு மற்றும் α–துகளின் மொத்த இயக்க ஆற்றல்.
If $Q$ < 0, the decay cannot occur on its own; energy must be supplied. | $Q$ < 0 எனில் சிதைவு தன்னிச்சையாக நிகழாது; ஆற்றல் அளிக்க வேண்டும்.`,
d:function(d,f){var i=f.i,al=function(d,q,y){var x=232+q*270;nuc(d,x,y,4,2,12)};
 if(i===2){d.a(3);d.l([290,80,290,330],'K',5).l([240,330,340,330],'K',5).l([130,98,450,62],'K',5);d.l([76,236,130,98,184,236],'K',2).l([386,200,450,62,514,200],'K',2).path('M70,236 H190 L170,262 H90 Z','K',2.4,{f:'#dfe6f1'}).path('M380,200 H520 L500,226 H400 Z','K',2.4,{f:'#dfe6f1'});nuc(d,130,196,24,10,8);nuc(d,430,163,20,8,8);nuc(d,488,183,4,2,8);d.t(130,296,'parent|தாய்','K',21).t(450,260,'daughter + α|சேய் + α','K',21);d.a(3,1).r(180,370,220,50,'#fff3cf',Y,3,10).m(290,404,'Δm → Q',R,30);return}
 d.a(i+1);decay(d,f,{n:30,z:13,n2:26,z2:11,y:190,out:[al]});var p=(f.c%5)/5;d.t(170,310,p<.3?'parent X|தாய் X':'daughter Y|சேய் Y','K',22);if(p>.42)d.t(420,260,'α particle|α துகள்',R,22);
 if(i===0){d.a(1,1);d.t(290,370,'Z − 2 , A − 4|Z − 2 , A − 4',B,30)}
 if(i===1){d.a(2,1);nl(d,140,390,238,92,'U','K',30);d.v(180,380,236,380,'K',5);nl(d,300,390,234,90,'Th','K',30);d.m(366,390,'+','K',28);nl(d,440,390,4,2,'He',R,30)}
 if(i===3){d.a(4,1);if(p>.42){d.v(96,190,40,190,G,5,{full:1});d.v(400,130,520,130,G,8,{full:1})}d.t(290,390,'Q = total kinetic energy|Q = மொத்த இயக்க ஆற்றல்',G,23)}}});

FM.q('u09-q8',{t:['Beta decay','பீட்டா சிதைவு'],q:['Discuss the beta decay process with examples.','பீட்டா சிதைவு நிகழ்வினை எடுத்துக்காட்டுடன் விளக்குக.'],c:{},
s:r`# What is beta decay? | பீட்டா சிதைவு என்றால் என்ன?
~ The positron is the antiparticle of the electron: same mass, charge $+e$. | பாசிட்ரான் எலக்ட்ரானின் எதிர்த்துகள்: அதே நிறை, $+e$ மின்னூட்டம்.
In beta decay a radioactive nucleus emits either an electron or a positron. | பீட்டா சிதைவின்போது, கதிரியக்க அணுக்கரு எலக்ட்ரான் அல்லது பாசிட்ரானை வெளிவிடுகிறது.
If an electron ($e^-$) is emitted it is $β^-$ decay. If a positron ($e^+$) is emitted it is $β^+$ decay. | எலக்ட்ரான் ($e^-$) வெளியிடப்பட்டால் $β^-$ சிதைவு; பாசிட்ரான் ($e^+$) வெளியிடப்பட்டால் $β^+$ சிதைவு.
# β⁻ decay | β⁻ சிதைவு
~ A neutron changes into a proton. | ஒரு நியூட்ரான் புரோட்டானாக மாறுகிறது.
The atomic number increases by one. The mass number remains the same. | அணு எண் ஒன்று அதிகரிக்கும். நிறை எண் மாறாது.
= \n{"A"}{"Z"}X → \n{"A"}{"Z+1"}Y + e^- + \o{ν}
One neutron in the nucleus converts into a proton by emitting an electron and an antineutrino ($\o{ν}$). | அணுக்கருவில் உள்ள ஒரு நியூட்ரான், எலக்ட்ரானையும் எதிர் நியூட்ரினோவையும் ($\o{ν}$) வெளியிட்டுப் புரோட்டானாக மாறுகிறது.
= n → p + e^- + \o{ν}
# Example of β⁻ decay | β⁻ சிதைவுக்கு எடுத்துக்காட்டு
~ Carbon changes to nitrogen. | கார்பன், நைட்ரஜனாக மாறுகிறது.
= \n{14}{6}"C" → \n{14}{7}"N" + e^- + \o{ν}
# β⁺ decay | β⁺ சிதைவு
~ A proton changes into a neutron. | ஒரு புரோட்டான் நியூட்ரானாக மாறுகிறது.
The atomic number decreases by one. The mass number remains the same. | அணு எண் ஒன்று குறையும். நிறை எண் மாறாது.
= \n{"A"}{"Z"}X → \n{"A"}{"Z−1"}Y + e^+ + ν
One proton in the nucleus converts into a neutron by emitting a positron and a neutrino ($ν$). | அணுக்கருவில் உள்ள ஒரு புரோட்டான், பாசிட்ரானையும் நியூட்ரினோவையும் ($ν$) வெளியிட்டு நியூட்ரானாக மாறுகிறது.
= p → n + e^+ + ν
# Example of β⁺ decay | β⁺ சிதைவுக்கு எடுத்துக்காட்டு
~ Sodium changes to neon. | சோடியம், நியானாக மாறுகிறது.
= \n{22}{11}"Na" → \n{22}{10}"Ne" + e^+ + ν
# Important point | முக்கியக் குறிப்பு
The electron or positron does not come from inside the nucleus. It is produced only when the neutron changes into a proton or the proton changes into a neutron. | எலக்ட்ரானோ பாசிட்ரானோ அணுக்கருவினுள் இருந்ததில்லை. நியூட்ரான் புரோட்டானாகவோ, புரோட்டான் நியூட்ரானாகவோ மாறும்போது மட்டுமே அவை உருவாகின்றன.`,
d:function(d,f){var i=f.i,plus=i===3||i===4,T=5,p=(f.c%T)/T,q=Math.max(0,(p-.3)/.7);
 function beta(x,y,pos){if(pos){d.c(x,y,11,'#e88b1a','#fff',2).l([x-5,y,x+5,y],'#fff',2.6).l([x,y-5,x,y+5],'#fff',2.6)}else e1(d,x,y,11)}
 function nu(x,y){d.c(x,y,6,'#7a8aa3','#fff',1.6)}
 if(i===0){d.a(1);nuc(d,150,150,16,7,12);nuc(d,150,340,16,8,12);d.a(1,1);var z=(f.c*.4)%1;d.l([215,150,540,150],'M',1.6,{d:1}).l([215,340,540,340],'M',1.6,{d:1});beta(220+300*z,150);beta(220+300*z,340,1);d.t(390,116,'electron → β⁻ decay|எலக்ட்ரான் → β⁻ சிதைவு',B,21).t(390,306,'positron → β⁺ decay|பாசிட்ரான் → β⁺ சிதைவு',O,21);return}
 if(i===1||i===3){d.a(i+1);nuc(d,165,150,22,plus?11:9,13,{sh:p<.3?f.c*1.6:0});if(q>0){if(q<.16)burst(d,165,150,72,Y);beta(230+q*300,150-q*70,plus);nu(230+q*320,150+q*60);if(q>.3){d.m(230+q*300,118-q*70,plus?'e^+':'e^-',plus?O:B,26);if(plus)d.m(230+q*320,186+q*60,'ν','#5b6b86',26);else anu(d,230+q*320,186+q*60)}}
  d.a(i+1,3);var a=plus?proton:neutron,b=plus?neutron:proton;a(d,120,360,34);d.v(176,360,250,360,'K',5);b(d,306,360,34);d.m(120,424,plus?'p':'n','K',28).m(306,424,plus?'n':'p','K',28);d.a(i+1,3,.6);d.m(368,370,'+','K',28);beta(410,360,plus);d.m(410,424,plus?'e^+':'e^-',plus?O:B,28).m(454,370,'+','K',28);nu(500,360);if(plus)d.m(500,424,'ν','#5b6b86',28);else anu(d,500,424,28);return}
 if(i===2||i===4){d.a(i+1);var A=plus?22:14,Z=plus?11:6,s=plus?14:16;nuc(d,150,180,A,Z,s,{sh:p<.3?f.c*1.6:0});d.v(238,180,320,180,'K',6);nuc(d,420,180,A,Z+(plus?-1:1),s);d.t(150,310,plus?'sodium|சோடியம்':'carbon|கார்பன்','K',23).t(420,310,plus?'neon|நியான்':'nitrogen|நைட்ரஜன்','K',23).t(150,345,(plus?'11':'6')+' p , '+(plus?'11':'8')+' n|'+(plus?'11':'6')+' p , '+(plus?'11':'8')+' n','M',21).t(420,345,(plus?'10':'7')+' p , '+(plus?'12':'7')+' n|'+(plus?'10':'7')+' p , '+(plus?'12':'7')+' n','M',21);var w=(f.c*.4)%1;beta(280+w*180,140-w*100,plus);nu(280+w*220,215+w*0+w*60);return}
 d.a(6);var g=(f.c%4)/4;[[0,150],[1,340]].forEach(function(h){var y=h[1],a=h[0]?proton:neutron,b=h[0]?neutron:proton;if(g<.4)a(d,180,y,40);else{b(d,180,y,40);var k=(g-.4)/.6;if(k<.2)burst(d,180,y,46,Y);beta(230+k*280,y-20,h[0]);nu(230+k*290,y+24)}});d.t(180,216,'neutron → proton|நியூட்ரான் → புரோட்டான்','K',19).t(180,410,'proton → neutron|புரோட்டான் → நியூட்ரான்','K',19)}});

FM.q('u09-q9',{t:['Gamma emission','காமா உமிழ்வு'],q:['Discuss the gamma emission process with example.','காமா உமிழ்வு நிகழ்வினை எடுத்துக்காட்டுடன் விளக்குக.'],c:{},
s:r`# Excited nucleus | கிளர்வு நிலை அணுக்கரு
~ The nucleus also has energy levels, like an atom. | அணுவைப் போல அணுக்கருவுக்கும் ஆற்றல் மட்டங்கள் உள்ளன.
In α and β decay the daughter nucleus is in the excited state most of the time. The life time of the excited state is about $10^{-11}$ s. | α மற்றும் β சிதைவுகளில் சேய் அணுக்கரு பெரும்பாலும் கிளர்வு நிலையில் காணப்படும். கிளர்வு நிலையின் ஆயுட்காலம் சுமார் $10^{-11}$ s.
# Emission of gamma ray | காமா கதிர் உமிழ்வு
~ γ-ray = photon of very high energy (MeV) | γ–கதிர் = மிக உயர் ஆற்றல் ஃபோட்டான் (MeV)
The excited nucleus returns to the ground state or a lower energy state by emitting highly energetic photons called γ-rays. | கிளர்வு நிலை அணுக்கரு, γ–கதிர்கள் எனப்படும் உயர் ஆற்றல் ஃபோட்டான்களை வெளியிட்டு அடி நிலைக்கோ குறைந்த ஆற்றல் நிலைக்கோ திரும்புகிறது.
When an atom returns to the ground state the photon has energy of the order of a few eV. When a nucleus returns, the photon has energy of the order of MeV. | அணு அடி நிலைக்குத் திரும்பும்போது வெளிவரும் ஃபோட்டானின் ஆற்றல் சில eV. அணுக்கரு திரும்பும்போது அது MeV அளவில் இருக்கும்.
! \n{"A"}{"Z"}X^* → \n{"A"}{"Z"}X + "gamma (γ) rays|காமா (γ) கதிர்கள்"
The asterisk (*) means excited nucleus. There is no change in the mass number or atomic number. | உடுக்குறி (*) கிளர்வு நிலை அணுக்கருவைக் குறிக்கும். நிறை எண்ணிலும் அணு எண்ணிலும் மாற்றம் இல்லை.
# Example: boron, first way | எடுத்துக்காட்டு: போரான், முதல் வழி
~ Boron goes directly to the ground state of carbon. | போரான் நேரடியாகக் கார்பனின் அடி நிலையை அடைகிறது.
Boron $\n{12}{5}"B"$ can beta decay in two ways. (1) It beta decays directly into the ground state of carbon $\n{12}{6}"C"$ by emitting an electron of maximum energy 13.4 MeV. | போரான் $\n{12}{5}"B"$ இரு வழிகளில் பீட்டா சிதைவுறும். (1) 13.4 MeV பெரும ஆற்றல் கொண்ட எலக்ட்ரானை வெளியிட்டு நேரடியாகக் கார்பனின் ($\n{12}{6}"C"$) அடி நிலையை அடைகிறது.
# Example: boron, second way | எடுத்துக்காட்டு: போரான், இரண்டாம் வழி
~ Now a gamma photon is also emitted. | இப்போது காமா ஃபோட்டானும் வெளிவருகிறது.
(2) It undergoes beta decay to an excited state of carbon ($\n{12}{6}"C"^*$) by emitting an electron of maximum energy 9.0 MeV. Then it comes to the ground state by emitting a photon of energy 4.4 MeV. | (2) 9.0 MeV பெரும ஆற்றல் கொண்ட எலக்ட்ரானை வெளியிட்டுக் கிளர்வு நிலைக் கார்பனாக ($\n{12}{6}"C"^*$) மாறுகிறது. பின் 4.4 MeV ஆற்றல் கொண்ட ஃபோட்டானை வெளியிட்டு அடி நிலைக்கு வருகிறது.
= \n{12}{5}"B" → \n{12}{6}"C"^* + e^- + \o{ν}
= \n{12}{6}"C"^* → \n{12}{6}"C" + γ`,
d:function(d,f){var i=f.i,T=5,p=(f.c%T)/T;
 if(i<2){d.a(i+1);var ex=i===0||p<.4;nuc(d,200,230,18,8,15,{sh:ex?f.c*2.4:0});if(ex)d.c(200,230,88+4*S(f.c*7),'none',Y,4);d.t(200,360,ex?'excited nucleus|கிளர்வு நிலை அணுக்கரு':'ground state|அடி நிலை',ex?O:G,22);if(i===1&&!ex){pho(d,270,230,560,230,Math.min(1,(p-.4)/.5),P,120,20,14);d.t(430,180,'γ-ray|γ–கதிர்',P,26)}if(i===1){d.a(2,1);d.t(290,430,'photon energy: MeV|ஃபோட்டான் ஆற்றல்: MeV','K',21)}return}
 var yB=70,yE=270,yG=390;d.a(3);d.v(50,420,50,40,'K',2.6).t(50,28,'energy|ஆற்றல்','K',17);d.l([120,yB,250,yB],'K',5);nl(d,190,yB-16,12,5,'B','K',26);
 d.l([330,yG,520,yG],'K',5);nl(d,552,yG+10,12,6,'C','K',26);d.l([230,yE,430,yE],i===3?O:'#aab6c8',5);if(i===3)nl(d,466,yE+10,12,6,'C*',O,26);
 d.a(3,1);if(i===2){d.v(235,yB+4,400,yG-4,B,6);var u=p;e1(d,260+u*230,150-u*60,11);d.t(400,200,'e⁻ : 13.4 MeV|e⁻ : 13.4 MeV',B,22)}
 if(i===3){d.l([235,yB+4,400,yG-4],'#c3cbd8',2.6);d.a(4,1);d.v(160,yB+4,300,yE-4,B,6);if(p<.45)e1(d,140-p*150+40,190-p*30,11);d.t(130,210,'e⁻ : 9.0 MeV|e⁻ : 9.0 MeV',B,20);d.a(4,1,2);d.v(370,yE+4,370,yG-4,P,6);if(p>.4)pho(d,390,330,565,330,(p-.4)/.6,P,70,16,9);d.t(270,340,'γ : 4.4 MeV|γ : 4.4 MeV',P,21)}}});

FM.q('u09-q10',{t:['Law of radioactivity','கதிரியக்கச் சிதைவு விதி'],q:['Obtain the law of radioactivity.','கதிரியக்க சிதைவு விதியினைத் தருவிக்க.'],c:{λ:R,'N_0':B,N:G},
s:r`# Statement | கூற்று
~ We cannot say which nucleus will decay next; only how many. | அடுத்து எந்த அணுக்கரு சிதையும் எனக் கூற இயலாது; எத்தனை என்று மட்டுமே கூறலாம்.
At any instant $t$, the number of decays per unit time, called the rate of decay $⟨dN¦dt⟩$, is proportional to the number of nuclei ($N$) at the same instant. | எந்தவொரு கணத்திலும் ஓரலகு நேரத்தில் நடைபெறும் சிதைவுகளின் எண்ணிக்கை (சிதைவு வீதம் $⟨dN¦dt⟩$), அக்கணத்தில் உள்ள அணுக்கருக்களின் எண்ணிக்கைக்கு ($N$) நேர்த்தகவில் இருக்கும்.
= -⟨dN¦dt⟩ ∝ N
The negative sign shows that $N$ decreases with time. | எதிர்க்குறி, நேரம் செல்லச்செல்ல $N$ குறைவதைக் காட்டுகிறது.
# Decay constant | சிதைவு மாறிலி
= ⟨dN¦dt⟩ = -λN #1
$λ$ is the decay constant. It is different for different radioactive samples. | $λ$ என்பது சிதைவு மாறிலி. இது வெவ்வேறு கதிரியக்கப் பொருள்களுக்கு வெவ்வேறாக இருக்கும்.
= dN = -λN dt #2
# Integration | தொகையிடல்
~ $N_0$: number of nuclei at $t$ = 0 | $N_0$: $t$ = 0 இல் உள்ள அணுக்கருக்களின் எண்ணிக்கை
From (2), | (2) இலிருந்து,
= ⟨dN¦N⟩ = -λ dt
= ∫\I{N_0}{N} ⟨dN¦N⟩ = -∫\I{0}{t} λ dt
= ln\b{⟨N¦N_0⟩} = -λt
Taking exponential on both sides, | இருபுறமும் அடுக்குக்குறி மதிப்பைப் பெற,
! N = N_0e^{-λt}
# Meaning | பொருள்
~ $T_{1/2}$: half life. In each half life, half of the nuclei decay. | $T_{1/2}$: அரை ஆயுட்காலம். ஒவ்வொரு அரை ஆயுட்காலத்திலும் பாதி அணுக்கருக்கள் சிதையும்.
This is the law of radioactive decay. $N$ is the number of undecayed nuclei at any time $t$. | இதுவே கதிரியக்கச் சிதைவு விதி. $N$ என்பது $t$ நேரத்தில் சிதைவடையாமல் இருக்கும் அணுக்கருக்களின் எண்ணிக்கை.
The number of atoms decreases exponentially with time. So the time taken for all the radioactive nuclei to decay is infinite. | நேரம் ஆக ஆக அணுக்களின் எண்ணிக்கை அடுக்குக்குறி முறைப்படி குறையும். எனவே அனைத்துக் கதிரியக்க அணுக்கருக்களும் சிதைவடைய முடிவிலா காலம் ஆகும்.`,
d:function(d,f){var i=f.i,k,T=9,tt=(f.c%T)/T*4;
 if(i<2||i===2){d.a(1);var n=0;for(k=0;k<80;k++){var h=((k*0.61803398875)%1),life=-Math.log(1-h*.985)/Math.LN2,x=90+(k%10)*44,y=70+Math.floor(k/10)*38,alive=tt<life;if(alive)n++;d.c(x,y,13,alive?'#e2574c':'#d5dce6','#fff',1.6);if(!alive&&tt-life<.14)burst(d,x,y,13,Y)}d.t(290,400,'red: not yet decayed|சிவப்பு: இன்னும் சிதையாதவை',R,20).m(290,440,'N = '+n,G,30);return}
 var X=function(t){return 80+t*96},Yv=function(v){return 390-v*330},g=d.p(4,1,.2,3);d.a(4);d.v(80,390,560,390,'K',2.6).v(80,400,80,30,'K',2.6).m(100,36,'N',G,28).m(548,420,'t','K',28);var pts=[];for(k=0;k<=60;k++){var t=4.7*k/60*g;pts.push(X(t),Yv(Math.pow(.5,t)))}d.l(pts,R,5);d.m(50,Yv(1)+8,'N_0',B,26);[1,2,3,4].forEach(function(q){if(g*4.7<q)return;var v=Math.pow(.5,q);d.l([80,Yv(v),X(q),Yv(v),X(q),390],'M',1.8,{d:1}).c(X(q),Yv(v),6,'K').m(X(q)+44,Yv(v)-10,'N_0/'+Math.pow(2,q),B,21).m(X(q),420,(q>1?q:'')+'T_{1/2}','K',19)});if(g>=1){var u=Math.min(4.6,tt*1.15);d.c(X(u),Yv(Math.pow(.5,u)),10,G,'#fff',2)}d.m(400,90,'N = N_0e^{-λt}',R,30)}});

FM.q('u09-q11',{t:['Neutrino and beta decay','நியூட்ரினோவும் பீட்டா சிதைவும்'],q:['Discuss the properties of neutrino and its role in beta decay.','நியூட்ரினோவின் பண்புகளை விளக்கி பீட்டா சிதைவில் அதன் பங்கினை எடுத்துரைக்க.'],c:{},
s:r`# The puzzle | புதிர்
~ If only two particles come out, the electron must have one fixed energy. | இரு துகள்கள் மட்டும் வெளிவந்தால், எலக்ட்ரானுக்கு ஒரே குறிப்பிட்ட ஆற்றல் இருக்க வேண்டும்.
At first it was thought that in β decay a neutron in the parent nucleus emits only an electron. | β சிதைவில் தாய் அணுக்கருவிலுள்ள நியூட்ரான், எலக்ட்ரானை மட்டும் வெளிவிடுவதாக முதலில் கருதப்பட்டது.
= \n{"A"}{"Z"}X → \n{"A"}{"Z+1"}Y + e^-
But the kinetic energy of the electron found in experiments did not match. In α decay the α particles have only certain discrete energies. | ஆனால் ஆய்வில் கிடைத்த எலக்ட்ரானின் இயக்க ஆற்றல் இதனுடன் பொருந்தவில்லை. α சிதைவில் α துகள்கள் குறிப்பிட்ட தனித்தனி ஆற்றல்களை மட்டுமே பெற்றுள்ளன.
# Continuous energy | தொடர்ச்சியான ஆற்றல்
~ Where does the missing energy go? | விடுபட்ட ஆற்றல் எங்கே செல்கிறது?
In β decay the electrons have a continuous range of energies. This seemed to violate the laws of conservation of energy and momentum. | β சிதைவில் எலக்ட்ரான்கள் தொடர்ச்சியான ஆற்றல் மதிப்புகளைப் பெற்றுள்ளன. இது ஆற்றல் மாறா விதியையும் உந்த மாறா விதியையும் மீறுவதாகத் தோன்றியது.
# Role of the neutrino | நியூட்ரினோவின் பங்கு
~ Electron + antineutrino share the energy. | எலக்ட்ரானும் எதிர் நியூட்ரினோவும் ஆற்றலைப் பகிர்ந்துகொள்கின்றன.
In 1931 W. Pauli proposed that a third particle must be present in β decay to carry away the missing energy and momentum. Fermi named it the neutrino. | விடுபட்ட ஆற்றலையும் உந்தத்தையும் எடுத்துச் செல்ல, β சிதைவில் மூன்றாவது துகள் ஒன்று இருக்க வேண்டும் என 1931 இல் பவுலி கூறினார். ஃபெர்மி இதற்கு நியூட்ரினோ எனப் பெயரிட்டார்.
= \n{"A"}{"Z"}X → \n{"A"}{"Z+1"}Y + e^- + \o{ν}
It was finally detected in 1956 by Frederick Reines and Clyde Cowan. | 1956 இல் பிரெடரிக் ரெயின்ஸ், கிளைடு கோவன் ஆகியோர் இதைச் சோதனை மூலம் கண்டறிந்தனர்.
# Properties of neutrino | நியூட்ரினோவின் பண்புகள்
~ Trillions of neutrinos from the Sun pass through our body every second. | சூரியனிலிருந்து ஒவ்வொரு வினாடியும் டிரில்லியன் கணக்கான நியூட்ரினோக்கள் நம் உடலினூடே செல்கின்றன.
(i) It has zero charge. | (i) அதன் மின்னூட்டம் சுழி.
(ii) It has an antiparticle called anti-neutrino. | (ii) அதற்கு எதிர் நியூட்ரினோ என்ற எதிர்த்துகள் உண்டு.
(iii) Recent experiments showed that it has a very tiny mass. | (iii) அண்மைக்கால ஆய்வுகளின்படி அது மிகச்சிறிய நிறை கொண்டது.
(iv) It interacts very weakly with matter. So it is very difficult to detect. | (iv) அது பருப்பொருளுடன் மிகமிகக் குறைந்த அளவே இடைவினை புரிகிறது. எனவே அதைக் கண்டறிவது மிகவும் கடினம்.`,
d:function(d,f){var i=f.i,T=3.4,m=Math.floor(f.c/T),p=(f.c%T)/T,q=Math.max(0,(p-.25)/.75),e=[.3,.75,.5,.9,.2,.6][m%6];
 function nu(x,y,s){d.c(x,y,s||9,'#7a8aa3','#fff',2)}
 if(i===0||i===2){d.a(i+1);nuc(d,170,190,20,9,14,{sh:p<.25?f.c*2:0});if(q>0){if(q<.16)burst(d,170,190,74,Y);var v=i===0?1:.45+e*.6;e1(d,240+q*300*v,190-q*(i?90:0),13);if(i===2)nu(240+q*300*(1.45-e*.6),190+q*90)}if(i===0){d.t(400,150,'electron only?|எலக்ட்ரான் மட்டுமா?',B,23);d.a(1,1);d.t(290,390,'then its energy must be fixed|எனில் ஆற்றல் மாறாததாக இருக்க வேண்டும்','K',20)}
  else{d.t(450,70,'electron|எலக்ட்ரான்',B,22).t(410,330,'antineutrino|எதிர் நியூட்ரினோ','#5b6b86',22);d.a(3,1);var w=360,ee=e;d.r(110,390,w*ee,34,'#cfe0fb',B,2.6).r(110+w*ee,390,w*(1-ee),34,'#dfe6f1','#5b6b86',2.6);d.m(110+w*ee/2,416,'e^-',B,24);anu(d,110+w*ee+w*(1-ee)/2,418,24);d.t(290,456,'total energy is always the same|மொத்த ஆற்றல் எப்போதும் சமம்','K',19)}return}
 if(i===1){d.a(2);d.v(70,390,560,390,'K',2.6).v(70,400,70,60,'K',2.6).t(190,48,'number of electrons|எலக்ட்ரான்களின் எண்ணிக்கை','K',18).t(420,430,'kinetic energy|இயக்க ஆற்றல்','K',19);var P1=[],k,g=d.p(2,1,.2,2.5);for(k=0;k<=50*g;k++){var x=k/50;P1.push(80+x*380,390-900*Math.sqrt(x+.02)*Math.pow(1-x,2)*(x+.35)*1.05)}if(P1.length>3)d.l(P1,B,5);d.l([462,390,462,110],R,3,{d:1}).t(462,96,'expected|எதிர்பார்த்தது',R,20);d.a(2,1,1.5).t(380,190,'found|கிடைத்தது',B,23);return}
 d.a(4);d.c(60,120,40,'#ffd23f',Y,4);burst(d,60,120,48,Y);d.t(66,206,'Sun|சூரியன்',O,20);d.c(400,130,30,'#f6d7bd','K',3).path('M400,162 V290 M400,190 L350,240 M400,190 L450,240 M400,290 L364,370 M400,290 L436,370','K',7);for(var k=0;k<26;k++){var s=((f.c*.5+k*.0385*7)%1),y0=80+(k*47)%300;d.c(120+s*440,y0,3.6,'#7a8aa3')}d.a(4,1);[['charge = 0|மின்னூட்டம் = 0',0],['tiny mass|மிகச்சிறிய நிறை',2],['weak interaction|குறைந்த இடைவினை',3]].forEach(function(z,j){d.a(4,1+z[1]).t(104+j*184,432,z[0],'K',18)})}});

function tree(d,x,y,s,c){d.r(x-9*s,y-70*s,18*s,70*s,'#a9713f','#7a4d24',2,3).c(x,y-98*s,40*s,c||'#5fae6b','K',2).c(x-32*s,y-74*s,27*s,c||'#5fae6b','K',2).c(x+32*s,y-74*s,27*s,c||'#5fae6b','K',2)}
FM.q('u09-q12',{t:['Carbon dating','கார்பன் காலக்கணிப்பு'],q:['Explain the idea of carbon dating.','கார்பன் காலக்கணிப்பை விளக்கவும்.'],c:{R:R,'R_0':B,λ:P},
s:r`# What it is | இது என்ன?
~ $\n{14}{6}"C"$ is radioactive; $\n{12}{6}"C"$ is not. | $\n{14}{6}"C"$ கதிரியக்கத் தன்மை உடையது; $\n{12}{6}"C"$ இல்லை.
Radioactive dating or carbon dating is an important application of beta decay. The age of an ancient object can be found using it. | கதிரியக்கக் காலக்கணிப்பு அல்லது கார்பன் காலக்கணிப்பு என்பது பீட்டா சிதைவின் முக்கியப் பயன்பாடு. இதன் மூலம் பழங்காலப் பொருள்களின் வயதைக் கண்டறியலாம்.
# Living organism | உயிருள்ளவை
~ Taken in and lost: the ratio stays constant. | உட்கவர்வும் சிதைவும் நடப்பதால் விகிதம் மாறாது.
All living organisms absorb carbon dioxide from air. Most of its carbon is $\n{12}{6}"C"$ and a very small fraction is radioactive $\n{14}{6}"C"$. | அனைத்து உயிரினங்களும் காற்றிலிருந்து கார்பன் டையாக்சைடை உட்கவர்கின்றன. அதில் பெரும்பகுதி $\n{12}{6}"C"$; மிகச்சிறிய பகுதி கதிரியக்க $\n{14}{6}"C"$.
The $\n{14}{6}"C"$ in the atmosphere decays, but cosmic rays produce it continuously. So the ratio of $\n{14}{6}"C"$ to $\n{12}{6}"C"$ is constant. | வளிமண்டலத்தில் $\n{14}{6}"C"$ சிதைவடைகிறது; ஆனால் காஸ்மிக் கதிர்கள் அதைத் தொடர்ந்து உருவாக்குகின்றன. எனவே $\n{14}{6}"C"$ க்கும் $\n{12}{6}"C"$ க்கும் உள்ள விகிதம் மாறாமல் இருக்கும்.
= \n{14}{6}"C" : \n{12}{6}"C" = 1.3 × 10^{-12}
# After death | இறந்த பிறகு
~ No new carbon is taken in. | புதிய கார்பன் உட்கவரப்படுவதில்லை.
When the organism dies, it stops absorbing CO₂. The $\n{14}{6}"C"$ in it goes on decaying (half life 5730 years), so the ratio slowly decreases. | உயிரினம் இறந்தவுடன் CO₂ உட்கவர்வது நின்றுவிடும். அதிலுள்ள $\n{14}{6}"C"$ தொடர்ந்து சிதைவதால் (அரை ஆயுட்காலம் 5730 ஆண்டுகள்) விகிதம் மெதுவாகக் குறைகிறது.
# Finding the age | வயதைக் காணுதல்
~ $R_0$: activity when it was alive, $R$: activity now | $R_0$: உயிருடன் இருந்தபோது செயல்பாடு, $R$: இப்போதைய செயல்பாடு
If an ancient tree buried in the ground is dug out and its ratio is measured, the age of the tree can be calculated. | மண்ணில் புதைந்த பழங்கால மரம் ஒன்றைத் தோண்டி எடுத்து, அதன் விகிதத்தை அளந்தால் மரத்தின் வயதைக் கணக்கிடலாம்.
= R = R_0e^{-λt} ⇒ t = ⟨1¦λ⟩ln\b{⟨R_0¦R⟩}
# Example: Keezhadi | எடுத்துக்காட்டு: கீழடி
~ Keezhadi is an excavation site in Sivagangai district. | கீழடி, சிவகங்கை மாவட்டத்தில் உள்ள அகழ்வாராய்ச்சி இடம்.
Charcoal found at Keezhadi in Tamil Nadu was tested by carbon dating. It was found to be about 2500 years old. | தமிழ்நாட்டின் கீழடியில் கிடைத்த கரித்துண்டு கார்பன் காலக்கணிப்பு மூலம் சோதிக்கப்பட்டது. அது சுமார் 2500 ஆண்டுகள் பழமையானது எனக் கண்டறியப்பட்டது.`,
d:function(d,f){var i=f.i,k;
 function bar(x,v,step){d.r(x,110,46,260,'#fff','K',3,6).r(x+3,367-254*v,40,254*v,'#f3b1aa',null,0);nl(d,x+28,94,14,6,'C',R,25)}
 function ground(){d.r(20,372,540,70,'#e6cfae','#a9713f',2.4)}
 if(i===0){d.a(1);nuc(d,170,190,12,6,20);nuc(d,410,190,14,6,20,{sh:f.c*2});d.t(170,310,'6 p + 6 n|6 p + 6 n','K',22).t(410,310,'6 p + 8 n|6 p + 8 n','K',22).t(170,350,'stable|நிலையானது',G,23).t(410,350,'radioactive|கதிரியக்கம்',R,23);var p=(f.c*.35)%1;e1(d,450+p*110,140-p*80,9);return}
 if(i===1){d.a(2);ground();tree(d,220,372,1.7);for(k=0;k<7;k++){var s=(f.c*.28+k/7)%1,x=30+k*8+s*(180-k*4),y=60+k*26+s*(150-k*20);d.c(x,y,8,k===2||k===5?'#e2574c':'#8fa6c8','#fff',1.4)}d.t(96,44,'CO₂|CO₂','K',22);d.a(2,1);bar(450,.8);d.t(474,408,'constant|மாறாது',G,22);return}
 if(i===2){var T=8,u=(f.c%T)/T*3,v=.8*Math.pow(.5,u);d.a(3);ground();d.r(110,392,240,28,'#8a5a2b','#5d3a18',2.4,8);for(k=0;k<16;k++)if(k/16<v/.8)d.c(124+k*14,400+(k%2)*12,5,'#ff7a6b','#fff',1);d.a(3,1);bar(450,v);d.m(200,170,Math.round(u*5730/10)*10+'','K',46).t(200,212,'years after death|இறந்த பின் ஆண்டுகள்','K',21).t(200,60,'half in every 5730 years|5730 ஆண்டுகளுக்கு ஒருமுறை பாதி',R,19);return}
 if(i===3){d.a(4);var X=function(t){return 70+t*150},Yv=function(z){return 360-z*280};d.v(70,360,560,360,'K',2.6).v(70,370,70,40,'K',2.6).m(550,392,'t','K',26);var P1=[];for(k=0;k<=50;k++)P1.push(X(3*k/50),Yv(Math.pow(.5,3*k/50)));d.l(P1,R,4.6);d.m(42,Yv(1)+8,'R_0',B,26);d.a(4,1);var q=1.15*d.p(4,1,.4,2),w=Math.pow(.5,q);d.l([70,Yv(w),X(q),Yv(w),X(q),360],G,3,{d:1}).c(X(q),Yv(w),8,G,'#fff',2).m(46,Yv(w)+8,'R',R,26).t(X(q),392,'age|வயது',G,23).t(370,90,'measure R → find age|R ஐ அள → வயதைக் காண்','K',20);return}
 d.a(5);ground();d.path('M90,372 V250 H470 V372 M90,300 H200 V372 M330,372 V300 H470','#a9713f',9);d.path('M250,366 l18,-34 34,-8 30,16 8,26 Z','K',3,{f:'#333'});for(k=0;k<3;k++)d.c(130+k*34,350,14,'#d08a55','#7a4d24',2.4);d.t(290,300,'charcoal|கரித்துண்டு','K',21);d.a(5,1).t(290,130,'about 2500 years old|சுமார் 2500 ஆண்டுகள்',G,28).t(290,180,'Keezhadi|கீழடி','K',26)}});

FM.q('u09-q13',{t:['Nuclear fission','அணுக்கரு பிளவு'],q:['Discuss the process of nuclear fission and its properties.','அணுக்கரு பிளவு நிகழ்வினையும் அதன் பண்புகளையும் எடுத்துரைக்க.'],c:{Q:R},
s:r`# What is fission? | பிளவு என்றால் என்ன?
~ One heavy nucleus → two smaller nuclei + energy | ஒரு கனமான அணுக்கரு → இரு சிறிய அணுக்கருக்கள் + ஆற்றல்
The process of breaking up of the nucleus of a heavier atom into two smaller nuclei with the release of a large amount of energy is called nuclear fission. Neutrons are also released. | கனமான அணுவின் அணுக்கரு ஒன்று இரு சிறிய அணுக்கருக்களாக, அதிக ஆற்றல் வெளிப்படும் வண்ணம் பிளவுறும் நிகழ்வு அணுக்கரு பிளவு எனப்படும். நியூட்ரான்களும் வெளிவருகின்றன.
It was discovered in 1939 by the German scientists Otto Hahn and F. Strassman. | இதை 1939 இல் ஜெர்மானிய அறிவியல் அறிஞர்கள் ஆட்டோ ஹான், ஸ்டிராஸ்மன் ஆகியோர் கண்டுபிடித்தனர்.
# The steps | படிநிலைகள்
~ The nucleus stretches like a drop and breaks. | அணுக்கரு ஒரு துளி போல நீண்டு உடைகிறது.
A slow neutron is absorbed by uranium. It becomes $\n{236}{92}"U"^*$ in an excited state. This does not last even $10^{-12}$ s. | மெதுவான நியூட்ரானை யுரேனியம் உட்கவர்ந்து, கிளர்வு நிலை $\n{236}{92}"U"^*$ ஆகிறது. இது $10^{-12}$ s கூட நிலைக்காது.
It decays into two daughter nuclei with 2 or 3 neutrons. On average 2.5 neutrons are emitted. | இது 2 அல்லது 3 நியூட்ரான்களுடன் இரு சேய் அணுக்கருக்களாகச் சிதைவுறுகிறது. சராசரியாக 2.5 நியூட்ரான்கள் வெளிவருகின்றன.
# Reactions | வினைகள்
= \n{235}{92}"U" + \n{1}{0}n → \n{236}{92}"U"^* → \n{141}{56}"Ba" + \n{92}{36}"Kr" + 3\n{1}{0}n + Q
= \n{235}{92}"U" + \n{1}{0}n → \n{236}{92}"U"^* → \n{140}{54}"Xe" + \n{94}{38}"Sr" + 2\n{1}{0}n + Q
# Energy released | வெளிப்படும் ஆற்றல்
~ $Q$: energy released in one fission | $Q$: ஒரு பிளவில் வெளிப்படும் ஆற்றல்
The products have less mass than uranium and the neutron. The lost mass is $Δm$ = 0.225303 u. | வினைவிளை பொருள்களின் நிறை, யுரேனியம் மற்றும் நியூட்ரானின் நிறையை விடக் குறைவு. நிறை இழப்பு $Δm$ = 0.225303 u.
= Q = 0.225303 × 931 "MeV" ≈ 200 "MeV"
This energy first appears as kinetic energy of the daughter nuclei and neutrons. Later it becomes heat. | இவ்வாற்றல் முதலில் சேய் அணுக்கருக்கள் மற்றும் நியூட்ரான்களின் இயக்க ஆற்றலாக வெளிப்பட்டு, பின்னர் வெப்பமாகிறது.
# Chain reaction | தொடர் வினை
~ 1 → 3 → 9 → 27 ... | 1 → 3 → 9 → 27 ...
The three neutrons from one fission cause fission in three more nuclei. These give nine neutrons, then 27 and so on. This is called a chain reaction. | ஒரு பிளவில் வெளிவரும் மூன்று நியூட்ரான்கள் மேலும் மூன்று அணுக்கருக்களைப் பிளக்கும். அவை 9 நியூட்ரான்களையும், பின் 27 நியூட்ரான்களையும் தரும். இதுவே தொடர் வினை.
**Uncontrolled:** the neutrons multiply without limit and all the energy is released in a fraction of a second. Example: atom bomb. | **கட்டுப்பாடற்ற தொடர்வினை:** நியூட்ரான்கள் வரையின்றிப் பெருகி, நொடியின் ஒரு பகுதியில் மொத்த ஆற்றலும் வெளிப்படும். எ.கா. அணுகுண்டு.
**Controlled:** the average number of neutrons released in each stage is kept as one. Example: nuclear reactor. | **கட்டுப்பாட்டிலுள்ள தொடர்வினை:** ஒவ்வொரு நிலையிலும் வெளிவரும் நியூட்ரான்களின் சராசரி எண்ணிக்கை ஒன்று என வைக்கப்படும். எ.கா. அணுக்கரு உலை.`,
d:function(d,f){var i=f.i,T=7,p=(f.c%T)/T,k;
 if(i===4){d.a(5);var g=(f.c%6)/6*3.4,cy=220,n0=[[80,cy]],lv=[n0,[],[]];for(k=0;k<3;k++)lv[1].push([270,cy+(k-1)*140]);for(k=0;k<9;k++)lv[2].push([470,cy+(k-4)*47]);[[0,1],[1,3]].forEach(function(q,a){var A=lv[a],Bv=lv[a+1];if(g>a+.3)Bv.forEach(function(b,m){var s=A[Math.floor(m/3)],u=Math.min(1,(g-a-.3)/.7);d.l([s[0],s[1],s[0]+(b[0]-s[0])*u,s[1]+(b[1]-s[1])*u],'#aab6c8',2);if(u<1)neutron(d,s[0]+(b[0]-s[0])*u,s[1]+(b[1]-s[1])*u,7)})});lv.forEach(function(A,a){A.forEach(function(b){var hit=g>a;d.c(b[0],b[1],a===2?17:27,hit?'#ffc36b':'#b9d8bf',hit?O:G,3);if(hit&&g-a<.25)burst(d,b[0],b[1],a===2?20:30,Y)})});d.m(80,450,'1','K',26).m(270,450,'3','K',26).m(470,450,'9','K',26);return}
 d.a(i+1);var y=170;if(p<.22){var q=p/.22;nuc(d,300,y,44,18,13);neutron(d,40+q*170,y,12);d.t(110,y-34,'neutron|நியூட்ரான்','K',19)}else if(p<.42){nuc(d,300,y,45,18,13,{sh:f.c*3});d.c(300,y,104,'none',Y,3);d.t(300,y+146,'excited|கிளர்வு நிலை',O,22)}else if(p<.58){var s=(p-.42)/.16,w=30+s*46;nuc(d,300-w,y,25,10,13,{sh:f.c*3});nuc(d,300+w,y,20,8,13,{sh:f.c*3})}else{var z=(p-.58)/.42;if(z<.2)burst(d,300,y,90,Y);nuc(d,224-z*90,y,25,10,13);nuc(d,376+z*90,y,20,8,13);[[-.5,-1],[.1,1],[.6,-1]].forEach(function(a){neutron(d,300+a[0]*z*160,y+a[1]*(20+z*110),12)});d.t(300,y+190,'two nuclei + neutrons + energy|இரு அணுக்கருக்கள் + நியூட்ரான்கள் + ஆற்றல்',G,19)}
 if(i===2){d.a(3);nl(d,66,430,235,92,'U','K',26);d.m(106,430,'+','K',24).m(140,430,'n','K',26).v(166,422,212,422,'K',5);nl(d,268,430,141,56,'Ba','K',26);d.m(316,430,'+','K',24);nl(d,376,430,92,36,'Kr','K',26);d.m(446,430,'+ 3n + Q','K',26).m(520,430,'',R,24)};if(i===3)d.a(4,1).t(290,430,'Q ≈ 200 MeV|Q ≈ 200 MeV',R,32)}});

FM.q('u09-q14',{t:['Nuclear fusion and energy of stars','அணுக்கரு இணைவும் விண்மீன்களின் ஆற்றலும்'],q:['Discuss the process of nuclear fusion and how energy is generated in stars?','அணுக்கரு இணைவினை விளக்கி விண்மீன்களில் ஆற்றல் உருவாதலை விரிவாக எழுதுக.'],c:{},
s:r`# What is fusion? | இணைவு என்றால் என்ன?
~ Light nuclei join → heavier nucleus + energy | இலேசான அணுக்கருக்கள் இணைதல் → கனமான அணுக்கரு + ஆற்றல்
When two or more light nuclei ($A$ < 20) combine to form a heavier nucleus, it is called nuclear fusion. | குறைந்த நிறை கொண்ட ($A$ < 20) இரண்டு அல்லது அதற்கு மேற்பட்ட அணுக்கருக்கள் இணைந்து அதிக நிறை கொண்ட அணுக்கருவை உருவாக்கும் நிகழ்வு அணுக்கரு இணைவு எனப்படும்.
The mass of the new nucleus is less than the sum of the masses of the original nuclei. This mass difference appears as energy. | புதிய அணுக்கருவின் நிறை, தொடக்க அணுக்கருக்களின் நிறைகளின் கூடுதலை விடக் குறைவு. இந்த நிறை வேறுபாடு ஆற்றலாக வெளிப்படும்.
# Why high temperature? | ஏன் உயர் வெப்பநிலை?
~ Fusion does not occur at room temperature. | அறை வெப்பநிலையில் இணைவு நிகழாது.
When two light nuclei come closer, they are strongly repelled by the Coulomb force. | இலேசான அணுக்கருக்கள் நெருங்கும்போது கூலூம் விலக்கு விசையால் வலிமையாக விலக்கப்படுகின்றன.
To overcome this repulsion the nuclei need enough kinetic energy. This is possible only when the temperature is above $10^7$ K. So it is called thermonuclear fusion. | இவ்விலக்கத்தை மீற அணுக்கருக்களுக்குப் போதிய இயக்க ஆற்றல் தேவை. வெப்பநிலை $10^7$ K க்கு மேல் இருந்தால் மட்டுமே இது சாத்தியம். எனவே இது வெப்ப அணுக்கரு இணைவு எனப்படுகிறது.
# Stars | விண்மீன்கள்
~ The temperature inside the stars is about $10^7$ K. | விண்மீன்களின் உள்ளே வெப்பநிலை சுமார் $10^7$ K.
The energy in every star is from thermonuclear fusion. In most stars, including the Sun, hydrogen fuses into helium. | ஒவ்வொரு விண்மீனிலும் ஆற்றல் வெப்ப அணுக்கரு இணைவால் உருவாகிறது. சூரியன் உட்படப் பெரும்பாலான விண்மீன்களில் ஹைட்ரஜன் இணைந்து ஹீலியமாகிறது.
The Sun’s interior temperature is around $1.5 × 10^7$ K. It converts $6 × 10^{11}$ kg of hydrogen into helium every second. | சூரியனின் உட்பகுதி வெப்பநிலை சுமார் $1.5 × 10^7$ K. ஒவ்வொரு வினாடியும் $6 × 10^{11}$ kg ஹைட்ரஜனை ஹீலியமாக மாற்றுகிறது.
# Proton–proton cycle | புரோட்டான்–புரோட்டான் சுற்று
~ Hans Bethe suggested this for the Sun’s energy. | சூரிய ஆற்றலுக்கு இதை ஹான்ஸ் பெத்தே கூறினார்.
Step 1 | படி 1
= \n{1}{1}"H" + \n{1}{1}"H" → \n{2}{1}"H" + e^+ + ν
Step 2 | படி 2
= \n{1}{1}"H" + \n{2}{1}"H" → \n{3}{2}"He" + γ
Step 3 | படி 3
= \n{3}{2}"He" + \n{3}{2}"He" → \n{4}{2}"He" + \n{1}{1}"H" + \n{1}{1}"H"
The overall energy produced is about 27 MeV. The radiation energy we receive from the Sun is due to these fusion reactions. | வெளிப்படும் மொத்த ஆற்றல் சுமார் 27 MeV. சூரியனிலிருந்து நாம் பெறும் கதிர்வீச்சு ஆற்றல் இவ்விணைவு வினைகளால் உருவாவதே.`,
d:function(d,f){var i=f.i,T=4.5,p=(f.c%T)/T,k;
 function cl(x,y,a){a.forEach(function(z,m){var n=a.length,an=m*2*PI/n+(n===4?.78:n===3?-1.57:0),q=n===1?0:n===2?14:n===3?17:20;(z?proton:neutron)(d,x+q*C(an),y+q*S(an),15)})}
 if(i===0){d.a(1);var y=200;if(p<.5){var q=p/.5;cl(110+q*150,y,[1,0]);cl(470-q*150,y,[1,0])}else{cl(290,y,[1,0,1,0]);var z=(p-.5)/.5;if(z<.7)burst(d,290,y,44+z*90,Y);d.t(290,y+130,'heavier nucleus + energy|கனமான அணுக்கரு + ஆற்றல்',G,22)}return}
 if(i===1){d.a(2);[[130,0],[320,1]].forEach(function(h){var y=h[0],hot=h[1],q;if(hot)d.a(2,1);d.t(290,y-58,hot?'above 10⁷ K: they join|10⁷ K க்கு மேல்: இணைகின்றன':'low temperature: they repel|குறைந்த வெப்பநிலை: விலகுகின்றன',hot?O:B,21);if(!hot){q=Math.abs(p*2-1);cl(230-q*130,y,[1]);cl(350+q*130,y,[1]);if(q<.35){d.v(205-q*130,y,165-q*130,y,R,5,{full:1}).v(375+q*130,y,415+q*130,y,R,5,{full:1})}}else{q=(f.c*1.1)%2;if(q<.7){cl(60+q/.7*200,y,[1]);cl(520-q/.7*200,y,[1])}else{cl(290,y,[1,0]);if(q<1.3)burst(d,290,y,34+(q-.7)*60,Y)}}});return}
 if(i===2){d.a(3);var gr=8*S(f.c*2);d.c(290,215,150+gr,'#fff0b8',null,0).c(290,215,126,'#ffc93c',O,4).c(290,215,58,'#ff8a3c',R,3);burst(d,290,215,164+gr,Y);for(k=0;k<5;k++){var a=k*72*D+f.c*.8,q=(f.c*.7+k*.2)%1;if(q<.6){proton(d,290+C(a)*(40-q*50),215+S(a)*(40-q*50),7)}else burst(d,290+C(a)*12,215+S(a)*12,6,'#fff')}d.t(290,420,'H → He + energy|H → He + ஆற்றல்',R,24).a(3,1).t(290,455,'inside: 1.5 × 10⁷ K|உள்ளே: 1.5 × 10⁷ K','K',20);return}
 var R1=[[80,[1],[1],[1,0],r`e^+ , ν`],[220,[1],[1,0],[1,0,1],'γ'],[360,[1,0,1],[1,0,1],[1,0,1,0],'']];R1.forEach(function(h,m){d.a(4,m*2);var y=h[0],q=Math.min(1,((f.c+m*.5)%3.4)/1.4),don=q>=1;cl(70+q*0,y,h[1]);d.m(126,y+10,'+','K',28);cl(184,y,h[2]);d.v(238,y,304,y,'K',5);d.a(4,m*2+1);cl(364,y,h[3]);if(m<2)d.m(476,y+10,'+ '+h[4],P,25);else{d.m(426,y+10,'+','K',28);cl(466,y,[1]);d.m(500,y+10,'+','K',28);cl(540,y,[1])}nl(d,370,y+64,m+2,m?2:1,m?'He':'H','K',24)});d.a(4,7).t(290,466,'energy ≈ 27 MeV|ஆற்றல் ≈ 27 MeV',R,22)}});

FM.q('u09-q15',{t:['Nuclear reactor','அணுக்கரு உலை'],q:['Describe the working of nuclear reactor with a block diagram.','படத்தின் உதவியுடன் அணுக்கரு உலை வேலை செய்யும் விதத்தை விளக்கவும்.'],c:{},
s:r`# What it is | இது என்ன?
~ First reactor: Chicago, 1942, by Enrico Fermi | முதல் உலை: சிகாகோ, 1942, என்ரிகோ ஃபெர்மி
A nuclear reactor is a system in which nuclear fission takes place in a self-sustained controlled manner. The energy is used for research or for producing electric power. | அணுக்கரு உலை என்பது தற்சார்புடைய, கட்டுக்குள் இருக்கும் வகையில் அணுக்கரு பிளவு நடைபெறும் அமைப்பு. இதன் ஆற்றல் ஆராய்ச்சிக்கோ மின்திறன் உருவாக்கத்திற்கோ பயன்படுகிறது.
# Fuel | எரிபொருள்
The fuel is a fissionable material, usually uranium or plutonium. Natural uranium has only 0.7% of $\n{235}{92}"U"$, so it is enriched to have 2 to 4% of it. | எரிபொருள் என்பது பிளவுக்கு உட்படும் பொருள்; பொதுவாக யுரேனியம் அல்லது புளூட்டோனியம். இயற்கை யுரேனியத்தில் $\n{235}{92}"U"$ 0.7% மட்டுமே உள்ளது. எனவே அது 2–4% ஆகச் செறிவூட்டப்படுகிறது.
A neutron source (beryllium mixed with plutonium or polonium) starts the chain reaction. | தொடர் வினையைத் துவக்க ஒரு நியூட்ரான் மூலம் (புளூட்டோனியம் அல்லது பொலோனியத்துடன் கலந்த பெரிலியம்) தேவை.
# Moderator | தணிப்பான்
~ Fast neutron → slow neutron | வேக நியூட்ரான் → குறைவேக நியூட்ரான்
It converts fast neutrons into slow neutrons, because slow neutrons cause fission easily. Heavy water (D₂O) and graphite are used. | இது வேக நியூட்ரான்களைக் குறைவேக நியூட்ரான்களாக மாற்றுகிறது; குறைவேக நியூட்ரான்களே எளிதில் பிளவை ஏற்படுத்தும். கனநீர் (D₂O), கிராபைட் பயன்படுத்தப்படுகின்றன.
# Control rods | கட்டுப்படுத்தும் தண்டுகள்
~ Rods in: slower. Rods out: faster. | தண்டுகள் உள்ளே: மெதுவாக. வெளியே: வேகமாக.
They adjust the reaction rate by absorbing the extra neutrons. Cadmium or boron is used. | அதிகப்படி நியூட்ரான்களை உட்கவர்ந்து வினை வீதத்தைக் கட்டுப்படுத்துகின்றன. காட்மியம் அல்லது போரான் பயன்படுகிறது.
If the average number of neutrons per fission is equal to one, the reactor is in the critical state. If it is more than one, it becomes super-critical and may explode. | ஒரு பிளவுக்கான சராசரி நியூட்ரான்களின் எண்ணிக்கை ஒன்று எனில் உலை செயல்பாட்டு நிலையில் (critical state) உள்ளது. ஒன்றை விட அதிகமானால் மீச்செயல்பாட்டு நிலையை அடைந்து வெடிக்கக்கூடும்.
# Shielding | தடுப்பு அமைப்பு
A concrete wall of thickness 2 to 2.5 m around the reactor protects us from harmful radiations. | உலையைச் சுற்றி 2 முதல் 2.5 m தடிமனுள்ள கற்காரைச் சுவர், தீங்கு தரும் கதிர்வீச்சுகளிலிருந்து பாதுகாக்கிறது.
# Cooling system and power | குளிர்விக்கும் அமைப்பும் மின்திறனும்
~ Heat → steam → turbine → generator | வெப்பம் → நீராவி → சுழலி → மின்னியற்றி
The coolant removes the heat produced in the reactor core. Water, heavy water or liquid sodium is used. | குளிர்விப்பான், உலையின் உள்ளகத்தில் உருவாகும் வெப்பத்தை நீக்குகிறது. நீர், கனநீர், திரவ சோடியம் பயன்படுகின்றன.
It passes through the fuel block and carries the heat to the steam generator through a heat exchanger. The steam runs the turbines, which produce electricity. | இது எரிபொருள் வழியே சென்று, வெப்பப் பரிமாற்றி மூலம் வெப்பத்தை நீராவி உருவாக்கும் பகுதிக்குக் கடத்துகிறது. நீராவி சுழலிகளை இயக்க, மின்னாற்றல் உற்பத்தியாகிறது.`,
d:function(d,f){var i=f.i,k,on=function(j,c){return i===j?c:'K'},hot='#e2574c',cool='#3b82f6';
 var dn=i===3?46+34*S(f.c*1.3):50;d.a(1);
 d.r(20,90,220,300,i===4?'#cfd6e0':'#eceff4',i===4?R:'#8792a3',i===4?6:2.6,8);if(i===4)for(k=0;k<34;k++)d.c(30+(k*53)%200,(k%2?100:372)+(k*7)%12,2.4,'#7d8798');
 d.r(54,136,152,220,i===2?'#bfe3f7':'#e2f1fb',i===2?B:'K',i===2?5:2.6,6);
 for(k=0;k<4;k++)d.r(68+k*36,196,16,146,i===1?'#5fc46a':'#8bc995',i===1?G:'K',i===1?4:2);
 for(k=0;k<3;k++){d.r(88+k*36,60+dn,10,130,i===3?'#444':'#6b7687',i===3?R:'K',i===3?3:1.6,2)}d.r(80,52+dn,98,10,'#444','K',1.6,3);
 var fast=1-dn/110;for(k=0;k<7;k++){var s=(f.c*(i===2?.5:.35)+k*.143)%1,x=62+(k*41)%136,y=206+((k*67+s*90)%130);d.c(x+20*S(f.c*2+k),y,4,i===2?(k%2?R:B):'#4b5563','#fff',1)}
 if(i>=1&&i<5){d.a(i+1);var L=[null,['fuel|எரிபொருள்',G,'U-235'],['moderator|தணிப்பான்',B,'D₂O, graphite|D₂O, கிராபைட்'],['control rods|கட்டுப்படுத்தும்/தண்டுகள்',R,'cadmium, boron|காட்மியம், போரான்'],['shielding|தடுப்பு அமைப்பு',R,'concrete 2 – 2.5 m|கற்காரை 2 – 2.5 m']][i],ty=[0,290,170,90,370][i],tx=[0,192,204,170,236][i];d.l(i===3?[180,57+dn,300,90]:[tx,ty,300,ty],L[1],3).t(424,ty-8,L[0],L[1],25).t(424,ty+(i===3?58:26),L[2].indexOf('|')<0?L[2]+'|'+L[2]:L[2],'K',20);if(i===2){d.c(330,250,8,R,'#fff',1).v(344,250,396,250,R,4).t(420,257,'fast|வேகம்',R,18);d.c(330,300,8,B,'#fff',1).v(344,300,368,300,B,4).t(420,307,'slow|மெதுவாக',B,18)}return}
 d.a(i===5?6:1);var g1=[206,176,300,176,300,200,300,320,206,320];
 d.r(262,150,96,200,'#e9f4fc','K',2.6,8);d.r(414,150,62,56,'#fff',on(5,O),3,6);d.r(502,150,66,56,'#fff',on(5,G),3,6);d.r(404,270,82,70,'#e2f1fb','K',2.6,6);
 d.l([206,176,300,176],hot,6).l([300,176,320,196,280,216,320,236,280,256,320,276,280,296,300,316],i>=0?O:'K',5).l([300,316,300,330,206,330],cool,6);
 d.path('M340,150 V120 H445 V150','#8aa0bd',6).l([476,178,502,178],'K',6).l([445,206,445,270],'#8aa0bd',6).path('M404,310 H358',cool,6);
 var fl=function(p,c,n){var tot=0,j,seg=[];for(j=2;j<p.length;j+=2){var Lk=Math.hypot(p[j]-p[j-2],p[j+1]-p[j-1]);seg.push(Lk);tot+=Lk}for(var m=0;m<n;m++){var s=((f.c*60+m*tot/n)%tot);for(j=0;s>seg[j];j++)s-=seg[j];var u=s/seg[j];d.c(p[2*j]+(p[2*j+2]-p[2*j])*u,p[2*j+1]+(p[2*j+3]-p[2*j+1])*u,4.4,'#fff',c,2)}};fl([206,176,300,176,320,196,280,216,320,236,280,256,320,276,280,296,300,316,300,330,206,330],R,9);fl([340,150,340,120,445,120,445,150],'#5b6b86',4);fl([445,206,445,270],'#5b6b86',2);
 var a=f.c*3;d.c(445,178,20,'#dfe6f1','K',2);for(k=0;k<3;k++)d.l([445-18*C(a+k*PI/3),178-18*S(a+k*PI/3),445+18*C(a+k*PI/3),178+18*S(a+k*PI/3)],'K',2.4);d.c(535,178,18,'#fff3cf',Y,2.6).m(535,186,'G','K',20);
 d.t(310,376,'heat exchanger|வெப்பப்/பரிமாற்றி','K',16).t(400,104,'steam|நீராவி','#5b6b86',17).t(462,232,'','K',16).t(500,136,'turbine|சுழலி','K',16).t(530,232,'generator|மின்னியற்றி','K',16).t(445,312,'condenser|குளிர்வி','K',15).t(130,420,'reactor|உலை','K',19)}});

FM.q('u09-q16',{t:['Four fundamental forces','நான்கு அடிப்படை விசைகள்'],q:['Discuss in detail the four fundamental forces.','நான்கு அடிப்படை விசைகளைப் பற்றி விரிவாக எழுதவும்.'],c:{},
s:r`# Four forces in nature | இயற்கையின் நான்கு விசைகள்
There are four fundamental forces in nature: gravitational, electromagnetic, strong nuclear and weak nuclear force. | இயற்கையில் நான்கு அடிப்படை விசைகள் உள்ளன: ஈர்ப்பு விசை, மின்காந்த விசை, வலிமையான அணுக்கரு விசை, வலிமை குன்றிய அணுக்கரு விசை.
# (i) Gravitational force | (i) ஈர்ப்பு விசை
~ Attraction between any two masses | எந்த இரு நிறைகளுக்கும் இடையே கவர்ச்சி
It exists between any two masses and is universal in nature. | இது எந்த இரு நிறைகளுக்கும் இடையே செயல்படும்; அனைத்துக்கும் பொதுவானது.
Our planets are bound to the Sun through the gravitational force of the Sun. | சூரியனின் ஈர்ப்பு விசையால்தான் கோள்கள் சூரியனைச் சுற்றி வருகின்றன.
# (ii) Electromagnetic force | (ii) மின்காந்த விசை
~ Attraction or repulsion between charges | மின்துகள்களுக்கு இடையே கவர்ச்சி அல்லது விலக்கு
It acts between two charged particles. | இது இரு மின்துகள்களுக்கு இடையே செயல்படும்.
It plays an important role in most of our day-to-day events. | நம் அன்றாட நிகழ்வுகளில் பெரும்பாலானவற்றில் இது முக்கியப் பங்காற்றுகிறது.
# (iii) Strong nuclear force | (iii) வலிமையான அணுக்கரு விசை
~ Strongest force, very short range | மிக வலிமையான விசை, மிகக் குறுகிய எல்லை
It acts between two nucleons (protons and neutrons). | இது இரு நியூக்ளியான்களுக்கு (புரோட்டான், நியூட்ரான்) இடையே செயல்படும்.
It is responsible for the stability of the nucleus. | அணுக்கருவின் நிலைத்தன்மைக்கு இதுவே காரணம்.
# (iv) Weak nuclear force | (iv) வலிமை குன்றிய அணுக்கரு விசை
~ Shorter range than the strong nuclear force | அணுக்கரு விசையை விடக் குறைந்த எல்லை
It acts at distances even shorter than the strong nuclear force. | இது அணுக்கரு விசையை விடக் குறைந்த தொலைவுகளிலேயே செயல்படும்.
It plays an important role in beta decay and in the energy production of stars. During the fusion of hydrogen into helium in the Sun, neutrinos and enormous radiations are produced through the weak force. | பீட்டா சிதைவு, விண்மீன்களில் ஆற்றல் உருவாதல் ஆகியவற்றில் முக்கியப் பங்காற்றுகிறது. சூரியனில் ஹைட்ரஜன் ஹீலியமாகும்போது நியூட்ரினோக்களும் ஏராளமான கதிர்வீச்சும் இவ்விசையினாலேயே உருவாகின்றன.
# All four around us | நம்மைச் சுற்றி நான்கும்
~ Gravity: the Sun and planets. Electromagnetic: atoms. Strong: nucleus. Weak: beta decay. | ஈர்ப்பு: சூரியனும் கோள்களும். மின்காந்தம்: அணுக்கள். வலிமை: அணுக்கரு. மென்விசை: பீட்டா சிதைவு.
Gravitational, electromagnetic, strong and weak forces are the fundamental forces of nature. Even our life on Earth depends on all of them. | ஈர்ப்பு, மின்காந்த, வலிமையான மற்றும் வலிமை குன்றிய விசைகளே இயற்கையின் அடிப்படை விசைகள். புவியில் நம் வாழ்வும் இவை அனைத்தையும் சார்ந்தே உள்ளது.`,
d:function(d,f){var i=f.i,nm=['gravitational|ஈர்ப்பு விசை','electromagnetic|மின்காந்த விசை','strong nuclear|வலிமையான விசை','weak nuclear|வலிமை குன்றிய விசை'],cl=['#5b6b86',B,G,P];
 function pic(k,x,y,s){var t=f.c,a,j;if(k===0){d.c(x,y,24*s,'#ffd23f',Y,3);d.c(x,y,64*s,'none','#b7c2d2',2);a=t*.9;d.c(x+64*s*C(a),y+64*s*S(a),10*s,'#5b9be6','K',2);if(s>1)d.v(x+50*s*C(a),y+50*s*S(a),x+30*s*C(a),y+30*s*S(a),R,5,{full:1})}
  if(k===1){var q=4*S(t*3);proton(d,x-46*s+q,y,18*s);d.c(x+46*s-q,y,18*s,B,'#fff',2).l([x+46*s-q-9*s,y,x+46*s-q+9*s,y],'#fff',3);d.v(x-22*s+q,y,x-4*s,y,G,5,{full:1}).v(x+22*s-q,y,x+4*s,y,G,5,{full:1})}
  if(k===2)nuc(d,x,y,16,7,11*s,{sh:t*.6});
  if(k===3){var p=(t%3)/3;if(p<.4)neutron(d,x-30*s,y,20*s);else{proton(d,x-30*s,y,20*s);var z=(p-.4)/.6;e1(d,x-4*s+z*70*s,y-z*36*s,8*s);d.c(x-4*s+z*74*s,y+z*36*s,5*s,'#7a8aa3','#fff',1.6)}}}
 if(i===0||i===5){[[150,110],[430,110],[150,320],[430,320]].forEach(function(z,k){d.a(i+1,i?0:1,i?0:k*.6);d.r(z[0]-130,z[1]-90,260,196,'#fff',cl[k],3,14);pic(k,z[0],z[1]-8,.95);d.t(z[0],z[1]+92,nm[k],cl[k],19)});return}
 d.a(i+1);pic(i-1,290,190,2.1);d.t(290,390,nm[i-1],cl[i-1],27);if(i===3)for(var k=0;k<6;k++){var a=k*60*D;d.v(290+158*C(a),190+158*S(a),290+118*C(a),190+118*S(a),G,6)}}});

FM.q('u09-q17',{t:['Elementary particles','அடிப்படைத் துகள்கள்'],q:['Briefly explain the elementary particles of nature.','இயற்கையில் உள்ள அடிப்படைத் துகள்களைப் பற்றி விளக்குக.'],c:{},
s:r`# Inside the atom | அணுவினுள்
~ Is there anything smaller inside the proton? | புரோட்டானுக்குள் இன்னும் சிறிய துகள் உண்டா?
An atom has a nucleus surrounded by electrons. The nucleus is made up of protons and neutrons. | ஓர் அணுவில் அணுக்கருவும் அதைச் சுற்றி எலக்ட்ரான்களும் உள்ளன. அணுக்கரு புரோட்டான்களாலும் நியூட்ரான்களாலும் ஆனது.
Till the 1960s it was thought that protons, neutrons and electrons are the fundamental building blocks of matter. | 1960கள் வரை புரோட்டான், நியூட்ரான், எலக்ட்ரான் ஆகியவையே பருப்பொருளின் அடிப்படைத் துகள்கள் என நம்பப்பட்டது.
# Quarks | குவார்க்குகள்
~ Quarks are now taken as elementary particles. | தற்போது குவார்க்குகள் அடிப்படைத் துகள்களாகக் கருதப்படுகின்றன.
In 1964 Murray Gell-Mann and George Zweig proposed that protons and neutrons are not fundamental particles. They are made up of quarks. | 1964 இல் முர்ரே கெல்மேன், ஜார்ஜ் ஸ்வேக் ஆகியோர் புரோட்டான்களும் நியூட்ரான்களும் அடிப்படைத் துகள்கள் அல்ல, அவை குவார்க்குகளால் ஆனவை என்றனர்.
Electrons are fundamental particles, because they are not made up of anything. | எலக்ட்ரான்கள் வேறு எந்தத் துகளாலும் ஆனவை அல்ல; எனவே அவை அடிப்படைத் துகள்களே.
In 1968 quarks were discovered experimentally at the Stanford Linear Accelerator Center (SLAC), USA. | 1968 இல் அமெரிக்காவின் ஸ்டான்போர்டு துகள் முடுக்கி மையத்தில் (SLAC) குவார்க்குகள் கண்டறியப்பட்டன.
# Six quarks | ஆறு குவார்க்குகள்
~ Each quark has an antiparticle. | ஒவ்வொரு குவார்க்குக்கும் எதிர்த்துகள் உண்டு.
There are six quarks: up, down, charm, strange, top and bottom, and their antiparticles. | ஆறு வகைக் குவார்க்குகள்: மேல் (up), கீழ் (down), கவர்வு (charm), புதுமை (strange), உச்சி (top), அடி (bottom); மற்றும் அவற்றின் எதிர்த்துகள்கள்.
All quarks have fractional charges. For example, up quark: $+⟨2¦3⟩e$, down quark: $-⟨1¦3⟩e$ | அனைத்துக் குவார்க்குகளும் பின்ன மின்னூட்டம் கொண்டவை. எ.கா. மேல் குவார்க்: $+⟨2¦3⟩e$, கீழ் குவார்க்: $-⟨1¦3⟩e$
# Proton and neutron | புரோட்டானும் நியூட்ரானும்
According to the quark model, the proton is made up of two up quarks and one down quark. | குவார்க் மாதிரியின்படி, புரோட்டான் இரண்டு மேல் குவார்க்குகளாலும் ஒரு கீழ் குவார்க்காலும் ஆனது.
= "proton|புரோட்டான்" : +⟨2¦3⟩e + ⟨2¦3⟩e - ⟨1¦3⟩e = +e
The neutron is made up of one up quark and two down quarks. | நியூட்ரான் ஒரு மேல் குவார்க்காலும் இரண்டு கீழ் குவார்க்குகளாலும் ஆனது.
= "neutron|நியூட்ரான்" : +⟨2¦3⟩e - ⟨1¦3⟩e - ⟨1¦3⟩e = 0
The study of elementary particles is called particle physics. | அடிப்படைத் துகள்களை ஆராயும் இயல் ‘துகள் இயற்பியல்’ எனப்படுகிறது.`,
d:function(d,f){var i=f.i,k,j=function(a){return 3*S(f.c*4+a)};
 function qk(x,y,s,u,big){d.c(x,y,s,u?'#f4b35f':'#7fb2ee',u?O:B,3).m(x,y+(big?-2:s*.35),u?'u':'d','K',s*(big?.7:1));if(big)d.m(x,y+s*.62,u?'+⟨2¦3⟩e':'-⟨1¦3⟩e','K',3)}
 function had(x,y,s,a){d.c(x,y,s,a[2]?'#fde2df':'#e4eaf4',a[2]?R:'#5b6b86',4);[[0,-.46],[-.42,.3],[.42,.3]].forEach(function(z,k){qk(x+z[0]*s+j(k),y+z[1]*s+j(k+2),s*.32,a[1][k],0)})}
 if(i===0){d.a(1);nuc(d,290,210,14,7,14);[90,150].forEach(function(rr,m){d.c(290,210,rr+30,'none','#b7c2d2',2.4);for(k=0;k<(m?4:2);k++){var a=f.c*(1.1-m*.4)+k*2*PI/(m?4:2);e1(d,290+(rr+30)*C(a),210-(rr+30)*S(a),10)}});d.t(290,440,'nucleus and electrons|அணுக்கருவும் எலக்ட்ரான்களும்','K',21);return}
 if(i===1){d.a(2);proton(d,120,140,60);d.v(196,140,286,140,'K',6);d.a(2,1);had(410,140,100,[0,[0,1,1],1]);d.t(120,240,'proton|புரோட்டான்','K',21).t(410,274,'3 quarks inside|உள்ளே 3 குவார்க்குகள்','K',21);d.a(2,2);e1(d,180,370,26);d.t(370,362,'electron: nothing inside|எலக்ட்ரான்: உள்ளே எதுவுமில்லை',B,20).t(370,392,'elementary|அடிப்படைத் துகள்',G,21);return}
 if(i===2){[['u','up|மேல்'],['c','charm|கவர்வு'],['t','top|உச்சி'],['d','down|கீழ்'],['s','strange|புதுமை'],['b','bottom|அடி']].forEach(function(z,k){var x=110+(k%3)*180,y=90+Math.floor(k/3)*180,u=k<3;d.a(3,1,k*.35);d.c(x,y+j(k),50,u?'#f4b35f':'#7fb2ee',u?O:B,3.4).m(x,y+14+j(k),z[0],'K',42).t(x,y+82,z[1],'K',21)});d.a(3,2).c(130,436,14,'#f4b35f',O,3).m(200,444,'+2e/3',O,27).c(340,436,14,'#7fb2ee',B,3).m(404,444,'-e/3',B,27);return}
 d.a(4);had(160,190,112,[0,[0,1,1],1]);d.t(160,344,'proton|புரோட்டான்',R,24).a(4,1).t(160,384,'u u d → +e|u u d → +e','K',23);d.a(4,2);had(420,190,112,[0,[1,0,0],0]);d.t(420,344,'neutron|நியூட்ரான்','#5b6b86',24).a(4,3).t(420,384,'u d d → 0|u d d → 0','K',23)}});
})();
