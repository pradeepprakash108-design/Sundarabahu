/* Revision notes, 5 marks: the questions that are not among the 5-mark animations (books/five) */
(function(){var r=String.raw,k=RK,q=k.q,B=k.B,G=k.G,R=k.R,O=k.O,P=k.P,M=k.M,K=k.K,V='0 0 580 430';
q('r21-q1',2,'Internal resistance by potentiometer|மின்னழுத்தமானி: அகமின்தடை','How will you calculate the internal resistance of a cell using a potentiometer?|மின்னழுத்தமானியைப் பயன்படுத்தி மின்கலத்தின் அகமின்தடையைக் காண்பதை விளக்குக.',r`# Primary circuit | முதன்மைச் சுற்று
~ A steady current flows through the wire CD. | CD கம்பியில் சீரான மின்னோட்டம் பாய்கிறது.
The end C of the potentiometer wire is connected to the positive terminal of the battery Bt. The negative terminal is connected to the end D through a key $K_1$. | மின்னழுத்தமானிக் கம்பியின் C முனை, மின்கலத் தொகுப்பு Bt இன் நேர்முனையுடன் இணைக்கப்படும். எதிர்முனை, சாவி $K_1$ வழியே D முனையுடன் இணைக்கப்படும்.
# Secondary circuit | துணைச் சுற்று
The positive terminal of the cell of emf $ε$ is also connected to C. Its negative terminal is connected to the jockey J through a galvanometer G and a high resistance HR. | $ε$ மின்னியக்கு விசை கொண்ட மின்கலத்தின் நேர்முனையும் C உடன் இணைக்கப்படும். அதன் எதிர்முனை, கால்வனாமீட்டர் G, உயர் மின்தடை HR வழியே தொடுசாவி J உடன் இணைக்கப்படும்.
A resistance box $R$ and a key $K_2$ are connected across the cell. | மின்கலத்திற்குக் குறுக்கே மின்தடைப் பெட்டி $R$, சாவி $K_2$ இணைக்கப்படும்.
# Key K₂ open | சாவி K₂ திறந்த நிலையில்
~ The cell gives no current. So we measure its emf. | மின்கலம் மின்னோட்டம் தருவதில்லை. எனவே மின்னியக்கு விசை அளக்கப்படுகிறது.
The jockey is moved to get the balancing length $CJ$ = $l_1$. The cell is in open circuit. | தொடுசாவியை நகர்த்தி, சமன்செய் நீளம் $CJ$ = $l_1$ அளக்கப்படும். மின்கலம் திறந்த சுற்றில் உள்ளது.
= ε ∝ l_1     (1)
# Key K₂ closed | சாவி K₂ மூடிய நிலையில்
~ Now current flows through R. The balancing length becomes smaller. | இப்போது R வழியே மின்னோட்டம் பாயும். சமன்செய் நீளம் குறையும்.
A suitable resistance $R$ is included. Let $r$ be the internal resistance of the cell. | தகுந்த மின்தடை $R$ சேர்க்கப்படும். மின்கலத்தின் அகமின்தடை $r$ என்க.
= I = ⟨ε¦R + r⟩
Potential difference across $R$ | $R$ க்குக் குறுக்கே மின்னழுத்த வேறுபாடு
= V = IR = ⟨εR¦R + r⟩
The new balancing length is $l_2$. | புதிய சமன்செய் நீளம் $l_2$.
= ⟨εR¦R + r⟩ ∝ l_2     (2)
# Internal resistance | அகமின்தடை
Divide (1) by (2). | (1) ஐ (2) ஆல் வகுக்க,
= ⟨R + r¦R⟩ = ⟨l_1¦l_2⟩
= 1 + ⟨r¦R⟩ = ⟨l_1¦l_2⟩
= r = R \p{⟨l_1¦l_2⟩ − 1}
! r = R \p{⟨l_1 − l_2¦l_2⟩}
By substituting $R$, $l_1$ and $l_2$, the internal resistance is found. | $R$, $l_1$, $l_2$ மதிப்புகளைப் பிரதியிட்டு அகமின்தடை கணக்கிடப்படும்.`,function(d,f){var i=f.i,w=150,L1=430,L2=320,y=280,on=i>=3,J=i<2?250:i===2?250+(L1-250)*d.p(3,1,.4,2):i===3?L1+(L2-L1)*d.p(4,1,.6,2):L2,dv=i<2?0:Math.max(-45,Math.min(45,(J-(i===2?L1:L2))*.6));
d.a(1,0,-9).l([60,w,60,50,160,50],K,3.2).l([160,50,330,50],K,3.2).l([330,50,520,50,520,w],K,3.2).l([60,w,520,w],'#7a5230',5.5).c(60,w,6,K).c(520,w,6,K).m(34,w+8,'C',K,26).m(546,w+8,'D',K,26).ce(180,50,180).m(180,24,'Bt',K,22).t(150,38,'+',K,20).key(360,50).m(360,26,'K_1',K,24);d.a(1,1,.6).fl([172,50,60,50,60,w,520,w,520,50,188,50],44,B,{op:.75});
d.a(2,1).l([60,w,60,y,190,y],K,3).l([190,y,376,y],K,3).ce(200,y,180).m(200,y-36,'ε',R,29).t(172,y-10,'+',K,18).gal(400,y,25,dv).l([425,y,452,y],K,3).bx(476,y,'HR',48,28).path('M500,'+y+' q34,-6 28,-50 Q520,'+(w+58)+' '+J+','+(w+44),K,2.6).v(J,w+46,J,w+4,G,5,{full:1}).m(J+20,w+36,'J',G,25);
d.a(2,2).c(110,y,5,K).c(300,y,5,K).l([110,y,110,380,132,380],K,3).zz(132,380,212,380,O).m(172,358,'R',O,26).l([212,380,300,380,300,y],K,3).key(256,380).m(256,350,'K_2',K,24);if(!on)d.r(246,370,20,20,'#fff').l([242,380,262,366],K,3.4);else d.a(4,1).fl([192,y,110,y,110,380,300,380,300,y,208,y],40,O,{op:.8});
d.a(3,1,2).dm(60,w-22,L1,w-22,'l_1',R,0,-8).a(4,1,2.4).dm(60,w-50,L2,w-50,'l_2',B,60,-6);d.a(3,1);if(i===2)d.t(420,400,'K₂ open|K₂ திறப்பு',R,20);if(i>=3)d.a(4,1).t(420,400,'K₂ closed|K₂ மூடல்',B,20)},{v:V});
q('r21-q2',9,'Radius of the nth orbit (Bohr radius)|n ஆவது சுற்றுப்பாதையின் ஆரம் (போர் ஆரம்)','Derive the expression for the radius of the nth orbit of an atom and find the Bohr radius.|அணுவின் n ஆவது சுற்றுப்பாதையின் ஆரத்திற்கான கோவையை வருவித்து, போர் ஆரத்தைக் காண்க.',r`# Atom | அணு
~ The nucleus is at rest. The electron goes round it. | அணுக்கரு நிலையாக உள்ளது. எலக்ட்ரான் அதைச் சுற்றி வரும்.
Atomic number = $Z$. Charge of the nucleus = $+Ze$. Charge of the electron = $−e$. Its velocity in the nth orbit of radius $r_n$ is $v_n$. | அணு எண் = $Z$. அணுக்கருவின் மின்னூட்டம் = $+Ze$. எலக்ட்ரானின் மின்னூட்டம் = $−e$. $r_n$ ஆரமுடைய n ஆவது சுற்றுப்பாதையில் அதன் திசைவேகம் $v_n$.
# Coulomb force | கூலூம் விசை
= F_{coulomb} = ⟨1¦4πε_0⟩ ⟨Ze^2¦r_n^2⟩
# Centripetal force | மையநோக்கு விசை
= F_{centripetal} = ⟨m v_n^2¦r_n⟩
# Both are equal | இரண்டும் சமம்
~ The Coulomb attraction gives the centripetal force. | கூலூம் கவர்ச்சி விசையே மையநோக்கு விசையை அளிக்கிறது.
= ⟨1¦4πε_0⟩ ⟨Ze^2¦r_n^2⟩ = ⟨m v_n^2¦r_n⟩
Multiply and divide by $m$, and arrange. | $m$ ஆல் பெருக்கி வகுத்து, ஒழுங்குபடுத்த,
= r_n = ⟨4πε_0 (m v_n r_n)^2¦Z m e^2⟩     (1)
# Bohr's condition | போரின் நிபந்தனை
~ Angular momentum is a whole number times h/2π. | கோண உந்தம், h/2π இன் முழு எண் மடங்கு.
= m v_n r_n = ⟨nh¦2π⟩
Substitute in (1). | (1) இல் பிரதியிட,
= r_n = ⟨4πε_0¦Z m e^2⟩ \p{⟨nh¦2π⟩}^2
! r_n = \p{⟨ε_0 h^2¦π m e^2⟩} ⟨n^2¦Z⟩
# Bohr radius | போர் ஆரம்
~ It is the smallest orbit of the hydrogen atom. | இது ஹைட்ரஜன் அணுவின் மிகச் சிறிய சுற்றுப்பாதை.
Here $ε_0$, $h$, $m$, $e$ and $π$ are constants. So | இங்கு $ε_0$, $h$, $m$, $e$, $π$ மாறிலிகள். எனவே
= a_0 = ⟨ε_0 h^2¦π m e^2⟩ = 0.529 "Å"
! r_n = a_0 ⟨n^2¦Z⟩
For hydrogen ($Z$ = 1) | ஹைட்ரஜனுக்கு ($Z$ = 1)
= r_1 = a_0 = 0.529 "Å"
= r_2 = 4 a_0 = 2.116 "Å"
= r_3 = 9 a_0 = 4.761 "Å"
So the radius of the orbit increases as $n^2$. | எனவே சுற்றுப்பாதையின் ஆரம் $n^2$ க்கு ஏற்ப அதிகரிக்கும்.`,function(d,f){var i=f.i,x=280,y=210,a=f.c*.9,Q=140,X=x+Q*Math.cos(a),Y=y-Q*Math.sin(a),ux=Math.cos(a),uy=-Math.sin(a);if(i<5){d.a(1,0,-9).c(x,y,Q,0,'#9aa9bf',2.4,1).c(x,y,30,'#e2574c',K,3).m(x,y+9,'+Ze','W',22).l([x,y,X,Y],G,2.4,{d:1}).m(x+Q*.55*ux-20*uy*1,y+Q*.55*uy+20*ux*1+8,'r_n',G,27);d.a(1,1).v(X,Y,X+70*uy,Y-70*ux,B,5,{full:1}).m(X+92*uy,Y-92*ux+8,'v_n',B,25);d.a(2,1).v(X,Y,X-74*ux,Y-74*uy,R,6,{full:1});k.el(d.a(1,0,-9),X,Y,14);d.t(X,Y+6,'−','W',22);
d.a(2,1).t(290,400,i>2?'Coulomb force = centripetal force|கூலூம் விசை = மையநோக்கு விசை':'Coulomb force|கூலூம் விசை',R,20)}else{d.a(6,0);d.c(x,y,12,'#e2574c',K,2.4).t(x,y+7,'+','W',20);[1,2,3].forEach(function(n){var rr=20*n*n,b=a*(2.2-n*.5)+n;d.a(6,n>1?8:1,(n-1)*.5);d.c(x,y,rr,0,n===1?R:'#9aa9bf',n===1?4:2.4,1);k.el(d,x+rr*Math.cos(b),y-rr*Math.sin(b),7)});d.a(6,1).m(x+48,y-6,'a_0',R,27);d.a(6,8,.5).m(x+106,y-34,'4a_0',B,23).a(6,8,1).m(x+212,y+20,'9a_0',B,23).t(290,418,'n = 1, 2, 3',K,20)}},{v:V});
q('r21-q3',8,'X-ray spectra|X – கதிர் நிறமாலை','Explain the types of X-ray spectra.|X – கதிர் நிறமாலையின் வகைகளை விளக்குக.',r`# X-ray spectrum | X – கதிர் நிறமாலை
~ Smooth curve: continuous. Sharp peaks: characteristic. | சீரான வளைகோடு: தொடர் நிறமாலை. கூர்மையான முகடுகள்: சிறப்பு நிறமாலை.
X-rays are produced when fast moving electrons strike a metal target. The curve of intensity against wavelength is called X-ray spectrum. | வேகமாக இயங்கும் எலக்ட்ரான்கள் உலோக இலக்கைத் தாக்கும்போது X – கதிர்கள் உருவாகும். அலைநீளத்திற்கும் செறிவிற்கும் இடையேயான வளைகோடு X – கதிர் நிறமாலை எனப்படும்.
It has two parts: continuous spectrum and characteristic spectrum. | இது இரு பகுதிகளைக் கொண்டது: தொடர் நிறமாலை, சிறப்பு நிறமாலை.
# Continuous X-ray spectra | தொடர் X – கதிர் நிறமாலை
~ The electron slows down near the nucleus. The lost energy comes out as a photon. | அணுக்கருவின் அருகில் எலக்ட்ரானின் வேகம் குறையும். இழந்த ஆற்றல் ஃபோட்டானாக வெளிவரும்.
When a fast electron comes near the target nucleus, it is decelerated. The radiation produced is called Bremsstrahlung or braking radiation. | வேகமான எலக்ட்ரான் இலக்கின் அணுக்கருவை நெருங்கும்போது எதிர்முடுக்கம் அடையும். அப்போது தோன்றும் கதிர்வீச்சு பிரெம்ஸ்டிராலங் அல்லது தடையுறு கதிர்வீச்சு எனப்படும்.
= hν = E_1 − E_2
The electron may lose part or all of its energy. So photons of all possible energies are emitted. | எலக்ட்ரான் தன் ஆற்றலின் ஒரு பகுதியையோ முழுவதையுமோ இழக்கலாம். எனவே அனைத்து ஆற்றல்களிலும் ஃபோட்டான்கள் வெளிவரும்.
# Cut-off wavelength | வெட்டு அலைநீளம்
~ $λ_0$ depends only on the voltage. It is the same for all targets. | $λ_0$ மின்னழுத்தத்தை மட்டுமே சார்ந்தது. அனைத்து இலக்குகளுக்கும் ஒன்றே.
When the electron gives up all its energy, the photon has the minimum wavelength $λ_0$. | எலக்ட்ரான் தன் முழு ஆற்றலையும் இழக்கும்போது, ஃபோட்டான் சிறும அலைநீளம் $λ_0$ ஐப் பெறும்.
= hν_0 = eV     "or|அல்லது"     ⟨hc¦λ_0⟩ = eV
! λ_0 = ⟨hc¦eV⟩ = ⟨12400¦V⟩ "Å"
This is called Duane–Hunt formula. | இது டுவான் – ஹன்ட் சமன்பாடு எனப்படும்.
# Characteristic X-ray spectra | சிறப்பு X – கதிர் நிறமாலை
~ $K_α$: from L to K. $K_β$: from M to K. | $K_α$: L இலிருந்து K க்கு. $K_β$: M இலிருந்து K க்கு.
A fast electron removes an electron from the K-shell of the target atom. An electron from an outer orbit jumps to fill the vacancy. | வேகமான எலக்ட்ரான், இலக்கு அணுவின் K – கூட்டிலிருந்து ஓர் எலக்ட்ரானை வெளியேற்றும். வெளிச் சுற்றுப்பாதையின் எலக்ட்ரான் தாவி அக்காலியிடத்தை நிரப்பும்.
The energy difference is given out as an X-ray photon of definite wavelength. So narrow peaks are seen. | ஆற்றல் வேறுபாடு, குறிப்பிட்ட அலைநீளமுள்ள X – கதிர் ஃபோட்டானாக வெளிவரும். எனவே குறுகிய முகடுகள் தோன்றும்.
**K-series:** transitions from L, M, N ... levels to the K-level. | **K – வரிசை:** L, M, N ... மட்டங்களிலிருந்து K மட்டத்திற்கு நிலைமாற்றம்.
**L-series:** transitions from M, N, O ... levels to the L-level. It has longer wavelength. | **L – வரிசை:** M, N, O ... மட்டங்களிலிருந்து L மட்டத்திற்கு நிலைமாற்றம். இதன் அலைநீளம் அதிகம்.`,function(d,f){var i=f.i;function gr(s,pk){var X=function(u){return 90+u*46},Y=function(v){return 370-v*290},I=function(u){return (u<1.6?0:.95*(u-1.6)*Math.exp(-(u-1.6)*.75)*.62)+(pk?.62*Math.exp(-Math.pow((u-5.6)/.13,2))+.34*Math.exp(-Math.pow((u-4.9)/.12,2)):0)};d.a(s,0).ax(90,370,460,320,'λ','I').t(200,46,'intensity|செறிவு',K,18);d.a(s,s===1?1:0,0,1.4).cv(I,1.6,9.6,X,Y,B,4.6,{k:400});return [X,Y,I]}
if(i===0){var g=gr(1,1);d.a(1,1,1.2).m(g[0](5.6)+22,g[1](g[2](5.6))+4,'K_α',R,27).m(g[0](4.9)-24,g[1](g[2](4.9))+4,'K_β',O,25).t(420,330,'continuous|தொடர்',B,20).t(470,170,'characteristic|சிறப்பு',R,20)}
if(i===1){var T=3.4,p=(f.c%T)/T;d.a(2,0).c(228,246,30,'#e2574c',K,3).t(228,255,'+','W',28).path('M30,110 C200,120 330,150 335,240 C338,320 270,380 170,405','#9db8ee',2.6,{d:1});var t=Math.min(1,p*1.25),bz=function(u,a,b,c,e){var s=1-u;return s*s*s*a+3*s*s*u*b+3*s*u*u*c+u*u*u*e},ex,ey;if(t<.5){ex=bz(t*2,30,200,330,335);ey=bz(t*2,110,120,150,240)}else{ex=bz(t*2-1,335,338,270,170);ey=bz(t*2-1,240,320,380,405)}k.el(d,ex,ey,12);d.a(2,1);var u=t>.5?(t-.5)*30:0;k.wave(d,356+u,196-u*.45,466+u,150-u*.45,P,4,8,4);d.m(70,92,'E_1',B,27).m(130,408,'E_2',B,27).m(516,176,'hν',P,28).t(228,306,'nucleus|அணுக்கரு',R,18)}
if(i===2){g=gr(3,0);d.a(3,1).c(g[0](1.6),370,7,R).m(g[0](1.6),404,'λ_0',R,28).t(400,160,'all wavelengths/above λ₀|λ₀ க்கு மேல்/அனைத்து அலைநீளங்களும்',B,19)}
if(i===3){d.a(4,0);[[350,'K'],[240,'L'],[160,'M'],[104,'N']].forEach(function(z){d.l([80,z[0],500,z[0]],K,3.4).m(526,z[0]+8,z[1],K,26)});d.a(4,1).c(200,350,10,'W',R,3,1).t(200,388,'vacancy|காலியிடம்',R,19);d.a(4,2);[[150,240,'K_α',R],[240,160,'K_β',O],[320,104,'K_γ',P]].forEach(function(z,j){d.a(4,2,j*.5);d.v(z[0],z[1],z[0],344,z[3],5).m(z[0]+24,310,z[2],z[3],24)});d.a(4,4);[[400,160,'L_α'],[460,104,'L_β']].forEach(function(z,j){d.a(4,4,j*.5);d.v(z[0],z[1],z[0],236,B,5).m(z[0]+22,216,z[2],B,23)});d.t(290,50,'electron jumps down: X-ray comes out|எலக்ட்ரான் கீழே தாவும்: X – கதிர் வெளிவரும்',P,18)}},{v:V});
})();
