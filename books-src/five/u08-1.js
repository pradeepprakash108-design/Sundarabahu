(function(){var r=String.raw,R='#c2261b',B='#1d4ed8',G='#0a7050',O='#c2620a',P='#7c3aed',Y='#e39a00',S=Math.sin,C=Math.cos,D=Math.PI/180,PI=Math.PI;
function e1(d,x,y,q){d.c(x,y,q||7,B,'#fff',1.6);if(!q||q>5)d.l([x-3.4,y,x+3.4,y],'#fff',2)}
/* metal block with free electrons */
function metal(d,f,x,y,w,h,n){d.r(x,y,w,h,'#c9d1dc','K',3,4);n=n||10;for(var k=0;k<n;k++){var a=((k*61)%97)/97,b=((k*37+13)%89)/89;e1(d,x+16+a*(w-32)+5*S(f.c*3+k),y+16+b*(h-32)+4*C(f.c*2.6+k*2))}}
/* a photon: a short wave going from (x0,y0) to (x1,y1); p = 0..1 */
function pho(d,x0,y0,x1,y1,p,c,len,wl,A){var L=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/L,uy=(y1-y0)/L,h=L*p,t0=Math.max(0,h-(len||60)),q=[],k,N=36;if(h<8)return;for(k=0;k<=N;k++){var s=t0+(h-t0)*k/N,w=(A||6)*S(s/(wl||12)*2*PI);q.push(x0+ux*s-uy*w,y0+uy*s+ux*w)}d.l(q,c,3);d.hd(x0+ux*h,y0+uy*h,Math.atan2(uy,ux)/D,c,10)}
/* rays of light falling again and again */
function light(d,f,x0,y0,x1,y1,n,c,wl,gap){for(var k=0;k<n;k++)pho(d,x0+k*(gap||22),y0,x1+k*(gap||22),y1,((f.c*.55+k*.37)%1),c,64,wl)}

FM.q('u08-q1',{t:['Electron emission and its methods','எலக்ட்ரான் உமிழ்வும் அதன் வகைகளும்'],q:['What do you mean by electron emission? Explain briefly various methods of electron emission.','எலக்ட்ரான் உமிழ்வு என்பதன் பொருள் என்ன? பல்வேறு வகை எலக்ட்ரான் உமிழ்வுகளைச் சுருக்கமாக விவரி.'],c:{},
s:r`# Electron emission | எலக்ட்ரான் உமிழ்வு
~ Free electrons cannot come out by themselves. | கட்டுறா எலக்ட்ரான்கள் தாமாக வெளியே வர முடியாது.
The free electrons in a metal cannot leave its surface because of the surface barrier. If enough energy is given, they come out. | பரப்பு அரண் காரணமாக உலோகத்தின் கட்டுறா எலக்ட்ரான்கள் பரப்பை விட்டு வெளியேற முடியாது. போதுமான ஆற்றலை அளித்தால் அவை வெளியேறும்.
The liberation of electrons from the surface of a substance is called electron emission. The minimum energy needed is the work function of the metal. | ஒரு பொருளின் பரப்பிலிருந்து எலக்ட்ரான்கள் வெளிவிடப்படும் நிகழ்வு எலக்ட்ரான் உமிழ்வு எனப்படும். இதற்குத் தேவையான சிறும ஆற்றல் உலோகத்தின் வெளியேற்று ஆற்றல்.
# (i) Thermionic emission | (i) வெப்ப அயனி உமிழ்வு
~ Energy given: heat | அளிக்கப்படும் ஆற்றல்: வெப்பம்
When a metal is heated to a high temperature, the free electrons get thermal energy and are emitted from the surface. | உலோகத்தை உயர் வெப்பநிலைக்குச் சூடேற்றும்போது, கட்டுறா எலக்ட்ரான்கள் வெப்ப ஆற்றலைப் பெற்றுப் பரப்பிலிருந்து வெளியேறுகின்றன.
**Examples:** cathode ray tubes, electron microscopes, X-ray tubes. | **எடுத்துக்காட்டுகள்:** கேத்தோடு கதிர் குழாய்கள், எலக்ட்ரான் நுண்ணோக்கிகள், X–கதிர் குழாய்கள்.
# (ii) Field emission | (ii) புல உமிழ்வு
~ Energy given: strong electric field | அளிக்கப்படுவது: வலிமையான மின்புலம்
When a very strong electric field is applied across the metal, it pulls the free electrons and helps them to cross the surface barrier. | உலோகத்தின் குறுக்கே மிக வலிமையான மின்புலம் அளிக்கும்போது, அது கட்டுறா எலக்ட்ரான்களைக் கவர்ந்திழுத்துப் பரப்பு அரணைக் கடக்க உதவுகிறது.
**Examples:** field emission scanning electron microscopes, field emission display. | **எடுத்துக்காட்டுகள்:** புல உமிழ்வு வரிக்கண்ணோட்ட எலக்ட்ரான் நுண்ணோக்கிகள், புல உமிழ்வு காட்சிக் கருவி.
# (iii) Photoelectric emission | (iii) ஒளிமின் உமிழ்வு
~ Energy given: light | அளிக்கப்படும் ஆற்றல்: ஒளி
When electromagnetic radiation of suitable frequency falls on the metal, its energy is transferred to the free electrons. They cross the surface barrier. | தகுந்த அதிர்வெண் கொண்ட மின்காந்தக் கதிர்வீச்சு உலோகத்தின் மீது படும்போது, அதன் ஆற்றல் கட்டுறா எலக்ட்ரான்களுக்கு மாற்றப்படுகிறது. அவை பரப்பு அரணைக் கடக்கின்றன.
**Examples:** photo diodes, photoelectric cells. | **எடுத்துக்காட்டுகள்:** ஒளி டையோடுகள், ஒளி மின்கலங்கள்.
# (iv) Secondary emission | (iv) இரண்டாம் நிலை உமிழ்வு
~ Energy given: fast moving electrons | அளிக்கப்படுவது: வேகமான எலக்ட்ரான்கள்
When a beam of fast moving electrons strikes the metal, their kinetic energy is transferred to the free electrons on the surface and they are emitted. | வேகமாகச் செல்லும் எலக்ட்ரான் கற்றை உலோகத்தின் மீது மோதும்போது, அதன் இயக்க ஆற்றல் பரப்பிலுள்ள கட்டுறா எலக்ட்ரான்களுக்கு மாற்றப்பட்டு அவை வெளியேறுகின்றன.
**Examples:** image intensifiers, photo multiplier tubes. | **எடுத்துக்காட்டுகள்:** பிம்பச் செறிவாக்கிகள், ஒளி பெருக்கிக் குழாய்கள்.`,
d:function(d,f){var i=f.i,k,out=function(n,x0,w,y0,h,v){for(var k=0;k<n;k++){var p=(f.c*(v||.45)+k*.29)%1;e1(d,x0+(k+.5)*w/n+p*14,y0-p*h)}};
 if(i===2){d.a(3);metal(d,f,190,160,190,130,12);d.t(285,326,'metal|உலோகம்','K',20);[80,500].forEach(function(x,j){d.r(x-6,110,14,230,j?'#f3b1aa':'#b9cdf0','K',2.4);for(k=0;k<6;k++)d.t(x+(j?24:-20),140+k*36,j?'+':'−',j?R:B,24)});[140,190,240,290,320].forEach(function(y,j){d.l([386,y,484,y],'M',1.6,{d:1}).l([98,y,184,y],'M',1.6,{d:1})});d.a(3,1);for(k=0;k<5;k++){var p=(f.c*.5+k*.23)%1;e1(d,388+p*98,172+k*27)}d.t(436,400,'pulled out|இழுக்கப்படுகின்றன',B,20);return}
 d.a(i+1);metal(d,f,150,250,280,120,14);d.t(290,404,'metal|உலோகம்','K',20);d.l([150,250,430,250],R,i===0?6:3);
 if(i===0){d.t(480,254,'barrier|அரண்',R,20);for(k=0;k<3;k++){var q=Math.abs(S(f.c*1.4+k*1.7));e1(d,210+k*80,300-q*38)}d.a(1,2);d.v(200,240,200,130,G,6).t(200,110,'energy|ஆற்றல்',G,21);var z=(f.c*.4)%1;e1(d,340,300-z*200)}
 if(i===1){d.a(2,1);out(6,160,260,244,170);for(k=0;k<5;k++){var h=10*S(f.c*6+k);d.path('M'+(200+k*46)+',470 q-16,-30 0,'+(-52-h)+' q16,'+(22+h)+' 0,52 Z','#e2571b',2,{f:'#ffb347'})}d.t(490,452,'heat|வெப்பம்',R,22).t(490,120,'electrons|எலக்ட்ரான்கள்',B,19)}
 if(i===3){d.a(4,1);light(d,f,60,70,190,246,3,Y,13,26);d.t(96,54,'light|ஒளி',O,21);out(4,250,170,244,170);d.t(480,90,'electrons|எலக்ட்ரான்கள்',B,19)}
 if(i===4){d.a(5,1);for(k=0;k<3;k++){var p=(f.c*.8+k*.33)%1;var x=60+k*28+p*130,y=70+p*176;d.l([x-22,y-30,x,y],'#9db8ee',5);e1(d,x,y)}d.t(120,50,'fast electrons|வேகமான எலக்ட்ரான்கள்',O,19);out(6,240,190,244,170,.4);d.t(470,90,'secondary/electrons|இரண்டாம் நிலை/எலக்ட்ரான்கள்',B,18)}}});

FM.q('u08-q2',{t:['Observations of Hertz, Hallwachs and Lenard','ஹெர்ட்ஸ், ஹால்வாக்ஸ், லெனார்டு சோதனைகள்'],q:['Briefly discuss the observations of Hertz, Hallwachs and Lenard.','ஹெர்ட்ஸ், ஹால்வாக்ஸ் மற்றும் லெனார்டு ஆகியோரின் சோதனைகளைச் சுருக்கமாக விவாதி.'],c:{},
s:r`# Hertz | ஹெர்ட்ஸ்
~ Ultraviolet light makes the spark stronger. | புறஊதா ஒளி தீப்பொறியைத் தீவிரமாக்குகிறது.
In 1887 Hertz produced electromagnetic waves with a spark and detected them with a copper wire bent in a circle. The spark in the detector was very small. | 1887 இல் ஹெர்ட்ஸ் தீப்பொறியால் மின்காந்த அலைகளை உருவாக்கி, வட்டமாக வளைத்த தாமிரக் கம்பியால் கண்டறிந்தார். கண்டறியும் சுற்றில் தீப்பொறி மிகச் சிறியதாக இருந்தது.
He noticed that the spark became more vigorous when it was exposed to ultraviolet light. Electrons were emitted from the metal by the light. | புறஊதா ஒளி படும்போது தீப்பொறி மேலும் தீவிரமடைவதைக் கண்டார். ஒளியால் உலோகத்திலிருந்து எலக்ட்ரான்கள் உமிழப்பட்டதே காரணம்.
# Hallwachs: uncharged plate | ஹால்வாக்ஸ்: மின்னூட்டமற்ற தட்டு
~ Electrons leave the plate, so it becomes positive. | எலக்ட்ரான்கள் வெளியேறுவதால் தட்டு நேர்மின்னூட்டம் பெறுகிறது.
In 1888 Hallwachs connected a clean zinc plate to a gold leaf electroscope. When ultraviolet light fell on the uncharged plate, it became positive and the leaves opened. | 1888 இல் ஹால்வாக்ஸ் ஒரு தூய துத்தநாகத் தட்டைத் தங்க இலை மின்னூட்டங்காட்டியுடன் இணைத்தார். மின்னூட்டமற்ற தட்டின் மீது புறஊதாக் கதிர் பட்டபோது, தட்டு நேர்மின்னூட்டம் பெற்று இலைகள் விலகின.
# Hallwachs: charged plates | ஹால்வாக்ஸ்: மின்னூட்டம் பெற்ற தட்டுகள்
If the plate is negatively charged, the leaves come closer. The charge leaks away quickly. | தட்டு எதிர்மின்னூட்டம் பெற்றிருந்தால், மின்னூட்டம் வேகமாகக் கசிவதால் இலைகள் நெருங்குகின்றன.
If the plate is positively charged, it becomes more positive and the leaves open further. | தட்டு நேர்மின்னூட்டம் பெற்றிருந்தால், அது மேலும் நேர்மின்னூட்டம் பெற்று இலைகள் மேலும் விலகுகின்றன.
So electrons are emitted from zinc under the action of ultraviolet light. | எனவே புறஊதா ஒளியால் துத்தநாகத்திலிருந்து எலக்ட்ரான்கள் உமிழப்படுகின்றன.
# Lenard | லெனார்டு
~ C: negative plate, A: positive plate | C: எதிர்மின் தட்டு, A: நேர்மின் தட்டு
In 1902 Lenard used two metal plates A and C in an evacuated quartz bulb, with a galvanometer G and a battery B. | 1902 இல் லெனார்டு வெற்றிடமாக்கப்பட்ட குவார்ட்ஸ் குழாயில் A, C என்ற இரு உலோகத் தட்டுகளை வைத்து, கால்வனோமீட்டர் G, மின்கலத் தொகுப்பு B உடன் இணைத்தார்.
When ultraviolet light falls on the negative plate C, a current flows. When it falls on the positive plate, there is no current. | புறஊதா ஒளி எதிர்மின் தட்டு C மீது விழும்போது மின்னோட்டம் பாய்கிறது. நேர்மின் தட்டின் மீது விழும்போது மின்னோட்டம் இல்லை.
So the light ejects electrons from the negative plate. They are attracted by A and the circuit is completed. | எனவே ஒளி எதிர்மின் தட்டிலிருந்து எலக்ட்ரான்களை வெளியேற்றுகிறது. அவை A ஆல் கவரப்பட்டுச் சுற்று மூடப்படுகிறது.
The ejection of electrons from a metal plate when illuminated by light of suitable wavelength is called photoelectric effect. | தகுந்த அலைநீளம் கொண்ட ஒளி படும்போது உலோகத் தட்டிலிருந்து எலக்ட்ரான்கள் உமிழப்படுவது ஒளிமின் விளைவு எனப்படும்.`,
d:function(d,f){var i=f.i,k,scope=function(x,ang,sg,lab){d.r(x-60,170,120,12,'#c9d1dc','K',2.6);d.l([x,182,x,262],'K',4);d.r(x-54,240,108,130,'rgba(125,175,240,.18)','K',3,8).r(x-10,228,20,22,'#8a5a2b','K',2);d.l([x,262,x-90*S(ang*D),262+90*C(ang*D)],'#d9a400',6).l([x,262,x+90*S(ang*D),262+90*C(ang*D)],'#d9a400',6);if(sg)for(k=0;k<4;k++)d.t(x-42+k*28,164,sg>0?'+':'−',sg>0?R:B,22);if(lab)d.t(x,404,lab,'K',19)};
 if(i===0){var uv=d.p(1,2)>0;d.a(1);d.c(80,130,20,'#d7dde7','K',3).c(80,290,20,'#d7dde7','K',3).l([80,150,80,196],'K',6).l([80,270,80,224],'K',6);var z=function(x,y,h,w,c){var s='M'+x+','+(y-h);for(k=1;k<=5;k++)s+=' L'+(x+(k<5?w*S(f.c*37+k*2.3):0)).toFixed(1)+','+(y-h+2*h*k/5);d.path(s,c||'#f0a400',4)};z(80,210,14,7);d.t(80,350,'spark|தீப்பொறி','K',20);for(k=0;k<5;k++){var q=(f.c*.35+k/5)%1;d.arc(80,210,34+q*186,-26,26,B,3)}d.arc(400,210,84,-170,170,'#b87333',8).c(316,198,8,'#f2c14e','K',2.4).c(316,222,8,'#f2c14e','K',2.4);if(uv){z(316,210,12,12,'#f0a400');z(320,210,12,14,'#ff7a00')}else z(316,210,4,3);d.t(410,350,'detector|கண்டறியும் சுற்று','K',20);d.a(1,2);light(d,f,190,30,300,180,3,P,10,20);d.t(170,30,'UV|புறஊதா',P,21);return}
 if(i===1){var o=d.p(2,1,1.2,2);d.a(2);scope(290,26*o,o>.2?1:0);d.a(2,1);light(d,f,110,30,240,164,3,P,10,24);d.t(90,44,'UV|புறஊதா',P,21);for(k=0;k<3;k++){var p=(f.c*.5+k*.33)%1;e1(d,310+k*18+p*50,160-p*120)}d.t(470,60,'electrons|எலக்ட்ரான்கள்',B,19).t(210,206,'Zn|Zn','K',22);d.t(290,410,'leaves open|இலைகள் விலகுகின்றன',R,20);return}
 if(i===2){var a=d.p(3,1,.6,2.4),b=d.p(3,2,.6,2.4);d.a(3,1);scope(150,26*(1-a)+4,-1,'come closer|நெருங்குகின்றன');light(d,f,50,40,110,164,2,P,10,22);d.a(3,2);scope(430,20+18*b,1,'open further|மேலும் விலகுகின்றன');light(d,f,330,40,390,164,2,P,10,22);d.a(3).t(290,30,'UV|புறஊதா',P,21);return}
 var on=d.p(4,2)>0;d.a(4);d.r(110,120,360,120,'rgba(125,175,240,.16)','K',3.4,58);d.l([170,145,170,215],'K',9).l([410,145,410,215],'K',9).m(148,170,'C','K',24).m(434,170,'A','K',24);d.l([170,180,60,180,60,380,250,380],'K',3.2).l([410,180,524,180,524,250],'K',3.2).l([524,318,524,380,330,380],'K',3.2);d.gal(524,284,33,on?32:0);d.ce(270,380,0).ce(290,380,0).ce(310,380,0).l([250,380,264,380],'K',3.2).l([316,380,330,380],'K',3.2);d.m(290,420,'B','K',26).t(238,414,'−',B,28).t(344,414,'+',R,28);
 d.a(4,2);light(d,f,250,30,180,168,3,P,10,22);d.t(350,44,'UV|புறஊதா',P,21);for(k=0;k<5;k++){var p=(f.c*.45+k*.2)%1;e1(d,182+p*218,152+((k*29)%56))}d.t(420,450,'current flows|மின்னோட்டம் பாய்கிறது',R,20)}});

/* photoelectric tube and circuit. o.v accelerating potential -1..1, o.n number of electrons, o.c light */
function ptube(d,f,o){var y=o.y||110,k,v=o.v,n=o.n;d.r(70,y-52,300,104,'rgba(125,175,240,.16)','K',3.2,50);d.l([118,y-30,118,y+30],'K',9).l([326,y-30,326,y+30],'K',9).m(98,y-10,'C','K',22).m(346,y-10,'A','K',22);d.l([110,y,40,y,40,y+126,470,y+126],'K',3).l([330,y,420,y],'K',3).l([470,y,520,y,520,y+126,470,y+126],'K',3);d.c(446,y,24,'#fff','K',3).m(446,y+7,'μA','K',18);var cu=o.cur===undefined?0:o.cur;d.t(446,y-36,cu>.02?'current|மின்னோட்டம்':'no current|மின்னோட்டம் இல்லை',cu>.02?R:'M',18);
 d.r(200,y+104,100,44,'#fff','K',3,6).m(250,y+133,'V',v<0?R:G,24).t(186,y+116,v<0?'+':'−',v<0?R:B,24).t(316,y+116,v<0?'−':'+',v<0?B:R,24);light(d,f,190,y-104,132,y-20,o.lt||2,o.c||P,o.wl||10,20);
 for(k=0;k<n;k++){var ph=(f.c*(.28+.3*Math.max(0,v))+k/n)%1,ek=1-.13*k,reach=v>=0||ek>-v?1:ek/-v*.96,x=reach===1?ph:reach*4*ph*(1-ph);e1(d,130+x*186,y-24+((k*23)%50),6)}}
function satur(d,f,X,Y0,H,V0,c,g){d.cv(function(u){return u<=V0?0:H*(1-Math.exp(-(u-V0)*1.1))},V0,3,X,function(v){return Y0-v},c,4.6,{k:80})}
FM.q('u08-q3',{t:['Effect of potential difference on photocurrent','ஒளிமின்னோட்டத்தின் மீது மின்னழுத்த வேறுபாட்டின் விளைவு'],q:['Explain the effect of potential difference on photoelectric current.','ஒளிமின்னோட்டத்தின் மீதான மின்னழுத்த வேறுபாட்டின் விளைவை விளக்குக.'],c:{'V_0':R,'I_1':B,'I_2':G,'I_3':O},
s:r`# The experiment | சோதனை
~ C emits electrons. A collects them. | C எலக்ட்ரான்களை உமிழ்கிறது; A அவற்றைச் சேகரிக்கிறது.
The frequency and the intensity of the incident light are kept constant. The potential of A is kept positive with respect to C. | படுகதிரின் அதிர்வெண்ணும் செறிவும் மாறாமல் வைக்கப்படுகின்றன. C ஐப் பொருத்து A நேர் மின்னழுத்தத்தில் வைக்கப்படுகிறது.
# A is positive | A நேர் மின்னழுத்தத்தில்
As the potential of A is increased, the photocurrent also increases. | A இன் மின்னழுத்தம் அதிகரிக்கும்போது ஒளிமின்னோட்டமும் அதிகரிக்கிறது.
At one stage all the electrons from C are collected by A. The current becomes constant. It is called saturation current. | ஒரு நிலையில் C இலிருந்து வரும் அனைத்து எலக்ட்ரான்களும் A ஆல் சேகரிக்கப்படுகின்றன. மின்னோட்டம் மாறாமல் இருக்கும். இது தெவிட்டு மின்னோட்டம்.
# A is negative | A எதிர் மின்னழுத்தத்தில்
~ A pushes the electrons back. | A எலக்ட்ரான்களைத் திருப்பி விரட்டுகிறது.
When a negative (retarding) potential is given to A, the current does not become zero at once. Some electrons have enough kinetic energy to reach A. | A க்கு எதிர் (எதிர்முடுக்கு) மின்னழுத்தம் அளிக்கும்போது மின்னோட்டம் உடனே சுழியாவதில்லை. சில எலக்ட்ரான்கள் A ஐ அடையப் போதுமான இயக்க ஆற்றலைக் கொண்டுள்ளன.
As it is made more negative, more electrons are repelled and the current decreases. | எதிர் மின்னழுத்தத்தை மேலும் அதிகரிக்கும்போது அதிக எலக்ட்ரான்கள் விரட்டப்பட்டு மின்னோட்டம் குறைகிறது.
# Stopping potential | நிறுத்து மின்னழுத்தம்
~ Even the fastest electron is stopped. | மிக வேகமான எலக்ட்ரானும் நிறுத்தப்படுகிறது.
At a particular negative potential $V_0$ the photocurrent becomes zero. $V_0$ is called stopping potential or cut-off potential. | $V_0$ என்ற குறிப்பிட்ட எதிர் மின்னழுத்தத்தில் ஒளிமின்னோட்டம் சுழியாகிறது. $V_0$ நிறுத்து மின்னழுத்தம் எனப்படும்.
= K_{max} = ⟨1¦2⟩mv_{max}^2 = eV_0
= v_{max} = √{⟨2eV_0¦m⟩}
# Different intensities | வெவ்வேறு ஒளிச்செறிவுகள்
~ $I_3$ > $I_2$ > $I_1$ | $I_3$ > $I_2$ > $I_1$
When the intensity alone is increased, the saturation current increases but $V_0$ remains the same. | ஒளிச்செறிவை மட்டும் அதிகரித்தால் தெவிட்டு மின்னோட்டம் அதிகரிக்கும்; ஆனால் $V_0$ மாறாது.
So for a given frequency, the stopping potential and the maximum kinetic energy do not depend on the intensity of light. | எனவே கொடுக்கப்பட்ட அதிர்வெண்ணுக்கு, நிறுத்து மின்னழுத்தமும் பெரும இயக்க ஆற்றலும் ஒளிச்செறிவைப் பொருத்தவை அல்ல.`,
d:function(d,f){var i=f.i,V=i===0?.4:i===1?.1+2.8*d.p(2,1,.4,5):i===2?.1-.85*d.p(3,2,.2,3):i===3?-1:0,X=function(u){return 210+u*95},Yb=430;
 if(i<4){d.a(1);var cur=V<=-1?0:1-Math.exp(-(V+1)*1.1);ptube(d,f,{v:V<0?V:V/3,n:7,cur:cur});
  d.a(2,0).v(60,Yb,540,Yb,'K',2.4).v(X(0),Yb+10,X(0),296,'K',2.4).t(500,Yb+28,'V|V','K',22).t(X(0)-10,292,'photocurrent|ஒளிமின்னோட்டம்','K',17);if(i>=1){d.cv(function(u){return 96*(1-Math.exp(-(u+1)*1.1))},i>=2?Math.min(V,0)<-.99?-1:Math.min(0,V):0,i===1?Math.max(.02,V):3,X,function(v){return Yb-v},B,4.6,{k:80});d.c(X(V),Yb-96*cur,8,R)}
  if(i===1&&V>2)d.a(2,2).t(440,316,'saturation|தெவிட்டு நிலை',R,18);if(i===3)d.a(4,1).m(X(-1)-4,Yb+30,'-V_0',R,26)}
 else{d.a(5);var y=390;d.v(50,y,550,y,'K',2.6).v(X(0),y+14,X(0),50,'K',2.6).t(X(0)+6,40,'photocurrent|ஒளிமின்னோட்டம்','K',18).t(480,y+34,'potential of A|A இன் மின்னழுத்தம்','K',17).m(X(0)+16,y+28,'0','K',22);[[110,B,'I_1'],[190,G,'I_2'],[270,O,'I_3']].forEach(function(z,k){d.a(5,1,k*.9);satur(d,f,X,y,z[0],-1,z[1]);d.m(526,y-z[0]+8,z[2],z[1],28)});d.a(5,1).c(X(-1),y,7,R).m(X(-1),y+34,'-V_0',R,27)}}});

FM.q('u08-q4',{t:['Stopping potential and frequency','நிறுத்து மின்னழுத்தமும் அதிர்வெண்ணும்'],q:['Explain how frequency of incident light varies with stopping potential.','படுஒளியின் அதிர்வெண்ணைப் பொருத்து நிறுத்து மின்னழுத்தம் எவ்வாறு மாற்றமடைகிறது என்பதை விவரி.'],c:{'ν_1':R,'ν_2':G,'ν_3':P,'V_0':R},
s:r`# The experiment | சோதனை
~ Same brightness, different colours of light | ஒரே செறிவு; வெவ்வேறு வண்ண ஒளி
The intensity of the incident light is kept constant. The variation of photocurrent with the potential of the collecting electrode A is studied for different frequencies. | படுகதிரின் செறிவு மாறாமல் வைக்கப்படுகிறது. வெவ்வேறு அதிர்வெண்களுக்கு, ஏற்பு மின்வாய் A இன் மின்னழுத்தத்தைப் பொருத்து ஒளிமின்னோட்டத்தின் மாறுபாடு ஆராயப்படுகிறது.
# Photocurrent and potential | ஒளிமின்னோட்டமும் மின்னழுத்தமும்
~ $ν_3$ > $ν_2$ > $ν_1$ | $ν_3$ > $ν_2$ > $ν_1$
The stopping potential is different for different frequencies. The saturation current is the same. | வெவ்வேறு அதிர்வெண்களுக்கு நிறுத்து மின்னழுத்தம் வெவ்வேறாக உள்ளது. தெவிட்டு மின்னோட்டம் சமமாக உள்ளது.
Greater the frequency, larger is the stopping potential. | அதிர்வெண் அதிகரிக்கும்போது நிறுத்து மின்னழுத்தமும் அதிகரிக்கிறது.
So as the frequency is increased, the photoelectrons are emitted with greater kinetic energy. A greater retarding potential is needed to stop them. | எனவே அதிர்வெண் அதிகரிக்கும்போது ஒளிஎலக்ட்ரான்களின் இயக்க ஆற்றலும் அதிகரிக்கும். அவற்றை நிறுத்த அதிக எதிர் மின்னழுத்தம் தேவைப்படும்.
# Stopping potential and frequency | நிறுத்து மின்னழுத்தமும் அதிர்வெண்ணும்
~ Two metals A and B | A, B என்ற இரு உலோகங்கள்
A graph is drawn between the frequency and the stopping potential for two metals. The stopping potential varies linearly with frequency. | இரு உலோகங்களுக்கு அதிர்வெண்ணுக்கும் நிறுத்து மின்னழுத்தத்துக்கும் வரைபடம் வரையப்படுகிறது. நிறுத்து மின்னழுத்தம் அதிர்வெண்ணைப் பொருத்து நேர்விகிதத்தில் அதிகரிக்கிறது.
# Threshold frequency | பயன்தொடக்க அதிர்வெண்
Below a certain frequency called threshold frequency ($ν_0$), no electrons are emitted. So the stopping potential is zero. | பயன்தொடக்க அதிர்வெண் ($ν_0$) எனப்படும் குறிப்பிட்ட அதிர்வெண்ணுக்குக் கீழ் எலக்ட்ரான்கள் உமிழப்படுவதில்லை. எனவே நிறுத்து மின்னழுத்தம் சுழி.
Above it, the stopping potential increases linearly with the frequency. | அதற்கு மேல் நிறுத்து மின்னழுத்தம் அதிர்வெண்ணைப் பொருத்து நேர்விகிதத்தில் அதிகரிக்கும்.`,
d:function(d,f){var i=f.i;
 if(i===0){var w=Math.floor(f.c/2.4)%3,c=[R,G,P][w];d.a(1);ptube(d,f,{v:.2,n:6,cur:1,c:c,wl:[17,13,9][w],y:150});d.m(290,370,['ν_1','ν_2','ν_3'][w],c,40);d.t(290,410,['low frequency|குறைந்த அதிர்வெண்','higher frequency|அதிக அதிர்வெண்','still higher|இன்னும் அதிகம்'][w],c,21);return}
 if(i===1){var X=function(u){return 280+u*88},y=380;d.a(2);d.v(30,y,560,y,'K',2.6).v(X(0),y+14,X(0),60,'K',2.6).t(X(0)+4,46,'photocurrent|ஒளிமின்னோட்டம்','K',18).t(490,y+34,'potential of A|A இன் மின்னழுத்தம்','K',17);[[-.8,R,'ν_1','-V_{01}'],[-1.6,G,'ν_2','-V_{02}'],[-2.5,P,'ν_3','-V_{03}']].forEach(function(z,k){d.a(2,1,k*.9);d.cv(function(u){var s=(u-z[0])/(1.1-z[0]);return s>=1?210:210*S(s*PI/2)},z[0],2.9,X,function(v){return y-v},z[1],4.6,{k:80}).c(X(z[0]),y,7,z[1]).m(X(z[0]),y+34,z[3],z[1],22).m(X(z[0]*.55),y-[70,104,130][k]-(k?14:-18),z[2],z[1],27)});d.a(2,1).t(X(1.9),150,'saturation current|தெவிட்டு மின்னோட்டம்','K',17);return}
 var o=[80,390],Xf=function(u){return 80+u*46};d.a(3);d.v(70,390,560,390,'K',2.6).v(80,400,80,60,'K',2.6).t(480,424,'frequency|அதிர்வெண்','K',19).t(190,60,'stopping potential|நிறுத்து மின்னழுத்தம்','K',18);var g=d.p(3,1,.4,1.8);[[2.6,B,'A','ν_{0A}'],[5.2,R,'B','ν_{0B}']].forEach(function(z){d.a(3,1);d.l([Xf(z[0]),390,Xf(z[0]+4*g),390-260*g],z[1],5.5);if(g>=1)d.t(Xf(z[0]+4)+4,112,'metal '+z[2]+'|உலோகம் '+z[2],z[1],20);d.a(i===3?4:3,i===3?1:1).c(Xf(z[0]),390,7,z[1]).m(Xf(z[0]),424,z[3],z[1],23)});if(i===3){d.a(4,1);d.l([84,390,Xf(2.6),390],B,8).t(150,356,'no emission|உமிழ்வு இல்லை','K',18)}}});

FM.q('u08-q5',{t:['Laws of photoelectric effect','ஒளிமின் விளைவு விதிகள்'],q:['List out the laws of photoelectric effect.','ஒளிமின் விளைவு விதிகளை வரிசைப்படுத்துக.'],c:{},
s:r`# Law 1: threshold frequency | விதி 1: பயன்தொடக்க அதிர்வெண்
~ Red light: no electrons. Violet light: electrons come out. | சிவப்பு ஒளி: எலக்ட்ரான் இல்லை. ஊதா ஒளி: எலக்ட்ரான்கள் வெளிவருகின்றன.
For a given metallic surface, photoelectrons are emitted only if the frequency of the incident light is greater than a certain minimum frequency called the threshold frequency. | கொடுக்கப்பட்ட உலோகப் பரப்பிற்கு, படுகதிரின் அதிர்வெண் ஒரு குறிப்பிட்ட சிறும அதிர்வெண்ணை விட அதிகமாக இருந்தால் மட்டுமே ஒளிஎலக்ட்ரான்கள் உமிழப்படும். இது பயன்தொடக்க அதிர்வெண்.
# Law 2: number of electrons | விதி 2: எலக்ட்ரான்களின் எண்ணிக்கை
~ Brighter light, more electrons | செறிவு அதிகம்; எலக்ட்ரான்களும் அதிகம்
For a given frequency above the threshold value, the number of photoelectrons emitted is directly proportional to the intensity of the incident light. The saturation current is also directly proportional to the intensity. | பயன்தொடக்க மதிப்பை விட அதிகமான ஒரு குறிப்பிட்ட அதிர்வெண்ணுக்கு, உமிழப்படும் ஒளிஎலக்ட்ரான்களின் எண்ணிக்கை படுகதிரின் செறிவுக்கு நேர்த்தகவு. தெவிட்டு மின்னோட்டமும் செறிவுக்கு நேர்த்தகவு.
# Law 3: kinetic energy and intensity | விதி 3: இயக்க ஆற்றலும் செறிவும்
~ More electrons, but the same speed | அதிக எலக்ட்ரான்கள்; ஆனால் ஒரே வேகம்
The maximum kinetic energy of the photoelectrons does not depend on the intensity of the incident light. | ஒளிஎலக்ட்ரான்களின் பெரும இயக்க ஆற்றல் படுகதிரின் செறிவைப் பொருத்ததல்ல.
# Law 4: kinetic energy and frequency | விதி 4: இயக்க ஆற்றலும் அதிர்வெண்ணும்
~ Higher frequency, faster electrons | அதிர்வெண் அதிகம்; எலக்ட்ரான்களின் வேகமும் அதிகம்
The maximum kinetic energy of the photoelectrons from a given metal is directly proportional to the frequency of the incident light. | கொடுக்கப்பட்ட உலோகத்திலிருந்து வரும் ஒளிஎலக்ட்ரான்களின் பெரும இயக்க ஆற்றல் படுகதிரின் அதிர்வெண்ணுக்கு நேர்த்தகவு.
# Law 5: no time lag | விதி 5: காலதாமதம் இல்லை
There is no time lag between the incidence of light and the ejection of photoelectrons. | உலோகத்தின் மீது ஒளி படுவதற்கும் ஒளிஎலக்ட்ரான்கள் உமிழப்படுவதற்கும் இடையே காலதாமதம் இல்லை.`,
d:function(d,f){var i=f.i,k,side=function(x,o){d.r(x,270,220,90,'#c9d1dc','K',3,4);for(k=0;k<7;k++)e1(d,x+22+k*29+3*S(f.c*3+k),300+((k*31)%44));for(k=0;k<o.n;k++)pho(d,x+20+k*24,60,x+60+k*24,266,(f.c*.6+k*.31)%1,o.c,60,o.wl);for(k=0;k<o.e;k++){var p=(f.c*o.v+k/o.e)%1,ex=x+120+k*(90/Math.max(1,o.e)),ey=262-p*190;d.l([ex,ey+6+o.v*50,ex,ey+6],'#9db8ee',4);e1(d,ex,ey)}d.t(x+110,392,o.t,o.tc||'K',19)};
 d.a(i+1);if(i<4)d.l([290,50,290,400],'#c3cbd8',2,{d:1});
 if(i===0){side(30,{n:3,c:R,wl:20,e:0,v:.3,t:'below ν₀: no electrons|ν₀ க்குக் கீழ்: இல்லை',tc:R});side(330,{n:3,c:P,wl:9,e:3,v:.45,t:'above ν₀: electrons|ν₀ க்கு மேல்: உண்டு',tc:G})}
 if(i===1){side(30,{n:1,c:P,wl:9,e:2,v:.45,t:'dim: few|மங்கல்: குறைவு'});side(330,{n:5,c:P,wl:9,e:6,v:.45,t:'bright: many|பொலிவு: அதிகம்',tc:G})}
 if(i===2){side(30,{n:1,c:P,wl:9,e:1,v:.45,t:'dim: speed v|மங்கல்: வேகம் v'});side(330,{n:5,c:P,wl:9,e:4,v:.45,t:'bright: same speed v|பொலிவு: அதே வேகம் v',tc:G})}
 if(i===3){side(30,{n:3,c:G,wl:14,e:3,v:.24,t:'lower ν: slow|குறைந்த ν: மெதுவாக'});side(330,{n:3,c:P,wl:8,e:3,v:.75,t:'higher ν: fast|அதிக ν: வேகமாக',tc:G})}
 if(i===4){var T=2.6,p=(f.c%T)/T;d.r(170,270,240,90,'#c9d1dc','K',3,4);for(k=0;k<7;k++)e1(d,194+k*31,300+((k*31)%44));if(p<.45)pho(d,180,50,280,266,p/.45,P,70,9);else{var q=(p-.45)/.55;d.c(282,266,18*(1-q),'rgba(245,190,60,.7)');d.l([292+q*70,256-q*180+26,300+q*70,256-q*180],'#9db8ee',4);e1(d,300+q*70,256-q*180)}d.t(290,398,'light in, electron out: at once|ஒளி பட்டதும் எலக்ட்ரான் வெளியேறும்','K',20)}}});

FM.q('u08-q6',{t:['Why wave theory fails','அலைக்கொள்கையின் தோல்வி'],q:['Explain why photoelectric effect cannot be explained on the basis of wave nature of light.','அலை இயல்பின் அடிப்படையில் ஒளிமின் விளைவினை ஏன் விளக்க முடியாது என்பதை விளக்குக.'],c:{},
s:r`# (i) Kinetic energy and intensity | (i) இயக்க ஆற்றலும் ஒளிச்செறிவும்
~ Brighter light does not make faster electrons. | பொலிவான ஒளி எலக்ட்ரானை வேகமாக்காது.
**Wave theory:** light of greater intensity should give greater kinetic energy to the electrons. | **அலைக்கொள்கை:** அதிகச் செறிவுள்ள ஒளி, எலக்ட்ரான்களுக்கு அதிக இயக்க ஆற்றலைத் தர வேண்டும்.
**Experiment:** the maximum kinetic energy of the photoelectrons does not depend on the intensity. | **சோதனை:** ஒளிஎலக்ட்ரான்களின் பெரும இயக்க ஆற்றல் ஒளிச்செறிவைப் பொருத்ததல்ல.
# (ii) Threshold frequency | (ii) பயன்தொடக்க அதிர்வெண்
~ Very bright red light, but no electrons | மிகப் பொலிவான சிவப்பு ஒளி; ஆனால் எலக்ட்ரான் இல்லை
**Wave theory:** if the beam is sufficiently intense, electrons should come out, however low the frequency is. | **அலைக்கொள்கை:** போதுமான செறிவு இருந்தால், அதிர்வெண் எவ்வளவு குறைவாக இருந்தாலும் எலக்ட்ரான்கள் வெளிவர வேண்டும்.
**Experiment:** there is no emission below a certain minimum frequency. So wave theory cannot explain the threshold frequency. | **சோதனை:** குறிப்பிட்ட சிறும அதிர்வெண்ணுக்குக் கீழ் உமிழ்வு இல்லை. எனவே பயன்தொடக்க அதிர்வெண்ணை அலைக்கொள்கையால் விளக்க முடியாது.
# (iii) Time lag | (iii) காலதாமதம்
~ In a wave, the energy is shared by many electrons. | அலையில் ஆற்றல் பல எலக்ட்ரான்களுக்குப் பகிரப்படுகிறது.
**Wave theory:** the energy is spread over the wavefront. Each electron needs a few hours to get enough energy to come out. | **அலைக்கொள்கை:** ஆற்றல் அலைமுகப்பு முழுவதும் பரவியுள்ளது. வெளியேறப் போதுமான ஆற்றலைப் பெற ஒவ்வொரு எலக்ட்ரானுக்கும் சில மணி நேரம் தேவை.
**Experiment:** the emission is almost instantaneous. The time lag is less than $10^{-9}$ s. | **சோதனை:** உமிழ்வு உடனடியாக நிகழ்கிறது. காலதாமதம் $10^{-9}$ s க்கும் குறைவு.
# Conclusion | முடிவு
So the experimental observations of photoelectric emission could not be explained on the basis of the wave theory of light. | எனவே ஒளிமின் உமிழ்வின் சோதனை முடிவுகளை ஒளியின் அலைக்கொள்கையின் அடிப்படையில் விளக்க முடியவில்லை.`,
d:function(d,f){var i=f.i,k,box=function(x,y,w,h){d.r(x,y,w,h,'#c9d1dc','K',3,4);for(var j=0;j<6;j++)e1(d,x+20+j*(w-40)/5,y+22+((j*31)%Math.max(8,h-40)))},wv=function(x0,x1,y,A,c,wl){d.cv(function(u){return A*S((u-f.c*70)/wl*2*PI)},x0,x1,function(u){return u},function(v){return y-v},c,4,{k:120}).hd(x1+4,y,0,c,13)};
 if(i<2){var c=i?R:P,wl=i?66:34;[[110,16,'dim|மங்கல்'],[300,46,'bright|பொலிவு']].forEach(function(z,j){if(i===1&&!j)return;var y=i?200:z[0];d.a(i+1,1);wv(30,250,y,i?56:z[1],c,wl);d.r(270,y-62,60,124,'#c9d1dc','K',3,4);for(k=0;k<4;k++)e1(d,300+8*S(k*3),y-42+k*28);d.t(130,y+(i?92:z[1]+36),z[2],c,20);if(i===0){d.a(i+1,2);for(k=0;k<(j?4:1);k++){var p=(f.c*.5+k*.25)%1;d.l([318+p*150,y-36+k*24,340+p*150,y-36+k*24],'#9db8ee',4);e1(d,342+p*150,y-36+k*24)}d.t(450,y+80,'speed v|வேகம் v','K',20)}else{d.a(2,2);d.t(460,y+8,'no electrons|எலக்ட்ரான் இல்லை',R,22)}});if(i===0)d.a(1,2).t(300,440,'same speed in both|இரண்டிலும் ஒரே வேகம்',G,22);return}
 if(i===2){d.a(3,1);d.t(145,40,'wave theory|அலைக்கொள்கை','K',21);for(k=0;k<4;k++){var y=70+((f.c*40+k*40)%160);d.l([40,y,250,y],P,4,{op:.75})}box(40,250,210,90);var h=(f.c*2)%12;d.c(145,400,34,'#fff','K',3).l([145,400,145+22*S(h*30*D),400-22*C(h*30*D)],'K',3.4).l([145,400,145+28*S(h*360*D),400-28*C(h*360*D)],'M',2.4);d.t(145,460,'takes hours|மணிக்கணக்கில்',R,20);d.a(3,2);d.l([290,40,290,450],'#c3cbd8',2,{d:1}).t(435,40,'experiment|சோதனை','K',21);var T=2.2,p=(f.c%T)/T;box(330,250,210,90);if(p<.4)pho(d,360,60,430,246,p/.4,P,60,9);else{var q=(p-.4)/.6;e1(d,446+q*50,244-q*170)}d.t(435,400,'at once|உடனடியாக',G,22).m(435,440,'< 10^{-9} s',G,26);return}
 d.a(4);[['speed does not depend on brightness|வேகம் பொலிவைப் பொருத்ததல்ல',90],['threshold frequency|பயன்தொடக்க அதிர்வெண்',190],['no time lag|காலதாமதம் இல்லை',290]].forEach(function(z,j){d.a(4,1,j*.5);d.blk(270,z[1],400,64,z[0],'K','lk');d.l([500,z[1]-16,532,z[1]+16],R,7).l([532,z[1]-16,500,z[1]+16],R,7)});d.a(4,1,1.6).t(290,400,'wave theory cannot explain these|அலைக்கொள்கையால் விளக்க முடியாது',R,21)}});

FM.q('u08-q7',{t:['Planck’s quantum concept of energy','பிளாங்கின் ஆற்றல் குவாண்டமாக்கல் கருத்து'],q:['Give the quantum concept of energy proposed by Max Planck.','மேக்ஸ் பிளாங்க் முன்மொழிந்த ஆற்றல் குவாண்டமாக்கல் பற்றிய கருத்தினைத் தருக.'],c:{ν:P,h:R},
s:r`# Planck’s idea | பிளாங்கின் கருத்து
~ Each atom vibrates like a tiny oscillator. | ஒவ்வொரு அணுவும் ஒரு சிறு அலையியற்றி போல் அதிர்கிறது.
Max Planck proposed the quantum concept in 1900 to explain the thermal radiation emitted by a black body and the shape of its radiation curves. | கரும்பொருளிலிருந்து வரும் வெப்பக் கதிர்வீச்சையும் அதன் வரைபட வடிவத்தையும் விளக்க, 1900 இல் மேக்ஸ் பிளாங்க் குவாண்டம் கொள்கையை முன்மொழிந்தார்.
Matter is composed of a large number of oscillating particles (atoms) which vibrate with different frequencies. | பொருளானது வெவ்வேறு அதிர்வெண்களில் அதிர்வடையும் ஏராளமான துகள்களால் (அணுக்களால்) ஆனது.
Each atomic oscillator emits or absorbs electromagnetic radiation of the same frequency as its own. | ஒவ்வொரு அணு அலையியற்றியும் தனது அதிர்வெண்ணுக்குச் சமமான அதிர்வெண் கொண்ட மின்காந்தக் கதிர்வீச்சை உமிழும் அல்லது உட்கவரும்.
# (i) Only certain energies | (i) குறிப்பிட்ட ஆற்றல்கள் மட்டும்
~ Energy is like the steps of a staircase. | ஆற்றல், படிக்கட்டின் படிகளைப் போன்றது.
If an oscillator vibrates with frequency $ν$, its energy can have only certain discrete values. | அலையியற்றி $ν$ அதிர்வெண்ணில் அதிர்ந்தால், அதன் ஆற்றல் சில தனித்தனி மதிப்புகளை மட்டுமே பெறும்.
! E_n = nhν
Here $n$ = 1, 2, 3, ... and $h$ is Planck’s constant. | இங்கு $n$ = 1, 2, 3, ... ; $h$ பிளாங்க் மாறிலி.
# (ii) Energy in small packets | (ii) சிறு சிறு சிப்பங்களாக ஆற்றல்
~ One packet is called a quantum. | ஒரு சிப்பம் குவாண்டம் எனப்படும்.
The oscillators emit or absorb energy in small packets or quanta. | அலையியற்றிகள் ஆற்றலைக் குவாண்டா எனும் சிறு சிப்பங்களாக உமிழும் அல்லது உட்கவரும்.
= "Energy of each quantum|ஒவ்வொரு குவாண்டத்தின் ஆற்றல்" = hν
# Quantization of energy | ஆற்றல் குவாண்டமாக்கல்
So the energy of the oscillator is quantized. It is not continuous as believed in the wave picture. This is called quantization of energy. | எனவே அலையியற்றியின் ஆற்றல் குவாண்டமாக உள்ளது. அலைக்கொள்கையில் கூறுவது போல் தொடர்ச்சியானதல்ல. இதுவே ஆற்றல் குவாண்டமாக்கல்.`,
d:function(d,f){var i=f.i,k;
 if(i===0){d.a(1);for(k=0;k<12;k++){var x=110+(k%4)*120,y=100+Math.floor(k/4)*110,w=2+((k*7)%5),a=22*S(f.c*w+k);d.l([x-40,y,x+40,y],'#c3cbd8',2);d.c(x+a,y,17,['lr','lb','lg','lp'][k%4],[R,B,G,P][k%4],3)}d.t(290,420,'atoms vibrate|அணுக்கள் அதிர்கின்றன','K',22);return}
 if(i===1){d.a(2);var n=Math.floor((f.c*.7)%4);for(k=0;k<5;k++){var y=400-k*76;d.l([80+k*0,y,420,y],k?P:'#c3cbd8',k?5:2.4);d.m(480,y+9,k===0?'0':k===1?'hν':k+'hν',k?P:'M',28)}d.v(60,410,60,60,'K',2.6).m(40,70,'E','K',28);d.a(2,1).c(200+n*40,400-(n+1)*76-15,15,'lb',B,3).t(250,446,'no energy in between|இடைப்பட்ட ஆற்றல் இல்லை',R,20);return}
 if(i===2){d.a(3);d.c(120,220,46,'lb',B,4);d.l([120+30*S(f.c*8),220-14,120+30*S(f.c*8),234],B,5);d.t(120,310,'oscillator|அலையியற்றி','K',20);d.a(3,1);for(k=0;k<4;k++){var p=(f.c*.28+k/4)%1,x=180+p*340;d.r(x-36,196,72,48,'rgba(245,190,60,.35)',Y,3,22);d.cv(function(u){return 11*S(u/12*2*PI)},x-26,x+26,function(u){return u},function(v){return 220-v},P,3,{k:40})}d.a(3,2).m(350,160,'E = hν',P,30).t(350,300,'packets of energy|ஆற்றல் சிப்பங்கள்',O,21);return}
 d.a(4);d.t(150,60,'wave picture|அலைக்கொள்கை','M',20).t(430,60,'quantum picture|குவாண்டம் கொள்கை',P,20);d.path('M60,380 L240,130 L240,380 Z','M',3,{f:'#dfe4ec'});for(k=0;k<5;k++)d.r(330+k*44,380-(k+1)*50,44,(k+1)*50,'lp',P,2.6);d.t(150,424,'continuous|தொடர்ச்சி','M',20).t(440,424,'in steps of hν|hν படிகளில்',P,20);d.l([250,110,60,400],R,0.01)}});
