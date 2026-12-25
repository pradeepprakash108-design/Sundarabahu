
FM.q('u05-q6',{t:['Properties of electromagnetic waves','மின்காந்த அலைகளின் பண்புகள்'],q:['Write down the properties of electromagnetic waves.','மின்காந்த அலைகளின் பண்புகளைக் கூறுக.'],c:{E:R,B:B},
s:r`# How they are produced and travel | உருவாக்கமும் பரவலும்
~ They can travel through vacuum. | இவை வெற்றிடத்திலும் பரவும்.
(1) They are produced by any accelerated charge. | (1) முடுக்கிவிடப்பட்ட மின்துகள்கள் மின்காந்த அலைகளை உருவாக்குகின்றன.
(2) They do not require any medium. So they are non-mechanical waves. | (2) இவை பரவ எந்த ஊடகமும் தேவையில்லை. எனவே இவை இயந்திர அலைகள் அல்ல.
# Transverse waves | குறுக்கலைகள்
~ $\v{E}$, $\v{B}$ and the direction of travel are at 90° to each other. | $\v{E}$, $\v{B}$, பரவும் திசை மூன்றும் ஒன்றுக்கொன்று 90° இல் உள்ளன.
(3) They are transverse waves. The electric field vector, the magnetic field vector and the direction of propagation are mutually perpendicular. | (3) இவை குறுக்கலைகள். மின்புல வெக்டர், காந்தப்புல வெக்டர், அலை பரவும் திசை மூன்றும் ஒன்றுக்கொன்று செங்குத்தானவை.
# Speed | வேகம்
~ They are slower in a medium. | ஊடகத்தில் இவற்றின் வேகம் குறையும்.
(4) In vacuum they travel with the speed of light. | (4) வெற்றிடத்தில் ஒளியின் வேகத்தில் செல்கின்றன.
= c = ⟨1¦√{ε_0μ_0}⟩ = 3 × 10^8 "m s⁻¹"
(5) In a medium the speed is less than that in vacuum ($v$ < $c$). Refractive index: | (5) ஊடகத்தில் வேகம் வெற்றிடத்தை விடக் குறைவு ($v$ < $c$). ஒளிவிலகல் எண்:
= n = ⟨c¦v⟩ = √{ε_rμ_r}
# Behaviour | இயல்பு
(6) They are not deflected by an electric field or a magnetic field. | (6) மின்புலத்தாலும் காந்தப்புலத்தாலும் விலகல் அடையாது.
(7) They show interference, diffraction and polarisation. | (7) குறுக்கீட்டு விளைவு, விளிம்பு விளைவு, தளவிளைவு ஆகியவற்றுக்கு உட்படும்.
# Energy and momentum | ஆற்றலும் உந்தமும்
~ Left: absorbed. Right: reflected. | இடது: உட்கவரப்படுகிறது. வலது: எதிரொளிக்கப்படுகிறது.
(8) They carry energy, linear momentum and angular momentum. | (8) இவை ஆற்றல், நேர்க்கோட்டு உந்தம், கோண உந்தம் ஆகியவற்றைக் கொண்டுள்ளன.
(9) If a wave of energy $U$ is completely absorbed by a surface, the momentum given to it is | (9) $U$ ஆற்றல் கொண்ட அலை ஒரு பரப்பால் முழுவதும் உட்கவரப்பட்டால், பரப்புக்கு அளிக்கப்படும் உந்தம்
= p = ⟨U¦c⟩
(10) If it is totally reflected, the momentum given to the surface is | (10) அலை முழுவதும் எதிரொளிக்கப்பட்டால், பரப்புக்கு அளிக்கப்படும் உந்தம்
= Δp = ⟨U¦c⟩ - \p{-⟨U¦c⟩} = 2⟨U¦c⟩`,
d:function(d,f){var y=220;
 d.s(1,function(){var a=S(f.c*4);d.a(1,1).l([80,y-70,80,y+70],'M',2.4,{d:1}).q(80,y-56*a,'-',16).t(80,y+110,'oscillating/charge|அலைவுறும்/மின்துகள்','K',18);emw(d,150,500,y,56,f.c*4,2.5,{m:24});d.a(1,2).t(340,y+130,'no medium needed|ஊடகம் தேவையில்லை',G,22)});
 d.s(2,function(){d.a(2);emw(d,120,470,y,96,f.c*1.6,1.5);d.m(118,y-110,r`\v{E}`,R,31).m(62,y+96,r`\v{B}`,B,31).t(480,y+44,'direction of/propagation|அலை பரவும்/திசை','K',18)});
 d.s(3,function(){var s=f.c*70;d.a(3).r(290,90,270,220,'#dbe8fb',null,0,0).t(150,70,'vacuum|வெற்றிடம்','K',21).t(424,70,'medium|ஊடகம்',B,21);d.cv(function(u){return 50*S(u<290?(u-s)/90*2*PI:((290-s)/90+(u-290)/56)*2*PI)},20,560,function(u){return u},function(v){return 200-v},R,4.5,{k:240});d.v(90,360,210,360,G,6).m(150,396,'c',G,30);d.a(3,3).v(388,360,462,360,G,6).m(424,396,'v < c',G,30)});
 d.s(4,function(){d.a(4,1);d.r(60,60,230,34,'lr',R,2.6).r(60,190,230,34,'lb',B,2.6).t(175,84,'+   +   +   +   +',R,24).t(175,214,'−   −   −   −   −',B,24);d.cv(function(u){return 12*S((u-f.c*60)/36*2*PI)},20,340,function(u){return u},function(v){return 142-v},O,4,{k:160}).hd(352,142,0,O,16).t(460,150,'goes straight|நேராகச் செல்லும்',O,20);d.a(4,2);for(var k=0;k<2;k++)for(var j=0;j<6;j++){var q=(f.c*.3+j/6)%1;d.arc(150,330+k*50,8+q*150,-50,50,k?B:R,2.6,{op:1-q*.8})}d.l([150,276,150,320],'K',7).l([150,341,150,369],'K',7).l([150,391,150,434],'K',7).t(460,350,'interference|குறுக்கீட்டு விளைவு','K',20)});
 d.s(5,function(){var q=(f.c*.4)%1;[[0,G,'absorbed|உட்கவரப்படுகிறது','p = U/c'],[290,O,'reflected|எதிரொளிப்பு','Δp = 2U/c']].forEach(function(z,k){d.a(5,k?4:2);var x=z[0];d.r(x+214,90,26,200,k?'#e4eefb':'#33415c','K',3);d.cv(function(u){return 14*S((u-f.c*70)/36*2*PI)},x+24,x+200,function(u){return u},function(v){return 160-v},R,4,{k:120}).hd(x+206,160,0,R,16);if(k){d.cv(function(u){return 14*S((u+f.c*70)/36*2*PI)},x+24,x+200,function(u){return u},function(v){return 230-v},R,3,{op:.7,k:120});d.hd(x+20,230,180,R,16)}d.v(x+244,190,x+(k?288:270),190,z[1],6,{full:1}).t(x+140,334,z[2],'K',21).m(x+140,386,z[3],z[1],30)})})}});

FM.q('u05-q7',{t:['Sources of electromagnetic waves','மின்காந்த அலைகளின் மூலங்கள்'],q:['Discuss the source of electromagnetic waves.','மின்காந்த அலைகளின் மூலங்களைப் பற்றி விளக்கவும்.'],c:{E:R,'E_x':R,'E_0':R,B:B,'B_y':B,'B_0':B},
s:r`# Charge at rest | ஓய்வில் உள்ள மின்துகள்
~ Only an electric field. | மின்புலம் மட்டும்.
A stationary charge produces only an electric field. | ஓய்வில் உள்ள மின்துகள் மின்புலத்தை மட்டுமே உருவாக்கும்.
# Charge with uniform velocity | சீரான திசைவேகத்தில் மின்துகள்
~ The magnetic field does not change with time. | காந்தப்புலம் நேரத்தைப் பொறுத்து மாறுவதில்லை.
Charges moving with uniform velocity give a steady current. It produces a steady magnetic field around the conductor. | சீரான திசைவேகத்தில் இயங்கும் மின்துகள்கள் மாறாத மின்னோட்டத்தைத் தரும். இது கடத்தியைச் சுற்றி மாறாத காந்தப்புலத்தை உருவாக்கும்.
# Accelerated charge | முடுக்கப்பட்ட மின்துகள்
~ An oscillating charge is an accelerated charge. | அலைவுறும் மின்துகள் ஒரு முடுக்கப்பட்ட மின்துகள்.
When a charge accelerates, both the electric and magnetic fields change with time. So electromagnetic waves are produced. | மின்துகள் முடுக்கமடையும்போது மின்புலம், காந்தப்புலம் இரண்டும் நேரத்தைப் பொறுத்து மாறும். எனவே மின்காந்த அலைகள் உருவாகின்றன.
Any oscillatory motion is an accelerated motion. So a charge oscillating about its mean position produces electromagnetic waves. | எந்த ஒரு அலைவு இயக்கமும் முடுக்கப்பட்ட இயக்கமே. எனவே மையப்புள்ளியைப் பொறுத்து அலைவுறும் மின்துகள் மின்காந்த அலைகளைத் தோற்றுவிக்கும்.
# The wave | அலை
~ $\v{E}$ along $x$, $\v{B}$ along $y$, wave along $z$ | $\v{E}$: $x$ அச்சு, $\v{B}$: $y$ அச்சு, அலை: $z$ அச்சு
If the wave travels along $z$ and the electric field is along $x$, the magnetic field is along $y$. | அலை $z$ அச்சிலும் மின்புலம் $x$ அச்சிலும் இருந்தால், காந்தப்புலம் $y$ அச்சில் இருக்கும்.
= E_x = E_0 sin(kz - ωt)
= B_y = B_0 sin(kz - ωt)
$k$ is the wave number and $ω$ is the angular frequency. The fields oscillate with the frequency of the source. | $k$ அலை எண், $ω$ கோண அதிர்வெண். புலங்கள், மூலத்தின் அதிர்வெண்ணிலேயே அலைவுறும்.
# Speed and energy | வேகமும் ஆற்றலும்
In vacuum: | வெற்றிடத்தில்:
= c = ⟨E_0¦B_0⟩
In a medium: | ஊடகத்தில்:
= v = ⟨E_0¦B_0⟩ < c
The energy of electromagnetic waves comes from the energy of the oscillating charge. | மின்காந்த அலைகளின் ஆற்றல், அலைவுறும் மின்துகளின் ஆற்றலிலிருந்து கிடைக்கிறது.`,
d:function(d,f){var y=210;
 d.s(1,function(){d.a(1);for(var k=0;k<12;k++){var a=k*30*D;d.v(290+24*C(a),y-24*S(a),290+140*C(a),y-140*S(a),R,3.6)}d.q(290,y,'+',22).m(456,y-20,r`\v{E}`,R,31).t(290,y+190,'at rest|ஓய்வில்','K',22)});
 d.s(2,function(){d.a(2);d.l([40,y,540,y],'cu',12);d.fl([40,y,540,y],60,R);d.a(2,1);[150,290,430].forEach(function(x){ring(d,x,y,24,100,B,3.6,function(){d.l([x-26,y,x+12,y],'cu',12)});d.hd(x-24,y-2,90,B,16).hd(x+24,y+2,270,B,16)});d.m(480,y-90,r`\v{B}`,B,31).v(60,y-40,120,y-40,'K',4).m(84,y-54,'i','K',28).t(290,y+160,'steady magnetic field|மாறாத காந்தப்புலம்',B,21)});
 d.s(3,5,function(){var a=S(f.c*3);d.a(3).l([84,y-90,84,y+90],'M',2.4,{d:1}).c(84,y,4,'M').q(84,y-72*a,'+',17).t(110,y+134,'oscillating charge|அலைவுறும் மின்துகள்','K',18);d.a(3,1);emw(d,160,500,y,f.i===3?78:66,f.c*3,2,{m:22});d.m(154,y-92,r`\v{E}`,R,30).m(136,y+72,r`\v{B}`,B,30);if(f.i===3){d.a(4,1);d.v(420,400,420,340,R,4).v(420,400,384,430,B,4).v(420,400,490,400,'K',4).m(404,348,'x',R,25).m(368,438,'y',B,25).m(506,408,'z','K',25)}d.a(5,3).t(340,y+150,'energy travels →|ஆற்றல் பரவுகிறது →',G,22)})}});

/* source, prism, screen; fn = brightness of each colour */
function spectro(d,f,src,fn,o){o=o||{};var i,n=o.n||160,L=o.lines;src();d.l([o.x||112,120,236,116],o.ray||'#c8ccd6',8).l([o.x||112,120,236,116],o.in||'#fff',4.4);d.path('M264,56 L322,164 L206,164 Z','K',3.4,{f:'#e4eefb'});var T=L||[0,.17,.34,.5,.66,.83,1];T.forEach(function(t){if(fn(t)>.1)d.l([276,112,470,56+(1-t)*124],col(t),L?3:8,{op:.9*fn(t)})});d.r(470,40,12,156,'#fff','K',2.6);d.t(264,196,'prism|முப்பட்டகம்','K',18).t(478,224,'screen|திரை','K',18);
 strip(d,50,270,480,86,fn,n);d.t(72,390,'violet|ஊதா',P,18).t(508,390,'red|சிவப்பு',R,18)}
function bulb(d,x,y){d.c(x,y,26,'#fff3bf','#f0a400',3.4).path('M'+(x-9)+','+(y+4)+' l5,-12 l5,12 l5,-12 l5,12','#c2620a',2.6).r(x-11,y+25,22,16,'#8a94a6','K',2,2);for(var k=0;k<7;k++){var a=(200-k*37)*D;d.l([x+33*C(a),y-33*S(a),x+42*C(a),y-42*S(a)],'#f0a400',3.4)}}
function gas(d,x,y,f,c,b){d.r(x-34,y-40,68,80,b||'lr',c,3,14);for(var k=0;k<7;k++)d.c(x+24*S(f.c*(1+k*.21)+k*2),y+28*C(f.c*(.8+k*.17)+k*1.3),5,c)}
FM.q('u05-q8',{t:['Types of emission spectrum','வெளியிடு நிறமாலையின் வகைகள்'],q:['Explain the types of emission spectrum.','வெளியிடு நிறமாலையின் வகைகளை விளக்கவும்.'],c:{},
s:r`# Emission spectrum | வெளியிடு நிறமாலை
~ Light from the source goes straight to the prism. | மூலத்திலிருந்து வரும் ஒளி நேராக முப்பட்டகத்துக்குச் செல்கிறது.
The spectrum obtained from a self-luminous source is called emission spectrum. Each source has its own characteristic emission spectrum. | சுய ஒளிர்வு கொண்ட மூலத்திலிருந்து பெறப்படும் நிறமாலை வெளியிடு நிறமாலை எனப்படும். ஒவ்வொரு ஒளிமூலமும் தனிச்சிறப்பான வெளியிடு நிறமாலையைப் பெற்றுள்ளது.
It is of three types: continuous, line and band emission spectrum. | இது மூன்று வகைப்படும்: தொடர், வரி, பட்டை வெளியிடு நிறமாலை.
# (i) Continuous emission spectrum | (i) தொடர் வெளியிடு நிறமாலை
~ All colours from violet to red, without any gap. | ஊதாவிலிருந்து சிவப்பு வரை இடைவெளியின்றி அனைத்து நிறங்களும்.
When light from an incandescent lamp (filament bulb) passes through a prism, it splits into seven colours. It contains all the visible wavelengths from violet to red. | ஒளிரும் மின்னிழை விளக்கின் ஒளி முப்பட்டகம் வழியே செல்லும்போது ஏழு நிறங்களாகப் பிரிகை அடையும். இதில் ஊதாவிலிருந்து சிவப்பு வரை உள்ள அனைத்து அலைநீளங்களும் உள்ளன.
**Examples:** carbon arc, incandescent solids and liquids. | **எடுத்துக்காட்டுகள்:** கார்பன் வில் விளக்கு, ஒளிரும் திட, திரவப் பொருள்கள்.
# (ii) Line emission spectrum | (ii) வரி வெளியிடு நிறமாலை
~ Sharp bright lines on a dark background. | கருமையான பின்னணியில் கூர்மையான ஒளிர் வரிகள்.
Light from a hot gas gives a line spectrum. It has sharp lines of definite wavelengths. It is also called discontinuous spectrum. | உயர் வெப்பநிலை வாயுவின் ஒளி வரி நிறமாலையைத் தரும். இதில் வரையறுக்கப்பட்ட அலைநீளங்களைக் கொண்ட கூர்மையான வரிகள் உள்ளன. இது தொடரற்ற நிறமாலை எனவும் அழைக்கப்படும்.
It arises due to excited atoms. The lines are different for different elements. | இது கிளர்ச்சியுற்ற அணுக்களால் உருவாகிறது. வெவ்வேறு தனிமங்களுக்கு வெவ்வேறு வரிகள் கிடைக்கும்.
**Examples:** atomic hydrogen, helium. | **எடுத்துக்காட்டுகள்:** அணுநிலையிலுள்ள ஹைட்ரஜன், ஹீலியம்.
# (iii) Band emission spectrum | (iii) பட்டை வெளியிடு நிறமாலை
~ Each band is sharp at one end and fades out at the other end. | ஒவ்வொரு பட்டையும் ஒரு முனையில் கூர்மையாகவும் மறுமுனையில் மங்கலாகவும் இருக்கும்.
A large number of very close spectral lines overlap to form bands. The bands are separated by dark spaces. | மிக நெருக்கமான ஏராளமான நிறமாலை வரிகள் ஒன்றின் மீது ஒன்று பொருந்திப் பட்டைகளை உருவாக்குகின்றன. பட்டைகள் கருமையான இடைவெளிகளால் பிரிக்கப்பட்டுள்ளன.
It arises when molecules are excited. The structure of molecules can be studied with it. | கிளர்ச்சி நிலையிலுள்ள மூலக்கூறுகள் இதை வெளியிடுகின்றன. மூலக்கூறுகளின் கட்டமைப்பை இதன்மூலம் அறியலாம்.
**Examples:** hydrogen gas, ammonia gas in the discharge tube. | **எடுத்துக்காட்டுகள்:** மின்னிறக்கக் குழாயிலுள்ள ஹைட்ரஜன் வாயு, அம்மோனியா வாயு.`,
d:function(d,f){var one=function(){return 1};
 d.s(1,function(){d.a(1);[['continuous|தொடர்',one],['line|வரி',lineE],['band|பட்டை',bandE]].forEach(function(z,k){d.a(1,k?2:1,k*.5);strip(d,170,70+k*130,360,70,z[1],k===1?240:160);d.t(82,112+k*130,z[0],'K',22)})});
 d.s(2,function(){d.a(2);spectro(d,f,function(){bulb(d,66,120)},one);d.t(290,430,'continuous spectrum|தொடர் நிறமாலை','K',22)});
 d.s(3,function(){d.a(3);spectro(d,f,function(){gas(d,66,120,f,R);d.t(66,186,'hot gas|வெப்ப வாயு',R,18)},lineE,{n:240,lines:HL,'in':'#f6d5e6'});d.t(290,430,'line spectrum|வரி நிறமாலை','K',22)});
 d.s(4,function(){d.a(4);spectro(d,f,function(){gas(d,66,120,f,P,'lp');d.t(66,186,'molecules|மூலக்கூறுகள்',P,18)},bandE,{lines:[.09,.13,.31,.35,.55,.6,.78,.83],'in':'#e4d8fb'});d.t(290,430,'band spectrum|பட்டை நிறமாலை','K',22)})}});
var HL=[.035,.113,.287,.854];
function lineE(t){return HL.some(function(q){return Math.abs(q-t)<.0065})?1:0}
function bandE(t){var v=0;[.08,.3,.54,.77].forEach(function(a){if(t>=a&&t<a+.17)v=1-(t-a)/.17});return v}

FM.q('u05-q9',{t:['Types of absorption spectrum','உட்கவர் நிறமாலையின் வகைகள்'],q:['Explain the types of absorption spectrum.','உட்கவர் நிறமாலையின் வகைகளை விளக்கவும்.'],c:{},
s:r`# Absorption spectrum | உட்கவர் நிறமாலை
~ A substance absorbs some colours. They are missing in the spectrum. | பொருள் சில நிறங்களை உட்கவர்கிறது; அவை நிறமாலையில் காணப்படாது.
When light is passed through an absorbing substance, the spectrum obtained is called absorption spectrum. It is the characteristic of the absorbing substance. | ஒரு உட்கவர் பொருளின் வழியே ஒளியைச் செலுத்திப் பெறப்படும் நிறமாலை உட்கவர் நிறமாலை எனப்படும். இது உட்கவர் பொருளின் பண்பைக் காட்டும்.
It is of three types: continuous, line and band absorption spectrum. | இது மூன்று வகைப்படும்: தொடர், வரி, பட்டை உட்கவர் நிறமாலை.
# (i) Continuous absorption spectrum | (i) தொடர் உட்கவர் நிறமாலை
~ Only blue passes through the blue glass. | நீல நிறம் மட்டுமே நீலக் கண்ணாடி வழியே செல்கிறது.
When white light passes through a blue glass plate, the glass absorbs all the colours except blue. | நீலநிறக் கண்ணாடி வழியே வெள்ளை ஒளியைச் செலுத்தினால், நீலத்தைத் தவிர மற்ற அனைத்து நிறங்களையும் அக்கண்ணாடி உட்கவரும்.
# (ii) Line absorption spectrum | (ii) வரி உட்கவர் நிறமாலை
~ Two dark lines in the yellow region. | மஞ்சள் பகுதியில் இரு கருங்கோடுகள்.
Light from an incandescent lamp is passed through a cold gas. The spectrum obtained with the prism has dark lines. | ஒளிரும் மின்னிழை விளக்கின் ஒளியைக் குளிர்நிலை வாயுவின் வழியே செலுத்தி முப்பட்டகத்தால் பெறப்படும் நிறமாலையில் கருங்கோடுகள் இருக்கும்.
**Example:** light from a carbon arc passed through sodium vapour gives two dark lines in the yellow region. | **எடுத்துக்காட்டு:** கார்பன் வில் விளக்கின் ஒளியைச் சோடிய ஆவி வழியே செலுத்தினால் மஞ்சள் பகுதியில் இரண்டு கருங்கோடுகள் தோன்றும்.
# (iii) Band absorption spectrum | (iii) பட்டை உட்கவர் நிறமாலை
~ Dark bands on a bright background. | ஒளிமிக்க பின்னணியில் கரும்பட்டைகள்.
When white light passes through iodine vapour, dark bands are seen on a continuous bright background. | வெள்ளை ஒளியை அயோடின் ஆவி வழியே செலுத்தினால், பிரகாசமான தொடர் பின்னணியில் கரும்பட்டைகள் தோன்றும்.
It is also obtained with diluted solutions of blood or chlorophyll and with certain solutions of organic and inorganic compounds. | நீர்த்த இரத்தம், பச்சையம், சில கரிம, கனிமக் கரைசல்கள் வழியே வெள்ளை ஒளியைச் செலுத்தும்போதும் இது கிடைக்கும்.
# Fraunhofer lines | ஃபிரனாஃபர் வரிகள்
~ Dark lines in the spectrum of the Sun. | சூரிய நிறமாலையில் காணப்படும் கருங்கோடுகள்.
The dark lines in the solar spectrum are called Fraunhofer lines. They help to identify the elements present in the Sun’s atmosphere. | சூரிய நிறமாலையில் காணப்படும் கருங்கோடுகள் ஃபிரனாஃபர் வரிகள் எனப்படும். சூரிய வளிமண்டலத்தில் உள்ள தனிமங்களைக் கண்டறிய இவை உதவும்.`,
d:function(d,f){var one=function(){return 1},gl=function(t){return t>.1&&t<.3?1-Math.pow(Math.abs(t-.2)/.1,4):0},na=function(t){return Math.abs(t-.622)<.0045||Math.abs(t-.645)<.0045?0:1},io=function(t){var v=1;[.1,.3,.5,.7].forEach(function(a){if(t>=a&&t<a+.12)v=.12+.88*(t-a)/.12});return v},FR=[[.103,'G'],[.287,'F'],[.423,'E'],[.631,'D'],[.854,'C'],[.956,'B']],fr=function(t){return FR.some(function(q){return Math.abs(q[0]-t)<.005})||[.05,.2,.36,.5,.56,.75].some(function(q){return Math.abs(q-t)<.0022})?0:1};
 d.s(1,function(){[['continuous|தொடர்',gl],['line|வரி',na],['band|பட்டை',io]].forEach(function(z,k){d.a(1,k?2:1,k*.5);strip(d,170,70+k*130,360,70,z[1],k===1?240:160);d.t(82,112+k*130,z[0],'K',22)})});
 d.s(2,function(){d.a(2);spectro(d,f,function(){bulb(d,48,120);d.l([88,120,142,119],'#c8ccd6',8).l([88,120,142,119],'#fff',4.4).r(140,72,14,92,'#4b8df0','K',2.4);d.t(140,196,'blue glass|நீலக் கண்ணாடி',B,17)},gl,{x:154,'in':'#5a92f2',ray:'#5a92f2',lines:[.15,.2,.25]})});
 d.s(3,function(){d.a(3);spectro(d,f,function(){bulb(d,40,120);d.l([80,120,112,119],'#c8ccd6',8).l([80,120,112,119],'#fff',4.4);gas(d,146,120,f,B,'lb');d.t(140,190,'cold gas|குளிர் வாயு',B,17)},na,{x:180,n:240,lines:[0,.1,.2,.3,.4,.5,.58,.633,.68,.78,.88,1]});d.a(3,2).t(348,430,'two dark lines|இரு கருங்கோடுகள்','K',20).l([353,410,353,366],'K',2.4)});
 d.s(4,function(){d.a(4);spectro(d,f,function(){bulb(d,40,120);d.l([80,120,112,119],'#c8ccd6',8).l([80,120,112,119],'#fff',4.4);gas(d,146,120,f,P,'lp');d.t(140,190,'iodine vapour|அயோடின் ஆவி',P,17)},io,{x:180,lines:[0,.05,.24,.28,.44,.48,.64,.68,.85,.92,1]});d.t(290,430,'dark bands|கரும்பட்டைகள்','K',20)});
 d.s(5,function(){d.a(5);sun(d,290,90,f);d.t(400,96,'Sun|சூரியன்','K',22);strip(d,50,230,480,100,fr,480);FR.forEach(function(q){d.m(50+q[0]*480,212,q[1],'K',23)});d.t(290,390,'solar spectrum|சூரிய நிறமாலை','K',22)})}});
})();
