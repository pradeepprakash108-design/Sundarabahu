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
