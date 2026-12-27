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
