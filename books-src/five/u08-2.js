
FM.q('u08-q8',{t:['Einstein’s photoelectric equation','ஐன்ஸ்டீனின் ஒளிமின் சமன்பாடு'],q:['Obtain Einstein’s photoelectric equation with necessary explanation.','தகுந்த விளக்கங்களுடன் ஐன்ஸ்டீனின் ஒளிமின் சமன்பாட்டைப் பெறுக.'],c:{ν:P,'ν_0':R,'ϕ_0':R,'K_{max}':B,m:'K'},
s:r`# One photon, one electron | ஒரு ஃபோட்டான், ஒரு எலக்ட்ரான்
~ The photon gives all its energy to a single electron. | ஃபோட்டான் தன் ஆற்றல் முழுவதையும் ஒரே எலக்ட்ரானுக்குத் தருகிறது.
When a photon of energy $hν$ falls on a metal surface, it is completely absorbed by a single electron and the electron is ejected. | $hν$ ஆற்றல் கொண்ட ஃபோட்டான் உலோகப் பரப்பின் மீது படும்போது, அது முழுவதும் ஒரே எலக்ட்ரானால் உட்கவரப்பட்டு அந்த எலக்ட்ரான் உமிழப்படுகிறது.
# Where does the energy go? | ஆற்றல் எங்கே செல்கிறது?
~ $hν$ = work function + kinetic energy | $hν$ = வெளியேற்று ஆற்றல் + இயக்க ஆற்றல்
A part of the energy is used to cross the potential barrier of the metal (work function $ϕ_0$). The remaining energy is the kinetic energy of the electron. | ஆற்றலின் ஒரு பகுதி உலோகத்தின் மின்னழுத்த அரணைக் கடக்கப் பயன்படுகிறது (வெளியேற்று ஆற்றல் $ϕ_0$). மீதமுள்ளது எலக்ட்ரானின் இயக்க ஆற்றலாகிறது.
By the law of conservation of energy, | ஆற்றல் மாறா விதிப்படி,
= hν = ϕ_0 + ⟨1¦2⟩mv^2 #1
# Threshold frequency | பயன்தொடக்க அதிர்வெண்
~ At $ν_0$ the electron just comes out. Its kinetic energy is zero. | $ν_0$ இல் எலக்ட்ரான் வெளியே மட்டும் வருகிறது; இயக்க ஆற்றல் சுழி.
If the frequency is reduced, the kinetic energy is also reduced. At a frequency $ν_0$ the electron is just ejected with zero kinetic energy. | அதிர்வெண்ணைக் குறைத்தால் இயக்க ஆற்றலும் குறையும். $ν_0$ அதிர்வெண்ணில் எலக்ட்ரான் சுழி இயக்க ஆற்றலுடன் உமிழப்படும்.
= hν_0 = ϕ_0
# Einstein’s equation | ஐன்ஸ்டீனின் சமன்பாடு
Put this in (1). | இதை (1) இல் பிரதியிட,
! hν = hν_0 + ⟨1¦2⟩mv^2
If the electron loses no energy by internal collisions, it comes out with the maximum kinetic energy. | அக மோதல்களால் ஆற்றல் இழப்பு இல்லை எனில் எலக்ட்ரான் பெரும இயக்க ஆற்றலுடன் வெளிவரும்.
= K_{max} = ⟨1¦2⟩mv_{max}^2
= K_{max} = hν - ϕ_0
# Graph | வரைபடம்
~ Slope = $h$ | சாய்வு = $h$
The graph between $K_{max}$ and $ν$ is a straight line. Its slope is $h$ and its y-intercept is $-ϕ_0$. | $K_{max}$ க்கும் $ν$ க்கும் இடையே உள்ள வரைபடம் ஒரு நேர்க்கோடு. அதன் சாய்வு $h$; y–அச்சு வெட்டுப்பகுதி $-ϕ_0$.`,
d:function(d,f){var i=f.i,k,T=3,p=(f.c%T)/T;
 if(i<3){d.a(i+1);d.r(60,280,280,110,'#c9d1dc','K',3,4).l([60,280,340,280],R,5).t(200,420,'metal|உலோகம்','K',20);for(k=0;k<6;k++)if(k!==3)e1(d,84+k*44,330+((k*31)%40));var ex=216,ey=330;
  if(p<.4){pho(d,120,60,ex,ey-8,p/.4,P,70,i===2?16:10);e1(d,ex,ey,9)}else{var q=(p-.4)/.6,h=i===2?Math.min(1,q*2.2)*62:q*300;d.c(ex,ey,24*(1-Math.min(1,q*3)),'rgba(245,190,60,.7)');if(i<2)d.l([ex+q*40,ey-h+34,ex+q*40,ey-h],'#9db8ee',5);e1(d,ex+(i===2?0:q*40),ey-h,9)}
  d.m(100,56,i===2?'hν_0':'hν',P,30);d.a(1);
  if(i===0)d.t(300,130,'electron|எலக்ட்ரான்',B,20);
  if(i>=1){d.a(i+1,1);var H=i===2?110:240,y0=400;d.r(410,y0-H,70,H,'lp',P,3).t(445,y0+30,'photon|ஃபோட்டான்',P,17);d.r(494,y0-110,60,110,'#f3b1aa',R,3).m(524,y0-48,'ϕ_0',R,26);if(i===1)d.r(494,y0-240,60,130,'#cfe0fb',B,3).m(524,y0-166,'½mv^2',B,20);d.m(445,y0-H/2+8,i===2?'hν_0':'hν',P,24);if(i===2)d.t(524,y0-124,'K = 0|K = 0',B,20)}return}
 var X=function(u){return 130+u*44},Yv=function(v){return 270-v*38};d.a(4);d.v(110,270,556,270,'K',2.6).v(130,460,130,60,'K',2.6).m(170,76,'K_{max}',B,27).m(546,302,'ν',P,30);var g=i===3?d.p(4,1,.4,1.8):1;d.l([X(3.6),270,X(3.6+5*g),Yv(5*g)],O,6);d.a(4,1).c(X(3.6),270,8,R).m(X(3.6)+4,304,'ν_0',R,28);
 if(i===4){d.a(5,1);d.l([X(3.6),270,X(0),Yv(-3.6)],O,3.4,{d:1}).c(X(0),Yv(-3.6),7,R).m(88,Yv(-3.6)+8,'-ϕ_0',R,27).path('M'+X(5.6)+','+Yv(2)+' H'+X(7.6)+' V'+Yv(4)+' Z',G,2.6,{f:'rgba(10,112,80,.2)'}).t(X(7.6)+56,Yv(2.8),'slope = h|சாய்வு = h',G,20)}}});

FM.q('u08-q9',{t:['Photoelectric facts explained by Einstein','ஐன்ஸ்டீன் விளக்கமும் ஒளிமின் விளைவும்'],q:['Explain experimentally observed facts of photoelectric effect with the help of Einstein’s explanation.','ஐன்ஸ்டீன் விளக்கத்தின் உதவியுடன் சோதனை அடிப்படையில் கண்டறியப்பட்ட ஒளிமின் விளைவின் கருத்துகளை விளக்குக.'],c:{ν:P,'ν_0':R,'ϕ_0':R,'K_{max}':B},
s:r`# Einstein’s explanation | ஐன்ஸ்டீனின் விளக்கம்
~ Light is a stream of photons. Each has energy $hν$. | ஒளி என்பது ஃபோட்டான்களின் கற்றை. ஒவ்வொன்றின் ஆற்றல் $hν$.
Light energy is not spread over the wavefront. It is concentrated in small packets called photons. | ஒளி ஆற்றல் அலைமுகப்பில் பரவியிருப்பதில்லை; ஃபோட்டான்கள் எனும் சிறு சிப்பங்களில் குவிந்துள்ளது.
= hν = ϕ_0 + K_{max} ⇒ K_{max} = hν - ϕ_0
# (i) Intensity and photocurrent | (i) செறிவும் ஒளிமின்னோட்டமும்
~ More photons, more electrons | அதிக ஃபோட்டான்கள்; அதிக எலக்ட்ரான்கள்
Each photon liberates one electron. When the intensity increases, the number of photons falling per unit area per unit time increases. So the number of electrons and the photocurrent increase. | ஒவ்வொரு ஃபோட்டானும் ஒரு எலக்ட்ரானை வெளியேற்றும். செறிவு அதிகரிக்கும்போது ஓரலகு நேரத்தில் ஓரலகு பரப்பில் விழும் ஃபோட்டான்களின் எண்ணிக்கை அதிகரிக்கிறது. எனவே எலக்ட்ரான்களும் ஒளிமின்னோட்டமும் அதிகரிக்கின்றன.
# (ii) Kinetic energy and frequency | (ii) இயக்க ஆற்றலும் அதிர்வெண்ணும்
~ A photon of higher frequency gives more energy. | அதிக அதிர்வெண் கொண்ட ஃபோட்டான் அதிக ஆற்றலைத் தருகிறது.
From $K_{max}$ = $hν - ϕ_0$, $K_{max}$ depends on the frequency of light and not on its intensity. | $K_{max}$ = $hν - ϕ_0$ இலிருந்து, $K_{max}$ அதிர்வெண்ணைப் பொருத்தது; ஒளிச்செறிவைப் பொருத்ததல்ல.
# (iii) Threshold frequency | (iii) பயன்தொடக்க அதிர்வெண்
~ $hν$ < $ϕ_0$: the electron cannot come out. | $hν$ < $ϕ_0$: எலக்ட்ரான் வெளிவர முடியாது.
The photon must have a minimum energy equal to the work function of the metal. So there is a minimum frequency below which there is no emission. | ஃபோட்டானுக்கு உலோகத்தின் வெளியேற்று ஆற்றலுக்குச் சமமான சிறும ஆற்றல் தேவை. எனவே ஒரு சிறும அதிர்வெண்ணுக்குக் கீழ் உமிழ்வு இருக்காது.
= hν_0 = ϕ_0
# (iv) No time lag | (iv) காலதாமதம் இல்லை
The transfer of photon energy to the electron is instantaneous. So there is no time lag between the incidence of photons and the ejection of electrons. | ஃபோட்டான் ஆற்றல் எலக்ட்ரானுக்கு மாற்றப்படுவது உடனடி நிகழ்வு. எனவே ஃபோட்டான் படுவதற்கும் எலக்ட்ரான் வெளியேறுவதற்கும் இடையே காலதாமதம் இல்லை.
Thus the photoelectric effect is explained on the basis of the quantum concept of light. | இவ்வாறு ஒளியின் குவாண்டம் கொள்கையின் அடிப்படையில் ஒளிமின் விளைவு விளக்கப்படுகிறது.`,
d:function(d,f){var i=f.i,k,blk=function(x,w){d.r(x,300,w,90,'#c9d1dc','K',3,4).l([x,300,x+w,300],R,4)};
 var hit=function(x,T,sh,c,wl,h,v){var p=((f.c+sh)%T)/T;if(p<.4){pho(d,x-60,60,x,318,p/.4,c,58,wl);e1(d,x,330)}else{var q=(p-.4)/.6;if(v)d.l([x+q*20,330-q*h+26*v,x+q*20,330-q*h],'#9db8ee',4);e1(d,x+q*20,330-q*h)}};
 if(i===0){d.a(1);for(k=0;k<7;k++){var p=(f.c*.22+k/7)%1,x=40+p*500,y=120+((k*53)%150);d.r(x-34,y-20,68,40,'rgba(245,190,60,.3)',Y,2.4,20);d.cv(function(u){return 9*S(u/11*2*PI)},x-24,x+24,function(u){return u},function(v){return y-v},P,2.8,{k:36})}d.m(290,350,'E = hν',P,40).t(290,400,'photons|ஃபோட்டான்கள்',P,22);return}
 d.a(i+1);
 if(i===1){d.l([290,40,290,420],'#c3cbd8',2,{d:1});blk(30,220);hit(150,2.6,0,P,10,250,1);blk(330,220);[0,1,2,3].forEach(function(z){hit(376+z*46,2.6,z*.65,P,10,250,1)});d.t(140,424,'low intensity|குறைந்த செறிவு','K',20).t(440,424,'high intensity|அதிகச் செறிவு',G,20)}
 if(i===2){d.l([290,40,290,420],'#c3cbd8',2,{d:1});blk(30,220);hit(150,3,0,G,16,120,.7);blk(330,220);hit(450,3,0,P,8,290,2.2);d.t(140,424,'small ν, small K|குறைந்த ν, குறைந்த K','K',20).t(440,424,'large ν, large K|அதிக ν, அதிக K',G,20)}
 if(i===3){blk(150,280);var T=2.6,p=(f.c%T)/T,x=290;if(p<.4){pho(d,220,60,x,330,p/.4,R,70,20);e1(d,x,346,9)}else{var q=(p-.4)/.6;e1(d,x,346-34*S(q*PI),9)}d.t(290,430,'not enough energy|போதுமான ஆற்றல் இல்லை',R,21).t(480,296,'barrier ϕ₀|அரண் ϕ₀',R,20).m(170,80,'hν < ϕ_0',R,30)}
 if(i===4){blk(150,280);hit(290,2.4,0,P,10,280,2);d.t(290,430,'one hit, one electron, at once|ஒரு மோதல், ஒரு எலக்ட்ரான், உடனடியாக',G,20)}}});

FM.q('u08-q10',{t:['Photo emissive cell','ஒளி உமிழ்வு மின்கலம்'],q:['Give the construction and working of photo emissive cell.','ஒளி உமிழ்வு மின்கலத்தின் அமைப்பு மற்றும் வேலை செய்யும் விதத்தை விளக்குக.'],c:{},
s:r`# What is it? | இது என்ன?
~ Light energy → electrical energy | ஒளி ஆற்றல் → மின் ஆற்றல்
A photo cell converts light energy into electrical energy. It works on the principle of photoelectric effect. | ஒளி மின்கலம் ஒளி ஆற்றலை மின் ஆற்றலாக மாற்றும். இது ஒளிமின் விளைவின் தத்துவத்தில் செயல்படுகிறது.
In a photo emissive cell, electrons are emitted from a metal cathode when light falls on it. | ஒளி உமிழ்வு மின்கலத்தில், ஒளி படும்போது உலோகக் கேத்தோடிலிருந்து எலக்ட்ரான்கள் உமிழப்படுகின்றன.
# Construction | அமைப்பு
~ C: cathode, A: anode | C: கேத்தோடு, A: ஆனோடு
It has an evacuated glass or quartz bulb with two metallic electrodes, a cathode C and an anode A. | வெற்றிடமாக்கப்பட்ட கண்ணாடி அல்லது குவார்ட்ஸ் குமிழில் கேத்தோடு C, ஆனோடு A என்ற இரு உலோக மின்வாய்கள் உள்ளன.
The cathode is semi-cylindrical in shape and is coated with a photosensitive material. | கேத்தோடு அரை உருளை வடிவில் உள்ளது; ஒளிஉணர் பொருள் பூசப்பட்டுள்ளது.
The anode is a thin rod or wire kept along the axis of the cathode. | ஆனோடு ஒரு மெல்லிய தண்டு அல்லது கம்பி; கேத்தோடின் அச்சில் வைக்கப்பட்டுள்ளது.
A potential difference is applied between the anode and the cathode through a galvanometer G. | ஆனோடுக்கும் கேத்தோடுக்கும் இடையே கால்வனோமீட்டர் G வழியாக மின்னழுத்த வேறுபாடு அளிக்கப்படுகிறது.
# Working | வேலை செய்யும் விதம்
~ Light on: current. Light off: no current. | ஒளி பட்டால் மின்னோட்டம்; இல்லையெனில் இல்லை.
When suitable radiation falls on the cathode, electrons are emitted from it. They are attracted by the anode. A current is produced and it is measured by the galvanometer. | கேத்தோடின் மீது தகுந்த ஒளி படும்போது எலக்ட்ரான்கள் உமிழப்படுகின்றன. அவை ஆனோடால் கவரப்படுகின்றன. மின்னோட்டம் உருவாகிறது; அதைக் கால்வனோமீட்டர் அளக்கிறது.
For a given cathode, the current depends on | கொடுக்கப்பட்ட கேத்தோடுக்கு மின்னோட்டம் பின்வருவனவற்றைப் பொருத்தது:
(i) the intensity of the incident radiation | (i) படுகதிர்வீச்சின் செறிவு
(ii) the potential difference between the anode and the cathode | (ii) ஆனோடுக்கும் கேத்தோடுக்கும் இடையே உள்ள மின்னழுத்த வேறுபாடு`,
d:function(d,f){var i=f.i,k,on=i===0||(i===2&&(f.t<9||(f.c%5)<3.4));
 if(i===0){d.a(1);light(d,f,40,120,190,200,3,Y,14,0);d.t(90,80,'light|ஒளி',O,22);d.r(210,130,160,150,'#e8f1fd','K',3.4,14).t(290,212,'photo cell|ஒளி மின்கலம்','K',20);d.v(376,205,440,205,'K',6);d.c(492,205,38,'#fff6cf',Y,4);d.path('M500,176 L476,210 H492 L484,236 L510,200 H494 Z',O,2,{f:'#ffb347'}).t(492,280,'electricity|மின்னாற்றல்',O,20);return}
 d.a(2);d.path('M150,60 a90,60 0 0 1 180,0 V290 q0,20 -20,20 H170 q-20,0 -20,-20 Z','K',3.4,{f:'rgba(125,175,240,.16)'}).r(196,310,88,34,'#5b6b86','K',2.6,4);d.a(2,2);d.path('M186,80 A46,20 0 0 1 250,70 V236 A46,20 0 0 0 186,250 Z','K',3,{f:'#b9cdf0'}).m(214,170,'C','K',28);d.a(2,3);d.r(282,80,9,166,'#8a5a2b','K',2,3).m(312,170,'A','K',28);
 d.a(2,4);d.l([222,250,222,310,222,420,300,420],'K',3).l([286,246,286,300,258,310,258,372,470,372,470,386],'K',3).l([470,454,470,470,540,470],'N',.01);d.l([470,454,470,460,404,460],'K',3).l([300,420,300,460,360,460],'K',3);d.gal(470,420,32,on&&i===2?32:0);d.ce(372,460,0).ce(392,460,0).l([360,460,366,460],'K',3).l([398,460,404,460],'K',3).m(382,440,'B','K',22);
 if(i===2&&on){d.a(3,1);light(d,f,420,40,262,120,1,P,10,0);light(d,f,440,70,262,160,1,P,10,0);light(d,f,450,110,262,200,1,P,10,0);d.t(480,60,'light|ஒளி',P,21);for(k=0;k<5;k++){var p=(f.c*.7+k*.2)%1;e1(d,254+p*26,96+k*32,6)}d.t(504,330,'current|மின்னோட்டம்',R,18)}}});

FM.q('u08-q11',{t:['de Broglie wavelength of electrons','எலக்ட்ரானின் டி ப்ராய் அலைநீளம்'],q:['Derive an expression for de Broglie wavelength of electrons.','எலக்ட்ரானின் டி ப்ராய் அலைநீளத்திற்கான சமன்பாட்டினைப் பெறுக.'],c:{λ:P,V:R},
s:r`# An electron is accelerated | எலக்ட்ரான் முடுக்கப்படுதல்
~ The potential difference $V$ gives energy $eV$ to the electron. | மின்னழுத்த வேறுபாடு $V$ எலக்ட்ரானுக்கு $eV$ ஆற்றலைத் தருகிறது.
An electron of mass $m$ is accelerated through a potential difference of $V$ volt. The kinetic energy acquired by it is | $m$ நிறை கொண்ட எலக்ட்ரான் $V$ வோல்ட் மின்னழுத்த வேறுபாட்டினால் முடுக்கப்படுகிறது. அது பெறும் இயக்க ஆற்றல்:
= ⟨1¦2⟩mv^2 = eV
So the speed of the electron is | எனவே எலக்ட்ரானின் திசைவேகம்:
= v = √{⟨2eV¦m⟩} #1
# de Broglie wavelength | டி ப்ராய் அலைநீளம்
~ A moving electron behaves like a wave. | இயங்கும் எலக்ட்ரான் ஓர் அலை போலச் செயல்படுகிறது.
A moving particle of momentum $mv$ has a wave associated with it. Its wavelength is | $mv$ உந்தம் கொண்ட இயங்கும் துகளுடன் ஓர் அலை தொடர்புடையது. அதன் அலைநீளம்:
= λ = ⟨h¦mv⟩
Put (1) in this. | இதில் (1) ஐப் பிரதியிட,
= λ = ⟨h¦m√{2eV/m}⟩
! λ = ⟨h¦√{2emV}⟩
# Put the values | மதிப்புகளைப் பிரதியிட
= λ = ⟨6.626 × 10^{-34}¦√{2V × 1.6 × 10^{-19} × 9.11 × 10^{-31}}⟩
= λ = ⟨12.27 × 10^{-10}¦√{V}⟩ "m"
! λ = ⟨12.27¦√{V}⟩ "Å"
# Example and another form | எடுத்துக்காட்டும் மற்றொரு வடிவமும்
~ Higher the voltage, shorter the wavelength | மின்னழுத்தம் கூடினால் அலைநீளம் குறையும்
For $V$ = 100 V, $λ$ = 1.227 Å. | $V$ = 100 V எனில் $λ$ = 1.227 Å.
The kinetic energy is $K$ = $eV$. So the wavelength can also be written as | இயக்க ஆற்றல் $K$ = $eV$. எனவே அலைநீளத்தைப் பின்வருமாறும் எழுதலாம்:
= λ = ⟨h¦√{2mK}⟩`,
d:function(d,f){var i=f.i,k;
 if(i===0){d.a(1);d.r(90,90,16,220,'#b9cdf0','K',3).r(440,90,16,84,'#f3b1aa','K',3).r(440,226,16,84,'#f3b1aa','K',3);for(k=0;k<5;k++){d.t(72,120+k*44,'−',B,26);if(k!==2)d.t(474,120+k*44,'+',R,26)}d.l([98,310,98,400,262,400],'K',3).l([448,310,448,400,318,400],'K',3).r(262,378,56,44,'#fff','K',3,6).m(290,409,'V',R,28);var T=2.6,p=(f.c%T)/T,x=110+p*p*430;d.l([x-10-60*p,200,x,200],'#9db8ee',6);e1(d,x,200,11);d.t(270,150,'faster and faster|வேகம் கூடுகிறது',B,20).m(270,262,'½mv^2 = eV','K',30);return}
 var V=i===3?60+260*(.5-.5*C(f.c*.7)):100,wl=i===3?74/Math.sqrt(V/100):74;d.a(i+1);
 var cx=290+0*f.c,s=f.c*90;d.cv(function(u){var g=Math.exp(-Math.pow((u-cx)/150,2));return 60*g*S((u-s)/wl*2*PI)},40,540,function(u){return u},function(v){return 190-v},P,4.6,{k:220});e1(d,290,190,13);d.v(320,110,400,110,B,5).m(360,96,'v',B,28);
 d.a(i+1);d.dm(290,290,290+wl,290,'','K').m(290+wl/2,330,'λ',P,30);if(i===3){d.a(4,1);d.r(110,370,360,22,'#e6ebf3','K',2,11).r(110,370,Math.max(22,360*(V-40)/300),22,'#f3b1aa',R,2,11).t(150,430,'V = '+Math.round(V)+' V|V = '+Math.round(V)+' V',R,24).t(410,430,'λ = '+(12.27/Math.sqrt(V)).toFixed(2)+' Å|λ = '+(12.27/Math.sqrt(V)).toFixed(2)+' Å',P,24)}else d.m(290,410,i===2?'λ = 12.27/√V Å':'λ = h/mv',P,30)}});

FM.q('u08-q12',{t:['Electron microscope','எலக்ட்ரான் நுண்ணோக்கி'],q:['Briefly explain the principle and working of electron microscope.','எலக்ட்ரான் நுண்ணோக்கியின் தத்துவம் மற்றும் வேலை செய்யும் விதத்தைச் சுருக்கமாக விளக்குக.'],c:{λ:P},
s:r`# Principle | தத்துவம்
~ Shorter wavelength, finer details | அலைநீளம் குறைந்தால் நுண்ணிய விவரங்கள் தெரியும்
It is a direct application of the wave nature of particles. The wave nature of the electron is used in this microscope. | இது துகள்களின் அலை இயல்பின் நேரடிப் பயன்பாடு. இந்த நுண்ணோக்கியில் எலக்ட்ரானின் அலை இயல்பு பயன்படுகிறது.
The resolving power of a microscope is inversely proportional to the wavelength of the radiation used. | நுண்ணோக்கியின் பகுதிறன், பயன்படுத்தப்படும் கதிர்வீச்சின் அலைநீளத்திற்கு எதிர்த்தகவு.
The de Broglie wavelength of electron is a few thousand times less than that of visible light. So the resolving power is very much higher than that of an optical microscope. | எலக்ட்ரானின் டி ப்ராய் அலைநீளம் கண்ணுறு ஒளியின் அலைநீளத்தை விடச் சில ஆயிரம் மடங்கு குறைவு. எனவே ஒளியியல் நுண்ணோக்கியை விட இதன் பகுதிறன் மிக அதிகம்.
It gives a magnification of more than 2,00,000 times. | இது 2,00,000 மடங்குக்கும் அதிகமான உருப்பெருக்கத்தைத் தரும்.
# Lenses for electrons | எலக்ட்ரான்களுக்கான லென்ஸ்கள்
~ A magnetic field focuses the electron beam. | காந்தப்புலம் எலக்ட்ரான் கற்றையைக் குவிக்கிறது.
The construction and working are similar to those of an optical microscope. But the electron beam is focused by electrostatic or magnetic lenses. | இதன் அமைப்பும் வேலை செய்யும் விதமும் ஒளியியல் நுண்ணோக்கியைப் போன்றவை. ஆனால் எலக்ட்ரான் கற்றையை நிலைமின்புல அல்லது காந்தப்புல லென்ஸ்கள் குவிக்கின்றன.
# Working | வேலை செய்யும் விதம்
The electrons emitted from the source are accelerated by high potentials. | மூலத்திலிருந்து உமிழப்படும் எலக்ட்ரான்கள் உயர் மின்னழுத்தத்தால் முடுக்கப்படுகின்றன.
The magnetic condenser lens makes the beam parallel. | காந்தப்புல குவிக்கும் லென்ஸ் கற்றையை இணைக்கற்றையாக மாற்றுகிறது.
The beam passes through the sample and carries its image. | கற்றை பொருளின் வழியே சென்று அதன் பிம்பத்தைத் தாங்கிச் செல்கிறது.
The magnetic objective lens and the magnetic projector lens give the magnified image on the screen. | காந்தப்புலப் பொருளருகு லென்ஸும் காந்தப்புல வீழ்த்தும் லென்ஸும் உருப்பெருக்கப்பட்ட பிம்பத்தைத் திரையில் தருகின்றன.
# Use | பயன்
Electron microscopes are used in almost all branches of science. | எலக்ட்ரான் நுண்ணோக்கிகள் பெரும்பாலும் அனைத்து அறிவியல் துறைகளிலும் பயன்படுகின்றன.`,
d:function(d,f){var i=f.i,k;
 if(i===0){d.a(1,1);d.cv(function(u){return 34*S((u-f.c*60)/170*2*PI)},40,540,function(u){return u},function(v){return 100-v},Y,5,{k:120}).t(290,170,'light: long wavelength|ஒளி: நீண்ட அலைநீளம்',O,20);d.a(1,2);d.cv(function(u){return 26*S((u-f.c*60)/11*2*PI)},40,540,function(u){return u},function(v){return 250-v},P,2.4,{k:520}).t(290,314,'electron: very short wavelength|எலக்ட்ரான்: மிகக் குறைந்த அலைநீளம்',P,20);d.a(1,3);d.t(290,380,'better resolving power|பகுதிறன் அதிகம்',G,24);return}
 if(i===1){d.a(2);d.t(150,40,'optical|ஒளியியல்','K',21).t(430,40,'electron|எலக்ட்ரான்','K',21);d.path('M80,220 Q150,190 220,220 Q150,250 80,220 Z',B,3,{f:'rgba(125,175,240,.4)'});[-46,0,46].forEach(function(q){d.l([150+q,80,150+q,218],Y,3.4).l([150+q,218,150,400],Y,3.4).hd(150+q,150,90,Y,12)});d.t(150,440,'glass lens|கண்ணாடி லென்ஸ்','K',18);d.r(340,190,40,60,'#8a94a6','K',3,4).r(480,190,40,60,'#8a94a6','K',3,4);[-46,0,46].forEach(function(q){d.path('M'+(430+q)+',80 V196 Q'+(430+q)+',226 '+(430+q*.86)+',246 L430,400',P,3.4);d.hd(430+q,150,90,P,12)});d.t(430,440,'magnetic lens|காந்தப்புல லென்ஸ்','K',18);d.l([290,60,290,420],'#c3cbd8',2,{d:1});return}
 var x=230,g=i===2?0:1,Ls=[[110,'condenser lens|குவிக்கும் லென்ஸ்',2],[222,'objective lens|பொருளருகு லென்ஸ்',4],[330,'projector lens|வீழ்த்தும் லென்ஸ்',4]],a=function(j,dt){g?d.a(4):d.a(3,j,dt||0)};
 a(1);d.r(x-13,14,26,22,'#33415c','K',2,3).t(x+130,32,'electron source|எலக்ட்ரான் மூலம்','K',17);Ls.forEach(function(z){a(z[2]);d.r(x-74,z[0]-17,34,34,'#8a94a6','K',2.6,3).r(x+40,z[0]-17,34,34,'#8a94a6','K',2.6,3).t(x+190,z[0]+6,z[1],'K',17)});
 a(3);d.r(x-34,176,68,7,G,'K',1.6).t(x+130,184,'object|பொருள்',G,18);a(4);d.r(x-110,440,220,12,'#d9f2e6','K',3).t(x+190,452,'screen|திரை','K',18);
 var P1=[[x,36,x-24,96,x-24,178],[x-24,178,x-24,214,x,254,x+44,322],[x+44,322,x+34,336,x-0,368,x-90,440]],P2=[[x,36,x+24,96,x+24,178],[x+24,178,x+24,214,x,254,x-44,322],[x-44,322,x-34,336,x,368,x+90,440]];[1,3,4].forEach(function(st,j){a(st,.3);d.l(P1[j],P,3).l(P2[j],P,3)});if(!g){a(1)}for(k=0;k<6;k++){var p=(f.c*.22+k/6)%1,y=36+p*404;if(g||y<(d.p(3,4)>0?440:d.p(3,3)>0?178:d.p(3,1)>0?178:0)){d.a(g?4:3);e1(d,x,y,5)}}}});

FM.q('u08-q13',{t:['Davisson – Germer experiment','டேவிசன் – ஜெர்மர் சோதனை'],q:['Describe briefly Davisson – Germer experiment which demonstrated the wave nature of electrons.','எலக்ட்ரானின் அலை இயல்பினை விவரிக்கும் டேவிசன் – ஜெர்மர் சோதனையைச் சுருக்கமாக விவரி.'],c:{θ:G,λ:P,V:R},
s:r`# Idea | கருத்து
~ Electrons are diffracted by a crystal, just like waves. | அலைகளைப் போலவே எலக்ட்ரான்களும் படிகத்தால் விளிம்பு விளைவடைகின்றன.
In 1927 Davisson and Germer confirmed de Broglie’s hypothesis of matter waves by experiment. | 1927 இல் டேவிசனும் ஜெர்மரும் டி ப்ராயின் பருப்பொருள் அலைகள் பற்றிய எடுகோளைச் சோதனை மூலம் உறுதி செய்தனர்.
A crystal acts as a three-dimensional diffraction grating for matter waves. | பருப்பொருள் அலைகளுக்குப் படிகம் ஒரு முப்பரிமாண விளிம்பு விளைவுக் கீற்றணியாகச் செயல்படுகிறது.
# Set up | அமைப்பு
The filament F is heated by a low tension (L.T.) battery. Electrons are emitted by thermionic emission. | குறைந்த மின்னழுத்த (L.T.) மின்கலத்தால் மின்னிழை F சூடாக்கப்பட்டு, வெப்ப அயனி உமிழ்வால் எலக்ட்ரான்கள் உமிழப்படுகின்றன.
They are accelerated by a high tension (H.T.) battery connected between the filament and the anode aluminium cylinder. | மின்னிழைக்கும் அலுமினிய உருளை ஆனோடுக்கும் இடையே இணைக்கப்பட்ட உயர் மின்னழுத்த (H.T.) மின்கலத்தால் அவை முடுக்கப்படுகின்றன.
Two thin aluminium diaphragms collimate the beam. It strikes a single crystal of nickel. | இரு மெல்லிய அலுமினியத் தகடுகள் கற்றையை இணைக்கற்றையாக்குகின்றன. அது நிக்கல் ஒற்றைப் படிகத்தின் மீது மோதுகிறது.
# Measurement | அளவீடு
~ The detector is turned to change $θ$. | $θ$ ஐ மாற்றப் பகுப்பான் சுழற்றப்படுகிறது.
The electrons scattered by the nickel atoms are received by the electron detector. It measures the intensity of the scattered beam. | நிக்கல் அணுக்களால் சிதறடிக்கப்பட்ட எலக்ட்ரான்களை எலக்ட்ரான் பகுப்பான் பெற்று, சிதறிய கற்றையின் செறிவை அளக்கிறது.
The detector can be rotated so that the angle $θ$ between the incident beam and the scattered beam can be changed. | படுகற்றைக்கும் சிதறிய கற்றைக்கும் இடையே உள்ள கோணம் $θ$ ஐ மாற்றுமாறு பகுப்பானைச் சுழற்றலாம்.
# Result | முடிவு
~ $V$ = 54 V | $V$ = 54 V
For $V$ = 54 V, the intensity has a peak at $θ$ = 50°. It is due to the constructive interference of electrons diffracted from various atomic layers. | $V$ = 54 V க்கு, $θ$ = 50° இல் செறிவு பெருமமாகிறது. பல்வேறு அணு அடுக்குகளிலிருந்து விளிம்பு விளைவடைந்த எலக்ட்ரான் அலைகளின் ஆக்கக் குறுக்கீட்டு விளைவே இதற்குக் காரணம்.
From the known interplanar spacing of nickel, the wavelength was calculated as 1.65 Å. | நிக்கலின் அணுத்தள இடைவெளியிலிருந்து எலக்ட்ரான் அலையின் அலைநீளம் 1.65 Å எனக் கணக்கிடப்பட்டது.
# Compare with de Broglie relation | டி ப்ராய் தொடர்புடன் ஒப்பிடுதல்
= λ = ⟨12.27¦√{V}⟩ "Å" = ⟨12.27¦√{54}⟩ "Å"
! λ = 1.67 "Å"
This agrees very well with the experimental value of 1.65 Å. So the experiment directly verifies the wave nature of moving particles. | இது சோதனை மதிப்பு 1.65 Å உடன் நன்கு பொருந்துகிறது. எனவே இயங்கும் துகள்களின் அலை இயல்பை இச்சோதனை நேரடியாக உறுதி செய்கிறது.`,
d:function(d,f){var i=f.i,k;
 if(i===0){d.a(1);for(var a=0;a<5;a++)for(k=0;k<6;k++)d.c(130+k*64,270+a*38,9,'lg',G,2.4);for(k=0;k<5;k++){var y=40+((f.c*50+k*46)%220);d.l([150,y,430,y],P,3.4,{op:.8})}for(k=0;k<4;k++){var q=(f.c*.4+k/4)%1;d.a(1,2);d.arc(290,264,30+q*220,40,140,O,3,{op:1-q*.7})}d.a(1).t(490,60,'electron/waves|எலக்ட்ரான்/அலைகள்',P,19).t(500,350,'crystal|படிகம்',G,20);return}
 if(i<3){var x=190,yc=400,th=i===2?(20+50*(.5-.5*C(f.c*.8)))*1:50,L=230;d.a(2);d.r(x-46,24,92,150,'rgba(125,175,240,.16)','K',3,10);d.coil(x-16,58,x+16,58,4,O,3.4,8).m(x+30,64,'F',O,22);d.r(x-46,92,36,7,'#8a94a6','K',1.6).r(x+10,92,36,7,'#8a94a6','K',1.6).r(x-46,112,36,7,'#8a94a6','K',1.6).r(x+10,112,36,7,'#8a94a6','K',1.6).r(x-20,130,12,34,'#aeb9ca','K',2).r(x+8,130,12,34,'#aeb9ca','K',2);
  d.a(2,1).t(x+134,64,'filament|மின்னிழை',O,17);d.a(2,2).t(x+134,152,'Al cylinder|Al உருளை','K',17);d.a(2,3).t(x+134,108,'diaphragms|தகடுகள்','K',17);d.a(2,3);d.r(x-60,yc,120,34,'lg',G,3,3).t(x,yc+58,'nickel crystal|நிக்கல் படிகம்',G,20);d.l([x,64,x,yc],P,3);for(k=0;k<6;k++){var p=(f.c*.5+k/6)%1;e1(d,x,66+p*(yc-66),5)}d.a(2,1).l([x-16,58,110,58,110,46],'K',2.6).l([110,38,110,12,x+16,12,x+16,58],'K',2.6).ce(110,42,270).t(76,46,'L.T.|L.T.','K',18).a(2,2).l([110,58,60,58,60,100],'K',2.6).l([60,118,60,150,x-20,150],'K',2.6).ce(60,104,90).ce(60,114,90).t(26,116,'H.T.|H.T.','K',18);
  if(i===2){d.a(3);var t=th*D,ex=x+L*S(t),ey=yc-L*C(t);d.l([x,yc,ex,ey],P,3.4);for(k=0;k<4;k++){p=(f.c*.5+k/4)%1;e1(d,x+p*L*S(t),yc-p*L*C(t),5)}d.x('<g transform="translate('+ex+' '+ey+') rotate('+th+')">').r(-24,-52,48,56,'#f7d9a8','K',3,5).x('</g>');d.a(3,2).arc(x,yc,90,90-th,90,G,4).m(x+104*S(t/2)+8,yc-108*C(t/2),'θ',G,27);d.a(3).t(470,412,'detector|பகுப்பான்','K',20).t(470,446,'θ = '+Math.round(th)+'°|θ = '+Math.round(th)+'°',G,22)}return}
 var X=function(u){return 90+u*4.7},Yv=function(v){return 380-v*260},I=function(u){return .95*Math.exp(-Math.pow((u-0)/17,2))+.62*Math.exp(-Math.pow((u-50)/13,2))+.1};d.a(4);d.v(90,380,550,380,'K',2.6).v(90,392,90,60,'K',2.6).t(200,50,'intensity|செறிவு','K',19).m(540,412,'θ',G,27);[0,30,60,90].forEach(function(z){d.l([X(z),374,X(z),386],'K',2).m(X(z),410,z+'°','K',19)});var g=i===3?d.p(4,1,.4,2.4):1;d.cv(I,3,3+87*Math.max(.02,g),X,Yv,P,5,{k:100});if(g>=1||i===4){d.l([X(50),Yv(I(50)),X(50),380],R,2.4,{d:1}).c(X(50),Yv(I(50)),8,R).m(X(50),Yv(I(50))-18,'50°',R,28).m(450,110,'V = 54 V',R,26)}if(i===4)d.a(5,1).t(290,456,'1.67 Å ≈ 1.65 Å|1.67 Å ≈ 1.65 Å',P,24)}});

FM.q('u08-q14',{t:['Characteristics of photons','ஃபோட்டான்களின் சிறப்பியல்புகள்'],q:['List out the characteristics of photons.','ஃபோட்டான்களின் சிறப்பியல்புகளைப் பட்டியலிடுக.'],c:{E:R,p:B,ν:P,λ:P},
s:r`# (i) Energy | (i) ஆற்றல்
~ Violet photon has more energy than red photon. | ஊதா ஃபோட்டானின் ஆற்றல் சிவப்பு ஃபோட்டானை விட அதிகம்.
Photons are the basic constituents of any radiation. A photon of frequency $ν$ and wavelength $λ$ has energy | ஃபோட்டான்கள் எந்தவொரு கதிர்வீச்சின் அடிப்படைக்கூறு. $ν$ அதிர்வெண்ணும் $λ$ அலைநீளமும் கொண்ட ஃபோட்டானின் ஆற்றல்:
! E = hν = ⟨hc¦λ⟩
# (ii) Energy and intensity | (ii) ஆற்றலும் செறிவும்
~ Brighter light has more photons, not stronger photons. | பொலிவான ஒளியில் ஃபோட்டான்கள் அதிகம்; ஒவ்வொன்றின் ஆற்றலும் அதேதான்.
The energy of a photon is determined by the frequency of the radiation and not by its intensity. | ஃபோட்டானின் ஆற்றல் கதிர்வீச்சின் அதிர்வெண்ணால் தீர்மானிக்கப்படுகிறது; அதன் செறிவால் அல்ல.
# (iii) Speed and momentum | (iii) வேகமும் உந்தமும்
Photons travel with the speed of light. The momentum of a photon is | ஃபோட்டான்கள் ஒளியின் வேகத்தில் செல்கின்றன. ஃபோட்டானின் உந்தம்:
! p = ⟨h¦λ⟩ = ⟨hν¦c⟩
# (iv) No charge | (iv) மின்னூட்டம் இல்லை
~ An electron bends. A photon goes straight. | எலக்ட்ரான் விலகுகிறது; ஃபோட்டான் நேராகச் செல்கிறது.
Photons are electrically neutral. So they are not deflected by electric and magnetic fields. | ஃபோட்டான்கள் மின் நடுநிலைத் தன்மை உடையவை. எனவே மின்புலத்தாலும் காந்தப்புலத்தாலும் விலகல் அடையாது.
# (v) Collision with matter | (v) பருப்பொருளுடன் மோதல்
When a photon interacts with matter, the total energy, total linear momentum and total angular momentum are conserved. | ஃபோட்டான் பருப்பொருளுடன் வினைபுரியும்போது மொத்த ஆற்றல், மொத்த நேர்க்கோட்டு உந்தம், மொத்தக் கோண உந்தம் ஆகியவை மாறாது.
But the number of photons may not be conserved, since a photon may be absorbed or a new photon may be produced. | ஆனால் ஃபோட்டான் உட்கவரப்படலாம் அல்லது புதிய ஃபோட்டான் உருவாகலாம் என்பதால், ஃபோட்டான்களின் எண்ணிக்கை மாறலாம்.`,
d:function(d,f){var i=f.i,k,pk=function(x,y,c,wl,s){s=s||1;d.r(x-40*s,y-24*s,80*s,48*s,'rgba(245,190,60,.22)',c,2.6,24*s);d.cv(function(u){return 12*s*S((u-x)/wl*2*PI)},x-30*s,x+30*s,function(u){return u},function(v){return y-v},c,3,{k:60})},sp=function(k,n,v){return 40+(((f.c*(v||.25)+k/n)%1)*500)};d.a(i+1);
 if(i===0){[[110,R,22,70,'red|சிவப்பு'],[230,G,15,105,'green|பச்சை'],[350,P,9,150,'violet|ஊதா']].forEach(function(z,j){var x=60+((f.c*.2+j*.2)%1)*230;pk(x+20,z[0],z[1],z[2]);d.r(370,z[0]-16,z[3],32,z[1],null,0,4).t(370+z[3]/2,z[0]-26,z[4],z[1],18)});d.t(440,410,'energy hν|ஆற்றல் hν','K',20)}
 if(i===1){d.t(100,60,'dim|மங்கல்','K',21).t(100,260,'bright|பொலிவு','K',21);for(k=0;k<2;k++)pk(sp(k,2),130,P,10);for(k=0;k<8;k++)pk(sp(k,8),310+((k*47)%3)*50-10,P,10,.85);d.t(290,460,'same energy hν for each|ஒவ்வொன்றின் ஆற்றலும் hν',P,20)}
 if(i===2){pk(sp(0,1,.4),190,P,11,1.3);d.v(230,280,350,280,G,6).m(290,320,'c = 3 × 10^8 m/s',G,26).l([30,230,550,230],'#c3cbd8',2)}
 if(i===3){d.r(170,60,250,26,'#f3b1aa','K',3).r(170,330,250,26,'#b9cdf0','K',3).t(295,50,'+   +   +   +|+   +   +   +',R,24).t(295,384,'−   −   −   −|−   −   −   −',B,24);var p=(f.c*.4)%1;d.l([30,190,560,190],Y,2,{d:1});pk(40+p*500,190,P,10);var x=40+p*500,dy=x>170?Math.pow((Math.min(x,420)-170)/250,2)*70+(x>420?(x-420)*.56:0):0,y=240-dy;var q=[],j;for(j=0;j<=40;j++){var X=40+j/40*500,Dy=X>170?Math.pow((Math.min(X,420)-170)/250,2)*70+(X>420?(X-420)*.56:0):0;q.push(X,240-Dy)}d.l(q,'#9db8ee',2.6,{d:1});e1(d,x,y,10);d.t(490,214,'photon|ஃபோட்டான்',P,18).t(500,84,'electron|எலக்ட்ரான்',B,18)}
 if(i===4){var T=3.2,p=(f.c%T)/T,c=[290,230];if(p<.45){var u=p/.45;pk(50+u*220,230,P,10);e1(d,c[0],c[1],15)}else{u=(p-.45)/.55;d.x('<g transform="rotate(-38 290 230)">');pk(290+u*230,230,O,14);d.x('</g>');e1(d,290+u*170,230+u*110,15);d.l([290,230,290+u*170,230+u*110],'#9db8ee',3)}d.t(290,420,'energy before = energy after|முன் ஆற்றல் = பின் ஆற்றல்',G,21)}}});

FM.q('u08-q15',{t:['Applications of photo cell','ஒளி மின்கலத்தின் பயன்கள்'],q:['Give the applications of photocell.','ஒளி மின்கலத்தின் பயன்களைத் தருக.'],c:{},
s:r`# Switches and sensors | இயக்கிகளும் உணர்விகளும்
~ Dark: light on. Bright: light off. | இருள்: விளக்கு எரியும். வெளிச்சம்: அணையும்.
Photo cells have many applications, especially as switches and sensors. | ஒளி மின்கலங்கள் குறிப்பாக மின் இயக்கிகளாகவும் மின் உணர்விகளாகவும் பயன்படுகின்றன.
Automatic lights that turn on when it gets dark use photo cells. | இருள் நேரத்தில் தானாக ஒளிரும் விளக்குகளில் ஒளி மின்கலங்கள் பயன்படுகின்றன.
Street lights that switch on and off according to night or day use photo cells. | இரவு, பகலுக்கேற்ப ஒளிரும் அல்லது அணையும் தெருவிளக்குகளில் பயன்படுகின்றன.
# Sound in motion pictures | திரைப்படங்களில் ஒலி
~ Light through the sound track changes, so the current changes. | ஒலித்தடத்தின் வழியே செல்லும் ஒளி மாறுவதால் மின்னோட்டமும் மாறுகிறது.
Photo cells are used for the reproduction of sound in motion pictures. | திரைப்படங்களில் ஒலியைத் திரும்பப் பெறுவதற்கு ஒளி மின்கலங்கள் பயன்படுகின்றன.
# Timers in races | பந்தயங்களில் கடிகாரம்
~ The timer works when the light beam is cut. | ஒளிக்கற்றை தடுக்கப்படும்போது கடிகாரம் செயல்படுகிறது.
They are used as timers to measure the speeds of athletes during a race. | ஓட்டப்பந்தயங்களில் தடகள வீரர்களின் வேகத்தை அளவிடும் கடிகாரங்களில் பயன்படுகின்றன.
# Exposure meters in photography | புகைப்படத் துறையில் ஒளி அளவி
In photography they are used to measure the intensity of the given light and to calculate the exact time of exposure. | புகைப்படத் துறையில் ஒளிச்செறிவை அளவிடவும், ஒளி படுவதற்குத் தேவையான நேரத்தைக் கணக்கிடவும் பயன்படுகின்றன.`,
d:function(d,f){var i=f.i,k;d.a(i+1);
 if(i===0){var n=.5-.5*C(f.c*.8),nt=n>.5;d.r(20,20,540,400,'rgb('+Math.round(190-170*n)+','+Math.round(222-190*n)+','+Math.round(250-180*n)+')',null,0,10);if(nt){d.c(120,90,28,'#f3ead0').c(132,82,26,'rgb('+Math.round(190-170*n)+','+Math.round(222-190*n)+','+Math.round(250-180*n)+')')}else{d.c(120,90,30,'#ffd23f',Y,3)}d.r(20,370,540,50,'#5b6b86',null,0,0);d.l([360,370,360,150,440,130],'#22304a',10);if(nt)d.path('M446,140 L380,370 H530 Z','N',.01,{f:'rgba(255,230,120,.45)'});d.path('M420,120 h56 l8,20 h-72 Z','K',2,{f:nt?'#ffe27a':'#aeb9ca'}).c(360,142,9,P,'#fff',2);d.t(290,456,nt?'dark: lamp on|இருள்: விளக்கு எரிகிறது':'day: lamp off|பகல்: விளக்கு அணைந்துள்ளது','K',21)}
 if(i===1){var s=(f.c*40)%30;d.r(190,30,90,380,'#33415c','K',2);for(k=0;k<14;k++){var y=((k*30+s)%390)+26;d.r(198,y,12,14,'#fff').r(260,y,12,14,'#fff')}for(k=0;k<76;k++){var a=14+12*S((k*5+f.c*40)/17)*S((k*5+f.c*40)/47);d.r(236-a/1.4,32+k*5,a*1.4,4,'#e8f1fd')}d.c(60,220,18,'#ffd23f',Y,3);d.l([80,220,186,220],Y,5).l([284,220,370,220],Y,2+4*Math.abs(S(f.c*3)));d.r(372,190,60,60,'#e8f1fd','K',3,8).t(402,280,'photo cell|ஒளி மின்கலம்','K',18);d.path('M480,200 h18 l28,-24 v88 l-28,-24 h-18 Z','K',3,{f:'#c9d1dc'});for(k=0;k<3;k++){var q=(f.c*.8+k/3)%1;d.arc(520,220,16+q*40,-40,40,B,3)}d.l([432,220,480,220],'K',3).t(236,446,'film|படச்சுருள்','K',20)}
 if(i===2){var T=4,p=(f.c%T)/T,x=40+p*500,cut=Math.abs(x-300)<18;d.l([20,360,560,360],'K',4);d.r(286,60,28,20,'#ffd23f','K',2.4,3).r(284,340,32,20,'#e8f1fd','K',2.6,3);d.l([300,82,300,cut?270:338],Y,5);var w=S(f.c*12);d.c(x,240,15,'#ffcf9e','K',3).l([x,255,x-4,306],O,9).l([x-4,306,x+24*w,356],'K',6).l([x-4,306,x-24*w,356],'K',6).l([x-1,268,x+26,280+10*w],'K',5).l([x-1,268,x-24,284-10*w],'K',5);d.r(400,40,140,60,'#0b1220','K',3,8).t(470,80,(p<.52?(p*T*5):(2.08*5)).toFixed(2)+' s|'+(p<.52?(p*T*5):(2.08*5)).toFixed(2)+' s','W',26);d.t(300,400,'light beam and photo cell|ஒளிக்கற்றையும் ஒளி மின்கலமும்','K',19)}
 if(i===3){var L=.5+.5*S(f.c*.9);d.c(90,110,26+8*L,'rgba(255,210,63,'+(.35+.65*L)+')',Y,3);for(k=0;k<8;k++)d.l([90+42*C(k*45*D),110+42*S(k*45*D),90+(50+22*L)*C(k*45*D),110+(50+22*L)*S(k*45*D)],Y,3);d.r(270,120,240,160,'#33415c','K',3,14).r(330,96,70,26,'#33415c','K',3,5).c(390,200,58,'#c9d1dc','K',4).c(390,200,38,'#26344c','K',3).c(390,200,8+22*(1-L),'#7fb8f0').r(462,136,34,20,'lp',P,2.4,4);light(d,f,140,120,262,170,1,Y,13,0);d.t(390,320,'camera|புகைப்படக் கருவி','K',20);d.t(290,390,L>.5?'bright: short time|பொலிவு: குறைந்த நேரம்':'dim: long time|மங்கல்: அதிக நேரம்',L>.5?G:R,22)}}});

FM.q('u08-q16',{t:['Characteristic X-ray spectra','சிறப்பு X–கதிர் நிறமாலை'],q:['How do we obtain characteristic x-ray spectra?','சிறப்பு X–கதிர் நிறமாலையை எவ்வாறு நாம் பெறுகிறோம்?'],c:{'K_α':R,'K_β':O},
s:r`# What is it? | இது என்ன?
~ Sharp peaks on the continuous curve | தொடர் வளைகோட்டின் மீது கூர்மையான முகடுகள்
When the target is hit by fast electrons, the X-ray spectrum shows some narrow peaks at some well-defined wavelengths. | வேகமான எலக்ட்ரான்கள் இலக்கைத் தாக்கும்போது, நன்கு வரையறுக்கப்பட்ட சில அலைநீளங்களில் குறுகிய முகடுகள் X–கதிர் நிறமாலையில் தோன்றுகின்றன.
The line spectrum showing these peaks is called characteristic X-ray spectrum. It is due to electronic transitions within the atoms. | இந்த முகடுகளைக் காட்டும் வரி நிறமாலை சிறப்பு X–கதிர் நிறமாலை எனப்படும். இது அணுவினுள் ஏற்படும் எலக்ட்ரான் நிலைமாற்றத்தால் தோன்றுகிறது.
# A vacancy in the K-shell | K–கூட்டில் காலியிடம்
~ The fast electron knocks out an inner electron. | வேக எலக்ட்ரான் ஓர் உள் எலக்ட்ரானை வெளியேற்றுகிறது.
An energetic electron penetrates into the target atom and removes an electron from the K-shell. | அதிக ஆற்றல் கொண்ட எலக்ட்ரான் இலக்கு அணுவின் உள்ளே ஊடுருவி K–கூட்டிலிருந்து ஓர் எலக்ட்ரானை வெளியேற்றுகிறது.
# X-ray photon | X–கதிர் ஃபோட்டான்
An electron from an outer orbit jumps to fill up the vacancy in the K-shell. | வெளிச் சுற்றுப்பாதையிலிருந்து ஓர் எலக்ட்ரான் தாவி K–கூட்டின் காலியிடத்தை நிரப்புகிறது.
During this downward transition, the energy difference between the levels is given out as an X-ray photon of definite wavelength. | இந்தக் கீழ்நோக்கிய நிலைமாற்றத்தில், ஆற்றல் மட்டங்களின் வேறுபாடு குறிப்பிட்ட அலைநீளமுள்ள X–கதிர் ஃபோட்டானாக வெளிவருகிறது.
These wavelengths are characteristic of the target and form the line spectrum. | இந்த அலைநீளங்கள் இலக்குப் பொருளின் சிறப்புப் பண்பாக அமைந்து வரி நிறமாலையை உருவாக்குகின்றன.
# K-series and L-series | K–வரிசை, L–வரிசை
~ $K_α$: L → K, $K_β$: M → K | $K_α$: L → K, $K_β$: M → K
**K-series:** electronic transitions from L, M, N, ... levels to the K-level. | **K–வரிசை:** L, M, N, ... மட்டங்களிலிருந்து K மட்டத்திற்கு எலக்ட்ரான் நிலைமாற்றம்.
**L-series:** an L-electron is knocked out and the vacancy is filled from M, N, O, ... levels. It has longer wavelengths. | **L–வரிசை:** ஓர் L–எலக்ட்ரான் வெளியேற்றப்பட்டு, அக்காலியிடம் M, N, O, ... மட்டங்களிலிருந்து நிரப்பப்படுகிறது. இதன் அலைநீளம் அதிகம்.
The two peaks in the X-ray spectrum of molybdenum are its $K_α$ and $K_β$ lines. | மாலிப்டினத்தின் X–கதிர் நிறமாலையில் காணப்படும் இரு முகடுகள் $K_α$, $K_β$ வரிகள்.`,
d:function(d,f){var i=f.i,k;
 if(i===0||(i===3&&d.p(4,3)>0)){d.a(i+1,i?3:0);var X=function(u){return 90+u*46},Yv=function(v){return 390-v*300},I=function(u){return u<1.6?0:.95*(u-1.6)*Math.exp(-(u-1.6)*.75)*.62+.62*Math.exp(-Math.pow((u-5.6)/.13,2))+.34*Math.exp(-Math.pow((u-4.9)/.12,2))};d.v(80,390,560,390,'K',2.6).v(90,400,90,60,'K',2.6).t(200,52,'relative intensity|சார்புச் செறிவு','K',18).t(470,424,'wavelength|அலைநீளம்','K',18);d.cv(I,1.6,9.6,X,Yv,B,4.6,{k:400});d.a(i+1,i?3:1).m(X(5.6)+22,Yv(I(5.6))+2,'K_α',R,29).m(X(4.9)-22,Yv(I(4.9))-4,'K_β',O,27);return}
 if(i<3){var x=270,y=225,T=4,p=(f.c%T)/T,R0=[0,54,110,170],dn=i===2;d.a(i+1);for(k=1;k<4;k++)d.c(x,y,R0[k],'none','#9aa9bf',2);d.c(x,y,22,'lr',R,3).t(x,y+8,'+|+',R,24);['K','L','M'].forEach(function(z,j){d.t(x+R0[j+1]+0,y-6+0,'','K').m(x+(R0[j+1]+14)*C(-50*D),y-(R0[j+1]+14)*S(-50*D)+6,z,'K',22)});
  var pos=function(sh,a){return[x+R0[sh]*C(a*D),y-R0[sh]*S(a*D)]};[[1,200],[2,20],[2,75],[2,150],[2,215],[2,265],[3,10],[3,60],[3,110],[3,170],[3,235]].forEach(function(z){if(dn&&z[0]===2&&z[1]===75)return;var q=pos(z[0],z[1]);e1(d,q[0],q[1],8)});
  var kq=pos(1,70);if(!dn){if(p<.35){var u=p/.35;d.l([30+u*(kq[0]-40)-40,60+u*(kq[1]-60)-20,30+u*(kq[0]-40),60+u*(kq[1]-60)],'#9db8ee',6);e1(d,30+u*(kq[0]-40),60+u*(kq[1]-60),10);e1(d,kq[0],kq[1],8)}else{u=(p-.35)/.65;e1(d,kq[0]+u*240,kq[1]+u*160,8);d.c(kq[0],kq[1],9,'#fff',R,2.6);e1(d,kq[0]+u*180,kq[1]-u*150,10)}d.t(80,44,'fast electron|வேக எலக்ட்ரான்',B,18).t(300,440,'vacancy in the K-shell|K–கூட்டில் காலியிடம்',R,20)}
  else{var a=pos(2,75);if(p<.35){u=p/.35;d.c(kq[0],kq[1],9,'#fff',R,2.6);e1(d,a[0]+(kq[0]-a[0])*u,a[1]+(kq[1]-a[1])*u,8);d.l([a[0],a[1],kq[0],kq[1]],R,3,{d:1})}else{u=(p-.35)/.65;e1(d,kq[0],kq[1],8);pho(d,kq[0]+10,kq[1]-6,560,60,u,P,80,11,8)}d.c(a[0],a[1],p<.35?0.01:9,'#fff','#9aa9bf',2);d.t(500,44,'X-ray photon|X–கதிர் ஃபோட்டான்',P,18)}return}
 var lv=[[400,'K','n = 1'],[270,'L','n = 2'],[180,'M','n = 3'],[118,'N','n = 4'],[76,'O','n = 5']];d.a(4);lv.forEach(function(z){d.l([80,z[0],500,z[0]],'K',3.4).m(532,z[0]+8,z[1],'K',26).m(44,z[0]+7,z[2],'M',17)});d.a(4,1);[[130,270,'K_α',R],[180,180,'K_β',O],[230,118,'K_γ',P]].forEach(function(z,k){d.a(4,1,k*.6);d.v(z[0],z[1],z[0],396,z[3],5).m(z[0]+22,350,z[2],z[3],24)});d.a(4,2);[[340,180,'L_α'],[390,118,'L_β'],[440,76,'L_γ']].forEach(function(z,k){d.a(4,2,k*.6);d.v(z[0],z[1],z[0],266,B,5).m(z[0]+22,240,z[2],B,23)})}});
})();
