(function(){var r=String.raw,R='#c2261b',B='#1d4ed8',G='#0a7050',O='#c2620a',P='#7c3aed',S=Math.sin,C=Math.cos,D=Math.PI/180,PI=Math.PI;
/* solenoid seen from the side */
function sol(d,x,y,w,h,n,c,k){var i,X;for(i=0;i<n;i++){X=x+i*w/(n-1);d.path('M'+X+','+(y-h/2)+' a9,'+h/2+' 0 0 0 0,'+h,c||'cu',2.6,{op:.45})}if(k)k();for(i=0;i<n;i++){X=x+i*w/(n-1);d.path('M'+X+','+(y-h/2)+' a9,'+h/2+' 0 0 1 0,'+h,c||'cu',4.2)}}
function cross(d,x0,y0,nx,ny,dx,dy,s,c){for(var i=0;i<nx;i++)for(var j=0;j<ny;j++)d.fld(x0+i*dx,y0+j*dy,s,c||'#9aa9bf',7)}
/* rectangular a.c. circuit: parts along the top wire */
function box(d,x1,x2,y1,y2,src){d.l([x1,y1,x1,y2,x2,y2,x2,y1],'K',3.2);if(src!==0)d.ac((x1+x2)/2,y2,23)}

FM.q('u04-q1',{t:['Relative motion induces an emf','சார்பு இயக்கம் மின்னியக்கு விசையைத் தூண்டுகிறது'],q:['Establish the fact that the relative motion between the coil and the magnet induces an emf in the coil of a closed circuit.','ஒரு மூடிய சுற்றில் கம்பிச்சுருள் மற்றும் காந்தம் இடையே உள்ள சார்பு இயக்கம், கம்பிச்சுருளில் மின்னியக்கு விசையைத் தூண்டுகிறது என்ற உண்மையை நிறுவுக.'],c:{},
s:r`# The experiment | சோதனை
~ There is no battery in this circuit. | இந்தச் சுற்றில் மின்கலம் இல்லை.
A closed circuit has only a coil C of insulated wire and a galvanometer G. A bar magnet is kept near the coil. | மூடிய சுற்றில் காப்பிடப்பட்ட கம்பிச்சுருள் C உம் கால்வனோமீட்டர் G உம் மட்டுமே உள்ளன. அருகில் ஒரு சட்டகாந்தம் உள்ளது.
When the magnet and the coil are at rest, the galvanometer shows no deflection. | காந்தமும் சுருளும் ஓய்வில் உள்ளபோது கால்வனோமீட்டரில் விலகல் இல்லை.
# Magnet moves towards the coil | காந்தம் சுருளை நோக்கி நகர்தல்
~ More field lines pass through the coil. | சுருள் வழியே செல்லும் காந்தப்புலக் கோடுகள் அதிகரிக்கின்றன.
When the north pole is moved towards the coil, there is a momentary deflection. A current flows in the coil. | வடமுனையைச் சுருளை நோக்கி நகர்த்தும்போது கணநேர விலகல் ஏற்படுகிறது. சுருளில் மின்னோட்டம் பாய்கிறது.
The magnetic flux linked with the coil increases. This induces an emf. | சுருளுடன் தொடர்புடைய காந்தப்பாயம் அதிகரிக்கிறது. இது மின்னியக்கு விசையைத் தூண்டுகிறது.
# Magnet at rest inside the coil | சுருளினுள் காந்தம் ஓய்வில்
The flux is large, but it does not change. So there is no deflection. | பாயம் அதிகம்; ஆனால் அது மாறவில்லை. எனவே விலகல் இல்லை.
# Magnet moves away from the coil | காந்தம் சுருளை விட்டு விலகுதல்
~ The needle turns to the other side. | முள் எதிர்ப்பக்கம் திரும்புகிறது.
When the magnet is taken out, the flux decreases. An emf is induced in the opposite direction, so the deflection is opposite. | காந்தத்தை வெளியே எடுக்கும்போது பாயம் குறைகிறது. எதிர்த்திசையில் மின்னியக்கு விசை தூண்டப்படுவதால் விலகலும் எதிர்த்திசையில் ஏற்படுகிறது.
If the magnet is moved faster, the deflection is larger. | காந்தத்தை வேகமாக நகர்த்தினால் விலகல் அதிகமாகும்.
# Conclusion | முடிவு
The same results are obtained if the magnet is fixed and the coil is moved. | காந்தத்தை நிலையாக வைத்துச் சுருளை நகர்த்தினாலும் இதே முடிவுகள் கிடைக்கும்.
So an emf is induced in the closed coil whenever there is relative motion between the coil and the magnet. | எனவே கம்பிச்சுருளுக்கும் காந்தத்துக்கும் இடையே சார்பு இயக்கம் உள்ளபோதெல்லாம் மூடிய சுருளில் மின்னியக்கு விசை தூண்டப்படுகிறது.
! ε = -⟨d(NΦ_B)¦dt⟩`,
d:function(d,f){var mx=480,v=0,cx=0,i=f.i,w;
 if(i===1){w=d.p(2,1,.4,2.4);mx=480-275*w;v=w>0&&w<1?1:0}if(i===2)mx=205;if(i===3){w=d.p(4,1,.4,2.4);mx=205+275*w;v=w>0&&w<1?-1:0}
 if(i===4){cx=50*S(f.c*1.6);v=C(f.c*1.6)*.9;mx=450}
 function magnet(){d.x('<g transform="translate('+(mx-cx)+' 160)">');[1,-1].forEach(function(s){[34,62,92].forEach(function(h,j){d.path('M-62,'+s*6+' C'+(-120-j*26)+','+s*h+' '+(120+j*26)+','+s*h+' 62,'+s*6,'#8fa8d8',1.8,{d:'5 5'})})});d.mag(0,0,124,38,'NS');d.x('</g>')}
 d.a(1);d.x('<g transform="translate('+cx+' 0)">');sol(d,120,160,150,120,9,null,magnet);d.m(195,78,'C','K',27).l([120,220,120,350,161,350],'K',3.2).l([270,220,270,350,229,350],'K',3.2).gal(195,350,34,38*v);d.x('</g>');
 if(v&&i<4)d.a(i+1).v(v>0?430:350,262,v>0?350:430,262,O,6,{full:1});
 if(i===4)d.a(5,1).v(195+cx-40*(v>0?1:-1),262,195+cx+40*(v>0?1:-1),262,O,6,{full:1}).t(440,330,'coil moves|சுருள் நகர்கிறது',O,21);
 d.a(1,2).t(290,430,Math.abs(v)>.3?'current flows|மின்னோட்டம் பாய்கிறது':'no current|மின்னோட்டம் இல்லை',Math.abs(v)>.3?R:'M',22)}});

FM.q('u04-q2',{t:['Direction of induced current: Lenz’s law','தூண்டப்பட்ட மின்னோட்டத்தின் திசை: லென்ஸ் விதி'],q:['Give an illustration of determining direction of induced current by using Lenz’s law.','லென்ஸ் விதியைப் பயன்படுத்தி, தூண்டப்பட்ட மின்னோட்டத்தின் திசையைக் கண்டறிவதை விளக்குக.'],c:{},
s:r`# Lenz’s law | லென்ஸ் விதி
~ The effect opposes its cause. | விளைவு அதன் காரணத்தை எதிர்க்கும்.
The direction of the induced current is such that it always opposes the cause responsible for its production. | தூண்டப்பட்ட மின்னோட்டத்தின் திசையானது, அது உருவாகக் காரணமானதை எப்போதும் எதிர்க்கும் விதத்தில் அமையும்.
= ε = -⟨d(NΦ_B)¦dt⟩
# A metal frame in a magnetic field | காந்தப்புலத்தில் உலோகச் சட்டம்
~ Crosses: the field is into the page. | குறுக்குக் கோடுகள்: புலம் தாளின் உள்நோக்கி.
A rectangular metal frame ABCD is in a uniform magnetic field into the page. The arm AB can slide to the right or to the left. | ABCD என்ற செவ்வக உலோகச் சட்டம், தாளின் உள்நோக்கிய சீரான காந்தப்புலத்தில் உள்ளது. AB என்ற புயம் வலது அல்லது இடதுபுறம் நகரும்.
# Arm AB moves to the right | புயம் AB வலப்புறம் நகர்தல்
~ Dots: the new field made by the induced current. | புள்ளிகள்: தூண்டப்பட்ட மின்னோட்டம் உருவாக்கும் புதிய புலம்.
The flux through the frame increases. A current is induced. | சட்டத்தின் வழியே காந்தப்பாயம் அதிகரிக்கிறது. மின்னோட்டம் தூண்டப்படுகிறது.
By Lenz’s law, it must oppose the increase. So it makes a field out of the page. | லென்ஸ் விதிப்படி அது அதிகரிப்பை எதிர்க்க வேண்டும். எனவே தாளிலிருந்து வெளிநோக்கிய புலத்தை உருவாக்கும்.
By the right hand thumb rule, the induced current is anti-clockwise. | வலக்கைப் பெருவிரல் விதிப்படி தூண்டப்பட்ட மின்னோட்டம் இடஞ்சுழியாக உள்ளது.
# Arm AB moves to the left | புயம் AB இடப்புறம் நகர்தல்
~ Red crosses: the new field, now into the page. | சிவப்புக் குறுக்குக் கோடுகள்: புதிய புலம், இப்போது உள்நோக்கி.
The flux through the frame decreases. The induced current opposes the decrease. So it makes a field into the page, along the given field. | சட்டத்தின் வழியே பாயம் குறைகிறது. தூண்டப்பட்ட மின்னோட்டம் குறைவை எதிர்க்கிறது. எனவே ஏற்கனவே உள்ள புலத்தின் திசையிலேயே, உள்நோக்கிய புலத்தை உருவாக்கும்.
Now the induced current is clockwise. | இப்போது தூண்டப்பட்ட மின்னோட்டம் வலஞ்சுழியாக உள்ளது.`,
d:function(d,f){var x1=90,y1=120,y2=350,X=370,i=f.i,j,k;if(i===2)X=370+90*d.p(3,1,0,2);if(i===3)X=460-130*d.p(4,1,0,2);
 if(i===0){d.a(1);d.blk(230,110,330,64,'cause: flux changes|காரணம்: பாயம் மாறுகிறது','O','lo').v(230,146,230,204,'K',5).blk(230,240,330,64,'induced current|தூண்டப்பட்ட மின்னோட்டம்','B','lb').a(1,1,2).path('M400,240 C510,240 510,110 408,110',R,5).hd(408,110,180,R,18).t(500,180,'opposes|எதிர்க்கும்',R,22);return}
 d.a(2);cross(d,60,60,9,6,60,72,'x');d.l([520,y1,x1,y1,x1,y2,520,y2],'K',5);d.r(x1,y1,X-x1,y2-y1,'rgba(29,78,216,.10)');d.l([X,y1-16,X,y2+16],O,9).m(X+4,y1-28,'A',O,27).m(X+4,y2+44,'B',O,27).m(x1-26,y2+16,'C').m(x1-26,y1+4,'D');
 if(i===2){d.a(3,1).v(X+12,235,X+80,235,O,6).m(X+60,214,r`\v{v}`,O,29);d.a(3,2);for(j=0;j<4;j++)for(k=0;k<2;k++)d.fld(140+j*70,190+k*90,'.',R,10);d.a(3,3).fl([X,y2,X,y1,x1,y1,x1,y2,X,y2],60,B).hd(230,y1,180,B,16).hd(230,y2,0,B,16).m(230,y1-20,'i',B,30)}
 if(i===3){d.a(4,1).v(X-12,235,X-80,235,O,6).m(X-60,214,r`\v{v}`,O,29).a(4,1,1.8);for(j=0;j<3;j++)for(k=0;k<2;k++)d.fld(130+j*62,190+k*90,'x',R,10);d.a(4,2).fl([X,y1,X,y2,x1,y2,x1,y1,X,y1],60,B).hd(210,y1,0,B,16).hd(210,y2,180,B,16).m(210,y1-20,'i',B,30)}}});

FM.q('u04-q3',{t:['Lenz’s law and conservation of energy','லென்ஸ் விதியும் ஆற்றல் மாறா விதியும்'],q:['Show that Lenz’s law is in accordance with the law of conservation of energy.','லென்ஸ் விதியானது ஆற்றல் மாறா விதியின் அடிப்படையில் உள்ளது எனக் காட்டுக.'],c:{},
s:r`# Lenz’s law | லென்ஸ் விதி
~ The coil pushes the magnet back. | சுருள் காந்தத்தை விலக்குகிறது.
When a magnet is moved towards or away from a coil, the induced current opposes this motion. | காந்தம் சுருளை நோக்கியோ விலகியோ நகரும்போது, தூண்டப்பட்ட மின்னோட்டம் அந்த இயக்கத்தை எதிர்க்கும்.
# Work is done against the opposing force | எதிர்ப்பு விசைக்கு எதிராக வேலை
So there is always a force that opposes the motion. To move the magnet, work has to be done against this force. | எனவே இயக்கத்தை எதிர்க்கும் விசை எப்போதும் உள்ளது. காந்தத்தை நகர்த்த இவ்விசைக்கு எதிராக வேலை செய்ய வேண்டும்.
# Work becomes electrical energy | வேலை மின் ஆற்றலாகிறது
~ Energy changes its form. It is not created. | ஆற்றல் ஒரு வடிவிலிருந்து மற்றொன்றாக மாறுகிறது; உருவாக்கப்படுவதில்லை.
This mechanical energy is converted into electrical energy, and then into Joule heat in the coil. Energy is converted from one form to another. | இந்த இயந்திர ஆற்றல் மின் ஆற்றலாகவும், பின்னர் சுருளில் ஜூல் வெப்பமாகவும் மாறுகிறது. ஆற்றல் ஒரு வடிவிலிருந்து மற்றொரு வடிவுக்கு மாறுகிறது.
# If Lenz’s law were wrong | லென்ஸ் விதி தவறு எனில்
~ This can never happen. | இது ஒருபோதும் நிகழாது.
Suppose the induced current helps the motion. Then a small push would make the magnet move faster and faster without any energy being given. | தூண்டப்பட்ட மின்னோட்டம் இயக்கத்துக்கு உதவுவதாகக் கொள்வோம். அப்போது ஒரு சிறு உந்துதலே போதும்; ஆற்றல் எதுவும் அளிக்காமலே காந்தம் மேலும் மேலும் வேகமாக நகரும்.
Kinetic energy and electrical energy would come from nothing. This violates the law of conservation of energy. | இயக்க ஆற்றலும் மின் ஆற்றலும் எதுவுமின்றி உருவாகும். இது ஆற்றல் மாறா விதிக்கு முரணானது.
So Lenz’s law is in accordance with the law of conservation of energy. | எனவே லென்ஸ் விதி ஆற்றல் மாறா விதிக்கு உட்பட்டது.`,
d:function(d,f){
 d.s(1,2,function(){var p=d.p(1,1,.6,4),x=490-100*p;d.a(1);sol(d,90,190,170,120,9);d.l([90,250,90,350,146,350],'K',3).l([260,250,260,350,206,350],'K',3).gal(176,350,32,p>0&&p<1?36:0);d.x('<g transform="translate('+x+' 190)">');d.mag(0,0,140,44,'NS');d.x('</g>');d.a(1,1).m(278,118,'N',R,34).m(70,118,'S',B,34).v(x+60,130,x-20,130,G,5,{full:1}).t(x+20,104,'motion|இயக்கம்',G,20);d.a(1,1,1.4).v(x-66,262,x+24,262,R,7,{full:1}).t(x-6,296,'force on magnet|காந்தம் மீதான விசை',R,19);d.a(2,1).t(400,400,'we must push|நாம் தள்ள வேண்டும்',G,22)});
 d.s(3,function(){d.a(3,1).blk(290,80,330,60,'work done by us|நாம் செய்யும் வேலை',G,'lg').v(290,114,290,170,'K',6).a(3,1,1).blk(290,206,330,60,'electrical energy|மின் ஆற்றல்',B,'lb').v(290,240,290,296,'K',6).a(3,1,2).blk(290,332,330,60,'heat in the coil|சுருளில் வெப்பம்',R,'lr')});
 d.s(4,function(){var u=(f.c*.55)%1,x=490-230*u*u;d.a(4);sol(d,60,200,150,120,8);d.x('<g transform="translate('+x+' 200)">');d.mag(0,0,120,40,'NS');d.x('</g>');d.v(x+70,146,x+30-60*u,146,R,6,{full:1}).t(400,104,'faster and faster?|மேலும் மேலும் வேகமாக?',R,22);d.a(4,2).l([230,290,350,410],R,12).l([350,290,230,410],R,12).t(290,452,'energy from nothing: impossible|எதுவுமின்றி ஆற்றல்: இயலாது',R,21)})}});

FM.q('u04-q4',{t:['Motional emf from Lorentz force','லாரன்ஸ் விசையிலிருந்து இயக்க மின்னியக்கு விசை'],q:['Obtain an expression for motional emf from Lorentz force.','லாரன்ஸ் விசையிலிருந்து இயக்க மின்னியக்கு விசைக்கான சமன்பாட்டைப் பெறுக.'],c:{'F_B':R,'F_E':G,E:P,ε:P},
s:r`# Magnetic force on the electrons | எலக்ட்ரான்கள் மீதான காந்த விசை
~ The rod moves to the right. The field is into the page. | தண்டு வலப்புறம் நகர்கிறது. புலம் தாளின் உள்நோக்கி உள்ளது.
A straight conducting rod AB of length $l$ moves with constant velocity $\v{v}$ to the right in a uniform magnetic field $\v{B}$ into the page. | $l$ நீளமுள்ள AB என்ற நேரான கடத்தும் தண்டு, தாளின் உள்நோக்கிய சீரான காந்தப்புலம் $\v{B}$ இல் $\v{v}$ என்ற மாறாத் திசைவேகத்தில் வலப்புறம் நகர்கிறது.
The free electrons in the rod also move with velocity $\v{v}$. So a Lorentz force acts on them from B to A. | தண்டில் உள்ள கட்டுறா எலக்ட்ரான்களும் $\v{v}$ உடன் நகர்கின்றன. எனவே அவற்றின் மீது B இலிருந்து A நோக்கி லாரன்ஸ் விசை செயல்படுகிறது.
= \v{F}_B = -e(\v{v} × \v{B}) #1
# Electric force builds up | மின்விசை உருவாதல்
Electrons collect at the end A. So A becomes negative and B becomes positive. An electric field $\v{E}$ is set up along BA. | எலக்ட்ரான்கள் A முனையில் குவிகின்றன. A எதிர்க்குறியும் B நேர்க்குறியும் பெறும். BA திசையில் மின்புலம் $\v{E}$ உருவாகிறது.
The Coulomb force on the electrons is along AB. | எலக்ட்ரான்கள் மீதான கூலூம் விசை AB திசையில் செயல்படும்.
= \v{F}_E = -e\v{E} #2
# At equilibrium | சமநிலையில்
~ The two forces are equal. Electrons stop collecting. | இரு விசைகளும் சமம். எலக்ட்ரான்கள் குவிவது நிற்கிறது.
= |\v{F}_B| = |\v{F}_E|
= evBsin90° = eE
= vB = E
# Motional emf | இயக்க மின்னியக்கு விசை
Potential difference between the two ends of the rod: | தண்டின் இரு முனைகளுக்கிடையே மின்னழுத்த வேறுபாடு:
= V = El = vBl
This is due to the Lorentz force on the free electrons. So the emf produced is | இது கட்டுறா எலக்ட்ரான்கள் மீதான லாரன்ஸ் விசையால் ஏற்படுகிறது. எனவே உருவாகும் மின்னியக்கு விசை
! ε = Blv
As it is produced by the motion of the rod, it is called motional emf. | இது தண்டின் இயக்கத்தால் உருவாவதால் இயக்க மின்னியக்கு விசை எனப்படும்.`,
d:function(d,f){var x=210+90*Math.min(1,d.p(1,1,.4,5)),y1=70,y2=400,i,q=d.p(2,1,.3,2);
 d.a(1);cross(d,50,50,9,6,60,74,'x');d.m(556,42,r`\v{B}`,P,29);d.r(x-13,y1,26,y2-y1,'lo',O,3,4).m(x-34,y1+18,'B',O,28).m(x-34,y2-4,'A',O,28).a(1,1).v(x+18,220,x+110,220,B,6).m(x+88,200,r`\v{v}`,B,31).dm(x+150,y1,x+150,y2,'l');
 for(i=0;i<6;i++){var y=100+i*52,z=280+i*20;d.a(1);d.q(x,y+(z-y)*q,'-',9)}
 d.a(1,3).v(x-62,235,x-62,320,R,6).m(x-98,300,r`\v{F}_B`,R,29);
 d.a(2,1).t(x+38,y1+22,'+',R,36).t(x+38,y2-4,'−',B,36).a(2,1,1.4).v(x+58,110,x+58,170,P,5).m(x+88,148,r`\v{E}`,P,28);
 d.a(2,3).v(x-62,205,x-62,120,G,6).m(x-98,150,r`\v{F}_E`,G,29);d.a(4,3).chip(290,452,'ε = Blv',P,140)}});

FM.q('u04-q5',{t:['Uses of Foucault (eddy) currents','ஃபோகால்ட் (சுழல்) மின்னோட்டத்தின் பயன்கள்'],q:['Give the uses of Foucault current.','ஃபோகால்ட் மின்னோட்டத்தின் பயன்களைத் தருக.'],c:{},
s:r`# What are eddy currents? | சுழல் மின்னோட்டம் என்றால் என்ன?
~ The currents go round like whirlpools in water. | நீர்ச்சுழல் போல மின்னோட்டம் சுழல்கிறது.
When the magnetic flux linked with a metal plate changes, currents are induced in it in closed circular paths. These are called eddy currents or Foucault currents. | உலோகத் தட்டுடன் தொடர்புடைய காந்தப்பாயம் மாறும்போது, அதில் வட்டப்பாதைகளில் மின்னோட்டங்கள் தூண்டப்படுகின்றன. இவை சுழல் மின்னோட்டங்கள் அல்லது ஃபோகால்ட் மின்னோட்டங்கள் எனப்படும்.
# Induction stove | மின்தூண்டல் அடுப்பு
~ The pan itself becomes hot. | பாத்திரமே சூடாகிறது.
A coil of insulated wire is below the cooking zone. When the stove is on, a high frequency alternating current in the coil gives a rapidly changing magnetic field. | சமையல் பகுதியின் கீழே காப்பிடப்பட்ட கம்பிச்சுருள் உள்ளது. அடுப்பு இயங்கும்போது சுருளில் பாயும் உயர் அதிர்வெண் மாறுதிசை மின்னோட்டம், வேகமாக மாறும் காந்தப்புலத்தை உருவாக்குகிறது.
It produces strong eddy currents in the pan. They heat the pan by Joule heating and the food is cooked. | இது பாத்திரத்தில் வலிமையான சுழல் மின்னோட்டங்களை உருவாக்குகிறது. ஜூல் வெப்பத்தால் பாத்திரம் சூடாகி உணவு சமைக்கப்படுகிறது.
# Eddy current brake | சுழல் மின்னோட்டத் தடுப்பி
It is used in high speed trains and roller coasters. Strong electromagnets are fixed just above the rails. | இது அதிவேக ரயில்களிலும் உருளும் வண்டிகளிலும் பயன்படுகிறது. வலிமையான மின்காந்தங்கள் தண்டவாளத்துக்குச் சற்று மேலே பொருத்தப்படுகின்றன.
When they are switched on, eddy currents are induced in the rails. They oppose the motion of the train and stop it. | அவை இயக்கப்படும்போது தண்டவாளத்தில் சுழல் மின்னோட்டங்கள் தூண்டப்பட்டு, ரயிலின் இயக்கத்தை எதிர்த்து அதை நிறுத்துகின்றன.
# Eddy current testing | சுழல் மின்னோட்டச் சோதனை
~ A crack changes the path of the eddy currents. | வெடிப்பு, சுழல் மின்னோட்டத்தின் பாதையை மாற்றும்.
It is used to find defects such as surface cracks and air bubbles in a specimen. A coil with alternating current is brought near the surface. | மாதிரியில் உள்ள மேற்பரப்பு வெடிப்பு, காற்றுக் குமிழ் போன்ற குறைபாடுகளைக் கண்டறிய இது பயன்படுகிறது. மாறுதிசை மின்னோட்டம் பாயும் சுருள் பரப்பின் அருகே கொண்டுவரப்படுகிறது.
A defect changes the eddy currents, and so changes the current in the coil. | குறைபாடு சுழல் மின்னோட்டத்தை மாற்றுவதால், சுருளின் மின்னோட்டமும் மாறுகிறது.
# Electromagnetic damping | மின்காந்தத் தடையுறுதல்
The coil of a galvanometer is wound on a soft iron cylinder. When it moves, eddy currents are produced in the cylinder. | கால்வனோமீட்டரின் சுருள் தேனிரும்பு உருளை மீது சுற்றப்பட்டுள்ளது. அது நகரும்போது உருளையில் சுழல் மின்னோட்டம் உருவாகிறது.
They oppose the motion, so the coil comes to rest at once and shows a steady deflection. | அது இயக்கத்தை எதிர்ப்பதால் சுருள் உடனடியாக ஓய்வுக்கு வந்து நிலையான விலகலைக் காட்டும்.`,
d:function(d,f){function eddy(x,y,c,s){[1,.68,.38].forEach(function(k,i){var t=f.c*3+i;d.path('M'+(x-60*k*s)+','+y+' a'+60*k*s+','+20*k*s+' 0 1 0 '+120*k*s+',0 a'+60*k*s+','+20*k*s+' 0 1 0 '+-120*k*s+',0',c,3).c(x+60*k*s*C(t),y+20*k*s*S(t),4.5,'W',c,2,1)})}
 d.s(1,function(){d.a(1).path('M80,330 L200,250 H520 L400,330 Z','K',3,{f:'#d9dee6'}).l([80,330,80,350,400,350,520,270,520,250],'K',3).t(300,390,'metal plate|உலோகத் தட்டு','K',22);var y=130+30*S(f.c*2.2),up=C(f.c*2.2)<0;d.mag(300,y,110,44,'NS',90);d.v(370,y+(up?30:-30),370,y+(up?-30:30),G,5,{full:1});d.a(1,1);eddy(300,292,R,1.3)});
 d.s(2,function(){d.a(2).r(60,310,460,28,'#33415c',null,0,6).t(110,366,'stove top|அடுப்பின் மேல்தளம்','M',17);d.a(2,1);for(var i=0;i<4;i++)d.path('M'+(170+i*30)+',400 a'+(120-i*30)+','+(30-i*7)+' 0 1 0 '+(240-i*60)+',0 a'+(120-i*30)+','+(30-i*7)+' 0 1 0 '+-(240-i*60)+',0','cu',4);d.t(470,424,'coil|சுருள்',O,20);d.a(2,1,1.2);[-60,-20,20,60].forEach(function(k){d.v(290+k,396,290+k*1.1,328,P,3.4)});
  d.a(2).path('M170,180 V292 q0,16 16,16 H394 q16,0 16,-16 V180','K',4,{f:'#dfe4ec'}).l([410,210,500,196],'K',12).t(290,220,'pan|பாத்திரம்','K',20);d.a(2,2);eddy(290,276,R,1.35);[220,270,320,370].forEach(function(x,j){var w=(f.c*40+j*23)%70;d.path('M'+x+','+(160-w)+' q8,-10 0,-20 q-8,-10 0,-20','#e07a5f',3.4,{op:1-w/80})})});
 d.s(3,function(){var q=d.p(3,2,0,3),sp=1-q,x=60+150*(1-Math.pow(1-q,2));d.a(3).l([20,370,560,370],'K',8);for(var i=0;i<11;i++)d.l([30+i*50,384,60+i*50,384],'#8a5a2b',9);d.r(x,170,290,130,'lb',B,3.4,14);[0,1,2].forEach(function(k){d.r(x+26+k*88,196,62,44,'#fff',B,2.6,4)});d.c(x+52,326,26,'#dfe4ec','K',4).c(x+238,326,26,'#dfe4ec','K',4).r(x+112,302,66,40,'lr',R,3,4).t(x+145,330,'N',R,24);if(sp>.05)d.v(x+300,230,x+306+66*sp,230,G,6,{full:1});d.a(3,2);eddy(x+145,372,R,.9);d.v(x+186,130,x+96,130,R,7).t(x+146,104,'brake force|தடுப்பு விசை',R,21)});
 d.s(4,function(){var x=170+190*(.5-.5*C(f.c*.8)),cr=Math.abs(x-330)<34;d.a(4).r(60,310,460,70,'#d9dee6','K',3,3).l([326,310,334,336,328,362],R,4).t(400,410,'crack|வெடிப்பு',R,20).t(170,410,'specimen|மாதிரி','K',20);sol(d,x-34,220,68,90,6);d.l([x-34,175,x-34,110,x-22,110],'K',3).l([x+34,175,x+34,110,x+22,110],'K',3).ac(x,110,21);d.a(4,1);if(cr)d.path('M'+(x-40)+',330 q40,-16 52,-2 M'+(x+12)+',342 q30,4 34,-10',R,3);else eddy(x,332,R,.75);d.a(4,2).t(290,46,cr?'current in the coil changes|சுருளின் மின்னோட்டம் மாறுகிறது':'steady|நிலையானது',cr?R:G,22)});
 d.s(5,function(){var e=Math.exp(-(f.c%5)*1.7),a=38*(1-e*C((f.c%5)*9));d.a(5).c(290,270,110,'#cfd6e0','K',3.4).t(290,410,'soft iron cylinder|தேனிரும்பு உருளை','K',20);d.a(5,1);eddy(290,240,R,1.05);eddy(290,310,R,1.05);d.a(5);d.x('<g transform="rotate('+(a-20)+' 290 270)">').l([172,270,408,270],'cu',9).l([290,270,290,90],'K',4).x('</g>');d.path('M190,96 A200,200 0 0 1 390,96','K',3)})}});

FM.q('u04-q6',{t:['Self-inductance','தன் மின்தூண்டல் எண்'],q:['Define self-inductance of a coil in terms of (i) magnetic flux and (ii) induced emf.','ஒரு கம்பிச்சுருளின் தன் மின்தூண்டல் எண்ணை (i) காந்தப்பாயம் மற்றும் (ii) தூண்டப்பட்ட மின்னியக்கு விசை ஆகியவற்றின் படி வரையறு.'],c:{i:B,L:P,ε:R},
s:r`# Self-induction | தன் மின்தூண்டல்
~ The field of the coil passes through the coil itself. | சுருளின் காந்தப்புலம் அதே சுருளின் வழியே செல்கிறது.
A current in a coil produces a magnetic field around it. So the flux of this field is linked with the coil itself. | சுருளில் பாயும் மின்னோட்டம் அதனைச் சுற்றிக் காந்தப்புலத்தை உருவாக்கும். இப்புலத்தின் பாயம் அதே சுருளுடன் தொடர்பு கொண்டிருக்கும்.
If the current is changed, the flux changes and an emf is induced in the same coil. This is self-induction. | மின்னோட்டம் மாறினால் பாயம் மாறி, அதே சுருளில் மின்னியக்கு விசை தூண்டப்படும். இது தன் மின்தூண்டல்.
# (i) In terms of magnetic flux | (i) காந்தப்பாயத்தின் படி
$Φ_B$ is the flux linked with each turn. The coil has $N$ turns. The total flux linked is directly proportional to the current. | $Φ_B$ என்பது ஒவ்வொரு சுற்றுடனும் தொடர்புடைய பாயம். சுருளில் $N$ சுற்றுகள் உள்ளன. மொத்தப் பாயத்தொடர்பு மின்னோட்டத்துக்கு நேர்த்தகவில் இருக்கும்.
= NΦ_B ∝ i ⇒ NΦ_B = Li
! L = ⟨NΦ_B¦i⟩
If $i$ = 1 A, then $L$ = $NΦ_B$. | $i$ = 1 A எனில் $L$ = $NΦ_B$.
Self-inductance of a coil is the flux linkage of the coil when 1 A current flows through it. | சுருளின் வழியே 1 A மின்னோட்டம் பாயும்போது அதில் ஏற்படும் பாயத்தொடர்பே அதன் தன் மின்தூண்டல் எண் ஆகும்.
# (ii) In terms of induced emf | (ii) தூண்டப்பட்ட மின்னியக்கு விசையின் படி
~ The emf always opposes the change in current. | மின்னியக்கு விசை எப்போதும் மின்னோட்ட மாற்றத்தை எதிர்க்கும்.
From Faraday’s law, | பாரடே விதிப்படி,
= ε = -⟨d(NΦ_B)¦dt⟩ = -⟨d(Li)¦dt⟩ = -L⟨di¦dt⟩
! L = ⟨-ε¦di/dt⟩
If $⟨di¦dt⟩$ = 1 A s⁻¹, then $L$ = $-ε$. | $⟨di¦dt⟩$ = 1 A s⁻¹ எனில் $L$ = $-ε$.
Self-inductance of a coil is the opposing emf induced in it when the rate of change of current through it is 1 A s⁻¹. | சுருளில் மின்னோட்டம் மாறும் வீதம் 1 A s⁻¹ ஆக இருக்கும்போது அதில் தூண்டப்படும் எதிர் மின்னியக்கு விசையே அதன் தன் மின்தூண்டல் எண் ஆகும்.
# Unit | அலகு
Inductance is a scalar. Its unit is henry (H). | மின்தூண்டல் எண் ஒரு ஸ்கேலர். இதன் அலகு ஹென்றி (H).
= 1 "H" = 1 "Wb A⁻¹" = 1 "V s A⁻¹"`,
d:function(d,f){var k=f.i===2?.5+.5*S(f.c*1.4):1;d.a(1);sol(d,190,170,200,110,11);d.l([190,225,190,390,262,390],'K',3.2).l([390,225,390,390,372,390],'K',3.2).ce(274,390,180).l([286,390,300,390],'K',3.2).zz(300,390,372,390,O).v(312,414,362,366,O,3);
 d.a(1,1);[[70,0],[104,1],[140,2]].forEach(function(q){[1,-1].forEach(function(s){d.path('M176,'+(170+s*20)+' C'+(110-q[1]*24)+','+(170+s*q[0])+' '+(470+q[1]*24)+','+(170+s*q[0])+' 404,'+(170+s*20),P,1.4+2*k,{op:.35+.6*k}).hd(290,170+s*(q[0]*.75+5),180,P,9)})});[-14,0,14].forEach(function(y){d.l([120,170+y,460,170+y],P,1.4+2*k,{op:.35+.6*k}).hd(450,170+y,0,P,9)});
 d.a(1,1).fl([190,390,190,225],30+40*k,B).fl([390,225,390,390],30+40*k,B).m(160,320,'i',B,31).v(160,360,160,334,B,4,{full:1});
 d.a(2,1).z(3).m(500,100,'NΦ_B',P,30);d.a(3,1).v(340,276,240,276,R,6).m(372,286,'ε',R,32).t(290,312,'opposes the change|மாற்றத்தை எதிர்க்கும்',R,19)}});

FM.q('u04-q7',{t:['Self-inductance of a long solenoid','நீண்ட வரிச்சுருளின் தன் மின்தூண்டல் எண்'],q:['Assuming that the length of the solenoid is large when compared to its diameter, find the equation for its inductance.','வரிச்சுருளின் நீளமானது அதன் விட்டத்தை விடப் பெரியது எனக் கருதி, அதன் மின்தூண்டல் எண்ணிற்கான சமன்பாட்டைத் தருவி.'],c:{i:B,B:P,L:G},
s:r`# Field inside the solenoid | வரிச்சுருளின் உள்ளே காந்தப்புலம்
~ $n$ is the number of turns in unit length. | $n$ என்பது ஓரலகு நீளத்தில் உள்ள சுற்றுகளின் எண்ணிக்கை.
A long solenoid has length $l$ and area of cross section $A$. It has $n$ turns per unit length and carries a current $i$. | நீண்ட வரிச்சுருளின் நீளம் $l$, குறுக்குவெட்டுப் பரப்பு $A$. ஓரலகு நீளத்தில் $n$ சுற்றுகள் உள்ளன. மின்னோட்டம் $i$ பாய்கிறது.
The magnetic field inside is almost uniform and along the axis: | உள்ளே காந்தப்புலம் சீரானது; அச்சின் திசையில் உள்ளது:
= B = μ_0ni
# Flux linked with one turn | ஒரு சுற்றுடன் தொடர்புடைய பாயம்
= Φ_B = ∫\I{A}{} \v{B} . d\v{A} = BAcosθ = BA "(θ = 0°)"
= Φ_B = (μ_0ni)A #1
# Total flux linkage | மொத்தப் பாயத்தொடர்பு
Total number of turns: $N$ = $nl$. | மொத்தச் சுற்றுகளின் எண்ணிக்கை: $N$ = $nl$.
= NΦ_B = (nl)(μ_0ni)A
= NΦ_B = (μ_0n^2Al)i #2
# Inductance | மின்தூண்டல் எண்
We know that $NΦ_B$ = $Li$. Comparing with (2), | $NΦ_B$ = $Li$ என நமக்குத் தெரியும். (2) உடன் ஒப்பிட,
! L = μ_0n^2Al
So the inductance depends on the geometry of the solenoid (turn density $n$, area $A$, length $l$) and the medium inside it. | எனவே மின்தூண்டல் எண், வரிச்சுருளின் வடிவத்தையும் (சுற்று அடர்த்தி $n$, பரப்பு $A$, நீளம் $l$) அதன் உள்ளே உள்ள ஊடகத்தையும் பொருத்தது.
If the solenoid is filled with a medium of relative permeability $μ_r$, | $μ_r$ ஒப்புமை உட்புகுதிறன் கொண்ட ஊடகத்தால் நிரப்பப்பட்டால்,
= L = μn^2Al = μ_0μ_rn^2Al`,
d:function(d,f){d.a(1).path('M74,145 a14,55 0 0 0 0,110 a14,55 0 0 0 0,-110 Z','K',2.6,{f:'lk'}).m(74,210,'A','K',26);sol(d,140,200,320,110,17,null,function(){d.a(1,2);[-28,0,28].forEach(function(y){d.l([110,200+y,510,200+y],P,3).hd(500,200+y,0,P,12)});d.a(1)});
 if(f.i===3)d.a(4,4).r(140,152,320,96,'rgba(10,112,80,.25)');d.a(1,2).m(536,210,r`\v{B}`,P,31);d.a(1,1).dm(140,300,460,300,'l').l([140,255,140,380],'K',3.2).l([460,255,460,380],'K',3.2).fl([140,380,140,255],46,B).fl([460,255,460,380],46,B).m(112,360,'i',B,31);
 d.a(3,1).hl([140,132,460,132],3,1,4,0,'Y',12).t(300,106,'N = nl turns|N = nl சுற்றுகள்',O,23);if(f.i===1)d.hl([300,140,300,260],2,1,3,0,'Y',22);d.a(4,2).chip(290,440,'L = μ_0n^2Al',G,190)}});

FM.q('u04-q8',{t:['Energy stored in an inductor','மின்தூண்டியில் சேமிக்கப்படும் ஆற்றல்'],q:['An inductor of inductance L carries an electric current i. How much energy is stored while establishing the current in it?','மின்தூண்டல் எண் L கொண்ட ஒரு மின்தூண்டி i என்ற மின்னோட்டத்தைக் கொண்டுள்ளது. அதில் மின்னோட்டத்தை நிறுவச் சேமிக்கப்பட்ட ஆற்றல் யாது?'],c:{i:B,L:G,ε:R},
s:r`# Why work is needed | வேலை ஏன் தேவை
~ The induced emf opposes the growing current. | தூண்டப்பட்ட மின்னியக்கு விசை, வளரும் மின்னோட்டத்தை எதிர்க்கிறது.
When a current is established in the circuit, the inductance opposes the growth of the current. | சுற்றில் மின்னோட்டத்தைச் செலுத்தும்போது, மின்தூண்டல் அதன் அதிகரிப்பை எதிர்க்கிறது.
So work is done against this opposition. This work is stored as magnetic potential energy. | இந்த எதிர்ப்புக்கு எதிராக வேலை செய்யப்படுகிறது. இவ்வேலை காந்த நிலையாற்றலாகச் சேமிக்கப்படுகிறது.
Induced emf at any instant $t$: | எந்த ஒரு கணத்திலும் தூண்டப்பட்ட மின்னியக்கு விசை:
= ε = -L⟨di¦dt⟩ #1
# Small work dW | சிறு வேலை dW
Work done in moving a charge $dq$ in a time $dt$ against the opposition: | எதிர்ப்புக்கு எதிராக $dt$ நேரத்தில் $dq$ மின்னூட்டத்தை நகர்த்தச் செய்யப்படும் வேலை:
= dW = -εdq = -εi dt "(dq = i dt)"
Put the value of $ε$: | $ε$ இன் மதிப்பைப் பிரதியிட,
= dW = -\p{-L⟨di¦~{dt}⟩}i ~{dt} = Li di
# Total work | மொத்த வேலை
~ The shaded area is the energy stored. | நிழலிட்ட பரப்பு சேமிக்கப்பட்ட ஆற்றல்.
= W = ∫\I{0}{i} Li di = L\b{⟨i^2¦2⟩}\I{0}{i}
! U_B = ⟨1¦2⟩Li^2
# Energy density | ஆற்றல் அடர்த்தி
It is the energy stored per unit volume inside the solenoid. Volume = $Al$ and $L$ = $μ_0n^2Al$. | இது வரிச்சுருளின் உள்ளே ஓரலகு பருமனில் சேமிக்கப்பட்ட ஆற்றல். பருமன் = $Al$; $L$ = $μ_0n^2Al$.
= u_B = ⟨U_B¦Al⟩ = ⟨Li^2¦2Al⟩ = ⟨μ_0n^2i^2¦2⟩
Since $B$ = $μ_0ni$, | $B$ = $μ_0ni$ என்பதால்,
! u_B = ⟨B^2¦2μ_0⟩`,
d:function(d,f){
 d.s(1,2,function(){var g=.25+.75*((f.c*.3)%1);d.a(1);sol(d,190,150,200,100,11,null,function(){[-24,0,24].forEach(function(y){d.l([130,150+y,450,150+y],P,1.5+3*g,{op:.3+.7*g})})});d.m(290,80,'L',G,30).l([190,200,190,360,268,360],'K',3.2).l([390,200,390,360,312,360],'K',3.2).l([268,360,283,360],'K',3.2).l([297,360,312,360],'K',3.2).ce(290,360,180).fl([283,360,190,360,190,200],60,B).fl([390,200,390,360,297,360],60,B).m(160,300,'i',B,32);d.v(160,345,160,345-26,B,3+5*g,{full:1});d.a(1,1).v(340,236,240,236,R,6).m(290,272,'ε = -L di/dt',R,24)});
 d.s(3,function(){d.a(3).ax(90,390,420,330,'i','Li');d.a(3,2);d.x('<path d="M90,390 L440,140 V390 Z" fill="#dcf3e8" opacity="'+.95*d.g+'"/>');d.a(3,1,.2,1.6).l([90,390,440,140],G,5);d.a(3,2).l([440,390,440,140,90,140],'M',2,{d:1}).m(340,330,'½ Li^2',G,34);d.a(3,1,1).r(250,276,14,114,B).m(258,424,'di',B,25)});
 d.s(4,function(){d.a(4);sol(d,130,210,320,130,15,null,function(){d.x('<rect x="126" y="150" width="328" height="120" fill="#7c3aed" opacity=".16"/>');[-36,-12,12,36].forEach(function(y){d.l([90,210+y,500,210+y],P,3).hd(494,210+y,0,P,11)})});d.m(530,220,r`\v{B}`,P,31).dm(130,316,450,316,'l').m(68,140,'A','K',27);d.a(4,1,.6).r(264,184,52,52,'ly',O,3.4,4).m(290,219,'u_B',O,27);d.a(4,1).t(290,370,'volume = Al|பருமன் = Al','K',22)})}});

FM.q('u04-q9',{t:['Mutual inductance: M₁₂ = M₂₁','பரிமாற்று மின்தூண்டல் எண்: M₁₂ = M₂₁'],q:['Show that the mutual inductance between a pair of coils is same (M₁₂ = M₂₁).','ஒரு சோடி கம்பிச்சுருள்கள் இடையே உள்ள பரிமாற்று மின்தூண்டல் எண் சமமாகும் என்பதைக் காட்டுக (M₁₂ = M₂₁).'],c:{'i_1':B,'i_2':R,'B_1':B,'B_2':R},
s:r`# Two co-axial solenoids | இரு பொதுஅச்சு வரிச்சுருள்கள்
~ Solenoid 2 is inside solenoid 1. | வரிச்சுருள் 2 ஆனது வரிச்சுருள் 1 இன் உள்ளே உள்ளது.
Two long co-axial solenoids have the same length $l$. Their areas are $A_1$ and $A_2$ ($A_1$ > $A_2$). Their turn densities are $n_1$ and $n_2$. | இரு நீண்ட பொதுஅச்சு வரிச்சுருள்களின் நீளம் $l$. பரப்புகள் $A_1$, $A_2$ ($A_1$ > $A_2$). சுற்று அடர்த்திகள் $n_1$, $n_2$.
# Current in solenoid 1 | வரிச்சுருள் 1 இல் மின்னோட்டம்
The current $i_1$ in solenoid 1 gives a field inside it: | வரிச்சுருள் 1 இல் பாயும் $i_1$ உருவாக்கும் காந்தப்புலம்:
= B_1 = μ_0n_1i_1
Flux linked with each turn of solenoid 2: | வரிச்சுருள் 2 இன் ஒவ்வொரு சுற்றுடனும் தொடர்புடைய பாயம்:
= Φ_{21} = B_1A_2 = (μ_0n_1i_1)A_2
Solenoid 2 has $N_2$ = $n_2l$ turns. Total flux linkage: | வரிச்சுருள் 2 இன் சுற்றுகள் $N_2$ = $n_2l$. மொத்தப் பாயத்தொடர்பு:
= N_2Φ_{21} = (n_2l)(μ_0n_1i_1)A_2 = (μ_0n_1n_2A_2l)i_1
But $N_2Φ_{21}$ = $M_{21}i_1$. So | ஆனால் $N_2Φ_{21}$ = $M_{21}i_1$. எனவே
= M_{21} = μ_0n_1n_2A_2l #1
# Current in solenoid 2 | வரிச்சுருள் 2 இல் மின்னோட்டம்
~ Outside solenoid 2, its field is almost zero. So the effective area is $A_2$. | வரிச்சுருள் 2 இன் வெளியே புலம் சுழி. எனவே விளைவுறு பரப்பு $A_2$.
The current $i_2$ in solenoid 2 gives a field inside it: | வரிச்சுருள் 2 இல் பாயும் $i_2$ உருவாக்கும் காந்தப்புலம்:
= B_2 = μ_0n_2i_2
The field $B_2$ is only within the area $A_2$. Flux linked with each turn of solenoid 1: | $B_2$ புலம் $A_2$ பரப்பினுள் மட்டுமே உள்ளது. வரிச்சுருள் 1 இன் ஒவ்வொரு சுற்றுடனும் தொடர்புடைய பாயம்:
= Φ_{12} = B_2A_2 = (μ_0n_2i_2)A_2
= N_1Φ_{12} = (n_1l)(μ_0n_2i_2)A_2 = (μ_0n_1n_2A_2l)i_2
But $N_1Φ_{12}$ = $M_{12}i_2$. So | ஆனால் $N_1Φ_{12}$ = $M_{12}i_2$. எனவே
= M_{12} = μ_0n_1n_2A_2l #2
# Result | முடிவு
From (1) and (2), | (1), (2) இலிருந்து,
! M_{12} = M_{21} = M
In general, for two long co-axial solenoids, | பொதுவாக, இரு நீண்ட பொதுஅச்சு வரிச்சுருள்களுக்கு,
= M = μ_0n_1n_2A_2l
With a medium of relative permeability $μ_r$ inside: | $μ_r$ ஒப்புமை உட்புகுதிறன் கொண்ட ஊடகம் உள்ளே இருந்தால்:
= M = μ_0μ_rn_1n_2A_2l`,
d:function(d,f){var on1=f.i===1,on2=f.i===2,y=210;d.a(1);sol(d,130,y,330,190,14,on2?'#8fa8d8':B,function(){if(on1){d.a(2,1);[-72,-44,-16,16,44,72].forEach(function(q){d.l([100,y+q,490,y+q],B,2.6).hd(486,y+q,0,B,11)});d.a(1)}
  sol(d,130,y,330,96,20,on1?'#e9a9a3':R,function(){if(on2){d.a(3,1);[-28,0,28].forEach(function(q){d.l([100,y+q,490,y+q],R,2.8).hd(486,y+q,0,R,11)});d.a(1)}})});
 d.path('M74,'+(y-95)+' a16,95 0 0 0 0,190 a16,95 0 0 0 0,-190 Z',B,2.6,{f:'lb'}).path('M74,'+(y-48)+' a11,48 0 0 0 0,96 a11,48 0 0 0 0,-96 Z',R,2.6,{f:'lr'}).m(34,y-70,'A_1',B,25).m(38,y+8,'A_2',R,22);
 d.a(1,1).t(200,64,'solenoid 1|வரிச்சுருள் 1',B,20).t(410,64,'solenoid 2|வரிச்சுருள் 2',R,20).dm(130,346,460,346,'l');
 if(on1)d.a(2,1).m(530,y-60,'B_1',B,29).m(290,410,'i_1 → B_1 → Φ_{21}',B,29);if(on2)d.a(3,1).m(530,y+8,'B_2',R,29).m(290,410,'i_2 → B_2 → Φ_{12}',R,29);
 d.a(4,2).chip(290,420,'M_{12} = M_{21}',G,170)}});

FM.q('u04-q10',{t:['Emf by changing the area of the coil','சுருளின் பரப்பை மாற்றி மின்னியக்கு விசையைத் தூண்டுதல்'],q:['How will you induce an emf by changing the area enclosed by the coil?','ஒரு சுருள் உள்ளடக்கிய பரப்பை மாற்றுவதன் மூலம், ஒரு மின்னியக்கு விசையை எவ்வாறு தூண்டலாம்?'],c:{ε:R,v:G},
s:r`# A frame with a sliding rod | நகரும் தண்டு கொண்ட சட்டம்
~ The field is into the page. The rod AB moves to the left. | புலம் தாளின் உள்நோக்கி. தண்டு AB இடப்புறம் நகர்கிறது.
A conducting rod AB of length $l$ moves to the left with velocity $v$ on a rectangular metal frame. The whole arrangement is in a uniform magnetic field $\v{B}$ perpendicular to the plane, into the page. | $l$ நீளமுள்ள கடத்தும் தண்டு AB, செவ்வக உலோகச் சட்டத்தின் மீது $v$ திசைவேகத்தில் இடப்புறம் நகர்கிறது. முழு அமைப்பும் தளத்துக்குச் செங்குத்தான, தாளின் உள்நோக்கிய சீரான காந்தப்புலம் $\v{B}$ இல் உள்ளது.
As the rod moves from AB to DC in a time $dt$, the area enclosed by the frame decreases. So the flux decreases. | தண்டு $dt$ நேரத்தில் AB இலிருந்து DC க்கு நகரும்போது சட்டம் உள்ளடக்கிய பரப்பு குறைகிறது. எனவே காந்தப்பாயமும் குறைகிறது.
# Change in flux | பாய மாற்றம்
~ Shaded area = $l$ × $vdt$ | நிழலிட்ட பரப்பு = $l$ × $vdt$
Change in flux in time $dt$ = $B$ × change in area | $dt$ நேரத்தில் பாய மாற்றம் = $B$ × பரப்பு மாற்றம்
= dΦ_B = B × "area|பரப்பு" "ABCD"
= dΦ_B = Bl(vdt)
= ⟨dΦ_B¦dt⟩ = Blv
# Induced emf | தூண்டப்பட்ட மின்னியக்கு விசை
The change in flux induces an emf in the frame. Its magnitude is | பாய மாற்றத்தால் சட்டத்தில் மின்னியக்கு விசை தூண்டப்படும். அதன் எண்மதிப்பு
= ε = ⟨dΦ_B¦dt⟩
! ε = Blv
This is called motional emf, because it is produced by the motion of the rod. | இது தண்டின் இயக்கத்தால் உருவாவதால் இயக்க மின்னியக்கு விசை எனப்படும்.
# Induced current | தூண்டப்பட்ட மின்னோட்டம்
~ By Fleming’s right hand rule, the current is clockwise. | பிளெமிங் வலக்கை விதிப்படி மின்னோட்டம் வலஞ்சுழியாகப் பாயும்.
If $R$ is the resistance of the loop, | சுற்றின் மின்தடை $R$ எனில்,
= i = ⟨ε¦R⟩ = ⟨Blv¦R⟩
The induced current is clockwise. | தூண்டப்பட்ட மின்னோட்டம் வலஞ்சுழியாகப் பாயும்.`,
d:function(d,f){var x1=80,y1=110,y2=340,x2=440,x=x2-110*d.p(1,2,.3,2.6);d.a(1);cross(d,50,56,9,5,62,74,'x');d.m(560,40,r`\v{B}`,P,29);d.l([540,y1,x1,y1,x1,y2,540,y2],'K',5);d.r(x1,y1,x-x1,y2-y1,'rgba(29,78,216,.10)');
 d.a(1,2).l([x2,y1,x2,y2],'M',3,{d:1});d.a(2,1).r(x,y1,x2-x,y2-y1,'rgba(245,181,46,.45)');d.a(1).l([x,y1-14,x,y2+14],O,10).m(x2+6,y1-26,'A','K',27).m(x2+6,y2+36,'B','K',27);d.a(1,2,1).m(330,y1-26,'D','K',27).m(330,y2+36,'C','K',27);
 d.a(1,1).v(x-12,225,x-94,225,G,7).m(x-56,203,'v',G,32).dm(500,y1,500,y2,'l');d.a(2,1).dm(330,y2+62,x2,y2+62,'vdt',O,0,-10);
 d.a(4,1).fl([x,y1,x,y2,x1,y2,x1,y1,x,y1],62,B).hd(200,y1,0,B,16).hd(200,y2,180,B,16).m(200,y1-20,'i',B,32);d.a(3,3).chip(210,440,'ε = Blv',R,140)}});
