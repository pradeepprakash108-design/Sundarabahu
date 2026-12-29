/* Revision notes, 3 marks: Relation */
(function(){var r=String.raw,k=RK,q=k.q,B=k.B,G=k.G,R=k.R,O=k.O,P=k.P,M=k.M,K=k.K;
q('r12-q1',2,'Current and drift velocity|மின்னோட்டமும் இழுப்புத் திசைவேகமும்','Obtain the relation between current and drift velocity.|மின்னோட்டத்திற்கும் இழுப்புத் திசைவேகத்திற்கும் இடையேயான தொடர்பைப் பெறுக.',r`# Conductor | கடத்தி
~ Electrons drift opposite to the electric field. | எலக்ட்ரான்கள் மின்புலத்திற்கு எதிர்த்திசையில் நகரும்.
Area of cross section = $A$. Number of free electrons in unit volume = $n$. Drift velocity = $v_d$. | குறுக்குவெட்டுப் பரப்பு = $A$. ஓரலகு பருமனில் உள்ள கட்டுறா எலக்ட்ரான்களின் எண்ணிக்கை = $n$. இழுப்புத் திசைவேகம் = $v_d$.
# Distance moved in time dt | dt நேரத்தில் நகரும் தொலைவு
= dx = v_d dt
# Charge that crosses | கடந்து செல்லும் மின்னூட்டம்
~ In this small time, all the electrons in the length dx cross the area A. | இச்சிறு நேரத்தில், dx நீளத்தில் உள்ள அனைத்து எலக்ட்ரான்களும் A பரப்பைக் கடக்கும்.
Number of electrons in the volume $A dx$ | $A dx$ பருமனில் உள்ள எலக்ட்ரான்களின் எண்ணிக்கை
= = n A dx = n A v_d dt
= dQ = "(charge)|(மின்னூட்டம்)" × "(number)|(எண்ணிக்கை)" = e × n A v_d dt
# Current | மின்னோட்டம்
= I = ⟨dQ¦dt⟩ = ⟨n e A v_d dt¦dt⟩
! I = n e A v_d`,function(d,f){var i,x,y;d.a(1,0,-9).path('M70,110 H500 a26,70 0 0 1 0,140 H70 a26,70 0 0 1 0,-140 Z',K,3,{f:'#f0f4fb'}).x('<ellipse cx="70" cy="180" rx="26" ry="70" fill="#dbe6fb" stroke="'+K+'" stroke-width="3"/>');for(i=0;i<16;i++){x=500-((f.c*26+i*27)%410);y=128+(i*47)%106;k.el(d,x,y,6.5)}
d.m(70,190,'A',B,28).v(200,72,330,72,G,5).m(356,82,r`\v{E}`,G,27).v(330,290,200,290,B,5).m(356,300,'v_d',B,27);d.a(2,1).x('<path d="M260,110 a22,70 0 0 0 0,140 H350 a22,70 0 0 0 0,-140 Z" fill="rgba(245,154,60,.28)" stroke="'+O+'" stroke-width="3"/>').dm(248,336,340,336,'dx',O)});
q('r12-q2',6,'Focal length and radius|குவியத் தொலைவும் வளைவு ஆரமும்','Derive the relation between focal length f and radius of curvature R of a spherical mirror.|கோளக ஆடியின் குவியத் தொலைவு f க்கும் வளைவு ஆரம் R க்கும் இடையேயான தொடர்பை வருவி.',r`# Ray diagram | கதிர்ப் படம்
~ C is the centre of the sphere, so CM is the normal at M. | C என்பது கோளத்தின் மையம்; எனவே CM என்பது M இல் செங்குத்துக்கோடு.
A ray parallel to the principal axis falls on the mirror at M and is reflected through the principal focus F. | முதன்மை அச்சுக்கு இணையான கதிர் ஆடியில் M இல் பட்டு, முதன்மைக் குவியம் F வழியே எதிரொளிக்கும்.
# Angles | கோணங்கள்
= ∠MCP = i ,   ∠MFP = 2i
# From the triangles | முக்கோணங்களிலிருந்து
~ For small angles, tan i = i. | சிறிய கோணங்களுக்கு tan i = i.
In ΔMCP and ΔMFP | ΔMCP மற்றும் ΔMFP இல்
= tan i = ⟨PM¦PC⟩ ,   tan 2i = ⟨PM¦PF⟩
As the angles are small | கோணங்கள் சிறியவை என்பதால்
= i = ⟨PM¦PC⟩ ,   2i = ⟨PM¦PF⟩
# Relation | தொடர்பு
= 2 × ⟨PM¦PC⟩ = ⟨PM¦PF⟩
= 2 PF = PC
$PF$ = $f$ and $PC$ = $R$ | $PF$ = $f$ மற்றும் $PC$ = $R$
! 2f = R     "or|அல்லது"     f = ⟨R¦2⟩`,function(d){var C=150,Y=210,RR=340,a=21*Math.PI/180,mx=C+RR*Math.cos(a),my=Y-RR*Math.sin(a),Fx=C+RR/2/Math.cos(a),px=C+RR,i,p=[];for(i=-25;i<=25;i++){p.push(C+RR*Math.cos(i*Math.PI/180),Y-RR*Math.sin(i*Math.PI/180))}
d.a(1,0,-9).l(p,'#2e62b0',7).l([20,Y,560,Y],K,2.4).c(C,Y,5,K).c(Fx,Y,5,K).m(C-4,Y+32,'C',K,26).m(Fx-6,Y+32,'F',K,26).m(px+22,Y+30,'P',K,26);d.a(1,1);k.ray(d,[40,my,mx,my],R,4.4);k.ray(d,[mx,my,Fx,Y,Fx-(mx-Fx)*.5,Y+(Y-my)*.5],R,4.4);d.l([C,Y,mx,my],G,3,{d:1}).m(mx+16,my-12,'M',K,26);d.a(2,1).arc(C,Y,70,0,21,G,3).m(C+92,Y-9,'i',G,26).arc(Fx,Y,40,0,42,O,3).m(Fx+62,Y-14,'2i',O,25).arc(mx,my,66,180,201,G,3).m(mx-86,my+20,'i',G,24).arc(mx,my,52,201,222,G,3).m(mx-62,my+52,'i',G,24);d.a(4,1).dm(Fx,300,px,300,'f').dm(C,336,px,336,'R')});
})();
