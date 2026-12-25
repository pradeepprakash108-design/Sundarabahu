/* Unit 2: Wheatstone's bridge, condition for balance */
FM.add('u02-q6',(function(){
var B='#1d4ed8',N='#0a7050',R='#c2261b';
return {u:2,view:'20 -4 580 536',
t:{en:'Wheatstone’s bridge',ta:'வீட்ஸ்டோன் சமனச்சுற்று'},les:{en:'Current Electricity',ta:'மின்னோட்டவியல்'},
q:{en:'Obtain the condition for bridge balance in Wheatstone’s bridge.',ta:'வீட்ஸ்டோன் சமனச்சுற்றில் சமன்செய் நிலைக்கான நிபந்தனையைப் பெறுக.'},
col:{'I_1':B,'I_3':B,'I_2':N,'I_4':N,'I_G':R,'I_G = 0':R},
steps:[
{n:{en:'Construction',ta:'அமைப்பு'},dur:10.5,tip:[{at:0,en:'Draw this diagram first.',ta:'முதலில் இந்தப் படத்தை வரைக.'}],a:[
 {at:.1,en:'Wheatstone’s bridge is an important application of Kirchhoff’s rules.',ta:'வீட்ஸ்டோன் சமனச்சுற்று, கிர்க்காஃப் விதிகளின் முக்கியமான பயன்பாடு ஆகும்.'},
 {at:1,en:'Four resistances $P$, $Q$, $R$ and $S$ are connected to form the bridge ABCD.',ta:'$P$, $Q$, $R$, $S$ ஆகிய நான்கு மின்தடையாக்கிகள் ABCD என்ற சுற்றாக இணைக்கப்பட்டுள்ளன.'},
 {at:5.6,en:'A galvanometer G is connected between the points B and D.',ta:'B, D புள்ளிகளுக்கிடையே G என்ற கால்வனா மீட்டர் இணைக்கப்பட்டுள்ளது.'},
 {at:7.8,en:'A battery of emf $ε$ is connected between the points A and C.',ta:'A, C புள்ளிகளுக்கிடையே $ε$ மின்னியக்கு விசை கொண்ட மின்கலம் இணைக்கப்பட்டுள்ளது.'}]},
{n:{en:'Currents in the bridge',ta:'சுற்றில் பாயும் மின்னோட்டங்கள்'},dur:11.5,tip:[{at:0,en:'The moving dots show the direction of the current.',ta:'நகரும் புள்ளிகள் மின்னோட்டத்தின் திசையைக் காட்டுகின்றன.'}],a:[
 {at:.3,en:'At A, the current $I$ divides into $I_1$ (through $P$) and $I_2$ (through $R$).',ta:'A சந்தியில், மின்னோட்டம் $I$ ஆனது $I_1$ ($P$ வழியே) மற்றும் $I_2$ ($R$ வழியே) எனப் பிரிகிறது.'},
 {at:3.6,en:'At B, $I_1$ divides into $I_G$ (through the galvanometer) and $I_3$ (through $Q$).',ta:'B சந்தியில், $I_1$ ஆனது $I_G$ (கால்வனா மீட்டர் வழியே) மற்றும் $I_3$ ($Q$ வழியே) எனப் பிரிகிறது.'},
 {at:6.8,en:'At D, $I_2$ and $I_G$ join to form $I_4$ (through $S$).',ta:'D சந்தியில், $I_2$ மற்றும் $I_G$ சேர்ந்து $I_4$ ஆக $S$ வழியே பாய்கிறது.'},
 {at:9.4,en:'The resistance of the galvanometer is $G$.',ta:'கால்வனா மீட்டரின் மின்தடை $G$ ஆகும்.'}]},
{n:{en:'Kirchhoff’s current rule at B and D',ta:'B, D சந்திகளுக்குக் கிர்க்காஃப் மின்னோட்ட விதி'},dur:11.5,tip:[{at:0,en:'Current coming to the junction: **+**   Current leaving the junction: **−**',ta:'சந்திக்கு வரும் மின்னோட்டம்: **+**   சந்தியை விட்டு வெளியேறும் மின்னோட்டம்: **−**'}],a:[
 {at:.3,en:'At junction B,',ta:'B சந்தியில்,'},{no:1,eq:[[1.2,'I_1',B],[2.2,'−'],[2.3,'I_G',R],[3.4,'−'],[3.5,'I_3',B],[4.5,'= 0']]},
 {at:5.8,en:'At junction D,',ta:'D சந்தியில்,'},{no:2,eq:[[6.6,'I_2',N],[7.6,'+'],[7.7,'I_G',R],[8.8,'−'],[8.9,'I_4',N],[9.9,'= 0']]}]},
{n:{en:'Kirchhoff’s voltage rule for the closed loop ABDA',ta:'ABDA என்ற மூடிய சுற்றுக்குக் கிர்க்காஃப் மின்னழுத்த வேறுபாட்டு விதி'},dur:10.5,tip:[{at:0,en:'Go round A → B → D → A. Along the current: **+**   Against the current: **−**',ta:'A → B → D → A என்று சுற்றிச் செல்க. மின்னோட்டத்தின் திசையில்: **+**   எதிர்த்திசையில்: **−**'},{at:8,en:'There is no battery in this loop, so the sum is zero.',ta:'இந்த மூடிய சுற்றில் மின்கலம் இல்லை. எனவே கூட்டுத்தொகை சுழி ஆகும்.'}],a:[
 {no:3,eq:[[1.9,'I_1P',B],[4,'+'],[4.1,'I_GG',R],[6.5,'−'],[6.6,'I_2R',N],[8,'= 0']]}]},
{n:{en:'Kirchhoff’s voltage rule for the closed loop ABCDA',ta:'ABCDA என்ற மூடிய சுற்றுக்குக் கிர்க்காஃப் மின்னழுத்த வேறுபாட்டு விதி'},dur:12.5,tip:[{at:0,en:'Go round A → B → C → D → A. Along the current: **+**   Against the current: **−**',ta:'A → B → C → D → A என்று சுற்றிச் செல்க. மின்னோட்டத்தின் திசையில்: **+**   எதிர்த்திசையில்: **−**'},{at:10,en:'There is no battery in this loop, so the sum is zero.',ta:'இந்த மூடிய சுற்றில் மின்கலம் இல்லை. எனவே கூட்டுத்தொகை சுழி ஆகும்.'}],a:[
 {no:4,eq:[[1.8,'I_1P',B],[4,'+'],[4.1,'I_3Q',B],[6.2,'−'],[6.3,'I_4S',N],[8.4,'−'],[8.5,'I_2R',N],[10,'= 0']]}]},
{n:{en:'Balanced bridge',ta:'சமநிலை'},dur:18,tip:[{at:0,en:'Watch the needle. It comes to zero.',ta:'முள்ளைக் கவனிக்க. அது சுழிக்கு வருகிறது.'},{at:5,en:'$I_G$ is zero, so strike out each term with $I_G$.',ta:'$I_G$ சுழி என்பதால், $I_G$ உள்ள உறுப்புகள் நீங்கும்.'}],a:[
 {at:.4,en:'When the points B and D are at the same potential, the bridge is balanced.',ta:'B, D புள்ளிகள் சமமின்னழுத்தத்தில் இருந்தால், சுற்று சமநிலையில் இருக்கும்.'},
 {at:2.4,en:'So no current flows through the galvanometer: $I_G = 0$',ta:'எனவே கால்வனா மீட்டர் வழியே மின்னோட்டம் பாயாது: $I_G = 0$'},
 {at:5,en:'Put $I_G = 0$ in equations (1), (2) and (3).',ta:'$I_G = 0$ எனச் சமன்பாடுகள் (1), (2), (3) இல் பிரதியிட,'},
 {no:5,eq:[[6,'I_1',B],[6,'−'],[6,'I_G',R,7],[6,'−'],[6,'I_3',B],[6,'= 0'],[7.9,'⇒'],[8.1,'I_1 = I_3',B]]},
 {no:6,eq:[[9.8,'I_2',N],[9.8,'+'],[9.8,'I_G',R,10.8],[9.8,'−'],[9.8,'I_4',N],[9.8,'= 0'],[11.7,'⇒'],[11.9,'I_2 = I_4',N]]},
 {no:7,eq:[[13.6,'I_1P',B],[13.6,'+'],[13.6,'I_GG',R,14.6],[13.6,'−'],[13.6,'I_2R',N],[13.6,'= 0'],[15.5,'⇒'],[15.7,'I_1P = I_2R']]}]},
{n:{en:'Condition for bridge balance',ta:'சமநிலைக்கான நிபந்தனை'},dur:23,tip:[{at:0,en:'$I_1P$ and $I_2R$ are equal, so they cancel in equation (4).',ta:'$I_1P$, $I_2R$ இரண்டும் சமம். எனவே சமன்பாடு (4) இல் அவை நீங்கும்.'},{at:6,en:'$I_1$ = $I_3$ and $I_2$ = $I_4$, so the currents cancel.',ta:'$I_1$ = $I_3$, $I_2$ = $I_4$ என்பதால் மின்னோட்டங்கள் நீங்கும்.'},{at:13.4,en:'The needle stays at zero only when this is true.',ta:'இந்நிலையில் மட்டுமே முள் சுழியில் நிற்கும்.'}],a:[
 {at:.3,en:'Use equation (7) in equation (4).',ta:'சமன்பாடு (7) ஐச் சமன்பாடு (4) இல் பிரதியிட,'},
 {no:8,eq:[[1.2,'I_1P',B,2.8],[1.2,'+'],[1.2,'I_3Q',B],[1.2,'−'],[1.2,'I_4S',N],[1.2,'−'],[1.2,'I_2R',N,2.8],[1.2,'= 0'],[3.8,'⇒'],[4,'I_3Q = I_4S']]},
 {at:6,en:'Divide equation (8) by equation (7).',ta:'சமன்பாடு (8) ஐச் சமன்பாடு (7) ஆல் வகுக்க,'},
 {eq:[[7,'⟨~{I_3}Q¦~{I_1}P⟩',B,null,[8.8,8.8]],[7,'='],[7,'⟨~{I_4}S¦~{I_2}R⟩',N,null,[9.8,9.8]],[11,'⇒'],[11.2,'⟨Q¦P⟩'],[11.2,'='],[11.2,'⟨S¦R⟩']]},
 {at:13.4,box:'⟨P¦Q⟩ = ⟨R¦S⟩'},
 {at:15.4,en:'This is the condition for bridge balance. Only under this condition, the galvanometer shows zero deflection.',ta:'இதுவே வீட்ஸ்டோன் சமனச்சுற்றின் சமநிலைக்கான நிபந்தனை ஆகும். இந்நிலையில் மட்டுமே கால்வனா மீட்டர் சுழி விலக்கத்தைக் காட்டும்.'},
 {at:18.6,en:'**Use:** The bridge is used to compare resistances. If three resistances are known, the unknown fourth resistance can be found.',ta:'**பயன்:** மின்தடைகளை ஒப்பிடலாம். மூன்று மின்தடைகள் தெரிந்தால், தெரியாத நான்காவது மின்தடையைக் கணக்கிடலாம்.'}]}
],
draw:function(K,f){
 var A=[95,215],Bp=[310,50],C=[525,215],D=[310,380],y0=476,G=[310,215],s='',p=f.p,o=f.o,INK=K.INK,m=f.mem;
 var br=p(1,3.6,5.2)*(1-p(5,.6,2.4)),bal=p(5,.6,2.4);                       /* how much current is in the galvanometer; balance */
 /* loops being walked round */
 function loop(k,pts,ts,col){var g=0,j;if(f.i!==k)return '';for(j=0;j<ts.length;j++)if(f.t>=ts[j][0])g=j+K.ez((f.t-ts[j][0])/(ts[j][1]-ts[j][0]));
   var L=0,q=[pts[0]],w,a,e;for(j=0;j<Math.floor(g);j++)q.push(pts[j+1]);w=g-Math.floor(g);if(w>0){a=pts[Math.floor(g)];e=pts[Math.floor(g)+1];q.push([K.lerp(a[0],e[0],w),K.lerp(a[1],e[1],w)])}
   var z=K.line(pts,{f:col,w:0,z:1,op:.13})+K.line(q.length>1?q:[pts[0],pts[0]],{c:'#f59e0b',w:15,op:.5});
   if(w>0){a=pts[Math.floor(g)];e=pts[Math.floor(g)+1];z+='@'+K.arrow(q[q.length-1][0],q[q.length-1][1],Math.atan2(e[1]-a[1],e[0]-a[0])*180/Math.PI,34,'#b45309',1.25)}return z}
 var lp=(loop(3,[A,Bp,D,A],[[.6,2.6],[2.9,5],[5.3,7.5]],B)+loop(4,[A,Bp,C,D,A],[[.6,2.5],[2.8,4.8],[5.1,7],[7.3,9.3]],N)).split('@');
 s+=lp[0];
 /* wires, four resistances */
 s+=K.line([Bp,D],{g:p(0,5.6,7)});
 s+=K.line([A,[95,y0],[310,y0]],{g:p(0,7.8,9.2)})+K.line([C,[525,y0],[310,y0]],{g:p(0,7.8,9.2)});
 var gl=f.in(6,13.4,99),gP=Math.max(f.in(3,1.2,2.9),f.in(4,1.1,2.8),gl),gQ=Math.max(f.in(4,3.3,5),gl),gR=Math.max(f.in(3,5.9,7.7),f.in(4,7.9,9.6),gl),gS=Math.max(f.in(4,5.6,7.3),gl);
 s+=K.res(A,Bp,{g:p(0,1,2.1),glow:gP,c:B})+K.res(Bp,C,{g:p(0,2,3.1),glow:gQ,c:B})+K.res(A,D,{g:p(0,3,4.1),glow:gR,c:N})+K.res(D,C,{g:p(0,4,5.1),glow:gS,c:N});
 /* moving charges: speed goes with the current, and the sums agree at every junction */
 var I1=K.lerp(3,2.5,bal),I2=K.lerp(2,2.5,bal),v=15*f.dt;m.a=(m.a||0)+5*v;m.b=(m.b||0)+I1*v;m.c=(m.c||0)+I2*v;m.g=(m.g||0)+(1-bal)*1.6*v;m.d=(m.d||0)+K.lerp(2,2.5,bal)*v;m.e=(m.e||0)+K.lerp(3,2.5,bal)*v;
 s+=K.flow([C,[525,y0],[95,y0],A],m.a,INK,p(1,.2,.8))+K.flow([A,Bp],m.b,B,p(1,.9,1.5))+K.flow([A,D],m.c,N,p(1,1.9,2.5))+K.flow([Bp,D],m.g,R,p(1,4,4.6)*(1-bal))+K.flow([Bp,C],m.d,B,p(1,5.2,5.8))+K.flow([D,C],m.e,N,p(1,7.2,7.8));
 s+=K.cell(310,y0,o(0,9));
 s+=K.gal(G[0],G[1],39,34*br+(f.i>=1&&br>.95?1.2*Math.sin((m.a||0)/18):0),o(0,6.4));
 /* junctions */
 [[A,'A',70,223,1],[Bp,'B',310,23,2],[C,'C',550,223,3],[D,'D',310,424,4]].forEach(function(q){var k=o(0,q[4]);s+=K.dot(q[0][0],q[0][1],7,INK,k)+K.at(q[2],q[3],k,K.txt(0,0,q[1],{z:26,b:700}))});
 [['P',178,103,1.6],['Q',442,103,2.6],['R',178,343,3.6],['S',442,343,4.6]].forEach(function(q){s+=K.at(q[1],q[2],o(0,q[3]),K.txt(0,0,q[0],{z:28,i:1}))});
 /* arrows and names of currents */
 var big=function(){for(var z=0,j=0;j<arguments.length;j+=3)z=Math.max(z,f.in(arguments[j],arguments[j+1],arguments[j+2]));return 1+.35*z};
 function cur(x,y,d,lx,ly,name,c,k,z,op){return K.arrow(x,y,d,40,c,k*z,op)+K.at(lx,ly,k*z,K.txt(0,0,name,{z:25,i:1,c:c}),op)}
 var up=-37.5;
 s+=cur(76,350,-90,54,358,'I',INK,o(1,.3),1)+cur(544,350,90,565,358,'I',INK,o(1,8),1);
 s+=cur(131,159,up,111,146,'I_1',B,o(1,1),big(2,1.2,2.3,2,1.2,2.3),1)+cur(133,272,-up,120,305,'I_2',N,o(1,2),big(2,6.6,7.7),1);
 s+=cur(331,121,90,356,129,'I_G',R,o(1,4),big(2,2.3,3.4,2,7.7,8.8),1-.85*bal)+cur(366,68,-up,392,64,'I_3',B,o(1,5.2),big(2,3.5,4.6),1);
 s+=cur(366,362,up,394,382,'I_4',N,o(1,7.2),big(2,8.9,10),1);
 /* current rule: signs at the junction */
 function sg(x,y,t,k){return K.at(x,y,k,K.dot(0,0,13,INK)+K.txt(0,7.5,t,{z:23,c:'#fff',b:700,halo:0}))}
 if(f.i===2){var b1=f.in(2,.4,5.7),d1=f.in(2,5.8,99),pu=1+.12*Math.sin(f.t*5);s+=K.ring(Bp[0],Bp[1],20*pu,'#f59e0b',b1,5)+K.ring(D[0],D[1],20*pu,'#f59e0b',d1,5);
  if(f.t<5.7)s+=sg(86,134,'+',o(2,1.2))+sg(363,156,'−',o(2,2.3))+sg(419,52,'−',o(2,3.5));else s+=sg(150,306,'+',o(2,6.6))+sg(363,156,'+',o(2,7.7))+sg(422,374,'−',o(2,8.9))}
 /* voltage rule: the product for each arm */
 function tm(x,y,t,c,k){return K.at(x,y,k,K.txt(0,0,t,{z:25,i:1,c:c,b:700}))}
 if(f.i===3)s+=tm(230,176,'+ I_1P',B,o(3,1.9))+tm(376,262,'+ I_GG',R,o(3,4.1))+tm(230,270,'− I_2R',N,o(3,6.6));
 if(f.i===4)s+=tm(230,176,'+ I_1P',B,o(4,1.8))+tm(396,176,'+ I_3Q',B,o(4,4.1))+tm(396,270,'− I_4S',N,o(4,6.3))+tm(230,270,'− I_2R',N,o(4,8.5));
 /* balance */
 if(f.i>=5){s+=K.ring(Bp[0],Bp[1],17,N,p(5,.6,1.4),5)+K.ring(D[0],D[1],17,N,p(5,.6,1.4),5);
  s+=K.at(410,215,o(5,2.4)*(1-p(6,12.6,13.2)),'<rect x="-54" y="-36" width="108" height="72" rx="9" fill="#eaf7f0" stroke="'+N+'" stroke-width="2.5"/>'+K.txt(0,-7,'V_B = V_D',{z:23,i:1,c:N,halo:0})+K.txt(0,24,'I_G = 0',{z:23,i:1,c:R,halo:0}))}
 if(f.i===6)s+=K.at(410,215,o(6,13.4),'<rect x="-57" y="-40" width="114" height="80" rx="9" fill="#eef3ff" stroke="'+B+'" stroke-width="3"/>'+[[-28,'P','Q'],[28,'R','S']].map(function(q){return K.txt(q[0],-8,q[1],{z:28,i:1,halo:0})+K.line([[q[0]-14,0],[q[0]+14,0]],{w:2.4})+K.txt(q[0],27,q[2],{z:28,i:1,halo:0})}).join('')+K.txt(0,9,'=',{z:27,halo:0}));
 if(lp[1])s+=lp[1];
 return s}
}})());
(function(){var r=String.raw,R='#c2261b',B='#1d4ed8',G='#0a7050',O='#c2620a',P='#7c3aed';
FM.q('u02-q1',{t:['Microscopic model of current','மின்னோட்டத்தின் நுண் மாதிரி'],q:['Describe the microscopic model of current and obtain microscopic form of Ohm’s law.','மின்னோட்டத்தின் நுண்மாதிரிக் கொள்கையை விவரித்து அதிலிருந்து ஓம் விதியின் நுண் வடிவத்தைப் பெறுக.'],c:{I:B,J:G},
s:r`# Electrons moving in a conductor | கடத்தியில் எலக்ட்ரான்களின் இயக்கம்
~ $n$ is the number of electrons in unit volume. | $n$ என்பது ஓரலகு பருமனில் உள்ள எலக்ட்ரான்களின் எண்ணிக்கை.
A conductor has area of cross section $A$. The electric field $\v{E}$ is from right to left. | கடத்தியின் குறுக்குவெட்டுப் பரப்பு $A$. மின்புலம் $\v{E}$ வலமிருந்து இடமாகச் செயல்படுகிறது.
There are $n$ electrons per unit volume. All move with the same drift velocity $v_d$. | ஓரலகு பருமனில் $n$ எலக்ட்ரான்கள் உள்ளன. அனைத்தும் சம இழுப்புத் திசைவேகம் $v_d$ உடன் இயங்குகின்றன.
If the electrons move a distance $dx$ in a small time $dt$, | $dt$ நேரத்தில் எலக்ட்ரான்கள் நகரும் தொலைவு $dx$ எனில்,
= v_d = ⟨dx¦dt⟩ ⇒ dx = v_ddt #1
# Charge that flows in time dt | dt நேரத்தில் பாயும் மின்னூட்டம்
~ Count the electrons inside the small volume $A dx$. | $A dx$ என்ற சிறு பருமனில் உள்ள எலக்ட்ரான்களைக் கணக்கிடுக.
Number of electrons in the volume of length $dx$ = volume × $n$ | $dx$ நீளப் பருமனில் உள்ள எலக்ட்ரான்கள் = பருமன் × $n$
= Adx × n = (Av_ddt)n
Total charge in this volume, $dQ$ = charge × number of electrons | இப்பருமனில் மொத்த மின்னூட்டம் $dQ$ = மின்னூட்டம் × எலக்ட்ரான்களின் எண்ணிக்கை
= dQ = e(Av_ddt)n
= I = ⟨dQ¦dt⟩ ⇒ I = neAv_d #2
# Current density J | மின்னோட்ட அடர்த்தி J
Current density is the current per unit area of cross section. Its unit is A m⁻². | ஓரலகு குறுக்குவெட்டுப் பரப்பு வழியே பாயும் மின்னோட்டம் மின்னோட்ட அடர்த்தி. அலகு A m⁻².
= J = ⟨I¦A⟩ = ⟨ne~{A}v_d¦~{A}⟩
= J = nev_d #3
# Microscopic form of Ohm’s law | ஓம் விதியின் நுண் வடிவம்
~ $τ$ is the average time between two collisions. | $τ$ என்பது இரு மோதல்களுக்கு இடைப்பட்ட சராசரி நேரம்.
Drift velocity is $\v{v}_d$ = $-⟨eτ¦m⟩\v{E}$. Put this in (3): | இழுப்புத் திசைவேகம் $\v{v}_d$ = $-⟨eτ¦m⟩\v{E}$. இதை (3) இல் பிரதியிட,
= \v{J} = -⟨ne^2τ¦m⟩ \v{E}
By convention, $\v{J}$ is taken in the direction in which positive charge flows, that is, along $\v{E}$. So | மரபுப்படி, நேர் மின்னூட்டம் பாயும் திசையே (மின்புலத்தின் திசை) $\v{J}$ இன் திசை. எனவே
! \v{J} = σ\v{E}
= σ = ⟨ne^2τ¦m⟩
$σ$ is the conductivity. $\v{J}$ = $σ\v{E}$ is the microscopic form of Ohm’s law. | $σ$ என்பது மின்கடத்து எண். $\v{J}$ = $σ\v{E}$ என்பதே ஓம் விதியின் நுண் வடிவம்.`,
d:function(d,f){var y=230,i,j;
 d.a(1).r(70,y-70,430,140,'lk','M',0,0).l([70,y-70,500,y-70],'K',3).l([70,y+70,500,y+70],'K',3).path('M500,'+(y-70)+' a26,70 0 0 1 0,140','K',3).path('M70,'+(y-70)+' a26,70 0 0 0 0,140 a26,70 0 0 0 0,-140 Z','K',3,{f:'#d5dce6'});
 d.a(1,1).v(420,y+116,250,y+116,P,5).m(228,y+124,r`\v{E}`,P,28).a(1,1,.5).m(530,y+8,'A','K',28);
 d.a(1,3).path('M190,'+(y-70)+' a26,70 0 0 1 0,140 a26,70 0 0 1 0,-140 Z',O,2.6,{f:'rgba(245,181,46,.25)'}).path('M370,'+(y-70)+' a26,70 0 0 1 0,140 a26,70 0 0 1 0,-140 Z',O,2.6,{f:'rgba(245,181,46,.25)'}).dm(190,y-100,370,y-100,'dx = v_ddt','K',0,-14);
 d.a(2,1).z(3).r(190,y-70,180,140,'rgba(245,181,46,.28)');
 for(i=0;i<9;i++)for(j=0;j<3;j++){var X=80+((i*48+j*17+f.c*22*(d.p(1,2)>0?1:0))%410);d.a(1,2).q(X,y-42+j*42,'-',11)}
 d.a(1,2,.6).v(230,y-14,300,y-14,B,4.5).m(322,y-20,'v_d',B,26);
 d.a(3,1).chip(130,430,'J = I/A',G,140).a(4,3).v(420,y+156,250,y+156,G,5).m(228,y+164,r`\v{J}`,G,28);
 d.a(4,4).chip(440,430,'σ = ne^2τ/m',O,190)}});

FM.q('u02-q2',{t:['Ohm’s law, macroscopic form','ஓம் விதியின் பயன்பாட்டு வடிவம்'],q:['Obtain the macroscopic form of Ohm’s law from its microscopic form and discuss its limitation.','ஓம் விதியின் நுண்மாதிரி அமைப்பிலிருந்து ஓம் விதியின் பயன்பாட்டு வடிவத்தைப் பெறுக. அதன் வரம்புகளை விவாதி.'],c:{V:O,I:B,R:G},
s:r`# Start from J = σE | J = σE இலிருந்து தொடங்குதல்
~ The field $E$ is the same all along the wire. | கம்பி முழுவதும் மின்புலம் $E$ சீரானது.
A wire has length $l$ and area of cross section $A$. A potential difference $V$ is applied across it. | கம்பியின் நீளம் $l$, குறுக்குவெட்டுப் பரப்பு $A$. அதன் முனைகளுக்கிடையே $V$ மின்னழுத்த வேறுபாடு அளிக்கப்படுகிறது.
The field in the wire is uniform, so | கம்பியில் மின்புலம் சீரானது; எனவே
= V = El
= J = σE = σ⟨V¦l⟩ #1
# Bring in the current I | மின்னோட்டம் I ஐக் கொண்டுவருதல்
Since $J$ = $⟨I¦A⟩$, equation (1) becomes | $J$ = $⟨I¦A⟩$ என்பதால், சமன்பாடு (1)
= ⟨I¦A⟩ = σ⟨V¦l⟩
= V = I\p{⟨l¦σA⟩} #2
The quantity $⟨l¦σA⟩$ is the resistance $R$ of the wire. | $⟨l¦σA⟩$ என்பது கம்பியின் மின்தடை $R$ ஆகும்.
= R = ⟨l¦σA⟩
$R$ is directly proportional to the length and inversely proportional to the area of cross section. | $R$ ஆனது நீளத்துக்கு நேர்த்தகவிலும், குறுக்குவெட்டுப் பரப்புக்கு எதிர்த்தகவிலும் இருக்கும்.
! V = IR
This is the macroscopic form of Ohm’s law. | இதுவே ஓம் விதியின் பயன்பாட்டு வடிவம்.
# Ohmic materials | ஓம் விதிக்கு உட்படும் பொருள்கள்
~ Slope of this line = 1/$R$. | இக்கோட்டின் சாய்வு = 1/$R$.
The graph of $I$ against $V$ is a straight line. The slope gives 1/$R$. | $I$ – $V$ வரைபடம் நேர்க்கோடு. அதன் சாய்வு 1/$R$ ஐத் தரும்.
# Limitations | வரம்புகள்
~ This curve is for a device like a diode. | இந்த வளைகோடு டையோடு போன்ற கருவிக்கானது.
Ohm’s law holds only when the temperature is constant. | வெப்பநிலை மாறாமல் இருக்கும்போது மட்டுமே ஓம் விதி பொருந்தும்.
Some devices, like the diode, have a curved $I$ – $V$ graph. They do not obey Ohm’s law and are called non-ohmic. Their resistance is not constant. | டையோடு போன்ற சில கருவிகளின் $I$ – $V$ வரைபடம் வளைகோடாக இருக்கும். இவை ஓம் விதிக்கு உட்படாதவை. இவற்றின் மின்தடை மாறிலி அல்ல.`,
d:function(d,f){
 d.s(1,2,function(){var y=170;d.a(1).l([110,y,50,y,50,400,270,400],'K',3.4).l([470,y,530,y,530,400,310,400],'K',3.4).ce(290,400,180).m(290,446,'V',O,28).t(252,386,'+','K',22).t(328,386,'−','K',22);
  d.r(110,y-46,360,92,'lo',O,0).l([110,y-46,470,y-46],O,3).l([110,y+46,470,y+46],O,3).path('M470,'+(y-46)+' a18,46 0 0 1 0,92',O,3).path('M110,'+(y-46)+' a18,46 0 0 0 0,92 a18,46 0 0 0 0,-92 Z',O,3,{f:'#fff'}).path('M290,'+(y-46)+' a18,46 0 0 0 0,92 a18,46 0 0 0 0,-92 Z','M',2.4,{d:1}).m(322,y+10,'A','K',28).dm(110,y-76,470,y-76,'l','K');
  d.a(1,1,.8).fl([270,400,50,400,50,y,110,y],46,B).fl([110,y,470,y],46,B).fl([470,y,530,y,530,400,310,400],46,B).v(200,y+82,330,y+82,P,5).m(352,y+90,r`\v{E}`,P,28).a(2,1).v(380,y+82,460,y+82,B,5).m(482,y+90,'I',B,28);d.a(2,5).chip(290,310,'R = l / σA',G,170)});
 d.s(3,function(){d.a(3).ax(100,390,400,330,'V','I');d.a(3,1,0,1.6).l([100,390,440,130],B,5.5).a(3,1,1.6).l([230,291,380,291,380,176],'M',2.4,{d:1}).m(306,320,'ΔV',O,24).m(414,240,'ΔI',B,24).t(200,120,'slope = ΔI//ΔV = 1//R|சாய்வு = ΔI//ΔV = 1//R','K',21)});
 d.s(4,function(){d.a(4).ax(100,390,400,330,'V','I');d.a(4).l([100,390,440,130],'M',2.6,{d:1}).t(446,112,'ohmic|ஓம் விதிக்கு உட்படுவது','M',17,'end').a(4,2,0,1.8).cv(function(u){return u*u*u},0,1,function(u){return 100+u*330},function(v){return 390-v*300},R,5.5).a(4,2,1.6).t(290,330,'non-ohmic|ஓம் விதிக்கு உட்படாதது',R,19,'start')})}});

FM.q('u02-q3',{t:['Resistors in series and in parallel','தொடர், பக்க இணைப்புகளில் மின்தடையாக்கிகள்'],q:['Explain the equivalent resistance of a series and parallel resistor network.','மின்தடையாக்கிகள் தொடர் இணைப்பு மற்றும் பக்க இணைப்புகளில் இணைக்கப்படும்போது அதன் தொகுபயன் மின்தடை மதிப்புகளைத் தருவி.'],c:{'R_1':R,'R_2':B,'R_3':G,'V_1':R,'V_2':B,'V_3':G,'I_1':R,'I_2':B,'I_3':G},
s:r`# Resistors in series | தொடரிணைப்பில் மின்தடையாக்கிகள்
~ In series, the same current $I$ flows through every resistor. | தொடரிணைப்பில் எல்லா மின்தடையாக்கிகளிலும் ஒரே மின்னோட்டம் $I$ பாயும்.
$R_1$, $R_2$ and $R_3$ are connected end to end with a battery of voltage $V$. | $R_1$, $R_2$, $R_3$ ஆகியவை $V$ மின்னழுத்தமுள்ள மின்கலத்துடன் ஒன்றன்பின் ஒன்றாக இணைக்கப்பட்டுள்ளன.
The current $I$ is the same. The potential differences $V_1$, $V_2$ and $V_3$ are different. | மின்னோட்டம் $I$ சமம். மின்னழுத்த வேறுபாடுகள் $V_1$, $V_2$, $V_3$ வெவ்வேறானவை.
= V = V_1 + V_2 + V_3 #1
# Equivalent resistance in series | தொடரிணைப்பின் தொகுபயன் மின்தடை
By Ohm’s law, | ஓம் விதிப்படி,
= V = IR_1 + IR_2 + IR_3
= V = I(R_1 + R_2 + R_3) = IR_S
! R_S = R_1 + R_2 + R_3
$R_S$ is greater than each of the resistances. | $R_S$ இன் மதிப்பு ஒவ்வொரு தனி மின்தடையை விடவும் அதிகம்.
# Resistors in parallel | பக்க இணைப்பில் மின்தடையாக்கிகள்
~ In parallel, the same voltage $V$ is across every resistor. | பக்க இணைப்பில் எல்லா மின்தடையாக்கிகளுக்கும் $V$ சமம்.
Now they are connected across the same potential difference $V$. The current $I$ divides into three paths. | இப்போது அவை ஒரே மின்னழுத்த வேறுபாடு $V$ இன் குறுக்கே உள்ளன. மின்னோட்டம் $I$ மூன்று பாதைகளில் பிரிகிறது.
= I = I_1 + I_2 + I_3 #2
= I_1 = ⟨V¦R_1⟩ , I_2 = ⟨V¦R_2⟩ , I_3 = ⟨V¦R_3⟩
# Equivalent resistance in parallel | பக்க இணைப்பின் தொகுபயன் மின்தடை
Put these values in (2). | இம்மதிப்புகளை (2) இல் பிரதியிட,
= I = V\p{⟨1¦R_1⟩ + ⟨1¦R_2⟩ + ⟨1¦R_3⟩} = ⟨V¦R_P⟩
! ⟨1¦R_P⟩ = ⟨1¦R_1⟩ + ⟨1¦R_2⟩ + ⟨1¦R_3⟩
$R_P$ is less than each of the resistances. House appliances are connected in parallel, so that if one fails the others still work. | $R_P$ இன் மதிப்பு ஒவ்வொரு தனி மின்தடையை விடவும் குறைவு. வீட்டுச் சாதனங்கள் பக்க இணைப்பில் உள்ளதால், ஒன்று பழுதடைந்தாலும் மற்றவை செயல்படும்.`,
d:function(d,f){var c=[R,B,G],i;
 d.s(1,2,function(){d.a(1);var x=[70,210,350,490];for(i=0;i<3;i++){d.a(1,1,i*.5).zz(x[i]+4,150,x[i+1]-4,150,c[i]).m((x[i]+x[i+1])/2,112,'R_'+(i+1),c[i],28).a(1,2,.3).dm(x[i]+8,196,x[i+1]-8,196,'V_'+(i+1),c[i],0,30)}
  d.a(1).l([70,150,70,310,270,310],'K',3.2).l([490,150,510,150,510,310,310,310],'K',3.2).ce(290,310,180).m(290,358,'V',O,28).t(252,296,'+','K',22).t(330,296,'−','K',22);
  d.a(1,2).fl([270,310,70,310,70,150,510,150,510,310,310,310],50,B,{op:.9}).v(110,284,110,236,B,4.5).m(132,268,'I',B,26);d.a(2,4).zz(190,430,390,430,P).m(290,404,'R_S',P,28)});
 d.s(3,4,function(){d.a(3).l([480,84,480,80,80,80,80,320,480,320,480,316],'K',3.2).ce(80,200,-90).m(40,208,'V',O,28).t(104,176,'+','K',22).t(104,236,'−','K',22);
  for(i=0;i<3;i++){var x=220+i*130;d.a(3,1,i*.5).zz(x,84,x,316,c[i]).m(x+38,210,'R_'+(i+1),c[i],27).a(3,2).m(x+30,122,'I_'+(i+1),c[i],26).fl([x,80,x,320],[34,50,66][i],c[i])}
  d.a(3,2).fl([80,190,80,80,480,80],60,'K').m(150,62,'I','K',27);d.a(4,3).zz(190,430,390,430,P).m(290,404,'R_P',P,28)})}});

FM.q('u02-q4',{t:['Internal resistance of a cell','மின்கலத்தின் அக மின்தடை'],q:['Explain the determination of the internal resistance of a cell using voltmeter.','வோல்ட்மீட்டரைப் பயன்படுத்தி மின்கலத்தின் அக மின்தடையைக் காண்பதை விளக்குக.'],c:{V:O,I:B,R:G,r:R,ε:P},
s:r`# Open circuit | திறந்த சுற்று
~ The voltmeter takes almost no current. | வோல்ட்மீட்டர் மிகச் சிறிதளவு மின்னோட்டத்தையே எடுக்கும்.
First measure the emf. Connect a high resistance voltmeter across the cell, with no external resistance $R$. | முதலில் மின்னியக்கு விசையை அளக்க வேண்டும். புற மின்தடை $R$ இல்லாமல், உயர் மின்தடை வோல்ட்மீட்டரை மின்கலத்தின் குறுக்கே இணைக்கவும்.
The voltmeter draws very little current. So the circuit is taken as open and the reading gives the emf $ε$. | வோல்ட்மீட்டர் மிகக் குறைந்த மின்னோட்டத்தையே எடுப்பதால், இது திறந்த சுற்றாகக் கருதப்படும். அளவீடு மின்னியக்கு விசை $ε$ ஐத் தரும்.
# Closed circuit | மூடிய சுற்று
~ Now the reading is less than $ε$. | இப்போது அளவீடு $ε$ ஐ விடக் குறைவு.
Now connect an external resistance $R$. A current $I$ flows in the circuit. The potential difference across $R$ is | இப்போது புற மின்தடை $R$ ஐ இணைக்கவும். சுற்றில் $I$ மின்னோட்டம் பாயும். $R$ இன் குறுக்கே மின்னழுத்த வேறுபாடு
= V = IR #1
Because of the internal resistance $r$, there is a drop $Ir$ inside the cell. So $V$ is less than $ε$. | அக மின்தடை $r$ காரணமாக, மின்கலத்தின் உள்ளே $Ir$ மின்னழுத்த இறக்கம் ஏற்படும். எனவே $V$ ஆனது $ε$ ஐ விடக் குறைவு.
= V = ε - Ir ⇒ Ir = ε - V #2
# Find r | r ஐக் காணல்
Divide (2) by (1). | (2) ஐ (1) ஆல் வகுக்க,
= ⟨~{I}r¦~{I}R⟩ = ⟨ε - V¦V⟩
! r = \b{⟨ε - V¦V⟩}R
Since $ε$, $V$ and $R$ are known, the internal resistance $r$ can be found. | $ε$, $V$, $R$ தெரியும் என்பதால் அக மின்தடை $r$ ஐக் கணக்கிடலாம்.`,
d:function(d,f){var on=f.i>0,y=110,deg=on?58-26*d.p(2,1,.8):58*d.p(1,2,0,1)-0;
 d.a(1).r(170,y-52,240,96,'lo',O,2.4,8).l([170,y,70,y,70,on?400:300,on?190:260,on?400:300],'K',3.2).l([410,y,510,y,510,on?400:300,on?390:320,on?400:300],'K',3.2).l([170,y,226,y],'K',3.2).l([240,y,290,y],'K',3.2).ce(233,y,180).m(233,y-32,'ε',P,28).t(204,y-12,'+','K',20).t(262,y-12,'−','K',20).zz(290,y,410,y,R).m(350,y-22,'r',R,28);
 var vy=on?280:300;if(!on)d.l([260,300,320,300],'K',3.2);
 d.a(2,1);if(on)d.zz(190,400,390,400,G).m(290,446,'R',G,28).l([150,400,150,vy,430,vy,430,400],'K',3.2);
 d.a(1,1);d.x('<g transform="translate(290 '+vy+')"><circle r="46" fill="#fff" stroke="#c2620a" stroke-width="3.6"/><path d="M-30,-10 A34,34 0 0 1 30,-10" fill="none" stroke="#6b7a90" stroke-width="2.4"/><g transform="translate(0 14) rotate('+(deg-46)+')"><path d="M0,0 V-34" stroke="#c2261b" stroke-width="3.4" stroke-linecap="round"/></g><circle cy="14" r="4" fill="#14233b"/></g>').m(290,vy+38,'V',O,24);
 if(!on)d.a(1,2).t(290,400,'reading = ε|அளவீடு = ε',P,24);
 if(on){d.a(2,1).fl([226,y,70,y,70,400,190,400],46,B).fl([390,400,510,400,510,y,410,y],46,B).v(46,200,46,270,B,5).m(30,244,'I',B,27).a(2,4).t(290,206,'reading V < ε|அளவீடு V < ε',O,22)}}});

FM.q('u02-q5',{t:['Kirchhoff’s rules','கிர்க்காஃப் விதிகள்'],q:['State and explain Kirchhoff’s rules.','கிர்க்காஃப் விதிகளைக் கூறி விளக்குக.'],c:{'I_1':B,'I_2':B,'I_3':R,'I_4':R,'I_5':R},
s:r`# First rule: current rule | முதல் விதி: மின்னோட்ட விதி (சந்தி விதி)
~ What comes in must go out. | உள்ளே வருவது வெளியே செல்ல வேண்டும்.
The algebraic sum of the currents at any junction of a circuit is zero. | எந்தவொரு சந்தியிலும் சந்திக்கின்ற மின்னோட்டங்களின் குறியியல் கூட்டுத்தொகை சுழி ஆகும்.
It is a statement of conservation of electric charge. Charge does not collect at a junction. | இது மின்னூட்ட மாறா விதியின் கூற்று. சந்தியில் மின்துகள்கள் தேங்குவதில்லை.
# Apply it at junction A | A சந்திக்குப் பயன்படுத்தல்
~ Coming in: **+** \u2003 Going out: **−** | உள்வரும் மின்னோட்டம்: **+** \u2003 வெளியேறும் மின்னோட்டம்: **−**
Current entering the junction is positive. Current leaving the junction is negative. | சந்தியை நோக்கி வரும் மின்னோட்டம் நேர்க்குறி. சந்தியை விட்டு வெளியேறும் மின்னோட்டம் எதிர்க்குறி.
= I_1 + I_2 - I_3 - I_4 - I_5 = 0
! I_1 + I_2 = I_3 + I_4 + I_5
# Second rule: voltage rule | இரண்டாம் விதி: மின்னழுத்த வேறுபாட்டு விதி (சுற்று விதி)
~ Rise in the cell = total fall in the resistors. | மின்கலத்தில் ஏற்றம் = மின்தடைகளில் மொத்த இறக்கம்.
In a closed circuit, the algebraic sum of the products of current and resistance of each part is equal to the total emf in that circuit. | எந்தவொரு மூடிய சுற்றிலும், ஒவ்வொரு பகுதியின் மின்னோட்டம், மின்தடை ஆகியவற்றின் பெருக்கற்பலன்களின் குறியியல் கூட்டுத்தொகை, அச்சுற்றின் மின்னியக்கு விசைகளின் குறியியல் கூட்டுத்தொகைக்குச் சமம்.
It follows from the law of conservation of energy. Energy supplied by the cells = energy taken by the resistors. | இது ஆற்றல் மாறா விதியின் அடிப்படையில் அமைகிறது. மின்கலங்கள் தரும் ஆற்றல் = மின்தடையாக்கிகள் பெறும் ஆற்றல்.
= IR_1 + IR_2 = ε
# Sign rules | குறியீட்டு மரபுகள்
~ We go from left to right in each picture. | ஒவ்வொரு படத்திலும் இடமிருந்து வலமாகச் செல்கிறோம்.
Going along the current, $IR$ is positive. Going against the current, $IR$ is negative. | மின்னோட்டத்தின் திசையில் சென்றால் $IR$ நேர்க்குறி. எதிர்த்திசையில் சென்றால் $IR$ எதிர்க்குறி.
Going from the negative to the positive terminal, the emf is positive. From positive to negative, it is negative. | எதிர்முனையிலிருந்து நேர்முனைக்குச் சென்றால் மின்னியக்கு விசை நேர்க்குறி. நேர்முனையிலிருந்து எதிர்முனைக்குச் சென்றால் எதிர்க்குறி.`.replace(/\\u2003/g,'\u2003'),
d:function(d,f){
 d.s(1,2,function(){var c=[290,230],L=[['I_1',60,80,1,3],['I_2',520,70,1,2],['I_3',550,180,0,1.4],['I_4',470,430,0,1.8],['I_5',70,400,0,1.8]];L.forEach(function(q,i){var x=q[1],y=q[2],a=q[3],col=a?B:R,dx=x-c[0],dy=y-c[1],n=Math.hypot(dx,dy),mx=c[0]+dx*.55,my=c[1]+dy*.55;d.a(1,1,i*.3).l([c[0],c[1],x,y],'K',3);d.a(1,1,1.4).fl(a?[x,y,c[0],c[1]]:[c[0],c[1],x,y],q[4]*22,col).hd(mx,my,Math.atan2(a?-dy:dy,a?-dx:dx)*180/Math.PI,col,17).m(c[0]+dx*.62-dy/n*30,c[1]+dy*.62+dx/n*30+8,q[0],col,28);
   if(f.i===1)d.a(2,1,a?.2:1.6).c(x-dx/n*8,y-dy/n*8,15,col).t(x-dx/n*8,y-dy/n*8+8,a?'+':'−','W',24)});d.a(1).c(c[0],c[1],9,'K').m(c[0]-4,c[1]-24,'A','K',30)});
 d.s(3,function(){d.a(3).l([90,120,90,370,260,370],'K',3.2).l([320,370,490,370,490,120],'K',3.2).zz(90,120,290,120,R).zz(290,120,490,120,G).ce(290,370,180).l([260,370,282,370],'K',3.2).l([298,370,320,370],'K',3.2).m(190,84,'R_1',R,28).m(390,84,'R_2',G,28).m(290,424,'ε',P,30).t(254,354,'+','K',22).t(326,354,'−','K',22);
  d.a(3,1,.6).fl([282,370,90,370,90,120,490,120,490,370,298,370],56,B).m(64,250,'I',B,28);d.a(3,3).m(190,166,'IR_1',R,26).m(390,166,'IR_2',G,26).arc(290,245,62,-60,200,O,4.5).hd(290+62*Math.cos(-60*Math.PI/180),245-62*Math.sin(-60*Math.PI/180),150,O,16)});
 d.s(4,function(){[[90,1,'+ IR',G,'r'],[190,0,'− IR',R,'r'],[290,1,'+ ε',G,'c'],[390,0,'− ε',R,'c']].forEach(function(q,i){var y=q[0];d.a(4,i<2?1:2,(i%2)*1.2).c(70,y,6,'K').c(420,y,6,'K').m(70,y-18,'a','K',24).m(420,y-18,'b','K',24).v(130,y+34,360,y+34,O,4);if(q[4]==='r'){d.zz(76,y,414,y,'K');if(q[1])d.hd(140,y,0,B,14);else d.hd(140,y,180,B,14);d.m(140,y-16,'I',B,24)}else{d.l([76,y,414,y],'K',3).ce(245,y,q[1]?0:180).t(q[1]?276:214,y-12,'+','K',22).t(q[1]?214:276,y-12,'−','K',22)}d.m(500,y+10,q[2],q[3],30)})})}});

FM.q('u02-q7',{t:['Metre bridge','மீட்டர் சமனச்சுற்று'],q:['Explain the determination of unknown resistance using meter bridge.','மீட்டர் சமனச்சுற்றைப் பயன்படுத்தித் தெரியாத மின்தடையைக் காண்பதை விளக்குக.'],c:{P:R,Q:B,'l_1':R,'l_2':B},
s:r`# Construction | அமைப்பு
~ It is another form of Wheatstone’s bridge. | இது வீட்ஸ்டோன் சமனச்சுற்றின் மற்றொரு வடிவம்.
A uniform manganin wire AB of length 1 m is stretched along a metre scale on a wooden board, between two copper strips C and D. | 1 மீட்டர் நீளமுள்ள AB என்ற சீரான மாங்கனின் கம்பி, மரப்பலகையில் மீட்டர் அளவுகோலுக்கு இணையாக C, D என்ற தாமிரப் பட்டைகளுக்கு இடையே நீட்டப்பட்டுள்ளது.
Another copper strip E leaves two gaps $G_1$ and $G_2$. | E என்ற மற்றொரு தாமிரப் பட்டை $G_1$, $G_2$ என்ற இரு இடைவெளிகளை உருவாக்குகிறது.
The unknown resistance $P$ is in gap $G_1$. The standard resistance $Q$ is in gap $G_2$. | தெரியாத மின்தடை $P$ இடைவெளி $G_1$ இலும், தெரிந்த மின்தடை $Q$ இடைவெளி $G_2$ இலும் இணைக்கப்படும்.
A jockey is connected to E through a galvanometer G and a high resistance HR. A Leclanché cell and a key K are connected across the wire. | தொடுசாவி, கால்வனா மீட்டர் (G), உயர் மின்தடை (HR) வழியே E உடன் இணைக்கப்படும். கம்பியின் குறுக்கே லெக்லாஞ்சி மின்கலமும் சாவி K உம் இணைக்கப்படும்.
# Find the balancing point | சமன்செய் புள்ளியைக் காணல்
~ Watch the needle as the jockey moves. | தொடுசாவி நகரும்போது முள்ளைக் கவனிக்க.
The jockey is moved on the wire until the galvanometer shows zero deflection. This point is J. | கால்வனா மீட்டர் சுழி விலக்கம் காட்டும் வரை தொடுசாவி கம்பியின் மீது நகர்த்தப்படுகிறது. அப்புள்ளி J ஆகும்.
AJ and JB take the place of $R$ and $S$ of the Wheatstone’s bridge. | AJ, JB ஆகியவை வீட்ஸ்டோன் சமனச்சுற்றின் $R$, $S$ மின்தடைகளுக்குப் பதிலாக அமைகின்றன.
= ⟨P¦Q⟩ = ⟨R¦S⟩ = ⟨r.AJ¦r.JB⟩
$r$ is the resistance per unit length of the wire. | $r$ என்பது கம்பியின் ஓரலகு நீளத்துக்கான மின்தடை.
# Value of P | P இன் மதிப்பு
= ⟨P¦Q⟩ = ⟨AJ¦JB⟩ = ⟨l_1¦l_2⟩
! P = Q⟨l_1¦l_2⟩
The contact at the ends of the wire gives a small error, called end resistance. To remove it, $P$ and $Q$ are interchanged and the average value of $P$ is taken. | கம்பியின் முனைகளில் ஏற்படும் சிறு பிழை முனை மின்தடை எனப்படும். இதை நீக்க, $P$, $Q$ ஐ இடமாற்றி மீண்டும் சோதனை செய்து $P$ இன் சராசரி மதிப்பு காணப்படும்.
# Specific resistance | தன் மின்தடை
~ $a$ is the radius and $l$ is the length of the coil wire. | $a$ என்பது கம்பியின் ஆரம்; $l$ அதன் நீளம்.
Measure the radius $a$ and the length $l$ of the wire of $P$. Then | $P$ கம்பியின் ஆரம் $a$, நீளம் $l$ ஆகியவற்றை அளந்து,
! ρ = P⟨πa^2¦l⟩`,
d:function(d,f){var sw=f.i===0?0:f.i===1?d.p(2,1,.2,3.4):1,tj=f.i===0?300:sw<1?160+260*sw-(sw>.72?(sw-.72)/.28*70:0):350,J=350,dev=(tj-J)/J*150,yb=250;
 dev=Math.max(-48,Math.min(48,dev));
 d.a(1,1).r(40,100,22,yb-88,'#d9a066','#8a5a2b',2).r(40,100,96,22,'#d9a066','#8a5a2b',2).r(518,100,22,yb-88,'#d9a066','#8a5a2b',2).r(444,100,96,22,'#d9a066','#8a5a2b',2).l([51,yb,529,yb],'#7a5230',5).c(51,yb,6,'K').c(529,yb,6,'K').m(26,yb+4,'A','K',25).m(556,yb+4,'B','K',25).m(24,104,'C','K',25).m(557,104,'D','K',25);
 d.a(1,1,.8).r(51,yb+44,478,26,'ly','M',2);for(var i=0;i<=20;i++)d.l([51+i*23.9,yb+44,51+i*23.9,yb+(i%5?52:58)],'M',1.6);
 d.a(1,2).r(214,100,152,22,'#d9a066','#8a5a2b',2).m(290,92,'E','K',25).m(175,132,'G_1','M',21).m(405,132,'G_2','M',21);
 d.a(1,3).l([110,100,110,62,120,62],'K',3).l([230,62,240,62,240,100],'K',3).zz(116,62,234,62,R).m(175,38,'P',R,29).l([340,100,340,62,350,62],'K',3).l([460,62,470,62,470,100],'K',3).zz(346,62,464,62,B).m(405,38,'Q',B,29);
 d.a(1,4).l([290,122,290,144],'K',3).gal(290,172,29,dev*(f.i>0?1:0)).l([319,172,352,172],'K',3).bx(378,172,'HR',52,28).l([404,172,424,172,424,208,tj,208,tj,yb-36],'K',2.6);
 d.v(tj,yb-40,tj,yb-3,G,5,{full:1});if(f.i>0)d.a(2,1,3.2).m(tj+20,yb-16,'J',G,26).c(tj,yb,6,'G');
 d.a(1,4,.6).l([51,yb+6,20,yb+6+10,20,440,190,440],'K',3).l([529,yb+6,562,yb+16,562,440,390,440],'K',3).l([190,440,390,440],'K',3).ce(220,440,180).m(220,406,'ε',P,26).key(360,440).m(360,412,'K','K',24);
 d.a(3,1).dm(51,yb+22,J,yb+22,'l_1',R,0,8).dm(J,yb+22,529,yb+22,'l_2',B,0,8);
 d.a(1,1).t(290,yb+100,'metre scale|மீட்டர் அளவுகோல்','M',18)}});

FM.q('u02-q8',{t:['Comparing two emfs with a potentiometer','மின்னழுத்தமானி: இரு மின்னியக்கு விசைகளை ஒப்பிடுதல்'],q:['How the emf of two cells are compared using potentiometer?','மின்னழுத்தமானியைப் பயன்படுத்தி இரு மின்கலங்களின் மின்னியக்கு விசைகள் எவ்வாறு ஒப்பிடப்படுகின்றன?'],c:{'ε_1':R,'ε_2':B,'l_1':R,'l_2':B},
s:r`# Primary circuit | முதன்மைச் சுற்று
~ A steady current $I$ flows through the wire CD. | CD கம்பியில் சீரான மின்னோட்டம் $I$ பாய்கிறது.
The potentiometer wire CD is connected to a battery Bt, a key K and a rheostat Rh in series. | மின்னழுத்தமானிக் கம்பி CD, மின்கலத் தொகுப்பு Bt, சாவி K, மின்தடை மாற்றி Rh ஆகியவை தொடரிணைப்பில் உள்ளன.
# Secondary circuit | துணைச் சுற்று
~ DPDT is a switch that connects one cell at a time. | DPDT என்பது ஒரு நேரத்தில் ஒரு மின்கலத்தை இணைக்கும் சாவி.
The end C is joined to the middle terminal M of the DPDT switch. The other terminal N is joined to the jockey through a galvanometer G and a high resistance HR. | C முனை, DPDT சாவியின் நடுமுனை M உடன் இணைக்கப்படும். மற்ற முனை N, கால்வனா மீட்டர் G, உயர் மின்தடை HR வழியே தொடுசாவியுடன் இணைக்கப்படும்.
The two cells $ε_1$ and $ε_2$ are connected to $M_1$, $N_1$ and $M_2$, $N_2$. The positive terminals of Bt, $ε_1$ and $ε_2$ are all joined to the side of C. | $ε_1$, $ε_2$ மின்கலங்கள் முறையே $M_1$, $N_1$ மற்றும் $M_2$, $N_2$ முனைகளில் இணைக்கப்படும். Bt, $ε_1$, $ε_2$ ஆகியவற்றின் நேர்முனைகள் C இன் பக்கமே இருக்க வேண்டும்.
# Balance the first cell | முதல் மின்கலத்தைச் சமன் செய்தல்
~ No deflection means the drop across CJ equals the emf. | விலக்கம் இல்லை எனில் CJ இன் மின்னழுத்த இறக்கம் = மின்னியக்கு விசை.
Press the switch towards $M_1$, $N_1$. Move the jockey until the galvanometer shows zero. Measure the balancing length $l_1$. | சாவியை $M_1$, $N_1$ பக்கம் அழுத்துக. கால்வனா மீட்டர் சுழி காட்டும் வரை தொடுசாவியை நகர்த்தி, சமன்செய் நீளம் $l_1$ ஐ அளக்கவும்.
= ε_1 = Irl_1 #1
$r$ is the resistance per unit length of the wire. | $r$ என்பது கம்பியின் ஓரலகு நீளத்துக்கான மின்தடை.
# Balance the second cell | இரண்டாம் மின்கலத்தைச் சமன் செய்தல்
Now press the switch towards $M_2$, $N_2$ and find the balancing length $l_2$. | இப்போது சாவியை $M_2$, $N_2$ பக்கம் அழுத்தி, சமன்செய் நீளம் $l_2$ ஐக் காண்க.
= ε_2 = Irl_2 #2
# Compare | ஒப்பிடுதல்
Divide (1) by (2). | (1) ஐ (2) ஆல் வகுக்க,
= ⟨ε_1¦ε_2⟩ = ⟨~{Ir}l_1¦~{Ir}l_2⟩
! ⟨ε_1¦ε_2⟩ = ⟨l_1¦l_2⟩
By changing the current with the rheostat, the readings can be repeated. The ratio stays the same. | மின்தடை மாற்றி மூலம் மின்னோட்டத்தை மாற்றி மீண்டும் அளவீடுகள் எடுக்கலாம். தகவு மாறாது.`,
d:function(d,f){var yw=170,L1=330,L2=430,sel=f.i<3?1:2,J=f.i<2?380:f.i===2?200+(L1-200)*d.p(3,1,.6,2):f.i===3?L1+(L2-L1)*d.p(4,1,.6,2):L2,tgt=f.i===3?L2:f.i===2?L1:J,dev=f.i<2?0:Math.max(-45,Math.min(45,(J-tgt)*.6));
 d.a(1).l([60,yw,60,60,160,60],'K',3.2).l([160,60,360,60],'K',3.2).l([480,60,520,60,520,yw],'K',3.2).l([60,yw,520,yw],'#7a5230',5.5).c(60,yw,6,'K').c(520,yw,6,'K').m(36,yw+8,'C','K',26).m(545,yw+8,'D','K',26).ce(180,60,180).m(180,28,'Bt','K',24).t(150,46,'+','K',20).key(300,60).m(300,34,'K','K',24).zz(360,60,480,60,O).m(420,32,'Rh',O,24);
 d.a(1,1,1).fl([172,60,60,60,60,yw,520,yw,520,60,188,60],44,B,{op:.75});
 var ym=330;
 d.a(2,1).l([60,yw,60,ym,190,ym],'K',3).c(190,ym,6,'K').m(168,ym-14,'M','K',22).c(330,ym,6,'K').m(352,ym-14,'N','K',22).l([330,ym,392,ym],'K',3).gal(420,ym,27,dev).l([447,ym,466,ym],'K',3).bx(490,ym,'HR',48,28).path('M514,'+ym+' q30,-6 24,-50 Q520,'+(yw+60)+' '+J+','+(yw+44),'K',2.6);
 d.v(J,yw+46,J,yw+4,G,5,{full:1}).m(J+20,yw+34,'J',G,25);
 d.a(2,2);[[1,ym-62,R],[2,ym+62,B]].forEach(function(q){var on=f.i>1&&f.i<4&&sel===q[0]||f.i===4;d.c(190,q[1],6,q[2]).c(330,q[1],6,q[2]).m(158,q[1]+8,'M_'+q[0],q[2],21).m(364,q[1]+8,'N_'+q[0],q[2],21);var yy=q[0]===1?q[1]-34:q[1]+34;d.l([190,q[1],190,yy,330,yy,330,q[1]],q[2],3).ce(260,yy,180).m(260,q[0]===1?yy+50:yy-28,'ε_'+q[0],q[2],27).t(234,yy+(q[0]===1?-10:28),'+','K',18)});
 if(f.i>1)d.a(sel===1?3:4,1).l([190,ym,190,sel===1?ym-62:ym+62],sel===1?R:B,6).l([330,ym,330,sel===1?ym-62:ym+62],sel===1?R:B,6);
 d.a(3,2).dm(60,yw-26,L1,yw-26,'l_1',R,0,-8).a(4,2).dm(60,yw-54,L2,yw-54,'l_2',B,60,-6)}});
})();
