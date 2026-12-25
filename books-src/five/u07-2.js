
/* spectrometer from above: collimator on top, table in the middle, telescope turned by a degrees */
function tube(d,x,y,deg,r0,r1,w,c){d.x('<g transform="translate('+x+' '+y+') rotate('+deg+')">');d.r(-w/2,r0,w,r1-r0,c||'#aeb9ca','K',3,4).r(-w/2-4,r0-2,w+8,12,'#33415c','K',2,2);d.x('</g>')}
function specTop(d,o){var x=290,y=215;d.c(x,y,66,'#dfe4ec','K',3).c(x,y,54,'none','#9aa9bf',2);tube(d,x,y,180,92,170,38,'#cfd8e6');lamp(d,x,16);return[x,y]}
function pol(x,y,a,q){return[x+q*S(a*D),y+q*C(a*D)]}
FM.q('u07-q9',{t:['Wavelength of monochromatic light by grating','கீற்றணியால் ஒற்றைநிற ஒளியின் அலைநீளம்'],q:['Discuss the experiment to determine the wavelength of monochromatic light using diffraction grating.','விளிம்பு விளைவுக் கீற்றணியைப் பயன்படுத்தி, ஒற்றை நிற ஒளியின் அலைநீளத்தைக் காணும் சோதனையை விவரி.'],c:{θ:G,λ:R},
s:r`# Set the spectrometer | நிறமாலைமானியை அமைத்தல்
~ This is the view from above. | இது மேலிருந்து பார்க்கும் தோற்றம்.
The wavelength of a spectral line can be found very accurately with a plane transmission grating and a spectrometer. | ஒளிபுகும் கீற்றணியையும் நிறமாலைமானியையும் கொண்டு நிறமாலை வரியின் அலைநீளத்தை மிகத் துல்லியமாகக் காணலாம்.
After the preliminary adjustments, the slit of the collimator is illuminated by the monochromatic light whose wavelength is to be found. | தொடக்கச் சீரமைப்புகளுக்குப் பின், அலைநீளம் காண வேண்டிய ஒற்றைநிற ஒளியால் இணையாக்கியின் பிளவு ஒளியூட்டப்படுகிறது.
The telescope is brought in line with the collimator to see the image of the slit. | தொலைநோக்கியை இணையாக்கிக்கு நேராகக் கொண்டுவந்து பிளவின் பிம்பத்தைக் காண வேண்டும்.
# Mount the grating | கீற்றணியைப் பொருத்துதல்
The grating is mounted on the prism table. Its plane is perpendicular to the light coming from the collimator. | இணையாக்கியிலிருந்து வரும் ஒளிக்குச் செங்குத்தாக, கீற்றணியை முப்பட்டக மேடை மீது பொருத்த வேண்டும்.
# First order image on one side | ஒரு பக்கத்தில் முதல் வரிசைப் பிம்பம்
~ $m$ = 1 | $m$ = 1
The telescope is turned to one side until the first order diffraction image of the slit is seen. The reading is noted. | முதல் வரிசை விளிம்பு விளைவுப் பிம்பம் தெரியும் வரை தொலைநோக்கியை ஒரு பக்கமாகத் திருப்பி, அளவீட்டைக் குறிக்க வேண்டும்.
# First order image on the other side | மறு பக்கத்தில் முதல் வரிசைப் பிம்பம்
~ The angle between the two positions is 2$θ$. | இரு நிலைகளுக்கு இடையே உள்ள கோணம் 2$θ$.
Similarly the first order image on the other side is seen and the reading is noted. | இதேபோன்று மறு பக்கத்தில் முதல் வரிசைப் பிம்பத்தைக் கண்டு அளவீட்டைக் குறிக்க வேண்டும்.
The difference between the two readings gives 2$θ$. Half of it gives $θ$. | இரு அளவீடுகளின் வேறுபாடு 2$θ$. இதில் பாதி $θ$.
# Calculate the wavelength | அலைநீளத்தைக் கணக்கிடல்
For a grating, sin $θ$ = $Nmλ$ | கீற்றணிக்கு sin $θ$ = $Nmλ$
! λ = ⟨sinθ¦Nm⟩
$N$ is the number of rulings per metre in the grating. $m$ is the order of the diffraction image. | $N$ கீற்றணியில் ஒரு மீட்டரில் உள்ள கோடுகளின் எண்ணிக்கை. $m$ விளிம்பு விளைவுப் பிம்பத்தின் வரிசை.`,
d:function(d,f){var i=f.i,th=26,a=i<2?0:i===2?-th*d.p(3,1,.4,2.4):i===3?-th+2*th*d.p(4,1,.4,3):th;d.a(1);var c=specTop(d),x=c[0],y=c[1];d.t(396,80,'collimator|இணையாக்கி','K',20);d.a(1,2).l([x,y-86,x,y],Y,5).hd(x,y-60,90,Y,14);
 if(i===0)d.a(1,2).l([x,y,x,y+100],Y,5);d.a(1,3);if(i>2){var q=pol(x,y,-th,0);d.x('<g opacity=".28">');tube(d,x,y,th,96,190,40);d.x('</g>')}tube(d,x,y,-a,96,190,40,'#b9cdf0');var e=pol(x,y,a,214);eye(d,e[0],e[1]);if(i<2)d.t(410,360,'telescope|தொலைநோக்கி','K',20);
 if(i>=1){d.a(2,1).r(x-34,y-5,68,10,'#9fc4f5','K',2.4);d.t(118,y+4,'grating|கீற்றணி',B,20).l([182,y,254,y],B,2);[0,-th,th].forEach(function(z){var p=pol(x,y,z,88);d.l([x,y,p[0],p[1]],Y,z?3.4:5)})}
 if(i>=2){d.a(3,1);var p=pol(x,y,-th,240);d.m(p[0]-46,p[1]-40,'m = 1','K',20).a(3).m(x,y+236,'m = 0','K',20)}if(i>=3){d.a(4,1);var p2=pol(x,y,th,240);d.m(p2[0]+46,p2[1]-40,'m = 1','K',20);d.a(4,2).l([x,y,x,y+215],'M',2,{d:1}).arc(x,y,78,270-th,270,G,4).arc(x,y,78,270,270+th,G,4).m(x-46,y+108,'θ',G,27).m(x+46,y+108,'θ',G,27)}}});

function hue(t){var a=[[0,275],[.16,240],[.32,200],[.45,130],[.62,56],[.78,30],[1,0]],i=0;while(i<a.length-2&&t>a[i+1][0])i++;return 'hsl('+(a[i][1]+(a[i+1][1]-a[i][1])*(t-a[i][0])/(a[i+1][0]-a[i][0])).toFixed(0)+',90%,50%)'}
FM.q('u07-q10',{t:['Wavelength of different colours by grating','கீற்றணியால் வெவ்வேறு வண்ணங்களின் அலைநீளம்'],q:['Discuss the experiment to determine the wavelength of different colours using diffraction grating.','விளிம்பு விளைவுக் கீற்றணியைப் பயன்படுத்திக் கூட்டு ஒளியின் (வெவ்வேறு வண்ணங்களின்) அலைநீளங்களைக் காணும் சோதனையை விவரி.'],c:{θ:G,λ:R},
s:r`# White light on a grating | கீற்றணி மீது வெள்ளை ஒளி
~ White light contains all the colours. | வெள்ளை ஒளியில் எல்லா வண்ணங்களும் உள்ளன.
The spectrometer is adjusted and the grating is mounted on the prism table. The slit is illuminated by white light. | நிறமாலைமானியைச் சீரமைத்து, கீற்றணியை முப்பட்டக மேடை மீது பொருத்தி, பிளவை வெள்ளை ஒளியால் ஒளியூட்ட வேண்டும்.
# Central maximum | மையப் பெருமம்
~ $m$ = 0: white | $m$ = 0: வெள்ளை
The central maximum is white. Here all the colours meet with no path difference and interfere constructively. | மையப் பெருமம் வெண்மையாகத் தெரியும். இங்கு அனைத்து வண்ணங்களும் பாதை வேறுபாடின்றி ஆக்கக் குறுக்கீட்டு விளைவை ஏற்படுத்துகின்றன.
# Coloured spectrum on both sides | இருபுறமும் வண்ண நிறமாலை
~ Violet is nearer to the centre. Red is farther. | ஊதா மையத்துக்கு அருகில்; சிவப்பு தொலைவில்.
As $θ$ increases, the condition for maximum is satisfied for all the colours from violet to red. | $θ$ அதிகரிக்கும்போது ஊதா முதல் சிவப்பு வரை அனைத்து வண்ணங்களுக்கும் பெருமத்திற்கான நிபந்தனை நிறைவேறுகிறது.
So a spectrum from violet to red is formed on either side of the central maximum, for each order $m$ = 1, 2, ... | எனவே $m$ = 1, 2, ... என்ற ஒவ்வொரு வரிசைக்கும் மையப் பெருமத்தின் இருபுறமும் ஊதா முதல் சிவப்பு வரை நிறமாலை உருவாகிறது.
# Measure the angle | கோணத்தை அளத்தல்
The angle $θ$ at which each colour appears is measured with the telescope for various orders. | வெவ்வேறு வரிசைகளுக்கு ஒவ்வொரு வண்ணமும் தோன்றும் கோணம் $θ$ தொலைநோக்கியால் அளக்கப்படுகிறது.
The wavelength of each colour is calculated from | ஒவ்வொரு வண்ணத்தின் அலைநீளமும் பின்வரும் சமன்பாட்டால் கணக்கிடப்படுகிறது:
! λ = ⟨sinθ¦Nm⟩
$N$ is the number of rulings per metre in the grating. $m$ is the order of the diffraction image. | $N$ கீற்றணியில் ஒரு மீட்டரில் உள்ள கோடுகளின் எண்ணிக்கை. $m$ விளிம்பு விளைவுப் பிம்பத்தின் வரிசை.`,
d:function(d,f){var i=f.i,x=130,y=225,k;d.a(1);d.l([20,y,x-8,y],'#c8ccd6',14).l([20,y,x-8,y],'#fff',9).hd(70,y,0,'M',14);for(k=0;k<9;k++)d.r(x-7,y-78+k*18,14,10,'#33415c');d.t(76,y+118,'grating|கீற்றணி','K',20).t(66,y-30,'white|வெள்ளை','M',18);
 if(i>=1){d.a(2);d.l([x+8,y,500,y],'#c8ccd6',12).l([x+8,y,500,y],'#fff',8).m(530,y+8,'m = 0','K',21)}
 if(i>=2){[[1,11,17],[2,24,35]].forEach(function(z,j){d.a(3,j?2:1,j*.4);for(k=0;k<22;k++){var t=k/21,a=(z[1]+(z[2]-z[1])*t)*D,g=d.p(3,j?2:1,j*.4,1.4),Lr=360;[1,-1].forEach(function(s){d.l([x+8,y,x+8+Lr*g*C(a),y-s*Lr*g*S(a)],hue(t),4.6,{op:.9})})}var am=(z[1]+z[2])/2*D;[1,-1].forEach(function(s){d.m(x+8+398*C(am),y-s*398*S(am)+8,'m = '+z[0],'K',21)})});d.a(3,1);if(i===2)d.t(430,y-20,'violet|ஊதா','#7c3aed',17).t(424,y-98,'red|சிவப்பு',R,17)}
 if(i===3){d.a(4,1);d.arc(x+8,y,200,0,17,G,5).m(x+226,y-26,'θ',G,28).l([x+8,y,x+8+372*C(17*D),y-372*S(17*D)],'K',2,{d:1});d.t(300,460,'red, first order: angle θ|சிவப்பு, முதல் வரிசை: கோணம் θ',G,20)}}});

/* two blurred points s apart on a dark ground */
function spots(d,x,y,s){d.r(x-90,y-42,180,84,'#0b1220',null,0,6);[-1,1].forEach(function(q){for(var k=0;k<9;k++)d.c(x+q*s/2,y,30-k*3.2,'rgba(255,226,130,'+(.07+k*.022)+')')})}
FM.q('u07-q11',{t:['Resolving power of optical instruments','ஒளியியல் கருவியின் பிரிதிறன்'],q:['Obtain the equation for resolving power of optical instruments.','ஒளியியல் கருவி ஒன்றின் பிரிதிறனுக்கான கோவையைப் பெறுக.'],c:{θ:G,'r_0':R,a:B,f:P},
s:r`# Image of a point | ஒரு புள்ளியின் பிம்பம்
~ The image of a point is a small disc, not a point. | புள்ளியின் பிம்பம் ஒரு சிறிய வட்டு; புள்ளி அல்ல.
Diffraction spreads the image of every point. For a rectangular slit the first minimum is at $a$ sin $θ$ = $λ$. | விளிம்பு விளைவால் ஒவ்வொரு புள்ளியின் பிம்பமும் பரவுகிறது. செவ்வகப் பிளவுக்கு முதல் சிறுமம் $a$ sin $θ$ = $λ$.
A circular aperture gives a pattern of concentric circles called Airy’s discs. For this, | வட்டத் துளை, ஏரி தட்டுகள் எனப்படும் பொது மைய வட்ட அமைப்பைத் தரும். இதற்கு,
= a sinθ = 1.22λ
# Size of the central disc | மைய வட்டின் அளவு
~ $r_0$ is the radius of the central disc. | $r_0$ மைய வட்டின் ஆரம்.
For small angles sin $θ$ ≈ $θ$. | சிறிய கோணங்களுக்கு sin $θ$ ≈ $θ$.
= θ = ⟨1.22λ¦a⟩
From the figure, $θ$ = $⟨r_0¦f⟩$. So | படத்திலிருந்து $θ$ = $⟨r_0¦f⟩$. எனவே
= r_0 = ⟨1.22λf¦a⟩
# Rayleigh’s criterion | இராலேயின் நிபந்தனை
Two points close to each other give overlapping patterns. The image is unresolved. | மிக அருகில் உள்ள இரு புள்ளிகளின் அமைப்புகள் ஒன்றின்மீது ஒன்று பொருந்தும். பிம்பம் பிரிக்கப்படாதது.
Two points are just resolved when the central maximum of one pattern coincides with the first minimum of the other. | ஒன்றின் மையப் பெருமம் மற்றதன் முதல் சிறுமத்துடன் பொருந்தும்போது இரு புள்ளிகளும் சற்றே பிரிக்கப்பட்டவை.
Then the distance between the two maxima is $r_0$. If it is more, they are well resolved. | அப்போது இரு பெருமங்களுக்கு இடைத்தொலைவு $r_0$. இதைவிட அதிகமானால் நன்கு பிரிக்கப்பட்டவை.
$r_0$ is the spatial resolution and $θ$ is the angular resolution. | $r_0$ இடம்சார் பிரிப்பு; $θ$ கோணம்சார் பிரிப்பு.
# Resolving power | பிரிதிறன்
The ability of an optical instrument to distinguish two closely adjacent objects or points is called its resolving power. | மிக அருகருகே உள்ள இரு பொருள்களை அல்லது புள்ளிகளைப் பிரித்துக்காட்டும் திறமையே ஒளியியல் கருவியின் பிரிதிறன் எனப்படும்.
Resolving power is the reciprocal of resolution. | பிரிதிறன், பிரிப்பின் தலைகீழி ஆகும்.
! "Resolving power|பிரிதிறன்" = ⟨1¦r_0⟩ = ⟨a¦1.22λf⟩
For better resolution, the wavelength used must be small and the aperture must be large. | நன்கு பிரித்துக்காட்ட, பயன்படுத்தும் ஒளியின் அலைநீளம் குறைவாகவும் துளையின் அளவு அதிகமாகவும் இருக்க வேண்டும்.`,
d:function(d,f){var i=f.i,I=function(u){var b=u*PI;return Math.abs(b)<1e-3?1:Math.pow(S(b)/b,2)},k;
 if(i<2){var y=190,xs=350,r0=52;d.a(1);lens(d,130,y,120,46);d.r(xs,y-130,8,260,'#fff','K',2.6);d.l([20,y-110,130,y-110],Y,3).l([20,y+110,130,y+110],Y,3).hd(80,y-110,0,Y,12).hd(80,y+110,0,Y,12).l([130,y-110,xs,y],Y,2.4).l([130,y+110,xs,y],Y,2.4).dm(50,y-110,50,y+110,'a',B);var p=[],j;for(j=0;j<=120;j++){var u=-2.4+4.8*j/120;p.push(xs+10+56*Math.pow(I(u),.7),y-u*r0)}d.l(p,O,3.4);
  d.a(1,2);d.c(512,y,62,'#0b1220');d.c(512,y,52,'none','rgba(255,226,130,.35)',6);for(k=0;k<9;k++)d.c(512,y,36-k*3.2,'rgba(255,226,130,'+(.1+k*.03)+')');d.t(512,y+100,'Airy’s disc|ஏரி தட்டு','K',19);
  if(i===1){d.a(2,1);d.l([130,y,xs,y],'K',2,{d:1}).l([130,y,xs,y-r0],G,3.4).arc(130,y,110,0,Math.atan2(r0,xs-130)/D,G,3.4).m(256,y-8,'θ',G,26);d.a(2,3).dm(436,y,436,y-r0,'','K').l([358,y-r0,446,y-r0],'M',1.8,{d:1}).l([358,y,446,y],'M',1.8,{d:1}).m(418,y-r0-10,'r_0',R,25).dm(130,356,xs,356,'f',P)}return}
 var s=i===2?(d.p(3,3)>.5?1.9:d.p(3,2)>.5?1:.45):.45+1.5*(.5-.5*C(f.c*.7)),st=s<.8?0:s<1.3?1:2,X=function(u){return 290+u*78},Yv=function(v){return 270-v*170};d.a(i+1);d.l([60,270,520,270],'K',2.6);d.cv(function(u){return I(u+s/2)},-2.9,2.9,X,Yv,B,3.4,{k:120}).cv(function(u){return I(u-s/2)},-2.9,2.9,X,Yv,R,3.4,{k:120});
 d.cv(function(u){return Math.min(1.12,(I(u+s/2)+I(u-s/2))*.95)},-2.9,2.9,X,Yv,'K',2.4,{d:'8 6',k:120});if(st===1)d.l([X(-.5),Yv(1),X(-.5),270],'M',2,{d:1}).l([X(.5),Yv(1),X(.5),270],'M',2,{d:1}).dm(X(-.5),70,X(.5),70,'r_0',R);
 spots(d,290,350,s*34);d.t(290,436,['unresolved|பிரிக்கப்படாதது','just resolved|சற்றே பிரிக்கப்பட்டது','well resolved|நன்கு பிரிக்கப்பட்டது'][st],[R,O,G][st],24)}});

FM.q('u07-q12',{t:['Simple microscope','எளிய நுண்ணோக்கி'],q:['Discuss about the simple microscope and obtain the equations for magnification for near point focusing and normal focusing.','எளிய நுண்ணோக்கி ஒன்றினை விவரித்து, அண்மைப்புள்ளி குவியப்படுத்துதல் மற்றும் இயல்புநிலைக் குவியப்படுத்துதலில் ஏற்படும் உருப்பெருக்கங்களுக்கான சமன்பாடுகளைப் பெறுக.'],c:{D:B,f:P,u:G,'θ_0':G,'θ_i':R},
s:r`# Simple microscope | எளிய நுண்ணோக்கி
~ The image is erect, magnified and virtual. | பிம்பம் நேரானது, பெரிதாக்கப்பட்டது, மாயமானது.
It is a single convex lens of small focal length $f$. The object is placed within the focal length. | இது குறைந்த குவியத்தூரம் $f$ கொண்ட ஒரு குவிலென்ஸ். பொருள் குவியத்தூரத்திற்குள் வைக்கப்படுகிறது.
The nearest point where the eye can see clearly is the near point. For a healthy eye its distance $D$ is 25 cm. | கண்ணால் தெளிவாகக் காணக்கூடிய மிக அருகிலுள்ள புள்ளி அண்மைப்புள்ளி. நலமான கண்ணுக்கு அதன் தொலைவு $D$ = 25 cm.
# Near point focusing | அண்மைப்புள்ளி குவியப்படுத்துதல்
~ The image is formed at the near point: $v$ = $-D$ | பிம்பம் அண்மைப்புள்ளியில்: $v$ = $-D$
= m = ⟨v¦u⟩ = ⟨-D¦-u⟩ = ⟨D¦u⟩
Using the lens equation, $m$ = 1 $-$ $⟨v¦f⟩$. Put $v$ = $-D$. | லென்ஸ் சமன்பாட்டின்படி $m$ = 1 $-$ $⟨v¦f⟩$. $v$ = $-D$ எனப் பிரதியிட,
! m = 1 + ⟨D¦f⟩
# Without the lens | லென்ஸ் இல்லாமல்
~ Angle at the eye without the lens: $θ_0$ | லென்ஸ் இல்லாதபோது கண்ணில் கோணம்: $θ_0$
In normal focusing the image is at infinity. So we use angular magnification. It is the ratio of the angle subtended by the image with aided eye to the angle subtended by the object with unaided eye. | இயல்புநிலைக் குவியப்படுத்துதலில் பிம்பம் ஈறிலாத் தொலைவில் உள்ளது. எனவே கோண உருப்பெருக்கத்தைப் பயன்படுத்துகிறோம்: லென்ஸ் உதவியுடன் பிம்பம் ஏற்படுத்தும் கோணத்திற்கும், வெறும் கண்ணால் பார்க்கும் பொருள் ஏற்படுத்தும் கோணத்திற்கும் உள்ள விகிதம்.
= m = ⟨θ_i¦θ_0⟩ #1
For unaided eye: | வெறும் கண்ணுக்கு:
= tanθ_0 ≈ θ_0 = ⟨h¦D⟩
# Normal focusing | இயல்புநிலைக் குவியப்படுத்துதல்
~ The object is at the focus. The rays come out parallel. | பொருள் குவியத்தில்; கதிர்கள் இணையாக வெளிவருகின்றன.
For aided eye: | லென்ஸ் உதவியுடன்:
= tanθ_i ≈ θ_i = ⟨h¦f⟩
Put these in (1). | இவற்றை (1) இல் பிரதியிட,
= m = ⟨h/f¦h/D⟩
! m = ⟨D¦f⟩
# Compare | ஒப்பீடு
The magnification for normal focusing is one less than that of near point focusing. But viewing is more comfortable in normal focusing. | இயல்புநிலை உருப்பெருக்கம் அண்மைப்புள்ளி உருப்பெருக்கத்தை விட ஒன்று குறைவு. ஆனால் இயல்புநிலையில் பார்ப்பது கண்ணுக்கு எளிதானது.`,
d:function(d,f){var i=f.i,x=330,y=250;
 if(i===2){d.a(3,2);y=230;d.l([60,y,480,y],'K',2.4);d.v(100,y,100,y-70,G,7).m(76,y-30,'h',G,28).l([100,y-70,470,y],Y,3).arc(470,y,130,180-Math.atan2(70,370)/D,180,G,3.6).m(312,y-9,'θ_0',G,27);eye(d,496,y);d.dm(100,310,470,310,'D',B).t(290,390,'object at the near point|பொருள் அண்மைப்புள்ளியில்','K',20);return}
 var F=110,Dd=250,u=1/(1/Dd+1/F),h=42;d.a(i+1);d.l([20,y,570,y],'K',2.4);lens(d,x,y,130,52);
 if(i<2||i===4){var hh=h*Dd/u;d.v(x-u,y,x-u,y-h+2,G,6).m(x-u+2,y+28,'','K');d.c(x-F,y,5,'K').m(x-F,y+30,'F','K',25).c(x+F,y,5,'K').m(x+F,y+30,'F','K',25).m(x-12,y+30,'P','K',24);
  ray(d,[x-u,y-h,x,y-h,x+215,y-h+215*h/F],Y,4,{g:i?1:d.p(1,1,.3,2)});ray(d,[x-u,y-h,x+215,y-h+(u+215)*h/u],O,4,{g:i?1:d.p(1,1,.6,2)});d.a(i?i+1:1,i?0:1,i?0:2);d.l([x,y-h,x-Dd,y-hh],'M',2.2,{d:1}).l([x-u,y-h,x-Dd,y-hh],'M',2.2,{d:1}).v(x-Dd,y,x-Dd,y-hh+2,R,6).t(x-Dd+8,y-hh-16,'image|பிம்பம்',R,19).t(x-u+4,y-h-60,'','K');eye(d,556,y+76);
  if(i===1){d.a(2);d.dm(x-Dd,370,x,370,'D',B).dm(x-u,410,x,410,'u',G).dm(x,410,x+F,410,'f',P)}if(i===4)d.a(5).t(160,414,'near point|அண்மைப்புள்ளி','K',20).m(160,450,'m = 1 + D/f',B,27).t(430,414,'normal|இயல்புநிலை','K',20).m(430,450,'m = D/f',R,27);if(i===0)d.a(1,2).t(x-Dd+26,y+34,'near point|அண்மைப்புள்ளி',B,18)}
 else{h=60;d.v(x-F,y,x-F,y-h+2,G,7).m(x-F-26,y-h/2+8,'h',G,28).m(x-F,y+30,'F','K',25);ray(d,[x-F,y-h,x,y-h,x+200,y-h+200*h/F],Y,4,{g:d.p(4,1,.2,2)});ray(d,[x-F,y-h,x+200,y+200*h/F],O,4,{g:d.p(4,1,.4,2)});d.l([x-F,y-h,x-F-120,y-h-120*h/F],'M',2.2,{d:1}).l([x,y-h,x-230,y-h-230*h/F],'M',2.2,{d:1}).a(4,2).arc(x,y,62,180-Math.atan2(h,F)/D,180,R,3.6).m(x-80,y-9,'θ_i',R,25).arc(x,y,62,-Math.atan2(h,F)/D,0,R,3.6).m(x+84,y+28,'θ_i',R,25);d.dm(x-F,400,x,400,'f',P);eye(d,556,y+96);d.a(4).t(96,60,'image at infinity|பிம்பம் ஈறிலாத் தொலைவில்','M',17)}}});

FM.q('u07-q13',{t:['Compound microscope','கூட்டு நுண்ணோக்கி'],q:['Explain about compound microscope and obtain the equation for the magnification.','கூட்டு நுண்ணோக்கி ஒன்றினை விவரித்து, அதன் உருப்பெருக்கத்திற்கான கோவையைப் பெறுக.'],c:{'m_o':B,'m_e':R,L:G,'f_o':B,'f_e':R},
s:r`# Two lenses | இரு லென்ஸ்கள்
~ The first image is the object for the eyepiece. | முதல் பிம்பம் கண்ணருகு லென்ஸுக்குப் பொருளாகிறது.
The lens near the object is the objective. It forms a real, inverted and magnified image A′B′. | பொருளுக்கு அருகே உள்ள லென்ஸ் பொருளருகு லென்ஸ். இது A′B′ என்ற மெய்யான, தலைகீழான, பெரிதாக்கப்பட்ட பிம்பத்தை உருவாக்கும்.
The lens close to the eye is the eyepiece. A′B′ is within the focus of the eyepiece. The eyepiece acts as a simple microscope and gives the final enlarged virtual image A″B″. | கண்ணுக்கு அருகே உள்ள லென்ஸ் கண்ணருகு லென்ஸ். A′B′ அதன் குவியத்திற்குள் உள்ளது. அது எளிய நுண்ணோக்கி போல் செயல்பட்டு A″B″ என்ற பெரிய மாயபிம்பத்தைத் தரும்.
The final image is inverted with respect to the object. | இறுதிப் பிம்பம் பொருளைப் பொருத்துத் தலைகீழாக இருக்கும்.
# Magnification by the objective | பொருளருகு லென்ஸின் உருப்பெருக்கம்
~ $L$: tube length of the microscope | $L$: நுண்ணோக்கிக் குழலின் நீளம்
= m_o = ⟨h'¦h⟩
From the figure, tan $β$ = $⟨h¦f_o⟩$ = $⟨h'¦L⟩$ | படத்திலிருந்து tan $β$ = $⟨h¦f_o⟩$ = $⟨h'¦L⟩$
= m_o = ⟨L¦f_o⟩ #1
$L$ is the distance between the first focal point of the eyepiece and the second focal point of the objective. | $L$ என்பது கண்ணருகு லென்ஸின் முதல் குவியப்புள்ளிக்கும் பொருளருகு லென்ஸின் இரண்டாம் குவியப்புள்ளிக்கும் இடைத்தொலைவு.
# Final image at the near point | இறுதிப் பிம்பம் அண்மைப்புள்ளியில்
Magnification of the eyepiece: | கண்ணருகு லென்ஸின் உருப்பெருக்கம்:
= m_e = 1 + ⟨D¦f_e⟩
Total magnification: | மொத்த உருப்பெருக்கம்:
! m = m_om_e = \p{⟨L¦f_o⟩}\p{1 + ⟨D¦f_e⟩}
# Final image at infinity (normal focusing) | இறுதிப் பிம்பம் ஈறிலாத் தொலைவில் (இயல்புநிலை)
= m_e = ⟨D¦f_e⟩
Total magnification: | மொத்த உருப்பெருக்கம்:
! m = m_om_e = \p{⟨L¦f_o⟩}\p{⟨D¦f_e⟩}`,
d:function(d,f){var y=170,xo=150,xe=390,i=f.i,xi=350,h=14,hi=48,xf=236,hf=hi*(xe-xf)/(xe-xi);d.a(1);d.l([14,y,570,y],'K',2.2);lens(d,xo,y,62,24);lens(d,xe,y,104,40);d.t(xo,y+94,'objective|பொருளருகு','K',17).t(xe+30,y-116,'eyepiece|கண்ணருகு','K',17);
 var u=(xi-xo)*h/hi,A=[xo-u,y-h],y1=y+(xe-xo)*h/u;d.v(A[0],y,A[0],A[1]+1,G,5).m(A[0]-6,A[1]-12,'A','K',21).m(A[0]-6,y+26,'B','K',21);
 var fo=u*(xi-xo)/(u+(xi-xo)),ya=y-h+(xe-xo)*h/fo,e=function(yy){return[570-26,yy+(yy-(y+hf))/(xe-xf)*(570-26-xe)]},p1=e(ya),p2=e(y1);
 ray(d,[A[0],A[1],xo,A[1],xi,y+hi,xe,ya,p1[0],p1[1]],Y,3.4,{g:i?1:d.p(1,1,.2,3.4),z:11});ray(d,[A[0],A[1],xo,y,xi,y+hi,xe,y1,p2[0],p2[1]],O,3.4,{g:i?1:d.p(1,1,.6,3.4),z:11});
 d.a(1,1,i?0:2.4).v(xi,y,xi,y+hi-1,R,5).m(xi-18,y+hi+8,'A′',R,21).m(xi-4,y-10,'B′',R,21);d.a(1,2);d.l([xe,ya,xf,y+hf],'M',2,{d:1}).l([xe,y1,xf,y+hf],'M',2,{d:1}).v(xf,y,xf,y+hf-1,P,6).m(xf-22,y+hf+4,'A″',P,22).m(xf-4,y-10,'B″',P,22);eye(d,552,p1[1]+2);
 if(i===1){d.a(2,2);d.c(xo+fo,y,5,B).c(xe-60,y,5,R);d.dm(xo,400,xo+fo,400,'f_o',B).dm(xo+fo,400,xe-60,400,'L',G).dm(xe-60,400,xe,400,'f_e',R).m(A[0]-26,y-2,'h',G,22).m(xi+18,y+hi/2+12,"h'",R,22);d.l([xo+fo,y,xo+fo,392],'M',1.6,{d:1}).l([xe-60,y,xe-60,392],'M',1.6,{d:1})}
 if(i===2)d.a(3).dm(xf,410,xe,410,'D','K');if(i===3)d.a(4).t(290,430,'image at infinity: relaxed eye|பிம்பம் ஈறிலாத் தொலைவில்: கண்ணுக்கு எளிது','K',19)}});

FM.q('u07-q14',{t:['Resolving power of a microscope','நுண்ணோக்கியின் பிரிதிறன்'],q:['Obtain the equation for resolving power of microscope.','நுண்ணோக்கி ஒன்றின் பிரிதிறனுக்கான கோவையைப் பெறுக.'],c:{'d_{min}':G,'r_0':R,β:P,a:B},
s:r`# What must a good microscope do? | நல்ல நுண்ணோக்கி என்ன செய்ய வேண்டும்?
~ $d_{min}$: smallest distance between two points that can be seen separately | $d_{min}$: தனித்தனியாகக் காணக்கூடிய இரு புள்ளிகளின் மிகக் குறைந்த இடைத்தொலைவு
It should not only magnify the object but also resolve two points separated by the smallest distance $d_{min}$. | அது பொருளைப் பெரிதாக்குவதோடு, $d_{min}$ என்ற மிகக் குறைந்த தொலைவில் உள்ள இரு புள்ளிகளையும் பிரித்துக்காட்ட வேண்டும்.
$d_{min}$ is the resolution. Its reciprocal is the resolving power. | $d_{min}$ பிரிப்பு; அதன் தலைகீழி பிரிதிறன்.
# Radius of the central maximum | மையப் பெருமத்தின் ஆரம்
Spatial resolution: $r_0$ = $⟨1.22λf¦a⟩$. In a microscope the image is formed at a distance $v$. So $f$ is replaced by $v$. | இடம்சார் பிரிப்பு: $r_0$ = $⟨1.22λf¦a⟩$. நுண்ணோக்கியில் பிம்பம் $v$ தொலைவில் ஏற்படுவதால் $f$ க்குப் பதில் $v$ இடப்படுகிறது.
= r_0 = ⟨1.22λv¦a⟩ #1
# Smallest distance on the object | பொருளில் மிகக் குறைந்த தொலைவு
The magnification is $m$ = $⟨r_0¦d_{min}⟩$. | உருப்பெருக்கம் $m$ = $⟨r_0¦d_{min}⟩$.
= d_{min} = ⟨r_0¦m⟩ = ⟨1.22λv¦am⟩ = ⟨1.22λu¦a⟩ "(m = v/u)"
The object is very near the focus: $u$ ≈ $f$. | பொருள் குவியத்துக்கு மிக அருகில்: $u$ ≈ $f$.
= d_{min} = ⟨1.22λf¦a⟩ #2
# In terms of the angle β | β கோணம் மூலம்
On the object side, 2tan $β$ ≈ 2sin $β$ = $⟨a¦f⟩$. | பொருள் உள்ள பக்கத்தில் 2tan $β$ ≈ 2sin $β$ = $⟨a¦f⟩$.
= d_{min} = ⟨1.22λ¦2sinβ⟩
# Oil immersed objective | எண்ணெய்யில் மூழ்கிய பொருளருகு லென்ஸ்
~ Oil makes $d_{min}$ smaller. | எண்ணெய் $d_{min}$ ஐக் குறைக்கிறது.
To reduce $d_{min}$ further, the objective is immersed in oil of refractive index $n$. | $d_{min}$ ஐ மேலும் குறைக்க, பொருளருகு லென்ஸை $n$ ஒளிவிலகல் எண் கொண்ட எண்ணெய்யில் மூழ்க வைக்கிறோம்.
= d_{min} = ⟨1.22λ¦2n sinβ⟩ = ⟨1.22λ¦2("NA")⟩
$n$ sin $β$ is called numerical aperture NA. | $n$ sin $β$ எண்ணியல் துளை NA எனப்படும்.
# Resolving power | பிரிதிறன்
! R_M = ⟨1¦d_{min}⟩ = ⟨2n sinβ¦1.22λ⟩ = ⟨2("NA")¦1.22λ⟩`,
d:function(d,f){var i=f.i,x=220,y=200,xo=90,xi=470;
 if(i===0){d.a(1);spots(d,150,200,14);spots(d,430,200,52);d.t(150,280,'not separate|பிரியவில்லை',R,21).t(430,280,'separate|பிரிந்தது',G,21).t(290,370,'Can we see two points?|இரு புள்ளிகள் தெரிகின்றனவா?','K',22);return}
 d.a(2);if(i>=4){d.a(5,1).r(xo-10,y-100,x-xo+4,200,'rgba(245,190,80,.35)',O,2).t(150,y+126,'oil (n)|எண்ணெய் (n)',O,20)}d.a(2);d.l([30,y,560,y],'K',2.2);lens(d,x,y,96,40);d.l([xo,y-90,xo,y+90],'M',2,{d:1}).l([xi,y-90,xi,y+90],'M',2,{d:1});d.c(xo,y,6,G).c(xo,y-9,4,G);ray(d,[xo,y,x,y-92,xi,y],Y,3.2);ray(d,[xo,y,x,y+92,xi,y],Y,3.2);
 d.c(xi,y,30,'#0b1220');for(var k=0;k<7;k++)d.c(xi,y,24-k*3,'rgba(255,226,130,'+(.12+k*.04)+')');d.t(xo-10,y-104,'object|பொருள்','K',18).t(xi,y-104,'image|பிம்பம்','K',18);
 d.dm(x+66,y-94,x+66,y+94,'a',B);d.a(2,1).dm(x,370,xi,370,'v','K').dm(xo,370,x,370,'u ≈ f','K').m(xi+48,y-14,'r_0',R,26).l([xi,y,xi,y-28],R,4);
 if(i>=2)d.a(3).m(xo-36,y-4,'d_{min}',G,20);if(i>=3)d.a(4,1).arc(xo,y,58,0,35,P,3.6).m(xo+74,y-14,'β',P,26);if(i===5)d.a(6,0).t(290,440,'smaller λ, bigger NA: better|λ குறைவு, NA அதிகம்: சிறந்தது','K',20)}});

FM.q('u07-q15',{t:['Astronomical telescope','வானியல் தொலைநோக்கி'],q:['Discuss about astronomical telescope.','வானியல் தொலைநோக்கி ஒன்றினைப் பற்றி விளக்குக.'],c:{α:G,β:R,'f_o':B,'f_e':P},
s:r`# Use | பயன்
~ Stars and planets are very far away. | விண்மீன்களும் கோள்களும் மிகத் தொலைவில் உள்ளன.
An astronomical telescope is used to get the magnification of distant objects like stars, planets and the moon. The image formed is inverted. | விண்மீன்கள், கோள்கள், நிலவு போன்ற தொலைவிலுள்ள வான்பொருள்களை உருப்பெருக்கம் செய்து காண வானியல் தொலைநோக்கி பயன்படுகிறது. இதில் தோன்றும் பிம்பம் தலைகீழானது.
# Construction | அமைப்பு
The objective has a long focal length and a much larger aperture than the eyepiece. | பொருளருகு லென்ஸ் நீண்ட குவியத்தூரமும், கண்ணருகு லென்ஸை விடப் பெரிய துளையும் கொண்டது.
# Working | செயல்பாடு
~ Parallel rays come from the distant object. | தொலைவிலுள்ள பொருளிலிருந்து இணைக்கதிர்கள் வருகின்றன.
Light from a distant object enters the objective. A real image A′B′ is formed in the tube at its focal point. | தொலைவிலுள்ள பொருளின் ஒளி, பொருளருகு லென்ஸ் வழியே நுழைந்து அதன் குவியத்தில் A′B′ என்ற மெய்பிம்பத்தை ஏற்படுத்துகிறது.
The eyepiece magnifies this image and gives a final inverted image. | கண்ணருகு லென்ஸ் இப்பிம்பத்தை உருப்பெருக்கித் தலைகீழான இறுதிப் பிம்பத்தைத் தருகிறது.
# Magnification | உருப்பெருக்கம்
It is the ratio of the angle $β$ subtended by the image to the angle $α$ subtended by the object with the principal axis. | பிம்பம் ஏற்படுத்தும் கோணம் $β$ க்கும், பொருள் முதன்மை அச்சுடன் ஏற்படுத்தும் கோணம் $α$ க்கும் உள்ள விகிதமே உருப்பெருக்கம்.
= m = ⟨β¦α⟩
From the figure, | படத்திலிருந்து,
= α = ⟨h¦f_o⟩ , β = ⟨h¦f_e⟩
= m = ⟨h/f_e¦h/f_o⟩
! m = ⟨f_o¦f_e⟩
# Length of the telescope | தொலைநோக்கியின் நீளம்
Approximate length of the telescope: | தொலைநோக்கியின் தோராய நீளம்:
! L = f_o + f_e`,
d:function(d,f){var i=f.i,y=190,xo=120,F=250,fe=66,xi=xo+F,xe=xi+fe,sl=.16,h=F*sl,g=i<=2?d.p(3,1,.2,3):1;
 if(i===0){d.a(1);d.r(0,20,580,400,'#0f1a33',null,0,12);for(var k=0;k<46;k++)d.c((k*k*37+k*91)%566+7,30+(k*k*53+k*29)%380,1+k%3*.8,'#fff',null,0,.6+.4*S(f.c*2+k));d.c(440,120,46,'#f3ead0').c(424,108,8,'#ddd0ac').c(452,134,11,'#ddd0ac').c(446,98,5,'#ddd0ac');d.x('<g transform="translate(180 300) rotate(-34)">').r(-90,-24,180,48,'#cfd8e6','K',3,4).r(86,-32,20,64,'#8a94a6','K',3,3).r(-134,-14,46,28,'#8a94a6','K',3,3).x('</g>').l([180,320,130,416],'#cfd8e6',7).l([180,320,232,416],'#cfd8e6',7);return}
 d.a(2);d.l([20,y,570,y],'K',2.2);lens(d,xo,y,108,38);lens(d,xe,y,74,30);d.t(xo,y+136,'objective|பொருளருகு','K',18).t(xe,y+104,'eyepiece|கண்ணருகு','K',18);
 if(i>=2){[[-66,Y],[0,O],[66,Y]].forEach(function(z){var y0=y+z[0],ye=y+h+(y+h-y0)/F*fe,s2=-h/fe;d.a(3);ray(d,[20,y0-(xo-20)*sl,xo,y0,xi,y+h,xe,ye,556,ye+(556-xe)*s2],z[1],3.4,{g:g,z:11})});d.a(3,1,i===2?2:0).v(xi,y,xi,y+h-1,R,5).m(xi-16,y+h+16,'A′',R,22).m(xi-4,y-10,'B′',R,22)}
 if(i>=3){d.a(4,1).arc(xo,y,76,-Math.atan(sl)/D,0,G,3.4).m(xo+100,y+30,'α',G,26).arc(xe,y,34,180,180+Math.atan(h/fe)/D,R,3.4).m(xe-46,y+24,'β',R,24).l([xi,y+h,xe,y],'M',2,{d:1}).m(xi+12,y+h/2+16,'','K');d.a(4,2).m(xi-14,y+24,'h',R,22)}
 if(i!==2)d.a(i===1?2:i+1,i===1?1:0).dm(xo,370,xi,370,'f_o',B).dm(xi,370,xe,370,'f_e',P);if(i===4)d.a(5).dm(xo,420,xe,420,'L = f_o + f_e','K')}});

FM.q('u07-q16',{t:['Spectrometer: parts and adjustments','நிறமாலைமானி: பாகங்களும் சீரமைப்புகளும்'],q:['Mention different parts of spectrometer and explain the preliminary adjustments.','நிறமாலைமானி ஒன்றின் வெவ்வேறு பாகங்களைக் கூறி, நிறமாலைமானியின் தொடக்கச் சீரமைவுகளைப் பற்றி விளக்குக.'],c:{},
s:r`# Spectrometer | நிறமாலைமானி
~ Three parts: collimator, prism table, telescope | மூன்று பாகங்கள்: இணையாக்கி, முப்பட்டக மேடை, தொலைநோக்கி
It is used to analyse the spectra of different sources of light, to measure the wavelength of different colours and to measure the refractive index of the material of a prism. | பல்வேறு ஒளிமூலங்களின் நிறமாலைகளை ஆராயவும், வெவ்வேறு வண்ணங்களின் அலைநீளத்தை அளக்கவும், முப்பட்டகப் பொருளின் ஒளிவிலகல் எண்ணைக் காணவும் இது பயன்படுகிறது.
# (i) Collimator | (i) இணையாக்கி
~ It gives a parallel beam of light. | இது இணை ஒளிக்கற்றையைத் தருகிறது.
It has a convex lens and a vertical slit of adjustable width which faces the source. The slit is kept at the focus of the lens. The collimator is rigidly fixed to the base. | இதில் ஒரு குவிலென்ஸும், ஒளிமூலத்தை நோக்கிய, அகலத்தை மாற்றக்கூடிய செங்குத்துப் பிளவும் உள்ளன. பிளவு லென்ஸின் குவியத்தில் வைக்கப்படுகிறது. இணையாக்கி அடிபாகத்துடன் உறுதியாகப் பொருத்தப்பட்டுள்ளது.
# (ii) Prism table | (ii) முப்பட்டக மேடை
It is used for mounting the prism, grating etc. It has two circular discs with three levelling screws. It can be rotated and its position is read from two verniers $V_1$ and $V_2$. | முப்பட்டகம், கீற்றணி போன்றவற்றைப் பொருத்த இது பயன்படுகிறது. மூன்று சரிசெய்யும் திருகுகளுடன் கூடிய இரு வட்டத் தட்டுகள் உள்ளன. இதைச் சுழற்றலாம்; இதன் நிலையை $V_1$, $V_2$ என்ற இரு வெர்னியர்களால் அறியலாம்.
# (iii) Telescope | (iii) தொலைநோக்கி
~ It is an astronomical telescope with cross wires. | இது குறுக்குக் கம்பிகள் கொண்ட வானியல் தொலைநோக்கி.
It has an eyepiece with cross wires at one end and an objective at the other end. It is attached to a circular scale and both can be rotated together. | ஒரு முனையில் குறுக்குக் கம்பிகளுடன் கூடிய கண்ணருகு லென்ஸும், மறுமுனையில் பொருளருகு லென்ஸும் உள்ளன. இது வட்ட அளவுகோலுடன் இணைக்கப்பட்டு, இரண்டும் சேர்ந்து சுழலும்.
Radial screws fix the telescope and the prism table. Tangential screws are for fine adjustment. | ஆரத் திருகுகள் தொலைநோக்கியையும் மேடையையும் நிலைநிறுத்தும். தொடுகோட்டுத் திருகுகள் நுட்பமாகச் சரிசெய்ய உதவும்.
# Adjustment of eyepiece and telescope | கண்ணருகு லென்ஸ், தொலைநோக்கிச் சீரமைப்பு
~ The circle shows what we see in the telescope. | வட்டம், தொலைநோக்கியில் நாம் காண்பதைக் காட்டுகிறது.
**(a) Eyepiece:** the telescope is turned towards an illuminated surface. The eyepiece is moved to and fro until the cross wires are clearly seen. | **(அ) கண்ணருகு லென்ஸ்:** தொலைநோக்கியை ஒளியூட்டப்பட்ட பரப்பை நோக்கித் திருப்பி, குறுக்குக் கம்பிகள் தெளிவாகத் தெரியும் வரை கண்ணருகு லென்ஸை முன்னும் பின்னும் நகர்த்த வேண்டும்.
**(b) Telescope:** it is focused on a distant object to get a clear image on the cross wires. Now it receives parallel rays. | **(ஆ) தொலைநோக்கி:** தொலைவிலுள்ள பொருளின் தெளிவான பிம்பம் குறுக்குக் கம்பியில் விழுமாறு சரிசெய்ய வேண்டும். இப்போது அது இணைக்கதிர்களை ஏற்கும்.
# Adjustment of collimator and prism table | இணையாக்கி, முப்பட்டக மேடைச் சீரமைப்பு
**(c) Collimator:** the telescope is brought in line with the collimator. The distance between the slit and the lens is adjusted until a clear image of the slit is seen at the cross wires. | **(இ) இணையாக்கி:** தொலைநோக்கியை இணையாக்கிக்கு நேராகக் கொண்டுவந்து, பிளவின் தெளிவான பிம்பம் குறுக்குக் கம்பியில் தெரியும் வரை பிளவுக்கும் லென்ஸுக்கும் இடைத்தொலைவைச் சரிசெய்ய வேண்டும்.
**(d) Prism table:** it is made horizontal by adjusting the levelling screws, using a spirit level. | **(ஈ) முப்பட்டக மேடை:** இரசமட்டத்தைப் பயன்படுத்தி, சரிசெய்யும் திருகுகளால் மேடையைக் கிடைமட்டமாக்க வேண்டும்.`,
d:function(d,f){var i=f.i,on=function(k){return i===0||i>3||i===k?1:.28};
 d.a(1);d.r(210,400,160,18,'#33415c',null,0,4).r(278,240,24,160,'#5b6b86','K',2);
 d.a(1).g=1;d.x('<g opacity="'+on(1)+'">').r(40,146,170,44,'#cfd8e6','K',3,5).r(28,152,14,32,'#33415c').path('M206,142 q14,26 0,52 q-14,-26 0,-52 Z',B,2.6,{f:'#bcd8fb'}).l([126,190,126,300,280,340],'#5b6b86',9).x('</g>');
 d.x('<g opacity="'+on(2)+'">').r(232,226,116,10,'#aeb9ca','K',2.4,3).r(232,246,116,10,'#aeb9ca','K',2.4,3);[244,290,336].forEach(function(q){d.l([q,236,q,246],'K',4)});d.path('M290,150 L326,224 H254 Z',B,3,{f:'#d5e6fc'}).x('</g>');
 d.x('<g opacity="'+on(3)+'">').r(372,146,150,44,'#b9cdf0','K',3,5).r(520,154,34,28,'#33415c','K',2,3).path('M376,140 q14,28 0,56 q-14,-28 0,-56 Z',B,2.6,{f:'#bcd8fb'}).l([450,190,450,300,300,350],'#5b6b86',9).r(200,346,180,14,'#dfe4ec','K',2.4,3).x('</g>');
 if(i<4){d.a(1,1);if(on(1)>.5)d.t(122,126,'collimator|இணையாக்கி','K',19).t(50,216,'slit|பிளவு',O,17).t(206,216,'lens|லென்ஸ்',O,17);if(on(2)>.5)d.t(290,132,'prism table|முப்பட்டக மேடை','K',18);if(on(3)>.5)d.t(456,126,'telescope|தொலைநோக்கி','K',19);if(i===3)d.t(524,216,'eyepiece|கண்ணருகு லென்ஸ்',O,15).t(392,216,'objective|பொருளருகு லென்ஸ்',O,15).t(120,358,'scale|அளவுகோல்',O,18);if(i===2)d.t(410,254,'screws|திருகுகள்',O,18);if(i===1){d.a(2);lamp(d,14,168);[156,168,180].forEach(function(q){d.l([212,q,372,q],Y,2.6).hd(270,q,0,Y,10)});d.l([42,168,206,150],Y,2).l([42,168,206,186],Y,2)}}
 else{var cx=290,cy=74,sharp=i===4?d.p(5,1,1,2.4):1,im=i===4?d.p(5,2,.6,2.4):d.p(6,1,.8,2.6);d.a(i+1);d.c(cx,cy,64,'#fffbe8','K',4);var bl=function(p,w,c,q){for(var z=0;z<4;z++)d.l(p.map(function(v,j){return v+(1-q)*(z-1.5)*4*(j%2?.4:1)}),c,w,{op:.25+.75*q*(z===1?1:.0)+(1-q)*.1})};
  if(i===4){if(im>0){d.x('<g opacity="'+(.25+.75*im)+'">').path('M250,110 L276,70 L290,92 L306,60 L336,110 Z',G,2,{f:'#bfe3c9'}).x('</g>')}}else{for(var z=0;z<5;z++){var w=4+(1-im)*(6+z*8);d.r(cx-w/2,cy-46,w,92,'rgba(227,154,0,'+(im>.95&&z?0:.12+.88*im*(z?0:1))+')')}}
  bl([cx-60,cy,cx+60,cy],2.4,'K',sharp);bl([cx,cy-60,cx,cy+60],2.4,'K',sharp);d.t(cx+150,cy+6,'view|தோற்றம்','M',18);if(i===5){d.a(6,2).r(252,206,76,16,'#f6e58d','K',2,7).c(290+22*(1-d.p(6,2,.4,2)),214,6,'#7ed6a5','K',1.6)}}}});

FM.q('u07-q17',{t:['Refractive index of a prism by spectrometer','நிறமாலைமானியால் முப்பட்டகத்தின் ஒளிவிலகல் எண்'],q:['Explain the experimental determination of refractive index of the material of the prism using spectrometer.','நிறமாலைமானியைக் கொண்டு, முப்பட்டகப் பொருளின் ஒளிவிலகல் எண்ணைக் காணும் சோதனையை விவரி.'],c:{A:G,D:R},
s:r`# What we must measure | அளக்க வேண்டியவை
~ $A$: angle of the prism, $D$: angle of minimum deviation | $A$: முப்பட்டகக் கோணம், $D$: சிறும திசைமாற்றக் கோணம்
The preliminary adjustments of the spectrometer are done. Then $A$ and $D$ are measured. | நிறமாலைமானியின் தொடக்கச் சீரமைப்புகளைச் செய்த பின் $A$, $D$ ஆகியவற்றை அளக்க வேண்டும்.
# (i) Angle of the prism A | (i) முப்பட்டகக் கோணம் A
~ Light is reflected by both faces. | இரு முகங்களும் ஒளியை எதிரொளிக்கின்றன.
The prism is placed on the prism table with its refracting angle $A$ facing the collimator. The slit is illuminated by sodium light. | ஒளிவிலகு கோணம் $A$ இணையாக்கியைப் பார்க்குமாறு முப்பட்டகத்தை மேடை மீது வைக்க வேண்டும். பிளவு சோடிய ஒளியால் ஒளியூட்டப்படுகிறது.
The parallel rays fall on the faces AB and AC and get reflected. | இணைக்கதிர்கள் AB, AC முகங்களில் விழுந்து எதிரொளிக்கின்றன.
The telescope is turned to the positions $T_1$ and $T_2$ to see the reflected images. The two readings are noted. | எதிரொளித்த பிம்பங்களைக் காண, தொலைநோக்கியை $T_1$, $T_2$ நிலைகளுக்குத் திருப்பி இரு அளவீடுகளையும் குறிக்க வேண்டும்.
= "Difference|வேறுபாடு" = 2A
Half of this value gives $A$. | இம்மதிப்பில் பாதி $A$.
# (ii) Angle of minimum deviation D | (ii) சிறும திசைமாற்றக் கோணம் D
~ At one stage the image stops and turns back. | ஒரு கட்டத்தில் பிம்பம் நின்று திரும்புகிறது.
The prism is placed so that light falls on one refracting face. The refracted image is seen through the telescope. | ஒளி ஒரு ஒளிவிலகு முகத்தில் விழுமாறு முப்பட்டகத்தை வைத்து, விலகிய பிம்பத்தைத் தொலைநோக்கி வழியே காண வேண்டும்.
The prism table alone is rotated so that the deviation decreases. At one stage the image stops and returns. This is the minimum deviation position. The reading is noted. | திசைமாற்றக் கோணம் குறையுமாறு மேடையை மட்டும் சுழற்ற வேண்டும். ஒரு கட்டத்தில் பிம்பம் நின்று திரும்பும். இதுவே சிறும திசைமாற்ற நிலை. அளவீட்டைக் குறிக்க வேண்டும்.
The prism is removed. The telescope is turned to receive the direct ray and the reading is noted. | முப்பட்டகத்தை நீக்கி, நேரடிக் கதிரைக் காணுமாறு தொலைநோக்கியைத் திருப்பி அளவீட்டைக் குறிக்க வேண்டும்.
The difference between the two readings gives $D$. | இரு அளவீடுகளின் வேறுபாடு $D$.
# Refractive index | ஒளிவிலகல் எண்
! n = ⟨sin\p{⟨A + D¦2⟩}¦sin\p{⟨A¦2⟩}⟩
The refractive index of a liquid may be found in the same way using a hollow prism filled with the liquid. | திரவத்தை நிரப்பிய உள்ளீடற்ற முப்பட்டகத்தைக் கொண்டு இதே முறையில் திரவத்தின் ஒளிவிலகல் எண்ணையும் காணலாம்.`,
d:function(d,f){var i=f.i,x=290,y=215;d.a(1);specTop(d);d.t(392,80,'collimator|இணையாக்கி','K',20);
 if(i<2){var s=66,p=[[x,y-40],[x-38,y+26],[x+38,y+26]];d.path('M'+p[0]+' L'+p[1]+' L'+p[2]+' Z',B,3,{f:'#d5e6fc'}).m(x,y-48,'A',G,23).m(x-50,y+38,'B','K',19).m(x+50,y+38,'C','K',19);d.arc(x,y-40,20,240,300,G,3);
  if(i===1){var tt=60;[-1,1].forEach(function(q){var hx=x+q*14,hy=y-40+14*1.73,e=[hx+q*170*S(tt*D),hy+170*C(tt*D)];d.a(2,2);ray(d,[hx,y-88,hx,hy,hx+q*66*S(tt*D),hy+66*C(tt*D)],Y,4,{z:11});d.a(2,3,q>0?1.2:0);tube(d,hx,hy,-q*tt,96,176,38,'#b9cdf0');d.m(e[0]+q*30,e[1]+44,q<0?'T_1':'T_2','K',25)});d.a(2,4).arc(x,y-10,150,212,328,G,4).m(x,y+178,'2A',G,30)}return}
 var dm=48,rot=i===2?(f.t<d.tm(3,2)?34:34*(1-d.p(3,2,.4,3))):0,dev=dm+rot*.6;d.a(3);d.x('<g transform="rotate('+(dm/2+rot*.5)+' '+x+' '+y+')">').path('M'+(x+44)+','+y+' L'+(x-26)+','+(y-40)+' L'+(x-26)+','+(y+40)+' Z',B,3,{f:'#d5e6fc'}).x('</g>');
 var e=pol(x,y,-dev,92);d.l([x,y-88,x,y-12],Y,4).hd(x,y-60,90,Y,12).l([x,y-12,x-6,y+10],Y,4);ray(d,[x-6,y+10,e[0],e[1]],Y,4,{z:11});d.l([x,y+10,x,y+200],'M',2.2,{d:1});tube(d,x,y,dev,96,184,38,'#b9cdf0');if(i===3||d.p(3,3)>0){d.a(i===3?4:3,i===3?0:3);d.x('<g opacity=".45">');tube(d,x,y,0,96,184,38,'#b9cdf0');d.x('</g>');d.t(x+94,y+170,'direct ray|நேரடிக் கதிர்','K',18)}
 d.a(i===3?4:3,i===3?0:4).arc(x,y,86,270-dev,270,R,4).m(x-40,y+116,'D',R,30);d.a(3,1);if(i===2)d.t(98,y-4,rot>1?'deviation decreases|கோணம் குறைகிறது':'minimum|சிறுமம்',rot>1?'K':R,19)}});
})();
