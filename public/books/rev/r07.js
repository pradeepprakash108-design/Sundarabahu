/* Revision notes, 2 marks: Define */
(function(){var r=String.raw,k=RK,q=k.q,B=k.B,G=k.G,R=k.R,O=k.O,P=k.P,M=k.M,K=k.K;
q('r07-q1',1,'Electric flux|மின்பாயம்','Define electric flux. Give its unit.|மின்பாயம் – வரையறு. அதன் அலகைத் தருக.',r`#D
~ More field lines through the area means more flux. | பரப்பின் வழியே அதிகப் புலக்கோடுகள் சென்றால் மின்பாயமும் அதிகம்.
The number of electric field lines crossing a given area kept normal to the electric field lines is called electric flux. | மின்புலக்கோடுகளுக்குச் செங்குத்தாக உள்ள ஒரு பரப்பின் வழியே பாயும் மின்புலக்கோடுகளின் எண்ணிக்கை மின்பாயம் எனப்படும்.
! Φ_E = \v{E} . \v{A} = EA cos θ
#U
N m$^2$ C$^{-1}$`,function(d){d.a(1,0,-9);[70,110,150,190,230].forEach(function(y){d.v(40,y,540,y,P,3.4)});d.l([250,40,330,80,330,300,250,260,250,40],B,3.4,{f:'rgba(29,78,216,.16)'});[110,150,190,230].forEach(function(y){d.l([290,y,480,y],P,3.4)});d.m(556,120,r`\v{E}`,P,27).t(290,334,'area A|பரப்பு A',B,20)});
q('r07-q2',1,'Quantisation of charge|மின்னூட்டத்தின் குவாண்டமாக்கல்','What is meant by quantisation of charges?|மின்துகள்களின் குவாண்டமாக்கல் என்றால் என்ன?',r`#D
~ Charge comes in packets of $e$: 1$e$, 2$e$, 3$e$ ... never 1.5$e$. | மின்னூட்டம் $e$ இன் முழு மடங்காகவே இருக்கும்: 1$e$, 2$e$, 3$e$ ...
The charge $q$ on any object is an integral multiple of the fundamental unit of charge $e$. | எந்தவொரு பொருளின் மின்னூட்டமும் $q$, அடிப்படை மின்னூட்டம் $e$ இன் முழு எண் மடங்காகவே இருக்கும்.
#F
! q = ne
$n$ = 0, ±1, ±2, ... and $e$ = $1.6 × 10^{-19}$ C | $n$ = 0, ±1, ±2, ...; $e$ = $1.6 × 10^{-19}$ C`,function(d){d.a(1,1);[1,2,3].forEach(function(n){for(var i=0;i<n;i++)d.q(120+i*64,n*84-14,'-',22);d.m(420,n*84-4,n+'e',B,30).t(500,n*84-7,'✓',G,32)});d.a(1,1,1.2).q(120,322,'-',22).path('M206,300 a22,22 0 0 0 0,44 Z',B,0,{f:B}).m(420,332,'1.5e',M,30).t(500,330,'✗',R,30)});
q('r07-q3',2,'Current density|மின்னோட்ட அடர்த்தி','Define current density. Give its unit.|மின்னோட்ட அடர்த்தி – வரையறு. அதன் அலகைத் தருக.',r`#D
~ Same current in a thin wire gives more current density. | மெல்லிய கம்பியில் அதே மின்னோட்டம் அதிக அடர்த்தியைத் தரும்.
The current per unit area of cross section of the conductor is called current density. | கடத்தியின் ஓரலகு குறுக்குவெட்டுப் பரப்பின் வழியே பாயும் மின்னோட்டம் மின்னோட்ட அடர்த்தி எனப்படும்.
! J = ⟨I¦A⟩
#U
A m$^{-2}$`,function(d){d.a(1,0,-9).path('M110,110 H470 a26,70 0 0 1 0,140 H110 a26,70 0 0 1 0,-140 Z','#c98a4b',3,{f:'#fbead3'}).path('M470,110 a26,70 0 0 0 0,140','#c98a4b',2.4,{d:1}).path('M290,110 a26,70 0 0 1 0,140 a26,70 0 0 1 0,-140 Z',B,3,{f:'rgba(29,78,216,.18)'});d.a(1,1);[140,180,220].forEach(function(y){d.v(140,y,240,y,R,4).v(330,y,430,y,R,4)});d.m(186,90,'I',R,29).t(290,290,'area A|பரப்பு A',B,20)});
q('r07-q4',1,'Dielectric breakdown|மின்காப்பு முறிவு','What is dielectric breakdown?|மின்காப்பு முறிவு என்றால் என்ன?',r`#D
~ Example: lightning. Dry air breaks down at $3 × 10^6$ V m$^{-1}$. | எ.கா: மின்னல். உலர்ந்த காற்று $3 × 10^6$ V m$^{-1}$ இல் முறிவடையும்.
When the external electric field is very large, the bound charges of the dielectric become free charges and the dielectric starts to conduct electricity. This is dielectric breakdown. | புற மின்புலம் மிக அதிகமாக இருக்கும்போது, மின்காப்பின் கட்டுண்ட மின்துகள்கள் கட்டுறா மின்துகள்களாக மாறி, மின்காப்பு மின்சாரத்தைக் கடத்தத் தொடங்கும். இதுவே மின்காப்பு முறிவு.`,function(d){d.a(1,0,-9);k.plates(d,170,60,240,220,5);d.r(186,66,208,208,'#f3ecd8','#b9a26a',2.4);d.a(1,1).l([180,120,250,150,232,176,300,190,286,214,398,236],'#f0a417',7).l([180,120,250,150,232,176,300,190,286,214,398,236],'#fff',2).t(290,318,'dielectric starts to conduct|மின்காப்பு கடத்தத் தொடங்கும்',R,20).v(220,40,360,40,P,4).m(386,46,r`\v{E}`,P,26)});
q('r07-q5',1,'Electric potential|மின்னழுத்தம்','Define electric potential.|நிலை மின்னழுத்தம் – வரையறு.',r`#D
~ Bring +1 C from infinity to the point P. | +1 C மின்துகளை ஈறிலாத் தொலைவிலிருந்து P க்குக் கொண்டு வருக.
The electric potential at a point P is the work done by an external force to bring a unit positive charge with constant velocity from infinity to the point P. | ஓரலகு நேர் மின்துகளை ஈறிலாத் தொலைவிலிருந்து P என்ற புள்ளிக்கு மாறாத் திசைவேகத்தில் கொண்டு வர, புறவிசை செய்யும் வேலை, அப்புள்ளியின் மின்னழுத்தம் எனப்படும்.
#U
volt (V) or J C$^{-1}$ | வோல்ட் (V) அல்லது J C$^{-1}$`,function(d,f){var x=510-(f.c*50%210);d.a(1,0,-9).q(90,170,'+',36).m(90,240,'Q',R,28).c(270,170,7,K).m(270,212,'P',K,28).l([270,170,560,170],M,2.4,{d:1}).t(520,226,'from/infinity|ஈறிலாத்/தொலைவு',M,18);d.a(1,1).q(x,170,'+',16).v(500,118,330,118,G,6).t(415,92,'work done W|செய்யப்படும் வேலை W',G,20)});
q('r07-q6',3,'Magnetic flux density|காந்தப்பாய அடர்த்தி','Define magnetic flux density. Give its unit.|காந்தப்பாய அடர்த்தி – வரையறு. அதன் அலகைத் தருக.',r`#D
~ Crowded lines: strong field. | நெருக்கமான கோடுகள்: வலிமையான புலம்.
The number of magnetic field lines crossing unit area kept normal to the direction of the lines is called magnetic flux density. | காந்தப்புலக் கோடுகளுக்குச் செங்குத்தாக உள்ள ஓரலகு பரப்பைக் கடக்கும் காந்தப்புலக் கோடுகளின் எண்ணிக்கை காந்தப்பாய அடர்த்தி எனப்படும்.
! B = ⟨Φ_B¦A⟩
#U
tesla (T) or Wb m$^{-2}$ | டெஸ்லா (T) அல்லது Wb m$^{-2}$`,function(d){d.a(1,0,-9);[60,96,132,168,204,240,276].forEach(function(y){d.v(40,y,540,y,B,3)});d.l([270,86,330,116,330,226,270,196,270,86],R,3.4,{f:'rgba(194,38,27,.18)'});[132,168,204].forEach(function(y){d.l([300,y,470,y],B,3)});d.m(556,110,r`\v{B}`,B,28).t(300,322,'area 1 m²|பரப்பு 1 m²',R,20)});
q('r07-q7',1,'Electric dipole moment|மின் இருமுனைத் திருப்புத்திறன்','Define electric dipole moment. Give its unit.|மின் இருமுனைத் திருப்புத்திறன் – வரையறு. அதன் அலகைத் தருக.',r`#D
~ $\v{p}$ points from the negative charge to the positive charge. | $\v{p}$ இன் திசை: எதிர் மின்துகளிலிருந்து நேர் மின்துகளை நோக்கி.
It is the product of the magnitude of one of the charges and the distance between them. | ஒரு மின்துகளின் மின்னூட்ட மதிப்பிற்கும், இரு மின்துகள்களுக்கு இடையேயான தொலைவிற்கும் உள்ள பெருக்கற்பலன் மின் இருமுனைத் திருப்புத்திறன் எனப்படும்.
! p = q × 2a
#U
coulomb metre (C m) | கூலூம் மீட்டர் (C m)`,function(d){d.a(1,0,-9).l([150,160,430,160],M,3).q(150,160,'-',32).q(430,160,'+',32).m(150,230,'−q',B,28).m(430,230,'+q',R,28).a(1,1).dm(150,280,430,280,'2a').v(210,100,370,100,P,7).m(290,78,r`\v{p}`,P,30)});
q('r07-q8',4,'Phasor|கட்ட வெக்டர்','What are phasors?|கட்ட வெக்டர்கள் என்றால் என்ன?',r`#D
~ The height of the rotating arrow gives the value of the voltage at that time. | சுழலும் அம்பின் உயரம், அந்நேரத்து மின்னழுத்தத்தைத் தரும்.
A sinusoidal alternating voltage (or current) can be represented by a vector which rotates about the origin in the anti-clockwise direction with a constant angular velocity $ω$. Such a rotating vector is called a phasor. | சைன் வடிவ மாறுதிசை மின்னழுத்தத்தை (அல்லது மின்னோட்டத்தை), மாறாத கோணத் திசைவேகம் $ω$ உடன் ஆதியைப் பொருத்து இடஞ்சுழியாகச் சுழலும் வெக்டரால் குறிப்பிடலாம். இவ்வெக்டர் கட்ட வெக்டர் எனப்படும்.`,function(d,f){var a=(f.c*.7+.8)%6.283,X=140,Y=180,r1=100,ex=X+r1*Math.cos(a),ey=Y-r1*Math.sin(a);d.a(1,0,-9).c(X,Y,r1,0,M,2,1).l([30,Y,560,Y],M,2).l([300,60,300,300],M,2);d.a(1,1).cv(function(u){return Math.sin(u)},0,6.283,function(u){return 300+u*40},function(y){return Y-y*r1},B,4).v(X,Y,ex,ey,R,6,{full:1}).l([ex,ey,300+a*40,Y-r1*Math.sin(a)],M,2,{d:1}).c(300+a*40,Y-r1*Math.sin(a),8,R).m(X+62,Y-r1-14,'ω',P,28).arc(X,Y,r1+14,40,70,P,3.4).hd(X+(r1+14)*Math.cos(1.22),Y-(r1+14)*Math.sin(1.22),200,P,10).m(430,60,'V_m sin ωt',B,24)});
q('r07-q9',7,'Fresnel’s distance|ப்ரெனல் தொலைவு','What is Fresnel’s distance? Give its equation.|ப்ரெனல் தொலைவு என்றால் என்ன? அதன் சமன்பாட்டைத் தருக.',r`#D
~ Before $z$ light goes straight. After $z$ it spreads. | $z$ வரை ஒளி நேராகச் செல்லும்; அதன் பின் விரியும்.
Fresnel’s distance is the distance up to which ray optics is obeyed. Beyond it, ray optics is not obeyed but wave optics becomes important. | கதிர் ஒளியியல் எந்தத் தொலைவு வரை பொருந்துமோ, அத்தொலைவு ப்ரெனல் தொலைவு எனப்படும். அதற்கு அப்பால் அலை ஒளியியல் முக்கியத்துவம் பெறும்.
#F
! z = ⟨a^2¦2λ⟩
$a$ is the width of the slit. | $a$ என்பது பிளவின் அகலம்.`,function(d){d.a(1,0,-9).l([130,30,130,130],K,8).l([130,230,130,330],K,8).dm(104,136,104,224,'a',null,-24);d.a(1,1);[[136,30],[165,62],[195,62],[224,30]].forEach(function(p,i){var y=p[0];d.l([20,y,130,y,340,y,560,y+(i-1.5)*46],'#e2574c',3)});d.l([340,60,340,300],M,2.4,{d:1}).dm(130,300,340,300,'z').t(236,76,'ray optics|கதிர் ஒளியியல்',B,18).t(462,44,'wave optics|அலை ஒளியியல்',P,18)});
q('r07-q10',4,'Eddy currents|சுழல் மின்னோட்டங்கள்','What are eddy currents?|சுழல் மின்னோட்டங்கள் என்றால் என்ன?',r`#D
~ They look like whirlpools in water. | இவை நீரில் தோன்றும் சுழல்களைப் போல இருக்கும்.
When the magnetic flux linked with a conductor in the form of a sheet or plate changes, currents are induced in it in concentric circular paths. These are eddy currents (or) Foucault currents. | தகடு வடிவக் கடத்தியுடன் தொடர்புடைய காந்தப்பாயம் மாறும்போது, அதில் பொதுமைய வட்டப் பாதைகளில் மின்னோட்டங்கள் தூண்டப்படும். இவை சுழல் மின்னோட்டங்கள் (அல்லது) ஃபோகால்ட் மின்னோட்டங்கள் எனப்படும்.`,function(d,f){d.a(1,0,-9).l([70,250,190,170,520,170,400,250,70,250],'#6d7b8f',3,{f:'#dbe1ea'}).l([70,250,70,266,400,266,520,186,520,170],'#6d7b8f',3).l([400,250,400,266],'#6d7b8f',3).mag(295,64,60,84,'NS',90);d.a(1,1);[36,64,92].forEach(function(a,i){var w=f.c*1.6+i;d.path('M'+(295-a)+',210 a'+a+','+a*.32+' 0 1 0 '+2*a+',0 a'+a+','+a*.32+' 0 1 0 '+-2*a+',0',R,3.4).c(295+a*Math.cos(w),210-a*.32*Math.sin(w),6,R)});d.t(290,318,'eddy currents|சுழல் மின்னோட்டங்கள்',R,20).t(410,84,'moving/magnet|நகரும்/காந்தம்',K,18).v(350,40,350,96,K,4)});
q('r07-q11',9,'Half-life|அரை ஆயுட்காலம்','What is half-life of a nucleus? Give its expression.|அரை ஆயுட்காலம் – வரையறு. அதன் சமன்பாட்டைத் தருக.',r`#D
~ After one half-life, half of the nuclei are left. | ஓர் அரை ஆயுட்காலத்திற்குப் பின் பாதி அணுக்கருக்கள் மீதம் இருக்கும்.
Half-life is the time required for the number of atoms initially present to reduce to one half of the initial amount. | தொடக்கத்தில் உள்ள அணுக்களின் எண்ணிக்கை, அதில் பாதியாகக் குறைய ஆகும் காலம் அரை ஆயுட்காலம் எனப்படும்.
#F
! T_{1/2} = ⟨0.6931¦λ⟩`,function(d){var X=function(x){return 90+x*140},Y=function(y){return 296-y*230};d.a(1,0,-9).ax(90,296,460,270,'t','N').a(1,1,0,1.6).cv(function(x){return Math.pow(.5,x)},0,3.1,X,Y,B,5);d.a(1,1,.8);[[1,.5,'T','⟨'],[2,.25],[3,.125]].forEach(function(p,i){d.l([X(0),Y(p[1]),X(p[0]),Y(p[1]),X(p[0]),Y(0)],M,2,{d:1}).c(X(p[0]),Y(p[1]),7,R).m(X(p[0]),328,(i?i+1:'')+'T_{1/2}',R,22)});d.m(80,74,'N_0',B,23,'end').m(80,189,'N_0/2',B,21,'end').m(80,246,'N_0/4',B,21,'end')});
q('r07-q12',9,'Mean life|சராசரி ஆயுட்காலம்','What is mean life of a nucleus? Give its expression.|சராசரி ஆயுட்காலம் – வரையறு. அதன் சமன்பாட்டைத் தருக.',r`#D
~ Some nuclei decay early, some late. We take the average. | சில அணுக்கருக்கள் விரைவில், சில தாமதமாகச் சிதையும். அவற்றின் சராசரியே இது.
Mean life is the ratio of the sum (or integration) of the life times of all nuclei to the total number of nuclei present initially. | அனைத்து அணுக்கருக்களின் ஆயுட்காலங்களின் கூடுதலுக்கும், தொடக்கத்தில் உள்ள மொத்த அணுக்கருக்களின் எண்ணிக்கைக்கும் உள்ள தகவு சராசரி ஆயுட்காலம் எனப்படும்.
#F
! τ = ⟨1¦λ⟩`,function(d){var L=[60,110,160,230,310,410];d.a(1,0,-9).v(110,320,560,320,K,3).m(548,350,'t',K,24);d.a(1,1);L.forEach(function(w,i){d.c(80,50+i*42,13,'#e2574c',K,2).r(110,42+i*42,w,16,'#f3c1a8',O,2,4)});d.a(1,1,.8).l([110+213,30,110+213,320],G,4,{d:1}).m(330,30,'τ',G,31,'start').t(420,36,'average|சராசரி',G,20)});
q('r07-q13',4,'RMS value of AC|மாறுதிசை மின்னோட்டத்தின் RMS மதிப்பு','Define RMS value of AC.|மாறுதிசை மின்னோட்டத்தின் RMS மதிப்பை வரையறு.',r`#D
~ Same heat in the same time: that DC value is the RMS value. | அதே நேரத்தில் அதே வெப்பம்: அந்த DC மதிப்பே RMS மதிப்பு.
RMS value of AC is that value of steady current which, when flowing through a given circuit for a given time, produces the same amount of heat as produced by the AC in the same circuit for the same time. | ஒரு சுற்றில் ஒரு குறிப்பிட்ட நேரத்தில் மாறுதிசை மின்னோட்டம் உருவாக்கும் அதே வெப்பத்தை, அதே சுற்றில் அதே நேரத்தில் உருவாக்கும் நிலையான மின்னோட்டம் அதன் RMS மதிப்பு எனப்படும்.
#F
! I_{rms} = ⟨I_m¦√{2}⟩ = 0.707 I_m`,function(d){var X=function(x){return 80+x*70},Y=function(y){return 180-y*120};d.a(1,0,-9).v(80,180,560,180,K,2.6).v(80,320,80,34,K,2.6).m(548,212,'t',K,24).m(54,46,'i',K,24);d.a(1,1,0,1.4).cv(Math.sin,0,6.283,X,Y,B,5);d.a(1,1,.8).l([80,Y(.707),520,Y(.707)],R,4,{d:1}).m(536,Y(.707)+8,'I_{rms}',R,26,'start').l([80,60,X(1.57),60],M,2,{d:1}).m(70,68,'I_m',B,24,'end')});
q('r07-q14',4,'Average value of AC|மாறுதிசை மின்னோட்டத்தின் சராசரி மதிப்பு','Define average value of AC.|மாறுதிசை மின்னோட்டத்தின் சராசரி மதிப்பை வரையறு.',r`#D
~ Full cycle: + and − parts cancel, so the average is zero. | முழுச் சுற்று: + மற்றும் − பகுதிகள் சமன் செய்யும்; சராசரி சுழி.
The average value of AC is the average of all values of current over a positive half-cycle or negative half-cycle. | நேர் அரைச்சுற்று அல்லது எதிர் அரைச்சுற்றில் உள்ள மின்னோட்டத்தின் அனைத்து மதிப்புகளின் சராசரி, அதன் சராசரி மதிப்பு எனப்படும்.
#F
! I_{av} = ⟨2I_m¦π⟩ = 0.637 I_m`,function(d){var X=function(x){return 80+x*70},Y=function(y){return 180-y*120},p='M80,180',i;for(i=0;i<=30;i++)p+=' L'+X(i/30*Math.PI).toFixed(1)+','+Y(Math.sin(i/30*Math.PI)).toFixed(1);d.a(1,1).path(p+' Z',G,0,{f:'rgba(10,112,80,.18)'});d.a(1,0,-9).v(80,180,560,180,K,2.6).v(80,320,80,34,K,2.6).m(548,212,'t',K,24).m(54,46,'i',K,24);d.a(1,1,0,1.4).cv(Math.sin,0,6.283,X,Y,B,5);d.a(1,1,.8).l([80,Y(.637),X(3.14),Y(.637)],G,4,{d:1}).m(X(3.14)+14,Y(.637)+8,'I_{av}',G,26,'start').m(70,68,'I_m',B,24,'end').t(190,214,'half cycle|அரைச்சுற்று',G,18)});
q('r07-q15',10,'Breakdown voltage|முறிவு மின்னழுத்தம்','What is breakdown voltage?|முறிவு மின்னழுத்தம் என்றால் என்ன?',r`#D
~ At this voltage the reverse current rises suddenly. | இம்மின்னழுத்தத்தில் பின்னோக்கு மின்னோட்டம் திடீரென உயரும்.
The reverse voltage at which the p-n junction breaks down and the reverse current rises sharply is called breakdown voltage. | p-n சந்தி முறிவடைந்து, பின்னோக்கு மின்னோட்டம் திடீரென உயரும் பின்னோக்கு மின்னழுத்தம், முறிவு மின்னழுத்தம் எனப்படும்.
It depends on the width of the depletion region. | இது இயக்கமில்லாப் பகுதியின் அகலத்தைப் பொறுத்தது.`,function(d){d.a(1,0,-9).v(400,150,30,150,K,3).v(400,150,556,150,K,3).v(400,150,400,24,K,3).v(400,150,400,340,K,3).m(540,182,'V_F',K,23).m(56,130,'V_R',K,23).m(424,44,'I_F',K,23,'start').m(424,330,'I_R',K,23,'start');d.a(1,0,-9).l([400,150,440,148,462,130,474,90,480,36],G,4.6);d.a(1,1,0,1.4).l([400,154,160,158,146,166,140,186,134,330],R,5.4).a(1,1,.9).c(146,150,7,R).l([146,150,146,112],R,2.6).t(170,86,'breakdown voltage|முறிவு மின்னழுத்தம்',R,20)});
q('r07-q16',8,'Stopping potential (cut-off voltage)|நிறுத்து மின்னழுத்தம்','Define stopping potential (cut-off potential).|நிறுத்து மின்னழுத்தம் (வெட்டு மின்னழுத்தம்) – வரையறு.',r`#D
~ The negative plate pushes the electrons back. | எதிர் மின்தகடு எலக்ட்ரான்களைத் திருப்பித் தள்ளும்.
It is the value of the negative (retarding) potential given to the collecting electrode A which is just sufficient to stop the most energetic photoelectrons and make the photocurrent zero. | பெரும ஆற்றல் கொண்ட ஒளி எலக்ட்ரான்களையும் தடுத்து நிறுத்தி, ஒளி மின்னோட்டத்தைச் சுழியாக்கும் வகையில், ஏற்கும் மின்வாய் A க்கு அளிக்கப்படும் எதிர் (தடுக்கும்) மின்னழுத்தம் நிறுத்து மின்னழுத்தம் எனப்படும்.
#F
! eV_0 = ⟨1¦2⟩ m v_{max}^2`,function(d,f){d.a(1,0,-9).r(70,50,440,170,'#f4f8fd',M,2.4,40).l([130,86,130,186],R,9).l([450,86,450,186],B,9).m(100,146,'C',R,26).m(482,146,'A',B,26).l([130,220,130,300,450,300,450,220],K,3).l([130,186,130,220],K,3).l([450,186,450,220],K,3).ce(290,300,180).t(258,286,'+',R,21).t(322,286,'−',B,21);k.wave(d,250,10,142,100,O,4);d.a(1,1);[110,138,166].forEach(function(y,i){var u=(f.c*.5+i*.33)%1,x=150+280*Math.sin(u*Math.PI);k.el(d,Math.min(x,424),y,8)});d.v(420,66,300,66,P,5).t(350,196,'pushed back|திருப்பித் தள்ளப்படும்',P,18)});
function sky(d){d.a(1,0,-9).path('M0,330 Q290,190 580,330 V400 H0 Z','#2f8a5b',3,{f:'#cdebd6'}).path('M20,96 Q290,-10 560,96',P,4,{d:1}).t(290,26,'ionosphere|அயனி மண்டலம்',P,18).l([90,290,90,232],K,5).l([78,290,90,232,102,290],K,3).m(62,250,'T',K,26);k.ray(d,[90,232,290,46],B,4);k.ray(d,[290,46,496,298],B,4);d.c(496,298,7,R).m(520,290,'B',R,26);k.ray(d,[90,290,200,262],O,4);d.c(208,264,7,O).m(210,246,'A',O,26)}
q('r07-q17',10,'Skip distance|தாவுத் தொலைவு','What is skip distance?|தாவுத் தொலைவு என்றால் என்ன?',r`#D
~ T is the transmitter. B is the nearest point where the sky wave comes back. | T – பரப்பி. B – வான் அலை முதலில் புவியை அடையும் புள்ளி.
The shortest distance between the transmitter and the point of reception of the sky wave along the surface of the Earth is called skip distance. | பரப்பிக்கும், வான் அலை புவிப்பரப்பில் பெறப்படும் புள்ளிக்கும் இடையே உள்ள, புவிப்பரப்பின் வழியேயான மீச்சிறு தொலைவு தாவுத் தொலைவு எனப்படும்.`,function(d){sky(d);d.a(1,1).path('M90,304 Q290,232 496,314',R,6).hd(490,312,20,R,12).hd(96,302,162,R,12).t(290,318,'skip distance|தாவுத் தொலைவு',R,21)});
q('r07-q18',10,'Skip zone|தாவு மண்டலம்','What is skip zone?|தாவு மண்டலம் என்றால் என்ன?',r`#D
~ A: ground wave ends. B: sky wave begins. | A – தரை அலை முடியும் இடம். B – வான் அலை தொடங்கும் இடம்.
The zone in which there is no reception of electromagnetic waves, neither ground wave nor sky wave, is called skip zone (or) skip area. | தரை அலை, வான் அலை ஆகிய இரண்டையும் பெற முடியாத பகுதி தாவு மண்டலம் (அல்லது) தாவு பகுதி எனப்படும்.`,function(d){sky(d);d.a(1,1).path('M210,268 Q350,254 496,300',R,16,{op:.45}).t(360,322,'skip zone (no signal)|தாவு மண்டலம் (சைகை இல்லை)',R,20)});
q('r07-q19',6,'Critical angle|மாறுநிலைக் கோணம்','What is critical angle?|மாறுநிலைக் கோணம் என்றால் என்ன?',r`#D
~ The refracted ray just touches the surface. | விலகுகதிர் பரப்பை ஒட்டிச் செல்லும்.
The angle of incidence in the denser medium for which the refracted ray just grazes the boundary between the two media (angle of refraction 90°) is called critical angle $i_c$. | விலகுகதிர் இரு ஊடகங்களின் எல்லையை ஒட்டிச் செல்லும்போது (விலகுகோணம் 90°), அடர்மிகு ஊடகத்தில் உள்ள படுகோணம் மாறுநிலைக் கோணம் $i_c$ எனப்படும்.
#F
! sin i_c = ⟨n_2¦n_1⟩     "(for air: 1/n)|(காற்று எனில்: 1/n)"`,function(d){d.a(1,0,-9).r(30,150,520,190,'#dbeefc').l([30,150,550,150],K,3).l([290,30,290,330],M,2.2,{d:1}).t(110,60,'rarer medium|அடர்குறை ஊடகம்',M,18).t(440,316,'denser medium|அடர்மிகு ஊடகம்',M,18);d.a(1,1);k.ray(d,[128,320,290,150],R,4.4);d.v(290,146,540,146,R,5).arc(290,150,66,226,270,B,3.4).m(256,250,'i_c',B,29).arc(290,150,40,0,90,G,3).m(342,110,'90°',G,24)});
q('r07-q20',2,'Transition temperature|பெயர்வு வெப்பநிலை','What is transition (critical) temperature?|பெயர்வு வெப்பநிலை என்றால் என்ன?',r`#D
~ For mercury it is 4.2 K. | பாதரசத்திற்கு இது 4.2 K.
The temperature below which the resistance of a material becomes zero is called critical (or) transition temperature $T_C$. | எந்த வெப்பநிலைக்குக் கீழே ஒரு பொருளின் மின்தடை சுழியாகிறதோ, அவ்வெப்பநிலை பெயர்வு வெப்பநிலை (அல்லது) மாறுநிலை வெப்பநிலை $T_C$ எனப்படும்.`,function(d){d.a(1,0,-9).ax(90,296,460,260,'T','R').t(250,20,'',K,1);d.a(1,1,0,1.6).l([90,293,262,293,266,170,300,160,520,70],R,5.4).a(1,1,.9).l([264,296,264,60],M,2,{d:1}).m(264,330,'T_C',B,27).t(170,268,'R = 0',G,22).t(170,120,'super-/conductor|மீக்கடத்தி',B,19).t(420,180,'normal/conductor|இயல்பான/கடத்தி',O,19)});
q('r07-q21',2,'Electrical resistivity|மின்தடை எண்','Define electrical resistivity. Give its unit.|மின்தடை எண் – வரையறு. அதன் அலகைத் தருக.',r`#D
~ It depends only on the material, not on the size of the wire. | இது பொருளை மட்டும் சார்ந்தது; கம்பியின் அளவைச் சார்ந்ததல்ல.
Electrical resistivity of a material is the resistance offered to current flow by a conductor of unit length having unit area of cross section. | ஓரலகு நீளமும் ஓரலகு குறுக்குவெட்டுப் பரப்பும் கொண்ட கடத்தி, மின்னோட்டத்திற்கு அளிக்கும் மின்தடை, அப்பொருளின் மின்தடை எண் எனப்படும்.
! ρ = R ⟨A¦l⟩
#U
ohm metre ($Ω$ m) | ஓம் மீட்டர் ($Ω$ m)`,function(d){d.a(1,0,-9).l([190,110,240,70,410,70,410,220,360,260,190,260,190,110],'#c98a4b',3.4,{f:'#fbead3'}).l([190,110,360,110,410,70],'#c98a4b',3.4).l([360,110,360,260],'#c98a4b',3.4).a(1,1).v(30,184,130,184,R,6).v(420,150,540,150,R,6).m(70,168,'I',R,28).dm(190,296,360,296,'1 m').dm(160,110,160,260,'1 m').t(276,192,'R = ρ',P,28)});
q('r07-q22',2,'Temperature coefficient of resistance|வெப்பநிலை மின்தடை எண்','Define temperature coefficient of resistivity.|வெப்பநிலை மின்தடை எண் – வரையறு.',r`#D
~ Metals: resistance increases with temperature. Semiconductors: it decreases. | உலோகங்கள்: வெப்பநிலை உயர்ந்தால் மின்தடை அதிகரிக்கும். குறைகடத்திகள்: குறையும்.
It is the ratio of the increase in resistivity per degree rise in temperature to its resistivity at $T_0$. | ஒரு டிகிரி வெப்பநிலை உயர்விற்கு ஏற்படும் மின்தடை எண் அதிகரிப்பிற்கும், $T_0$ வெப்பநிலையில் உள்ள மின்தடை எண்ணிற்கும் உள்ள தகவு வெப்பநிலை மின்தடை எண் எனப்படும்.
#F
! α = ⟨Δρ¦ρ_0 ΔT⟩
Its unit is per °C (or) K$^{-1}$. | இதன் அலகு °C$^{-1}$ (அல்லது) K$^{-1}$.`,function(d){d.a(1,0,-9).ax(80,290,460,250,'T','ρ');d.a(1,1,0,1.2).l([110,230,500,80],R,5.4).a(1,1,.8,1.2).cv(function(x){return Math.exp(-x)},0,3,function(x){return 110+x*130},function(y){return 270-y*170},B,5).a(1,1,.8).t(420,70,'metal/(α positive)|உலோகம்/(α நேர்க்குறி)',R,19,'end').t(440,214,'semiconductor/(α negative)|குறைகடத்தி/(α எதிர்க்குறி)',B,19)});
})();
