
FM.q('u06-q6',{t:['Refraction at a single spherical surface','ஒற்றைக் கோளகப் பரப்பில் ஒளிவிலகல்'],q:['Derive the equation for refraction at single spherical surface.','ஒற்றைக் கோளகப்பரப்பில் ஏற்படும் ஒளிவிலகலுக்கான சமன்பாட்டைப் பெறுக.'],c:{α:G,β:O,γ:R,i:B,r:P,'n_1':B,'n_2':O},
s:r`# The surface | கோளகப் பரப்பு
~ $n_2$ > $n_1$ | $n_2$ > $n_1$
A spherical surface separates two transparent media of refractive indices $n_1$ and $n_2$. C is its centre of curvature and P is its pole. | $n_1$, $n_2$ ஒளிவிலகல் எண்கள் கொண்ட இரு ஒளிபுகும் ஊடகங்களை ஒரு கோளகப்பரப்பு பிரிக்கிறது. C வளைவு மையம்; P பரப்பின் முனை.
Light from a point object O falls on the surface at N. It bends towards the normal NC and meets the axis at I. The image is formed at I. | O என்ற புள்ளிப் பொருளிலிருந்து வரும் ஒளி N இல் விழுகிறது. அது செங்குத்துக்கோடு NC ஐ நோக்கி விலகி, அச்சை I இல் சந்திக்கிறது. I இல் பிம்பம் ஏற்படுகிறது.
# Snell’s law at N | N இல் ஸ்னெல் விதி
~ The rays are close to the axis, so the angles are small. | கதிர்கள் அச்சுக்கு மிக அருகில் உள்ளதால் கோணங்கள் மிகச் சிறியவை.
= n_1 sin i = n_2 sin r
As the angles are small, | கோணங்கள் மிகச்சிறியவை என்பதால்,
= n_1i = n_2r #1
# Angles at O, C and I | O, C, I இல் கோணங்கள்
For small angles, tan of the angle is equal to the angle. | சிறிய கோணங்களுக்கு, கோணத்தின் டேன் மதிப்பு கோணத்துக்குச் சமம்.
= α = ⟨PN¦PO⟩ , β = ⟨PN¦PC⟩ , γ = ⟨PN¦PI⟩ #2
# Use the triangles | முக்கோணங்களிலிருந்து
~ Exterior angle = sum of the two opposite interior angles. | வெளிக்கோணம் = இரு உள்ளெதிர்க் கோணங்களின் கூடுதல்.
In triangle ONC: | முக்கோணம் ONC இல்:
= i = α + β
In triangle INC: | முக்கோணம் INC இல்:
= β = r + γ ⇒ r = β - γ
Put these in (1). | இவற்றை (1) இல் பிரதியிட,
= n_1(α + β) = n_2(β - γ)
= n_1α + n_2γ = (n_2 - n_1)β
# Substitute the angles | கோணங்களைப் பிரதியிடல்
= n_1⟨~{PN}¦PO⟩ + n_2⟨~{PN}¦PI⟩ = (n_2 - n_1)⟨~{PN}¦PC⟩
= ⟨n_1¦PO⟩ + ⟨n_2¦PI⟩ = ⟨n_2 - n_1¦PC⟩ #3
# Apply sign convention | குறியீட்டு மரபு
= PO = -u , PI = +v , PC = +R
! ⟨n_2¦v⟩ - ⟨n_1¦u⟩ = ⟨n_2 - n_1¦R⟩
If the first medium is air, $n_1$ = 1 and $n_2$ = $n$. | முதல் ஊடகம் காற்று எனில் $n_1$ = 1, $n_2$ = $n$.
= ⟨n¦v⟩ - ⟨1¦u⟩ = ⟨n - 1¦R⟩`,
d:function(d,f){var y=230,p=220,R0=130,c=[p+R0,y],N,b=44*D,o=[30,y],al,ii,rr,ga,I;N=[c[0]-R0*C(b),y-R0*S(b)];al=Math.atan2(y-N[1],N[0]-o[0]);ii=al+b;rr=Math.asin(S(ii)/2.15);ga=b-rr;I=[N[0]+(y-N[1])/Math.tan(ga),y];
 d.a(1);d.x('<path d="M'+(c[0]-R0*C(76*D))+','+(y-R0*S(76*D))+' A'+R0+','+R0+' 0 0 0 '+(c[0]-R0*C(76*D))+','+(y+R0*S(76*D))+' H580 V'+(y-R0*S(76*D))+' Z" fill="rgba(125,175,240,.28)" opacity="'+d.op+'"/>').path('M'+(c[0]-R0*C(76*D))+','+(y-R0*S(76*D))+' A'+R0+','+R0+' 0 0 0 '+(c[0]-R0*C(76*D))+','+(y+R0*S(76*D)),B,4);
 if(f.i===3){var s=d.p(4,3)>0;d.a(4,s?3:1);if(s)tri(d,[I[0],y,N[0],N[1],c[0],y],R,'rgba(194,38,27,.15)');else tri(d,[o[0],y,N[0],N[1],c[0],y],G,'rgba(10,112,80,.15)')}
 d.a(1).l([14,y,570,y],'K',2.4).c(c[0],y,5,'K').m(c[0]+2,y+30,'C','K',25).m(p-16,y+28,'P','K',25).c(o[0],y,6,R).m(o[0],y+32,'O','K',25).m(60,130,'n_1',B,30).m(530,130,'n_2',O,30);
 d.a(1,2);ray(d,[o[0],y,N[0],N[1],I[0],y],Y,5,{g:d.p(1,2,.2,2.4)});d.l([N[0]-70*C(b),N[1]-70*S(b),c[0],y],'K',2.2,{d:1}).m(N[0]+8,N[1]-14,'N','K',25).c(I[0],y,6,R).m(I[0]+4,y+32,'I','K',25);
 d.a(2,1).arc(N[0],N[1],44,180-b/D,180+al/D,B,3.4).m(N[0]-62,N[1]-2,'i',B,28).arc(N[0],N[1],80,360-b/D,360-ga/D,P,3.4).m(N[0]+92,N[1]+60,'r',P,28);
 d.a(3,1).l([N[0],N[1],N[0],y],'K',2.6,{d:1}).arc(o[0],y,60,0,al/D,G,3.4).m(o[0]+76,y-8,'α',G,28).arc(c[0],y,34,180-b/D,180,O,3.4).m(c[0]-50,y-12,'β',O,28).arc(I[0],y,58,180-ga/D,180,R,3.4).m(I[0]-76,y-10,'γ',R,28);
 d.a(6,1).dm(o[0],400,p,400,'u',G).dm(p,400,I[0],400,'v',R).dm(p,440,c[0],440,'R','K')}});

FM.q('u06-q7',{t:['Lens maker’s formula','லென்ஸ் உருவாக்குபவரின் சமன்பாடு'],q:['Obtain lens maker’s formula and mention its significance.','லென்ஸ் உருவாக்குபவரின் சமன்பாட்டை வருவித்து, அதன் முக்கியத்துவத்தை எழுதுக.'],c:{'R_1':G,'R_2':P,'n_1':B,'n_2':O},
s:r`# A thin lens | மெல்லிய லென்ஸ்
~ $I'$ is the image by surface 1 alone. $I$ is the final image. | $I'$: பரப்பு 1 மட்டும் உருவாக்கும் பிம்பம். $I$: இறுதிப் பிம்பம்.
A thin lens of refractive index $n_2$ is kept in a medium of refractive index $n_1$. $R_1$ and $R_2$ are the radii of curvature of its two surfaces. | $n_2$ ஒளிவிலகல் எண் கொண்ட மெல்லிய லென்ஸ், $n_1$ ஒளிவிலகல் எண் கொண்ட ஊடகத்தில் உள்ளது. $R_1$, $R_2$ அதன் இரு பரப்புகளின் வளைவு ஆரங்கள்.
A ray from O is refracted by surface 1 towards $I'$. Before that, surface 2 refracts it again. The final image is at $I$. | O இலிருந்து வரும் கதிர், பரப்பு 1 இல் விலகி $I'$ ஐ நோக்கிச் செல்கிறது. அதற்கு முன் பரப்பு 2 அதை மீண்டும் விலக்குகிறது. இறுதிப் பிம்பம் $I$ இல் ஏற்படுகிறது.
For a single spherical surface, | ஒரு கோளகப் பரப்புக்கு,
= ⟨n_2¦v⟩ - ⟨n_1¦u⟩ = ⟨n_2 - n_1¦R⟩
# At surface 1 | பரப்பு 1 இல்
Light goes from $n_1$ to $n_2$. | ஒளி $n_1$ இலிருந்து $n_2$ க்குச் செல்கிறது.
= ⟨n_2¦v'⟩ - ⟨n_1¦u⟩ = ⟨n_2 - n_1¦R_1⟩ #1
# At surface 2 | பரப்பு 2 இல்
~ $I'$ acts as a virtual object for surface 2. | பரப்பு 2 க்கு $I'$ மாயப்பொருளாகச் செயல்படுகிறது.
Light goes from $n_2$ to $n_1$. | ஒளி $n_2$ இலிருந்து $n_1$ க்குச் செல்கிறது.
= ⟨n_1¦v⟩ - ⟨n_2¦v'⟩ = ⟨n_1 - n_2¦R_2⟩ #2
# Add (1) and (2) | (1), (2) ஐக் கூட்ட
= ⟨n_1¦v⟩ - ⟨n_1¦u⟩ = (n_2 - n_1)\p{⟨1¦R_1⟩ - ⟨1¦R_2⟩}
Divide by $n_1$. | $n_1$ ஆல் வகுக்க,
= ⟨1¦v⟩ - ⟨1¦u⟩ = \p{⟨n_2¦n_1⟩ - 1}\p{⟨1¦R_1⟩ - ⟨1¦R_2⟩} #3
# Object at infinity | பொருள் ஈறிலாத் தொலைவில்
~ Now the image is at the focus. | இப்போது பிம்பம் குவியத்தில் ஏற்படும்.
If $u$ = ∞, then $v$ = $f$. | $u$ = ∞ எனில் $v$ = $f$.
= ⟨1¦f⟩ = \p{⟨n_2¦n_1⟩ - 1}\p{⟨1¦R_1⟩ - ⟨1¦R_2⟩} #4
If the lens is in air, $n_1$ = 1 and $n_2$ = $n$. | லென்ஸ் காற்றில் இருந்தால் $n_1$ = 1, $n_2$ = $n$.
! ⟨1¦f⟩ = (n - 1)\p{⟨1¦R_1⟩ - ⟨1¦R_2⟩}
# Significance | முக்கியத்துவம்
~ More curved surface, shorter focal length. | வளைவு அதிகமானால் குவியத்தூரம் குறையும்.
It tells the lens manufacturer what curvature is needed to make a lens of desired focal length from a material of particular refractive index. | குறிப்பிட்ட ஒளிவிலகல் எண் கொண்ட பொருளிலிருந்து, விரும்பிய குவியத்தூரம் கொண்ட லென்ஸை உருவாக்க எவ்வளவு வளைவு தேவை என்பதை லென்ஸ் உருவாக்குபவருக்கு இது கூறுகிறது.
This formula holds good for any type of lens. | இச்சமன்பாடு அனைத்து வகை லென்ஸ்களுக்கும் பொருந்தும்.`,
d:function(d,f){var y=210,x=240,i=f.i;
 if(i<4){d.a(1);d.l([20,y,570,y],'K',2.4);lens(d,x,y,130,74);if(i===1)d.a(2).path('M'+x+','+(y-130)+' Q'+(x-74)+','+y+' '+x+','+(y+130),G,8);if(i===2)d.a(3).path('M'+x+','+(y-130)+' Q'+(x+74)+','+y+' '+x+','+(y+130),P,8);
  d.a(1).c(40,y,6,R).m(40,y+34,'O','K',26).m(x,y+34,'P','K',25).m(x-90,90,'n_1',B,29).m(x,y-88,'n_2',O,27).m(x+94,90,'n_1',B,29).t(x-62,y+62,'1','K',24).t(x+62,y+62,'2','K',24);
  d.a(1,2);ray(d,[40,y,x-20,y-72,x+22,y-68],i===1?G:Y,5,{g:d.p(1,2,.2,1.4)});ray(d,[x+22,y-68,440,y],Y,5,{g:d.p(1,2,1.5,1)});ray(d,[x+22,y-68,540,y],'M',3,{d:1,g:d.p(1,2,1.2,1)});d.c(440,y,6,R).m(440,y+34,'I','K',26).c(540,y,6,'M').m(546,y+34,"I'",'M',26);
  d.a(2,1).dm(40,400,x,400,'u','K').dm(x,430,540,430,"v'",'M').a(1,3).dm(x,400,440,400,'v',R)}
 else if(i===4){d.a(5);d.l([20,y,570,y],'K',2.4);lens(d,x,y,130,74);[-84,-42,42,84].forEach(function(h){ray(d,[30,y+h,x,y+h,430,y,520,y-h*.47],Y,4,{g:d.p(5,1,.2,2.4)})});d.c(430,y,6,R).m(430,y+36,'F',R,27).dm(x,400,430,400,'f',R).t(90,y-104,'from infinity|ஈறிலாத் தொலைவு','M',18)}
 else{d.a(6);[[110,46,280],[330,96,150]].forEach(function(q,k){var Y0=q[0];d.l([20,Y0,570,Y0],'K',2);lens(d,150,Y0,78,q[1]);[-44,44].forEach(function(h){ray(d,[30,Y0+h,150,Y0+h,150+q[2],Y0],Y,4)});d.c(150+q[2],Y0,6,R).dm(150,Y0+98,150+q[2],Y0+98,'f',R).t(480,Y0-34,k?'more curved|அதிக வளைவு':'less curved|குறைந்த வளைவு',k?P:G,19)})}}});

FM.q('u06-q8',{t:['Thin lens equation and magnification','மெல்லிய லென்ஸ் சமன்பாடும் உருப்பெருக்கமும்'],q:['Derive the equations for thin lens and for magnification.','மெல்லிய லென்ஸ் ஒன்றிற்கான சமன்பாட்டை வருவித்து, அதிலிருந்து உருப்பெருக்கத்திற்கான கோவையைப் பெறுக.'],c:{'n_1':B,'n_2':O},
s:r`# Refraction at the two surfaces | இரு பரப்புகளில் ஒளிவிலகல்
~ $I'$: image by surface 1. $I$: final image. | $I'$: பரப்பு 1 இன் பிம்பம். $I$: இறுதிப் பிம்பம்.
For surface 1, light goes from $n_1$ to $n_2$. | பரப்பு 1 இல் ஒளி $n_1$ இலிருந்து $n_2$ க்குச் செல்கிறது.
= ⟨n_2¦v'⟩ - ⟨n_1¦u⟩ = ⟨n_2 - n_1¦R_1⟩ #1
For surface 2, light goes from $n_2$ to $n_1$. | பரப்பு 2 இல் ஒளி $n_2$ இலிருந்து $n_1$ க்குச் செல்கிறது.
= ⟨n_1¦v⟩ - ⟨n_2¦v'⟩ = ⟨n_1 - n_2¦R_2⟩ #2
Add (1) and (2) and divide by $n_1$. | (1), (2) ஐக் கூட்டி $n_1$ ஆல் வகுக்க,
= ⟨1¦v⟩ - ⟨1¦u⟩ = \p{⟨n_2¦n_1⟩ - 1}\p{⟨1¦R_1⟩ - ⟨1¦R_2⟩} #3
# Object at infinity | பொருள் ஈறிலாத் தொலைவில்
~ Parallel rays meet at the focus. | இணைக்கதிர்கள் குவியத்தில் குவிகின்றன.
If $u$ = ∞, then $v$ = $f$. | $u$ = ∞ எனில் $v$ = $f$.
= ⟨1¦f⟩ = \p{⟨n_2¦n_1⟩ - 1}\p{⟨1¦R_1⟩ - ⟨1¦R_2⟩} #4
# Lens equation | லென்ஸ் சமன்பாடு
Comparing (3) and (4), | (3), (4) ஐ ஒப்பிட,
! ⟨1¦v⟩ - ⟨1¦u⟩ = ⟨1¦f⟩
This relates the object distance, the image distance and the focal length. It holds good for any type of lens. | இது பொருளின் தூரம், பிம்பத்தின் தூரம், குவியத்தூரம் ஆகியவற்றைத் தொடர்புபடுத்துகிறது. இது அனைத்து லென்ஸ்களுக்கும் பொருந்தும்.
# Magnification | உருப்பெருக்கம்
~ The two triangles are similar. | இரு முக்கோணங்களும் ஒத்த முக்கோணங்கள்.
$OO'$ is an object of height $h$. The ray through P goes straight. The ray parallel to the axis passes through F. They meet at $I'$. | $OO'$ என்பது $h$ உயரமுள்ள பொருள். P வழியே செல்லும் கதிர் நேராகச் செல்லும். அச்சுக்கு இணையான கதிர் F வழியே செல்லும். இரண்டும் $I'$ இல் சந்திக்கின்றன.
Lateral magnification is the ratio of the height of the image to the height of the object. | பிம்பத்தின் உயரத்திற்கும் பொருளின் உயரத்திற்கும் உள்ள விகிதமே பக்கவாட்டு உருப்பெருக்கம்.
= m = ⟨II'¦OO'⟩
From similar triangles $POO'$ and $PII'$, | $POO'$, $PII'$ ஒத்த முக்கோணங்களிலிருந்து,
= ⟨II'¦OO'⟩ = ⟨PI¦PO⟩
# Apply sign convention | குறியீட்டு மரபு
= ⟨-h'¦h⟩ = ⟨v¦-u⟩
! m = ⟨h'¦h⟩ = ⟨v¦u⟩
Using the lens equation, | லென்ஸ் சமன்பாட்டைப் பயன்படுத்த,
= m = ⟨f¦f + u⟩ = ⟨f - v¦f⟩
The magnification is negative for a real image and positive for a virtual image. | உருப்பெருக்கம் மெய்பிம்பத்துக்கு எதிர்க்குறி; மாயபிம்பத்துக்கு நேர்க்குறி.`,
d:function(d,f){var y=210,x=250,i=f.i;d.a(1);d.l([20,y,570,y],'K',2.4);
 if(i===0){lens(d,240,y,130,74);d.a(1).c(40,y,6,R).m(40,y+34,'O','K',26).m(150,90,'n_1',B,29).m(240,y-88,'n_2',O,27).m(334,90,'n_1',B,29).t(178,y+62,'1','K',24).t(302,y+62,'2','K',24);ray(d,[40,y,220,y-72,262,y-68,440,y],Y,5,{g:d.p(1,1,.2,2)});ray(d,[262,y-68,540,y],'M',3,{d:1,g:d.p(1,1,1.4,1)});d.c(440,y,6,R).m(440,y+34,'I','K',26).c(540,y,6,'M').m(546,y+34,"I'",'M',26).dm(40,400,240,400,'u','K').dm(240,400,440,400,'v',R).dm(240,436,540,436,"v'",'M')}
 else if(i===1){lens(d,240,y,130,74);d.a(2);[-84,-42,42,84].forEach(function(h){ray(d,[30,y+h,240,y+h,430,y,520,y-h*.47],Y,4,{g:d.p(2,1,.2,2.4)})});d.c(430,y,6,R).m(430,y+36,'F',R,27).dm(240,400,430,400,'f',R)}
 else{var F=110,u=200,v=1/(1/F-1/u),h=96,h2=h*v/u,X=x+v;if(i>2){d.a(4,3);tri(d,[x,y,x-u,y,x-u,y-h],G,'rgba(10,112,80,.16)');tri(d,[x,y,X,y,X,y+h2],R,'rgba(194,38,27,.16)')}d.a(i<3?3:4);lens(d,x,y,140,56);d.v(x-u,y,x-u,y-h+2,G,6).m(x-u,y+30,'O',G,25).m(x-u-6,y-h-14,"O'",G,25);ray(d,[x-u,y-h,x,y-h,X,y+h2],Y,4.4,{g:i<4?d.p(i<3?3:4,1,.2,2):1});ray(d,[x-u,y-h,x,y,X,y+h2],O,4.4,{g:i<4?d.p(i<3?3:4,1,1,2):1});d.c(x+F,y,5,'K').m(x+F+4,y-14,'F','K',25).m(x-18,y+32,'P','K',25);d.v(X,y,X,y+h2-2,R,6).m(X+8,y-14,'I',R,25).m(X+8,y+h2+28,"I'",R,25);
  d.dm(x-u,420,x,420,'u',G).dm(x,420,X,420,'v',R);if(i<3)d.dm(x,384,x+F,384,'f','K');if(i>2)d.a(4).m(x-u-24,y-h/2,'h',G,28).a(5).m(X+28,y+h2/2+10,"h'",R,28)}}});

/* prism of 60 degrees, n = 1.5: path of a ray for the angle of incidence i1 (degrees) */
function prism(i1,n,cx,yt,s,q){var A=[cx,yt],b=[cx-s/2,yt+s*.866],c=[cx+s/2,yt+s*.866],Q=[A[0]+(b[0]-A[0])*q,A[1]+(b[1]-A[1])*q],r1=Math.asin(S(i1*D)/n)/D,r2=60-r1,i2=Math.asin(Math.min(1,n*S(r2*D)))/D,t=(-30+r1)*D,ux=C(t),uy=-S(t),k=((A[0]-Q[0])*.866-(A[1]-Q[1])*.5)/(ux*.866-uy*.5),Rr=[Q[0]+ux*k,Q[1]+uy*k],e=(30-i2)*D,a=(-30+i1)*D;return{A:A,B:b,C:c,Q:Q,R:Rr,r1:r1,r2:r2,i2:i2,d:i1+i2-60,a:a,e:e,Pp:[Q[0]-150*C(a),Q[1]+150*S(a)],Ss:[Rr[0]+150*C(e),Rr[1]-150*S(e)]}}
function meet(p,a,q,b){var ax=C(a),ay=-S(a),bx=C(b),by=-S(b),t=((q[0]-p[0])*by-(q[1]-p[1])*bx)/(ax*by-ay*bx);return[p[0]+ax*t,p[1]+ay*t]}
function dprism(d,z,o){var M=meet(z.Q,z.a,z.R,z.e),N=meet(z.Q,-30*D,z.R,210*D);d.path('M'+z.A+' L'+z.B+' L'+z.C+' Z',B,3.4,{f:'rgba(125,175,240,.24)'});if(o.quad){d.path('M'+z.A+' L'+z.Q+' L'+N+' L'+z.R+' Z',P,3,{f:'rgba(124,58,237,.18)'})}
 ray(d,[z.Pp[0],z.Pp[1],z.Q[0],z.Q[1],z.R[0],z.R[1],z.Ss[0],z.Ss[1]],Y,5,{g:o.g});d.l([z.Q[0]-60*.866,z.Q[1]-30,N[0],N[1]],'K',2.2,{d:1}).l([z.R[0]+60*.866,z.R[1]-30,N[0],N[1]],'K',2.2,{d:1});
 if(o.d){d.l([z.Q[0],z.Q[1],M[0]+110*C(z.a),M[1]-110*S(z.a)],'M',2.4,{d:1}).l([z.R[0],z.R[1],M[0],M[1]],'M',2.4,{d:1});d.arc(M[0],M[1],44,z.e/D,z.a/D,R,3.6).m(M[0]+62,M[1]+6,o.D||'d',R,29)}return{M:M,N:N}}
FM.q('u06-q9',{t:['Prism: deviation and refractive index','முப்பட்டகம்: திசைமாற்றக் கோணமும் ஒளிவிலகல் எண்ணும்'],q:['Derive the equation for angle of deviation produced by a prism and thus obtain the equation for refractive index of material of the prism.','முப்பட்டகம் ஒன்றின் திசைமாற்றக் கோணத்திற்கான சமன்பாட்டை வருவித்து, அதிலிருந்து முப்பட்டகம் செய்யப்பட்டுள்ள பொருளின் ஒளிவிலகல் எண்ணைக் காண்பதற்கான கோவையை வருவி.'],c:{'i_1':B,'i_2':B,'r_1':P,'r_2':P,d:R,D:R,A:G},
s:r`# Path of the ray | கதிரின் பாதை
~ The ray bends at both faces. | இரு முகங்களிலும் கதிர் விலகுகிறது.
Ray PQ falls on the face AB. QR is the path inside the prism. RS is the emergent ray. | PQ கதிர் AB முகத்தில் விழுகிறது. QR முப்பட்டகத்தினுள் கதிரின் பாதை. RS வெளியேறு கதிர்.
$i_1$, $r_1$: angles of incidence and refraction at AB. $r_2$, $i_2$: angles of incidence and emergence at AC. | $i_1$, $r_1$: AB இல் படுகோணம், விலகுகோணம். $r_2$, $i_2$: AC இல் படுகோணம், வெளியேறு கோணம்.
The angle between the incident ray and the emergent ray is the angle of deviation $d$. | படுகதிரின் திசைக்கும் வெளியேறும் கதிருக்கும் இடையே உள்ள கோணம் திசைமாற்றக் கோணம் $d$.
# Angle of deviation | திசைமாற்றக் கோணம்
At AB: | AB இல்:
= d_1 = i_1 - r_1
At AC: | AC இல்:
= d_2 = i_2 - r_2
Total deviation: | மொத்தத் திசைமாற்றக் கோணம்:
= d = d_1 + d_2 = (i_1 + i_2) - (r_1 + r_2) #1
# Find r₁ + r₂ | r₁ + r₂ ஐக் காணல்
~ In the quadrilateral AQNR, the angles at Q and R are 90°. | நாற்கரம் AQNR இல் Q, R இல் கோணங்கள் 90°.
In quadrilateral AQNR: | நாற்கரம் AQNR இல்:
= A + "∠QNR" = 180° #2
In triangle QNR: | முக்கோணம் QNR இல்:
= r_1 + r_2 + "∠QNR" = 180° #3
From (2) and (3), | (2), (3) இலிருந்து,
= r_1 + r_2 = A #4
Put this in (1). | இதை (1) இல் பிரதியிட,
! d = i_1 + i_2 - A
# Angle of minimum deviation | சிறும திசைமாற்றக் கோணம்
~ As $i_1$ increases, $d$ decreases to $D$ and then increases. | $i_1$ கூடும்போது $d$ குறைந்து $D$ ஐ அடைந்து பின் கூடும்.
The minimum value of the angle of deviation is called angle of minimum deviation $D$. | திசைமாற்றக் கோணத்தின் சிறும மதிப்பு சிறும திசைமாற்றக் கோணம் $D$ எனப்படும்.
At minimum deviation $i_1$ = $i_2$ and $r_1$ = $r_2$. The ray inside the prism is parallel to the base. | சிறும நிலையில் $i_1$ = $i_2$, $r_1$ = $r_2$. முப்பட்டகத்தினுள் விலகுகதிர் அடிப்பரப்புக்கு இணையாகச் செல்லும்.
# Refractive index | ஒளிவிலகல் எண்
Put $i_1$ = $i_2$ = $i$ and $r_1$ = $r_2$ = $r$. | $i_1$ = $i_2$ = $i$, $r_1$ = $r_2$ = $r$ எனப் பிரதியிட,
= D = 2i - A ⇒ i = ⟨A + D¦2⟩
= 2r = A ⇒ r = ⟨A¦2⟩
By Snell’s law, | ஸ்னெல் விதிப்படி,
= n = ⟨sin i¦sin r⟩
! n = ⟨sin\p{⟨A + D¦2⟩}¦sin\p{⟨A¦2⟩}⟩`,
d:function(d,f){var i=f.i,k;
 if(i===3){var I=50+20*S(f.c*.8)+1.5,z=prism(I,1.5,420,40,200,.45);d.a(4);z.Pp=[z.Q[0]-84*C(z.a),z.Q[1]+84*S(z.a)];z.Ss=[z.R[0]+76*C(z.e),z.R[1]-76*S(z.e)];d.path('M'+z.A+' L'+z.B+' L'+z.C+' Z',B,3,{f:'rgba(125,175,240,.24)'});ray(d,[z.Pp[0],z.Pp[1],z.Q[0],z.Q[1],z.R[0],z.R[1],z.Ss[0],z.Ss[1]],Y,4.4);var M=meet(z.Q,z.a,z.R,z.e);d.l([z.Q[0],z.Q[1],M[0]+60*C(z.a),M[1]-60*S(z.a)],'M',2.2,{d:1}).l([z.R[0],z.R[1],M[0],M[1]],'M',2.2,{d:1}).arc(M[0],M[1],30,z.e/D,z.a/D,R,3);
  var X=function(u){return 70+(u-28)*4.4},Yv=function(v){return 420-(v-34)*8.6},dv=function(u){return prism(u,1.5,0,0,1,.5).d};d.a(4).v(60,420,340,420,'K',2.6).v(60,430,60,200,'K',2.6).m(326,450,'i_1',B,27).m(34,216,'d',R,28);d.a(4,0,.3,1.6).cv(dv,30.2,84,X,Yv,R,4.5);d.a(4).c(X(I),Yv(z.d),8,Y,'K',2);d.a(4,1).l([60,Yv(37.2),X(48.6),Yv(37.2),X(48.6),420],'K',2,{d:1}).m(36,Yv(37.2)+8,'D',R,28).m(X(48.6)+4,448,'i_1 = i_2',B,20);return}
 var q=i===4,z2=prism(q?48.59:56,1.5,290,40,360,q?.5:.52),o=dprism(d.a(1)||d,z2,{g:i===0?d.p(1,1,.3,2.4):1,d:d.p(1,3)>0,quad:i===2,D:q?'D':'d'});
 d.a(1).m(z2.A[0]+30,z2.A[1]+6,'A',G,27).m(z2.B[0]-18,z2.B[1]+14,'B','K',25).m(z2.C[0]+18,z2.C[1]+14,'C','K',25).arc(z2.A[0],z2.A[1],36,240,300,G,3);
 d.a(1,1).m(z2.Pp[0]-6,z2.Pp[1]+30,'P','K',24).m(z2.Q[0]-10,z2.Q[1]+32,'Q','K',24).m(z2.R[0]+10,z2.R[1]+32,'R','K',24).m(z2.Ss[0]+4,z2.Ss[1]+28,'S','K',24).m(o.N[0],o.N[1]+30,'N','K',24);
 d.a(1,2).arc(z2.Q[0],z2.Q[1],34,150,180+z2.a/D,B,3.2).m(z2.Q[0]-52,z2.Q[1]-2,q?'i':'i_1',B,25).arc(z2.R[0],z2.R[1],34,z2.e/D,30,B,3.2).m(z2.R[0]+54,z2.R[1]-0,q?'i':'i_2',B,25);
 var t1=-30+z2.r1,t2=t1+180;d.arc(z2.Q[0],z2.Q[1],46,-30,t1,P,3.2).m(z2.Q[0]+62,z2.Q[1]+(q?24:22),q?'r':'r_1',P,24).arc(z2.R[0],z2.R[1],46,t2,210,P,3.2).m(z2.R[0]-62,z2.R[1]+(q?24:30),q?'r':'r_2',P,24)}});

var VC=[['Violet|ஊதா','#7c3aed'],['Indigo|கருநீலம்','#4338ca'],['Blue|நீலம்','#1d74f5'],['Green|பச்சை','#16a34a'],['Yellow|மஞ்சள்','#e5b700'],['Orange|ஆரஞ்சு','#f07c12'],['Red|சிவப்பு','#dc2626']];
FM.q('u06-q10',{t:['Dispersion and dispersive power','நிறப்பிரிகையும் நிறப்பிரிகைத் திறனும்'],q:['What is dispersion? Obtain the equation for dispersive power of a medium.','நிறப்பிரிகை என்றால் என்ன? ஊடகம் ஒன்றின் நிறப்பிரிகைத் திறனுக்கான கோவையைப் பெறுக.'],c:{'δ_V':P,'δ_R':R,'n_V':P,'n_R':R},
s:r`# Dispersion | நிறப்பிரிகை
~ VIBGYOR: violet bends the most, red bends the least. | VIBGYOR: ஊதா அதிகம் விலகும்; சிவப்பு குறைவாக விலகும்.
Dispersion is the splitting of white light into its constituent colours. This band of colours is called spectrum. | வெள்ளை ஒளியில் உள்ள வண்ணங்கள் தனித்தனியாகப் பிரியும் நிகழ்வு நிறப்பிரிகை எனப்படும். இவ்வண்ணங்களின் தொகுப்பு நிறமாலை எனப்படும்.
In a medium, different colours travel with different speeds. So the refractive index is different for different colours. | ஊடகத்தில் வெவ்வேறு வண்ணங்கள் வெவ்வேறு வேகங்களில் செல்கின்றன. எனவே ஒளிவிலகல் எண்ணும் வண்ணத்துக்கு வண்ணம் மாறுபடும்.
# Small angle prism | சிறுகோண முப்பட்டகம்
~ Angle of the prism is about 10°. | முப்பட்டகக் கோணம் கிட்டத்தட்ட 10°.
$A$ is the angle of the prism and $δ$ is the angle of minimum deviation. | $A$ முப்பட்டகக் கோணம்; $δ$ சிறும திசைமாற்றக் கோணம்.
= n = ⟨sin\p{⟨A + δ¦2⟩}¦sin\p{⟨A¦2⟩}⟩
For small angles, sine of the angle is equal to the angle. | சிறிய கோணங்களுக்கு சைன் மதிப்பு கோணத்துக்குச் சமம்.
= n = ⟨(A + δ)/2¦A/2⟩ = 1 + ⟨δ¦A⟩ ⇒ δ = (n - 1)A #1
# Deviation of violet and red | ஊதா, சிவப்பின் திசைமாற்றம்
= δ_V = (n_V - 1)A , δ_R = (n_R - 1)A
# Angular dispersion | கோண நிறப்பிரிகை
~ It is the angle between the violet and the red rays. | இது ஊதா, சிவப்புக் கதிர்களுக்கு இடையே உள்ள கோணம்.
= δ_V - δ_R = (n_V - n_R)A #2
# Dispersive power | நிறப்பிரிகைத் திறன்
~ $δ$ and $n$ are for a middle colour (yellow or green). | $δ$, $n$: நடு வண்ணத்துக்கு (மஞ்சள் அல்லது பச்சை).
It is the ratio of the angular dispersion of the extreme colours to the deviation of any middle colour. | இறுதி வண்ணங்களின் கோண நிறப்பிரிகைக்கும், நடு வண்ணத்தின் திசைமாற்றக் கோணத்துக்கும் உள்ள விகிதம் நிறப்பிரிகைத் திறன்.
= ω = ⟨"angular dispersion|கோண நிறப்பிரிகை"¦"middle deviation|நடு வண்ணத் திசைமாற்றம்"⟩ = ⟨δ_V - δ_R¦δ⟩
= ω = ⟨(n_V - n_R)~{A}¦(n - 1)~{A}⟩
! ω = ⟨n_V - n_R¦n - 1⟩
It has no unit and is always positive. It depends only on the material of the prism, not on the angle of the prism. | இதற்கு அலகு இல்லை; எப்போதும் நேர்க்குறி. இது முப்பட்டகப் பொருளை மட்டுமே சார்ந்தது; முப்பட்டகக் கோணத்தைச் சார்ந்ததல்ல.`,
d:function(d,f){var i=f.i;
 if(i===0){d.a(1);var z=prism(52,1.5,220,60,300,.42);d.path('M'+z.A+' L'+z.B+' L'+z.C+' Z','K',3.4,{f:'#e4eefb'});d.l([z.Pp[0],z.Pp[1],z.Q[0],z.Q[1]],'#c8ccd6',10).l([z.Pp[0],z.Pp[1],z.Q[0],z.Q[1]],'#fff',6);VC.forEach(function(v,k){var w=prism(52,1.62-.034*k,220,60,300,.42),g=d.p(1,1,.4+.05*k,1.4);if(g>0){var x2=440,y2=w.R[1]+(x2-w.R[0])*Math.tan(-w.e);d.l([w.Q[0],w.Q[1],w.R[0],w.R[1]],v[1],3.4);if(g>.4)d.l([w.R[0],w.R[1],w.R[0]+(x2-w.R[0])*(g-.4)/.6,w.R[1]+(y2-w.R[1])*(g-.4)/.6],v[1],5);if(g>=1){var ly=300+(3-k)*25;d.l([440,y2,464,ly],v[1],2).t(516,ly+6,v[0],v[1],18)}}});d.t(90,340,'white light|வெள்ளை ஒளி','M',19);return}
 var y=200,x=200,A=18,q=[x,y];d.a(2);d.path('M'+x+',70 L'+(x-46)+',330 H'+(x+46)+' Z',B,3.4,{f:'rgba(125,175,240,.24)'}).m(x,56,'A',G,27);
 var L=330,dv=function(a){return[x+L*C(a*D),y+L*S(a*D)]},g=d.p(2,1,.2,1.4);d.l([20,y,x-23,y],'#c8ccd6',9).l([20,y,x-23,y],'#fff',5).hd(110,y,0,'M',16);d.l([x,y,560,y],'M',2.4,{d:1});
 if(i===1){ray(d,[x-23,y,x+22,y+4,x+L*C(14*D),y+L*S(14*D)],'#e5b700',5,{g:g});d.a(2,1).arc(x,y,190,-14,0,'K',3).m(x+214,y+36,'δ','K',29)}
 else{[[20,VC[0][1]],[14,VC[4][1]],[8,VC[6][1]]].forEach(function(v){d.a(3);var e=dv(v[0]);ray(d,[x-23,y,x+22,y+22*Math.tan(v[0]*D),e[0],e[1]],v[1],4.6,{g:d.p(3,1,.2,1.4)})});var e=dv(20);d.a(3,1).t(e[0]+22,e[1]+24,'V|V',P,24).t(dv(8)[0]+20,dv(8)[1]+6,'R|R',R,24);if(i<4)d.arc(x,y,150,-8,0,R,3).m(x+150,y-12,'δ_R',R,25).arc(x,y,250,-20,0,P,3).m(x+250,y-12,'δ_V',P,25);else d.a(5).arc(x,y,220,-14,0,'K',3).m(x+220,y-12,'δ','K',28);
  if(i>=3){d.a(4,1).arc(x,y,L-10,-20,-8,O,5).m(x+L*C(14*D)-54,y+L*S(14*D)+58,'δ_V - δ_R',O,25)}}}});
})();
