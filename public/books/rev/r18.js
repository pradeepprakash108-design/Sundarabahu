/* Revision notes, 3 marks: De Broglie */
(function(){var r=String.raw,k=RK,q=k.q,B=k.B,G=k.G,R=k.R,O=k.O,P=k.P,M=k.M,K=k.K;
function duo(d,f,s){d.a(1,0,-9);k.wave(d,40,84,280,84,'#f0a417',6,18,4);d.t(160,136,'light: wave|ஒளி: அலை',O,19).v(300,84,350,84,K,4);var u=(f.c*.5)%1;d.c(390+u*130,84,13,'#ffd23f','#f0a417',3).l([376,72,376+u*110,72],'#f7cf7a',2.4).l([376,96,376+u*110,96],'#f7cf7a',2.4).t(456,136,'also a particle|துகளும் கூட',O,19).l([30,164,550,164],'#c3ccd9',2,{d:1});d.a(s,1);k.el(d,60+((f.c*.5+.4)%1)*170,226,14);d.t(150,280,'electron: particle|எலக்ட்ரான்: துகள்',B,19).v(300,226,350,226,K,4);k.wave(d,366,226,556,226,B,5,20,4);d.t(456,280,'also a wave|அலையும் கூட',B,19)}
q('r18-q1',8,'De Broglie’s hypothesis|டி ப்ராய் கருதுகோள்','State de Broglie’s hypothesis.|டி ப்ராய் கருதுகோளைக் கூறுக.',r`# Idea | கருத்து
~ Radiation like light behaves as a wave and also as a particle. | ஒளி போன்ற கதிர்வீச்சு அலையாகவும் துகளாகவும் செயல்படும்.
If radiation like light can act as particles at times, then material particles like electrons can also act as waves at times. | ஒளி போன்ற கதிர்வீச்சு சில நேரங்களில் துகளாகச் செயல்படும் எனில், எலக்ட்ரான் போன்ற பருப்பொருள் துகள்களும் சில நேரங்களில் அலையாகச் செயல்படும்.
# Hypothesis | கருதுகோள்
~ These waves are called de Broglie waves or matter waves. | இந்த அலைகள் டி ப்ராய் அலைகள் அல்லது பருப்பொருள் அலைகள் எனப்படும்.
All material particles like electrons, protons and neutrons in motion are associated with waves. | இயக்கத்தில் உள்ள எலக்ட்ரான், புரோட்டான், நியூட்ரான் போன்ற அனைத்துப் பருப்பொருள் துகள்களும் அலைகளுடன் தொடர்புடையவை.
# Wavelength | அலைநீளம்
! λ = ⟨h¦p⟩ = ⟨h¦mv⟩`,function(d,f){duo(d,f,1);d.a(3,1).m(290,340,r`λ = h/mv`,R,28)});
q('r18-q2',8,'De Broglie wavelength|டி ப்ராய் அலைநீளம்','Obtain the expression for de Broglie wavelength.|டி ப்ராய் அலைநீளத்திற்கான சமன்பாட்டைப் பெறுக.',r`# Momentum of a photon | ஃபோட்டானின் உந்தம்
~ $c = νλ$ is used here. | இங்கு $c = νλ$ பயன்படுகிறது.
For a photon of frequency $ν$ | $ν$ அதிர்வெண் கொண்ட ஃபோட்டானுக்கு
= p = ⟨hν¦c⟩ = ⟨h¦λ⟩
# Wavelength of the photon | ஃபோட்டானின் அலைநீளம்
= λ = ⟨h¦p⟩
# For a material particle | பருப்பொருள் துகளுக்கு
~ According to de Broglie, this equation is true for all moving particles. | டி ப்ராயின் கூற்றுப்படி, இச்சமன்பாடு இயங்கும் அனைத்துத் துகள்களுக்கும் பொருந்தும்.
For a particle of mass $m$ moving with speed $v$, $p$ = $mv$ | $m$ நிறையும் $v$ வேகமும் கொண்ட துகளுக்கு $p$ = $mv$
! λ = ⟨h¦p⟩ = ⟨h¦mv⟩
# Meaning | பொருள்
Heavy or fast particles have a small wavelength. $λ$ (wave) and $p$ (particle) are connected by Planck's constant $h$. | கனமான அல்லது வேகமான துகளின் அலைநீளம் குறைவு. $λ$ (அலை), $p$ (துகள்) இரண்டையும் பிளாங்க் மாறிலி $h$ இணைக்கிறது.`,function(d,f){d.a(1,0,-9);k.wave(d,50,70,360,70,'#f0a417',6,18,4);d.m(430,80,'p = h/λ',O,27).t(200,120,'photon|ஃபோட்டான்',O,19).l([30,146,550,146],'#c3ccd9',2,{d:1});d.a(3,1);var u=(f.c*.4)%1;k.wave(d,60,212,360,212,B,6,18,3.4);k.el(d,70+u*280,212,13);d.m(430,222,'λ = h/mv',B,27).t(200,262,'moving electron|இயங்கும் எலக்ட்ரான்',B,19);d.a(4,1);k.wave(d,60,310,250,310,G,3,14,3.4);d.t(155,350,'slow: λ large|மெதுவாக: λ அதிகம்',G,17);k.wave(d,330,310,520,310,R,9,14,3.4);d.t(425,350,'fast: λ small|வேகமாக: λ குறைவு',R,17)});
})();
