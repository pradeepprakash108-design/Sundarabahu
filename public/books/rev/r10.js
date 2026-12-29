/* Revision notes, 3 marks: Laws */
(function(){var r=String.raw,k=RK,q=k.q,B=k.B,G=k.G,R=k.R,O=k.O,P=k.P,M=k.M,K=k.K;
q('r10-q1',3,'Biot–Savart law|பயட் – சாவர்ட் விதி','State Biot–Savart law.|பயட் – சாவர்ட் விதியைக் கூறுக.',r`#S
~ Near the wire the field is strong. Far away it is weak. | கம்பியின் அருகில் புலம் வலிமையானது. தொலைவில் வலிமை குறைவு.
The magnitude of the magnetic field $dB$ at a point P, at a distance $r$ from a small length $dl$ of a conductor carrying current, varies | மின்னோட்டம் பாயும் கடத்தியின் சிறு நீளக்கூறு $dl$ இலிருந்து $r$ தொலைவில் உள்ள புள்ளி P இல் காந்தப்புலம் $dB$ இன் எண்மதிப்பு,
(i) directly as the strength of the current $I$ | (i) மின்னோட்டம் $I$ க்கு நேர்த்தகவில் இருக்கும்
(ii) directly as the magnitude of the length element $dl$ | (ii) நீளக்கூறு $dl$ க்கு நேர்த்தகவில் இருக்கும்
(iii) directly as the sine of the angle $θ$ between $dl$ and $r$ | (iii) $dl$ க்கும் $r$ க்கும் இடையே உள்ள கோணத்தின் சைன் மதிப்பிற்கு ($sin θ$) நேர்த்தகவில் இருக்கும்
(iv) inversely as the square of the distance $r$ | (iv) தொலைவு $r$ இன் இருமடிக்கு எதிர்த்தகவில் இருக்கும்
#F
! dB = ⟨μ_0¦4π⟩ ⟨I dl sin θ¦r^2⟩`,function(d){d.a(1,0,-9).path('M120,340 C90,250 110,130 170,20',O,9);d.v(100,250,102,206,R,5,{}).m(74,232,'I',R,27);d.a(1,1).l([106,190,122,130],K,10).m(66,166,'dl',K,26).l([114,160,154,16],M,2.2,{d:1}).v(114,160,420,216,B,4.6).m(290,176,'r',B,28).arc(114,160,62,-10,75,G,3).m(196,136,'θ',G,27);d.a(1,2).fld(430,218,'x',P,16).m(476,226,'dB',P,28).t(430,262,'P',K,22).a(1,2).t(440,300,'into the page|தாளின் உள்நோக்கி',P,18)});
q('r10-q2',4,'Faraday’s laws|ஃபாரடே விதிகள்','State Faraday’s laws of electromagnetic induction.|மின்காந்தத் தூண்டலின் ஃபாரடே விதிகளைக் கூறுக.',r`# First law | முதல் விதி
~ Magnet at rest: no current. Magnet moving: current flows. | காந்தம் ஓய்வில்: மின்னோட்டம் இல்லை. காந்தம் நகர்ந்தால்: மின்னோட்டம் பாயும்.
Whenever the magnetic flux linked with a closed circuit changes, an emf is induced in the circuit. It lasts as long as the magnetic flux is changing. | ஒரு மூடிய சுற்றுடன் தொடர்புடைய காந்தப்பாயம் மாறும்போதெல்லாம், அச்சுற்றில் ஒரு மின்னியக்கு விசை தூண்டப்படும். காந்தப்பாயம் மாறிக்கொண்டிருக்கும் வரை அது நீடிக்கும்.
# Second law | இரண்டாம் விதி
The magnitude of the induced emf in a closed circuit is equal to the time rate of change of magnetic flux linked with the circuit. | மூடிய சுற்றில் தூண்டப்படும் மின்னியக்கு விசையின் எண்மதிப்பு, சுற்றுடன் தொடர்புடைய காந்தப்பாயம் காலத்தைப் பொருத்து மாறும் வீதத்திற்குச் சமம்.
! ε = −⟨dΦ_B¦dt⟩
For a coil of $N$ turns | $N$ சுற்றுகள் கொண்ட சுருளுக்கு
! ε = −N ⟨dΦ_B¦dt⟩`,function(d,f){var u=Math.sin(f.c*1.6),x=100+u*34,n=Math.cos(f.c*1.6)*34;d.a(1,0,-9).coil(300,140,480,140,6,O,7,46).l([300,140,300,280,360,280],K,3).l([480,140,480,280,420,280],K,3).c(390,280,34,'W',K,3.4).l([390,298,390+Math.sin(n*Math.PI/180)*28*1.4,298-Math.cos(n*Math.PI/180)*38],R,4).t(390,334,'G',K,22);d.r(x-70,118,70,44,'#c2261b',K,2).r(x,118,70,44,'#1d4ed8',K,2).t(x-35,148,'S','W',24).t(x+35,148,'N','W',24);d.v(n>=0?60:140,196,n>=0?140:60,196,G,5);[[92,20],[116,8],[140,0],[164,-8],[188,-20]].forEach(function(p){d.path('M'+(x+72)+','+(140+(p[0]-140)*.35)+' Q250,'+p[0]+' 290,'+(140+(p[0]-140)*1.1),P,2,{d:1})});d.t(100,232,'motion|இயக்கம்',G,18).t(390,70,'coil|சுருள்',O,20)});
q('r10-q3',6,'Laws of reflection|எதிரொளிப்பு விதிகள்','State the laws of reflection of light.|ஒளி எதிரொளிப்பின் விதிகளைக் கூறுக.',r`# First law | முதல் விதி
The incident ray, the reflected ray and the normal to the reflecting surface are all coplanar (they lie in the same plane). | படுகதிர், எதிரொளிப்புக் கதிர், எதிரொளிக்கும் பரப்பிற்கு வரையப்பட்ட செங்குத்துக்கோடு ஆகிய மூன்றும் ஒரே தளத்தில் அமையும்.
# Second law | இரண்டாம் விதி
The angle of incidence $i$ is equal to the angle of reflection $r$. | படுகோணம் $i$, எதிரொளிப்புக் கோணம் $r$ க்குச் சமம்.
! i = r`,function(d){d.a(1,0,-9).r(60,280,460,18,'#d7e6f3',K,2.4);for(var i=0;i<15;i++)d.l([74+i*31,298,62+i*31,314],M,2);d.a(1,1).l([290,280,290,40],M,2.6,{d:1}).t(290,32,'normal|செங்குத்துக்கோடு',M,19);k.ray(d,[90,80,290,280],R,5);k.ray(d,[290,280,490,80],B,5);d.t(100,60,'incident ray|படுகதிர்',R,19).t(470,60,'reflected ray|எதிரொளிப்புக் கதிர்',B,19);d.a(2,1).arc(290,280,78,90,135,R,4).arc(290,280,78,45,90,B,4).m(252,182,'i',R,30).m(328,182,'r',B,30)});
q('r10-q4',6,'Laws of refraction|ஒளிவிலகல் விதிகள்','State the laws of refraction of light.|ஒளிவிலகல் விதிகளைக் கூறுக.',r`# First law | முதல் விதி
~ Air to water: the ray bends towards the normal. | காற்றிலிருந்து நீருக்கு: கதிர் செங்குத்துக்கோட்டை நோக்கி வளையும்.
The incident ray, the refracted ray and the normal to the refracting surface are all coplanar. | படுகதிர், விலகுகதிர், ஒளிவிலகு பரப்பிற்கு வரையப்பட்ட செங்குத்துக்கோடு ஆகிய மூன்றும் ஒரே தளத்தில் அமையும்.
# Second law (Snell's law) | இரண்டாம் விதி (ஸ்னெல் விதி)
The ratio of the sine of the angle of incidence $i$ in the first medium to the sine of the angle of refraction $r$ in the second medium is equal to the ratio of the refractive index of the second medium $n_2$ to that of the first medium $n_1$. | முதல் ஊடகத்தில் படுகோணத்தின் சைன் மதிப்பிற்கும், இரண்டாம் ஊடகத்தில் விலகுகோணத்தின் சைன் மதிப்பிற்கும் உள்ள தகவு, இரண்டாம் ஊடகத்தின் ஒளிவிலகல் எண் $n_2$ க்கும் முதல் ஊடகத்தின் ஒளிவிலகல் எண் $n_1$ க்கும் உள்ள தகவிற்குச் சமம்.
! ⟨sin i¦sin r⟩ = ⟨n_2¦n_1⟩`,function(d){d.a(1,0,-9).r(40,180,500,164,'#cfe7fb').l([40,180,540,180],'#2e7bbf',3).m(82,150,'n_1',K,27).m(82,220,'n_2',K,27);d.a(1,1).l([290,30,290,340],M,2.6,{d:1});k.ray(d,[140,30,290,180],R,5);k.ray(d,[290,180,372,336],B,5);d.t(152,30,'incident ray|படுகதிர்',R,19,'end').t(466,300,'refracted ray|விலகுகதிர்',B,19);d.a(2,1).arc(290,180,66,90,135,R,4).arc(290,180,76,-90,-62,B,4).m(256,98,'i',R,30).m(316,282,'r',B,30)});
q('r10-q5',7,'Brewster’s law|புருஸ்டர் விதி','State Brewster’s law.|புருஸ்டர் விதியைக் கூறுக.',r`#S
~ For glass the polarising angle is about 57°. | கண்ணாடிக்குத் தளவிளைவுக் கோணம் சுமார் 57°.
The tangent of the polarising angle for a transparent medium is equal to its refractive index. | ஓர் ஒளிபுகும் ஊடகத்தின் தளவிளைவுக் கோணத்தின் டேஞ்சன்ட் மதிப்பு, அவ்வூடகத்தின் ஒளிவிலகல் எண்ணுக்குச் சமம்.
! tan i_p = n
#X
At the polarising angle $i_p$, the reflected ray and the refracted ray are perpendicular to each other. | தளவிளைவுக் கோணம் $i_p$ இல், எதிரொளிப்புக் கதிரும் விலகுகதிரும் ஒன்றுக்கொன்று செங்குத்தாக இருக்கும்.
The reflected light is completely plane polarised. | எதிரொளிப்பு ஒளி முழுமையாகத் தளவிளைவு அடைந்திருக்கும்.`,function(d){var X=290,Y=190,a=57*Math.PI/180,s=Math.sin(a),c=Math.cos(a),L=210;function el(x1,y1,x2,y2,cl,both){var i,u,x,y,A=Math.atan2(y2-y1,x2-x1)+Math.PI/2;for(i=1;i<6;i++){u=i/6;x=x1+(x2-x1)*u;y=y1+(y2-y1)*u;d.c(x,y,4.6,cl);if(both&&i<5)d.v(x+(x2-x1)/12,y+(y2-y1)/12,x+(x2-x1)/12+15*Math.cos(A),y+(y2-y1)/12+15*Math.sin(A),cl,2).v(x+(x2-x1)/12,y+(y2-y1)/12,x+(x2-x1)/12-15*Math.cos(A),y+(y2-y1)/12-15*Math.sin(A),cl,2)}}
d.a(1,0,-9).r(30,Y,520,160,'#d6ebfa').l([30,Y,550,Y],'#2e7bbf',3).t(76,330,'glass|கண்ணாடி','#2e7bbf',19);d.a(1,1).l([X,30,X,345],M,2.4,{d:1}).l([X-L*s,Y-L*c,X,Y],O,4);el(X-L*s,Y-L*c,X,Y,O,1);d.v(X,Y,X+L*s,Y-L*c,R,4,{full:1});el(X,Y,X+L*s,Y-L*c,R,0);d.v(X,Y,X+170*c,Y+170*s,B,4,{full:1});el(X,Y,X+170*c,Y+170*s,B,1);d.arc(X,Y,62,90,147,G,3).m(X-36,Y-74,'i_p',G,27).t(112,56,'ordinary light|சாதாரண ஒளி',O,18).t(462,44,'plane polarised|தளவிளைவு/அடைந்த ஒளி',R,18);d.a(2,1).arc(X,Y,40,-57,33,P,3.4).t(X+64,Y+26,'90°',P,21)});
q('r10-q6',7,'Malus’ law|மாலஸ் விதி','State Malus’ law.|மாலஸ் விதியைக் கூறுக.',r`#S
~ Turn the second polaroid: the light becomes dim, then dark. | இரண்டாம் போலராய்டைச் சுழற்றினால், ஒளி மங்கி, பின் இருளாகும்.
When a beam of plane polarised light of intensity $I_0$ is incident on an analyser, the intensity $I$ of the light transmitted from the analyser varies directly as the square of the cosine of the angle $θ$ between the transmission axes of the polariser and the analyser. | $I_0$ செறிவு கொண்ட தளவிளைவு அடைந்த ஒளி, தளவிளைவு ஆய்வி மீது படும்போது, அதிலிருந்து வெளியேறும் ஒளியின் செறிவு $I$, தளவிளைவாக்கி மற்றும் தளவிளைவு ஆய்வியின் பரிமாற்ற அச்சுகளுக்கு இடையே உள்ள கோணம் $θ$ இன் கொசைன் மதிப்பின் இருமடிக்கு நேர்த்தகவில் இருக்கும்.
! I = I_0 cos^2 θ
# Special cases | சிறப்பு நேர்வுகள்
When $θ$ = 0°, $I$ = $I_0$ (maximum) | $θ$ = 0° எனில், $I$ = $I_0$ (பெருமம்)
When $θ$ = 90°, $I$ = 0 (minimum) | $θ$ = 90° எனில், $I$ = 0 (சிறுமம்)`,function(d,f){var th=35,a=th*Math.PI/180;function pol(x,t,c,n){d.x('<ellipse cx="'+x+'" cy="170" rx="40" ry="96" fill="#eaf1fb" stroke="'+K+'" stroke-width="3"/>').l([x-38*Math.sin(t),170+86*Math.cos(t),x+38*Math.sin(t),170-86*Math.cos(t)],c,4,{d:'10 6'}).t(x,300,n,c,18)}
d.a(1,0,-9);k.ray(d,[16,170,130,170],O,4);pol(170,0,B,'polariser|தளவிளைவாக்கி');d.a(1,1);k.ray(d,[212,170,332,170],R,5);d.v(272,170,272,110,R,3.4).v(272,170,272,230,R,3.4).m(272,92,'I_0',R,28);d.a(1,0,-9);pol(374,a,G,'analyser|தளவிளைவு ஆய்வி');d.a(1,2).l([374,170,374,84],B,2.6,{d:1}).arc(374,170,58,90-24,90,P,3.4).m(388,100,'θ',P,24);k.ray(d,[416,170,560,170],R,3);var L=44*Math.cos(a);d.v(490,170,490+L*.5,170-L*.8,R,3).v(490,170,490-L*.5,170+L*.8,R,3).m(500,112,'I',R,28).t(290,346,'θ = '+th+'°:  I = 0.67 I_0',P,20)});
})();
