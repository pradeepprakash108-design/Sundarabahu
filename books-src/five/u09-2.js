
function burst(d,x,y,rr,c){for(var k=0;k<10;k++){var a=k*36*D;d.l([x+rr*C(a),y+rr*S(a),x+(rr+16)*C(a),y+(rr+16)*S(a)],c||Y,4)}}
function decay(d,f,o){ /* parent on the left, daughter + particles on the right */
 var T=o.T||5,p=(f.c%T)/T,q=Math.max(0,(p-.3)/.7),y=o.y||190;
 if(p<.3)nuc(d,190,y,o.n,o.z,o.s||12,{sh:f.c*1.6});else{nuc(d,190-26*q,y,o.n2||o.n,o.z2||o.z,o.s||12);if(q<.16)burst(d,190,y,74,Y);(o.out||[]).forEach(function(w){w(d,q,y)})}}

FM.q('u09-q7',{t:['Alpha decay','ஆல்பா சிதைவு'],q:['Discuss the alpha decay process with example.','ஆல்பா சிதைவு நிகழ்வினை எடுத்துக்காட்டுடன் விளக்குக.'],c:{Q:R},
s:r`# What happens | நிகழ்வது என்ன
~ An alpha particle is a helium nucleus: 2 protons + 2 neutrons. | ஆல்பா துகள் என்பது ஹீலியம் அணுக்கரு: 2 புரோட்டான் + 2 நியூட்ரான்.
When an unstable nucleus emits an α particle ($\n{4}{2}"He"$), it loses two protons and two neutrons. | நிலைத்தன்மையற்ற அணுக்கரு α–துகளை ($\n{4}{2}"He"$) வெளியிடும்போது, இரு புரோட்டான்களையும் இரு நியூட்ரான்களையும் இழக்கிறது.
So its atomic number $Z$ decreases by 2 and its mass number $A$ decreases by 4. | எனவே அணு எண் $Z$ இரண்டும், நிறை எண் $A$ நான்கும் குறையும்.
! \n{"A"}{"Z"}X → \n{"A−4"}{"Z−2"}Y + \n{4}{2}"He"
$X$ is the parent nucleus and $Y$ is the daughter nucleus. | $X$ என்பது தாய் அணுக்கரு, $Y$ என்பது சேய் அணுக்கரு.
# Example | எடுத்துக்காட்டு
~ Uranium changes to thorium. | யுரேனியம், தோரியமாக மாறுகிறது.
Uranium $\n{238}{92}"U"$ decays to thorium $\n{234}{90}"Th"$ by emitting an α particle. | யுரேனியம் $\n{238}{92}"U"$, α–துகளை உமிழ்ந்து தோரியம் $\n{234}{90}"Th"$ ஆகச் சிதைவுறுகிறது.
= \n{238}{92}"U" → \n{234}{90}"Th" + \n{4}{2}"He"
# Disintegration energy | சிதைவு ஆற்றல்
~ The lost mass comes out as energy. | இழந்த நிறை ஆற்றலாக வெளிப்படுகிறது.
The total mass of the daughter nucleus and the α particle is less than the mass of the parent nucleus. | சேய் அணுக்கரு மற்றும் α–துகளின் மொத்த நிறை, தாய் அணுக்கருவின் நிறையை விடக் குறைவு.
= Δm = m_X - m_Y - m_α
This difference in mass is released as energy, called the disintegration energy $Q$. | இந்த நிறை வேறுபாடு ஆற்றலாக வெளிப்படுகிறது. இது சிதைவு ஆற்றல் $Q$ எனப்படும்.
! Q = (m_X - m_Y - m_α)c^2
# When does it happen? | எப்போது நிகழும்?
~ Most of the energy goes to the light α particle. | பெரும்பகுதி ஆற்றல் இலேசான α–துகளுக்குச் செல்கிறது.
For spontaneous decay $Q$ > 0. If the parent is at rest, $Q$ is the total kinetic energy of the daughter nucleus and the α particle. | தன்னியல்பான சிதைவுக்கு $Q$ > 0. தாய் அணுக்கரு ஓய்வில் இருந்தால், $Q$ என்பது சேய் அணுக்கரு மற்றும் α–துகளின் மொத்த இயக்க ஆற்றல்.
If $Q$ < 0, the decay cannot occur on its own; energy must be supplied. | $Q$ < 0 எனில் சிதைவு தன்னிச்சையாக நிகழாது; ஆற்றல் அளிக்க வேண்டும்.`,
d:function(d,f){var i=f.i,al=function(d,q,y){var x=232+q*270;nuc(d,x,y,4,2,12)};
 if(i===2){d.a(3);d.l([290,80,290,330],'K',5).l([240,330,340,330],'K',5).l([130,98,450,62],'K',5);d.l([76,236,130,98,184,236],'K',2).l([386,200,450,62,514,200],'K',2).path('M70,236 H190 L170,262 H90 Z','K',2.4,{f:'#dfe6f1'}).path('M380,200 H520 L500,226 H400 Z','K',2.4,{f:'#dfe6f1'});nuc(d,130,196,24,10,8);nuc(d,430,163,20,8,8);nuc(d,488,183,4,2,8);d.t(130,296,'parent|தாய்','K',21).t(450,260,'daughter + α|சேய் + α','K',21);d.a(3,1).r(180,370,220,50,'#fff3cf',Y,3,10).m(290,404,'Δm → Q',R,30);return}
 d.a(i+1);decay(d,f,{n:30,z:13,n2:26,z2:11,y:190,out:[al]});var p=(f.c%5)/5;d.t(170,310,p<.3?'parent X|தாய் X':'daughter Y|சேய் Y','K',22);if(p>.42)d.t(420,260,'α particle|α துகள்',R,22);
 if(i===0){d.a(1,1);d.t(290,370,'Z − 2 , A − 4|Z − 2 , A − 4',B,30)}
 if(i===1){d.a(2,1);nl(d,140,390,238,92,'U','K',30);d.v(180,380,236,380,'K',5);nl(d,300,390,234,90,'Th','K',30);d.m(366,390,'+','K',28);nl(d,440,390,4,2,'He',R,30)}
 if(i===3){d.a(4,1);if(p>.42){d.v(96,190,40,190,G,5,{full:1});d.v(400,130,520,130,G,8,{full:1})}d.t(290,390,'Q = total kinetic energy|Q = மொத்த இயக்க ஆற்றல்',G,23)}}});

FM.q('u09-q8',{t:['Beta decay','பீட்டா சிதைவு'],q:['Discuss the beta decay process with examples.','பீட்டா சிதைவு நிகழ்வினை எடுத்துக்காட்டுடன் விளக்குக.'],c:{},
s:r`# What is beta decay? | பீட்டா சிதைவு என்றால் என்ன?
~ The positron is the antiparticle of the electron: same mass, charge $+e$. | பாசிட்ரான் எலக்ட்ரானின் எதிர்த்துகள்: அதே நிறை, $+e$ மின்னூட்டம்.
In beta decay a radioactive nucleus emits either an electron or a positron. | பீட்டா சிதைவின்போது, கதிரியக்க அணுக்கரு எலக்ட்ரான் அல்லது பாசிட்ரானை வெளிவிடுகிறது.
If an electron ($e^-$) is emitted it is $β^-$ decay. If a positron ($e^+$) is emitted it is $β^+$ decay. | எலக்ட்ரான் ($e^-$) வெளியிடப்பட்டால் $β^-$ சிதைவு; பாசிட்ரான் ($e^+$) வெளியிடப்பட்டால் $β^+$ சிதைவு.
# β⁻ decay | β⁻ சிதைவு
~ A neutron changes into a proton. | ஒரு நியூட்ரான் புரோட்டானாக மாறுகிறது.
The atomic number increases by one. The mass number remains the same. | அணு எண் ஒன்று அதிகரிக்கும். நிறை எண் மாறாது.
= \n{"A"}{"Z"}X → \n{"A"}{"Z+1"}Y + e^- + \o{ν}
One neutron in the nucleus converts into a proton by emitting an electron and an antineutrino ($\o{ν}$). | அணுக்கருவில் உள்ள ஒரு நியூட்ரான், எலக்ட்ரானையும் எதிர் நியூட்ரினோவையும் ($\o{ν}$) வெளியிட்டுப் புரோட்டானாக மாறுகிறது.
= n → p + e^- + \o{ν}
# Example of β⁻ decay | β⁻ சிதைவுக்கு எடுத்துக்காட்டு
~ Carbon changes to nitrogen. | கார்பன், நைட்ரஜனாக மாறுகிறது.
= \n{14}{6}"C" → \n{14}{7}"N" + e^- + \o{ν}
# β⁺ decay | β⁺ சிதைவு
~ A proton changes into a neutron. | ஒரு புரோட்டான் நியூட்ரானாக மாறுகிறது.
The atomic number decreases by one. The mass number remains the same. | அணு எண் ஒன்று குறையும். நிறை எண் மாறாது.
= \n{"A"}{"Z"}X → \n{"A"}{"Z−1"}Y + e^+ + ν
One proton in the nucleus converts into a neutron by emitting a positron and a neutrino ($ν$). | அணுக்கருவில் உள்ள ஒரு புரோட்டான், பாசிட்ரானையும் நியூட்ரினோவையும் ($ν$) வெளியிட்டு நியூட்ரானாக மாறுகிறது.
= p → n + e^+ + ν
# Example of β⁺ decay | β⁺ சிதைவுக்கு எடுத்துக்காட்டு
~ Sodium changes to neon. | சோடியம், நியானாக மாறுகிறது.
= \n{22}{11}"Na" → \n{22}{10}"Ne" + e^+ + ν
# Important point | முக்கியக் குறிப்பு
The electron or positron does not come from inside the nucleus. It is produced only when the neutron changes into a proton or the proton changes into a neutron. | எலக்ட்ரானோ பாசிட்ரானோ அணுக்கருவினுள் இருந்ததில்லை. நியூட்ரான் புரோட்டானாகவோ, புரோட்டான் நியூட்ரானாகவோ மாறும்போது மட்டுமே அவை உருவாகின்றன.`,
d:function(d,f){var i=f.i,plus=i===3||i===4,T=5,p=(f.c%T)/T,q=Math.max(0,(p-.3)/.7);
 function beta(x,y,pos){if(pos){d.c(x,y,11,'#e88b1a','#fff',2).l([x-5,y,x+5,y],'#fff',2.6).l([x,y-5,x,y+5],'#fff',2.6)}else e1(d,x,y,11)}
 function nu(x,y){d.c(x,y,6,'#7a8aa3','#fff',1.6)}
 if(i===0){d.a(1);nuc(d,150,150,16,7,12);nuc(d,150,340,16,8,12);d.a(1,1);var z=(f.c*.4)%1;d.l([215,150,540,150],'M',1.6,{d:1}).l([215,340,540,340],'M',1.6,{d:1});beta(220+300*z,150);beta(220+300*z,340,1);d.t(390,116,'electron → β⁻ decay|எலக்ட்ரான் → β⁻ சிதைவு',B,21).t(390,306,'positron → β⁺ decay|பாசிட்ரான் → β⁺ சிதைவு',O,21);return}
 if(i===1||i===3){d.a(i+1);nuc(d,165,150,22,plus?11:9,13,{sh:p<.3?f.c*1.6:0});if(q>0){if(q<.16)burst(d,165,150,72,Y);beta(230+q*300,150-q*70,plus);nu(230+q*320,150+q*60);if(q>.3){d.m(230+q*300,118-q*70,plus?'e^+':'e^-',plus?O:B,26);if(plus)d.m(230+q*320,186+q*60,'ν','#5b6b86',26);else anu(d,230+q*320,186+q*60)}}
  d.a(i+1,3);var a=plus?proton:neutron,b=plus?neutron:proton;a(d,120,360,34);d.v(176,360,250,360,'K',5);b(d,306,360,34);d.m(120,424,plus?'p':'n','K',28).m(306,424,plus?'n':'p','K',28);d.a(i+1,3,.6);d.m(368,370,'+','K',28);beta(410,360,plus);d.m(410,424,plus?'e^+':'e^-',plus?O:B,28).m(454,370,'+','K',28);nu(500,360);if(plus)d.m(500,424,'ν','#5b6b86',28);else anu(d,500,424,28);return}
 if(i===2||i===4){d.a(i+1);var A=plus?22:14,Z=plus?11:6,s=plus?14:16;nuc(d,150,180,A,Z,s,{sh:p<.3?f.c*1.6:0});d.v(238,180,320,180,'K',6);nuc(d,420,180,A,Z+(plus?-1:1),s);d.t(150,310,plus?'sodium|சோடியம்':'carbon|கார்பன்','K',23).t(420,310,plus?'neon|நியான்':'nitrogen|நைட்ரஜன்','K',23).t(150,345,(plus?'11':'6')+' p , '+(plus?'11':'8')+' n|'+(plus?'11':'6')+' p , '+(plus?'11':'8')+' n','M',21).t(420,345,(plus?'10':'7')+' p , '+(plus?'12':'7')+' n|'+(plus?'10':'7')+' p , '+(plus?'12':'7')+' n','M',21);var w=(f.c*.4)%1;beta(280+w*180,140-w*100,plus);nu(280+w*220,215+w*0+w*60);return}
 d.a(6);var g=(f.c%4)/4;[[0,150],[1,340]].forEach(function(h){var y=h[1],a=h[0]?proton:neutron,b=h[0]?neutron:proton;if(g<.4)a(d,180,y,40);else{b(d,180,y,40);var k=(g-.4)/.6;if(k<.2)burst(d,180,y,46,Y);beta(230+k*280,y-20,h[0]);nu(230+k*290,y+24)}});d.t(180,216,'neutron → proton|நியூட்ரான் → புரோட்டான்','K',19).t(180,410,'proton → neutron|புரோட்டான் → நியூட்ரான்','K',19)}});

FM.q('u09-q9',{t:['Gamma emission','காமா உமிழ்வு'],q:['Discuss the gamma emission process with example.','காமா உமிழ்வு நிகழ்வினை எடுத்துக்காட்டுடன் விளக்குக.'],c:{},
s:r`# Excited nucleus | கிளர்வு நிலை அணுக்கரு
~ The nucleus also has energy levels, like an atom. | அணுவைப் போல அணுக்கருவுக்கும் ஆற்றல் மட்டங்கள் உள்ளன.
In α and β decay the daughter nucleus is in the excited state most of the time. The life time of the excited state is about $10^{-11}$ s. | α மற்றும் β சிதைவுகளில் சேய் அணுக்கரு பெரும்பாலும் கிளர்வு நிலையில் காணப்படும். கிளர்வு நிலையின் ஆயுட்காலம் சுமார் $10^{-11}$ s.
# Emission of gamma ray | காமா கதிர் உமிழ்வு
~ γ-ray = photon of very high energy (MeV) | γ–கதிர் = மிக உயர் ஆற்றல் ஃபோட்டான் (MeV)
The excited nucleus returns to the ground state or a lower energy state by emitting highly energetic photons called γ-rays. | கிளர்வு நிலை அணுக்கரு, γ–கதிர்கள் எனப்படும் உயர் ஆற்றல் ஃபோட்டான்களை வெளியிட்டு அடி நிலைக்கோ குறைந்த ஆற்றல் நிலைக்கோ திரும்புகிறது.
When an atom returns to the ground state the photon has energy of the order of a few eV. When a nucleus returns, the photon has energy of the order of MeV. | அணு அடி நிலைக்குத் திரும்பும்போது வெளிவரும் ஃபோட்டானின் ஆற்றல் சில eV. அணுக்கரு திரும்பும்போது அது MeV அளவில் இருக்கும்.
! \n{"A"}{"Z"}X^* → \n{"A"}{"Z"}X + "gamma (γ) rays|காமா (γ) கதிர்கள்"
The asterisk (*) means excited nucleus. There is no change in the mass number or atomic number. | உடுக்குறி (*) கிளர்வு நிலை அணுக்கருவைக் குறிக்கும். நிறை எண்ணிலும் அணு எண்ணிலும் மாற்றம் இல்லை.
# Example: boron, first way | எடுத்துக்காட்டு: போரான், முதல் வழி
~ Boron goes directly to the ground state of carbon. | போரான் நேரடியாகக் கார்பனின் அடி நிலையை அடைகிறது.
Boron $\n{12}{5}"B"$ can beta decay in two ways. (1) It beta decays directly into the ground state of carbon $\n{12}{6}"C"$ by emitting an electron of maximum energy 13.4 MeV. | போரான் $\n{12}{5}"B"$ இரு வழிகளில் பீட்டா சிதைவுறும். (1) 13.4 MeV பெரும ஆற்றல் கொண்ட எலக்ட்ரானை வெளியிட்டு நேரடியாகக் கார்பனின் ($\n{12}{6}"C"$) அடி நிலையை அடைகிறது.
# Example: boron, second way | எடுத்துக்காட்டு: போரான், இரண்டாம் வழி
~ Now a gamma photon is also emitted. | இப்போது காமா ஃபோட்டானும் வெளிவருகிறது.
(2) It undergoes beta decay to an excited state of carbon ($\n{12}{6}"C"^*$) by emitting an electron of maximum energy 9.0 MeV. Then it comes to the ground state by emitting a photon of energy 4.4 MeV. | (2) 9.0 MeV பெரும ஆற்றல் கொண்ட எலக்ட்ரானை வெளியிட்டுக் கிளர்வு நிலைக் கார்பனாக ($\n{12}{6}"C"^*$) மாறுகிறது. பின் 4.4 MeV ஆற்றல் கொண்ட ஃபோட்டானை வெளியிட்டு அடி நிலைக்கு வருகிறது.
= \n{12}{5}"B" → \n{12}{6}"C"^* + e^- + \o{ν}
= \n{12}{6}"C"^* → \n{12}{6}"C" + γ`,
d:function(d,f){var i=f.i,T=5,p=(f.c%T)/T;
 if(i<2){d.a(i+1);var ex=i===0||p<.4;nuc(d,200,230,18,8,15,{sh:ex?f.c*2.4:0});if(ex)d.c(200,230,88+4*S(f.c*7),'none',Y,4);d.t(200,360,ex?'excited nucleus|கிளர்வு நிலை அணுக்கரு':'ground state|அடி நிலை',ex?O:G,22);if(i===1&&!ex){pho(d,270,230,560,230,Math.min(1,(p-.4)/.5),P,120,20,14);d.t(430,180,'γ-ray|γ–கதிர்',P,26)}if(i===1){d.a(2,1);d.t(290,430,'photon energy: MeV|ஃபோட்டான் ஆற்றல்: MeV','K',21)}return}
 var yB=70,yE=270,yG=390;d.a(3);d.v(50,420,50,40,'K',2.6).t(50,28,'energy|ஆற்றல்','K',17);d.l([120,yB,250,yB],'K',5);nl(d,190,yB-16,12,5,'B','K',26);
 d.l([330,yG,520,yG],'K',5);nl(d,552,yG+10,12,6,'C','K',26);d.l([230,yE,430,yE],i===3?O:'#aab6c8',5);if(i===3)nl(d,466,yE+10,12,6,'C*',O,26);
 d.a(3,1);if(i===2){d.v(235,yB+4,400,yG-4,B,6);var u=p;e1(d,260+u*230,150-u*60,11);d.t(400,200,'e⁻ : 13.4 MeV|e⁻ : 13.4 MeV',B,22)}
 if(i===3){d.l([235,yB+4,400,yG-4],'#c3cbd8',2.6);d.a(4,1);d.v(160,yB+4,300,yE-4,B,6);if(p<.45)e1(d,140-p*150+40,190-p*30,11);d.t(130,210,'e⁻ : 9.0 MeV|e⁻ : 9.0 MeV',B,20);d.a(4,1,2);d.v(370,yE+4,370,yG-4,P,6);if(p>.4)pho(d,390,330,565,330,(p-.4)/.6,P,70,16,9);d.t(270,340,'γ : 4.4 MeV|γ : 4.4 MeV',P,21)}}});

FM.q('u09-q10',{t:['Law of radioactivity','கதிரியக்கச் சிதைவு விதி'],q:['Obtain the law of radioactivity.','கதிரியக்க சிதைவு விதியினைத் தருவிக்க.'],c:{λ:R,'N_0':B,N:G},
s:r`# Statement | கூற்று
~ We cannot say which nucleus will decay next; only how many. | அடுத்து எந்த அணுக்கரு சிதையும் எனக் கூற இயலாது; எத்தனை என்று மட்டுமே கூறலாம்.
At any instant $t$, the number of decays per unit time, called the rate of decay $⟨dN¦dt⟩$, is proportional to the number of nuclei ($N$) at the same instant. | எந்தவொரு கணத்திலும் ஓரலகு நேரத்தில் நடைபெறும் சிதைவுகளின் எண்ணிக்கை (சிதைவு வீதம் $⟨dN¦dt⟩$), அக்கணத்தில் உள்ள அணுக்கருக்களின் எண்ணிக்கைக்கு ($N$) நேர்த்தகவில் இருக்கும்.
= -⟨dN¦dt⟩ ∝ N
The negative sign shows that $N$ decreases with time. | எதிர்க்குறி, நேரம் செல்லச்செல்ல $N$ குறைவதைக் காட்டுகிறது.
# Decay constant | சிதைவு மாறிலி
= ⟨dN¦dt⟩ = -λN #1
$λ$ is the decay constant. It is different for different radioactive samples. | $λ$ என்பது சிதைவு மாறிலி. இது வெவ்வேறு கதிரியக்கப் பொருள்களுக்கு வெவ்வேறாக இருக்கும்.
= dN = -λN dt #2
# Integration | தொகையிடல்
~ $N_0$: number of nuclei at $t$ = 0 | $N_0$: $t$ = 0 இல் உள்ள அணுக்கருக்களின் எண்ணிக்கை
From (2), | (2) இலிருந்து,
= ⟨dN¦N⟩ = -λ dt
= ∫\I{N_0}{N} ⟨dN¦N⟩ = -∫\I{0}{t} λ dt
= ln\b{⟨N¦N_0⟩} = -λt
Taking exponential on both sides, | இருபுறமும் அடுக்குக்குறி மதிப்பைப் பெற,
! N = N_0e^{-λt}
# Meaning | பொருள்
~ $T_{1/2}$: half life. In each half life, half of the nuclei decay. | $T_{1/2}$: அரை ஆயுட்காலம். ஒவ்வொரு அரை ஆயுட்காலத்திலும் பாதி அணுக்கருக்கள் சிதையும்.
This is the law of radioactive decay. $N$ is the number of undecayed nuclei at any time $t$. | இதுவே கதிரியக்கச் சிதைவு விதி. $N$ என்பது $t$ நேரத்தில் சிதைவடையாமல் இருக்கும் அணுக்கருக்களின் எண்ணிக்கை.
The number of atoms decreases exponentially with time. So the time taken for all the radioactive nuclei to decay is infinite. | நேரம் ஆக ஆக அணுக்களின் எண்ணிக்கை அடுக்குக்குறி முறைப்படி குறையும். எனவே அனைத்துக் கதிரியக்க அணுக்கருக்களும் சிதைவடைய முடிவிலா காலம் ஆகும்.`,
d:function(d,f){var i=f.i,k,T=9,tt=(f.c%T)/T*4;
 if(i<2||i===2){d.a(1);var n=0;for(k=0;k<80;k++){var h=((k*0.61803398875)%1),life=-Math.log(1-h*.985)/Math.LN2,x=90+(k%10)*44,y=70+Math.floor(k/10)*38,alive=tt<life;if(alive)n++;d.c(x,y,13,alive?'#e2574c':'#d5dce6','#fff',1.6);if(!alive&&tt-life<.14)burst(d,x,y,13,Y)}d.t(290,400,'red: not yet decayed|சிவப்பு: இன்னும் சிதையாதவை',R,20).m(290,440,'N = '+n,G,30);return}
 var X=function(t){return 80+t*96},Yv=function(v){return 390-v*330},g=d.p(4,1,.2,3);d.a(4);d.v(80,390,560,390,'K',2.6).v(80,400,80,30,'K',2.6).m(100,36,'N',G,28).m(548,420,'t','K',28);var pts=[];for(k=0;k<=60;k++){var t=4.7*k/60*g;pts.push(X(t),Yv(Math.pow(.5,t)))}d.l(pts,R,5);d.m(50,Yv(1)+8,'N_0',B,26);[1,2,3,4].forEach(function(q){if(g*4.7<q)return;var v=Math.pow(.5,q);d.l([80,Yv(v),X(q),Yv(v),X(q),390],'M',1.8,{d:1}).c(X(q),Yv(v),6,'K').m(X(q)+44,Yv(v)-10,'N_0/'+Math.pow(2,q),B,21).m(X(q),420,(q>1?q:'')+'T_{1/2}','K',19)});if(g>=1){var u=Math.min(4.6,tt*1.15);d.c(X(u),Yv(Math.pow(.5,u)),10,G,'#fff',2)}d.m(400,90,'N = N_0e^{-λt}',R,30)}});

FM.q('u09-q11',{t:['Neutrino and beta decay','நியூட்ரினோவும் பீட்டா சிதைவும்'],q:['Discuss the properties of neutrino and its role in beta decay.','நியூட்ரினோவின் பண்புகளை விளக்கி பீட்டா சிதைவில் அதன் பங்கினை எடுத்துரைக்க.'],c:{},
s:r`# The puzzle | புதிர்
~ If only two particles come out, the electron must have one fixed energy. | இரு துகள்கள் மட்டும் வெளிவந்தால், எலக்ட்ரானுக்கு ஒரே குறிப்பிட்ட ஆற்றல் இருக்க வேண்டும்.
At first it was thought that in β decay a neutron in the parent nucleus emits only an electron. | β சிதைவில் தாய் அணுக்கருவிலுள்ள நியூட்ரான், எலக்ட்ரானை மட்டும் வெளிவிடுவதாக முதலில் கருதப்பட்டது.
= \n{"A"}{"Z"}X → \n{"A"}{"Z+1"}Y + e^-
But the kinetic energy of the electron found in experiments did not match. In α decay the α particles have only certain discrete energies. | ஆனால் ஆய்வில் கிடைத்த எலக்ட்ரானின் இயக்க ஆற்றல் இதனுடன் பொருந்தவில்லை. α சிதைவில் α துகள்கள் குறிப்பிட்ட தனித்தனி ஆற்றல்களை மட்டுமே பெற்றுள்ளன.
# Continuous energy | தொடர்ச்சியான ஆற்றல்
~ Where does the missing energy go? | விடுபட்ட ஆற்றல் எங்கே செல்கிறது?
In β decay the electrons have a continuous range of energies. This seemed to violate the laws of conservation of energy and momentum. | β சிதைவில் எலக்ட்ரான்கள் தொடர்ச்சியான ஆற்றல் மதிப்புகளைப் பெற்றுள்ளன. இது ஆற்றல் மாறா விதியையும் உந்த மாறா விதியையும் மீறுவதாகத் தோன்றியது.
# Role of the neutrino | நியூட்ரினோவின் பங்கு
~ Electron + antineutrino share the energy. | எலக்ட்ரானும் எதிர் நியூட்ரினோவும் ஆற்றலைப் பகிர்ந்துகொள்கின்றன.
In 1931 W. Pauli proposed that a third particle must be present in β decay to carry away the missing energy and momentum. Fermi named it the neutrino. | விடுபட்ட ஆற்றலையும் உந்தத்தையும் எடுத்துச் செல்ல, β சிதைவில் மூன்றாவது துகள் ஒன்று இருக்க வேண்டும் என 1931 இல் பவுலி கூறினார். ஃபெர்மி இதற்கு நியூட்ரினோ எனப் பெயரிட்டார்.
= \n{"A"}{"Z"}X → \n{"A"}{"Z+1"}Y + e^- + \o{ν}
It was finally detected in 1956 by Frederick Reines and Clyde Cowan. | 1956 இல் பிரெடரிக் ரெயின்ஸ், கிளைடு கோவன் ஆகியோர் இதைச் சோதனை மூலம் கண்டறிந்தனர்.
# Properties of neutrino | நியூட்ரினோவின் பண்புகள்
~ Trillions of neutrinos from the Sun pass through our body every second. | சூரியனிலிருந்து ஒவ்வொரு வினாடியும் டிரில்லியன் கணக்கான நியூட்ரினோக்கள் நம் உடலினூடே செல்கின்றன.
(i) It has zero charge. | (i) அதன் மின்னூட்டம் சுழி.
(ii) It has an antiparticle called anti-neutrino. | (ii) அதற்கு எதிர் நியூட்ரினோ என்ற எதிர்த்துகள் உண்டு.
(iii) Recent experiments showed that it has a very tiny mass. | (iii) அண்மைக்கால ஆய்வுகளின்படி அது மிகச்சிறிய நிறை கொண்டது.
(iv) It interacts very weakly with matter. So it is very difficult to detect. | (iv) அது பருப்பொருளுடன் மிகமிகக் குறைந்த அளவே இடைவினை புரிகிறது. எனவே அதைக் கண்டறிவது மிகவும் கடினம்.`,
d:function(d,f){var i=f.i,T=3.4,m=Math.floor(f.c/T),p=(f.c%T)/T,q=Math.max(0,(p-.25)/.75),e=[.3,.75,.5,.9,.2,.6][m%6];
 function nu(x,y,s){d.c(x,y,s||9,'#7a8aa3','#fff',2)}
 if(i===0||i===2){d.a(i+1);nuc(d,170,190,20,9,14,{sh:p<.25?f.c*2:0});if(q>0){if(q<.16)burst(d,170,190,74,Y);var v=i===0?1:.45+e*.6;e1(d,240+q*300*v,190-q*(i?90:0),13);if(i===2)nu(240+q*300*(1.45-e*.6),190+q*90)}if(i===0){d.t(400,150,'electron only?|எலக்ட்ரான் மட்டுமா?',B,23);d.a(1,1);d.t(290,390,'then its energy must be fixed|எனில் ஆற்றல் மாறாததாக இருக்க வேண்டும்','K',20)}
  else{d.t(450,70,'electron|எலக்ட்ரான்',B,22).t(410,330,'antineutrino|எதிர் நியூட்ரினோ','#5b6b86',22);d.a(3,1);var w=360,ee=e;d.r(110,390,w*ee,34,'#cfe0fb',B,2.6).r(110+w*ee,390,w*(1-ee),34,'#dfe6f1','#5b6b86',2.6);d.m(110+w*ee/2,416,'e^-',B,24);anu(d,110+w*ee+w*(1-ee)/2,418,24);d.t(290,456,'total energy is always the same|மொத்த ஆற்றல் எப்போதும் சமம்','K',19)}return}
 if(i===1){d.a(2);d.v(70,390,560,390,'K',2.6).v(70,400,70,60,'K',2.6).t(190,48,'number of electrons|எலக்ட்ரான்களின் எண்ணிக்கை','K',18).t(420,430,'kinetic energy|இயக்க ஆற்றல்','K',19);var P1=[],k,g=d.p(2,1,.2,2.5);for(k=0;k<=50*g;k++){var x=k/50;P1.push(80+x*380,390-900*Math.sqrt(x+.02)*Math.pow(1-x,2)*(x+.35)*1.05)}if(P1.length>3)d.l(P1,B,5);d.l([462,390,462,110],R,3,{d:1}).t(462,96,'expected|எதிர்பார்த்தது',R,20);d.a(2,1,1.5).t(380,190,'found|கிடைத்தது',B,23);return}
 d.a(4);d.c(60,120,40,'#ffd23f',Y,4);burst(d,60,120,48,Y);d.t(66,206,'Sun|சூரியன்',O,20);d.c(400,130,30,'#f6d7bd','K',3).path('M400,162 V290 M400,190 L350,240 M400,190 L450,240 M400,290 L364,370 M400,290 L436,370','K',7);for(var k=0;k<26;k++){var s=((f.c*.5+k*.0385*7)%1),y0=80+(k*47)%300;d.c(120+s*440,y0,3.6,'#7a8aa3')}d.a(4,1);[['charge = 0|மின்னூட்டம் = 0',0],['tiny mass|மிகச்சிறிய நிறை',2],['weak interaction|குறைந்த இடைவினை',3]].forEach(function(z,j){d.a(4,1+z[1]).t(104+j*184,432,z[0],'K',18)})}});

function tree(d,x,y,s,c){d.r(x-9*s,y-70*s,18*s,70*s,'#a9713f','#7a4d24',2,3).c(x,y-98*s,40*s,c||'#5fae6b','K',2).c(x-32*s,y-74*s,27*s,c||'#5fae6b','K',2).c(x+32*s,y-74*s,27*s,c||'#5fae6b','K',2)}
FM.q('u09-q12',{t:['Carbon dating','கார்பன் காலக்கணிப்பு'],q:['Explain the idea of carbon dating.','கார்பன் காலக்கணிப்பை விளக்கவும்.'],c:{R:R,'R_0':B,λ:P},
s:r`# What it is | இது என்ன?
~ $\n{14}{6}"C"$ is radioactive; $\n{12}{6}"C"$ is not. | $\n{14}{6}"C"$ கதிரியக்கத் தன்மை உடையது; $\n{12}{6}"C"$ இல்லை.
Radioactive dating or carbon dating is an important application of beta decay. The age of an ancient object can be found using it. | கதிரியக்கக் காலக்கணிப்பு அல்லது கார்பன் காலக்கணிப்பு என்பது பீட்டா சிதைவின் முக்கியப் பயன்பாடு. இதன் மூலம் பழங்காலப் பொருள்களின் வயதைக் கண்டறியலாம்.
# Living organism | உயிருள்ளவை
~ Taken in and lost: the ratio stays constant. | உட்கவர்வும் சிதைவும் நடப்பதால் விகிதம் மாறாது.
All living organisms absorb carbon dioxide from air. Most of its carbon is $\n{12}{6}"C"$ and a very small fraction is radioactive $\n{14}{6}"C"$. | அனைத்து உயிரினங்களும் காற்றிலிருந்து கார்பன் டையாக்சைடை உட்கவர்கின்றன. அதில் பெரும்பகுதி $\n{12}{6}"C"$; மிகச்சிறிய பகுதி கதிரியக்க $\n{14}{6}"C"$.
The $\n{14}{6}"C"$ in the atmosphere decays, but cosmic rays produce it continuously. So the ratio of $\n{14}{6}"C"$ to $\n{12}{6}"C"$ is constant. | வளிமண்டலத்தில் $\n{14}{6}"C"$ சிதைவடைகிறது; ஆனால் காஸ்மிக் கதிர்கள் அதைத் தொடர்ந்து உருவாக்குகின்றன. எனவே $\n{14}{6}"C"$ க்கும் $\n{12}{6}"C"$ க்கும் உள்ள விகிதம் மாறாமல் இருக்கும்.
= \n{14}{6}"C" : \n{12}{6}"C" = 1.3 × 10^{-12}
# After death | இறந்த பிறகு
~ No new carbon is taken in. | புதிய கார்பன் உட்கவரப்படுவதில்லை.
When the organism dies, it stops absorbing CO₂. The $\n{14}{6}"C"$ in it goes on decaying (half life 5730 years), so the ratio slowly decreases. | உயிரினம் இறந்தவுடன் CO₂ உட்கவர்வது நின்றுவிடும். அதிலுள்ள $\n{14}{6}"C"$ தொடர்ந்து சிதைவதால் (அரை ஆயுட்காலம் 5730 ஆண்டுகள்) விகிதம் மெதுவாகக் குறைகிறது.
# Finding the age | வயதைக் காணுதல்
~ $R_0$: activity when it was alive, $R$: activity now | $R_0$: உயிருடன் இருந்தபோது செயல்பாடு, $R$: இப்போதைய செயல்பாடு
If an ancient tree buried in the ground is dug out and its ratio is measured, the age of the tree can be calculated. | மண்ணில் புதைந்த பழங்கால மரம் ஒன்றைத் தோண்டி எடுத்து, அதன் விகிதத்தை அளந்தால் மரத்தின் வயதைக் கணக்கிடலாம்.
= R = R_0e^{-λt} ⇒ t = ⟨1¦λ⟩ln\b{⟨R_0¦R⟩}
# Example: Keezhadi | எடுத்துக்காட்டு: கீழடி
~ Keezhadi is an excavation site in Sivagangai district. | கீழடி, சிவகங்கை மாவட்டத்தில் உள்ள அகழ்வாராய்ச்சி இடம்.
Charcoal found at Keezhadi in Tamil Nadu was tested by carbon dating. It was found to be about 2500 years old. | தமிழ்நாட்டின் கீழடியில் கிடைத்த கரித்துண்டு கார்பன் காலக்கணிப்பு மூலம் சோதிக்கப்பட்டது. அது சுமார் 2500 ஆண்டுகள் பழமையானது எனக் கண்டறியப்பட்டது.`,
d:function(d,f){var i=f.i,k;
 function bar(x,v,step){d.r(x,110,46,260,'#fff','K',3,6).r(x+3,367-254*v,40,254*v,'#f3b1aa',null,0);nl(d,x+28,94,14,6,'C',R,25)}
 function ground(){d.r(20,372,540,70,'#e6cfae','#a9713f',2.4)}
 if(i===0){d.a(1);nuc(d,170,190,12,6,20);nuc(d,410,190,14,6,20,{sh:f.c*2});d.t(170,310,'6 p + 6 n|6 p + 6 n','K',22).t(410,310,'6 p + 8 n|6 p + 8 n','K',22).t(170,350,'stable|நிலையானது',G,23).t(410,350,'radioactive|கதிரியக்கம்',R,23);var p=(f.c*.35)%1;e1(d,450+p*110,140-p*80,9);return}
 if(i===1){d.a(2);ground();tree(d,220,372,1.7);for(k=0;k<7;k++){var s=(f.c*.28+k/7)%1,x=30+k*8+s*(180-k*4),y=60+k*26+s*(150-k*20);d.c(x,y,8,k===2||k===5?'#e2574c':'#8fa6c8','#fff',1.4)}d.t(96,44,'CO₂|CO₂','K',22);d.a(2,1);bar(450,.8);d.t(474,408,'constant|மாறாது',G,22);return}
 if(i===2){var T=8,u=(f.c%T)/T*3,v=.8*Math.pow(.5,u);d.a(3);ground();d.r(110,392,240,28,'#8a5a2b','#5d3a18',2.4,8);for(k=0;k<16;k++)if(k/16<v/.8)d.c(124+k*14,400+(k%2)*12,5,'#ff7a6b','#fff',1);d.a(3,1);bar(450,v);d.m(200,170,Math.round(u*5730/10)*10+'','K',46).t(200,212,'years after death|இறந்த பின் ஆண்டுகள்','K',21).t(200,60,'half in every 5730 years|5730 ஆண்டுகளுக்கு ஒருமுறை பாதி',R,19);return}
 if(i===3){d.a(4);var X=function(t){return 70+t*150},Yv=function(z){return 360-z*280};d.v(70,360,560,360,'K',2.6).v(70,370,70,40,'K',2.6).m(550,392,'t','K',26);var P1=[];for(k=0;k<=50;k++)P1.push(X(3*k/50),Yv(Math.pow(.5,3*k/50)));d.l(P1,R,4.6);d.m(42,Yv(1)+8,'R_0',B,26);d.a(4,1);var q=1.15*d.p(4,1,.4,2),w=Math.pow(.5,q);d.l([70,Yv(w),X(q),Yv(w),X(q),360],G,3,{d:1}).c(X(q),Yv(w),8,G,'#fff',2).m(46,Yv(w)+8,'R',R,26).t(X(q),392,'age|வயது',G,23).t(370,90,'measure R → find age|R ஐ அள → வயதைக் காண்','K',20);return}
 d.a(5);ground();d.path('M90,372 V250 H470 V372 M90,300 H200 V372 M330,372 V300 H470','#a9713f',9);d.path('M250,366 l18,-34 34,-8 30,16 8,26 Z','K',3,{f:'#333'});for(k=0;k<3;k++)d.c(130+k*34,350,14,'#d08a55','#7a4d24',2.4);d.t(290,300,'charcoal|கரித்துண்டு','K',21);d.a(5,1).t(290,130,'about 2500 years old|சுமார் 2500 ஆண்டுகள்',G,28).t(290,180,'Keezhadi|கீழடி','K',26)}});

FM.q('u09-q13',{t:['Nuclear fission','அணுக்கரு பிளவு'],q:['Discuss the process of nuclear fission and its properties.','அணுக்கரு பிளவு நிகழ்வினையும் அதன் பண்புகளையும் எடுத்துரைக்க.'],c:{Q:R},
s:r`# What is fission? | பிளவு என்றால் என்ன?
~ One heavy nucleus → two smaller nuclei + energy | ஒரு கனமான அணுக்கரு → இரு சிறிய அணுக்கருக்கள் + ஆற்றல்
The process of breaking up of the nucleus of a heavier atom into two smaller nuclei with the release of a large amount of energy is called nuclear fission. Neutrons are also released. | கனமான அணுவின் அணுக்கரு ஒன்று இரு சிறிய அணுக்கருக்களாக, அதிக ஆற்றல் வெளிப்படும் வண்ணம் பிளவுறும் நிகழ்வு அணுக்கரு பிளவு எனப்படும். நியூட்ரான்களும் வெளிவருகின்றன.
It was discovered in 1939 by the German scientists Otto Hahn and F. Strassman. | இதை 1939 இல் ஜெர்மானிய அறிவியல் அறிஞர்கள் ஆட்டோ ஹான், ஸ்டிராஸ்மன் ஆகியோர் கண்டுபிடித்தனர்.
# The steps | படிநிலைகள்
~ The nucleus stretches like a drop and breaks. | அணுக்கரு ஒரு துளி போல நீண்டு உடைகிறது.
A slow neutron is absorbed by uranium. It becomes $\n{236}{92}"U"^*$ in an excited state. This does not last even $10^{-12}$ s. | மெதுவான நியூட்ரானை யுரேனியம் உட்கவர்ந்து, கிளர்வு நிலை $\n{236}{92}"U"^*$ ஆகிறது. இது $10^{-12}$ s கூட நிலைக்காது.
It decays into two daughter nuclei with 2 or 3 neutrons. On average 2.5 neutrons are emitted. | இது 2 அல்லது 3 நியூட்ரான்களுடன் இரு சேய் அணுக்கருக்களாகச் சிதைவுறுகிறது. சராசரியாக 2.5 நியூட்ரான்கள் வெளிவருகின்றன.
# Reactions | வினைகள்
= \n{235}{92}"U" + \n{1}{0}n → \n{236}{92}"U"^* → \n{141}{56}"Ba" + \n{92}{36}"Kr" + 3\n{1}{0}n + Q
= \n{235}{92}"U" + \n{1}{0}n → \n{236}{92}"U"^* → \n{140}{54}"Xe" + \n{94}{38}"Sr" + 2\n{1}{0}n + Q
# Energy released | வெளிப்படும் ஆற்றல்
~ $Q$: energy released in one fission | $Q$: ஒரு பிளவில் வெளிப்படும் ஆற்றல்
The products have less mass than uranium and the neutron. The lost mass is $Δm$ = 0.225303 u. | வினைவிளை பொருள்களின் நிறை, யுரேனியம் மற்றும் நியூட்ரானின் நிறையை விடக் குறைவு. நிறை இழப்பு $Δm$ = 0.225303 u.
= Q = 0.225303 × 931 "MeV" ≈ 200 "MeV"
This energy first appears as kinetic energy of the daughter nuclei and neutrons. Later it becomes heat. | இவ்வாற்றல் முதலில் சேய் அணுக்கருக்கள் மற்றும் நியூட்ரான்களின் இயக்க ஆற்றலாக வெளிப்பட்டு, பின்னர் வெப்பமாகிறது.
# Chain reaction | தொடர் வினை
~ 1 → 3 → 9 → 27 ... | 1 → 3 → 9 → 27 ...
The three neutrons from one fission cause fission in three more nuclei. These give nine neutrons, then 27 and so on. This is called a chain reaction. | ஒரு பிளவில் வெளிவரும் மூன்று நியூட்ரான்கள் மேலும் மூன்று அணுக்கருக்களைப் பிளக்கும். அவை 9 நியூட்ரான்களையும், பின் 27 நியூட்ரான்களையும் தரும். இதுவே தொடர் வினை.
**Uncontrolled:** the neutrons multiply without limit and all the energy is released in a fraction of a second. Example: atom bomb. | **கட்டுப்பாடற்ற தொடர்வினை:** நியூட்ரான்கள் வரையின்றிப் பெருகி, நொடியின் ஒரு பகுதியில் மொத்த ஆற்றலும் வெளிப்படும். எ.கா. அணுகுண்டு.
**Controlled:** the average number of neutrons released in each stage is kept as one. Example: nuclear reactor. | **கட்டுப்பாட்டிலுள்ள தொடர்வினை:** ஒவ்வொரு நிலையிலும் வெளிவரும் நியூட்ரான்களின் சராசரி எண்ணிக்கை ஒன்று என வைக்கப்படும். எ.கா. அணுக்கரு உலை.`,
d:function(d,f){var i=f.i,T=7,p=(f.c%T)/T,k;
 if(i===4){d.a(5);var g=(f.c%6)/6*3.4,cy=220,n0=[[80,cy]],lv=[n0,[],[]];for(k=0;k<3;k++)lv[1].push([270,cy+(k-1)*140]);for(k=0;k<9;k++)lv[2].push([470,cy+(k-4)*47]);[[0,1],[1,3]].forEach(function(q,a){var A=lv[a],Bv=lv[a+1];if(g>a+.3)Bv.forEach(function(b,m){var s=A[Math.floor(m/3)],u=Math.min(1,(g-a-.3)/.7);d.l([s[0],s[1],s[0]+(b[0]-s[0])*u,s[1]+(b[1]-s[1])*u],'#aab6c8',2);if(u<1)neutron(d,s[0]+(b[0]-s[0])*u,s[1]+(b[1]-s[1])*u,7)})});lv.forEach(function(A,a){A.forEach(function(b){var hit=g>a;d.c(b[0],b[1],a===2?17:27,hit?'#ffc36b':'#b9d8bf',hit?O:G,3);if(hit&&g-a<.25)burst(d,b[0],b[1],a===2?20:30,Y)})});d.m(80,450,'1','K',26).m(270,450,'3','K',26).m(470,450,'9','K',26);return}
 d.a(i+1);var y=170;if(p<.22){var q=p/.22;nuc(d,300,y,44,18,13);neutron(d,40+q*170,y,12);d.t(110,y-34,'neutron|நியூட்ரான்','K',19)}else if(p<.42){nuc(d,300,y,45,18,13,{sh:f.c*3});d.c(300,y,104,'none',Y,3);d.t(300,y+146,'excited|கிளர்வு நிலை',O,22)}else if(p<.58){var s=(p-.42)/.16,w=30+s*46;nuc(d,300-w,y,25,10,13,{sh:f.c*3});nuc(d,300+w,y,20,8,13,{sh:f.c*3})}else{var z=(p-.58)/.42;if(z<.2)burst(d,300,y,90,Y);nuc(d,224-z*90,y,25,10,13);nuc(d,376+z*90,y,20,8,13);[[-.5,-1],[.1,1],[.6,-1]].forEach(function(a){neutron(d,300+a[0]*z*160,y+a[1]*(20+z*110),12)});d.t(300,y+190,'two nuclei + neutrons + energy|இரு அணுக்கருக்கள் + நியூட்ரான்கள் + ஆற்றல்',G,19)}
 if(i===2){d.a(3);nl(d,66,430,235,92,'U','K',26);d.m(106,430,'+','K',24).m(140,430,'n','K',26).v(166,422,212,422,'K',5);nl(d,268,430,141,56,'Ba','K',26);d.m(316,430,'+','K',24);nl(d,376,430,92,36,'Kr','K',26);d.m(446,430,'+ 3n + Q','K',26).m(520,430,'',R,24)};if(i===3)d.a(4,1).t(290,430,'Q ≈ 200 MeV|Q ≈ 200 MeV',R,32)}});

FM.q('u09-q14',{t:['Nuclear fusion and energy of stars','அணுக்கரு இணைவும் விண்மீன்களின் ஆற்றலும்'],q:['Discuss the process of nuclear fusion and how energy is generated in stars?','அணுக்கரு இணைவினை விளக்கி விண்மீன்களில் ஆற்றல் உருவாதலை விரிவாக எழுதுக.'],c:{},
s:r`# What is fusion? | இணைவு என்றால் என்ன?
~ Light nuclei join → heavier nucleus + energy | இலேசான அணுக்கருக்கள் இணைதல் → கனமான அணுக்கரு + ஆற்றல்
When two or more light nuclei ($A$ < 20) combine to form a heavier nucleus, it is called nuclear fusion. | குறைந்த நிறை கொண்ட ($A$ < 20) இரண்டு அல்லது அதற்கு மேற்பட்ட அணுக்கருக்கள் இணைந்து அதிக நிறை கொண்ட அணுக்கருவை உருவாக்கும் நிகழ்வு அணுக்கரு இணைவு எனப்படும்.
The mass of the new nucleus is less than the sum of the masses of the original nuclei. This mass difference appears as energy. | புதிய அணுக்கருவின் நிறை, தொடக்க அணுக்கருக்களின் நிறைகளின் கூடுதலை விடக் குறைவு. இந்த நிறை வேறுபாடு ஆற்றலாக வெளிப்படும்.
# Why high temperature? | ஏன் உயர் வெப்பநிலை?
~ Fusion does not occur at room temperature. | அறை வெப்பநிலையில் இணைவு நிகழாது.
When two light nuclei come closer, they are strongly repelled by the Coulomb force. | இலேசான அணுக்கருக்கள் நெருங்கும்போது கூலூம் விலக்கு விசையால் வலிமையாக விலக்கப்படுகின்றன.
To overcome this repulsion the nuclei need enough kinetic energy. This is possible only when the temperature is above $10^7$ K. So it is called thermonuclear fusion. | இவ்விலக்கத்தை மீற அணுக்கருக்களுக்குப் போதிய இயக்க ஆற்றல் தேவை. வெப்பநிலை $10^7$ K க்கு மேல் இருந்தால் மட்டுமே இது சாத்தியம். எனவே இது வெப்ப அணுக்கரு இணைவு எனப்படுகிறது.
# Stars | விண்மீன்கள்
~ The temperature inside the stars is about $10^7$ K. | விண்மீன்களின் உள்ளே வெப்பநிலை சுமார் $10^7$ K.
The energy in every star is from thermonuclear fusion. In most stars, including the Sun, hydrogen fuses into helium. | ஒவ்வொரு விண்மீனிலும் ஆற்றல் வெப்ப அணுக்கரு இணைவால் உருவாகிறது. சூரியன் உட்படப் பெரும்பாலான விண்மீன்களில் ஹைட்ரஜன் இணைந்து ஹீலியமாகிறது.
The Sun’s interior temperature is around $1.5 × 10^7$ K. It converts $6 × 10^{11}$ kg of hydrogen into helium every second. | சூரியனின் உட்பகுதி வெப்பநிலை சுமார் $1.5 × 10^7$ K. ஒவ்வொரு வினாடியும் $6 × 10^{11}$ kg ஹைட்ரஜனை ஹீலியமாக மாற்றுகிறது.
# Proton–proton cycle | புரோட்டான்–புரோட்டான் சுற்று
~ Hans Bethe suggested this for the Sun’s energy. | சூரிய ஆற்றலுக்கு இதை ஹான்ஸ் பெத்தே கூறினார்.
Step 1 | படி 1
= \n{1}{1}"H" + \n{1}{1}"H" → \n{2}{1}"H" + e^+ + ν
Step 2 | படி 2
= \n{1}{1}"H" + \n{2}{1}"H" → \n{3}{2}"He" + γ
Step 3 | படி 3
= \n{3}{2}"He" + \n{3}{2}"He" → \n{4}{2}"He" + \n{1}{1}"H" + \n{1}{1}"H"
The overall energy produced is about 27 MeV. The radiation energy we receive from the Sun is due to these fusion reactions. | வெளிப்படும் மொத்த ஆற்றல் சுமார் 27 MeV. சூரியனிலிருந்து நாம் பெறும் கதிர்வீச்சு ஆற்றல் இவ்விணைவு வினைகளால் உருவாவதே.`,
d:function(d,f){var i=f.i,T=4.5,p=(f.c%T)/T,k;
 function cl(x,y,a){a.forEach(function(z,m){var n=a.length,an=m*2*PI/n+(n===4?.78:n===3?-1.57:0),q=n===1?0:n===2?14:n===3?17:20;(z?proton:neutron)(d,x+q*C(an),y+q*S(an),15)})}
 if(i===0){d.a(1);var y=200;if(p<.5){var q=p/.5;cl(110+q*150,y,[1,0]);cl(470-q*150,y,[1,0])}else{cl(290,y,[1,0,1,0]);var z=(p-.5)/.5;if(z<.7)burst(d,290,y,44+z*90,Y);d.t(290,y+130,'heavier nucleus + energy|கனமான அணுக்கரு + ஆற்றல்',G,22)}return}
 if(i===1){d.a(2);[[130,0],[320,1]].forEach(function(h){var y=h[0],hot=h[1],q;if(hot)d.a(2,1);d.t(290,y-58,hot?'above 10⁷ K: they join|10⁷ K க்கு மேல்: இணைகின்றன':'low temperature: they repel|குறைந்த வெப்பநிலை: விலகுகின்றன',hot?O:B,21);if(!hot){q=Math.abs(p*2-1);cl(230-q*130,y,[1]);cl(350+q*130,y,[1]);if(q<.35){d.v(205-q*130,y,165-q*130,y,R,5,{full:1}).v(375+q*130,y,415+q*130,y,R,5,{full:1})}}else{q=(f.c*1.1)%2;if(q<.7){cl(60+q/.7*200,y,[1]);cl(520-q/.7*200,y,[1])}else{cl(290,y,[1,0]);if(q<1.3)burst(d,290,y,34+(q-.7)*60,Y)}}});return}
 if(i===2){d.a(3);var gr=8*S(f.c*2);d.c(290,215,150+gr,'#fff0b8',null,0).c(290,215,126,'#ffc93c',O,4).c(290,215,58,'#ff8a3c',R,3);burst(d,290,215,164+gr,Y);for(k=0;k<5;k++){var a=k*72*D+f.c*.8,q=(f.c*.7+k*.2)%1;if(q<.6){proton(d,290+C(a)*(40-q*50),215+S(a)*(40-q*50),7)}else burst(d,290+C(a)*12,215+S(a)*12,6,'#fff')}d.t(290,420,'H → He + energy|H → He + ஆற்றல்',R,24).a(3,1).t(290,455,'inside: 1.5 × 10⁷ K|உள்ளே: 1.5 × 10⁷ K','K',20);return}
 var R1=[[80,[1],[1],[1,0],r`e^+ , ν`],[220,[1],[1,0],[1,0,1],'γ'],[360,[1,0,1],[1,0,1],[1,0,1,0],'']];R1.forEach(function(h,m){d.a(4,m*2);var y=h[0],q=Math.min(1,((f.c+m*.5)%3.4)/1.4),don=q>=1;cl(70+q*0,y,h[1]);d.m(126,y+10,'+','K',28);cl(184,y,h[2]);d.v(238,y,304,y,'K',5);d.a(4,m*2+1);cl(364,y,h[3]);if(m<2)d.m(476,y+10,'+ '+h[4],P,25);else{d.m(426,y+10,'+','K',28);cl(466,y,[1]);d.m(500,y+10,'+','K',28);cl(540,y,[1])}nl(d,370,y+64,m+2,m?2:1,m?'He':'H','K',24)});d.a(4,7).t(290,466,'energy ≈ 27 MeV|ஆற்றல் ≈ 27 MeV',R,22)}});

FM.q('u09-q15',{t:['Nuclear reactor','அணுக்கரு உலை'],q:['Describe the working of nuclear reactor with a block diagram.','படத்தின் உதவியுடன் அணுக்கரு உலை வேலை செய்யும் விதத்தை விளக்கவும்.'],c:{},
s:r`# What it is | இது என்ன?
~ First reactor: Chicago, 1942, by Enrico Fermi | முதல் உலை: சிகாகோ, 1942, என்ரிகோ ஃபெர்மி
A nuclear reactor is a system in which nuclear fission takes place in a self-sustained controlled manner. The energy is used for research or for producing electric power. | அணுக்கரு உலை என்பது தற்சார்புடைய, கட்டுக்குள் இருக்கும் வகையில் அணுக்கரு பிளவு நடைபெறும் அமைப்பு. இதன் ஆற்றல் ஆராய்ச்சிக்கோ மின்திறன் உருவாக்கத்திற்கோ பயன்படுகிறது.
# Fuel | எரிபொருள்
The fuel is a fissionable material, usually uranium or plutonium. Natural uranium has only 0.7% of $\n{235}{92}"U"$, so it is enriched to have 2 to 4% of it. | எரிபொருள் என்பது பிளவுக்கு உட்படும் பொருள்; பொதுவாக யுரேனியம் அல்லது புளூட்டோனியம். இயற்கை யுரேனியத்தில் $\n{235}{92}"U"$ 0.7% மட்டுமே உள்ளது. எனவே அது 2–4% ஆகச் செறிவூட்டப்படுகிறது.
A neutron source (beryllium mixed with plutonium or polonium) starts the chain reaction. | தொடர் வினையைத் துவக்க ஒரு நியூட்ரான் மூலம் (புளூட்டோனியம் அல்லது பொலோனியத்துடன் கலந்த பெரிலியம்) தேவை.
# Moderator | தணிப்பான்
~ Fast neutron → slow neutron | வேக நியூட்ரான் → குறைவேக நியூட்ரான்
It converts fast neutrons into slow neutrons, because slow neutrons cause fission easily. Heavy water (D₂O) and graphite are used. | இது வேக நியூட்ரான்களைக் குறைவேக நியூட்ரான்களாக மாற்றுகிறது; குறைவேக நியூட்ரான்களே எளிதில் பிளவை ஏற்படுத்தும். கனநீர் (D₂O), கிராபைட் பயன்படுத்தப்படுகின்றன.
# Control rods | கட்டுப்படுத்தும் தண்டுகள்
~ Rods in: slower. Rods out: faster. | தண்டுகள் உள்ளே: மெதுவாக. வெளியே: வேகமாக.
They adjust the reaction rate by absorbing the extra neutrons. Cadmium or boron is used. | அதிகப்படி நியூட்ரான்களை உட்கவர்ந்து வினை வீதத்தைக் கட்டுப்படுத்துகின்றன. காட்மியம் அல்லது போரான் பயன்படுகிறது.
If the average number of neutrons per fission is equal to one, the reactor is in the critical state. If it is more than one, it becomes super-critical and may explode. | ஒரு பிளவுக்கான சராசரி நியூட்ரான்களின் எண்ணிக்கை ஒன்று எனில் உலை செயல்பாட்டு நிலையில் (critical state) உள்ளது. ஒன்றை விட அதிகமானால் மீச்செயல்பாட்டு நிலையை அடைந்து வெடிக்கக்கூடும்.
# Shielding | தடுப்பு அமைப்பு
A concrete wall of thickness 2 to 2.5 m around the reactor protects us from harmful radiations. | உலையைச் சுற்றி 2 முதல் 2.5 m தடிமனுள்ள கற்காரைச் சுவர், தீங்கு தரும் கதிர்வீச்சுகளிலிருந்து பாதுகாக்கிறது.
# Cooling system and power | குளிர்விக்கும் அமைப்பும் மின்திறனும்
~ Heat → steam → turbine → generator | வெப்பம் → நீராவி → சுழலி → மின்னியற்றி
The coolant removes the heat produced in the reactor core. Water, heavy water or liquid sodium is used. | குளிர்விப்பான், உலையின் உள்ளகத்தில் உருவாகும் வெப்பத்தை நீக்குகிறது. நீர், கனநீர், திரவ சோடியம் பயன்படுகின்றன.
It passes through the fuel block and carries the heat to the steam generator through a heat exchanger. The steam runs the turbines, which produce electricity. | இது எரிபொருள் வழியே சென்று, வெப்பப் பரிமாற்றி மூலம் வெப்பத்தை நீராவி உருவாக்கும் பகுதிக்குக் கடத்துகிறது. நீராவி சுழலிகளை இயக்க, மின்னாற்றல் உற்பத்தியாகிறது.`,
d:function(d,f){var i=f.i,k,on=function(j,c){return i===j?c:'K'},hot='#e2574c',cool='#3b82f6';
 var dn=i===3?46+34*S(f.c*1.3):50;d.a(1);
 d.r(20,90,220,300,i===4?'#cfd6e0':'#eceff4',i===4?R:'#8792a3',i===4?6:2.6,8);if(i===4)for(k=0;k<34;k++)d.c(30+(k*53)%200,(k%2?100:372)+(k*7)%12,2.4,'#7d8798');
 d.r(54,136,152,220,i===2?'#bfe3f7':'#e2f1fb',i===2?B:'K',i===2?5:2.6,6);
 for(k=0;k<4;k++)d.r(68+k*36,196,16,146,i===1?'#5fc46a':'#8bc995',i===1?G:'K',i===1?4:2);
 for(k=0;k<3;k++){d.r(88+k*36,60+dn,10,130,i===3?'#444':'#6b7687',i===3?R:'K',i===3?3:1.6,2)}d.r(80,52+dn,98,10,'#444','K',1.6,3);
 var fast=1-dn/110;for(k=0;k<7;k++){var s=(f.c*(i===2?.5:.35)+k*.143)%1,x=62+(k*41)%136,y=206+((k*67+s*90)%130);d.c(x+20*S(f.c*2+k),y,4,i===2?(k%2?R:B):'#4b5563','#fff',1)}
 if(i>=1&&i<5){d.a(i+1);var L=[null,['fuel|எரிபொருள்',G,'U-235'],['moderator|தணிப்பான்',B,'D₂O, graphite|D₂O, கிராபைட்'],['control rods|கட்டுப்படுத்தும்/தண்டுகள்',R,'cadmium, boron|காட்மியம், போரான்'],['shielding|தடுப்பு அமைப்பு',R,'concrete 2 – 2.5 m|கற்காரை 2 – 2.5 m']][i],ty=[0,290,170,90,370][i],tx=[0,192,204,170,236][i];d.l(i===3?[180,57+dn,300,90]:[tx,ty,300,ty],L[1],3).t(424,ty-8,L[0],L[1],25).t(424,ty+(i===3?58:26),L[2].indexOf('|')<0?L[2]+'|'+L[2]:L[2],'K',20);if(i===2){d.c(330,250,8,R,'#fff',1).v(344,250,396,250,R,4).t(420,257,'fast|வேகம்',R,18);d.c(330,300,8,B,'#fff',1).v(344,300,368,300,B,4).t(420,307,'slow|மெதுவாக',B,18)}return}
 d.a(i===5?6:1);var g1=[206,176,300,176,300,200,300,320,206,320];
 d.r(262,150,96,200,'#e9f4fc','K',2.6,8);d.r(414,150,62,56,'#fff',on(5,O),3,6);d.r(502,150,66,56,'#fff',on(5,G),3,6);d.r(404,270,82,70,'#e2f1fb','K',2.6,6);
 d.l([206,176,300,176],hot,6).l([300,176,320,196,280,216,320,236,280,256,320,276,280,296,300,316],i>=0?O:'K',5).l([300,316,300,330,206,330],cool,6);
 d.path('M340,150 V120 H445 V150','#8aa0bd',6).l([476,178,502,178],'K',6).l([445,206,445,270],'#8aa0bd',6).path('M404,310 H358',cool,6);
 var fl=function(p,c,n){var tot=0,j,seg=[];for(j=2;j<p.length;j+=2){var Lk=Math.hypot(p[j]-p[j-2],p[j+1]-p[j-1]);seg.push(Lk);tot+=Lk}for(var m=0;m<n;m++){var s=((f.c*60+m*tot/n)%tot);for(j=0;s>seg[j];j++)s-=seg[j];var u=s/seg[j];d.c(p[2*j]+(p[2*j+2]-p[2*j])*u,p[2*j+1]+(p[2*j+3]-p[2*j+1])*u,4.4,'#fff',c,2)}};fl([206,176,300,176,320,196,280,216,320,236,280,256,320,276,280,296,300,316,300,330,206,330],R,9);fl([340,150,340,120,445,120,445,150],'#5b6b86',4);fl([445,206,445,270],'#5b6b86',2);
 var a=f.c*3;d.c(445,178,20,'#dfe6f1','K',2);for(k=0;k<3;k++)d.l([445-18*C(a+k*PI/3),178-18*S(a+k*PI/3),445+18*C(a+k*PI/3),178+18*S(a+k*PI/3)],'K',2.4);d.c(535,178,18,'#fff3cf',Y,2.6).m(535,186,'G','K',20);
 d.t(310,376,'heat exchanger|வெப்பப்/பரிமாற்றி','K',16).t(400,104,'steam|நீராவி','#5b6b86',17).t(462,232,'','K',16).t(500,136,'turbine|சுழலி','K',16).t(530,232,'generator|மின்னியற்றி','K',16).t(445,312,'condenser|குளிர்வி','K',15).t(130,420,'reactor|உலை','K',19)}});

FM.q('u09-q16',{t:['Four fundamental forces','நான்கு அடிப்படை விசைகள்'],q:['Discuss in detail the four fundamental forces.','நான்கு அடிப்படை விசைகளைப் பற்றி விரிவாக எழுதவும்.'],c:{},
s:r`# Four forces in nature | இயற்கையின் நான்கு விசைகள்
There are four fundamental forces in nature: gravitational, electromagnetic, strong nuclear and weak nuclear force. | இயற்கையில் நான்கு அடிப்படை விசைகள் உள்ளன: ஈர்ப்பு விசை, மின்காந்த விசை, வலிமையான அணுக்கரு விசை, வலிமை குன்றிய அணுக்கரு விசை.
# (i) Gravitational force | (i) ஈர்ப்பு விசை
~ Attraction between any two masses | எந்த இரு நிறைகளுக்கும் இடையே கவர்ச்சி
It exists between any two masses and is universal in nature. | இது எந்த இரு நிறைகளுக்கும் இடையே செயல்படும்; அனைத்துக்கும் பொதுவானது.
Our planets are bound to the Sun through the gravitational force of the Sun. | சூரியனின் ஈர்ப்பு விசையால்தான் கோள்கள் சூரியனைச் சுற்றி வருகின்றன.
# (ii) Electromagnetic force | (ii) மின்காந்த விசை
~ Attraction or repulsion between charges | மின்துகள்களுக்கு இடையே கவர்ச்சி அல்லது விலக்கு
It acts between two charged particles. | இது இரு மின்துகள்களுக்கு இடையே செயல்படும்.
It plays an important role in most of our day-to-day events. | நம் அன்றாட நிகழ்வுகளில் பெரும்பாலானவற்றில் இது முக்கியப் பங்காற்றுகிறது.
# (iii) Strong nuclear force | (iii) வலிமையான அணுக்கரு விசை
~ Strongest force, very short range | மிக வலிமையான விசை, மிகக் குறுகிய எல்லை
It acts between two nucleons (protons and neutrons). | இது இரு நியூக்ளியான்களுக்கு (புரோட்டான், நியூட்ரான்) இடையே செயல்படும்.
It is responsible for the stability of the nucleus. | அணுக்கருவின் நிலைத்தன்மைக்கு இதுவே காரணம்.
# (iv) Weak nuclear force | (iv) வலிமை குன்றிய அணுக்கரு விசை
~ Shorter range than the strong nuclear force | அணுக்கரு விசையை விடக் குறைந்த எல்லை
It acts at distances even shorter than the strong nuclear force. | இது அணுக்கரு விசையை விடக் குறைந்த தொலைவுகளிலேயே செயல்படும்.
It plays an important role in beta decay and in the energy production of stars. During the fusion of hydrogen into helium in the Sun, neutrinos and enormous radiations are produced through the weak force. | பீட்டா சிதைவு, விண்மீன்களில் ஆற்றல் உருவாதல் ஆகியவற்றில் முக்கியப் பங்காற்றுகிறது. சூரியனில் ஹைட்ரஜன் ஹீலியமாகும்போது நியூட்ரினோக்களும் ஏராளமான கதிர்வீச்சும் இவ்விசையினாலேயே உருவாகின்றன.
# All four around us | நம்மைச் சுற்றி நான்கும்
~ Gravity: the Sun and planets. Electromagnetic: atoms. Strong: nucleus. Weak: beta decay. | ஈர்ப்பு: சூரியனும் கோள்களும். மின்காந்தம்: அணுக்கள். வலிமை: அணுக்கரு. மென்விசை: பீட்டா சிதைவு.
Gravitational, electromagnetic, strong and weak forces are the fundamental forces of nature. Even our life on Earth depends on all of them. | ஈர்ப்பு, மின்காந்த, வலிமையான மற்றும் வலிமை குன்றிய விசைகளே இயற்கையின் அடிப்படை விசைகள். புவியில் நம் வாழ்வும் இவை அனைத்தையும் சார்ந்தே உள்ளது.`,
d:function(d,f){var i=f.i,nm=['gravitational|ஈர்ப்பு விசை','electromagnetic|மின்காந்த விசை','strong nuclear|வலிமையான விசை','weak nuclear|வலிமை குன்றிய விசை'],cl=['#5b6b86',B,G,P];
 function pic(k,x,y,s){var t=f.c,a,j;if(k===0){d.c(x,y,24*s,'#ffd23f',Y,3);d.c(x,y,64*s,'none','#b7c2d2',2);a=t*.9;d.c(x+64*s*C(a),y+64*s*S(a),10*s,'#5b9be6','K',2);if(s>1)d.v(x+50*s*C(a),y+50*s*S(a),x+30*s*C(a),y+30*s*S(a),R,5,{full:1})}
  if(k===1){var q=4*S(t*3);proton(d,x-46*s+q,y,18*s);d.c(x+46*s-q,y,18*s,B,'#fff',2).l([x+46*s-q-9*s,y,x+46*s-q+9*s,y],'#fff',3);d.v(x-22*s+q,y,x-4*s,y,G,5,{full:1}).v(x+22*s-q,y,x+4*s,y,G,5,{full:1})}
  if(k===2)nuc(d,x,y,16,7,11*s,{sh:t*.6});
  if(k===3){var p=(t%3)/3;if(p<.4)neutron(d,x-30*s,y,20*s);else{proton(d,x-30*s,y,20*s);var z=(p-.4)/.6;e1(d,x-4*s+z*70*s,y-z*36*s,8*s);d.c(x-4*s+z*74*s,y+z*36*s,5*s,'#7a8aa3','#fff',1.6)}}}
 if(i===0||i===5){[[150,110],[430,110],[150,320],[430,320]].forEach(function(z,k){d.a(i+1,i?0:1,i?0:k*.6);d.r(z[0]-130,z[1]-90,260,196,'#fff',cl[k],3,14);pic(k,z[0],z[1]-8,.95);d.t(z[0],z[1]+92,nm[k],cl[k],19)});return}
 d.a(i+1);pic(i-1,290,190,2.1);d.t(290,390,nm[i-1],cl[i-1],27);if(i===3)for(var k=0;k<6;k++){var a=k*60*D;d.v(290+158*C(a),190+158*S(a),290+118*C(a),190+118*S(a),G,6)}}});

FM.q('u09-q17',{t:['Elementary particles','அடிப்படைத் துகள்கள்'],q:['Briefly explain the elementary particles of nature.','இயற்கையில் உள்ள அடிப்படைத் துகள்களைப் பற்றி விளக்குக.'],c:{},
s:r`# Inside the atom | அணுவினுள்
~ Is there anything smaller inside the proton? | புரோட்டானுக்குள் இன்னும் சிறிய துகள் உண்டா?
An atom has a nucleus surrounded by electrons. The nucleus is made up of protons and neutrons. | ஓர் அணுவில் அணுக்கருவும் அதைச் சுற்றி எலக்ட்ரான்களும் உள்ளன. அணுக்கரு புரோட்டான்களாலும் நியூட்ரான்களாலும் ஆனது.
Till the 1960s it was thought that protons, neutrons and electrons are the fundamental building blocks of matter. | 1960கள் வரை புரோட்டான், நியூட்ரான், எலக்ட்ரான் ஆகியவையே பருப்பொருளின் அடிப்படைத் துகள்கள் என நம்பப்பட்டது.
# Quarks | குவார்க்குகள்
~ Quarks are now taken as elementary particles. | தற்போது குவார்க்குகள் அடிப்படைத் துகள்களாகக் கருதப்படுகின்றன.
In 1964 Murray Gell-Mann and George Zweig proposed that protons and neutrons are not fundamental particles. They are made up of quarks. | 1964 இல் முர்ரே கெல்மேன், ஜார்ஜ் ஸ்வேக் ஆகியோர் புரோட்டான்களும் நியூட்ரான்களும் அடிப்படைத் துகள்கள் அல்ல, அவை குவார்க்குகளால் ஆனவை என்றனர்.
Electrons are fundamental particles, because they are not made up of anything. | எலக்ட்ரான்கள் வேறு எந்தத் துகளாலும் ஆனவை அல்ல; எனவே அவை அடிப்படைத் துகள்களே.
In 1968 quarks were discovered experimentally at the Stanford Linear Accelerator Center (SLAC), USA. | 1968 இல் அமெரிக்காவின் ஸ்டான்போர்டு துகள் முடுக்கி மையத்தில் (SLAC) குவார்க்குகள் கண்டறியப்பட்டன.
# Six quarks | ஆறு குவார்க்குகள்
~ Each quark has an antiparticle. | ஒவ்வொரு குவார்க்குக்கும் எதிர்த்துகள் உண்டு.
There are six quarks: up, down, charm, strange, top and bottom, and their antiparticles. | ஆறு வகைக் குவார்க்குகள்: மேல் (up), கீழ் (down), கவர்வு (charm), புதுமை (strange), உச்சி (top), அடி (bottom); மற்றும் அவற்றின் எதிர்த்துகள்கள்.
All quarks have fractional charges. For example, up quark: $+⟨2¦3⟩e$, down quark: $-⟨1¦3⟩e$ | அனைத்துக் குவார்க்குகளும் பின்ன மின்னூட்டம் கொண்டவை. எ.கா. மேல் குவார்க்: $+⟨2¦3⟩e$, கீழ் குவார்க்: $-⟨1¦3⟩e$
# Proton and neutron | புரோட்டானும் நியூட்ரானும்
According to the quark model, the proton is made up of two up quarks and one down quark. | குவார்க் மாதிரியின்படி, புரோட்டான் இரண்டு மேல் குவார்க்குகளாலும் ஒரு கீழ் குவார்க்காலும் ஆனது.
= "proton|புரோட்டான்" : +⟨2¦3⟩e + ⟨2¦3⟩e - ⟨1¦3⟩e = +e
The neutron is made up of one up quark and two down quarks. | நியூட்ரான் ஒரு மேல் குவார்க்காலும் இரண்டு கீழ் குவார்க்குகளாலும் ஆனது.
= "neutron|நியூட்ரான்" : +⟨2¦3⟩e - ⟨1¦3⟩e - ⟨1¦3⟩e = 0
The study of elementary particles is called particle physics. | அடிப்படைத் துகள்களை ஆராயும் இயல் ‘துகள் இயற்பியல்’ எனப்படுகிறது.`,
d:function(d,f){var i=f.i,k,j=function(a){return 3*S(f.c*4+a)};
 function qk(x,y,s,u,big){d.c(x,y,s,u?'#f4b35f':'#7fb2ee',u?O:B,3).m(x,y+(big?-2:s*.35),u?'u':'d','K',s*(big?.7:1));if(big)d.m(x,y+s*.62,u?'+⟨2¦3⟩e':'-⟨1¦3⟩e','K',3)}
 function had(x,y,s,a){d.c(x,y,s,a[2]?'#fde2df':'#e4eaf4',a[2]?R:'#5b6b86',4);[[0,-.46],[-.42,.3],[.42,.3]].forEach(function(z,k){qk(x+z[0]*s+j(k),y+z[1]*s+j(k+2),s*.32,a[1][k],0)})}
 if(i===0){d.a(1);nuc(d,290,210,14,7,14);[90,150].forEach(function(rr,m){d.c(290,210,rr+30,'none','#b7c2d2',2.4);for(k=0;k<(m?4:2);k++){var a=f.c*(1.1-m*.4)+k*2*PI/(m?4:2);e1(d,290+(rr+30)*C(a),210-(rr+30)*S(a),10)}});d.t(290,440,'nucleus and electrons|அணுக்கருவும் எலக்ட்ரான்களும்','K',21);return}
 if(i===1){d.a(2);proton(d,120,140,60);d.v(196,140,286,140,'K',6);d.a(2,1);had(410,140,100,[0,[0,1,1],1]);d.t(120,240,'proton|புரோட்டான்','K',21).t(410,274,'3 quarks inside|உள்ளே 3 குவார்க்குகள்','K',21);d.a(2,2);e1(d,180,370,26);d.t(370,362,'electron: nothing inside|எலக்ட்ரான்: உள்ளே எதுவுமில்லை',B,20).t(370,392,'elementary|அடிப்படைத் துகள்',G,21);return}
 if(i===2){[['u','up|மேல்'],['c','charm|கவர்வு'],['t','top|உச்சி'],['d','down|கீழ்'],['s','strange|புதுமை'],['b','bottom|அடி']].forEach(function(z,k){var x=110+(k%3)*180,y=90+Math.floor(k/3)*180,u=k<3;d.a(3,1,k*.35);d.c(x,y+j(k),50,u?'#f4b35f':'#7fb2ee',u?O:B,3.4).m(x,y+14+j(k),z[0],'K',42).t(x,y+82,z[1],'K',21)});d.a(3,2).c(130,436,14,'#f4b35f',O,3).m(200,444,'+2e/3',O,27).c(340,436,14,'#7fb2ee',B,3).m(404,444,'-e/3',B,27);return}
 d.a(4);had(160,190,112,[0,[0,1,1],1]);d.t(160,344,'proton|புரோட்டான்',R,24).a(4,1).t(160,384,'u u d → +e|u u d → +e','K',23);d.a(4,2);had(420,190,112,[0,[1,0,0],0]);d.t(420,344,'neutron|நியூட்ரான்','#5b6b86',24).a(4,3).t(420,384,'u d d → 0|u d d → 0','K',23)}});
})();
