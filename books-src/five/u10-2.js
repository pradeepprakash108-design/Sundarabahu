
FM.q('u10-q9',{t:['Transistor as a switch','டிரான்சிஸ்டர் ஒரு சாவியாக'],q:['Transistor functions as a switch. Explain.','ஒரு டிரான்சிஸ்டர் சாவியாக செயல்படுவதை விவரி.'],c:{'I_B':B,'I_C':R,'V_0':G,'V_CC':O},
s:r`# Circuit | மின்சுற்று
~ Saturation region: closed switch. Cut-off region: open switch. | தெவிட்டிய பகுதி: மூடிய சாவி. வெட்டுப்பகுதி: திறந்த சாவி.
A transistor in the saturation region acts as a closed switch. In the cut-off region it acts as an open switch. | டிரான்சிஸ்டர் தெவிட்டிய நிலையில் மூடிய சாவியாகவும், வெட்டு நிலையில் திறந்த சாவியாகவும் செயல்படும்.
It works like an electronic switch that turns a circuit ON or OFF by a small control signal. | ஒரு சிறு கட்டுப்படுத்தும் சைகை மூலம் ஒரு மின்சுற்றை மூடும் (ON) அல்லது திறக்கும் (OFF) எலக்ட்ரானியல் சாவியாக இது செயல்படுகிறது.
= V_0 = V_{CC} - I_CR_C
# When the input is low (0 V) | உள்ளீடு சுழியாக உள்ளபோது (0 V)
~ Input low → output high | உள்ளீடு குறைவு → வெளியீடு அதிகம்
The base current is zero and the transistor is not properly forward biased. It is in the cut-off region. | அடிவாய் மின்னோட்டம் சுழி. டிரான்சிஸ்டர் முறையான முன்னோக்குச் சார்பில் அமையாமல் வெட்டு நிலையில் இருக்கும்.
So the collector current is zero and the voltage drop across $R_C$ is nearly zero. | எனவே ஏற்பான் மின்னோட்டம் சுழி; $R_C$ குறுக்கே மின்னழுத்த இறக்கமும் ஏறத்தாழ சுழி.
= I_C = 0 ⇒ V_0 = V_{CC}
No current flows through the transistor. It is switched off and acts as an **open switch**. | டிரான்சிஸ்டர் வழியே மின்னோட்டம் பாயாது. அது இயங்கா (OFF) நிலையில் **திறந்த சாவியாகச்** செயல்படுகிறது.
# When the input is high (+5 V) | உள்ளீடு அதிகமாக உள்ளபோது (+5 V)
~ Input high → output low | உள்ளீடு அதிகம் → வெளியீடு குறைவு
The base current increases and it increases the collector current to its maximum. The transistor moves into the saturation region. | அடிவாய் மின்னோட்டம் அதிகரித்து, ஏற்பான் மின்னோட்டத்தைப் பெரும மதிப்புக்கு உயர்த்துகிறது. டிரான்சிஸ்டர் தெவிட்டிய நிலைக்குச் செல்கிறது.
The voltage drop across $R_C$ increases. So the output voltage is lowered, close to zero. | $R_C$ குறுக்கே மின்னழுத்த இறக்கம் அதிகரிக்கிறது. எனவே வெளியீடு மின்னழுத்தம் குறைந்து சுழியை நெருங்கும்.
= V_0 = V_{CC} - I_CR_C ≈ 0
Maximum current flows through the transistor. It is switched on and acts as a **closed switch**. | டிரான்சிஸ்டர் வழியே பெரும மின்னோட்டம் பாய்கிறது. அது இயங்கு (ON) நிலையில் **மூடிய சாவியாகச்** செயல்படுகிறது.
# Conclusion | முடிவு
~ It works as a NOT gate. | இது NOT கேட்டாகச் செயல்படுகிறது.
A high input gives a low output and a low input gives a high output. The output voltage is opposite to the input voltage. | அதிக உள்ளீடு குறைந்த வெளியீட்டையும், குறைந்த உள்ளீடு அதிக வெளியீட்டையும் தருகிறது. வெளியீடு, உள்ளீட்டுக்கு எதிராக அமைகிறது.
So the transistor can be used as an inverter (NOT gate) in computer logic circuitry. | எனவே கணினி லாஜிக் சுற்றுகளில் டிரான்சிஸ்டர் புரட்டியாக (NOT கேட்) பயன்படுகிறது.`,
d:function(d,f){var i=f.i,on=i===2||(i!==1&&Math.floor(f.c*.4)%2===1);d.a(1);
 d.l([40,210,80,210],'K',3);d.zz(80,210,190,210,'K').m(135,184,'R_B','K',21);d.l([190,210,216,210],'K',3);npn(d,260,210,on);d.zz(274,60,274,162,on?O:'K').m(312,104,'R_C',O,23).l([274,60,274,46,440,46,440,196],'K',3).ce(440,210,-90).l([440,222,440,360,40,360],'K',3).m(480,218,'V_{CC}',O,23).l([274,258,274,360],'K',3).gnd(274,360);
 d.l([274,162,360,162],'K',3).c(362,162,5,'#fff','K',2.4).dm(362,176,362,350,'V_0',G).c(36,210,5,'#fff','K',2.4).c(36,360,5,'#fff','K',2.4).m(56,296,'V_{in}','K',22);
 if(i>=1||f.t>3){d.a(i+1);if(on)d.fl([274,46,274,162,250,190,252,232,274,258,274,360],70,R).fl([40,210,216,210,250,210],40,B)}
 d.a(1,1);d.c(520,330,30,on?'#ffe07a':'#eceff4',on?Y:'#8793a6',3).t(520,338,on?'ON|ON':'OFF|OFF',on?G:'M',18);
 d.t(60,170,on?'+5 V|+5 V':'0 V|0 V',on?R:'M',24).t(372,140,on?'output ≈ 0|வெளியீடு ≈ 0':'output = high|வெளியீடு = அதிகம்',on?'M':G,18);
 d.a(1,1);d.l(on?[170,440,290,440]:[170,440,280,412],'K',4.4).l([100,440,170,440],'K',4.4).l([290,440,360,440],'K',4.4).c(170,440,6,'K').c(290,440,6,'K').t(450,447,on?'closed switch|மூடிய சாவி':'open switch|திறந்த சாவி',on?G:R,20)}});

FM.q('u10-q10',{t:['Transistor as an amplifier','டிரான்சிஸ்டர் ஒரு பெருக்கியாக'],q:['Describe the function of a transistor as an amplifier with the neat circuit diagram. Sketch the input and output wave forms.','தெளிவான மின்சுற்று படத்துடன் டிரான்சிஸ்டர் பெருக்கியாகச் செயல்படுவதை விவரிக்கவும். உள்ளீடு மற்றும் வெளியீடு அலைவடிவங்களை வரைக.'],c:{'I_B':B,'I_C':R,'V_CE':G,'R_C':O,'V_S':B,β:P},
s:r`# Amplification | பெருக்கம்
~ Weak signal → strong signal | வலிமை குறைந்த சைகை → வலிமையான சைகை
Amplification is the process of increasing the signal strength (increase in the amplitude). A transistor operating in the active region can amplify weak signals. | சைகையின் வலிமையை (வீச்சினை) அதிகரிக்கும் செயல்முறை பெருக்கம் எனப்படும். செயல்படும் பகுதியில் உள்ள டிரான்சிஸ்டர் வலிமை குறைந்த சைகைகளைப் பெருக்கும்.
# Circuit | மின்சுற்று
~ NPN transistor in common emitter mode | பொது உமிழ்ப்பான் அமைப்பில் NPN டிரான்சிஸ்டர்
The operating point (Q point) is fixed to get the maximum signal swing. $R_C$ is connected in the collector circuit to measure the output voltage. | பெரும சைகை பெறுவதற்கு ஏற்ப செயல்படும் புள்ளி (Q) நிலைநிறுத்தப்படுகிறது. வெளியீட்டை அளவிட $R_C$ ஏற்பான் சுற்றில் இணைக்கப்படுகிறது.
$R_1$, $R_2$ and $R_E$ form the biasing and stabilization circuit. $C_1$ allows only the AC signal to pass through. | $R_1$, $R_2$, $R_E$ ஆகியவை சார்பளிக்கும் மற்றும் நிலைநிறுத்தும் சுற்றாகும். $C_1$ ஆனது AC சைகையை மட்டும் அனுமதிக்கும்.
$C_E$ provides a low reactance path to the amplified AC signal. $C_C$ couples one stage of the amplifier with the next stage. | $C_E$ பெருக்கப்பட்ட AC சைகைக்குக் குறைந்த மின்மறுப்புப் பாதையை அளிக்கிறது. $C_C$ பெருக்கியின் ஒரு நிலையை அடுத்த நிலையுடன் இணைக்கிறது.
= I_C = βI_B
= V_{CE} = V_{CC} - I_CR_C
# Positive half cycle | நேர் அரைச் சுற்று
~ Input rises → output falls | உள்ளீடு உயரும் → வெளியீடு குறையும்
The input signal $V_S$ increases the forward voltage across the emitter-base. So $I_B$ increases and $I_C$ increases $β$ times. | உள்ளீடு சைகை $V_S$, உமிழ்ப்பான்–அடிவாய் முன்னோக்கு மின்னழுத்தத்தை அதிகரிக்கிறது. இதனால் $I_B$ அதிகரித்து, $I_C$ ஆனது $β$ மடங்கு அதிகரிக்கிறது.
The voltage drop $I_CR_C$ increases, so $V_{CE}$ decreases. The positive half cycle of the input produces the negative half cycle at the output. | $I_CR_C$ மின்னழுத்த இறக்கம் அதிகரிப்பதால் $V_{CE}$ குறைகிறது. உள்ளீட்டின் நேர் அரைச்சுற்று, வெளியீட்டில் எதிர் அரைச்சுற்றை உருவாக்குகிறது.
# Negative half cycle | எதிர் அரைச் சுற்று
~ Input falls → output rises | உள்ளீடு குறையும் → வெளியீடு உயரும்
$V_S$ decreases the forward voltage. So $I_B$ decreases and $I_C$ decreases. | $V_S$ முன்னோக்கு மின்னழுத்தத்தைக் குறைக்கிறது. எனவே $I_B$ உம் $I_C$ உம் குறைகின்றன.
The drop across $R_C$ decreases, so $V_{CE}$ increases. The negative half cycle of the input produces the positive half cycle at the output. | $R_C$ குறுக்கே இறக்கம் குறைவதால் $V_{CE}$ அதிகரிக்கிறது. உள்ளீட்டின் எதிர் அரைச்சுற்று, வெளியீட்டில் நேர் அரைச்சுற்றை உருவாக்குகிறது.
# Result | முடிவு
~ Bigger wave, turned upside down | பெரிய அலை, தலைகீழாக
The output is an amplified signal with a phase reversal of 180° between input and output. | உள்ளீட்டுக்கும் வெளியீட்டுக்கும் இடையே 180° கட்ட வேறுபாட்டுடன் பெருக்கப்பட்ட சைகை வெளியீட்டில் கிடைக்கிறது.`,
d:function(d,f){var i=f.i,k;if(i===0||i===4){d.a(i+1);var ph=f.c*1.6,sg=i===4?-1:1;d.cv(function(t){return S(t*2*PI*1.5+ph)},0,1,function(t){return 30+t*150},function(v){return 200-v*22},B,4,{k:80});d.v(192,200,228,200,'K',4);d.path('M236,140 L350,200 L236,260 Z','K',3,{f:'#fff0cf'}).v(354,200,386,200,'K',4);d.cv(function(t){return sg*S(t*2*PI*1.5+ph)},0,1,function(t){return 396+t*160},function(v){return 200-v*88},R,4.6,{k:80});d.t(105,264,'input|உள்ளீடு',B,22).t(476,330,'output|வெளியீடு',R,22).t(284,207,'amplifier|பெருக்கி','K',17);if(i===4){d.a(5,1).t(290,400,'180° phase reversal|180° கட்ட வேறுபாடு',P,25)}return}
 var T=f.c*1.3,s=i===2?1:i===3?-1:S(T);d.a(2);
 d.l([190,34,360,34],'K',3).c(364,34,5,'#fff','K',2.4).m(408,40,'+V_{CC}',O,20);d.zz(190,34,190,210,'K').m(156,126,'R_1','K',20);d.zz(190,210,190,420,'K').m(156,322,'R_2','K',20).l([50,420,500,420],'K',3);
 d.l([190,210,256,210],'K',3).c(190,210,4.5,'K');npn(d,300,210,1);d.zz(314,34,314,150,O).m(350,98,'R_C',O,21).l([314,150,314,162],'K',3).l([314,258,314,276],'K',3);d.zz(314,276,314,420,'K').m(284,356,'R_E','K',20);
 d.l([314,276,380,276,380,336],'K',3).cap(380,346,90,{h:18,g:7}).l([380,353,380,420],'K',3).m(412,356,'C_E','K',20);
 d.l([50,210,110,210],'K',3).cap(120,210,0,{h:20,g:7}).l([128,210,190,210],'K',3).m(120,180,'C_1','K',20);d.l([50,210,50,280],'K',3).ac(50,300,20).l([50,320,50,420],'K',3).m(88,308,'V_S',B,21).gnd(250,420);
 d.c(314,156,4.5,'K').l([314,156,410,156],'K',3).cap(420,156,0,{h:20,g:7}).l([428,156,484,156],'K',3).m(420,126,'C_C','K',20).c(488,156,5,'#fff','K',2.4).c(500,420,0,'K').dm(488,170,488,410,'V_0',G);
 var w=2+3*(1+s);d.a(2,1);d.v(222,196,250,196,B,3).m(236,184,'I_B',B,19);d.v(334,120-0,334,146,R,w*.6+1.6).m(300,64,'I_C',R,20,'end');d.fl([314,34,314,150,290,190,292,232,314,258,314,420],20+35*(1+s),R);
 var u=(T/(2*PI))%1,X=function(t){return 18+t*110},X2=function(t){return 505+t*70};if(i>=2){u=i===2?(f.c*.25)%.5:.5+(f.c*.25)%.5}
 var hw=function(fn,x0,wd,y,A,c){d.l([x0,y,x0+wd,y],'M',1.6);var q=[],q2=[],k;for(k=0;k<=60;k++){var t=k/60,yy=y-A*fn(t);q.push(x0+wd*t,yy);if(t<=u&&(i<2||(i===2?t<=.5:t>=.5)))q2.push(x0+wd*t,yy)}d.l(q,'#c3cbd8',2.6);if(q2.length>3)d.l(q2,c,4.4)};
 d.a(2,1);hw(function(t){return S(2*PI*t)},16,110,96,22,B);d.t(70,54,'input|உள்ளீடு',B,17);hw(function(t){return -S(2*PI*t)},488,86,80,42,R);d.t(530,22,'output|வெளியீடு',R,17)}});

/* ---------- logic gates ---------- */
function gate(d,k,x,y,s){s=s||1;var X=function(a){return x+a*s},Yy=function(b){return y+b*s},P0=function(a,b){return X(a)+','+Yy(b)},f0='#fff3d6',tip;
 if(k==='AND'||k==='NAND'){d.path('M'+P0(-40,-32)+' H'+X(4)+' A'+32*s+','+32*s+' 0 0 1 '+P0(4,32)+' H'+X(-40)+' Z','K',3.2,{f:f0});tip=36}
 else if(k==='NOT'){d.path('M'+P0(-34,-30)+' L'+P0(26,0)+' L'+P0(-34,30)+' Z','K',3.2,{f:f0});tip=26}
 else{d.path('M'+P0(-42,-32)+' Q'+P0(12,-32)+' '+P0(38,0)+' Q'+P0(12,32)+' '+P0(-42,32)+' Q'+P0(-22,0)+' '+P0(-42,-32)+' Z','K',3.2,{f:f0});if(k==='EX-OR')d.path('M'+P0(-54,-32)+' Q'+P0(-34,0)+' '+P0(-54,32),'K',3.2);tip=38}
 if(k==='NAND'||k==='NOR'||k==='NOT'){d.c(X(tip+6),y,6*s,'#fff','K',3);tip+=12}return X(tip)}
var FN1={AND:function(a,b){return a&b},OR:function(a,b){return a|b},NOT:function(a){return 1-a},NAND:function(a,b){return 1-(a&b)},NOR:function(a,b){return 1-(a|b)},'EX-OR':function(a,b){return a^b}};
function lamp(d,x,y,v,r0){d.c(x,y,r0||17,v?'#ffd84a':'#e3e8ef',v?Y:'#8793a6',3).m(x,y+8,''+v,v?'K':'M',22)}
function table(d,x,y,hd,rows,cur,w,h,opt){opt=opt||{};var W=w*hd.length,i,j;d.r(x,y,W,h,'#dbe6fa',null,0);if(cur>=0)d.r(x,y+h*(cur+1),W,h,'#fff0b8',null,0);(opt.hl||[]).forEach(function(c){d.r(x+c*w,y+h,w,h*rows.length,'rgba(10,112,80,.13)',null,0)});for(j=0;j<=rows.length+1;j++)d.l([x,y+h*j,x+W,y+h*j],'#5b6b86',2);for(i=0;i<=hd.length;i++)d.l([x+w*i,y,x+w*i,y+h*(rows.length+1)],'#5b6b86',2);hd.forEach(function(s,c){d.m(x+w*c+w/2,y+h*.68,s,'K',opt.z||20)});rows.forEach(function(q,j){if(opt.n!==undefined&&j>=opt.n)return;q.forEach(function(v,c){d.m(x+w*c+w/2,y+h*(j+1)+h*.7,''+v,v===1?R:'K',21)})})}
var EQ={AND:'Y = A.B',OR:'Y = A + B',NOT:r`Y = \o{A}`,NAND:r`Y = \o{A.B}`,NOR:r`Y = \o{A+B}`,'EX-OR':'A ⊕ B'};
FM.q('u10-q11',{t:['Logic gates','லாஜிக் கேட்டுகள்'],q:['Give circuit symbol, logical operation, truth table, and Boolean expression of (i) AND gate (ii) OR gate (iii) NOT gate (iv) NAND gate (v) NOR gate and (vi) EX-OR gate.','பின்வரும் லாஜிக் கேட்டுகளின் மின்சுற்று குறியீடு, லாஜிக் செயல்பாடு, உண்மை அட்டவணை மற்றும் பூலியன் சமன்பாடுகளைத் தருக. (i) AND கேட் (ii) OR கேட் (iii) NOT கேட் (iv) NAND கேட் (v) NOR கேட் (vi) EX-OR கேட்'],c:{Y:R},
s:r`# (i) AND gate | (i) AND கேட்
~ 1 only when both inputs are 1 | இரு உள்ளீடுகளும் 1 எனில் மட்டுமே 1
**Boolean equation** (logical multiplication): | **பூலியன் சமன்பாடு** (லாஜிக் பெருக்கல்):
= Y = A.B
**Logic operation:** the output is high (1) only when all the inputs are high. In all other cases the output is low. | **லாஜிக் செயல்பாடு:** அனைத்து உள்ளீடுகளும் உயர் நிலையில் (1) இருந்தால் மட்டுமே வெளியீடு உயர் நிலையில் இருக்கும். பிற நேர்வுகளில் வெளியீடு தாழ்நிலையில் இருக்கும்.
# (ii) OR gate | (ii) OR கேட்
~ 1 when any input is 1 | ஏதேனும் ஒரு உள்ளீடு 1 எனில் 1
**Boolean equation** (logical addition): | **பூலியன் சமன்பாடு** (லாஜிக் கூட்டல்):
= Y = A + B
**Logic operation:** the output is high when either of the inputs or both are high. | **லாஜிக் செயல்பாடு:** உள்ளீடுகளில் ஏதேனும் ஒன்று அல்லது இரண்டுமே உயர் நிலையில் இருந்தால் வெளியீடு உயர் நிலையில் இருக்கும்.
# (iii) NOT gate | (iii) NOT கேட்
~ It turns 0 into 1 and 1 into 0. | 0 ஐ 1 ஆகவும் 1 ஐ 0 ஆகவும் மாற்றும்.
**Boolean equation:** | **பூலியன் சமன்பாடு:**
= Y = \o{A}
**Logic operation:** the output is the complement of the input. It is also called an inverter. | **லாஜிக் செயல்பாடு:** வெளியீடானது உள்ளீட்டின் நிரப்பி ஆகும். இது புரட்டி எனவும் அழைக்கப்படுகிறது.
# (iv) NAND gate | (iv) NAND கேட்
~ AND gate followed by NOT gate | AND கேட்டைத் தொடர்ந்து NOT கேட்
**Boolean equation:** | **பூலியன் சமன்பாடு:**
= Y = \o{A.B}
**Logic operation:** the output is the complement of AND operation. It is 0 only when all the inputs are high. In all other cases the output is high. | **லாஜிக் செயல்பாடு:** வெளியீடு AND செயல்பாட்டின் நிரப்பி. அனைத்து உள்ளீடுகளும் உயர் நிலையில் இருந்தால் மட்டுமே 0. பிற நேர்வுகளில் வெளியீடு உயர் நிலையில் இருக்கும்.
# (v) NOR gate | (v) NOR கேட்
~ OR gate followed by NOT gate | OR கேட்டைத் தொடர்ந்து NOT கேட்
**Boolean equation:** | **பூலியன் சமன்பாடு:**
= Y = \o{A + B}
**Logic operation:** the output is the complement of OR operation. It is high when all the inputs are low. In all other cases the output is low. | **லாஜிக் செயல்பாடு:** வெளியீடு OR செயல்பாட்டின் நிரப்பி. அனைத்து உள்ளீடுகளும் தாழ் நிலையில் இருந்தால் வெளியீடு உயர் நிலையில் இருக்கும். பிற நேர்வுகளில் தாழ் நிலையில் இருக்கும்.
# (vi) EX-OR gate | (vi) EX-OR கேட்
~ 1 when the two inputs are different | இரு உள்ளீடுகளும் வேறுபட்டால் 1
**Boolean equation:** | **பூலியன் சமன்பாடு:**
= Y = A.\o{B} + \o{A}.B
= Y = A ⊕ B
**Logic operation:** the output is high only when either of the two inputs is high. | **லாஜிக் செயல்பாடு:** இரு உள்ளீடுகளில் ஏதேனும் ஒன்று மட்டும் உயர் நிலையில் இருக்கும்போது வெளியீடு உயர் நிலையில் இருக்கும்.`,
d:function(d,f){var i=f.i,k=['AND','OR','NOT','NAND','NOR','EX-OR'][i],n=k==='NOT'?2:4,cur=Math.floor(f.c*.55)%n,A=n===2?cur:cur>>1,Bv=cur&1,v=n===2?FN1.NOT(A):FN1[k](A,Bv),y=112,w=function(q){return q?Y:'#9aa9bf'},rows=[],j;d.a(i+1);
 var inx=k==='AND'||k==='NAND'?-40:k==='NOT'?-34:-32;
 if(n===2)d.l([150,y,290+inx*1.5,y],w(A),5);else d.l([150,y-27,290+inx*1.5,y-27],w(A),5).l([150,y+27,290+inx*1.5,y+27],w(Bv),5);d.l([290+30,y,440,y],w(v),5);gate(d,k,290,y,1.5);
 if(n===2){lamp(d,140,y,A);d.m(104,y+8,'A','K',26)}else{lamp(d,140,y-27,A);lamp(d,140,y+27,Bv);d.m(104,y-19,'A','K',26).m(104,y+35,'B','K',26)}lamp(d,452,y,v,22);d.m(496,y+9,'Y',R,28).t(286,y+7,k+'|'+k,'K',17);
 for(j=0;j<n;j++)rows.push(n===2?[j,1-j]:[j>>1,j&1,FN1[k](j>>1,j&1)]);d.a(i+1,2);var W=n===2?120:104,hd=n===2?['A',EQ.NOT]:['A','B',EQ[k]];table(d,290-W*hd.length/2,216,hd,rows,cur,W,40)}});

FM.q('u10-q12',{t:['De Morgan’s theorems','டீ மார்கன் தேற்றங்கள்'],q:['State and prove De Morgan’s first and second theorem.','டீ மார்கன் முதல் மற்றும் இரண்டாவது தேற்றங்களை கூறி நிரூபிக்கவும்.'],c:{Y:R},
s:r`# First theorem: statement | முதல் தேற்றம்: கூற்று
~ Break the bar and change + to a dot | கோட்டைப் பிரித்து, + ஐப் புள்ளியாக மாற்றுக
The complement of the sum of two logical inputs is equal to the product of its complements. | இரு லாஜிக் உள்ளீடுகளின் கூடுதலின் நிரப்பியானது அவற்றின் நிரப்பிகளின் பெருக்கல்பலனுக்குச் சமம்.
! \o{A + B} = \o{A} . \o{B}
# Proof of the first theorem | முதல் தேற்றத்தின் நிரூபணம்
~ The two green columns are the same. | இரு பச்சை நிரல்களும் சமம்.
The Boolean equation for NOR gate is | NOR கேட்டின் பூலியன் சமன்பாடு:
= Y = \o{A + B}
The Boolean equation for a bubbled AND gate is | குமிழ் இணைக்கப்பட்ட AND கேட்டின் பூலியன் சமன்பாடு:
= Y = \o{A} . \o{B}
Both generate the same outputs for the same inputs, as seen in the truth table. | உண்மை அட்டவணையில் காண்பதுபோல், சமமான உள்ளீடுகளுக்கு இரண்டும் ஒரே வெளியீட்டைத் தருகின்றன.
# First theorem: circuit | முதல் தேற்றம்: சுற்று
~ NOR gate = bubbled AND gate | NOR கேட் = குமிழ் இணைக்கப்பட்ட AND கேட்
Thus the first theorem is proved. A NOR gate is equal to a bubbled AND gate. | இவ்வாறு முதல் தேற்றம் நிரூபிக்கப்பட்டது. ஒரு NOR கேட், குமிழ் இணைக்கப்பட்ட AND கேட்டுக்குச் சமம்.
# Second theorem: statement | இரண்டாம் தேற்றம்: கூற்று
~ Break the bar and change the dot to + | கோட்டைப் பிரித்து, புள்ளியை + ஆக மாற்றுக
The complement of the product of two inputs is equal to the sum of its complements. | இரு உள்ளீடுகளின் பெருக்கல்பலனின் நிரப்பியானது அவற்றின் நிரப்பிகளின் கூடுதலுக்குச் சமம்.
! \o{A . B} = \o{A} + \o{B}
# Proof of the second theorem | இரண்டாம் தேற்றத்தின் நிரூபணம்
~ The two green columns are the same. | இரு பச்சை நிரல்களும் சமம்.
The Boolean equation for NAND gate is | NAND கேட்டின் பூலியன் சமன்பாடு:
= Y = \o{A . B}
The Boolean equation for a bubbled OR gate is | குமிழ் இணைக்கப்பட்ட OR கேட்டின் பூலியன் சமன்பாடு:
= Y = \o{A} + \o{B}
Both generate the same outputs for the same inputs, as seen in the truth table. | உண்மை அட்டவணையில் காண்பதுபோல், சமமான உள்ளீடுகளுக்கு இரண்டும் ஒரே வெளியீட்டைத் தருகின்றன.
# Second theorem: circuit | இரண்டாம் தேற்றம்: சுற்று
~ NAND gate = bubbled OR gate | NAND கேட் = குமிழ் இணைக்கப்பட்ட OR கேட்
Thus the second theorem is proved. A NAND gate is equal to a bubbled OR gate. | இவ்வாறு இரண்டாம் தேற்றம் நிரூபிக்கப்பட்டது. ஒரு NAND கேட், குமிழ் இணைக்கப்பட்ட OR கேட்டுக்குச் சமம்.`,
d:function(d,f){var i=f.i,two=i>=3,j=i%3,cur=Math.floor(f.c*.5)%4,A=cur>>1,Bv=cur&1,k;d.a(i+1);
 if(j===0){var p=(f.c*.3)%1.6,br=K1(p*2-.4);function K1(z){return z<0?0:z>1?1:z}d.m(150,200,'A','K',60).m(290,200,br>.5?(two?'+':'.'):(two?'.':'+'),br>.5?R:'K',60).m(430,200,'B','K',60);if(br<.05)d.l([120,140,460,140],O,7);else d.l([120,140,290-104*br,140],O,7).l([290+104*br,140,460,140],O,7);d.t(290,290,br>.5?'separate bars, sign changed|தனித்தனிக் கோடுகள், குறி மாறியது':'one bar over both|இரண்டுக்கும் ஒரே கோடு',br>.5?R:O,21);return}
 if(j===1){var rows=[];for(k=0;k<4;k++){var a=k>>1,b=k&1,s=two?a&b:a|b;rows.push([a,b,s,1-s,1-a,1-b,two?(1-a)|(1-b):(1-a)&(1-b)])}var n=Math.floor(d.p(i+1,5,-6,8)*4.99);table(d,24,100,['A','B',two?'A.B':'A+B',two?r`\o{A.B}`:r`\o{A+B}`,r`\o{A}`,r`\o{B}`,two?r`\o{A}+\o{B}`:r`\o{A}.\o{B}`],rows,cur,76,52,{hl:[3,6],z:19});d.a(i+1,5);d.path('M290,366 V392 H518 V366',G,4).t(404,424,'same|சமம்',G,25);return}
 var y1=125,y2=335,v=two?1-(A&Bv):1-(A|Bv),w=function(q){return q?Y:'#9aa9bf'};[[y1,two?'NAND':'NOR',0],[y2,two?'OR':'AND',1]].forEach(function(z){var y=z[0];if(z[2])d.a(i+1,0,1.2);var ex=z[1]==='NOR'?250:z[1]==='OR'?238:230,g=z[2]?16:0;d.l([140,y-26,ex-g-2,y-26],w(A),5).l([140,y+26,ex-g-2,y+26],w(Bv),5).l([335,y,440,y],w(v),5);if(z[2]){d.c(ex-9,y-26,8,'#fff','K',3).c(ex-9,y+26,8,'#fff','K',3)}gate(d,z[1],290,y,1.5);lamp(d,130,y-26,A);lamp(d,130,y+26,Bv);lamp(d,452,y,v,22);d.m(96,y-18,'A','K',24).m(96,y+34,'B','K',24).m(496,y+9,'Y',R,27)});d.m(290,244,'=','K',44)}});

/* ---------- modulation ---------- */
function sig(d,y,A,fn,c,lab,g){d.v(70,y,560,y,'M',1.8).l([70,y+A+8,70,y-A-10],'M',1.8);d.m(40,y+7,lab,'K',23);d.cv(fn,0,Math.max(.01,g===undefined?1:g),function(t){return 70+t*470},function(v){return y-v*A},c,3,{k:560})}
function vs(t){return S(2*PI*2*t)}
FM.q('u10-q13',{t:['Amplitude modulation','வீச்சுப் பண்பேற்றம்'],q:['Explain the amplitude modulation with necessary diagrams.','வீச்சு பண்பேற்றத்தை தேவையான படங்களுடன் விவரி.'],c:{},
s:r`# Why modulation? | பண்பேற்றம் ஏன்?
~ The carrier wave carries the message, like a bus carries a passenger. | பேருந்து பயணியைச் சுமப்பதுபோல் ஊர்தி அலை தகவலைச் சுமக்கிறது.
For long distance transmission, the low frequency baseband signal (input signal) is superimposed onto a high frequency radio signal. This process is called modulation. | நெடுந்தொலைவு பரப்புகைக்குக் குறைந்த அதிர்வெண் கொண்ட அடிக்கற்றை சைகை (உள்ளீடு சைகை), அதிக அதிர்வெண் கொண்ட ரேடியோ சைகையின் மீது மேற்பொருத்தப்படுகிறது. இது பண்பேற்றம் எனப்படும்.
The high frequency signal is called the carrier signal. It is usually a sine wave. | அதிக அதிர்வெண் கொண்ட சைகை ஊர்தி சைகை எனப்படும். வழக்கமாக இது ஒரு சைன் அலை.
= e_c = E_csin(2πν_ct + ϕ)
# Amplitude modulation (AM) | வீச்சுப் பண்பேற்றம் (AM)
~ Only the amplitude changes. | வீச்சு மட்டுமே மாறும்.
If the amplitude of the carrier signal is modified in proportion to the instantaneous amplitude of the baseband signal, it is called amplitude modulation. | அடிக்கற்றை சைகையின் கணநேர வீச்சுக்கு ஏற்ப ஊர்தி அலையின் வீச்சு மாற்றப்பட்டால் அது வீச்சுப் பண்பேற்றம் எனப்படும்.
The frequency and the phase of the carrier signal remain constant. | ஊர்தி அலையின் அதிர்வெண்ணும் கட்டமும் மாறாமல் இருக்கும்.
AM is used in radio and TV broadcasting. | வானொலி, தொலைக்காட்சி ஒலிபரப்பில் AM பயன்படுகிறது.
# Advantages of AM | AM இன் நன்மைகள்
(i) Easy transmission and reception | (i) எளிதான பரப்புகையும் ஏற்பும்
(ii) Lesser bandwidth requirements | (ii) குறைவான பட்டை அகலத் தேவை
(iii) Low cost | (iii) குறைந்த விலை
# Limitations of AM | AM இன் வரம்புகள்
(i) Noise level is high | (i) இரைச்சல் அளவு அதிகம்
(ii) Low efficiency | (ii) குறைந்த செயல்திறன்
(iii) Small operating range | (iii) குறைவான செயல்நெடுக்கம்`,
d:function(d,f){var i=f.i,g=i===0?d.p(1,1,0,3):1;d.a(1);if(i<3)d.t(300,24,'baseband signal (message)|அடிக்கற்றை சைகை (தகவல்)',B,18);if(i<3)sig(d,78,34,vs,B,'e_s',i?1:d.p(1,1,-3,3));d.a(1,2,-1);if(i<3){d.t(300,146,'carrier signal|ஊர்தி சைகை',O,18);sig(d,206,40,function(t){return S(2*PI*30*t)},O,'e_c',1)}
 if(i===1||i===2){d.a(2);var u=i===1?d.p(2,1,0,4):1;d.t(300,278,'amplitude modulated signal|வீச்சுப் பண்பேற்றப்பட்ட சைகை',R,18);sig(d,370,72,function(t){return (1+.55*vs(t))/1.55*S(2*PI*30*t)},R,'e_m',u);if(u>.98){d.cv(function(t){return (1+.55*vs(t))/1.55},0,1,function(t){return 70+t*470},function(v){return 370-v*72},B,2.6,{d:1,k:120}).cv(function(t){return -(1+.55*vs(t))/1.55},0,1,function(t){return 70+t*470},function(v){return 370-v*72},B,2.6,{d:1,k:120})}}
 if(i===0){d.a(1,2,1);d.t(300,320,'message + carrier → modulated wave|தகவல் + ஊர்தி → பண்பேற்றப்பட்ட அலை','K',20)}
 if(i===3){d.a(4);var ns=function(t){return .16*S(t*913)*S(t*411+f.c*3)};d.t(300,40,'signal sent|அனுப்பிய சைகை','K',19);sig(d,130,60,function(t){return (1+.55*vs(t))/1.55*S(2*PI*30*t)},R,'');d.t(300,252,'signal received with noise|இரைச்சலுடன் பெறப்பட்ட சைகை','K',19);sig(d,350,62,function(t){return (1+.55*vs(t))/1.55*S(2*PI*30*t)+ns(t)*2},'#8a5a2b','')}}});

/* ---------- communication system ---------- */
FM.q('u10-q14',{t:['Elements of a communication system','தகவல்தொடர்பு அமைப்பின் உறுப்புகள்'],q:['Explain the basic elements of communication system with the necessary block diagram.','தகவல்தொடர்பு அமைப்பின் அடிப்படை உறுப்புகளைத் தேவையான கட்டப்படத்துடன் விவரி.'],c:{},
s:r`# Information and input transducer | தகவலும் உள்ளீடு ஆற்றல் மாற்றியும்
~ Example: microphone (sound → electrical signal) | எ.கா. ஒலிவாங்கி (ஒலி → மின்சைகை)
Information is in the form of speech, music, pictures or computer data. | தகவல் என்பது பேச்சு, இசை, படங்கள் அல்லது கணினித் தரவு வடிவில் இருக்கும்.
The input transducer converts the information into electrical signals. This electrical signal is called the baseband signal. | உள்ளீடு ஆற்றல் மாற்றி, தகவலை மின் சைகைகளாக மாற்றுகிறது. இந்த மின் சைகை அடிக்கற்றை சைகை எனப்படும்.
# Transmitter | பரப்பி
~ Amplifier + oscillator + modulator + power amplifier | பெருக்கி + அலையியற்றி + பண்பேற்றி + திறன்பெருக்கி
**Amplifier:** strengthens the weak output of the transducer. | **பெருக்கி:** ஆற்றல் மாற்றியின் வலிமை குறைந்த வெளியீட்டைப் பெருக்குகிறது.
**Oscillator:** generates the high frequency carrier wave. | **அலையியற்றி:** உயர் அதிர்வெண் ஊர்தி அலையை உருவாக்குகிறது.
**Modulator:** superimposes the baseband signal onto the carrier signal. | **பண்பேற்றி:** அடிக்கற்றை சைகையை ஊர்தி சைகையின் மீது மேற்பொருத்துகிறது.
**Power amplifier:** increases the power level to cover a large distance. | **திறன்பெருக்கி:** நீண்ட தொலைவு செல்லச் சைகையின் திறனை அதிகரிக்கிறது.
# Antenna and channel | விண்ணலைக்கம்பியும் வழித்தடமும்
~ Radio waves travel at the speed of light. | ரேடியோ அலைகள் ஒளியின் வேகத்தில் செல்லும்.
The transmitting antenna radiates the radio signal into space in all directions. | பரப்பும் விண்ணலைக்கம்பி, ரேடியோ சைகையை வெளியில் அனைத்துத் திசைகளிலும் பரப்புகிறது.
The communication channel carries the signal from transmitter to receiver. Examples: wires, cables, optical fibres (wireline) and free space (wireless). | தகவல்தொடர்பு வழித்தடம், பரப்பியிலிருந்து ஏற்பிக்குச் சைகையைக் கொண்டு செல்கிறது. எ.கா. கம்பிகள், கம்பி வடங்கள், ஒளி இழைகள் (கம்பிவழி); வெற்றிடம் (கம்பியில்லா).
# Receiver | ஏற்பி
~ Demodulator separates the message from the carrier. | பண்பிறக்கி தகவலை ஊர்தி அலையிலிருந்து பிரிக்கிறது.
The receiving antenna converts EM waves into RF signals and feeds the receiver. | ஏற்கும் விண்ணலைக்கம்பி மின்காந்த அலைகளை ரேடியோ அதிர்வெண் சைகைகளாக மாற்றி ஏற்பிக்கு அளிக்கிறது.
The demodulator extracts the baseband signal from the modulated signal. The amplifier strengthens it. | பண்பிறக்கி, பண்பேற்றப்பட்ட சைகையிலிருந்து அடிக்கற்றை சைகையைப் பிரிக்கிறது. பெருக்கி அதைப் பெருக்குகிறது.
# Repeater and output transducer | மறுபரப்பியும் வெளியீடு ஆற்றல் மாற்றியும்
~ Example: loudspeaker (electrical signal → sound) | எ.கா. ஒலிப்பான் (மின்சைகை → ஒலி)
Repeaters are used to increase the range. They receive, amplify and retransmit the signal. Example: communication satellite. | மறுபரப்பிகள் சைகை செல்லும் தொலைவை அதிகரிக்கின்றன. இவை சைகையை ஏற்று, பெருக்கி, மீண்டும் பரப்பும். எ.கா. தகவல்தொடர்பு செயற்கைக்கோள்.
The output transducer converts the electrical signal back to its original form such as sound, music or pictures. | வெளியீடு ஆற்றல் மாற்றி, மின் சைகையை மீண்டும் ஒலி, இசை, படங்கள் போன்ற தொடக்க வடிவத்துக்கு மாற்றுகிறது.`,
d:function(d,f){var i=f.i,bk=function(x,y,s,on,w){d.r(x-(w||116)/2,y-30,w||116,60,on?'#fff0b8':'#eef3fb',on?O:'#5b6b86',on?4:2.6,8).t(x,y+6,s,'K',15.5)};d.a(1);
 bk(76,70,'input/transducer|உள்ளீடு/ஆற்றல் மாற்றி',i===0);bk(220,70,'amplifier|பெருக்கி',i===1);bk(364,70,'modulator|பண்பேற்றி',i===1);bk(508,70,'power/amplifier|திறன்/பெருக்கி',i===1);bk(220,166,'oscillator|அலையியற்றி',i===1);
 d.v(135,70,160,70,'K',3).v(279,70,304,70,'K',3).v(423,70,448,70,'K',3).l([279,166,364,166],'K',3).v(364,166,364,102,'K',3);
 d.l([508,101,508,140],'K',3).path('M508,140 l-22,22 h44 Z',i===2?O:'K',3,{f:i===2?'#fff0b8':'#dfe6f1'}).path('M508,322 l-22,-22 h44 Z',i===2||i===3?O:'K',3,{f:i===2||i===3?'#fff0b8':'#dfe6f1'}).l([508,322,508,352],'K',3);
 bk(508,384,'receiver|ஏற்பி',i===3);bk(364,384,'demodulator|பண்பிறக்கி',i===3);bk(220,384,'amplifier|பெருக்கி',i===3);bk(76,384,'output/transducer|வெளியீடு/ஆற்றல் மாற்றி',i===4);d.v(449,384,424,384,'K',3).v(305,384,280,384,'K',3).v(161,384,136,384,'K',3);
 for(var k=0;k<4;k++){var s=(f.c*.5+k*.25)%1;d.arc(508,150,20+s*140,250,290,P,3.4,{op:1-s*.6})}
 d.t(380,240,'communication channel|தகவல்தொடர்பு வழித்தடம்',i===2?O:P,17);d.t(60,20,'sound|ஒலி',G,17).v(76,24,76,38,G,3);d.v(76,416,76,436,G,3).t(76,456,'sound|ஒலி',G,17);
 var L=[[76,30],[76,70],[220,70],[364,70],[508,70],[508,160],[508,310],[508,384],[364,384],[220,384],[76,384],[76,430]],tot=0,sg=[],j;for(j=1;j<L.length;j++){var q=Math.hypot(L[j][0]-L[j-1][0],L[j][1]-L[j-1][1]);sg.push(q);tot+=q}var z=(f.c*190)%tot;for(j=0;z>sg[j];j++)z-=sg[j];var u=z/sg[j];d.c(L[j][0]+(L[j+1][0]-L[j][0])*u,L[j][1]+(L[j+1][1]-L[j][1])*u,8,R,'#fff',2)}});

function tower(d,x,y,h,rot){d.x('<g transform="translate('+x+' '+y+') rotate('+(rot||0)+')"><path d="M-12,0 L0,'+-h+' L12,0 M-9,'+-h*.25+' H9 M-6,'+-h*.5+' H6 M-9,'+-h*.25+' L6,'+-h*.5+' M9,'+-h*.25+' L-6,'+-h*.5+'" fill="none" stroke="#14233b" stroke-width="3" stroke-linejoin="round"/><circle cy="'+-h+'" r="5" fill="#c2261b"/></g>')}
function earth(d,cx,cy,rr,a0,a1){var q=[],k,a;for(k=0;k<=40;k++){a=(a0+(a1-a0)*k/40)*D;q.push(cx+rr*S(a),cy-rr*C(a))}var q2=q.slice();for(k=40;k>=0;k--){a=(a0+(a1-a0)*k/40)*D;q2.push(cx+(rr-34)*S(a),cy-(rr-34)*C(a))}d.path('M'+q2.join(' ')+' Z',null,0,{f:'#cfe8d4'}).l(q,'#3f8a57',5)}
FM.q('u10-q15',{t:['Ground wave and space wave propagation','தரை அலை மற்றும் வெளி அலைப் பரவல்'],q:['Explain the ground wave propagation and space wave propagation of electromagnetic waves through space.','வெளியின் வழியாக மின்காந்த அலை பரவுதலில் தரை அலை பரவல் மற்றும் வெளி அலை பரவல் ஆகியவற்றை விவரி.'],c:{d:B,h:R,R:G},
s:r`# Ground wave propagation | தரை அலைப் பரவல்
~ Frequency: nearly 2 kHz to 2 MHz | அதிர்வெண்: ஏறத்தாழ 2 kHz முதல் 2 MHz
If the electromagnetic waves glide over the surface of the Earth to reach the receiver, it is called ground wave propagation or surface wave propagation. | பரப்பியிலிருந்து வரும் மின்காந்த அலைகள் புவியின் தரையைத் தழுவிக்கொண்டு ஏற்பியை அடைந்தால் அது தரை அலைப் பரவல் அல்லது மேற்பரப்பு அலைப் பரவல் எனப்படும்.
Both the transmitting and receiving antennas must be close to the Earth’s surface. | பரப்பும் மற்றும் ஏற்கும் விண்ணலைக்கம்பிகள் இரண்டும் புவிப்பரப்புக்கு அருகில் இருக்க வேண்டும்.
# Uses of ground waves | தரை அலைகளின் பயன்கள்
~ The wave becomes weaker as it moves away. | தொலைவு செல்லச்செல்ல அலை வலுவிழக்கும்.
It is mainly used in local broadcasting, radio navigation, and for ship-to-ship, ship-to-shore and mobile communication. | இது முக்கியமாக உள்ளூர் ஒலிபரப்பு, ரேடியோ வழி கடற்பயணம், கப்பல்–கப்பல், கப்பல்–கரை, செல்பேசித் தகவல்தொடர்பில் பயன்படுகிறது.
# Space wave propagation | வெளி அலைப் பரவல்
~ Frequency: nearly 30 MHz to 400 GHz | அதிர்வெண்: ஏறத்தாழ 30 MHz முதல் 400 GHz
The process of sending and receiving information signal through space is called space wave communication. Electromagnetic waves above 30 MHz are called space waves. | தகவல் சைகையை வெளியின் வழியே அனுப்பும் மற்றும் பெறும் செயல்முறை வெளி அலைப் பரவல் எனப்படும். 30 MHz க்கு மேற்பட்ட மின்காந்த அலைகள் வெளி அலைகள் எனப்படும்.
These waves travel in a straight line from the transmitter to the receiver. So it is used for line of sight (LOS) communication. | இந்த அலைகள் பரப்பியிலிருந்து ஏற்பிக்கு நேர்க்கோட்டில் செல்கின்றன. எனவே இது நேர்க்கோட்டுப் பார்வைத் தகவல்தொடர்புக்குப் (LOS) பயன்படுகிறது.
# Range of space waves | வெளி அலைகளின் தொலைவு
~ $h$: height of antenna, $R$: radius of the Earth | $h$: விண்ணலைக்கம்பியின் உயரம், $R$: புவியின் ஆரம்
The range or distance of coverage ($d$) depends on the height ($h$) of the antenna. | பரப்புகை நிகழும் தொலைவு ($d$) விண்ணலைக்கம்பியின் உயரத்தைப் ($h$) பொருத்தது.
! d = √{2Rh}
# Uses of space waves | வெளி அலைகளின் பயன்கள்
Television telecast, satellite communication and RADAR are based on space wave propagation. | தொலைக்காட்சி ஒளிபரப்பு, செயற்கைக்கோள் தகவல்தொடர்பு, ரேடார் ஆகியவை வெளி அலைப் பரவலை அடிப்படையாகக் கொண்டவை.`,
d:function(d,f){var i=f.i,k,cx=290,cy=900,rr=600,P1=function(a,h){return[cx+(rr+h)*S(a*D),cy-(rr+h)*C(a*D)]},line=function(a0,a1,h,c,w){var q=[],j;for(j=0;j<=30;j++){var z=P1(a0+(a1-a0)*j/30,h);q.push(z[0],z[1])}d.l(q,c,w)};
 if(i<2){d.a(1);earth(d,cx,cy,rr,-27,27);var a=P1(-21,0),b=P1(21,0);tower(d,a[0],a[1],78,-21);d.x('<g transform="translate('+b[0]+' '+b[1]+') rotate(21)"><path d="M-24,0 V-30 L0,-50 L24,-30 V0 Z" fill="#ffe7c2" stroke="#14233b" stroke-width="3"/><rect x="-7" y="-20" width="14" height="20" fill="#a9713f"/></g>');
  for(k=0;k<8;k++){var s=(f.c*.16+k/8)%1,an=-19+s*38,q=[],j;for(j=0;j<=8;j++){var h=6+j*8,z=P1(an+1.6*Math.pow(1-Math.abs(j-3)/5,1)*1,h);q.push(z[0],z[1])}d.l(q,P,4,{op:i===1?1-s*.75:.9-s*.4})}
  d.t(290,410,'Earth|புவி',G,22).t(290,150,'the wave hugs the ground|அலை தரையைத் தழுவிச் செல்கிறது',P,21);if(i===1){d.a(2);d.path('M180,60 h90 l-16,26 h-58 Z','K',2.6,{f:'#cfe0fb'}).l([222,60,222,26],'K',3).path('M340,60 h90 l-16,26 h-58 Z','K',2.6,{f:'#cfe0fb'}).l([382,60,382,26],'K',3);for(k=0;k<3;k++){var u=(f.c*.6+k/3)%1;d.arc(222,30,16+u*110,-20,20,P,3,{op:1-u})}}return}
 if(i===2||i===4){d.a(3);earth(d,cx,cy,rr,-27,27);var A=P1(-19,0),Bq=P1(19,0);tower(d,A[0],A[1],120,-19);tower(d,Bq[0],Bq[1],120,19);var At=P1(-19,120),Bt=P1(19,120);
  if(i===2){pho2(At,Bt,0);d.a(3,1);d.l([At[0],At[1],Bt[0],Bt[1]],P,2.4,{d:1}).t(290,At[1]-20,'direct wave (straight line)|நேர் அலை (நேர்க்கோடு)',P,20);d.a(3,1,1);d.v(At[0],At[1],290,300,O,3).v(290,300,Bt[0],Bt[1],O,3).t(290,258,'reflected wave|எதிரொலிக்கப்பட்ட அலை',O,18)}
  else{d.a(5);d.r(262,38,56,40,'#ffc93c','K',2.6,6).r(192,44,62,28,'#2f6bff','K',2).r(326,44,62,28,'#2f6bff','K',2).t(290,22,'satellite|செயற்கைக்கோள்','K',18);pho2(At,[276,84],0);pho2([304,84],Bt,.4);d.t(290,440,'TV, satellite, RADAR|தொலைக்காட்சி, செயற்கைக்கோள், ரேடார்','K',20)}
  d.t(A[0]+6,A[1]+56,'transmitter|பரப்பி','K',18).t(Bq[0]-6,Bq[1]+56,'receiver|ஏற்பி','K',18);return}
 function pho2(p,q,ph){for(var j=0;j<3;j++)pho(d,p[0],p[1],q[0],q[1],(f.c*.45+j/3+ph)%1,P,54,14,7)}
 d.a(4);var hh=70+50*(.5+.5*S(f.c*.8)),R0=600;earth(d,190,900,R0,-14,38);var top=[190,900-R0-hh],al=Math.acos(R0/(R0+hh)),tx=190+R0*S(al),ty=900-R0*C(al);tower(d,190,300,hh,0);d.l([top[0],top[1],tx,ty],P,4).c(tx,ty,7,P,'#fff',2);d.dm(140,300,140,300-hh,'h',R);d.a(4,1);d.v(top[0]+ (tx-top[0])/2,top[1]+(ty-top[1])/2-30,tx,ty-30,B,2.4).v(top[0]+(tx-top[0])/2,top[1]+(ty-top[1])/2-30,top[0]+8,top[1]-30,B,2.4).m((190+tx)/2+10,(top[1]+ty)/2-44,'d',B,28);d.t(330,440,'higher antenna → longer distance|உயரம் அதிகம் → தொலைவு அதிகம்','K',20)}});

function fmw(t){return S(2*PI*34*t-9*C(2*PI*2*t))}
FM.q('u10-q16',{t:['Frequency modulation: advantages and limitations','அதிர்வெண் பண்பேற்றம்: நன்மைகளும் வரம்புகளும்'],q:['List out the advantages and limitations of frequency modulation.','அதிர்வெண் பண்பேற்றத்தின் நன்மை மற்றும் தீமைகளை வரிசைப்படுத்து.'],c:{},
s:r`# Frequency modulation (FM) | அதிர்வெண் பண்பேற்றம் (FM)
~ Only the frequency changes. | அதிர்வெண் மட்டுமே மாறும்.
The frequency of the carrier signal is modified in proportion to the instantaneous amplitude of the baseband signal. The amplitude and phase of the carrier signal remain constant. | அடிக்கற்றை சைகையின் கணநேர வீச்சுக்கு ஏற்ப ஊர்தி சைகையின் அதிர்வெண் மாற்றப்படுகிறது. ஊர்தி சைகையின் வீச்சும் கட்டமும் மாறாமல் இருக்கும்.
# Advantages | நன்மைகள்
~ FM radio sounds clear. | FM வானொலியின் ஒலி தெளிவானது.
(i) There is a large decrease in noise. So the signal-noise ratio increases. | (i) இரைச்சல் மிகவும் குறைவு. எனவே சைகை–இரைச்சல் விகிதம் அதிகரிக்கிறது.
(ii) The operating range is quite large. | (ii) செயல்படும் நெடுக்கம் மிக அதிகம்.
(iii) The transmission efficiency is very high, as all the transmitted power is useful. | (iii) பரப்பப்பட்ட திறன் முழுதும் பயன்படுவதால் பரப்புகை பயனுறுதிறன் மிகவும் அதிகம்.
(iv) FM bandwidth covers the entire frequency range which humans can hear. So FM radio has better quality compared to AM radio. | (iv) FM பட்டை அகலம் மனிதனால் கேட்கக்கூடிய அதிர்வெண் நெடுக்கம் முழுவதையும் உள்ளடக்கியது. எனவே AM ஐ விட FM வானொலி சிறந்த தரம் கொண்டது.
# Limitations | வரம்புகள்
~ Costly and covers less area | விலை அதிகம்; பரப்பு குறைவு
(i) FM requires a much wider channel. | (i) FM க்கு மிகவும் அகலமான அலைவரிசை தேவை.
(ii) FM transmitters and receivers are more complex and costly. | (ii) FM பரப்பிகளும் ஏற்பிகளும் மிகவும் சிக்கலானவை; விலை அதிகமானவை.
(iii) In FM reception, less area is covered compared to AM. | (iii) AM உடன் ஒப்பிடும்போது FM ஏற்பில் பரப்பு குறைவு.`,
d:function(d,f){var i=f.i,k;if(i===0){d.a(1);d.t(300,24,'baseband signal|அடிக்கற்றை சைகை',B,18);sig(d,80,36,vs,B,'e_s',1);d.t(300,156,'carrier signal|ஊர்தி சைகை',O,18);sig(d,212,34,function(t){return S(2*PI*34*t)},O,'e_c',1);d.a(1,1);d.t(300,288,'frequency modulated signal|அதிர்வெண் பண்பேற்றப்பட்ட சைகை',R,18);sig(d,360,48,fmw,R,'e_m',d.p(1,1,.4,4));if(d.p(1,1,.4,4)>.98)d.t(130,436,'close waves|நெருக்கம்','K',16).t(246,436,'wide waves|அகலம்','K',16);return}
 if(i===1){d.a(2);d.r(60,60,200,110,'#3a4557','K',2.6,12).r(84,78,96,34,'#cdeccf','K',1.6,4).m(132,104,'FM 98.3','K',19).c(222,112,26,'#8793a6','K',2.6).c(222,112,10,'#3a4557');for(k=0;k<3;k++){var s=(f.c*.7+k/3)%1;d.arc(250,112,16+s*60,-45,45,G,4,{op:1-s})}d.t(430,122,'clear sound|தெளிவான ஒலி',G,23);
  d.a(2,1);d.t(90,240,'noise|இரைச்சல்',R,20);[['AM',190,R],['FM',34,G]].forEach(function(z,m){d.t(180,240+m*44,z[0]+'|'+z[0],'K',20).r(220,222+m*44,z[1],26,z[2],null,0,4)});d.a(2,3);d.t(90,366,'quality|தரம்',G,20);[['AM',120,R],['FM',280,G]].forEach(function(z,m){d.t(180,366+m*44,z[0]+'|'+z[0],'K',20).r(220,348+m*44,z[1],26,z[2],null,0,4)});return}
 d.a(3);d.t(290,40,'channel width needed|தேவையான அலைவரிசை அகலம்','K',20);d.r(265,64,50,40,'#f3b1aa',R,2.6,4).t(180,92,'AM|AM','K',21).r(170,124,240,40,'#bfe0cc',G,2.6,4).t(126,152,'FM|FM','K',21);d.a(3,2);d.t(290,220,'area covered|உள்ளடக்கும் பரப்பு','K',20);var z=.5+.5*S(f.c*1.5);d.c(180,350,96,'#fbe3df',R,3).c(420,350,52,'#dff0e6',G,3).c(180,350,96*((f.c*.4)%1),'none',R,2.4,1).c(420,350,52*((f.c*.4)%1),'none',G,2.4,1);tower(d,180,362,44);tower(d,420,362,36);d.t(180,440,'AM|AM',R,21).t(420,440,'FM|FM',G,21)}});

FM.q('u10-q17',{t:['Satellite communication','செயற்கைக்கோள் தகவல்தொடர்பு'],q:['What is meant by satellite communication? Give its applications.','செயற்கைக்கோள் தகவல்தொடர்பு என்பதன் பொருள் என்ன? அதன் பயன்பாடுகள் யாவை?'],c:{},
s:r`# Meaning | பொருள்
~ The satellite works as a relay station in the sky. | செயற்கைக்கோள் வானில் உள்ள இடைநிலையம் போலச் செயல்படுகிறது.
Satellite communication is a mode of transmission of the signal between transmitter and receiver via satellite. | செயற்கைக்கோள் தகவல்தொடர்பு என்பது செயற்கைக்கோள் வழியாகப் பரப்பி மற்றும் ஏற்பி இடையே சைகையைப் பரிமாற்றும் முறையாகும்.
# Uplink | மேலிணைப்பு
~ Uplink frequency band: 6 GHz | மேலிணைப்பு அதிர்வெண் பட்டை: 6 GHz
The message signal from the Earth station is transmitted to the satellite via an uplink (frequency band 6 GHz). | புவி நிலையத்திலிருந்து தகவல் சைகை, மேலிணைப்பு (அதிர்வெண் பட்டை 6 GHz) மூலம் செயற்கைக்கோளுக்குப் பரப்பப்படுகிறது.
# Transponder and downlink | டிரான்ஸ்பான்டரும் கீழிணைப்பும்
~ Downlink frequency band: 4 GHz | கீழிணைப்பு அதிர்வெண் பட்டை: 4 GHz
In the satellite it is amplified by a transponder. Then it is retransmitted to another Earth station via a downlink (frequency band 4 GHz). | செயற்கைக்கோளில் டிரான்ஸ்பான்டர் என்ற கருவி அதைப் பெருக்குகிறது. பின் கீழிணைப்பு (அதிர்வெண் பட்டை 4 GHz) மூலம் மற்றொரு புவி நிலையத்துக்கு மீண்டும் பரப்பப்படுகிறது.
# Applications | பயன்பாடுகள்
~ Weather, communication, navigation | வானிலை, தகவல்தொடர்பு, வழிநடத்தல்
**Weather satellites:** monitor the weather and climate of the Earth. By measuring cloud mass they help us to predict rain and dangerous storms. | **வானிலை செயற்கைக்கோள்கள்:** புவியின் வானிலையையும் தட்பவெப்ப நிலையையும் கண்காணிக்கின்றன. மேகங்களின் நிறையை அளந்து மழை, புயல், சூறாவளியை முன்கணிக்க உதவுகின்றன.
**Communication satellites:** transmit television, radio and internet signals. Many satellites are used for long distances. | **தகவல்தொடர்பு செயற்கைக்கோள்கள்:** தொலைக்காட்சி, வானொலி, இணையச் சைகைகளைப் பரப்புகின்றன. நீண்ட தொலைவுக்குப் பல செயற்கைக்கோள்கள் பயன்படுகின்றன.
**Navigation satellites:** find the geographic location of ships, aircraft or any other object. | **வழிநடத்தும் செயற்கைக்கோள்கள்:** கப்பல்கள், விமானங்கள் அல்லது வேறு எந்தப் பொருளின் புவிசார் அமைவிடத்தைக் கண்டறிகின்றன.`,
d:function(d,f){var i=f.i,k;function sat(x,y,s){d.r(x-26*s,y-20*s,52*s,40*s,'#ffc93c','K',2.6,6).r(x-96*s,y-14*s,62*s,28*s,'#2f6bff','K',2).r(x+34*s,y-14*s,62*s,28*s,'#2f6bff','K',2).l([x-34*s,y,x-26*s,y],'K',3).l([x+26*s,y,x+34*s,y],'K',3)}
 function dish(x,y,m){d.l([x,y,x,y-28],'K',5).path('M'+(x-26*m)+','+(y-62)+' Q'+(x-22*m)+','+(y-22)+' '+(x+22*m)+','+(y-24)+' Z','K',3,{f:'#dfe6f1'}).l([x-2*m,y-43,x+12*m,y-62],'K',3)}
 if(i<3){d.a(1);earth(d,290,1000,620,-26,26);sat(290,80,1);dish(100,412,1);dish(480,412,-1);d.t(100,458,'sending station|பரப்பும் நிலையம்','K',17).t(474,458,'receiving station|ஏற்கும் நிலையம்','K',17);var up=i===0||i===1,dn=i===0||i===2;if(up){d.a(1);for(k=0;k<3;k++)pho(d,118,346,262,108,(f.c*.4+k/3)%1,B,56,14,7)}if(dn){d.a(i===0?1:3,i===0?1:0);for(k=0;k<3;k++)pho(d,318,108,462,346,(f.c*.4+k/3+.15)%1,R,56,14,7)}
  if(i===1){d.a(2);d.t(110,206,'uplink|மேலிணைப்பு',B,23).t(110,236,'6 GHz|6 GHz',B,22)}if(i===2){d.a(3);d.c(290,80,34+5*S(f.c*5),'none',O,3.4).t(290,150,'amplified|பெருக்கப்படுகிறது',O,19);d.a(3,1);d.t(474,206,'downlink|கீழிணைப்பு',R,23).t(474,236,'4 GHz|4 GHz',R,22)}return}
 d.a(4);sat(100,70,.62);d.path('M190,70 a24,24 0 0 1 44,-14 a28,28 0 0 1 52,10 a20,20 0 0 1 4,40 h-96 a18,18 0 0 1 -4,-36 Z','K',2.6,{f:'#dfe6f1'});for(k=0;k<5;k++){var z=(f.c*.9+k*.2)%1;d.l([200+k*18,112+z*26,197+k*18,122+z*26],B,3)}d.t(440,90,'weather|வானிலை',G,24);
 d.a(4,2);sat(100,214,.62);d.r(200,186,92,60,'#222b3a','K',3,6).r(208,194,76,44,'#bfe0ff',null,0,2);d.path('M238,204 l22,12 -22,12 Z',null,0,{f:R}).l([232,246,224,258],'K',3).l([260,246,268,258],'K',3);for(k=0;k<2;k++)pho(d,136,214,196,214,(f.c*.7+k/2)%1,P,26,10,5);d.t(440,226,'communication|தகவல்தொடர்பு',B,24);
 d.a(4,3);sat(100,356,.62);d.path('M190,376 h110 l-18,30 h-74 Z','K',2.6,{f:'#cfe0fb'}).l([246,376,246,340],'K',3).path('M180,412 q15,-10 30,0 t30,0 t30,0 t30,0',B,3);d.path('M246,300 a17,17 0 0 1 17,17 q0,10 -17,28 q-17,-18 -17,-28 a17,17 0 0 1 17,-17 Z',R,2,{f:'#f08a80'}).c(246,317,6,'#fff');d.t(440,368,'navigation|வழிநடத்தல்',O,24)}});
})();
