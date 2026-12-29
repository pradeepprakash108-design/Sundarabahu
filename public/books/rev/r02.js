/* Revision notes, 2 marks: Effects */
(function(){var r=String.raw,k=RK,q=k.q,B=k.B,G=k.G,R=k.R,O=k.O,P=k.P,M=k.M,K=k.K;
/* thermocouple: two metals joined at A and B */
function couple(d,a,b,ca,cb){d.a(1,0,-9).path('M110,190 Q290,60 470,190','#c9773a',8).path('M110,190 Q290,320 470,190','#6d7b8f',8).t(290,92,'copper|தாமிரம்','#a85a22',18).t(290,300,'iron|இரும்பு','#4b5a6e',18);d.a(1,1).c(110,190,30,ca,K,3).c(470,190,30,cb,K,3).t(110,197,'A',K,20).t(470,197,'B',K,20).t(70,250,a,K,18).t(510,250,b,K,18)}
q('r02-q1',2,'Seebeck effect|சீபெக் விளைவு','What is Seebeck effect?|சீபெக் விளைவு என்றால் என்ன?',r`#D
~ Temperature difference gives electricity. | வெப்பநிலை வேறுபாடு மின்சாரத்தைத் தரும்.
In a closed circuit of two different metals, an emf is developed when the two junctions are kept at different temperatures. This is Seebeck effect. | இரு வேறுபட்ட உலோகங்களால் ஆன மூடிய சுற்றின் இரு சந்திகளை வெவ்வேறு வெப்பநிலைகளில் வைக்கும்போது மின்னியக்கு விசை தோன்றும். இதுவே சீபெக் விளைவு.
The current due to this emf is called thermoelectric current. | இதனால் பாயும் மின்னோட்டம் வெப்ப மின்னோட்டம் எனப்படும்.`,function(d){couple(d,'cold|குளிர்ந்தது','hot|சூடானது','#bfe0fb','#f8b3a6');d.a(1,1);k.em(d,470,322,'🔥',44);k.em(d,110,322,'🧊',44);d.a(1,2).met(290,254,'G',22).v(210,134,250,120,P,5).m(222,106,'I',P,25)});
q('r02-q2',2,'Peltier effect|பெல்டியர் விளைவு','What is Peltier effect?|பெல்டியர் விளைவு என்றால் என்ன?',r`#D
~ Electricity gives a temperature difference. It is the reverse of Seebeck effect. | மின்சாரம் வெப்பநிலை வேறுபாட்டைத் தரும். இது சீபெக் விளைவின் மறுதலை.
When an electric current is passed through a thermocouple, heat is evolved at one junction and absorbed at the other junction. This is Peltier effect. | வெப்ப மின்னிரட்டையின் வழியே மின்னோட்டத்தைச் செலுத்தும்போது, ஒரு சந்தியில் வெப்பம் வெளிப்படும்; மற்றொரு சந்தியில் வெப்பம் உட்கவரப்படும். இதுவே பெல்டியர் விளைவு.
If the current is reversed, the hot and cold junctions are also interchanged. | மின்னோட்டத்தின் திசையை மாற்றினால், சூடான, குளிர்ந்த சந்திகளும் இடம் மாறும்.`,function(d){couple(d,'cold: heat/absorbed|குளிரும்: வெப்பம்/உட்கவரப்படும்','hot: heat/evolved|சூடாகும்: வெப்பம்/வெளிப்படும்','#bfe0fb','#f8b3a6');d.a(1,0,-9).r(262,238,56,36,'W').ce(290,254,0).a(1,1).v(262,110,200,130,P,5).m(222,98,'I',P,25).hd(384,238,-20,P,13)});
function bar(d,n,c,s,y,a,b){d.t(80,y+8,n,K,18).r(150,y-20,380,40,c,K,2.6,6).m(150,y-28,'A',K,22).m(530,y-28,'B',K,22).m(340,y-28,'C',R,22).c(340,y,15,'#f8b3a6',R,3).v(158,y+38,212,y+38,P,4.4).m(236,y+46,'I',P,23).t(245,y+7,a,s>0?B:R,16).t(435,y+7,b,s>0?R:B,16)}
q('r02-q3',2,'Thomson effect|தாம்சன் விளைவு','What is Thomson effect?|தாம்சன் விளைவு என்றால் என்ன?',r`#D
~ C is the heated point of the bar. | C என்பது சூடேற்றப்பட்ட புள்ளி.
If two points of a conductor are at different temperatures, the density of electrons at these points differs. So a potential difference is created between them. This is Thomson effect. | ஒரு கடத்தியின் இரு புள்ளிகள் வெவ்வேறு வெப்பநிலைகளில் இருந்தால், அப்புள்ளிகளில் எலக்ட்ரான் அடர்த்தி வேறுபடும். எனவே அவற்றுக்கிடையே மின்னழுத்த வேறுபாடு தோன்றும். இதுவே தாம்சன் விளைவு.
#E
Positive: copper, silver, zinc. Negative: iron, platinum, nickel. | நேர்க்குறி: தாமிரம், வெள்ளி, துத்தநாகம். எதிர்க்குறி: இரும்பு, பிளாட்டினம், நிக்கல்.`,function(d){d.a(1,1);bar(d,'copper|தாமிரம்','#f0c9a0',1,96,'absorbed|உட்கவரும்','evolved|வெளிப்படும்');d.a(2,1);bar(d,'iron|இரும்பு','#cfd6df',-1,256,'evolved|வெளிப்படும்','absorbed|உட்கவரும்')});
q('r02-q4',3,'Meissner effect|மெய்ஸ்னர் விளைவு','What is Meissner effect?|மெய்ஸ்னர் விளைவு என்றால் என்ன?',r`#D
~ $T_C$ is the transition temperature. | $T_C$ என்பது பெயர்வு வெப்பநிலை.
The magnetic flux is expelled from a material when it becomes a superconductor. This is called Meissner effect. | ஒரு பொருள் மீக்கடத்தியாக மாறும்போது, அதன் உள்ளே உள்ள காந்தப்பாயம் வெளியே தள்ளப்படும். இது மெய்ஸ்னர் விளைவு எனப்படும்.
So a superconductor is a perfect diamagnet. | எனவே மீக்கடத்தி ஒரு முழுமையான டயா காந்தப் பொருள்.`,function(d){d.a(1,0,-9).m(145,334,'T > T_C',R,24).l([290,20,290,340],'#c3ccd9',2,{d:1});[-60,-36,-12,12,36,60].forEach(function(x){d.v(145+x,296,145+x,36,B,3.4)});d.c(145,166,48,'rgba(240,201,160,.72)','#a9683a',3);d.a(1,1).m(435,334,'T < T_C',B,24);[-1,1].forEach(function(s){[[14,62],[38,80],[62,96]].forEach(function(z){var x=435+s*z[0],w=435+s*z[1];d.path('M'+x+',296 C'+x+',240 '+w+',224 '+w+',166 C'+w+',108 '+x+',92 '+x+',44',B,3.4).hd(x,42,-90,B,10)})});d.c(435,166,48,'#bfe0fb','#2e62b0',3).t(145,16,'normal|இயல்பு நிலை',R,18).t(435,16,'superconductor|மீக்கடத்தி',B,18)});
})();
