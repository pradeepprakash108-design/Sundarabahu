/* Revision notes, 3 marks: Paired concepts */
(function(){var r=String.raw,k=RK,q=k.q,B=k.B,G=k.G,R=k.R,O=k.O,P=k.P,M=k.M,K=k.K;
/* circuit, two waves, phasors; ph = how far the current is ahead */
function ac(d,f,part,ph,s1,s2){var w=f.c*1.3;d.a(1,0,-9);k.cir(d,40,60,180,130,{t:part,b:'AC'});d.a(1,1).m(130,244,'v = V_m sin ωt',B,23);d.a(s1,1).ax(290,120,0,0);d.v(290,125,560,125,K,2.4).v(290,210,290,36,K,2.4).m(552,152,'ωt',K,21);d.a(1,1,.3,1.2).cv(Math.sin,0,6.6,function(x){return 290+x*38},function(y){return 125-y*66},B,4.6,{k:80}).m(332,46,'v',B,25);d.a(s1,1,.2,1.2).cv(function(x){return Math.sin(x+ph)},0,6.6,function(x){return 290+x*38},function(y){return 125-y*42},R,4.6,{k:80}).m(ph?306:392,ph?72:72,'i',R,25);
d.a(s2,1).c(430,286,62,'#f7f9fd','#c3ccd9',2,1).l([356,286,510,286],M,1.8).l([430,212,430,356],M,1.8);var a=w;d.v(430,286,430+60*Math.cos(a),286-60*Math.sin(a),B,5,{full:1}).v(430,286,430+42*Math.cos(a+ph),286-42*Math.sin(a+ph),R,5,{full:1}).m(430+76*Math.cos(a),294-76*Math.sin(a),'V_m',B,21).m(430+(ph?62:26)*Math.cos(a+(ph||.6)),294-(ph?62:40)*Math.sin(a+(ph||.6)),'I_m',R,21).t(250,300,'phasor/diagram|கட்ட/விளக்கப்படம்',M,18)}
q('r20-q1',4,'AC circuit with resistor|மின்தடை மட்டும் உள்ள AC சுற்று','Explain the AC circuit containing pure resistor.|மின்தடை மட்டும் உள்ள மாறுதிசை மின்னோட்டச் சுற்றை விளக்குக.',r`# Applied voltage | அளிக்கப்படும் மின்னழுத்தம்
A resistor $R$ is connected across an alternating voltage source. | மின்தடை $R$, மாறுதிசை மின்னழுத்த மூலத்துடன் இணைக்கப்பட்டுள்ளது.
= v = V_m sin ωt     (1)
# Current | மின்னோட்டம்
~ Both waves rise and fall together. | இரு அலைகளும் ஒன்றாகவே ஏறி இறங்கும்.
The potential difference across $R$ is $V_R$ = $iR$. By Kirchhoff's loop rule, | $R$ க்குக் குறுக்கே மின்னழுத்த வேறுபாடு $V_R$ = $iR$. கிர்க்காஃபின் சுற்று விதிப்படி,
= v − iR = 0     "so|எனவே"     iR = V_m sin ωt
= i = ⟨V_m¦R⟩ sin ωt
! i = I_m sin ωt     (2)
Here $I_m$ = $⟨V_m¦R⟩$ is the peak value of the current. | இங்கு $I_m$ = $⟨V_m¦R⟩$ என்பது மின்னோட்டத்தின் பெரும மதிப்பு.
# Phase relation | கட்டத் தொடர்பு
~ In the phasor diagram, both arrows are in the same direction. | கட்ட விளக்கப்படத்தில் இரு அம்புகளும் ஒரே திசையில் இருக்கும்.
From (1) and (2), the applied voltage and the current are in phase with each other. | (1), (2) இலிருந்து, மின்னழுத்தமும் மின்னோட்டமும் ஒரே கட்டத்தில் உள்ளன.`,function(d,f){ac(d,f,'R:R',0,2,3)});
q('r20-q2',4,'AC circuit with capacitor|மின்தேக்கி மட்டும் உள்ள AC சுற்று','Explain the AC circuit containing pure capacitor.|மின்தேக்கி மட்டும் உள்ள மாறுதிசை மின்னோட்டச் சுற்றை விளக்குக.',r`# Applied voltage | அளிக்கப்படும் மின்னழுத்தம்
A capacitor $C$ is connected across an alternating voltage source. | மின்தேக்கி $C$, மாறுதிசை மின்னழுத்த மூலத்துடன் இணைக்கப்பட்டுள்ளது.
= v = V_m sin ωt     (1)
# Current | மின்னோட்டம்
~ The current reaches its peak first. The voltage comes later. | மின்னோட்டம் முதலில் பெருமத்தை அடையும். மின்னழுத்தம் பின்னர் வரும்.
Let $q$ be the charge on the capacitor. By Kirchhoff's loop rule, | மின்தேக்கியில் உள்ள மின்னூட்டம் $q$ என்க. கிர்க்காஃபின் சுற்று விதிப்படி,
= v − ⟨q¦C⟩ = 0     "so|எனவே"     q = C V_m sin ωt
= i = ⟨dq¦dt⟩ = ω C V_m cos ωt
= i = ⟨V_m¦1/ωC⟩ sin (ωt + ⟨π¦2⟩)
! i = I_m sin (ωt + ⟨π¦2⟩)     (2)
# Phase relation | கட்டத் தொடர்பு
From (1) and (2), the current leads the applied voltage by $⟨π¦2⟩$ (90°). | (1), (2) இலிருந்து, மின்னோட்டம் மின்னழுத்தத்தை விட $⟨π¦2⟩$ (90°) முந்தி உள்ளது.
# Capacitive reactance | மின்தேக்கி மின்மறுப்பு
~ It is the resistance of the capacitor to ac. Unit: ohm. | இது ac க்கு மின்தேக்கி தரும் தடை. அலகு: ஓம்.
! X_C = ⟨V_m¦I_m⟩ = ⟨1¦ωC⟩`,function(d,f){ac(d,f,'C:C',Math.PI/2,2,3);d.a(4,1).m(130,344,'X_C = 1/ωC',G,24)});
})();
