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

FM.q('u04-q11',{t:['Emf by rotating the coil','சுருளைச் சுழற்றி மின்னியக்கு விசையைத் தூண்டுதல்'],q:['Show mathematically that the rotation of a coil in a magnetic field over one rotation induces an alternating emf of one cycle.','ஒரு காந்தப்புலத்தில் கம்பிச்சுருளின் ஒரு சுழற்சி, மாறுதிசை மின்னியக்கு விசையின் ஒரு சுற்றைத் தூண்டுகிறது என்பதைக் கணிதவியலாகக் காட்டுக.'],c:{ε:R,ω:G},
s:r`# Coil in a magnetic field | காந்தப்புலத்தில் சுருள்
~ This is the view from above. The dark bar is the coil. | இது மேலிருந்து பார்க்கும் தோற்றம். தடித்த கோடு சுருளைக் குறிக்கிறது.
A rectangular coil of $N$ turns and area $A$ is kept in a uniform magnetic field $\v{B}$. It rotates anti-clockwise with angular velocity $ω$. | $N$ சுற்றுகளும் $A$ பரப்பும் கொண்ட செவ்வகச் சுருள் சீரான காந்தப்புலம் $\v{B}$ இல் உள்ளது. அது $ω$ கோணத் திசைவேகத்தில் இடஞ்சுழியாகச் சுழல்கிறது.
At $t$ = 0, the plane of the coil is perpendicular to the field. The flux linked is maximum: $Φ_m$ = $BA$. | $t$ = 0 இல் சுருளின் தளம் புலத்துக்குச் செங்குத்து. தொடர்புடைய பாயம் பெருமம்: $Φ_m$ = $BA$.
# Flux after a time t | t நேரத்துக்குப் பின் பாயம்
~ Only $B$ cos $ωt$ passes through the coil. | $B$ cos $ωt$ மட்டுமே சுருளின் வழியே செல்லும்.
In a time $t$, the coil turns through an angle $θ$ = $ωt$. Only the component $B$ cos $ωt$ is perpendicular to the plane of the coil. | $t$ நேரத்தில் சுருள் $θ$ = $ωt$ கோணம் திரும்பும். $B$ cos $ωt$ என்ற கூறு மட்டுமே சுருளின் தளத்துக்குச் செங்குத்தாக இருக்கும்.
= NΦ_B = NBAcosθ = NBAcosωt #1
# Induced emf | தூண்டப்பட்ட மின்னியக்கு விசை
By Faraday’s law, | பாரடே விதிப்படி,
= ε = -⟨d¦dt⟩(NΦ_B) = -⟨d¦dt⟩(NBAcosωt)
= ε = -NBA(-sinωt)ω = NBAω sinωt
When $ωt$ = 90°, the emf is maximum: | $ωt$ = 90° எனில் மின்னியக்கு விசை பெருமம்:
= ε_m = NBAω
! ε = ε_m sinωt
# One rotation, one cycle | ஒரு சுழற்சி, ஒரு சுற்று
~ Watch the coil and the graph together. | சுருளையும் வரைபடத்தையும் சேர்த்துக் கவனிக்க.
The emf varies as a sine function of $ωt$. Such an emf is called sinusoidal or alternating emf. | மின்னியக்கு விசை $ωt$ இன் சைன் சார்பாக மாறுகிறது. இது சைன் வடிவ அல்லது மாறுதிசை மின்னியக்கு விசை எனப்படும்.
0°: 0; 90°: $+ε_m$; 180°: 0; 270°: $-ε_m$; 360°: 0. So one rotation gives one cycle of alternating emf. | 0°: 0; 90°: $+ε_m$; 180°: 0; 270°: $-ε_m$; 360°: 0. எனவே ஒரு சுழற்சி, மாறுதிசை மின்னியக்கு விசையின் ஒரு சுற்றைத் தருகிறது.`,
d:function(d,f){var last=f.i>=2,wt=f.i===0?0:f.i===1?.75*d.p(2,1,.4,1.6):(f.c*.9)%(2*PI),x=last?130:270,y=last?190:225,L=last?80:140,i;
 d.a(1);for(i=0;i<5;i++){var Y=y-L+20+i*(2*L-40)/4;d.l([x-L-30,Y,x+L+34,Y],'#b49be6',2.4).hd(x+L+20,Y,0,'#b49be6',11)}d.m(x+L+(last?14:56),y-L-10,r`\v{B}`,P,28);
 var a=wt;d.l([x-L*S(a),y-L*C(a),x+L*S(a),y+L*C(a)],'#33415c',12);d.v(x,y,x+(L-14)*C(a),y-(L-14)*S(a),G,5,{full:1}).c(x,y,7,'K').m(x+(L+8)*C(a),y-(L+8)*S(a)+(a<.2?-12:4),r`\h{n}`,G,26);
 if(!last){d.arc(x,y,L+22,96,130,O,4).hd(x+(L+22)*C(130*D),y-(L+22)*S(130*D),140,O,14).m(x-L*.62,y-L-12,'ω',G,30);d.a(2,1).l([x,y-L,x,y+L],'#33415c',5,{d:1,op:.5}).arc(x,y,50,0,wt/D,'K').m(x+84,y-14,'ωt','K',25);d.a(2,1,2).chip(290,440,'NΦ_B = NBA cosωt',B,240)}
 else{var X=function(u){return 300+u/(2*PI)*240},Yv=function(v){return 190-v*90};d.a(3).v(300,190,566,190,'K',2.6).v(300,320,300,66,'K',2.6).m(556,222,'ωt','K',22).m(326,70,'ε',R,28);d.cv(function(u){return S(u)},0,2*PI,X,Yv,'#e9b3ae',3).cv(function(u){return S(u)},0,Math.max(.02,wt),X,Yv,R,5).c(X(wt),Yv(S(wt)),8,R);
  [[90,'90°'],[180,'180°'],[270,'270°'],[360,'360°']].forEach(function(q){d.l([X(q[0]*D),184,X(q[0]*D),196],'K',2).m(X(q[0]*D)-2,q[0]===270||q[0]===360?172:218,q[1],'M',17)});d.m(276,106,'+ε_m',R,19).m(276,286,'-ε_m',R,19).chip(290,410,'ε = ε_m sinωt',R,200)}}});

/* generator seen from the end: stator with conductors, turning field magnet */
function stator(d,x,y,R0,R1,slots,rot){d.path('M'+(x-R0)+','+y+' a'+R0+','+R0+' 0 1 0 '+2*R0+',0 a'+R0+','+R0+' 0 1 0 '+-2*R0+',0 M'+(x-R1)+','+y+' a'+R1+','+R1+' 0 1 1 '+2*R1+',0 a'+R1+','+R1+' 0 1 1 '+-2*R1+',0','K',3,{f:'#cfd6e0'});slots.forEach(function(q){var a=q[0]*D,rr=R1+13;d.c(x+rr*C(a),y-rr*S(a),13,'W',q[2],3);if(q[1]==='x')d.x('<path d="M'+(x+rr*C(a)-6)+','+(y-rr*S(a)-6)+' l12,12 m0,-12 l-12,12" stroke="'+q[2]+'" stroke-width="3" opacity="'+d.op+'"/>');else if(q[1]==='.')d.c(x+rr*C(a),y-rr*S(a),5,q[2])});
 d.x('<g transform="translate('+x+' '+y+') rotate('+-rot+')">');var w=R1-6;var k=w*.76,g=w*.42,b=w*.2;d.path('M10,'+-b+' H'+k*.72+' L'+k+','+-g+' A'+w+','+w+' 0 0 1 '+k+','+g+' L'+k*.72+','+b+' H10 Z',R,2.6,{f:'lr'}).path('M-10,'+-b+' H'+-k*.72+' L'+-k+','+-g+' A'+w+','+w+' 0 0 0 '+-k+','+g+' L'+-k*.72+','+b+' H-10 Z',B,2.6,{f:'lb'}).c(0,0,w*.2,'#e9edf3','K',3,1).m(k*.88,9,'N',R,24).m(-k*.88,9,'S',B,24);d.x('</g>')}
FM.q('u04-q12',{t:['Construction of an AC generator','AC மின்னியற்றியின் அமைப்பு'],q:['Elaborate the standard construction details of AC generator.','AC மின்னியற்றியின் பொதுவான அமைப்பு விபரங்களை விவரி.'],c:{},
s:r`# Two main parts | இரு பெரும் பாகங்கள்
~ An AC generator converts mechanical energy into electrical energy. | AC மின்னியற்றி இயந்திர ஆற்றலை மின் ஆற்றலாக மாற்றும்.
An alternator has two major parts: stator and rotor. The stator is stationary. The rotor rotates inside the stator. | மின்னியற்றியில் நிலையி, சுழலி என இரு பெரும் பாகங்கள் உள்ளன. நிலையி நிலையானது. சுழலி அதன் உள்ளே சுழலும்.
In commercial alternators, the armature winding is on the stator and the field magnet is on the rotor. | வணிகரீதியிலான மின்னியற்றிகளில் சுருளிச் சுற்று நிலையியிலும், புலக்காந்தம் சுழலியிலும் இருக்கும்.
# Stator core | நிலையி உள்ளகம்
~ Slots are cut on the inner surface. | உட்புறமாக வரித்துளைகள் வெட்டப்பட்டுள்ளன.
The stator core is a hollow cylinder made of iron or steel alloy. | நிலையி உள்ளகம் இரும்பு அல்லது எஃகு உலோகக் கலவையால் ஆன உள்ளீடற்ற உருளை.
It is made of insulated thin sheets (laminations) to reduce eddy current loss. Slots are cut on the inner side to hold the armature windings. | சுழல் மின்னோட்ட இழப்பைக் குறைக்க, காப்பிடப்பட்ட மெல்லிய தகடுகளால் கட்டப்படுகிறது. சுருளிச் சுற்றுகளைப் பொருத்த உட்புறம் வரித்துளைகள் வெட்டப்பட்டுள்ளன.
# Armature winding | சுருளிச் சுற்று
The coils wound in the slots of the stator core are the armature windings. The emf is induced in them. | நிலையி உள்ளகத்தின் வரித்துளைகளில் அமைந்துள்ள கம்பிச்சுருள்கள் சுருளிச் சுற்றுகள் ஆகும். இவற்றில் மின்னியக்கு விசை தூண்டப்படுகிறது.
# Rotor | சுழலி
~ The rotor is an electromagnet that rotates. | சுழலி என்பது சுழலும் மின்காந்தம்.
The rotor has the magnetic field windings. A DC source magnetises the poles. | சுழலியில் காந்தப்புலக் கம்பிச்சுற்றுகள் உள்ளன. நேர்த்திசை மின்னோட்ட மூலம் துருவங்களைக் காந்தமாக்குகிறது.
The ends of the field windings are connected to a pair of slip rings fixed on the shaft. They rotate with the rotor. | புலச்சுற்றுகளின் முனைகள் தண்டுடன் இணைந்த ஒரு சோடி நழுவு வளையங்களுடன் இணைக்கப்பட்டுள்ளன. இவை சுழலியுடன் சேர்ந்து சுழலும்.
Two brushes slide over the slip rings and keep the connection between the DC source and the field windings. | நேர்த்திசை மின்னோட்ட மூலத்துக்கும் புலச்சுற்றுகளுக்கும் இடையே இணைப்பை ஏற்படுத்த, இரு தூரிகைகள் நழுவு வளையங்களின் மீது நழுவிச் செல்லும்.`,
d:function(d,f){var x=290,y=230,rot=f.i===0||f.i===3?f.c*50:90,on=f.i,i;
 d.a(1);if(on===1){for(i=4;i>0;i--)d.path('M'+(x-160+i*9)+','+(y-i*5)+' a160,160 0 1 0 320,0 a160,160 0 1 0 -320,0','#7f8ea5',2,{f:'#dfe4ec'});d.path('M130,230 a160,160 0 1 0 320,0 a160,160 0 1 0 -320,0 M170,230 a120,120 0 1 1 240,0 a120,120 0 1 1 -240,0','K',3.4,{f:'#cfd6e0'});for(i=0;i<12;i++)d.x('<rect x="-11" y="-140" width="22" height="24" fill="#fff" stroke="#14233b" stroke-width="2.6" transform="translate(290 230) rotate('+i*30+')"/>');d.a(2,1).t(290,238,'stator core|நிலையி உள்ளகம்','K',22).a(2,2).t(76,60,'slot|வரித்துளை',O,21).l([100,72,216,116],O,2.6).t(500,440,'thin sheets|மெல்லிய தகடுகள்','K',19).l([500,420,470,300],'M',2.4);return}
 var e=S(rot*D);stator(d,x,y,170,122,[[90,Math.abs(e)<.08?'':e>0?'.':'x',P],[270,Math.abs(e)<.08?'':e>0?'x':'.',P]],rot);
 d.a(1,1).t(76,70,'stator|நிலையி','K',22).l([104,78,160,130],'M',2.4);if(on<3)d.t(510,440,'rotor|சுழலி','K',22).l([490,422,340,250],'M',2.4);
 if(on===2){d.a(3,1).c(x,y-135,24,'none','Y',7).c(x,y+135,24,'none','Y',7).t(470,50,'armature winding|சுருளிச் சுற்று',P,20).l([420,62,318,92],P,2.6)}
 if(on===3){d.a(4,1).t(90,440,'field magnet|புலக்காந்தம்',R,20).l([110,420,250,262],R,2.4);d.a(4,2).c(x,y,36,'none',O,5).c(x,y,48,'none',O,5).t(480,440,'slip rings|நழுவு வளையங்கள்',O,20).l([450,420,328,262],O,2.4);d.a(4,3).r(x-7,y-68,14,22,G,'K',1.6,2).r(x-7,y+46,14,22,G,'K',1.6,2).t(490,60,'brushes|தூரிகைகள்',G,20).l([460,72,302,172],G,2.4)}}});

FM.q('u04-q13',{t:['Single-phase AC generator','ஒரு–கட்ட AC மின்னியற்றி'],q:['Explain the working of a single-phase AC generator with necessary diagram.','தேவையான படத்துடன் ஒரு–கட்ட AC மின்னியற்றியின் செயல்பாட்டை விளக்குக.'],c:{ε:R},
s:r`# The arrangement | அமைப்பு
~ P and S are the two sides of the loop PQRS, seen from the end. | P, S ஆகியவை PQRS சுற்றின் இரு பக்கங்கள் (முனையிலிருந்து பார்க்கும்போது).
In a single-phase AC generator, the armature conductors are connected in series to form a single circuit. | ஒரு–கட்ட மின்னியற்றியில் சுருளிக் கடத்திகள் தொடரிணைப்பில் ஒரே சுற்றாக உள்ளன.
A stationary rectangular loop PQRS is mounted on the stator. The field magnet rotates inside the stator. | PQRS என்ற நிலையான செவ்வகச் சுற்று நிலையியில் பொருத்தப்பட்டுள்ளது. புலக்காந்தம் நிலையியின் உள்ளே சுழல்கிறது.
# Initial position (0°) | தொடக்க நிலை (0°)
The field is perpendicular to the plane of PQRS. The induced emf is zero. It is the point O in the graph. | காந்தப்புலம் PQRS தளத்துக்குச் செங்குத்து. தூண்டப்பட்ட மின்னியக்கு விசை சுழி. வரைபடத்தில் இது O.
# After 90° | 90° சுழன்ற பின்
The field is parallel to PQRS. The emfs in PQ and RS are maximum and they add up. The current flows along PQRS (point A). | காந்தப்புலம் PQRS க்கு இணை. PQ, RS இல் தூண்டப்படும் மின்னியக்கு விசைகள் பெருமம்; அவை கூடும். மின்னோட்டம் PQRS வழியே பாயும் (புள்ளி A).
# After 180° | 180° சுழன்ற பின்
The field is again perpendicular to PQRS. The emf is zero (point B). | காந்தப்புலம் மீண்டும் PQRS க்குச் செங்குத்து. மின்னியக்கு விசை சுழி (புள்ளி B).
# After 270° | 270° சுழன்ற பின்
The emf is maximum again, but in the opposite direction. The current flows along SRQP (point C). | மின்னியக்கு விசை மீண்டும் பெருமம்; ஆனால் எதிர்த்திசையில். மின்னோட்டம் SRQP வழியே பாயும் (புள்ளி C).
# After 360° | 360° சுழன்ற பின்
The emf is zero again (point D). One rotation of the field magnet gives one cycle of the emf. | மின்னியக்கு விசை மீண்டும் சுழி (புள்ளி D). புலக்காந்தத்தின் ஒரு சுழற்சி மின்னியக்கு விசையின் ஒரு சுற்றைத் தருகிறது.
! ε = ε_m sinωt
The frequency of the induced emf depends on the speed at which the field magnet rotates. | தூண்டப்பட்ட மின்னியக்கு விசையின் அதிர்வெண், புலக்காந்தம் சுழலும் வேகத்தைப் பொருத்தது.`,
d:function(d,f){var i=f.i,ang=i<2?0:i===2?90*d.p(3,0,.3,2):i===3?90+90*d.p(4,0,.3,2):i===4?180+90*d.p(5,0,.3,2):270+90*d.p(6,0,.3,2);var e=S(ang*D);
 /* P is on top: magnet turns clockwise; at 90 degrees N is under P, so the emf in P is out of the page side Q */
 stator(d,150,160,126,90,[[90,Math.abs(e)<.08?'':e>0?'x':'.',P],[270,Math.abs(e)<.08?'':e>0?'.':'x',P]],180-ang);d.a(1).m(150,26,'P',P,24).m(150,312,'S',P,24);
 var X=function(u){return 335+u/360*215},Y=function(v){return 160-v*90};d.a(1).v(335,160,570,160,'K',2.6).v(335,280,335,36,'K',2.6).m(560,192,'ωt','K',22).m(312,56,'ε',R,28).cv(function(u){return S(u*D)},0,360,X,Y,'#ecc0bc',3).cv(function(u){return S(u*D)},0,Math.max(1,ang),X,Y,R,5).c(X(ang),Y(S(ang*D)),8,R);
 [[2,0,'O',-16,26],[3,90,'A',0,-14],[4,180,'B',14,-12],[5,270,'C',0,34],[6,360,'D',0,-14]].forEach(function(q){d.a(q[0],1).m(X(q[1])+q[3],Y(S(q[1]*D))+q[4],q[2],B,23)});d.a(1).m(X(90),182,'90°','M',15).m(X(180)-20,182,'180°','M',15).m(X(270),148,'270°','M',15);
 d.a(1,2).l([60,360,240,360,240,440,60,440],P,4).l([60,360,60,376],P,4).l([60,424,60,440],P,4).c(60,380,5,'W',P,3).c(60,420,5,'W',P,3).m(40,362,'P',P,21).m(260,362,'Q',P,21).m(260,452,'R',P,21).m(40,452,'S',P,21);
 if(i>1&&Math.abs(e)>.15){d.fl(e>0?[60,360,240,360,240,440,60,440]:[60,440,240,440,240,360,60,360],70*Math.abs(e),R).t(430,410,e>0?'current: PQRS|மின்னோட்டம்: PQRS':'current: SRQP|மின்னோட்டம்: SRQP',R,22)}else if(i>0)d.t(430,410,'emf = 0|மின்னியக்கு விசை = 0','M',22);d.chip(430,340,Math.round(ang)+'°','K',100)}});

FM.q('u04-q14',{t:['Three-phase AC generator','மூன்று–கட்ட AC மின்னியற்றி'],q:['How are the three different emfs generated in a three-phase AC generator? Show the graphical representation of these three emfs.','மூன்று–கட்ட AC மின்னியற்றியில் மூன்று வெவ்வேறு மின்னியக்கு விசைகள் எவ்வாறு தூண்டப்படுகின்றன? இந்த மூன்று மின்னியக்கு விசைகளின் வரைபடத்தை வரைக.'],c:{'ε_1':R,'ε_2':G,'ε_3':B},
s:r`# Three coils at 120° | 120° இடைவெளியில் மூன்று சுருள்கள்
~ Same colour = the two sides of one coil. | ஒரே நிறம் = ஒரு சுருளின் இரு பக்கங்கள்.
The armature core has 6 slots cut on its inner side. Each slot is 60° away from the next. | சுருளி உள்ளகத்தின் உட்புறம் 6 வரித்துளைகள் 60° இடைவெளியில் வெட்டப்பட்டுள்ளன.
Conductors 1 and 4 form coil 1. Conductors 3 and 6 form coil 2. Conductors 5 and 2 form coil 3. The coils are 120° apart. | கடத்திகள் 1, 4 சேர்ந்து சுருள் 1. கடத்திகள் 3, 6 சேர்ந்து சுருள் 2. கடத்திகள் 5, 2 சேர்ந்து சுருள் 3. இச்சுருள்கள் 120° இடைவெளியில் உள்ளன.
# Emf in coil 1 | சுருள் 1 இல் மின்னியக்கு விசை
~ The magnet starts from the horizontal position. | காந்தம் கிடைமட்ட நிலையிலிருந்து தொடங்குகிறது.
As the field magnet rotates clockwise from the initial position, the emf $ε_1$ in coil 1 starts its cycle from O. | புலக்காந்தம் தொடக்க நிலையிலிருந்து வலஞ்சுழியாகச் சுழலும்போது, சுருள் 1 இல் $ε_1$ தனது சுற்றை O இல் தொடங்குகிறது.
# Emf in coil 2 | சுருள் 2 இல் மின்னியக்கு விசை
After the magnet has turned through 120°, the emf $ε_2$ in coil 2 starts its cycle from A. So the phase difference between $ε_1$ and $ε_2$ is 120°. | காந்தம் 120° சுழன்ற பின், சுருள் 2 இல் $ε_2$ தனது சுற்றை A இல் தொடங்குகிறது. எனவே $ε_1$, $ε_2$ இடையே கட்ட வேறுபாடு 120°.
# Emf in coil 3 | சுருள் 3 இல் மின்னியக்கு விசை
After 240°, the emf $ε_3$ in coil 3 starts its cycle from B. | 240° சுழன்ற பின், சுருள் 3 இல் $ε_3$ தனது சுற்றை B இல் தொடங்குகிறது.
# Three emfs | மூன்று மின்னியக்கு விசைகள்
The three emfs are equal in size and are 120° out of phase with one another. | மூன்று மின்னியக்கு விசைகளும் சம அளவுடையவை; ஒன்றுக்கொன்று 120° கட்ட வேறுபாட்டில் உள்ளன.`,
d:function(d,f){var i=f.i,ang=i===0?0:i===1?120*d.p(2,1,.4,3):i===2?120+120*d.p(3,1,.4,3):i===3?240+120*d.p(4,1,.4,3):360+f.t*60,c=[R,G,B];
 stator(d,290,138,104,70,[],180-ang);[['1',90,R],['2',30,B],['3',-30,G],['4',270,R],['5',210,B],['6',150,G]].forEach(function(q){var a=q[1]*D;d.c(290+87*C(a),138-87*S(a),12,q[2],'K',2);if(q[1]===90)d.m(290,26,'1',R,22);else if(q[1]===270)d.m(322,262,'4',R,22);else d.m(290+124*C(a),146-124*S(a),q[0],q[2],22)});
 var X=function(u){return 50+u/600*490},Y=function(v){return 385-v*66};d.a(1).v(40,385,560,385,'K',2.6).v(50,470,50,300,'K',2.6).m(554,414,'ωt','K',22).m(28,318,'ε','K',26);var end=i===4?600:ang;
 [0,1,2].forEach(function(k){var st=k*120;if(i>=k+1){d.a(k+2,0);if(end>st)d.cv(function(u){return S((u-st)*D)},st,Math.min(600,end),X,Y,c[k],4.5);if(k&&end>st)d.cv(function(u){return S((u-st)*D)},0,st,X,Y,c[k],2.2,{d:1});if(end>st+60)d.m(X(st+90),308,'ε_'+(k+1),c[k],26);d.c(X(st),385,7,c[k]).m(X(st)+(k?0:12),416,['O','A','B'][k],c[k],22)}});
 d.a(5,1).dm(X(90),278,X(210),278,'120°','K',0,-4).dm(X(210),278,X(330),278,'120°','K',0,-4)}});

function core(d,x,y){d.path('M'+(x-110)+','+(y-110)+' h220 v220 h-220 Z M'+(x-68)+','+(y-68)+' v136 h136 v-136 Z','K',3,{f:'#c9d1dc'});for(var i=1;i<4;i++)d.path('M'+(x-110+i*10)+','+(y-110+i*10)+' h'+(220-i*20)+' v'+(220-i*20)+' h-'+(220-i*20)+' Z','#93a0b3',1.2)}
function wind(d,x,y,n,h,c){for(var i=0;i<n;i++){var Y=y-h/2+i*h/(n-1);d.path('M'+(x-28)+','+(Y+5)+' q28,-14 56,0',c,5)}}
FM.q('u04-q15',{t:['Transformer','மின்மாற்றி'],q:['Explain the construction and working of transformer.','மின்மாற்றியின் அமைப்பு மற்றும் செயல்பாட்டை விளக்குக.'],c:{'v_p':R,'v_s':B,'N_p':R,'N_s':B,'i_p':R,'i_s':B},
s:r`# Principle | தத்துவம்
~ It changes the voltage without changing the frequency. | இது அதிர்வெண்ணை மாற்றாமல் மின்னழுத்தத்தை மாற்றும்.
A transformer transfers electrical power from one circuit to another without changing its frequency. | மின்மாற்றி, அதிர்வெண்ணை மாற்றாமல் ஒரு சுற்றிலிருந்து மற்றொன்றுக்கு மின்திறனை மாற்றும் கருவி.
The principle is mutual induction between two coils. When the current in one coil changes, an emf is induced in the neighbouring coil. | இரு சுருள்களுக்கு இடையே உள்ள பரிமாற்று மின்தூண்டலே இதன் தத்துவம். ஒரு சுருளில் மின்னோட்டம் மாறினால், அருகில் உள்ள சுருளில் மின்னியக்கு விசை தூண்டப்படும்.
# Construction | அமைப்பு
~ The core is made of thin insulated sheets of silicon steel. | உள்ளகம், காப்பிடப்பட்ட மெல்லிய சிலிக்கான் எஃகுத் தகடுகளால் ஆனது.
Two coils of high mutual inductance are wound over the same laminated transformer core. The laminations reduce eddy current loss. | பரிமாற்று மின்தூண்டல் அதிகமுள்ள இரு சுருள்கள், மெல்லிய தகடுகளாலான ஒரே உள்ளகத்தின் மீது சுற்றப்பட்டுள்ளன. தகடுகள் சுழல் மின்னோட்ட இழப்பைக் குறைக்கும்.
The coil to which the alternating voltage is applied is the primary coil P. The coil from which the output is taken is the secondary coil S. | மாறுதிசை மின்னழுத்தம் அளிக்கப்படும் சுருள் முதன்மைச் சுருள் P. வெளியீடு பெறப்படும் சுருள் துணைச்சுருள் S.
# Working | செயல்பாடு
~ The same flux passes through both coils. | இரு சுருள்களின் வழியேயும் ஒரே பாயம் செல்கிறது.
The alternating current in P sets up an alternating magnetic flux in the core. This flux is linked with S also. | P இல் பாயும் மாறுதிசை மின்னோட்டம், உள்ளகத்தில் மாறும் காந்தப்பாயத்தை உருவாக்குகிறது. இப்பாயம் S உடனும் தொடர்பு கொள்கிறது.
Emf in the primary (back emf): | முதன்மைச் சுருளில் (பின்னோக்கிய) மின்னியக்கு விசை:
= v_p = -N_p⟨dΦ_B¦dt⟩ #1
Emf in the secondary: | துணைச்சுருளில் மின்னியக்கு விசை:
= v_s = -N_s⟨dΦ_B¦dt⟩ #2
# Transformation ratio | மின்னழுத்த மாற்ற விகிதம்
Divide (2) by (1). | (2) ஐ (1) ஆல் வகுக்க,
= ⟨v_s¦v_p⟩ = ⟨N_s¦N_p⟩ = K
For an ideal transformer, input power = output power: | இலட்சிய மின்மாற்றிக்கு, உள்ளீடு திறன் = வெளியீடு திறன்:
= v_pi_p = v_si_s
! ⟨v_s¦v_p⟩ = ⟨N_s¦N_p⟩ = ⟨i_p¦i_s⟩ = K
# Step-up and step-down | ஏற்று, இறக்கு மின்மாற்றிகள்
~ Voltage up, current down. Voltage down, current up. | மின்னழுத்தம் கூடினால் மின்னோட்டம் குறையும்; மின்னழுத்தம் குறைந்தால் மின்னோட்டம் கூடும்.
If $N_s$ > $N_p$ ($K$ > 1), the voltage increases and the current decreases. This is a step-up transformer. | $N_s$ > $N_p$ ($K$ > 1) எனில் மின்னழுத்தம் அதிகரிக்கும், மின்னோட்டம் குறையும். இது ஏற்று மின்மாற்றி.
If $N_s$ < $N_p$ ($K$ < 1), the voltage decreases and the current increases. This is a step-down transformer. | $N_s$ < $N_p$ ($K$ < 1) எனில் மின்னழுத்தம் குறையும், மின்னோட்டம் அதிகரிக்கும். இது இறக்கு மின்மாற்றி.
= "Efficiency|பயனுறு திறன்" η = ⟨"output power|வெளியீடு திறன்"¦"input power|உள்ளீடு திறன்"⟩ × 100%`,
d:function(d,f){var x=290,y=200,dn=f.i===4&&d.p(5,2)>.5,ns=f.i===4?(dn?5:12):10,np=f.i===4?(dn?12:5):6,a=S(f.c*2.4);d.a(1);core(d,x,y);
 if(f.i===2||f.i===3){d.a(3,1);d.l([x-89,y-89,x+89,y-89,x+89,y+89,x-89,y+89,x-89,y-89],P,3+3*Math.abs(a));if(Math.abs(a)>.2){var k=a>0;d.hd(x,y-89,k?0:180,P,17).hd(x,y+89,k?180:0,P,17)}d.m(x,y-40,'Φ_B',P,29)}
 wind(d,x-89,y,np,120,R);wind(d,x+89,y,ns,120,B);
 d.a(1).l([x-118,y-55,x-200,y-55,x-200,y-24],'K',3.2).l([x-118,y+65,x-200,y+65,x-200,y+24],'K',3.2).ac(x-200,y,24).l([x+118,y-55,x+200,y-55],'K',3.2).l([x+118,y+65,x+200,y+65],'K',3.2).zz(x+200,y-55,x+200,y+65,'K');
 d.a(2,2).t(x-150,y+146,'primary P|முதன்மை P',R,21).t(x+150,y+146,'secondary S|துணை S',B,21).a(2,1).t(x,y-134,'laminated core|தகடுகளாலான உள்ளகம்','K',20);
 d.a(3,2).m(x-250,y+10,'v_p',R,29).a(3,4).m(x+250,y+10,'v_s',B,29);d.a(4,2).m(x-162,y-72,'N_p, i_p',R,24).m(x+162,y-72,'N_s, i_s',B,24);
 if(f.i===4){d.a(5).t(x,y+206,dn?'step-down: V less, I more|இறக்கு: V குறையும், I கூடும்':'step-up: V more, I less|ஏற்று: V கூடும், I குறையும்',G,23)}}});

FM.q('u04-q16',{t:['Energy losses in a transformer','மின்மாற்றியில் ஆற்றல் இழப்புகள்'],q:['Mention the various energy losses in a transformer.','மின்மாற்றியில் ஏற்படும் பல்வேறு ஆற்றல் இழப்புகளைக் குறிப்பிடுக.'],c:{},
s:r`# Core loss: hysteresis loss | உள்ளக இழப்பு: காந்தத்தயக்க இழப்பு
~ The core is magnetised and demagnetised again and again. | உள்ளகம் மீண்டும் மீண்டும் காந்தமாகி, காந்தம் நீங்குகிறது.
Core loss (iron loss) has two parts: hysteresis loss and eddy current loss. | உள்ளக இழப்பு (இரும்பு இழப்பு) இரு வகை: காந்தத்தயக்க இழப்பு, சுழல் மின்னோட்ட இழப்பு.
When the core is magnetised and demagnetised repeatedly by the alternating voltage, some energy is lost as heat. | மாறுதிசை மின்னழுத்தத்தால் உள்ளகம் திரும்பத்திரும்பக் காந்தமாக்கப்பட்டு நீக்கப்படும்போது, சிறிது ஆற்றல் வெப்பமாக இழக்கப்படுகிறது.
**Remedy:** use steel with high silicon content for the core. | **குறைக்கும் வழி:** அதிக சிலிக்கான் கொண்ட எஃகால் உள்ளகம் செய்தல்.
# Core loss: eddy current loss | உள்ளக இழப்பு: சுழல் மின்னோட்ட இழப்பு
~ Thin sheets break the path of the eddy currents. | மெல்லிய தகடுகள் சுழல் மின்னோட்டப் பாதையைத் தடுக்கின்றன.
The changing flux induces eddy currents in the core. They produce heat. | மாறும் பாயம் உள்ளகத்தில் சுழல் மின்னோட்டத்தைத் தூண்டுகிறது. அது வெப்பத்தை உருவாக்கும்.
**Remedy:** make the core with very thin laminations. | **குறைக்கும் வழி:** மிக மெல்லிய தகடுகளால் உள்ளகம் செய்தல்.
# Copper loss | தாமிர இழப்பு
~ Thick wire has less resistance. | தடித்த கம்பியின் மின்தடை குறைவு.
The windings have resistance. When a current flows, heat is produced ($I^2R$). | கம்பிச்சுருள்களுக்கு மின்தடை உண்டு. மின்னோட்டம் பாயும்போது வெப்பம் ($I^2R$) உருவாகும்.
**Remedy:** use wires of larger diameter. | **குறைக்கும் வழி:** அதிக விட்டமுள்ள கம்பிகளைப் பயன்படுத்துதல்.
# Flux leakage | பாயக்கசிவு
~ Some field lines miss the secondary coil. | சில புலக்கோடுகள் துணைச்சுருளை அடைவதில்லை.
Flux leakage happens when the magnetic lines of the primary coil are not completely linked with the secondary coil. | முதன்மைச் சுருளின் காந்தப்புலக் கோடுகள் துணைச்சுருளுடன் முழுமையாகத் தொடர்பு கொள்ளாதபோது பாயக்கசிவு ஏற்படும்.
**Remedy:** wind the two coils one over the other. | **குறைக்கும் வழி:** சுருள்களை ஒன்றின் மீது ஒன்றாகச் சுற்றுதல்.`,
d:function(d,f){
 d.s(1,function(){var A='',k,x=290,y=230,p=function(t){return y-130*Math.tanh(1.5*C(t)+.75*S(t))};for(k=0;k<=60;k++){var t=k/60*2*PI;A+=(k?' L':'M')+(x+170*C(t)).toFixed(1)+','+p(t).toFixed(1)}d.a(1).v(x-210,y,x+214,y,'K',2.6).v(x,y+170,x,y-180,'K',2.6).m(x+206,y+30,'H','K',26).m(x+24,y-164,'B','K',26);d.a(1,2,0,1.6).path(A+' Z',R,4.5,{f:'lr'}).a(1,2,1).t(x,y+8,'heat|வெப்பம்',R,26);var q=f.c*2;d.c(x+170*C(q),p(q),9,B)});
 d.s(2,function(){var k;d.a(2,1).r(70,110,170,250,'#c9d1dc','K',3).t(155,400,'solid core|திண்ம உள்ளகம்','K',20);[1,.66,.34].forEach(function(s,j){d.path('M'+(155-70*s)+',235 a'+70*s+','+100*s+' 0 1 0 '+140*s+',0 a'+70*s+','+100*s+' 0 1 0 '+-140*s+',0',R,3.4).c(155+70*s*C(f.c*3+j),235+100*s*S(f.c*3+j),5,'W',R,2.4,1)});d.a(2,2);for(k=0;k<7;k++){d.r(340+k*25,110,19,250,'#c9d1dc','K',2);d.path('M'+(344+k*25)+',235 a5.5,40 0 1 0 11,0 a5.5,40 0 1 0 -11,0','#e59a93',1.8)}d.t(426,400,'thin sheets|மெல்லிய தகடுகள்',G,20)});
 d.s(3,function(){[[150,10,R,'thin: more heat|மெல்லியது: அதிக வெப்பம்'],[330,26,G,'thick: less heat|தடித்தது: குறைந்த வெப்பம்']].forEach(function(q,k){d.a(3,k?2:1).l([90,q[0],490,q[0]],'cu',q[1]).fl([90,q[0],490,q[0]],50,B).t(290,q[0]+56,q[3],q[2],21);for(var j=0;j<(k?2:6);j++){var x=130+j*(k?220:64),w=(f.c*30+j*17)%46;d.path('M'+x+','+(q[0]-18-w)+' q7,-9 0,-18 q-7,-9 0,-18',R,3.2,{op:1-w/60})}})});
 d.s(4,function(){d.a(4);core(d,290,220);d.a(4,1);[60,110].forEach(function(k){d.path('M172,160 C'+(160-k)+',110 '+(160-k)+',330 172,280',R,3,{d:1})});d.path('M232,170 C268,190 268,250 232,270',R,3,{d:1});d.l([201,131,379,131,379,309,201,309,201,131],P,4).hd(290,131,0,P,15);wind(d,201,220,7,120,R);wind(d,379,220,9,120,B);d.t(80,400,'leakage|கசிவு',R,21);d.a(4,2).t(390,400,'wind one over the other|ஒன்றின் மீது ஒன்று',G,20)})}});

FM.q('u04-q17',{t:['AC in long distance power transmission','நீண்ட தொலைவு மின்திறன் அனுப்புகையில் AC'],q:['Give the advantage of AC in long distance power transmission with an illustration.','நீண்ட தொலைவு திறன் அனுப்புகையில் AC யின் நன்மையை ஓர் உதாரணத்துடன் தருக.'],c:{V:B,I:R},
s:r`# Loss in the lines | அனுப்புகைக் கம்பிகளில் இழப்பு
~ Less current, less heat in the lines. | மின்னோட்டம் குறைந்தால் கம்பியில் வெப்பமும் குறையும்.
Electric power is sent from power stations to towns through long transmission lines. A part of it is lost as heat $I^2R$ in the lines. | மின்நிலையங்களிலிருந்து நகரங்களுக்கு நீண்ட அனுப்புகைக் கம்பிகள் வழியே மின்திறன் அனுப்பப்படுகிறது. அதன் ஒரு பகுதி கம்பிகளில் $I^2R$ வெப்பமாக இழக்கப்படுகிறது.
Reducing $R$ needs very thick wires and is costly. So the current $I$ is reduced. | $R$ ஐக் குறைக்க மிகத் தடித்த கம்பிகள் வேண்டும்; செலவு அதிகம். எனவே மின்னோட்டம் $I$ குறைக்கப்படுகிறது.
# AC voltage can be changed | AC மின்னழுத்தத்தை மாற்றலாம்
~ $P$ = $VI$: more voltage, less current. | $P$ = $VI$: மின்னழுத்தம் கூடினால் மின்னோட்டம் குறையும்.
At the sending end, a step-up transformer increases the voltage and so reduces the current. The power goes through the lines with little loss. | அனுப்பும் இடத்தில் ஏற்று மின்மாற்றி மின்னழுத்தத்தை உயர்த்தி மின்னோட்டத்தைக் குறைக்கிறது. திறன் சிறிய இழப்புடன் கம்பிகள் வழியே செல்கிறது.
At the receiving end, a step-down transformer brings the voltage down for use. The voltage of AC can be changed easily with transformers. | பெறும் இடத்தில் இறக்கு மின்மாற்றி மின்னழுத்தத்தைக் குறைக்கிறது. மின்மாற்றிகளைக் கொண்டு AC மின்னழுத்தத்தை எளிதில் மாற்றலாம்.
# Illustration 1: V = 10 kV | எடுத்துக்காட்டு 1: V = 10 kV
$P$ = 2 MW is sent through lines of resistance $R$ = 40 Ω. | $P$ = 2 MW திறன், $R$ = 40 Ω மின்தடையுள்ள கம்பிகள் வழியே அனுப்பப்படுகிறது.
= I = ⟨P¦V⟩ = ⟨2 × 10^6¦10 × 10^3⟩ = 200 "A"
= "Loss|இழப்பு" = I^2R = (200)^2 × 40 = 1.6 × 10^6 "W"
= "% loss|% இழப்பு" = ⟨1.6 × 10^6¦2 × 10^6⟩ × 100 = 80%
# Illustration 2: V = 100 kV | எடுத்துக்காட்டு 2: V = 100 kV
= I = ⟨P¦V⟩ = ⟨2 × 10^6¦100 × 10^3⟩ = 20 "A"
= "Loss|இழப்பு" = I^2R = (20)^2 × 40 = 0.016 × 10^6 "W"
= "% loss|% இழப்பு" = ⟨0.016 × 10^6¦2 × 10^6⟩ × 100 = 0.8%
# Conclusion | முடிவு
At high voltage, the power loss is reduced to a large extent. So power is sent at high voltage and low current, using AC. | உயர் மின்னழுத்தத்தில் திறன் இழப்பு பெருமளவு குறைகிறது. எனவே AC ஐப் பயன்படுத்தி உயர் மின்னழுத்தம், குறைந்த மின்னோட்டத்தில் திறன் அனுப்பப்படுகிறது.`,
d:function(d,f){var y=150,tr=f.i===1||f.i>2;d.a(1).r(10,y-46,90,92,'lo',O,3,6).t(55,y-6,'power/station|மின்/நிலையம்','K',15).r(480,y-46,90,92,'lb',B,3,6).t(525,y+6,'town|நகரம்','K',19);
 d.l([100,y-24,480,y-24],'cu',4).l([100,y+24,480,y+24],'cu',4);if(tr){d.a(2,1);[[150,G,'step-up|ஏற்று'],[430,P,'step-down|இறக்கு']].forEach(function(q,k){d.a(2,k?2:1).r(q[0]-32,y-52,64,104,'#fff',q[1],3,6).c(q[0]-9,y,17,'none',q[1],3.4).c(q[0]+9,y,17,'none',q[1],3.4).t(q[0],y+78,q[2],q[1],19)})}
 d.a(1);d.fl(tr?[184,y-24,396,y-24]:[100,y-24,480,y-24],tr?18:80,R);var n=tr?1:6;for(var i=0;i<n;i++){var x=tr?290:200+i*36,w=(f.c*30+i*13)%44;d.path('M'+x+','+(y-40-w)+' q7,-9 0,-18 q-7,-9 0,-18',R,3.4,{op:1-w/56})}
 d.t(290,y+6,'line, R|கம்பி, R','M',19);
 if(f.i>=2){var bar=function(k,X,V,I,L,c){d.a(k,1).t(X,276,V,'K',22);d.a(k,k===3?2:1).t(X,306,I,R,21);d.a(k,k===3?4:3).r(X-70,320,140,120,'lk','M',2).r(X-70,440-120*L,140,Math.max(2,120*L),c).t(X,L>.3?396:420,(L*100)+'%','K',28).t(X,466,'power lost|இழந்த திறன்','M',17)};bar(3,150,'10 kV','I = 200 A',.8,'#f3b1aa');if(f.i>=3)bar(4,430,'100 kV','I = 20 A',.008,'#0a7050')}}});

/* phasor on the left, waves on the right: i is ahead of v by ph degrees */
function phw(d,f,ph,st){var x=128,y=200,L=76,K2=.72,w=(f.c*.8)%(2*PI),X=function(u){return 270+u/(2*PI)*270},Y=function(v){return 200-v*86};d.a(st).v(x-96,y,x+104,y,'#9aa9bf',2).v(x,y+104,x,y-108,'#9aa9bf',2).v(x,y,x+L*C(w),y-L*S(w),R,6,{full:1}).v(x,y,x+L*K2*C(w+ph*D),y-L*K2*S(w+ph*D),B,6,{full:1}).m(x+(L+22)*C(w),y-(L+20)*S(w)+8,'V_m',R,23).m(x+(L*K2+24)*C(w+ph*D),y-(L*K2+22)*S(w+ph*D)+8,'I_m',B,23).arc(x,y,L+40,120,160,G,3).hd(x+(L+40)*C(160*D),y-(L+40)*S(160*D),110,G,11).m(x-92,y-L-20,'ω',G,24);
 d.v(262,y,572,y,'K',2.6).v(270,y+116,270,y-120,'K',2.6).m(560,y+32,'ωt','K',22).cv(function(u){return S(u)},0,2*PI,X,Y,R,4.5).cv(function(u){return K2*S(u+ph*D)},0,2*PI,X,Y,B,4.5).c(X(w),Y(S(w)),7,R).c(X(w),Y(K2*S(w+ph*D)),7,B).m(X(PI/2)-2,102,'v',R,26);var pk=((90-ph)%360+360)%360;d.m(X(pk*D),Y(K2)-12,'i',B,26).l([X(PI/2),116,X(PI/2),346],'M',1.6,{d:1}).l([X(pk*D),140,X(pk*D),346],'M',1.6,{d:1}).dm(X(PI/2),340,X(pk*D),340,'90°','K',0,30)}
FM.q('u04-q18',{t:['AC circuit with only an inductor','மின்தூண்டி மட்டும் உள்ள AC சுற்று'],q:['Find out the phase relationship between voltage and current in a pure inductive circuit.','மின்தூண்டிச் சுற்றில் மின்னழுத்த வேறுபாடு மற்றும் மின்னோட்டம் இடையே உள்ள கட்டத் தொடர்பைக் காண்க.'],c:{v:R,'V_m':R,i:B,'I_m':B},
s:r`# The circuit | சுற்று
A pure inductor of inductance $L$ is connected across an alternating voltage source. | $L$ மின்தூண்டல் எண் கொண்ட தூய மின்தூண்டி, மாறுதிசை மின்னழுத்த மூலத்துடன் இணைக்கப்பட்டுள்ளது.
= v = V_m sinωt #1
The changing current induces a back emf in the inductor: | மாறும் மின்னோட்டம் மின்தூண்டியில் பின்னோக்கிய மின்னியக்கு விசையைத் தூண்டும்:
= ε = -L⟨di¦dt⟩
# Apply Kirchhoff’s loop rule | கிர்க்காஃப் சுற்று விதி
= v + ε = 0
= V_m sinωt = L⟨di¦dt⟩
= di = ⟨V_m¦L⟩ sinωt dt
# Integrate | தொகையிடல்
= i = ⟨V_m¦L⟩ ∫ sinωt dt = ⟨V_m¦Lω⟩ (-cosωt)
Since $-$cos $ωt$ = sin($ωt - ⟨π¦2⟩$), | $-$cos $ωt$ = sin($ωt - ⟨π¦2⟩$) என்பதால்,
= i = ⟨V_m¦ωL⟩ sin\p{ωt - ⟨π¦2⟩}
! i = I_m sin\p{ωt - ⟨π¦2⟩}
Here $I_m$ = $⟨V_m¦ωL⟩$ is the peak value of the current. | இங்கு $I_m$ = $⟨V_m¦ωL⟩$ என்பது மின்னோட்டத்தின் பெரும மதிப்பு.
# Phase relationship | கட்டத் தொடர்பு
~ The blue curve reaches its peak a quarter cycle after the red one. | நீல வளைகோடு, சிவப்பு வளைகோட்டுக்குக் கால் சுற்று பின்னால் பெருமத்தை அடைகிறது.
The current lags behind the applied voltage by $⟨π¦2⟩$ or 90° in an inductive circuit. | மின்தூண்டிச் சுற்றில் மின்னோட்டம், செலுத்தப்பட்ட மின்னழுத்தத்தை விட $⟨π¦2⟩$ அல்லது 90° பின்தங்கியிருக்கும்.
# Inductive reactance | மின்தூண்டியின் மின்மறுப்பு
$ωL$ plays the role of resistance. It is called inductive reactance $X_L$. Its unit is ohm. | $ωL$ மின்தடையின் பங்கை வகிக்கிறது. இது மின்தூண்டியின் மின்மறுப்பு $X_L$ எனப்படும். அலகு ஓம்.
= X_L = ωL = 2πfL`,
d:function(d,f){d.s(1,3,function(){d.a(1);box(d,130,450,140,340);d.l([130,140,200,140],'K',3.2).l([380,140,450,140],'K',3.2).coil(200,140,380,140,7,G,4.4).m(290,84,'L',G,32).m(290,400,'v = V_m sinωt',R,28);var a=26*S(f.c*2);d.a(1,1);[[160,140],[420,140],[130,240],[450,240],[200,340],[390,340]].forEach(function(q,i){var v=i===2||i===3;d.c(q[0]+(v?0:(i>3?-a:a)),q[1]+(v?(i===2?-a:a):0),6,B)});d.a(1,3).m(290,210,'ε = -L di/dt',G,26)});
 d.s(4,5,function(){phw(d,f,-90,4)})}});

FM.q('u04-q19',{t:['Series RLC circuit','தொடர் RLC சுற்று'],q:['Derive an expression for phase angle between the applied voltage and current in a series RLC circuit.','தொடர் RLC சுற்றில், செலுத்தப்பட்ட மின்னழுத்த வேறுபாடு மற்றும் மின்னோட்டம் இடையே உள்ள கட்டக் கோணத்திற்கான சமன்பாட்டைத் தருவி.'],c:{'V_R':R,'V_L':G,'V_C':P,'V_m':O,'I_m':B,i:B,ϕ:O},
s:r`# The circuit | சுற்று
~ The same current flows through $R$, $L$ and $C$. | $R$, $L$, $C$ வழியே ஒரே மின்னோட்டம் பாய்கிறது.
A resistor $R$, an inductor $L$ and a capacitor $C$ are connected in series across an alternating voltage source. | மின்தடையாக்கி $R$, மின்தூண்டி $L$, மின்தேக்கி $C$ ஆகியவை தொடரிணைப்பில் மாறுதிசை மின்னழுத்த மூலத்துடன் இணைக்கப்பட்டுள்ளன.
= v = V_m sinωt
$V_R$ is in phase with $i$. $V_L$ leads $i$ by $⟨π¦2⟩$. $V_C$ lags behind $i$ by $⟨π¦2⟩$. | $V_R$ ஆனது $i$ உடன் ஒரே கட்டத்தில் உள்ளது. $V_L$ ஆனது $i$ ஐ விட $⟨π¦2⟩$ முந்தியும், $V_C$ ஆனது $⟨π¦2⟩$ பின்தங்கியும் இருக்கும்.
# Phasor diagram | கட்ட விளக்கப்படம்
~ $V_L$ and $V_C$ are opposite to each other. | $V_L$, $V_C$ எதிரெதிர்த் திசைகளில் உள்ளன.
Length of the phasors: | கட்ட வெக்டர்களின் நீளங்கள்:
= V_R = I_mR , V_L = I_mX_L , V_C = I_mX_C
Take $V_L$ > $V_C$. The net voltage across $L$ and $C$ is $V_L - V_C$. | $V_L$ > $V_C$ எனக் கொள்க. $L$, $C$ குறுக்கே நிகர மின்னழுத்தம் $V_L - V_C$.
# Resultant voltage and impedance | தொகுபயன் மின்னழுத்தமும் மின்எதிர்ப்பும்
The diagonal of the parallelogram gives $V_m$. | இணைகரத்தின் மூலைவிட்டம் $V_m$ ஐத் தரும்.
= V_m^2 = V_R^2 + (V_L - V_C)^2
= V_m = √{(I_mR)^2 + (I_mX_L - I_mX_C)^2}
= V_m = I_m√{R^2 + (X_L - X_C)^2}
= I_m = ⟨V_m¦Z⟩ , Z = √{R^2 + (X_L - X_C)^2}
$Z$ is the impedance of the circuit. | $Z$ என்பது சுற்றின் மின்எதிர்ப்பு.
# Phase angle | கட்டக்கோணம்
From the phasor diagram, | கட்ட விளக்கப்படத்திலிருந்து,
! tanϕ = ⟨V_L - V_C¦V_R⟩ = ⟨X_L - X_C¦R⟩
# Special cases | சிறப்பு நேர்வுகள்
~ Watch the angle change. | கோணம் மாறுவதைக் கவனிக்க.
If $X_L$ > $X_C$: $ϕ$ is positive. The voltage leads the current. The circuit is inductive. | $X_L$ > $X_C$ எனில்: $ϕ$ நேர்க்குறி. மின்னழுத்தம் மின்னோட்டத்தை முந்தும். சுற்று மின்தூண்டிப் பண்புடையது.
If $X_L$ < $X_C$: $ϕ$ is negative. The voltage lags behind the current. The circuit is capacitive. | $X_L$ < $X_C$ எனில்: $ϕ$ எதிர்க்குறி. மின்னழுத்தம் மின்னோட்டத்தை விடப் பின்தங்கும். சுற்று மின்தேக்கிப் பண்புடையது.
If $X_L$ = $X_C$: $ϕ$ = 0. The voltage and current are in phase. The circuit is resistive. | $X_L$ = $X_C$ எனில்: $ϕ$ = 0. மின்னழுத்தமும் மின்னோட்டமும் ஒரே கட்டத்தில் உள்ளன. சுற்று மின்தடைப் பண்புடையது.`,
d:function(d,f){
 d.s(1,function(){d.a(1);box(d,60,520,150,350);d.zz(60,150,220,150,R).l([220,150,240,150],'K',3.2).coil(240,150,360,150,6,G,4.2).l([360,150,430,150],'K',3.2).l([450,150,520,150],'K',3.2).cap(440,150,0,{c:P,h:28}).m(140,104,'R',R,30).m(300,92,'L',G,30).m(440,100,'C',P,30).a(1,3).dm(80,200,200,200,'V_R',R,0,32).dm(242,200,358,200,'V_L',G,0,32).dm(400,200,480,200,'V_C',P,0,32).a(1).m(290,412,'v = V_m sinωt',O,28);d.a(1,1);var a=18*S(f.c*2);[[230,150],[385,150],[60,250],[520,250],[180,350],[400,350]].forEach(function(q,i){var v=i===2||i===3;d.c(q[0]+(v?0:i>3?-a:a),q[1]+(v?(i===2?-a:a):0),6,B)})});
 d.s(2,5,function(){var x=200,y=270,r0=190,l=190,c=90;if(f.i===4){var p1=d.p(5,2,.2,1.4),p2=d.p(5,3,.2,1.4);l=190-100*p1+50*p2;c=90+100*p1-50*p2}var n=l-c;
  d.a(2).l([60,y,540,y],'#9aa9bf',2).l([x,40,x,470],'#9aa9bf',2);d.v(x,y,x+110,y,B,7).m(x+100,y+(n>-4?34:-12),'I_m',B,27);d.a(2,2).v(x,y,x+r0,y,R,4.5).m(x+r0+34,y+8,'V_R',R,29).v(x,y,x,y-l,G,5).m(x+36,y-l+16,'V_L',G,29).v(x,y,x,y+c,P,5).m(x+36,y+c+8,'V_C',P,29);
  d.a(2,3);if(Math.abs(n)>4)d.v(x-8,y,x-8,y-n,O,7).m(x-78,y-n+(n>0?24:0),'V_L - V_C',O,22);d.a(3,1);if(Math.abs(n)>4)d.l([x,y-n,x+r0,y-n],'M',2,{d:1}).l([x+r0,y,x+r0,y-n],'M',2,{d:1});d.v(x,y,x+r0,y-n,O,7).m(x+r0*.5-8,y-n*.5-(n>=-4?20:-42),'V_m',O,31);
  var an=Math.atan2(n,r0)/D;d.a(4,1);if(Math.abs(an)>2)d.arc(x,y,72,0,an,'K',3).m(x+94,y-(an>0?16:-32),'ϕ',O,26);if(f.i===4)d.a(5,1).t(430,440,n>4?'inductive|மின்தூண்டிப் பண்பு':n<-4?'capacitive|மின்தேக்கிப் பண்பு':'resistive: ϕ = 0|மின்தடைப் பண்பு: ϕ = 0','K',22)})}});

FM.q('u04-q20',{t:['Inductive and capacitive reactance','மின்தூண்டி, மின்தேக்கியின் மின்மறுப்பு'],q:['Define inductive and capacitive reactance. Give their units.','மின்தூண்டியின் மின்மறுப்பு, மின்தேக்கியின் மின்மறுப்பு ஆகியவற்றை வரையறு. அவற்றின் அலகுகளைத் தருக.'],c:{'X_L':G,'X_C':P},
s:r`# Inductive reactance | மின்தூண்டியின் மின்மறுப்பு
~ It is like the resistance of an inductor to AC. | இது AC க்கு மின்தூண்டி அளிக்கும் மின்தடை போன்றது.
The peak value of the current in an inductive circuit is | மின்தூண்டிச் சுற்றில் மின்னோட்டத்தின் பெரும மதிப்பு
= I_m = ⟨V_m¦ωL⟩
Compare this with $I_m$ = $⟨V_m¦R⟩$ of a resistive circuit. The quantity $ωL$ plays the same role as resistance. | இதை மின்தடைச் சுற்றின் $I_m$ = $⟨V_m¦R⟩$ உடன் ஒப்பிடுக. $ωL$ என்ற அளவு மின்தடையின் பங்கை வகிக்கிறது.
The opposition offered by the inductor to the alternating current is called inductive reactance $X_L$. Its unit is ohm. | மாறுதிசை மின்னோட்டத்துக்கு மின்தூண்டி அளிக்கும் எதிர்ப்பு, மின்தூண்டியின் மின்மறுப்பு $X_L$ எனப்படும். அலகு ஓம்.
! X_L = ωL = 2πfL
# Inductor and frequency | மின்தூண்டியும் அதிர்வெண்ணும்
~ More frequency, more opposition. | அதிர்வெண் கூடினால் எதிர்ப்பும் கூடும்.
For steady current, $f$ = 0. So $X_L$ = 0. An ideal inductor offers no resistance to steady (DC) current. | நேர்த்திசை மின்னோட்டத்துக்கு $f$ = 0. எனவே $X_L$ = 0. இலட்சிய மின்தூண்டி, நேர்த்திசை மின்னோட்டத்துக்கு மின்மறுப்பை அளிக்காது.
# Capacitive reactance | மின்தேக்கியின் மின்மறுப்பு
The peak value of the current in a capacitive circuit is | மின்தேக்கிச் சுற்றில் மின்னோட்டத்தின் பெரும மதிப்பு
= I_m = ⟨V_m¦1/Cω⟩
The quantity $⟨1¦ωC⟩$ plays the role of resistance. The opposition offered by the capacitor to the alternating current is called capacitive reactance $X_C$. Its unit is ohm. | $⟨1¦ωC⟩$ என்ற அளவு மின்தடையின் பங்கை வகிக்கிறது. மாறுதிசை மின்னோட்டத்துக்கு மின்தேக்கி அளிக்கும் எதிர்ப்பு, மின்தேக்கியின் மின்மறுப்பு $X_C$ எனப்படும். அலகு ஓம்.
! X_C = ⟨1¦ωC⟩ = ⟨1¦2πfC⟩
# Capacitor and frequency | மின்தேக்கியும் அதிர்வெண்ணும்
~ More frequency, less opposition. | அதிர்வெண் கூடினால் எதிர்ப்பு குறையும்.
For steady current, $f$ = 0. So $X_C$ = ∞. A capacitor blocks steady (DC) current, but allows AC. | நேர்த்திசை மின்னோட்டத்துக்கு $f$ = 0. எனவே $X_C$ = ∞. மின்தேக்கி நேர்த்திசை மின்னோட்டத்தைத் தடுக்கும்; AC ஐ அனுமதிக்கும்.`,
d:function(d,f){var ind=f.i<2,k=f.i+1;if(f.i===0||f.i===2){d.a(k);box(d,130,450,140,330);if(ind)d.l([130,140,200,140],'K',3.2).l([380,140,450,140],'K',3.2).coil(200,140,380,140,7,G,4.4).m(290,84,'L',G,32);else d.l([130,140,280,140],'K',3.2).l([300,140,450,140],'K',3.2).cap(290,140,0,{c:P,h:34}).m(290,84,'C',P,32);var a=22*S(f.c*2);[[160,140],[420,140],[200,330],[390,330]].forEach(function(q,i){d.c(q[0]+(i>1?-a:a),q[1],6,B)});d.a(k,ind?5:4).chip(290,410,ind?'X_L = ωL':'X_C = 1/ωC',ind?G:P,170)}
  else{d.a(k).ax(90,370,420,300,'f',ind?'X_L':'X_C');if(ind)d.a(k,1,.2,1.6).l([90,370,450,110],G,5.5);else d.a(k,1,.2,1.6).cv(function(u){return 1/u},.26,4.4,function(u){return 90+u*88},function(v){return 370-v*64},P,5.5);d.a(k,1,1.8).c(ind?90:113,ind?370:124,9,R).t(270,ind?416:74,ind?'DC (f = 0): no opposition|DC (f = 0): எதிர்ப்பு இல்லை':'DC (f = 0): blocked|DC (f = 0): தடுக்கப்படும்',R,21).m(ind?230:360,ind?190:240,ind?'X_L ∝ f':'X_C ∝ 1/f',ind?G:P,31)}}});

FM.q('u04-q21',{t:['Average power of AC','AC யின் சராசரித் திறன்'],q:['Obtain an expression for average power of AC over a cycle. Discuss its special cases.','ஒரு முழுச்சுற்றில் AC யின் சராசரித் திறனுக்கான கோவையைப் பெறுக. அதன் சிறப்பு நேர்வுகளை விவாதி.'],c:{v:R,'V_m':R,i:B,'I_m':B,P:G,ϕ:O},
s:r`# Instantaneous power | கணநேரத் திறன்
~ Power at any instant = voltage × current at that instant. | எந்தக் கணத்திலும் திறன் = அக்கண மின்னழுத்தம் × மின்னோட்டம்.
Power of a circuit is the rate at which electric energy is consumed in it. In a series RLC circuit, | சுற்றின் திறன் என்பது அதில் மின் ஆற்றல் நுகரப்படும் வீதம். தொடர் RLC சுற்றில்,
= v = V_m sinωt , i = I_m sin(ωt + ϕ)
$ϕ$ is the phase angle between $v$ and $i$. | $ϕ$ என்பது $v$, $i$ இடையே உள்ள கட்டக்கோணம்.
= P = vi = V_mI_m sinωt sin(ωt + ϕ)
= P = V_mI_m (cosϕ sin^2ωt + sinωt cosωt sinϕ) #1
# Average over one cycle | ஒரு சுற்றுக்குச் சராசரி
The average of sin² $ωt$ over a cycle is $⟨1¦2⟩$. The average of sin $ωt$ cos $ωt$ is zero. | ஒரு சுற்றுக்கு sin² $ωt$ இன் சராசரி $⟨1¦2⟩$. sin $ωt$ cos $ωt$ இன் சராசரி சுழி.
= P_{av} = V_mI_m cosϕ × ⟨1¦2⟩ = ⟨V_m¦√{2}⟩ ⟨I_m¦√{2}⟩ cosϕ
! P_{av} = V_{RMS} I_{RMS} cosϕ
$V_{RMS}I_{RMS}$ is the apparent power and cos $ϕ$ is the power factor. | $V_{RMS}I_{RMS}$ தோற்றத்திறன்; cos $ϕ$ திறன் காரணி.
# (i) Purely resistive circuit | (i) மின்தடை மட்டும் உள்ள சுற்று
~ The power curve is always above zero. | திறன் வளைகோடு எப்போதும் சுழிக்கு மேலே உள்ளது.
$ϕ$ = 0 and cos $ϕ$ = 1. So $P_{av}$ = $V_{RMS}I_{RMS}$ | $ϕ$ = 0, cos $ϕ$ = 1. எனவே $P_{av}$ = $V_{RMS}I_{RMS}$
# (ii) Purely inductive or capacitive circuit | (ii) மின்தூண்டி அல்லது மின்தேக்கி மட்டும் உள்ள சுற்று
~ Equal parts above and below zero. The average is zero. | சுழிக்கு மேலும் கீழும் சம பகுதிகள். சராசரி சுழி.
$ϕ$ = ±$⟨π¦2⟩$ and cos $ϕ$ = 0. So $P_{av}$ = 0 | $ϕ$ = ±$⟨π¦2⟩$, cos $ϕ$ = 0. எனவே $P_{av}$ = 0
# (iii) Series RLC circuit | (iii) தொடர் RLC சுற்று
= ϕ = tan^{-1}\p{⟨X_L - X_C¦R⟩}
= P_{av} = V_{RMS}I_{RMS} cosϕ
# (iv) At resonance | (iv) ஒத்ததிர்வில்
At resonance the phase angle is zero and cos $ϕ$ = 1. So $P_{av}$ = $V_{RMS}I_{RMS}$, the maximum power. | ஒத்ததிர்வில் கட்டக்கோணம் சுழி; cos $ϕ$ = 1. எனவே $P_{av}$ = $V_{RMS}I_{RMS}$; இதுவே பெருமத் திறன்.`,
d:function(d,f){var ph=[50,50,0,90,50,0][f.i]*D,X=function(u){return 60+u/(4*PI)*470},Y=function(v){return 230-v*120},w=(f.c*1.3)%(4*PI),av=.8*C(ph)/2;d.a(1).v(50,230,566,230,'K',2.6).v(60,390,60,70,'K',2.6).m(552,262,'ωt','K',22);
 d.a(1,2).cv(function(u){return S(u)},0,4*PI,X,Y,R,3.6).cv(function(u){return .8*S(u+ph)},0,4*PI,X,Y,B,3.6).m(X(PI/2)+6,96,'v',R,27).m(X(1.5*PI-ph),352,'i',B,27);
 d.a(1,4);var A='M'+X(0)+','+Y(0),k;for(k=0;k<=160;k++){var u=k/160*4*PI;A+=' L'+X(u).toFixed(1)+','+Y(.8*S(u)*S(u+ph)).toFixed(1)}d.path(A+' L'+X(4*PI)+','+Y(0)+' Z',G,3,{f:'rgba(10,112,80,.25)'}).m(X(3.5*PI),84,'P = vi',G,27).c(X(w),Y(.8*S(w)*S(w+ph)),7,G);
 d.a(2,1).l([60,Y(av),540,Y(av)],O,4,{d:'10 7'}).m(546,Y(av)-12,'P_{av}',O,27);if(f.i>1)d.chip(290,440,['','','ϕ = 0°','ϕ = 90°','cosϕ < 1','ϕ = 0°'][f.i],O,150)}});

/* LC loop: capacitor on the left with charge q (-1..1), coil on the right with current i */
function lc(d,x,y,q,i,W){var H=190,k,n=Math.round(Math.abs(q)*5);d.l([x,y+H/2-14,x,y,x+W,y,x+W,y+30],'K',3.2).l([x,y+H/2+14,x,y+H,x+W,y+H,x+W,y+H-30],'K',3.2).l([x-38,y+H/2-14,x+38,y+H/2-14],P,6).l([x-38,y+H/2+14,x+38,y+H/2+14],P,6).coil(x+W,y+30,x+W,y+H-30,6,G,4.4);
 for(k=0;k<n;k++){d.t(x-32+k*16,y+H/2-24,q>0?'+':'−',q>0?R:B,20).t(x-32+k*16,y+H/2+38,q>0?'−':'+',q>0?B:R,20)}if(Math.abs(q)>.05)[-24,-8,8,24].forEach(function(e){d.v(x+e,q>0?y+H/2-10:y+H/2+10,x+e,q>0?y+H/2+10:y+H/2-10,O,2,{full:1})});
 if(Math.abs(i)>.06){[34,58,84].forEach(function(r0){d.path('M'+(x+W+6)+','+(y+34)+' c'+r0*1.2+',-40 '+r0*1.2+','+(H-28)+' 0,'+(H-68),'#a98be8',1+2.4*Math.abs(i),{op:Math.abs(i)})});d.hd(x+W/2,y,i>0?0:180,B,10+8*Math.abs(i)).hd(x+W/2,y+H,i>0?180:0,B,10+8*Math.abs(i)).m(x+W/2,y-16,'i',B,28)}}
function bars(d,x,y,e,b,H){d.l([x-20,y,x+150,y],'K',3).r(x,y-H*e,44,H*e,O).r(x+80,y-H*b,44,H*b,P).m(x+22,y+30,'U_E',O,24).m(x+102,y+30,'U_B',P,24)}
FM.q('u04-q22',{t:['LC oscillations','LC அலைவுகள்'],q:['Explain the generation of LC oscillations in a circuit containing an inductor of inductance L and a capacitor of capacitance C.','L மின்தூண்டல் எண் கொண்ட மின்தூண்டியும் C மின்தேக்குத்திறன் கொண்ட மின்தேக்கியும் உள்ள சுற்றில் LC அலைவுகள் உருவாவதை விளக்குக.'],c:{'U_E':O,'U_B':P},
s:r`# LC oscillations | LC அலைவுகள்
~ Energy goes to and fro between the capacitor and the inductor. | ஆற்றல், மின்தேக்கிக்கும் மின்தூண்டிக்கும் இடையே முன்னும் பின்னும் மாறுகிறது.
When energy is given to a circuit with an inductor $L$ and a capacitor $C$, the energy oscillates between the magnetic field of the inductor and the electric field of the capacitor. These are LC oscillations. | மின்தூண்டி $L$, மின்தேக்கி $C$ உள்ள சுற்றுக்கு ஆற்றல் அளிக்கும்போது, ஆற்றல் மின்தூண்டியின் காந்தப்புலத்துக்கும் மின்தேக்கியின் மின்புலத்துக்கும் இடையே அலைவுறும். இவை LC அலைவுகள்.
# Capacitor fully charged | மின்தேக்கி முழு மின்னேற்றம்
~ All the energy is electrical. | முழுவதும் மின் ஆற்றல்.
The capacitor has the maximum charge $Q_m$. The current is zero. | மின்தேக்கியில் பெரும மின்னூட்டம் $Q_m$ உள்ளது. மின்னோட்டம் சுழி.
= U_E = ⟨Q_m^2¦2C⟩ , U_B = 0
# Capacitor discharges | மின்தேக்கி மின்னிறக்கம்
~ Partly electrical, partly magnetic. | பகுதி மின் ஆற்றல், பகுதி காந்த ஆற்றல்.
The capacitor starts to discharge through the inductor. The current $i$ grows and sets up a magnetic field. | மின்தேக்கி மின்தூண்டி வழியே மின்னிறக்கம் அடைகிறது. மின்னோட்டம் $i$ அதிகரித்துக் காந்தப்புலத்தை உருவாக்குகிறது.
= U_E = ⟨q^2¦2C⟩ , U_B = ⟨Li^2¦2⟩
# Current is maximum | மின்னோட்டம் பெருமம்
~ All the energy is magnetic. | முழுவதும் காந்த ஆற்றல்.
When the charges on the capacitor are exhausted, the current is maximum $I_m$. | மின்தேக்கியில் மின்னூட்டம் தீர்ந்ததும் மின்னோட்டம் பெருமம் $I_m$ ஆகும்.
= U_E = 0 , U_B = ⟨LI_m^2¦2⟩
# Capacitor charges the other way | எதிர்த்திசையில் மின்னேற்றம்
The inductor does not let the current stop at once. The current goes on in the same direction and charges the capacitor in the opposite direction. | மின்தூண்டி, மின்னோட்டத்தை உடனே நிற்க விடாது. மின்னோட்டம் அதே திசையில் தொடர்ந்து, மின்தேக்கியை எதிர்த்திசையில் மின்னேற்றம் செய்கிறது.
When the current is zero, the capacitor is fully charged again. All the energy is electrical again. | மின்னோட்டம் சுழியாகும்போது மின்தேக்கி மீண்டும் முழு மின்னேற்றம் பெறும். ஆற்றல் முழுவதும் மீண்டும் மின் ஆற்றலாகும்.
# The cycle repeats | சுற்று மீண்டும் நிகழ்தல்
~ Watch one full oscillation. | ஒரு முழு அலைவைக் கவனிக்க.
The capacitor discharges in the opposite direction and the circuit returns to its first state. So an alternating current flows, again and again. | மின்தேக்கி எதிர்த்திசையில் மின்னிறக்கம் அடைந்து, சுற்று தொடக்க நிலைக்குத் திரும்பும். இவ்வாறு மாறுதிசை மின்னோட்டம் தொடர்ந்து பாயும்.
In an ideal LC circuit there is no loss of energy, so the oscillations continue for ever. | இலட்சிய LC சுற்றில் ஆற்றல் இழப்பு இல்லை; எனவே அலைவுகள் தொடர்ந்து நிகழும்.`,
d:function(d,f){var w=f.i===0?f.c*1.2:f.i===1?0:f.i===2?45*D*d.p(3,1,.4,2):f.i===3?(45+45*d.p(4,1,.3,1.6))*D:f.i===4?(90+90*d.p(5,1,.6,4))*D:f.c*1.2,q=C(w),i=S(w);d.a(1);lc(d,110,50,q,i,300);d.m(50,152,'C',P,30).m(384,152,'L',G,30);bars(d,220,420,q*q,i*i,110)}});

FM.q('u04-q23',{t:['Energy in LC oscillations is conserved','LC அலைவுகளில் ஆற்றல் மாறாநிலை'],q:['Prove that the total energy is conserved during LC oscillations.','LC அலைவுகளின்போது மொத்த ஆற்றல் மாறாமல் உள்ளது என நிறுவுக.'],c:{'U_E':O,'U_B':P},
s:r`# Total energy | மொத்த ஆற்றல்
~ The two parts together always have the same height. | இரு பகுதிகளின் கூடுதல் உயரம் எப்போதும் சமம்.
During LC oscillations, energy oscillates between the electric field of the capacitor and the magnetic field of the inductor. | LC அலைவுகளின்போது ஆற்றல், மின்தேக்கியின் மின்புலத்துக்கும் மின்தூண்டியின் காந்தப்புலத்துக்கும் இடையே அலைவுறுகிறது.
= U = U_E + U_B = ⟨q^2¦2C⟩ + ⟨1¦2⟩Li^2
# Case 1: q = Qₘ, i = 0 | நேர்வு 1: q = Qₘ, i = 0
= U = ⟨Q_m^2¦2C⟩ + 0 = ⟨Q_m^2¦2C⟩ #1
The total energy is wholly electrical. | மொத்த ஆற்றல் முழுவதும் மின் ஆற்றலாக உள்ளது.
# Case 2: q = 0, i = Iₘ | நேர்வு 2: q = 0, i = Iₘ
= U = 0 + ⟨1¦2⟩LI_m^2
Here $I_m$ = $Q_mω$ = $⟨Q_m¦√{LC}⟩$ | இங்கு $I_m$ = $Q_mω$ = $⟨Q_m¦√{LC}⟩$
= U = ⟨L¦2⟩ × ⟨Q_m^2¦LC⟩ = ⟨Q_m^2¦2C⟩ #2
The total energy is wholly magnetic. | மொத்த ஆற்றல் முழுவதும் காந்த ஆற்றலாக உள்ளது.
# Case 3: charge q, current i | நேர்வு 3: மின்னூட்டம் q, மின்னோட்டம் i
Here $q$ = $Q_m$cos $ωt$ and $i$ = $-⟨dq¦dt⟩$ = $Q_mω$sin $ωt$ | இங்கு $q$ = $Q_m$cos $ωt$; $i$ = $-⟨dq¦dt⟩$ = $Q_mω$sin $ωt$
= U = ⟨Q_m^2cos^2ωt¦2C⟩ + ⟨Lω^2Q_m^2sin^2ωt¦2⟩
Since $ω^2$ = $⟨1¦LC⟩$, | $ω^2$ = $⟨1¦LC⟩$ என்பதால்,
= U = ⟨Q_m^2¦2C⟩ (cos^2ωt + sin^2ωt)
! U = ⟨Q_m^2¦2C⟩
In all the three cases, the total energy is the same. So the total energy is conserved. | மூன்று நேர்வுகளிலும் மொத்த ஆற்றல் சமம். எனவே மொத்த ஆற்றல் மாறாமல் உள்ளது.`,
d:function(d,f){var w=f.i===1?0:f.i===2?90*D*d.p(3,0,.2,1.4):f.c*1.1,q=C(w),i=S(w),H=150,e=q*q;d.a(1);lc(d,90,40,q,i,230);d.m(34,140,'C',P,28).m(286,136,'L',G,28);
 d.l([420,420,560,420],'K',3).r(440,420-H*e,90,H*e,O).r(440,420-H,90,H*(1-e),P).l([410,420-H,560,420-H],'K',3,{d:1}).m(484,420-H-16,'U','K',30);if(e>.18)d.m(485,420-H*e/2+8,'U_E','W',25);if(e<.82)d.m(485,420-H+H*(1-e)/2+8,'U_B','W',25);
 var X=function(u){return 60+u/(2*PI)*300},Y=function(v){return 420-v*110};d.a(4,1).v(50,420,376,420,'K',2.4).v(60,430,60,286,'K',2.4).cv(function(u){return C(u)*C(u)},0,2*PI,X,Y,O,3.6).cv(function(u){return S(u)*S(u)},0,2*PI,X,Y,P,3.6).l([60,Y(1),366,Y(1)],'K',3,{d:1}).m(372,450,'ωt','K',20);var u=w%(2*PI);if(f.i===3)d.c(X(u),Y(C(u)*C(u)),7,O).c(X(u),Y(S(u)*S(u)),7,P)}});

FM.q('u04-q24',{t:['LC circuit and spring–mass system','LC சுற்றும் சுருள்வில் – நிறை அமைப்பும்'],q:['Compare the electromagnetic oscillations of LC circuit with the mechanical oscillations of block-spring system qualitatively to find the expression for angular frequency of LC oscillator.','LC சுற்றின் மின்காந்த அலைவுகளைச் சுருள்வில் – நிறை அமைப்பின் இயந்திர அலைவுகளுடன் ஒப்பிட்டு, LC அலையியற்றியின் கோண அதிர்வெண்ணிற்கான கோவையைப் பண்புசார் முறைப்படி தருவி.'],c:{},
s:r`# Two oscillating systems | அலைவுறும் இரு அமைப்புகள்
~ Watch both. They move in the same way. | இரண்டையும் கவனிக்க. இரண்டும் ஒரே விதமாக அலைவுறுகின்றன.
In LC oscillations there are two forms of energy: electrical energy of the charged capacitor and magnetic energy of the inductor carrying current. | LC அலைவுகளில் இரு வகை ஆற்றல்கள்: மின்னேற்றம் பெற்ற மின்தேக்கியின் மின் ஆற்றல்; மின்னோட்டம் பாயும் மின்தூண்டியின் காந்த ஆற்றல்.
The spring-mass system also has two: potential energy of the compressed or extended spring and kinetic energy of the mass. | சுருள்வில் – நிறை அமைப்பிலும் இரு வகை: அமுக்கப்பட்ட அல்லது நீட்டப்பட்ட சுருள்வில்லின் நிலை ஆற்றல்; நிறையின் இயக்க ஆற்றல்.
# Compare the energies | ஆற்றல்களை ஒப்பிடுதல்
Capacitor and spring: | மின்தேக்கியும் சுருள்வில்லும்:
= ⟨1¦2⟩\p{⟨1¦C⟩}q^2 ↔ ⟨1¦2⟩kx^2
Inductor and mass: | மின்தூண்டியும் நிறையும்:
= ⟨1¦2⟩Li^2 ↔ ⟨1¦2⟩mv^2
# Analogous quantities | ஒப்புமை அளவுகள்
Charge $q$ ↔ displacement $x$ | மின்னூட்டம் $q$ ↔ இடப்பெயர்ச்சி $x$
Current $i$ = $⟨dq¦dt⟩$ ↔ velocity $v$ = $⟨dx¦dt⟩$ | மின்னோட்டம் $i$ = $⟨dq¦dt⟩$ ↔ திசைவேகம் $v$ = $⟨dx¦dt⟩$
Inductance $L$ ↔ mass $m$ | மின்தூண்டல் எண் $L$ ↔ நிறை $m$
Reciprocal of capacitance $⟨1¦C⟩$ ↔ force constant $k$ | மின்தேக்குத்திறனின் தலைகீழி $⟨1¦C⟩$ ↔ விசை மாறிலி $k$
# Angular frequency | கோண அதிர்வெண்
The angular frequency of the spring-mass system is | சுருள்வில் – நிறை அமைப்பின் கோண அதிர்வெண்
= ω = √{⟨k¦m⟩}
Replace $k$ by $⟨1¦C⟩$ and $m$ by $L$. | $k$ க்குப் பதில் $⟨1¦C⟩$, $m$ க்குப் பதில் $L$ எனப் பிரதியிட,
! ω = ⟨1¦√{LC}⟩`,
d:function(d,f){var w=f.c*1.3,x=70*C(w),q=C(w),i=S(w),X=370+x;d.a(1,2);d.l([80,50,80,176,540,176],'K',5);d.coil(82,138,X-46,138,9,'K',3.6,16);d.r(X-46,98,92,76,'lb',B,3.4,6).m(X,148,'m',B,31).l([370,182,370,212],'M',2.4);if(Math.abs(x)>14)d.v(370,200,X,200,O,4,{full:1});d.m(370+(x>0?-18:18),208,'x',O,24).m(210,98,'k','K',30);
 d.a(1,1);d.x('<g transform="translate(40 250) scale(.86)">');lc(d,60,30,q,i,270);d.m(6,132,'C',P,30).m(306,132,'L',G,30);d.x('</g>');
 [['q ↔ x',1],['i ↔ v',2],['L ↔ m',3],['1/C ↔ k',4]].forEach(function(z,k){d.a(3,z[1]).m(500,286+k*42,z[0],'K',26)})}});
})();
