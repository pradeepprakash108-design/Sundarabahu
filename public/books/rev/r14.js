/* Revision notes, 3 marks: How? */
(function(){var r=String.raw,k=RK,q=k.q,B=k.B,G=k.G,R=k.R,O=k.O,P=k.P,M=k.M,K=k.K;
q('r14-q1',3,'Current sensitivity|மின்னோட்ட உணர்திறன்','What is the current sensitivity of a galvanometer? How can it be increased?|கால்வனாமீட்டரின் மின்னோட்ட உணர்திறன் என்றால் என்ன? அதை எவ்வாறு அதிகரிக்கலாம்?',r`#D
~ A sensitive galvanometer shows a large deflection for a small current. | உணர்திறன் மிக்க கால்வனாமீட்டர், சிறிய மின்னோட்டத்திற்கும் பெரிய விலகலைக் காட்டும்.
Current sensitivity is the deflection produced per unit current flowing through the galvanometer. | கால்வனாமீட்டர் வழியே ஓரலகு மின்னோட்டம் பாயும்போது ஏற்படும் விலகல், மின்னோட்ட உணர்திறன் எனப்படும்.
#F
! I_S = ⟨θ¦I⟩ = ⟨NAB¦K⟩ = ⟨1¦G⟩
# It can be increased by | இதை அதிகரிக்கும் வழிகள்
(i) increasing the number of turns $N$ | (i) சுற்றுகளின் எண்ணிக்கை $N$ ஐ அதிகரித்தல்
(ii) increasing the magnetic induction $B$ | (ii) காந்தத்தூண்டல் $B$ ஐ அதிகரித்தல்
(iii) increasing the area of the coil $A$ | (iii) கம்பிச்சுருளின் பரப்பு $A$ ஐ அதிகரித்தல்
(iv) decreasing the couple per unit twist of the suspension wire $K$ | (iv) தொங்கு இழையின் ஓரலகு முறுக்கத்திற்கான இரட்டை $K$ ஐக் குறைத்தல்
Phosphor-bronze wire is used, because its couple per unit twist is very small. | பாஸ்பர் – வெண்கலக் கம்பி பயன்படுகிறது; ஏனெனில் அதன் ஓரலகு முறுக்கத்திற்கான இரட்டை மிகக் குறைவு.`,function(d,f){var t=28*Math.min(1,.5+.5*Math.sin(f.c*1.1));d.a(1,0,-9).path('M40,90 H140 Q180,170 140,250 H40 Z',R,3,{f:'#f6c9c4'}).path('M460,90 H360 Q320,170 360,250 H460 Z',B,3,{f:'#cbdafb'}).t(82,182,'N',R,34).t(420,182,'S',B,34).l([250,20,250,96],O,4).l([214,20,286,20],K,6);d.x('<g transform="translate(250 170) skewY('+(-t*.35)+')"><rect x="'+(-52*Math.cos(t*Math.PI/180))+'" y="-74" width="'+(104*Math.cos(t*Math.PI/180))+'" height="148" fill="none" stroke="'+O+'" stroke-width="10" rx="6"/></g>');d.l([250,244,250,290],O,4);
d.a(1,1).arc(250,330,64,40,140,M,2.6).v(250,330,250+58*Math.sin(t*Math.PI/180),330-58*Math.cos(t*Math.PI/180),R,4.4).m(332,330,'θ',R,27);d.a(3,1);[['N ↑',B],['B ↑',P],['A ↑',G],['K ↓',R]].forEach(function(z,i){d.a(3,1+i).r(486,60+i*62,76,46,'#fff8e6',z[1],2.6,8).t(524,91+i*62,z[0],z[1],24)});d.a(3,4).t(200,58,'suspension wire|தொங்கு இழை',O,17,'end')});
q('r14-q2',3,'Galvanometer to ammeter|கால்வனாமீட்டர் → அம்மீட்டர்','How is a galvanometer converted into an ammeter?|கால்வனாமீட்டரை அம்மீட்டராக மாற்றுவது எவ்வாறு?',r`# Method | முறை
~ Most of the current goes through the shunt. So the galvanometer is safe. | பெரும்பகுதி மின்னோட்டம் இணைதடம் வழியே செல்லும். எனவே கால்வனாமீட்டர் பாதுகாப்பாக இருக்கும்.
A galvanometer is converted into an ammeter by connecting a low resistance called shunt $S$ in parallel with it. | கால்வனாமீட்டருடன் குறைந்த மின்தடை (இணைதடம் $S$) ஒன்றைப் பக்க இணைப்பில் இணைப்பதன் மூலம், அது அம்மீட்டராக மாற்றப்படுகிறது.
# Shunt resistance | இணைதட மின்தடை
Potential difference across G = potential difference across S | G க்குக் குறுக்கே மின்னழுத்த வேறுபாடு = S க்குக் குறுக்கே மின்னழுத்த வேறுபாடு
= I_g R_g = (I − I_g) S
! S = ⟨I_g¦I − I_g⟩ R_g
# Resistance of the ammeter | அம்மீட்டரின் மின்தடை
= ⟨1¦R_a⟩ = ⟨1¦R_g⟩ + ⟨1¦S⟩
! R_a = ⟨R_g S¦R_g + S⟩
# Use | பயன்பாடு
~ An ideal ammeter has zero resistance. | நல்லியல்பு அம்மீட்டரின் மின்தடை சுழி.
An ammeter is a low resistance instrument. It is always connected in series in a circuit. | அம்மீட்டர் ஒரு குறைந்த மின்தடை கொண்ட கருவி. இது எப்போதும் சுற்றில் தொடரிணைப்பில் இணைக்கப்படும்.`,function(d){d.a(1,0,-9).l([20,140,560,140],K,3.4).l([130,140,130,256,450,256,450,140],K,3.4).met(290,140,'G',34).c(130,140,5,K).c(450,140,5,K);d.a(1,1).zz(230,256,350,256).m(290,310,'S',B,30).t(290,338,'low resistance|குறைந்த மின்தடை',B,18);d.a(2,1).v(40,140,100,140,R,5).m(66,116,'I',R,28).v(160,140,222,140,G,5).m(196,116,'I_g',G,27).v(142,256,206,256,R,5).m(176,236,r`I − I_g`,R,24).m(290,92,'R_g',K,26);d.a(3,1).r(100,54,380,300,'rgba(29,78,216,.05)',B,3,18,{}).t(400,86,'ammeter|அம்மீட்டர்',B,21)});
q('r14-q3',3,'Galvanometer to voltmeter|கால்வனாமீட்டர் → வோல்ட்மீட்டர்','How is a galvanometer converted into a voltmeter?|கால்வனாமீட்டரை வோல்ட்மீட்டராக மாற்றுவது எவ்வாறு?',r`# Method | முறை
~ The high resistance allows only a very small current. | அதிக மின்தடை மிகச் சிறிய மின்னோட்டத்தையே அனுமதிக்கும்.
A galvanometer is converted into a voltmeter by connecting a high resistance $R_h$ in series with it. | கால்வனாமீட்டருடன் அதிக மின்தடை $R_h$ ஒன்றைத் தொடரிணைப்பில் இணைப்பதன் மூலம், அது வோல்ட்மீட்டராக மாற்றப்படுகிறது.
# High resistance | அதிக மின்தடை
Current through the galvanometer | கால்வனாமீட்டர் வழியே மின்னோட்டம்
= I_g = ⟨V¦R_g + R_h⟩
! R_h = ⟨V¦I_g⟩ − R_g
# Resistance of the voltmeter | வோல்ட்மீட்டரின் மின்தடை
! R_v = R_g + R_h
# Use | பயன்பாடு
~ An ideal voltmeter has infinite resistance. | நல்லியல்பு வோல்ட்மீட்டரின் மின்தடை ஈறிலி.
A voltmeter is a high resistance instrument. It is always connected in parallel with the circuit element. | வோல்ட்மீட்டர் ஓர் அதிக மின்தடை கொண்ட கருவி. இது எப்போதும் சுற்றுப் பகுதிக்குப் பக்க இணைப்பில் இணைக்கப்படும்.`,function(d){d.a(1,0,-9).l([40,130,540,130],K,3.4).met(180,130,'G',34).c(40,130,6,K).c(540,130,6,K);d.a(1,1).l([320,130,440,130],'#fff',9).zz(320,130,440,130).m(380,96,'R_h',B,29).t(380,182,'high resistance|அதிக மின்தடை',B,18);d.a(2,1).m(180,82,'R_g',K,26).v(56,130,126,130,G,5).m(92,112,'I_g',G,27).dm(40,226,540,226,'V');d.a(3,1).r(110,40,380,160,'rgba(29,78,216,.05)',B,3,18).t(300,64,'voltmeter|வோல்ட்மீட்டர்',B,21);d.a(4,1).l([40,130,40,306,220,306],K,3).l([360,306,540,306,540,130],K,3).l([220,306,360,306],K,3).l([236,306,344,306],'#fff',9).zz(236,306,344,306).m(290,346,'R',O,26)});
})();
