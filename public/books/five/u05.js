(function(){var r=String.raw,R='#c2261b',B='#1d4ed8',G='#0a7050',O='#c2620a',P='#7c3aed',S=Math.sin,C=Math.cos,D=Math.PI/180,PI=Math.PI;
/* colour of light, t = 0 violet (4000 Å) ... 1 red (7000 Å) */
function col(t,l){var a=[[0,275],[.13,240],[.3,190],[.37,130],[.6,60],[.67,35],[.82,2],[1,0]],i=0,h;t=Math.max(0,Math.min(1,t));while(i<a.length-2&&t>a[i+1][0])i++;h=a[i][1]+(a[i+1][1]-a[i][1])*(t-a[i][0])/(a[i+1][0]-a[i][0]);return 'hsl('+h.toFixed(0)+',92%,'+(l||(h>40&&h<200?47:55))+'%)'}
function strip(d,x,y,w,h,fn,n){n=n||100;d.r(x-8,y-8,w+16,h+16,'#0b1220',null,0,6);for(var i=0;i<n;i++){var t=(i+.5)/n,v=fn(t);if(v>.02)d.x('<rect x="'+(x+i*w/n).toFixed(1)+'" y="'+y+'" width="'+(w/n+.4).toFixed(1)+'" height="'+h+'" fill="'+col(t)+'" opacity="'+(v*d.op).toFixed(2)+'"/>')}}
function el(d,x,y,rx,ry,c,w,o){d.path('M'+(x-rx)+','+y+' a'+rx+','+ry+' 0 1 0 '+2*rx+',0 a'+rx+','+ry+' 0 1 0 '+-2*rx+',0',c,w,o)}
/* ring seen from the left: the right half is in front */
function ring(d,x,y,rx,ry,c,w,k){d.path('M'+x+','+(y-ry)+' a'+rx+','+ry+' 0 0 0 0,'+2*ry,c,w);if(k)k();d.path('M'+x+','+(y-ry)+' a'+rx+','+ry+' 0 0 1 0,'+2*ry,c,w)}
/* travelling electromagnetic wave: E (red) up, B (blue) towards us */
function emw(d,x0,x1,y,A,ph,n,o){o=o||{};var L=x1-x0,k,q,s,e='',b='',N=60,m=o.m||20;for(k=0;k<=N;k++){q=k/N;s=S(q*n*2*PI-ph);e+=(k?' L':'M')+(x0+q*L).toFixed(1)+','+(y-A*s).toFixed(1);b+=(k?' L':'M')+(x0+q*L-.6*A*s).toFixed(1)+','+(y+.5*A*s).toFixed(1)}
 d.v(x0-20,y,x1+34,y,'K',2.6);for(k=0;k<=m;k++){q=k/m;s=S(q*n*2*PI-ph);if(Math.abs(s)>.12){d.l([x0+q*L,y,x0+q*L-.6*A*s,y+.5*A*s],B,1.8,{op:.75});d.l([x0+q*L,y,x0+q*L,y-A*s],R,2.2,{op:.85});d.hd(x0+q*L,y-A*s,s>0?270:90,R,8)}}d.path(b,B,3.4).path(e,R,4)}
/* capacitor being charged, with the wire */
function capa(d,f,o){var y=o.y,xa=o.a,xb=o.b;d.a(1).l([30,y,xa,y],'K',4).l([xb,y,550,y],'K',4);d.fl([30,y,xa-6,y],46,B).fl([xb+14,y,550,y],46,B);el(d,xa,y,16,70,'K',3,{f:'lr'});el(d,xb,y,16,70,'K',3,{f:'lb'});d.t(xa,y+96,'+',R,34).t(xb,y+96,'−',B,34)}

FM.q('u05-q1',{t:['Maxwell’s equations in integral form','மேக்ஸ்வெல் சமன்பாடுகள்: தொகை நுண்கணித வடிவம்'],q:['Write down Maxwell equations in integral form.','மேக்ஸ்வெல் சமன்பாடுகளை தொகை நுண்கணித வடிவில் எழுதுக.'],c:{E:R,B:B},
s:r`# First equation: Gauss’s law | முதல் சமன்பாடு: காஸ் விதி
~ Electric field lines start from a positive charge. | மின்புலக் கோடுகள் நேர்மின்துகளில் தொடங்குகின்றன.
It relates the net electric flux to the net electric charge enclosed in a surface. | இது நிகர மின்பாயத்தை, மூடப்பட்ட பரப்பிலுள்ள நிகர மின்னூட்டத்தோடு தொடர்புபடுத்துகிறது.
! ∮\I{S}{} \v{E} . d\v{A} = ⟨Q_{encl}¦ε_0⟩
Field lines start from a positive charge and end at a negative charge. So an isolated positive or negative charge can exist. | மின்புலக் கோடுகள் நேர்மின்துகளில் தொடங்கி எதிர்மின்துகளில் முடியும். எனவே தனித்த நேர் அல்லது எதிர் மின்துகள் இருக்க முடியும்.
# Second equation: Gauss’s law for magnetism | இரண்டாவது சமன்பாடு: காந்தவியலின் காஸ் விதி
~ Lines going out = lines coming in. | வெளியே செல்லும் கோடுகள் = உள்ளே வரும் கோடுகள்.
The surface integral of the magnetic field over a closed surface is zero. | ஒரு மூடப்பட்ட பரப்பிலுள்ள காந்தப்புலத்தின் பரப்பு தொகையீட்டு மதிப்பு சுழியாகும்.
! ∮\I{S}{} \v{B} . d\v{A} = 0
Magnetic field lines form continuous closed paths. So an isolated magnetic pole (monopole) does not exist. | காந்தப்புலக் கோடுகள் தொடர்ச்சியான மூடப்பட்ட பாதையை உருவாக்கும். எனவே தனித்த காந்த ஒருமுனை இயற்கையில் இல்லை.
# Third equation: Faraday’s law | மூன்றாவது சமன்பாடு: பாரடே விதி
~ A changing magnetic flux gives an electric field. | மாறும் காந்தப்பாயம் மின்புலத்தைத் தருகிறது.
It relates the electric field with the changing magnetic flux. | இது மின்புலத்தை, மாறும் காந்தப்பாயத்துடன் தொடர்புபடுத்துகிறது.
! ∮\I{l}{} \v{E} . d\v{l} = -⟨d¦dt⟩Φ_B
The line integral of the electric field around a closed path is equal to the rate of change of magnetic flux through that path. | மூடப்பட்ட பாதையைச் சுற்றியுள்ள மின்புலத்தின் கோட்டுவழித் தொகையீட்டு மதிப்பு, அப்பாதை வழியே செல்லும் காந்தப்பாயத்தின் மாறுபாட்டு வீதத்துக்குச் சமம்.
# Fourth equation: Ampere – Maxwell law | நான்காவது சமன்பாடு: ஆம்பியர் – மேக்ஸ்வெல் விதி
~ $i_c$: conduction current, $i_d$: displacement current | $i_c$: கடத்து மின்னோட்டம், $i_d$: இடப்பெயர்ச்சி மின்னோட்டம்
It relates the magnetic field around a closed path to the conduction current and the displacement current through that path. | இது மூடப்பட்ட பாதையைச் சுற்றியுள்ள காந்தப்புலத்தை, அப்பாதை வழியே பாயும் கடத்து மின்னோட்டம், இடப்பெயர்ச்சி மின்னோட்டம் ஆகியவற்றுடன் தொடர்புபடுத்துகிறது.
! ∮\I{l}{} \v{B} . d\v{l} = μ_0i_c + μ_0ε_0⟨d¦dt⟩∫\I{S}{} \v{E} . d\v{A}
Both currents produce a magnetic field. These four equations ensure the existence of electromagnetic waves. | இரு மின்னோட்டங்களும் காந்தப்புலத்தை உருவாக்கும். இந்த நான்கு சமன்பாடுகளும் மின்காந்த அலைகளின் இருப்பை உறுதி செய்கின்றன.`,
d:function(d,f){
 d.s(1,function(){d.a(1).c(290,220,96,'rgba(245,181,46,.16)',O,2.6);for(var k=0;k<8;k++){var a=k*45*D,g=d.p(1,1,.3,1.6);d.v(290+20*C(a),220-20*S(a),290+(24+150*g)*C(a),220-(24+150*g)*S(a),R,4)}d.a(1).q(290,220,'+',20).m(290,430,'Q_{encl}',R,29).t(480,90,'closed surface S|மூடப்பட்ட பரப்பு S',O,19).l([440,102,366,158],O,2);d.m(496,226,r`\v{E}`,R,30)});
 d.s(2,function(){d.a(2);[70,120,168].forEach(function(h,j){[1,-1].forEach(function(s){d.path('M210,'+(220+s*10)+' C'+(120-j*30)+','+(220+s*h)+' '+(460+j*30)+','+(220+s*h)+' 370,'+(220+s*10),B,2.8);d.hd(290,220+s*(h*.75+2.5),180,B,13)})});d.l([210,220,370,220],B,2.8);d.mag(290,220,160,44,'SN');d.a(2,1).c(370,220,58,'rgba(245,181,46,.18)',O,2.6).t(500,370,'closed surface S|மூடப்பட்ட பரப்பு S',O,19).l([480,350,414,262],O,2).m(500,120,r`\v{B}`,B,30)});
 d.s(3,function(){var g=.35+.65*((f.c*.35)%1),i,j;d.a(3);for(i=0;i<5;i++)for(j=0;j<5;j++){var x=210+i*40,y=140+j*40;if((x-290)*(x-290)+(y-220)*(y-220)<9500)d.fld(x,y,'x',B,4+9*g)}d.a(3).c(290,220,136,'none',R,4.5);d.a(3,1);[40,130,220,310].forEach(function(a){d.hd(290+136*C(a*D),220-136*S(a*D),-(a+90),R,20)});d.m(462,150,r`\v{E}`,R,31).a(3).m(290,120,r`\v{B}`,B,28).t(290,410,'magnetic field increases|காந்தப்புலம் அதிகரிக்கிறது',B,20)});
 d.s(4,function(){d.a(4);capa(d,f,{y:210,a:250,b:340});d.a(4,1);[130,295,460].forEach(function(x){ring(d,x,210,22,104,B,3.6,function(){d.a(4).l([x-24,210,x+10,210],x===295?'N':'K',x===295?0.01:4);d.a(4,1)});d.hd(x-22,204,270,B,15).hd(x+22,216,90,B,15).m(x,94,r`\v{B}`,B,26)});[-40,0,40].forEach(function(k){d.v(268,210+k,322,210+k,R,3.4)});d.m(80,190,'i_c',O,28).m(510,190,'i_c',O,28).m(295,404,'i_d',O,30).l([295,378,295,262],O,2,{d:1})})}});

/* Q2: a band of the spectrum, a wave and a use */
var BD=[['Radio|ரேடியோ','#c9d6ee'],['Micro|மைக்ரோ','#bcd9d2'],['IR|அகச்சிவப்பு','#f3c4bd'],['Visible|கண்ணுறு',''],['UV|புறஊதா','#d9ccf5'],['X-ray|X-கதிர்','#cfd6e0'],['Gamma|காமா','#e6dcc0']];
function band(d,k,at){BD.forEach(function(b,i){var x=18+i*78;if(i===3){for(var j=0;j<26;j++)d.r(x+j*3,40,3.4,44,col(1-j/25))}else d.r(x,40,78,44,b[1]);d.r(x,40,78,44,'none','K',1.6);d.t(x+39,i%2?22:108,b[0],'K',16)});d.r(18+k*78,36,78,52,'none',R,5,4)}
function wav(d,f,la,y,c,A){var X=function(u){return u},s=f.c*60,Y=function(v){return y-v};d.cv(function(u){return (A||26)*S((u-s)/la*2*PI)},40,540,X,Y,c,la<30?2.4:4,{k:la<30?420:160})}
FM.q('u05-q2',{t:['Microwaves, X-rays, radio waves, visible light','மைக்ரோ அலை, X–கதிர், ரேடியோ அலை, கண்ணுறு ஒளி'],q:['Write short notes on (a) microwave (b) X-ray (c) radio waves (d) visible spectrum','சிறு குறிப்பு வரைக (அ) மைக்ரோ அலை (ஆ) X–கதிர் (இ) ரேடியோ அலைகள் (ஈ) கண்ணுறு நிறமாலை'],c:{},
s:r`# (a) Microwaves | (அ) மைக்ரோ அலைகள்
~ Wavelength is a few centimetres. | அலைநீளம் சில சென்டிமீட்டர்.
**Produced by:** special vacuum tubes such as klystron, magnetron and Gunn diode. | **உருவாக்கம்:** கிளிஸ்ட்ரான், மேக்னட்ரான், கன் டையோடு.
**Frequency range:** $10^9$ Hz to $10^{11}$ Hz. | **அதிர்வெண் நெடுக்கம்:** $10^9$ Hz முதல் $10^{11}$ Hz வரை.
**Properties:** they undergo reflection and can be polarised. | **பண்புகள்:** எதிரொளிப்பு மற்றும் தளவிளைவுக்கு உட்படும்.
**Uses:** radar for aircraft navigation, speed of vehicles, microwave oven, very long distance wireless communication through satellites. | **பயன்கள்:** விமானங்களை வழிநடத்தும் ரேடார், வாகனங்களின் வேகத்தைக் கண்டறிதல், மைக்ரோ அலை சமையற்கலன், செயற்கைக்கோள் வழியே நீண்டதூரக் கம்பியில்லாச் செய்தித்தொடர்பு.
# (b) X-rays | (ஆ) X–கதிர்கள்
~ X-rays pass through flesh, but not through bone. | X–கதிர்கள் தசை வழியே செல்லும்; எலும்பு வழியே செல்லாது.
**Produced by:** sudden stopping of high speed electrons at a high atomic number target, and electronic transitions among the innermost orbits of atoms. | **உருவாக்கம்:** உயர் அணு எண் கொண்ட தனிமத்தால் வேகமாகச் செல்லும் எலக்ட்ரான்கள் திடீரென நிறுத்தப்படும்போதும், அணுவின் உட்புறச் சுற்றுப்பாதைகளில் எலக்ட்ரான் மாற்றத்தாலும்.
**Frequency range:** $10^{17}$ Hz to $10^{19}$ Hz. | **அதிர்வெண் நெடுக்கம்:** $10^{17}$ Hz முதல் $10^{19}$ Hz வரை.
**Properties:** they have more penetrating power than ultraviolet radiation. | **பண்புகள்:** புறஊதாக் கதிர்களை விட ஊடுருவுதிறன் அதிகம்.
**Uses:** to detect fractures and diseased organs, to observe the healing of bones, to study crystal structure, to find cracks and holes in metal products. | **பயன்கள்:** எலும்பு முறிவு, நோயுற்ற உறுப்புகளைக் கண்டறிதல், எலும்பு வளர்ச்சியைக் காணுதல், படிக அமைப்பை ஆராய்தல், உலோகப் பொருள்களின் வெடிப்பு, துளைகளைக் கண்டறிதல்.
# (c) Radio waves | (இ) ரேடியோ அலைகள்
~ They have the longest wavelength. | இவற்றின் அலைநீளம் மிக அதிகம்.
**Produced by:** accelerated motion of charges in conducting wires. | **உருவாக்கம்:** கடத்தும் கம்பிகளில் மின்துகள்களின் முடுக்கப்பட்ட இயக்கம்.
**Frequency range:** a few Hz to $10^9$ Hz. | **அதிர்வெண் நெடுக்கம்:** சில Hz முதல் $10^9$ Hz வரை.
**Properties:** they show reflection and diffraction. | **பண்புகள்:** எதிரொளிப்பு மற்றும் விளிம்பு விளைவுக்கு உட்படும்.
**Uses:** radio and television communication, cellular phones (ultra high frequency band). | **பயன்கள்:** வானொலி, தொலைக்காட்சிச் செய்தித்தொடர்பு, கைப்பேசிகள் (மீஉயர் அதிர்வெண் பட்டை).
# (d) Visible spectrum | (ஈ) கண்ணுறு நிறமாலை
~ This is the only part our eyes can see. | நம் கண்ணால் காண முடிந்த பகுதி இது மட்டுமே.
**Produced by:** incandescent bodies and excited atoms in gases. | **உருவாக்கம்:** வெந்தழல் நிலையில் உள்ள பொருள்கள், வாயுக்களில் கிளர்ச்சியுற்ற அணுக்கள்.
**Frequency range:** 4 × $10^{14}$ Hz to 8 × $10^{14}$ Hz. | **அதிர்வெண் நெடுக்கம்:** 4 × $10^{14}$ Hz முதல் 8 × $10^{14}$ Hz வரை.
**Properties:** reflection, refraction, interference, diffraction, polarisation, photoelectric effect. | **பண்புகள்:** எதிரொளிப்பு, ஒளிவிலகல், குறுக்கீட்டு விளைவு, விளிம்பு விளைவு, தளவிளைவு, ஒளிமின் விளைவு.
**Uses:** gives the sensation of vision; to study the structure of molecules and the arrangement of electrons in the outer shells of atoms. | **பயன்கள்:** பார்வை உணர்வை அளிக்கிறது; மூலக்கூறு அமைப்பையும், அணுக்களின் வெளிக்கூட்டு எலக்ட்ரான்களின் அமைப்பையும் ஆராயப் பயன்படுகிறது.`,
d:function(d,f){var i,k=[1,5,0,3][f.i];d.a(f.i+1);band(d,k);
 d.s(1,function(){wav(d,f,110,170,G,28);d.a(1,4).r(40,250,200,130,'#eef2f8','K',3.4,8).r(54,266,130,98,'#26344c','K',2,4).c(212,288,8,'#fff','K',2).c(212,322,8,'#fff','K',2).l([80,346,158,346],'#f2c14e',10);d.cv(function(u){return 20*S((u-54)/65*2*PI)*C(f.c*6)},54,184,function(u){return u},function(v){return 306-v},'#8ff0c8',3.4);d.t(140,412,'oven|சமையற்கலன்','K',20);
  d.path('M400,250 Q352,320 420,372 Z','K',3.4,{f:'#dfe6f0'}).l([392,330,370,396,430,396,396,336],'K',4).l([400,318,440,294],'K',3.4).c(442,292,6,R);[0,1,2].forEach(function(j){var q=((f.c*.5+j/3)%1);d.arc(410,306,50+q*90,2,52,G,3.4)});d.t(410,430,'radar|ரேடார்','K',20)});
 d.s(2,function(){wav(d,f,13,170,P,24);d.a(2,4).r(50,232,210,180,'#141c2b','K',3,6);[-1,1].forEach(function(s){d.l([155+s*24,246,155+s*24,398],'#e9eef5',22,{op:.9*d.op});d.c(155+s*24,246,14,'#e9eef5').c(155+s*24,398,14,'#e9eef5')});d.l([164,322,176,314,182,328,196,318],'#141c2b',5).arc(180,320,30,0,360,R,3.6).t(155,440,'broken bone|எலும்பு முறிவு','K',20);for(i=0;i<16;i++){var x=360+(i%4)*46,y=250+Math.floor(i/4)*46;if(i%4<3)d.l([x,y,x+46,y],'#9aa9bf',2);if(i<12)d.l([x,y,x,y+46],'#9aa9bf',2);d.c(x,y,9,'lb',B,2.6)}d.t(430,440,'crystal|படிகம்','K',20)});
 d.s(3,function(){wav(d,f,250,170,B,30);d.a(3,4).l([120,250,90,400,150,400,120,250],'K',4).l([105,325,135,325],'K',3).l([98,360,142,360],'K',3).c(120,246,7,R);[0,1,2].forEach(function(j){var q=((f.c*.45+j/3)%1);d.arc(120,246,30+q*230,-38,12,B,3.4)});d.t(120,434,'tower|கோபுரம்','K',20);d.r(420,270,66,126,'#26344c','K',3,10).r(427,284,52,88,'#bfe0ff',null,0,3).c(453,384,5,'#fff').t(453,430,'phone|கைப்பேசி','K',20)});
 d.s(4,function(){for(i=0;i<5;i++)wav(d,f,[46,40,36,32,28][i],140+i*17,[col(.9),col(.66),col(.58),col(.36),col(.1)][i],7);d.a(4,2).l([40,350,186,318],'#c8ccd6',9).l([40,350,186,318],'#fff',5).path('M200,240 L270,380 L130,380 Z','K',3.4,{f:'#e4eefb'});for(i=0;i<7;i++)d.l([224,312,460,296+i*17],col(1-i/6),7);d.r(460,276,12,142,'#fff','K',2.6);d.t(200,414,'prism|முப்பட்டகம்','K',20).t(520,300,'red|சிவப்பு',R,18).t(524,406,'violet|ஊதா',P,18)})}});

FM.q('u05-q3',{t:['Hertz experiment','ஹெர்ட்ஸ் ஆய்வு'],q:['Discuss the Hertz experiment.','ஹெர்ட்ஸ் ஆய்வை விளக்கவும்.'],c:{},
s:r`# Aim | நோக்கம்
~ Hertz produced electromagnetic waves in 1888. | ஹெர்ட்ஸ் 1888 இல் மின்காந்த அலைகளை உருவாக்கினார்.
Maxwell predicted electromagnetic waves. Heinrich Rudolf Hertz confirmed this by experiment in 1888. | மேக்ஸ்வெல் மின்காந்த அலைகளைக் கணித்தார். ஹென்ரிக் ருடால்ப் ஹெர்ட்ஸ் 1888 இல் அதை ஆய்வின் மூலம் நிரூபித்தார்.
# Set up | ஆய்வு அமைப்பு
~ Left: transmitter. Right: receiver. | இடது: பரப்பி. வலது: ஏற்பி.
There are two electrodes made of small spherical metals. They are connected to larger spheres. | சிறிய உலோகக் கோளங்களாலான இரண்டு மின்வாய்கள் உள்ளன. இவை பெரிய கோளங்களுடன் இணைக்கப்பட்டுள்ளன.
Their ends are connected to an induction coil with a very large number of turns. It gives a very high emf. | இவற்றின் மறுமுனைகள் மிக அதிகச் சுற்றுகளுடைய தூண்டு சுருளுடன் இணைக்கப்பட்டுள்ளன. இது மிக அதிக மின்னியக்கு விசையை உருவாக்கும்.
The receiver is a ring electrode with a small gap. It is kept far away. | ஏற்பி என்பது சிறிய இடைவெளியுடைய வளைய மின்வாய். இது தொலைவில் வைக்கப்பட்டுள்ளது.
# Spark at the transmitter | பரப்பியில் தீப்பொறி
Due to the very high potential, the air between the electrodes gets ionised and a spark is produced. | மிக உயர்ந்த மின்னழுத்தத்தால் மின்வாய்களுக்கு இடையே உள்ள காற்று அயனியாகித் தீப்பொறி ஏற்படுகிறது.
# Spark at the receiver | ஏற்பியில் தீப்பொறி
~ The energy reaches the ring as waves. | ஆற்றல் அலைகளாக வளையத்தை அடைகிறது.
A spark is seen in the gap of the ring also. So energy is transmitted from the transmitter to the receiver in the form of waves. These are electromagnetic waves. | வளையத்தின் இடைவெளியிலும் தீப்பொறி தோன்றுகிறது. எனவே ஆற்றல், பரப்பியிலிருந்து ஏற்பிக்கு அலை வடிவில் கடத்தப்படுகிறது. இவையே மின்காந்த அலைகள்.
# Receiver turned through 90° | ஏற்பியை 90° சுழற்றுதல்
~ No spark now. | இப்போது தீப்பொறி இல்லை.
If the receiver is rotated by 90°, no spark is seen. This confirms that electromagnetic waves are transverse waves. | ஏற்பியை 90° சுழற்றினால் தீப்பொறி தோன்றாது. மின்காந்த அலைகள் குறுக்கலைகள் என்பதை இது உறுதிப்படுத்துகிறது.
# Result | முடிவு
Hertz detected radio waves. He found that their speed is equal to the speed of light. | ஹெர்ட்ஸ் ரேடியோ அலைகளைக் கண்டறிந்தார். அவற்றின் வேகம் ஒளியின் வேகத்துக்குச் சமம் எனக் கண்டார்.
! c = 3 × 10^8 "m s⁻¹"`,
d:function(d,f){var i=f.i,x=180,y=220,rx=470,rot=i!==4?0:90*d.p(5,1,.2,1.2),on=i>=2,rec=(i===3||i===5),spk=function(cx,cy,h,v){var s='M'+cx+','+(cy-h),k;for(k=1;k<=5;k++)s+=' L'+(cx+(k<5?7*S(f.c*37+k*2.3):0)).toFixed(1)+','+(cy-h+2*h*k/5);d.path(s,'#f0a400',4.5).path(s,'#fff6cf',1.6)};
 if(i===0){d.a(1);d.t(290,90,'Maxwell: waves must exist|மேக்ஸ்வெல்: அலைகள் இருக்க வேண்டும்','K',22);emw(d,90,480,230,64,f.c*2.4,2);d.t(290,400,'Hertz: produced them in 1888|ஹெர்ட்ஸ்: 1888 இல் உருவாக்கினார்',G,22);return}
 d.a(2);d.r(24,170,84,100,'ly',O,3.4,6).coil(40,250,40,190,5,'cu',3.6,8).coil(82,250,82,190,8,'cu',3,8).t(66,300,'induction/coil|தூண்டு/சுருள்','K',18);
 d.l([66,170,66,96,x-24,96],'K',3).l([66,270,66,276],'K',0.01).l([108,244,132,244,132,344,x-24,344],'K',3);d.a(2).l([x,96,x,y-22],'K',6).l([x,344,x,y+22],'K',6).c(x,96,26,'#d7dde7','K',3).c(x,344,26,'#d7dde7','K',3).c(x,y-22,10,'#f2c14e','K',2.6).c(x,y+22,10,'#f2c14e','K',2.6).t(x+30,410,'transmitter|பரப்பி','K',21);
 d.a(2,3);d.x('<g transform="rotate('+rot+' '+rx+' '+y+')">');d.arc(rx,y,58,-168,168,'#8a5a2b',7).c(rx-57,y-13,8,'#f2c14e','K',2.4).c(rx-57,y+13,8,'#f2c14e','K',2.4);d.x('</g>');d.t(rx,410,'receiver|ஏற்பி','K',21);
 if(on){d.a(3,1);spk(x,y,12)}if(i>=3){d.a(4,1);for(var k=0;k<5;k++){var q=(f.c*.35+k/5)%1;d.arc(x,y,34+q*196,-30,30,B,3.6)}}if(rec){d.a(i+1,i===3?1:0,i===3?1.2:0);d.x('<g transform="rotate('+(i===5?0:rot)+' '+rx+' '+y+')">');spk(rx-57,y,5);d.x('</g>')}
 if(i===4)d.a(5,1,1).t(rx,136,'no spark|தீப்பொறி இல்லை',R,21);if(i===3)d.a(4,1,1.4).t(rx-20,136,'spark|தீப்பொறி',O,21)}});

FM.q('u05-q4',{t:['Maxwell’s modification of Ampere’s law','ஆம்பியர் விதியில் மேக்ஸ்வெல் செய்த மாற்றம்'],q:['Explain the Maxwell’s modification of Ampere’s circuital law.','ஆம்பியரின் சுற்று விதியில் மேக்ஸ்வெல் செய்த மாற்றத்தை விளக்கவும்.'],c:{B:B,E:R,'i_c':O,'i_d':P},
s:r`# Charging a capacitor | மின்தேக்கியை மின்னேற்றுதல்
~ The current stops at the plates. There is a gap between them. | மின்னோட்டம் தகடுகளில் நிற்கிறது; அவற்றுக்கிடையே இடைவெளி உள்ளது.
A parallel plate capacitor is charged by a time-dependent current $i_c$. It is called conduction current. | இணைத்தட்டு மின்தேக்கி, நேரத்தைப் பொறுத்து மாறும் $i_c$ மின்னோட்டத்தால் மின்னேற்றப்படுகிறது. இது கடத்து மின்னோட்டம் எனப்படும்.
# Surface S₁ | பரப்பு S₁
~ The wire cuts the surface S₁. | கம்பி S₁ பரப்பை வெட்டுகிறது.
Draw a circular Amperian loop around the wire. It encloses the plane surface $S_1$. | கம்பியைச் சுற்றி ஒரு வட்ட ஆம்பியரின் சுற்று வரைக. அது $S_1$ என்ற தளப்பரப்பைச் சூழ்ந்துள்ளது.
= ∮\I{S_1}{} \v{B} . d\v{l} = μ_0i_c #1
# Surface S₂ | பரப்பு S₂
~ S₂ passes between the plates. The wire does not touch it. | S₂ தகடுகளுக்கு இடையே செல்கிறது. கம்பி அதைத் தொடவில்லை.
The same loop also encloses the balloon shaped surface $S_2$. | அதே சுற்று, பலூன் வடிவப் பரப்பு $S_2$ ஐயும் சூழ்ந்துள்ளது.
= ∮\I{S_2}{} \v{B} . d\v{l} = 0 #2
The same loop should give the same answer. So (1) and (2) are inconsistent. | ஒரே சுற்று ஒரே விடையைத் தர வேண்டும். எனவே (1), (2) இடையே முரண்பாடு உள்ளது.
# Displacement current | இடப்பெயர்ச்சி மின்னோட்டம்
~ The changing electric field between the plates acts as a current. | தகடுகளுக்கு இடையே மாறும் மின்புலம் ஒரு மின்னோட்டமாகச் செயல்படுகிறது.
While charging, the electric field between the plates changes. From Gauss’s law, | மின்னேற்றத்தின்போது தகடுகளுக்கு இடையே மின்புலம் மாறுகிறது. காஸ் விதிப்படி,
= Φ_E = ∮ \v{E} . d\v{A} = EA = ⟨q¦ε_0⟩
= ⟨dΦ_E¦dt⟩ = ⟨1¦ε_0⟩⟨dq¦dt⟩ ⇒ ⟨dq¦dt⟩ = ε_0⟨dΦ_E¦dt⟩
= i_d = ε_0⟨dΦ_E¦dt⟩
The current which comes into play in the region where the electric field (or electric flux) changes with time is called displacement current $i_d$. | மின்புலம் (அல்லது மின்பாயம்) நேரத்தைப் பொறுத்து மாறும் பகுதியில் உருவாகும் மின்னோட்டமே இடப்பெயர்ச்சி மின்னோட்டம் $i_d$ எனப்படும்.
# Ampere – Maxwell law | ஆம்பியர் – மேக்ஸ்வெல் விதி
~ Total current: $i$ = $i_c$ + $i_d$ | மொத்த மின்னோட்டம்: $i$ = $i_c$ + $i_d$
Maxwell modified Ampere’s law as | மேக்ஸ்வெல் ஆம்பியர் விதியைப் பின்வருமாறு மாற்றினார்:
= ∮\I{l}{} \v{B} . d\v{l} = μ_0i = μ_0(i_c + i_d)
! ∮\I{l}{} \v{B} . d\v{l} = μ_0i_c + μ_0ε_0⟨dΦ_E¦dt⟩
Between the plates $i_c$ = 0, but $i_d$ is not zero. So there is a magnetic field between the plates also. | தகடுகளுக்கு இடையே $i_c$ = 0; ஆனால் $i_d$ சுழி அல்ல. எனவே தகடுகளுக்கு இடையேயும் காந்தப்புலம் உண்டு.`,
d:function(d,f){var y=210,i=f.i,x=130;
 if(i===2){d.a(3,1);d.path('M'+x+','+(y-104)+' C'+(x+224)+','+(y-104)+' '+(x+224)+','+(y+104)+' '+x+','+(y+104)+' a22,104 0 0 1 0,-208 Z',G,3,{f:'#cfeee0'})}
 capa(d,f,{y:y,a:250,b:348});if(i===2){d.a(3,1).path('M'+x+','+(y-104)+' C'+(x+224)+','+(y-104)+' '+(x+224)+','+(y+104)+' '+x+','+(y+104),G,4)}
 d.a(1,1).m(60,y-20,'i_c',O,30).m(500,y-20,'i_c',O,30).v(476,y-46,524,y-46,O,4).v(36,y-46,84,y-46,O,4);
 if(i===1||i===2){d.a(2,1);if(i===1)el(d,x,y,22,104,G,.01,{f:'rgba(10,112,80,.28)'});ring(d,x,y,22,104,G,4.5,function(){d.a(1).l([x-24,y,i===1?x:x+14,y],'K',4);d.a(2,1)});if(i===1)d.a(2,1).c(x,y,6,R).t(x+20,y+140,'loop|சுற்று',G,20).m(x,y-116,'S_1',G,29);else d.t(x-10,y+140,'loop|சுற்று',G,20).a(3,1).m(x+84,y-108,'S_2',G,29)}
 if(i>=3){d.a(4,1);[-46,-16,16,46].forEach(function(k){d.v(268,y+k,330,y+k,R,3.4)});if(i===3)d.m(299,y-76,r`\v{E}`,R,28);var z0=i===4?34:0;d.a(4,3).m(299,y+126+z0,'i_d',P,31).v(268,y+92+z0,330,y+92+z0,P,5)}
 if(i===4){d.a(5,2);[150,299,440].forEach(function(z,k){ring(d,z,y,20,110,B,3.6,function(){if(k!==1)d.a(1).l([z-22,y,z+10,y],'K',4);d.a(5,2)});d.hd(z-20,y-4,270,B,15).hd(z+20,y+4,90,B,15)});d.m(150,y-122,r`\v{B}`,B,28).m(440,y-122,r`\v{B}`,B,28)}}});

function sun(d,x,y,f){for(var k=0;k<12;k++){var a=k*30*D+f.c*.15;d.l([x+44*C(a),y+44*S(a),x+58*C(a),y+58*S(a)],'#f0a400',5)}d.c(x,y,36,'#ffd23f','#f0a400',3)}
function earth(d,x,y){d.c(x,y,30,'#7fb8f0',B,3).path('M'+(x-20)+','+(y-10)+' q10,-16 24,-10 q4,10 -8,14 q-10,8 -16,-4 Z M'+(x+2)+','+(y+6)+' q14,-6 18,4 q-4,14 -14,12 q-8,-8 -4,-16 Z',G,1.6,{f:'#6cc08b'})}
FM.q('u05-q5',{t:['Importance of Maxwell’s correction','மேக்ஸ்வெல் திருத்தத்தின் முக்கியத்துவம்'],q:['Explain the importance of Maxwell’s correction.','மேக்ஸ்வெல் செய்த திருத்தத்தின் முக்கியத்துவத்தை விளக்குக.'],c:{E:R,B:B},
s:r`# The problem | சிக்கல்
~ There are no charges and no current in empty space. | வெற்றிட வெளியில் மின்துகளும் இல்லை; மின்னோட்டமும் இல்லை.
The Earth receives radiation from the Sun and other stars. It travels through empty space, where there is no electric current. | சூரியன் மற்றும் பிற விண்மீன்களிலிருந்து புவி கதிர்வீச்சைப் பெறுகிறது. அது மின்னோட்டம் இல்லாத வெற்றிட வெளி வழியே வருகிறது.
Ampere’s law says that only an electric current can produce a magnetic field. If this law alone is true, there cannot be any radiation. | ஆம்பியர் விதிப்படி மின்னோட்டம் மட்டுமே காந்தப்புலத்தை உருவாக்கும். இவ்விதி மட்டுமே உண்மை எனில் எந்தக் கதிர்வீச்சும் உருவாக முடியாது.
# Maxwell’s correction | மேக்ஸ்வெல் திருத்தம்
~ A changing electric field produces a magnetic field. | மாறும் மின்புலம் காந்தப்புலத்தை உருவாக்கும்.
The correction term $μ_0ε_0⟨dΦ_E¦dt⟩$ ensures that a time-varying electric field, or displacement current, also produces a magnetic field. | நேரத்தைப் பொறுத்து மாறும் மின்புலமும் (இடப்பெயர்ச்சி மின்னோட்டமும்) காந்தப்புலத்தை உருவாக்கும் என்பதை $μ_0ε_0⟨dΦ_E¦dt⟩$ என்ற திருத்தப் பதம் உறுதி செய்கிறது.
In empty space the conduction current is zero, but displacement current exists. So | வெற்றிட வெளியில் கடத்து மின்னோட்டம் சுழி; ஆனால் இடப்பெயர்ச்சி மின்னோட்டம் உண்டு. எனவே
! ∮\I{l}{} \v{B} . d\v{l} = μ_0ε_0⟨dΦ_E¦dt⟩
# Fields produce each other | புலங்கள் ஒன்றையொன்று உருவாக்குதல்
~ E gives B, B gives E, and so on. | E யால் B, B யால் E என்று தொடரும்.
In stars, due to thermal excitation of atoms, a time-varying electric field is produced. It produces a time-varying magnetic field. | விண்மீன்களில் அணுக்களின் வெப்பக் கிளர்ச்சியால், மாறும் மின்புலம் உருவாகிறது. அது மாறும் காந்தப்புலத்தை உருவாக்குகிறது.
By Faraday’s law, this again produces a time-varying electric field, and so on. | பாரடே விதிப்படி இது மீண்டும் மாறும் மின்புலத்தை உருவாக்கும். இது தொடர்ந்து நிகழும்.
# Electromagnetic wave | மின்காந்த அலை
The coupled electric and magnetic fields travel through empty space with the speed of light. This is the electromagnetic wave. | ஒன்றுக்கொன்று தொடர்புடைய மின்புலமும் காந்தப்புலமும் வெற்றிட வெளியில் ஒளியின் வேகத்தில் பரவுகின்றன. இதுவே மின்காந்த அலை.
So Maxwell’s correction explains the existence of electromagnetic waves, an important aspect of the universe. | எனவே அண்டத்தின் முக்கிய இயல்பான மின்காந்த அலைகளின் இருப்பை மேக்ஸ்வெல்லின் திருத்தம் விளக்குகிறது.`,
d:function(d,f){var y=200;
 if(f.i!==1&&f.i!==2){d.a(1);sun(d,64,y,f);earth(d,528,y);d.t(64,y+96,'Sun|சூரியன்','K',20).t(528,y+66,'Earth|புவி','K',20)}
 d.s(1,function(){d.a(1,1);d.l([140,y,480,y],'#f0a400',4,{d:'12 10'}).hd(484,y,0,'#f0a400',18).t(306,y-30,'empty space|வெற்றிட வெளி','M',22);d.a(1,2).t(306,y+56,'no charge, no current|மின்துகள் இல்லை, மின்னோட்டம் இல்லை',R,20).t(306,y+150,'How does radiation come?|கதிர்வீச்சு எப்படி வருகிறது?',R,23)});
 d.s(2,function(){var g=.5+.5*S(f.c*1.6);d.a(2);[-60,-20,20,60].forEach(function(k){d.v(150,y+k,150+60+220*g,y+k,R,4,{full:1})});d.m(190,y-84,r`\v{E}`,R,31).t(290,y+150,'changing electric field|மாறும் மின்புலம்',R,21);d.a(2,1);ring(d,290,y,40,120,B,3+3*g);if(g>.15)d.hd(250,y,270,B,17).hd(330,y,90,B,17);d.m(360,y-86,r`\v{B}`,B,31).t(290,y+190,'gives a magnetic field|காந்தப்புலத்தைத் தருகிறது',B,21)});
 d.s(3,function(){var n=Math.floor(f.t/1.1),k;for(k=0;k<6;k++){var x=60+k*92,e=k%2===0;if(n>=k){d.a(3).c(x,y,34,e?'lr':'lb',e?R:B,4).m(x,y+11,e?r`\v{E}`:r`\v{B}`,e?R:B,31);if(k<5&&n>k)d.v(x+36,y,x+58,y,'K',4,{full:1})}}d.a(3,1).t(290,y+100,'each one produces the next|ஒன்று அடுத்ததை உருவாக்குகிறது','K',22)});
 d.s(4,function(){d.a(4,1);emw(d,150,450,y,60,f.c*3,2.5,{m:24});d.t(306,y+130,'speed = speed of light|வேகம் = ஒளியின் வேகம்','K',22).m(180,y-86,r`\v{E}`,R,28).m(128,y+66,r`\v{B}`,B,28)})}});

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
 d.s(2,function(){d.a(2);d.l([40,y,540,y],'cu',12);d.fl([40,y,540,y],60,R);d.a(2,1);[150,290,430].forEach(function(x){ring(d,x,y,24,100,B,3.6,function(){d.l([x-26,y,x+12,y],'cu',12)});d.hd(x-24,y-2,270,B,16).hd(x+24,y+2,90,B,16)});d.m(480,y-90,r`\v{B}`,B,31).v(60,y-40,120,y-40,'K',4).m(84,y-54,'i','K',28).t(290,y+160,'steady magnetic field|மாறாத காந்தப்புலம்',B,21)});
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
