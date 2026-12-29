/* Revision notes, 2 marks: Power / Capacity */
(function(){var r=String.raw,k=RK,q=k.q,B=k.B,G=k.G,R=k.R,O=k.O,P=k.P,M=k.M,K=k.K;
q('r05-q1',1,'Capacitance|மின்தேக்குத்திறன்','Define capacitance. Give its unit.|மின்தேக்குத்திறனை வரையறு. அதன் அலகைத் தருக.',r`#D
~ More charge for the same voltage means more capacitance. | ஒரே மின்னழுத்தத்தில் அதிக மின்னூட்டம் சேர்ந்தால் மின்தேக்குத்திறன் அதிகம்.
Capacitance of a capacitor is the ratio of the charge on either plate to the potential difference between the plates. | மின்தேக்கியின் ஏதேனும் ஒரு தட்டில் உள்ள மின்னூட்டத்திற்கும், தட்டுகளுக்கிடையேயான மின்னழுத்த வேறுபாட்டிற்கும் உள்ள தகவு மின்தேக்குத்திறன் எனப்படும்.
! C = ⟨Q¦V⟩
#U
farad (F) or C V$^{-1}$ | ஃபாரட் (F) அல்லது C V$^{-1}$`,function(d){d.a(1,0,-9);k.plates(d,200,50,180,170,4);d.l([199,135,100,135,100,300,480,300,480,135,381,135],K,3).ce(290,300,180).m(290,350,'V',G,27).a(1,1).m(150,44,'+Q',R,28).m(430,44,'−Q',B,28);[74,116,158,200].forEach(function(y){d.v(214,y,366,y,P,2.6)})});
q('r05-q2',4,'Efficiency of a transformer|மின்மாற்றியின் பயனுறுதிறன்','Define the efficiency of a transformer.|மின்மாற்றியின் பயனுறுதிறனை வரையறு.',r`#D
~ Some power is always lost as heat, so $η$ is less than 100%. | சிறிது திறன் எப்போதும் வெப்பமாக வீணாகும்; எனவே $η$ 100% ஐ விடக் குறைவு.
Efficiency of a transformer is the ratio of the useful output power to the input power. | மின்மாற்றியின் பயனுள்ள வெளியீட்டுத் திறனுக்கும், உள்ளீட்டுத் திறனுக்கும் உள்ள தகவு அதன் பயனுறுதிறன் எனப்படும்.
#F
! η = ⟨"output power|வெளியீட்டுத் திறன்"¦"input power|உள்ளீட்டுத் திறன்"⟩ × 100%`,function(d){d.a(1,0,-9).r(190,60,200,200,'#c5ccd6',K,3).r(236,106,108,108,'W',K,3);[90,118,146,174,202].forEach(function(y,i){d.l([182,y+12,244,y],R,5);d.l([336,y+12,398,y],B,5)});d.a(1,1).v(40,160,150,160,R,14).t(92,120,'input|உள்ளீடு',R,21).v(420,160,520,160,B,11).t(480,120,'output|வெளியீடு',B,21);k.wave(d,260,52,250,8,O,2,5);k.wave(d,320,52,332,8,O,2,5);d.t(424,30,'loss (heat)|இழப்பு (வெப்பம்)',O,18).t(290,300,'transformer|மின்மாற்றி',K,20)});
function comp(d,s){var x=120,y=290,f=.72,L=300;d.a(1,0,-9).v(x,y,x+390,y,G,5).m(x+400,y+36,'V_{rms}',G,24);d.v(x,y,x+L*Math.cos(f),y-L*Math.sin(f),K,5).m(x+L*Math.cos(f)+30,y-L*Math.sin(f)-4,'I_{rms}',K,24).arc(x,y,60,0,41,M,2.6).m(x+80,y-22,'φ',M,26);d.a(1,1);if(s)d.v(x,y,x,y-L*Math.sin(f),R,6.5).l([x,y-L*Math.sin(f),x+L*Math.cos(f),y-L*Math.sin(f)],M,2.4,{d:1}).m(x-14,y-L*Math.sin(f)-14,'I_{rms} sin φ',R,25,'start');else d.v(x,y,x+L*Math.cos(f),y,R,8).l([x+L*Math.cos(f),y,x+L*Math.cos(f),y-L*Math.sin(f)],M,2.4,{d:1}).m(x+120,y+40,'I_{rms} cos φ',R,25)}
q('r05-q3',4,'Wattless current|சுழித்திறன் மின்னோட்டம்','What is wattless current?|சுழித்திறன் மின்னோட்டம் என்றால் என்ன?',r`#D
~ This part of the current is at 90° to the voltage. | மின்னோட்டத்தின் இக்கூறு மின்னழுத்தத்திற்கு 90° இல் உள்ளது.
The component of current $I_{rms} sin φ$, which is at 90° to the voltage, does not consume any power. It is called wattless current. | மின்னழுத்தத்திற்கு 90° கட்ட வேறுபாட்டில் உள்ள $I_{rms} sin φ$ என்ற மின்னோட்டக் கூறு திறனை நுகர்வதில்லை. இது சுழித்திறன் மின்னோட்டம் எனப்படும்.
#E
In a pure inductor or a pure capacitor, the current is wattless ($P_{av}$ = 0). | தூய மின்தூண்டி அல்லது தூய மின்தேக்கிச் சுற்றில் பாயும் மின்னோட்டம் ($P_{av}$ = 0).`,function(d){comp(d,1)});
q('r05-q4',4,'Wattful current|முழுத்திறன் மின்னோட்டம்','What is wattful current?|முழுத்திறன் மின்னோட்டம் என்றால் என்ன?',r`#D
~ This part of the current is in the same phase as the voltage. | மின்னோட்டத்தின் இக்கூறு மின்னழுத்தத்துடன் ஒரே கட்டத்தில் உள்ளது.
The component of current $I_{rms} cos φ$, which is in phase with the voltage, consumes power. It is called wattful current. | மின்னழுத்தத்துடன் ஒரே கட்டத்தில் உள்ள $I_{rms} cos φ$ என்ற மின்னோட்டக் கூறு திறனை நுகரும். இது முழுத்திறன் மின்னோட்டம் எனப்படும்.
#F
! P_{av} = V_{rms} I_{rms} cos φ`,function(d){comp(d,0)});
q('r05-q5',6,'Power of a lens|லென்சின் திறன்','What is the power of a lens? Give its unit.|லென்சின் திறன் என்றால் என்ன? அதன் அலகைத் தருக.',r`#D
~ A short focal length bends light more, so the power is more. | குவியத்தூரம் குறைந்தால் ஒளி அதிகம் வளையும்; திறன் அதிகம்.
The power of a lens is the reciprocal of its focal length in metre. | லென்சின் குவியத்தூரத்தின் (மீட்டரில்) தலைகீழி, அதன் திறன் எனப்படும்.
! P = ⟨1¦f⟩
#U
dioptre (D). It is positive for a convex lens and negative for a concave lens. | டையாப்டர் (D). குவிலென்சிற்கு நேர்க்குறி; குழிலென்சிற்கு எதிர்க்குறி.`,function(d){d.a(1,0,-9).l([30,170,560,170],M,2).a(1,0,-9);k.lens(d,220,170,120,40);d.a(1,1);[-80,-40,40,80].forEach(function(y){k.ray(d,[40,170+y,220,170+y,430,170],'#e2574c',3)});d.c(430,170,7,R).m(444,150,'F',R,27).dm(220,316,430,316,'f')});
q('r05-q6',4,'Power factor|திறன் காரணி','Define power factor.|திறன் காரணியை வரையறு.',r`#D
~ $φ$ is the phase angle between voltage and current. | $φ$ என்பது மின்னழுத்தத்திற்கும் மின்னோட்டத்திற்கும் இடையேயான கட்டக்கோணம்.
Power factor is the cosine of the angle of lead or lag ($cos φ$). | முந்து அல்லது பின்தங்கு கட்டக்கோணத்தின் கொசைன் மதிப்பு ($cos φ$) திறன் காரணி எனப்படும்.
#F
! cos φ = ⟨R¦Z⟩ = ⟨"true power|உண்மைத் திறன்"¦"apparent power|தோற்றத் திறன்"⟩`,function(d){d.a(1,1).l([90,290,430,290],B,6).l([430,290,430,90],O,6).l([90,290,430,90],R,6).m(260,326,'R',B,30).m(446,200,'X_L − X_C',O,26,'start').m(236,170,'Z',R,30).arc(90,290,90,0,30.5,K,3).m(204,268,'φ',K,28).l([410,290,410,270,430,270],M,2.4)});
q('r05-q7',4,'Q-factor|Q – காரணி','Define quality factor (Q-factor).|தரக் காரணியை (Q – காரணி) வரையறு.',r`#D
~ High Q: sharp peak, better tuning. | Q அதிகம்: கூர்மையான முகடு, சிறந்த ஒத்திசைவு.
Q-factor is the ratio of the voltage across $L$ or $C$ at resonance to the applied voltage. | ஒத்ததிர்வின்போது $L$ அல்லது $C$ க்குக் குறுக்கே உள்ள மின்னழுத்தத்திற்கும், செலுத்தப்பட்ட மின்னழுத்தத்திற்கும் உள்ள தகவு Q – காரணி எனப்படும்.
#F
! Q = ⟨1¦R⟩ √{⟨L¦C⟩}`,function(d){var X=function(x){return 70+x*220},Y=function(y){return 300-y*240},c=function(q){return function(w){return 1/Math.sqrt(1+q*q*Math.pow(w-1/w,2))}};d.a(1,0,-9).ax(70,300,460,270,'ω','I').a(1,1,0,1.4).cv(c(9),.12,2,X,Y,R,5).a(1,1,.8,1.4).cv(function(w){return .55*c(2)(w)},.12,2,X,Y,B,5).l([X(1),300,X(1),60],M,2,{d:1}).m(X(1),332,'ω_0',K,25).t(370,84,'high Q|அதிக Q',R,20).t(440,200,'low Q|குறைந்த Q',B,20)});
})();
