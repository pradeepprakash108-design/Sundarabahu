from lib import *
from math import *
add('title',mm('Magnetism and Current'),True)
add('subt',mm('Two old friends who did not know they were one family'),True)
P('For two thousand years people played with magnets, and for a hundred years they played with electric currents. Nobody thought the two were related. Then one day in 1820, during a lecture, a compass needle moved near a wire, and physics was never the same again. Four small scenes to begin with.')
T('The needle that knows the way')
P('Turn your body anywhere on the terrace and look at a compass. The needle quietly comes back to the same direction. **Something** all around us is turning it.')
T('The fridge door')
P('It closes with a soft pull, though there is no lock. A thin strip of magnet hides inside the rubber.')
T('The ceiling fan')
P('No engine, no fuel, only a coil and a current, and yet it turns for years. A current near a magnet feels a push.')
T('The scan in the hospital')
P('The patient lies inside a big ring. No cut, no pain, and the doctor sees inside the body. The ring is a huge coil with a very strong magnetic field.')

# 1
H('The magnet under our feet')
P('Hang a bar magnet by a thread. It settles nearly north–south, every time. It behaves as if there were a giant magnet inside the Earth, with its **south** pole near our geographic north. (That is why the north pole of a needle is pulled there.)')
SEE('Who uses it?',['Sailors, trekkers and the map in your phone.','Migrating birds. Some birds sense the field with a protein in their eyes.','Archaeologists: buried brick walls at Keezhadi were traced by the tiny changes they make in the Earth’s field.'])
M('Three names, three symbols: D, I and B_H.')
L(['The study of the Earth’s magnetic field is **geomagnetism** or terrestrial magnetism.','**Geographic meridian:** the vertical plane through the geographic axis. **Magnetic meridian:** the vertical plane through the magnetic axis.','**Declination (D):** the angle between the magnetic meridian and the geographic meridian at a place. It is small in India; at Chennai it is −1° 16′ (towards the west).','**Dip or inclination (I):** the angle made by the Earth’s total magnetic field with the horizontal, in the magnetic meridian. At Chennai it is 14° 28′.','**Horizontal component (B_H):** the part of the Earth’s field along the horizontal in the magnetic meridian.','D, I and B_H are the **magnetic elements** of a place.'])
s=ln(26,40,26,4,INK,.5)+head(26,4,-pi/2,INK)+ln(26,40,15,6,RED,.5)+head(15,6,-pi/2-.32,RED)+tx(26,2,'geographic north',a='start',z=3.7)+tx(12,3,'magnetic',RED,'end',3.7)+pt('M26,24 A16,16 0 0 0 21,24.8',INK,.35)+tx(23,20,'D')
s+=ar(80,12,140,12,GRN,.7)+ar(80,12,116,38,RED,.8)+ar(80,12,80,38,BLU,.7)+ln(80,38,116,38,INK,.25,'1.2 1.2')+ln(116,12,116,38,INK,.25,'1.2 1.2')+pt('M94,12 A14,14 0 0 1 91.4,20.2',INK,.35)+tx(98,19,'I')+tx(143,10,'horizontal',GRN,z=3.7)+tx(108,9,'B_H',GRN)+tx(122,40,'B_E',RED)+tx(74,30,'B_V',BLU)
FIG(s,158,44,'Left: declination, seen from above. Right: dip, seen from the side')
D('Splitting the Earth’s field',[('Along the horizontal and along the vertical:','B_H = B_E cos I       B_V = B_E sin I'),('Divide one by the other, then square and add:','tan I = ⟨B_V¦B_H⟩       B_E = √{B_H^{2} + B_V^{2}}')])
BOX('tan I = ⟨B_V¦B_H⟩')
TAB([['Place','Dip I','B_H','B_V'],['magnetic equator','0°','B_E (greatest)','0'],['magnetic poles','90°','0','B_E (greatest)']])
E('At a place the horizontal and vertical components are 0.15 G and 0.26 G. Find the dip and the total field. (1 G = 10^{-4} T)','B_H = 0.15 G, B_V = 0.26 G','tan I = ⟨B_V¦B_H⟩,   B = √{B_H^{2} + B_V^{2}}',['tan I = ⟨0.26¦0.15⟩ = 1.732','B = √{0.15^2 + 0.26^2}'],'I = 60°,  B = 0.3 G','Which way does the needle dip?')
MC('At a place the vertical component of the Earth’s field equals the horizontal component. The dip there is',['30°','45°','60°','90°'],1,'tan I = ⟨B_V¦B_H⟩ = 1, so I = 45°.')
P('**Why is the Earth a magnet?** Gilbert, in 1600, imagined a giant bar magnet inside. But the inside is far too hot for that. Many ideas have been proposed since, and no single one yet explains everything.')
Q('Let us think a little further',[('What are the dancing coloured lights near the poles?','Charged particles from the Sun are led by the Earth’s field towards the poles. They hit the gases high in the air, and the gases glow. The lights are called **aurora borealis** in the north and **aurora australis** in the south.')])
R('Your turn',[('At a place B_E = 0.4 G and the dip is 30°. Find B_H and B_V.','0.346 G and 0.2 G'),
('Where on the Earth is a compass needle useless for finding directions?','At the magnetic poles, as B_H = 0')])

# 2
P('The Earth is far too big for our laboratory. A bar magnet will do. Let us ask it a few questions.')
H('Getting to know a bar magnet')
P('Dip a bar magnet into iron filings. They crowd at the two ends, like people at the two doors of a bus. Those ends are the **poles**.')
_m,_h=flines([(60,24,1),(100,24,-1)],[(0,14,.22,1),(1,14,pi-.22,-1)],(24,-3,136,52),arrow=.5)
FIG('<g transform="translate(160,0) scale(-1,1)">'+_m+'</g>'+mg(56,20,48)+ar(72,24,88,24,GRN,.6),158,50,'Outside: from N to S. Inside: from S to N. The loops are closed')
L(['Hung freely, it always settles north–south.','Like poles repel, unlike poles attract. The pull is strongest near the ends.','Break it, and each piece becomes a full magnet with both poles. A single pole (monopole) does not exist.','Both poles have equal strength.','The poles lie slightly inside the ends. **Magnetic length = ⟨5¦6⟩ × geometrical length.**'])
L(['**Pole strength** q_m tells how strong a pole is. Unit: A m or N T^{-1}. It depends on the material, the area of the face and how well it is magnetised.','**Magnetic dipole moment** \\v{p}_m is the product of the pole strength and the magnetic length. It is a vector from **S to N**. Unit: **A m^2**.','**Magnetic field** \\v{B} at a point is the force on a unit pole strength kept there. Unit: N A^{-1} m^{-1}, called **tesla (T)**.'])
BOX('p_m = q_m × 2l       \\v{B} = ⟨\\v{F}¦q_m⟩')
E('A bar magnet is 12 cm long. Find its magnetic length and mark its poles.','geometrical length = 12 cm','magnetic length = ⟨5¦6⟩ × geometrical length','⟨5¦6⟩ × 12','10 cm. Each pole is 1 cm inside its end','Where exactly are the poles?')
s=mg(12,4,56,9)+ln(12,8.5,68,8.5,'#d08a1e',.6,'1.6 1.2')+tx(40,20,'cut along the length',z=3.7)+mg(12,25,56,4.5,1,0)+mg(12,32,56,4.5,1,0)+tx(40,43,'half the pole strength, same length',z=3.7)
s+=mg(92,4,56,9)+ln(120,2,120,15,'#d08a1e',.6,'1.6 1.2')+tx(120,20,'cut across the length',z=3.7)+mg(90,26,27,9)+mg(123,26,27,9)+tx(120,43,'same pole strength, half the length',z=3.7)
E('A magnet of moment p_m is cut into two equal pieces (a) along its length, (b) across its length. Find the moment of each piece.','p_m = q_m × 2l','p_m′ = new pole strength × new length',['(a) p_m′ = ⟨q_m¦2⟩ × 2l','(b) p_m′ = q_m × l'],'⟨p_m¦2⟩ in both cases, but for different reasons')
FIG(s,158,46,'Two ways of cutting')
E('A magnet of moment p_m is cut along its axis into two, and each piece is again cut along the axis into two. Find the moment of each of the four pieces.','','each cut along the axis halves the pole strength','p_m′ = ⟨q_m¦4⟩ × 2l','⟨p_m¦4⟩')
s=pt('M22,18 A44,44 0 0 1 66,18',RED,3)+pt('M22,18 A44,44 0 0 1 66,18','#f3a59b',2.2)+ln(22,19,44,56,INK,.3,'1.2 1.2')+ln(66,19,44,56,INK,.3,'1.2 1.2')+ln(22,18,66,18,BLU,.5)+tx(44,23.5,'chord',BLU,z=3.7)+tx(30,40,'r')+tx(58,40,'r')+tx(44,46,'60°')
MC('A thin bar magnet of length l and moment p_m is bent into an arc that makes 60° at its centre. The new moment is',['p_m','⟨3¦π⟩ p_m','⟨2¦π⟩ p_m','⟨p_m¦2⟩'],1,'The moment uses the **straight** distance between the poles. Arc: l = r × ⟨π¦3⟩, so r = ⟨3l¦π⟩. For 60°, the chord equals r. So the new moment = q_m ⟨3l¦π⟩ = ⟨3¦π⟩ p_m.')
FIG(s,88,60,'The poles come closer, so the moment becomes smaller')
T('Counting magnetic lines')
L(['Magnetic field lines are **closed curves**: N to S outside, S to N inside.','The tangent at a point gives the direction of \\v{B}. Crowded lines mean a strong field. Two lines never cross.','**Magnetic flux** Φ_B is the number of magnetic field lines crossing an area normally. It is a scalar. Unit: **weber (Wb)**; 1 Wb = 10^8 maxwell.','**Flux density** is the flux through unit area kept normal to the lines. Unit: Wb m^{-2} = tesla.','**Uniform field:** same size and direction everywhere, like the Earth’s field inside your school. **Non-uniform:** like that around a bar magnet.'])
BOX('Φ_B = \\v{B} · \\v{A} = BA cos θ',True)
S('θ is the angle between \\v{B} and the **normal** to the area. Greatest at θ = 0°, zero at θ = 90°. Dimension: [ML^2T^{−2}A^{−1}].')
E('A bar magnet lies fully inside a closed surface. Find the magnetic flux coming out of the surface.','','flux through a closed surface = ∮ \\v{B} · d\\v{A}','every line that goes out comes back in, because no single pole exists','zero, always:  ∮ \\v{B} · d\\v{A} = 0')
R('Pick up your pen',[('A magnet of moment 6 A m^2 has a magnetic length of 10 cm. Find the pole strength.','60 A m'),
('A coil of area 0.02 m^2 is in a field of 0.5 T. The field makes 60° with the normal. Find the flux.','0.5 × 0.02 × 0.5 = 5 × 10^{-3} Wb')])

# 3
P('Bring two magnets near each other and you feel the push in your fingers. How strong is it? The answer will look very familiar.')
H('The same old law in a new dress')
P('Two charges, two masses, two poles: nature seems to like one pattern. When the distance doubles, the force becomes one fourth.')
L(['**Coulomb’s law of magnetism:** the force of attraction or repulsion between two magnetic poles is directly proportional to the product of their pole strengths and inversely proportional to the square of the distance between them.'])
BOX('F = ⟨μ_0¦4π⟩ ⟨q_{mA} q_{mB}¦r^2⟩',True)
S('⟨μ_0¦4π⟩ = 10^{-7} H m^{-1}, and μ_0 = 4π × 10^{-7} H m^{-1} is the permeability of free space.')
E('Two equal poles 10 cm apart in air repel with 9 × 10^{-3} N. Find the pole strength.','F = 9 × 10^{-3} N, r = 0.1 m','F = ⟨μ_0¦4π⟩ ⟨q_m^{2}¦r^2⟩','q_m^{2} = ⟨9 × 10^{-3} × (0.1)^2¦10^{-7}⟩ = 900','q_m = 30 N T^{-1} (30 A m)','Weighing a push')
T('The field on the axis of a magnet')
P('Take a point C on the axis, at distance r from the centre O, on the north side. We imagine a unit north pole there.',True)
FIG(mg(16,8,48)+dot(40,12)+tx(40,6,'O')+ln(64,12,122,12,INK,.3,'1.2 1.2')+dot(122,12)+tx(122,8,'C')+ar(123,12,148,12,RED,.7)+tx(143,8.5,'B_N',RED)+ar(121,12,108,12,BLU,.7)+tx(110,8.5,'B_S',BLU)+ln(18,17,18,30,INK,.25,'1 1.2')+ln(62,17,62,24,INK,.25,'1 1.2')+ln(40,17,40,30,INK,.25,'1 1.2')+ln(122,14,122,30,INK,.25,'1 1.2')+ar(30,21,18,21,INK,.3)+ar(30,21,62,21,INK,.3)+tx(51,25.5,'2l')+ar(80,28,40,28,INK,.3)+ar(80,28,122,28,INK,.3)+tx(82,33,'r'),158,35,'Draw this: a point on the axial line')
D('North wins, because it is nearer',[('Field due to the north pole, away from it:','B_N = ⟨μ_0¦4π⟩ ⟨q_m¦(r − l)^2⟩'),('Field due to the south pole, towards it:','B_S = ⟨μ_0¦4π⟩ ⟨q_m¦(r + l)^2⟩'),('They are opposite, so subtract:','B = ⟨μ_0q_m¦4π⟩ [ ⟨1¦(r − l)^2⟩ − ⟨1¦(r + l)^2⟩ ] = ⟨μ_0¦4π⟩ ⟨2r (q_m × 2l)¦(r^2 − l^2)^2⟩'),('Put q_m × 2l = p_m. For a short magnet, r is much greater than l:','B = ⟨μ_0¦4π⟩ ⟨2rp_m¦(r^2 − l^2)^2⟩   →   ⟨μ_0¦4π⟩ ⟨2p_m¦r^3⟩')])
BOX('\\v{B}_{axial} = ⟨μ_0¦4π⟩ ⟨2\\v{p}_m¦r^3⟩')
T('The field on the middle line')
s=mg(50,44,54)+ln(54,44,77,10,INK,.3,'1.2 1.2')+ln(100,44,77,10,INK,.3,'1.2 1.2')+ln(77,44,77,10,INK,.3,'1.2 1.2')+dot(77,10)+ar(77,10,64.5,-8.5,RED,.6)+ar(77,10,64.5,28.5,BLU,.6)+ar(77,10,52,10,GRN,.8)+tx(81,8,'C',a='start')+tx(60,-8,'B_N',RED)+tx(59,27,'B_S',BLU)+tx(47.5,11.5,'B',GRN)+tx(80,32,'r',a='start')+tx(77,58,'O')+tx(66,58,'l')+tx(89,58,'l')+tx(92,42,'θ')
FIG('<g transform="translate(0,12)">'+s+'</g>',158,72,'Draw this: a point on the equatorial line')
D('Two equal fields and one clever cancellation',[('C is at the same distance √{r^2 + l^2} from both poles:','B_N = B_S = ⟨μ_0¦4π⟩ ⟨q_m¦r^2 + l^2⟩'),('The parts along OC cancel. The parts parallel to the magnet add, opposite to \\v{p}_m:','B = 2B_N cos θ'),('From the triangle:','cos θ = ⟨l¦√{r^2 + l^2}⟩'),('Put it in. Then take a short magnet:','B = ⟨μ_0¦4π⟩ ⟨p_m¦(r^2 + l^2)^{⟨3¦2⟩}⟩   →   ⟨μ_0¦4π⟩ ⟨p_m¦r^3⟩')])
BOX('\\v{B}_{equatorial} = −⟨μ_0¦4π⟩ ⟨\\v{p}_m¦r^3⟩')
M('Same story as the electric dipole of Lesson 1.')
L(['For the same distance, the axial field is **twice** the equatorial field, and opposite in direction.','Double the distance: both become **one eighth**.'])
E('A short bar magnet has a moment of 0.5 J T^{-1}. Find the field 0.1 m from its centre (a) on the axis, (b) on the equatorial line.','p_m = 0.5 J T^{-1}, r = 0.1 m','B_{ax} = ⟨μ_0¦4π⟩ ⟨2p_m¦r^3⟩,   B_{eq} = ⟨B_{ax}¦2⟩','B_{ax} = 10^{-7} × ⟨2 × 0.5¦(0.1)^3⟩','(a) 1 × 10^{-4} T, along S to N;  (b) 0.5 × 10^{-4} T, along N to S','Numbers for both lines')
MC('Two short magnets of moments 1.20 A m^2 and 1.00 A m^2 lie parallel on a table, 20 cm apart, with a common magnetic equator and their north poles pointing south. The horizontal component of the Earth’s field is 3.6 × 10^{-5} Wb m^{-2}. The total horizontal field midway between them is',['3.60 × 10^{-5} Wb m^{-2}','3.5 × 10^{-5} Wb m^{-2}','2.56 × 10^{-4} Wb m^{-2}','2.2 × 10^{-4} Wb m^{-2}'],2,'The midpoint is on the equator of both, 0.1 m away. The equatorial field is opposite to the moment, so it points **north**, like the Earth’s. B = 10^{-7} × ⟨1.20 + 1.00¦(0.1)^3⟩ + 3.6 × 10^{-5} = 2.2 × 10^{-4} + 0.36 × 10^{-4} = 2.56 × 10^{-4}.')
R('Now you try',[('The distance between two poles is halved. What happens to the force?','4 times'),
('The axial field of a short magnet at 20 cm is 4 × 10^{-5} T. Find the equatorial field at 20 cm and at 40 cm.','2 × 10^{-5} T and 0.25 × 10^{-5} T')])

# 4
P('A magnet makes a field. And what does a magnet do when it is placed in **another** field? The compass has already told us: it turns.')
H('Why the needle swings and settles')
P('Push a swing door on one side and pull it on the other, and it turns without moving away. A uniform field does the same to a magnet: it pushes one pole and pulls the other.')
cx,cy=79,24;th=radians(35)
s=''.join(ar(12,y,146,y,'#a5a5b8',.3) for y in(4,14,34,44))+tx(151,5.5,'B',c='#555')+f'<g transform="rotate(-35 {cx} {cy})">'+mg(cx-24,cy-3.5,48,7)+'</g>'
dx,dy=22*cos(th),22*sin(th)
s+=ar(cx+dx,cy-dy,cx+dx+22,cy-dy,RED,.7)+tx(cx+dx+26,cy-dy+1.5,'q_mB',RED,'start')+ar(cx-dx,cy+dy,cx-dx-22,cy+dy,BLU,.7)+tx(cx-dx-26,cy+dy+1.5,'q_mB',BLU,'end')+ln(cx+dx,cy-dy,cx+dx,cy+dy,GRN,.4,'1.2 1.2')+ln(cx-dx,cy+dy,cx+dx,cy+dy,INK,.25,'1.2 1.2')+tx(cx+dx+2,cy+3,'2l sin θ',GRN,'start')+tx(cx-dx+13,cy+dy-1.4,'θ')
FIG(s,163,48,'Draw this: a bar magnet in a uniform field',.97)
D('The turning effect',[('Force on N is q_m\\v{B}, force on S is −q_m\\v{B}. The **net force is zero**, but the two act along different lines:','τ = q_mB × 2l sin θ'),('Since q_m × 2l = p_m:','τ = p_mB sin θ')])
BOX('\\v{τ} = \\v{p}_m × \\v{B}       τ = p_mB sin θ')
D('Energy stored in turning it',[('Work done by us for a small turn dθ:','dW = p_mB sin θ dθ'),('From θ′ to θ:','W = −p_mB (cos θ − cos θ′)'),('Choose zero energy at θ′ = 90°:','U = −p_mB cos θ')])
BOX('U = −\\v{p}_m · \\v{B} = −p_mB cos θ')
L(['θ = 0°: U = −p_mB, lowest, **most stable**. θ = 180°: U = +p_mB, highest, **most unstable**.','θ = 90°: the torque is greatest and U = 0.','In a **uniform** field a magnet only turns. In a **non-uniform** field it turns **and** moves.'])
E('When a field is switched on, a dipole can settle only along the field or exactly opposite to it. Find its energy in both cases.','before switching on, U = 0','U = −p_mB cos θ','parallel: −p_mB cos 0°;   opposite: −p_mB cos 180°','−p_mB (lowest) and +p_mB (highest)')
E('A bar magnet at 30° to a field of 0.8 T feels a torque of 0.2 N m. Find (i) its moment, (ii) the work done by an outside agent to turn it from its most stable to its most unstable position, and the work done by the field.','B = 0.8 T, τ = 0.2 N m, θ = 30°','p_m = ⟨τ¦B sin θ⟩,   W = p_mB (cos 0° − cos 180°) = 2p_mB',['p_m = ⟨0.2¦0.8 × 0.5⟩ = 0.5 A m^2','W = 2 × 0.5 × 0.8'],'(i) 0.5 A m^2;  (ii) W = 0.8 J, and the field does −0.8 J','Turning it all the way round')
MC('A dipole of moment \\v{p}_m = (−0.5\\h{i} + 0.4\\h{j}) A m^2 is in a field \\v{B} = 0.2\\h{i} T. Its potential energy is',['−0.1 J','−0.8 J','0.1 J','0.8 J'],2,'U = −\\v{p}_m · \\v{B} = −(−0.5 × 0.2) = +0.1 J. Only the \\h{i} parts multiply. Forgetting the minus sign outside gives option (a).')
Q('What do you think?',[('The Earth’s field changes from place to place. Then why does a compass needle in the laboratory only turn and not run away?','Inside a room the Earth’s field is almost perfectly uniform. So the two forces are equal and opposite.')])
R('Before you turn the page',[('At what angles is the torque on a magnet zero?','0° and 180°'),
('A magnet of moment 2 A m^2 lies along a field of 0.3 T. Find the work to turn it by 60°.','p_mB (1 − cos 60°) = 0.3 J')])

# 5
P('An iron nail near a magnet becomes a magnet too. A copper coin does not. What is different inside them? First we need a few exact words.')
H('How a material answers a magnet')
P('Shout in an empty hall, in a room full of cotton, and in a well. The same shout gets different answers. A magnetising field is the shout. The **magnetisation** of the material is its answer.')
TAB([['Name','What it means','Unit'],['**Magnetising field** \\v{H}','the field used to magnetise a specimen (vector)','A m^{-1}'],['**Permeability** μ','how well a material lets magnetic lines pass through it','H m^{-1}'],['**Relative permeability** μ_r','⟨μ¦μ_0⟩; it is 1 for vacuum','none'],['**Intensity of magnetisation** \\v{M}','net magnetic moment per unit volume (vector)','A m^{-1}'],['**Magnetic induction** \\v{B}','total field inside the specimen','tesla'],['**Susceptibility** χ_m','⟨M¦H⟩: how easily it is magnetised','none']])
BOX('M = ⟨p_m¦V⟩ = ⟨q_m¦A⟩       χ_m = ⟨M¦H⟩       \\v{B} = μ_0(\\v{H} + \\v{M})')
D('A simple bridge between the two numbers',[('Start with B = μ_0(H + M) and put M = χ_mH:','B = μ_0(1 + χ_m)H'),('But B = μH also. Compare:','μ = μ_0(1 + χ_m)   so   μ_r = 1 + χ_m')])
BOX('χ_m = μ_r − 1')
E('A bar magnet has mass 200 g, density 8 g cm^{-3} and moment 2 A m^2. Find its intensity of magnetisation.','m = 0.2 kg, density = 8 × 10^3 kg m^{-3}','V = ⟨mass¦density⟩,   M = ⟨p_m¦V⟩',['V = ⟨0.2¦8 × 10^3⟩ = 25 × 10^{-6} m^3','M = ⟨2¦25 × 10^{-6}⟩'],'M = 0.8 × 10^5 A m^{-1}','Moment packed in each cubic metre')
E('In a magnetising field of 1000 A m^{-1}, material X gets 500 A m^{-1} and material Y gets 2000 A m^{-1} of magnetisation. Which is magnetised more easily?','H = 1000 A m^{-1}','χ_m = ⟨M¦H⟩','χ_X = ⟨500¦1000⟩ = 0.5,   χ_Y = ⟨2000¦1000⟩ = 2','Y, as its susceptibility is larger')
R('Can you do these?',[('The susceptibility of a material is 499. Find μ_r and μ.','500; 500 × 4π × 10^{-7} = 6.28 × 10^{-4} H m^{-1}'),
('μ_r of a material is 0.99998. Find χ_m. What kind of answer does it give to the field?','−2 × 10^{-5}: a weak answer in the opposite direction')])

# 6
P('A negative answer, a small positive answer, a very big positive answer. Nature has three families of materials.')
H('Three families')
P('Three students hear the bell. One walks a little **away** from the class. One walks lazily **towards** it. The third runs in with all his friends. Meet dia, para and ferro.')
s=''
for x0,k,l in((8,0,'dia'),(60,1,'para'),(112,2,'ferro')):
    for j,y in enumerate((4,9,14,19,24,29,34)):
        d=(y-19)
        yy=19+d*({0:1.38,1:.72,2:.3}[k]) if abs(d)>0 or 1 else y
        if k==0 and d==0:continue
        s+=pt(f'M{x0},{y} C{x0+10},{y} {x0+10},{yy:.1f} {x0+19},{yy:.1f} C{x0+28},{yy:.1f} {x0+28},{y} {x0+38},{y}',BLU,.4)
    s=cr(x0+19,19,6.2,['#d9e6ff','#ffe6c7','#f3b5ab'][k],INK,.4)+s+tx(x0+19,45,l+'magnetic')
FIG(s,158,48,'Lines pushed out, pulled in a little, pulled in strongly')
TAB([['','Dia\u00admagnetic','Para\u00admagnetic','Ferro\u00admagnetic'],['Atoms','no net moment','small net moment, random','net moments lined up in domains'],['In a field','weak moment **opposite** to the field','weak moment **along** the field','very strong moment along the field'],['χ_m','small and negative','small and positive','large and positive'],['μ_r','slightly less than 1','slightly more than 1','very large'],['Field lines','pushed out','drawn in','drawn in strongly'],['In a non-uniform field','moves to the **weaker** part','moves to the stronger part','moves strongly to the stronger part'],['Tempe\u00adrature','almost no effect','χ_m ∝ ⟨1¦T⟩','falls with T'],['Examples','bismuth, copper, water, gold','aluminium, platinum, chromium, oxygen','iron, nickel, cobalt']])
T('Why they behave so')
L(['**Dia:** electrons going round in an atom are tiny current loops, but their moments cancel. A field speeds up some and slows down others. A small moment appears, opposite to the field, and vanishes when the field is removed.','**Para:** each atom is already a tiny magnet, but heat keeps them pointing anywhere. A field lines up a few of them.','**Ferro:** the atoms form small regions called **domains**. In each domain all moments point the same way, but different domains point differently, so an ordinary nail is not a magnet.'])
s=''
import random;random.seed(4)
for x0,al in((14,0),(92,1)):
    s+=rc(x0,4,52,30,'rgba(255,255,255,.4)')
    cells=[(0,0,17,15),(17,0,18,12),(35,0,17,17),(0,15,20,15),(17,12,18,18) if 0 else (20,12,15,18),(35,17,17,13)]
    for i,(a,b,w,h) in enumerate(cells):
        ang=[0.6,2.4,-1.2,3.6,1.5,-2.6][i]*(0 if al else 1)+(0.12*((i%3)-1) if al else 0)
        s+=rc(x0+a,4+b,w,h,'none',INK,.25)
        for k in(-1,1):s+=ar(x0+a+w/2-4*cos(ang)-k*3*sin(ang),4+b+h/2-4*sin(ang)+k*3*cos(ang),x0+a+w/2+4*cos(ang)-k*3*sin(ang),4+b+h/2+4*sin(ang)+k*3*cos(ang),RED,.4)
s+=tx(40,41,'no field')+tx(118,41,'in a field')+ar(104,46,132,46,GRN,.6)+tx(138,47.5,'H',GRN)
FIG(s,158,50,'Domains of iron, before and after')
AN('What happens to the domains when a ferromagnetic material is kept in a magnetic field?',['The domains that are already parallel to the field **grow** bigger.','The other domains **turn** until they line up with the field.','So the whole piece gets a strong net magnetisation along the field.'])
T('Heat, the enemy of order')
P('**Curie’s law** (paramagnetic) and the **Curie–Weiss law** (ferromagnetic, above the Curie temperature T_C):',True)
BOX('χ_m = ⟨C¦T⟩       χ_m = ⟨C¦T − T_C⟩',True)
S('C is the Curie constant and T is in kelvin. At the **Curie temperature** a ferromagnetic material turns paramagnetic. For iron it is about 1043 K.')
s=axes(16,38,46,32,0,'T','χ')+pt('M18,7 Q21,33 58,36',RED,.8)+tx(38,46,'Curie’s law')+axes(96,38,50,32,0,'T','χ')+ln(108,38,108,6,INK,.3,'1.2 1.2')+pt('M110,7 Q113,33 142,36',RED,.8)+tx(108,43,'T_C',z=3.8)+tx(128,46,'Curie–Weiss law')
FIG(s,158,48,'Hotter means less magnetic')
s=axes(18,40,56,36,0,'H','M')+pt('M18,40 L38,8',RED,.8)+pt('M18,40 L62,24',BLU,.8)+pt('M22,10 L50,36',GRN,.8)+tx(41,8,'X',RED)+tx(66,24,'Y',BLU)+tx(20,8,'Z',GRN)
E('The graph shows M against H for three materials. Identify X, Y and Z.','','slope = ⟨M¦H⟩ = χ_m','X: large positive slope.   Y: small positive slope.   Z: negative slope','X is ferromagnetic, Y paramagnetic, Z diamagnetic')
FIG(s,84,46,'Look at the slopes')
P('**Superconductors** are perfect diamagnets. When cooled below T_c they push out all the magnetic lines. This is the **Meissner effect**. A magnet can float above such a piece.')
Q('Have you ever wondered?',[('How does a maglev train run without touching the track?','One set of electromagnets makes the train float a few centimetres above the guideway. Another set pulls and pushes it forward. With no wheels rubbing, it is fast and quiet.')])
R('Your turn',[('The susceptibility of a paramagnetic salt is 0.006 at 300 K. Find it at 200 K.','0.006 × ⟨300¦200⟩ = 0.009'),
('A liquid in a U-tube has one arm between strong magnet poles. The level rises there. What kind of liquid is it?','Paramagnetic: it moves to the stronger field')])

# 7
P('Magnetise a steel needle and take the magnet away. The needle remembers! How good is the memory of iron?')
H('The memory of iron')
P('Press a sponge and let go: it springs back. Press clay and let go: it keeps the dent. Soft iron is like a sponge and steel is like clay. The curve that shows this “memory” is the **hysteresis loop**.')
s=ar(12,44,148,44,INK,.4)+ar(80,86,80,2,INK,.4)+tx(152,45.5,'H')+tx(84,4,'B')
s+=pt('M80,44 C92,40 100,14 128,8',RED,.6,'none','1.6 1.4')
s+=pt('M128,8 C108,9 92,14 80,20 C70,26 66,36 62,44 C56,58 48,76 32,80',RED,.8)+pt('M32,80 C52,79 68,74 80,68 C90,62 94,52 98,44 C104,30 112,12 128,8',RED,.8)
s+=''.join(dot(x,y) for x,y in((80,44),(128,8),(80,20),(62,44),(32,80),(80,68),(98,44)))+tx(76,49,'A')+tx(132,8,'C')+tx(85,19,'D')+tx(58,42,'E')+tx(27,81,'F')+tx(85,71,'G')+tx(102,42,'K')+tx(75,14,'AD: retentivity',BLU,'end',3.7)+tx(56,55,'AE: coercivity',BLU,'end',3.7)+tx(134,13,'saturation',BLU,'start',3.7)
FIG(s,160,90,'Draw this: the hysteresis loop ACDEFGKC')
M('B always arrives late. Hysteresis means “lagging behind”.')
L(['**A to C:** H grows and B grows, but not in a straight line. At C all domains are lined up: **saturation**.','**C to D:** H is brought back to zero. B does **not** become zero. The magnetism left (AD) is **retentivity** or remanence: the ability of a material to keep its magnetism after the magnetising field is removed.','**D to E:** H is reversed. At E, B becomes zero. The reverse field AE needed for this is **coercivity**.','**E to F, then F–G–K–C:** the same story in the other direction.'])
P('**Hysteresis** is the lagging of magnetic induction B behind the magnetising field H. In each cycle some energy is lost as heat. **The energy lost per unit volume in one cycle equals the area of the loop.**')
TAB([['','Soft ferromagnetic','Hard ferromagnetic'],['When the field is removed','magnetism disappears','magnetism stays'],['Area of the loop','small','large'],['Retentivity | coercivity','low | low','high | high'],['Susceptibility and permeability','high','low'],['Hysteresis loss','less','more'],['Used for','solenoid core, transformer core, electromagnets','permanent magnets'],['Examples','soft iron, mumetal, stalloy','carbon steel, alnico, lodestone']])
L(['**Permanent magnets** need high retentivity, high coercivity and low permeability: carbon steel, alnico.','**Electromagnets** need high initial permeability, low retentivity, low coercivity and a thin loop: soft iron, mumetal.','**Transformer cores** need high initial permeability, large B and a thin loop of small area: soft iron.'])
MC('The B–H loop of a material cuts the H axis at 150 A m^{-1} on both sides. It lies inside a long solenoid of 1000 turns in each centimetre. The current needed to demagnetise it completely is',['1.00 mA','1.25 mA','1.50 mA','1.75 mA'],2,'We need H = coercivity = 150 A m^{-1}. For a solenoid H = nI, with n = 1000 per cm = 10^5 per metre. So I = ⟨150¦10^5⟩ = 1.5 × 10^{-3} A. The usual slip is to forget the change from cm to m.')
R('Pick up your pen',[('Which has more retentivity: a fridge magnet or the core of a crane’s electromagnet?','The fridge magnet'),
('A transformer hums and gets warm. What does the area of the loop have to do with it?','Each cycle loses energy equal to the loop area per unit volume, 50 times a second. A thin loop wastes less.')])

# 8
P('So far, only magnets. Now we come to that famous lecture of 1820, and to the wire that disturbed a compass.')
H('The day the needle moved')
P('Hans Christian **Oersted** was getting ready for a class. He closed a switch, and a compass lying near the wire turned. He reversed the current, and it turned the other way. **An electric current makes a magnetic field.** Electricity and magnetism became one subject: electromagnetism.')
SEE('Try or recall',['Hold a compass near the wire of a torch bulb and press the switch.','Wind wire on a nail and join a cell: it picks up pins.','A loudspeaker pulls iron pins only because it has a magnet and a coil.'])
s=ln(36,2,36,48,ORG,1.1)+ar(36,20,36,8,ORG,1.1)+tx(41,6,'I',ORG)+''.join(el(36,30,r,r*.32,'none',BLU,.45) for r in(8,15,22))+head(39,32.5,.05,BLU)+head(40,34.7,.05,BLU)+head(41,37,.05,BLU)+tx(63,31,'B',BLU)
s+=el(116,26,24,8,'none',ORG,1)+head(118,34,0,ORG)+tx(116,41,'I',ORG)+ar(116,26,116,4,BLU,.6)+ln(116,48,116,34.5,BLU,.6)+tx(121,6,'B',BLU)+pt('M106,48 C108,34 108,16 98,4',BLU,.4)+pt('M126,48 C124,34 124,16 134,4',BLU,.4)+el(92,26,5,9,'none',BLU,.4)+el(140,26,5,9,'none',BLU,.4)
FIG(s,158,52,'Circles around a straight wire; a bundle through the middle of a coil')
L(['**Straight wire:** the lines are circles with the wire at the centre. The field is weaker farther away and stronger for a bigger current.','**Circular coil:** near the wire the lines are circles; near the centre they are almost straight and parallel, so the field there is nearly uniform. More current or more turns, more field.','**Right hand thumb rule:** hold the wire in the right hand with the thumb along the current. The curled fingers show the direction of the magnetic field.','**Maxwell’s right hand cork screw rule:** turn a right-handed screw so that it moves forward along the current. The way it turns is the direction of the magnetic field.'])
s=''.join(outt(20+i*9,6+j*9) for i in range(3) for j in range(4))+''.join(inn(56+i*9,6+j*9) for i in range(3) for j in range(4))+ln(47,1,47,38,INK,1)+tx(29,44,'out of the page',RED,z=3.7)+tx(65,44,'into the page',BLU,z=3.7)
E('Near a straight wire the field comes out of the page on the left side and goes into the page on the right side. Which way does the current flow?','','right hand thumb rule','fingers must come out on the left and go in on the right, so the thumb points up','upwards','Reading dots and crosses')
FIG(s,94,47,'A dot is the tip of an arrow coming to you. A cross is its tail going away')
R('Now you try',[('Current flows from left to right in a wire on this page. What is the direction of the field just above the wire?','Out of the page'),
('A wire runs north–south above a compass and carries current to the north. Which way does the north pole of the needle turn?','Below the wire the field is to the west, so towards west')])

# 9
P('Oersted told us **that** there is a field. Two French scientists, Biot and Savart, found out **how much**.')
H('Adding up the tiny pieces of a wire')
P('A long lamp is only a row of tiny lamps. To know the light on your page, add the light from each. A current-carrying wire is a row of tiny **current elements** I d\\v{l}.')
s=pt('M14,46 C30,40 38,30 46,26 C60,18 70,14 74,4',ORG,1)+ar(42,28.4,51,23.4,RED,1.2)+tx(40,21,'I dl',RED)+ar(46.5,26,112,34,GRN,.5)+tx(82,28,'r',GRN)+pt('M56,20.5 A12,12 0 0 1 58.5,27.5',INK,.35)+tx(63,24,'θ')+dot(112,34)+inn(117,30,2)+tx(112,40,'P')+tx(124,31.5,'dB',BLU)+tx(20,40,'I',ORG)
FIG(s,140,50,'Draw this: a small element and a point P')
L(['**Biot–Savart law:** the magnetic field dB at a point, due to a small current element, varies','(i) directly as the current I;  (ii) directly as the length dl of the element;','(iii) directly as the sine of the angle θ between d\\v{l} and \\h{r};  (iv) inversely as the square of the distance r.'])
BOX('dB = ⟨μ_0¦4π⟩ ⟨I dl sin θ¦r^2⟩       d\\v{B} = ⟨μ_0¦4π⟩ ⟨I d\\v{l} × \\h{r}¦r^2⟩')
L(['d\\v{B} is perpendicular to both d\\v{l} and \\h{r}.','A point **on the line** of the element (θ = 0°) gets no field. A point at right angles (θ = 90°) gets the most.','For the whole wire, add all the elements: \\v{B} = ∫ d\\v{B}.'])
TAB([['','Electric field (Coulomb)','Magnetic field (Biot–Savart)'],['Same in both','falls as ⟨1¦r^2⟩; long range','falls as ⟨1¦r^2⟩; long range'],['Same in both','fields simply add; E ∝ q','fields simply add; B ∝ I dl'],['Source','a scalar: charge q','a vector: I d\\v{l}'],['Direction','along the line joining','perpendicular to \\v{r} and d\\v{l}'],['Angle','does not matter','depends on sin θ']])
T('A long straight wire')
s=ln(30,2,30,66,ORG,1.1)+ar(30,60,30,50,ORG,1.1)+tx(25,54,'I',ORG)+ln(30,40,100,40,INK,.5)+tx(25,41.5,'O')+tx(104,41.5,'P')+tx(62,45,'a')+ln(30,20,100,40,INK,.45)+ln(30,13,100,40,INK,.45)+tx(25,21.5,'A')+tx(25,12.5,'B')+ln(20,20,20,13,INK,.3)+tx(14,18,'dl')+ln(30,20,33.2,14.4,GRN,.5)+tx(37,14,'C',GRN,z=3.7)+tx(56,33.5,'r')+pt('M86,40 A14,14 0 0 1 86.6,36.2',INK,.35)+tx(81,39,'φ',z=3.8)+tx(74,28,'dφ',GRN,z=3.6)+ln(30,2,100,40,INK,.25,'1.2 1.2')+ln(30,66,100,40,INK,.25,'1.2 1.2')+inn(107,34,2)+tx(114,35.5,'B',BLU)
FIG(s,130,70,'Draw this: P is at a distance a from the wire')
D('From the element to the whole wire',[('Element AB = dl at distance r from P:','dB = ⟨μ_0¦4π⟩ ⟨I dl sin θ¦r^2⟩'),('Drop AC perpendicular to BP. From the two small triangles, AC = dl sin θ and also AC = r dφ. So:','dB = ⟨μ_0¦4π⟩ ⟨I dφ¦r⟩'),('In triangle OPA, cos φ = ⟨a¦r⟩, so ⟨1¦r⟩ = ⟨cos φ¦a⟩:','dB = ⟨μ_0I¦4πa⟩ cos φ dφ'),('Add from one end (−φ_1) to the other (φ_2):','B = ⟨μ_0I¦4πa⟩ (sin φ_1 + sin φ_2)'),('For an endless wire, φ_1 = φ_2 = 90°:','B = ⟨μ_0I¦4πa⟩ × 2')])
BOX('B = ⟨μ_0I¦2πa⟩   (long straight wire)')
P('Double the current: B doubles. Double the distance: B becomes **half**.')
s=rc(20,6,40,40,'none',ORG,1,'')+head(42,6,0,ORG)+dot(40,26)+tx(45,28,'O')+ln(40,26,40,6,INK,.3,'1.2 1.2')+ln(40,26,20,6,INK,.3,'1.2 1.2')+ln(40,26,60,6,INK,.3,'1.2 1.2')+tx(34,14,'45°',z=3.4)+tx(46,14,'45°',z=3.4)+tx(66,27,'l')
E('A square loop of side 50 cm carries 1.5 A. Find the field at its centre.','l = 0.5 m, a = ⟨l¦2⟩ = 0.25 m, φ_1 = φ_2 = 45° for each side','B(one side) = ⟨μ_0I¦4πa⟩ (sin 45° + sin 45°);   four sides add',['one side: 10^{-7} × ⟨1.5¦0.25⟩ × 1.414 = 8.5 × 10^{-7} T','B = 4 × 8.5 × 10^{-7}'],'B = 3.4 × 10^{-6} T','A formula for wires that are not endless')
FIG(s,74,50,'All four sides push the field the same way')
R('Before you turn the page',[('Find the field 10 cm from a long wire carrying 5 A.','B = 2 × 10^{-7} × ⟨5¦0.1⟩ = 10^{-5} T'),
('What is the field at a point exactly in line with a straight wire, beyond its end?','Zero, as θ = 0 for every element')])

# 10
P('Now bend that wire into a ring. All its elements are at the same distance from the centre, so they can work together.')
H('The field of a ring')
P('In a round of kabaddi, all players of the circle face the centre. In a ring of current, every little element sends its field the **same way** at the centre. That makes coils so useful.')
s=el(66,60,38,9,'none',ORG,1)+head(68,69,0,ORG)+tx(66,75,'I',ORG)+dot(66,60)+tx(70,64,'O')+ln(66,60,66,14,INK,.35,'1.2 1.2')+dot(66,14)+tx(59,13,'P')+ln(28,60,66,14,GRN,.5)+ln(104,60,66,14,GRN,.5)+tx(43,36,'r',GRN)+tx(89,36,'r',GRN)+ln(28,60,66,60,BLU,.4)+tx(46,58,'R',BLU)+tx(69,38,'z',a='start')+ar(66,14,84,-1,RED,.6)+ar(66,14,48,-1,RED,.6)+ar(66,14,66,-7,RED,.8)+tx(91,0,'dB',RED)+tx(41,0,'dB',RED)+tx(73,-6,'dB sin φ',RED,'start',3.6)+tx(63,24,'φ',z=3.7)+tx(23,61.5,'C')+tx(109,61.5,'D')
FIG('<g transform="translate(0,10)">'+s+'</g>',130,88,'Draw this: two opposite elements C and D')
D('What cancels and what stays',[('Each element is at distance r = √{R^2 + z^2} from P, and θ = 90°:','dB = ⟨μ_0¦4π⟩ ⟨I dl¦r^2⟩'),('For opposite elements the sideways parts dB cos φ cancel. The parts along the axis, dB sin φ, add. From the triangle:','sin φ = ⟨R¦√{R^2 + z^2}⟩'),('Add round the ring, ∫ dl = 2πR:','B = ⟨μ_0I¦4π⟩ ⟨R¦(R^2 + z^2)^{⟨3¦2⟩}⟩ × 2πR'),('For a coil of N turns:','B = ⟨μ_0NI¦2⟩ ⟨R^2¦(R^2 + z^2)^{⟨3¦2⟩}⟩')])
BOX('B(axis) = ⟨μ_0NIR^2¦2(R^2 + z^2)^{⟨3¦2⟩}⟩       B(centre) = ⟨μ_0NI¦2R⟩')
s=cr(36,20,10,'none',ORG,1)+ln(10,20,26,20,ORG,1)+ln(46,20,62,20,ORG,1)+wr((10,20),(10,38),(62,38),(62,20),c=ORG,w=.6)+rc(31,35,10,6,'var(--bg,#fff)','none',0)+cel(31,38,41,38,'',0,0,3.6,0)+dot(36,20)+tx(36,26,'O')+head(20,20,0,ORG)+head(37,10,0,ORG)+head(37,30,0,ORG)
s+=ln(92,30,108,30,ORG,1)+pt('M108,30 A16,16 0 0 1 140,30',ORG,1)+ln(140,30,156,30,ORG,1)+dot(124,30)+tx(124,36,'O')+ar(124,30,135,18.6,INK,.4)+tx(127,22,'r')+head(101,30,0,ORG)+head(126,14,0,ORG)
E('A current enters a metal ring at one point and leaves at the opposite point. Find the field at the centre.','the two halves carry equal currents','each half gives B = ⟨μ_0(⟨I¦2⟩)¦4R⟩, in opposite directions','upper half: into the page.   lower half: out of the page','B = 0','Two halves that quarrel')
FIG(s,163,45,'Left: the split ring. Right: the next question',.97)
MC('A long wire has a semicircular bend of radius r, with the current going over the top from left to right. The field at the centre O is',['⟨μ_0I¦4r⟩, into the page','⟨μ_0I¦4r⟩, out of the page','⟨μ_0I¦2r⟩, into the page','⟨μ_0I¦2r⟩, out of the page'],0,'The straight parts point at O, so they give nothing. Half a ring gives half of ⟨μ_0I¦2r⟩. The current goes clockwise, so the thumb points into the page.')
MC('Two equal coils, each of N turns and radius R, are placed face to face on one axis at a distance R. The same current I flows in the same sense. The field midway between them is',['⟨8Nμ_0I¦√{5}R⟩','⟨8Nμ_0I¦5^{⟨3¦2⟩}R⟩','⟨8Nμ_0I¦5R⟩','⟨4Nμ_0I¦√{5}R⟩'],1,'For each coil z = ⟨R¦2⟩. Then R^2 + z^2 = ⟨5R^2¦4⟩, and one coil gives ⟨μ_0NI¦2⟩ × ⟨8¦5^{⟨3¦2⟩}R⟩. Two coils double it.')
MC('A flat spiral of 100 tight turns carries 8 mA. Its inner radius is 50 mm and its outer radius is 100 mm. The field at its centre is',['5 μT','7 μT','8 μT','10 μT'],1,'Turns in a thin ring dr are ⟨N¦b − a⟩ dr, and each gives ⟨μ_0I¦2r⟩. Adding, B = ⟨μ_0NI¦2(b − a)⟩ ln ⟨b¦a⟩ = ⟨4π × 10^{-7} × 100 × 8 × 10^{-3}¦2 × 0.05⟩ × 0.693 = 7 × 10^{-6} T.')
R('Can you do these?',[('A coil of 50 turns and radius 10 cm carries 2 A. Find the field at its centre.','⟨4π × 10^{-7} × 50 × 2¦0.2⟩ = 6.28 × 10^{-4} T'),
('A wire is wound into one turn, and then the same wire into two turns. The current is the same. Compare the fields at the centre.','N doubles and R halves, so 4 times')])

# 11
P('A coil makes a known field. The Earth supplies another. Let them pull the same needle, and we can measure currents.')
H('A tug of war that measures current')
P('Two friends pull you, one to the north and one to the east. You move somewhere in between, closer to the stronger friend. A needle between two fields does exactly this.')
L(['**Tangent law:** when a magnetic needle is freely suspended in two uniform magnetic fields that are perpendicular to each other, it comes to rest along the resultant of the two fields.'])
s=ar(40,44,40,4,BLU,.8)+ar(40,44,84,44,RED,.8)+ln(40,14,72,14,INK,.25,'1.2 1.2')+ln(72,44,72,14,INK,.25,'1.2 1.2')+ar(40,44,72,14,GRN,.9)+tx(33,8,'B_H',BLU)+tx(88,45.5,'B',RED)+tx(78,12,'needle',GRN,'start',3.8)+pt('M40,30 A14,14 0 0 1 49.6,35',INK,.35)+tx(46,26,'θ')
FIG(s,110,50,'Draw this: the needle rests along the resultant')
BOX('B = B_H tan θ')
T('The tangent galvanometer')
L(['It is a coil of copper wire with several turns (2, 5 and 50), wound on a non-magnetic circular frame that stands upright on a turntable with levelling screws. A small needle at the centre carries a long thin **aluminium pointer** over a scale marked 0° to 90° in four quarters. A mirror below the pointer avoids parallax error.','**Before use:** (1) keep all magnets and iron away; (2) level the instrument, so that the needle is horizontal and the coil is vertical; (3) turn the coil until it is parallel to the needle, that is, in the magnetic meridian; (4) turn the compass box alone until the pointer reads 0°–0°.'])
D('From an angle to a current',[('At the centre the coil gives B = ⟨μ_0NI¦2R⟩, perpendicular to B_H. By the tangent law:','⟨μ_0NI¦2R⟩ = B_H tan θ'),('So:','B_H = ⟨μ_0N¦2R⟩ ⟨I¦tan θ⟩')])
BOX('I = ⟨2RB_H¦μ_0N⟩ tan θ')
E('The coil of a tangent galvanometer has diameter 0.24 m and 100 turns. B_H = 25 × 10^{-6} T. What current gives a deflection of 60°?','R = 0.12 m, N = 100, tan 60° = 1.732','I = ⟨2RB_H¦μ_0N⟩ tan θ','I = ⟨2 × 0.12 × 25 × 10^{-6}¦4π × 10^{-7} × 100⟩ × 1.732','I = 0.082 A','Let the Earth help us measure')
R('Your turn',[('The deflection is 45° for 0.1 A. What current gives 60°?','0.1 × 1.732 = 0.173 A'),
('Will the same instrument show the same deflection for the same current at the magnetic pole?','No. B_H is zero there, so the needle turns fully to 90°.')])

# 12
P('Look at the field lines of a current ring once more. Don’t they look like those of a bar magnet?')
H('A loop that thinks it is a magnet')
P('Look at a coil from one side and the current goes anticlockwise: that face acts as a **north** pole. Look from the other side and it goes clockwise: a **south** pole. A flat ring has become a magnet with no iron in it!')
s=cr(34,20,13,'none',ORG,.9)+head(34,7,pi,ORG)+head(34,33,0,ORG)+tx(34,22.5,'N',RED,z=8)+tx(34,41,'anticlockwise')+cr(100,20,13,'none',ORG,.9)+head(100,7,0,ORG)+head(100,33,pi,ORG)+tx(100,22.5,'S',BLU,z=8)+tx(100,41,'clockwise')
FIG(s,134,44,'The two faces of one loop')
D('Its magnetic moment',[('Far away on the axis (z much bigger than R), the field of a ring becomes:','B = ⟨μ_0IR^2¦2z^3⟩'),('Multiply above and below by 2π and write A = πR^2:','B = ⟨μ_0¦4π⟩ ⟨2IA¦z^3⟩'),('Compare with the axial field of a bar magnet, ⟨μ_0¦4π⟩ ⟨2p_m¦z^3⟩:','p_m = IA')])
BOX('\\v{p}_m = I\\v{A}       for N turns:  p_m = NIA')
P('The magnetic moment of a current loop is the product of the current and the area of the loop. **Direction:** curl the fingers of the right hand along the current; the thumb gives \\v{p}_m.')
MC('A coil of radius 5 cm and 50 turns carries 3 A. Its magnetic moment is nearly',['1.0 A m^2','1.2 A m^2','0.5 A m^2','0.8 A m^2'],1,'NIA = 50 × 3 × 3.14 × (0.05)^2 = 1.18 A m^2.')
T('Every atom is a little loop')
s=cr(36,22,15,'none',INK,.5)+pos(36,22,2.4)+neg(51,22,2)+ar(51,20,51,9,GRN,.6)+tx(56,12,'v',GRN)+tx(43,20.5,'R')+el(108,24,22,7,'none',INK,.5)+ar(108,24,108,2,ORG,.7)+tx(113,5,'L',ORG)+ar(108,24,108,46,BLU,.7)+tx(115,45,'μ_L',BLU)+neg(130,24,1.8)
FIG(s,140,49,'An electron in its orbit: L and the magnetic moment are opposite')
D('A moment from a moving electron',[('One electron crosses a point once in each period T = ⟨2πR¦v⟩. So the current is:','I = ⟨e¦T⟩ = ⟨ev¦2πR⟩'),('Its moment is IA, with A = πR^2:','μ_L = ⟨ev¦2πR⟩ × πR^2 = ⟨evR¦2⟩'),('Its angular momentum is L = mvR. Divide:','⟨μ_L¦L⟩ = ⟨e¦2m⟩'),('In vectors, as the charge is negative:','\\v{μ}_L = −⟨e¦2m⟩ \\v{L}')])
P('⟨e¦2m⟩ = 8.78 × 10^{10} C kg^{-1} is a constant, the **gyromagnetic ratio**. Bohr’s rule says L = n⟨h¦2π⟩. So the moment comes only in steps:',True)
BOX('μ_L = n ⟨eh¦4πm⟩       μ_B = ⟨eh¦4πm⟩ = 9.27 × 10^{-24} A m^2')
P('The smallest step, for n = 1, is the **Bohr magneton** μ_B. It is the natural unit for the magnetism of atoms.')
MC('A charged ring of charge q, mass m and radius r spins about its axis with angular speed ω. The ratio of its magnetic moment to its angular momentum is',['⟨q¦m⟩','⟨2q¦m⟩','⟨q¦2m⟩','⟨q¦4m⟩'],2,'Moment = ⟨qω¦2π⟩ × πr^2 = ⟨qωr^2¦2⟩. Angular momentum = mr^2ω. The ratio is ⟨q¦2m⟩, the same as for an electron in its orbit.')
R('Pick up your pen',[('A square loop of side 10 cm carries 2 A. Find its magnetic moment.','0.02 A m^2'),
('An electron goes round 6.6 × 10^{15} times a second in a circle of radius 0.53 × 10^{-10} m. Find the current.','1.6 × 10^{-19} × 6.6 × 10^{15} = 1.06 × 10^{-3} A')])

# 13
P('Adding up tiny elements is honest but tiring. For electric fields Gauss gave us a short cut. For magnetic fields **Ampère** gives us one.')
H('Walking around the current')
P('Walk once around a temple pillar, always adding how strongly the wind helps you along. Ampère says: for a magnetic field, this total depends only on the current passing **through** your path. Big path or small, the answer is the same.')
L(['**Ampère’s circuital law:** the line integral of the magnetic field over a closed loop is equal to μ_0 times the net current enclosed by the loop.'])
BOX('∮ \\v{B} · d\\v{l} = μ_0 I_{enclosed}')
T('A long straight wire, in three lines')
D('The same result, much faster',[('Take a circle of radius r around the wire. B has the same size all along it and points along it:','∮ \\v{B} · d\\v{l} = B ∮ dl = B × 2πr'),('Use the law:','B × 2πr = μ_0I'),('So:','B = ⟨μ_0I¦2πr⟩')])
E('Find the field 1 m from a long wire that carries 1 A. Compare it with the Earth’s field of about 10^{-5} T.','I = 1 A, r = 1 m','B = ⟨μ_0I¦2πr⟩','B = ⟨4π × 10^{-7} × 1¦2π × 1⟩','B = 2 × 10^{-7} T, very small compared with the Earth’s field')
T('A solenoid: a magnet with a switch')
P('Wind a long wire closely in a spiral. This is a **solenoid**. Inside, the fields of all the turns add up to a strong, uniform field along the axis. Outside, the field is almost zero.')
s=''.join(outt(20+7*i,14) for i in range(17))+''.join(inn(20+7*i,40) for i in range(17))+''.join(ar(18,y,136,y,BLU,.35) for y in(21,27,33))+rc(48,5,48,22,'none',RED,.6)+tx(45,30.5,'a',RED)+tx(99,30.5,'b',RED)+tx(99,5,'c',RED)+tx(45,5,'d',RED)+head(74,27,0,RED)+tx(142,28.5,'B',BLU)+ar(66,1.5,48,1.5,INK,.3)+ar(78,1.5,96,1.5,INK,.3)+tx(72,3,'h',z=3.8)
FIG(s,150,46,'Draw this: a long solenoid cut open, with the loop abcd')
D('The loop abcd',[('Along bc and da, B is perpendicular to the path. Along cd, outside, B = 0. Only ab gives something:','∮ \\v{B} · d\\v{l} = B h'),('If there are n turns in each metre, the loop encloses nh turns:','I_{enclosed} = nhI'),('Use the law. h cancels:','Bh = μ_0nhI')])
BOX('B = μ_0nI = ⟨μ_0NI¦L⟩   (inside);   B = 0 outside')
S('N is the total number of turns and L the length of the solenoid. The field inside does not depend on the thickness of the coil.')
P('A solenoid behaves like a bar magnet: one end N, the other S. Put a soft iron rod inside and the field grows many times. This **electromagnet** can be switched on and off, unlike a permanent magnet.')
E('The field in a solenoid is B. What does it become if (a) the length is doubled with the same turns, (b) both the length and the turns are doubled, (c) the turns are doubled in the same length?','B = ⟨μ_0NI¦L⟩','change one thing at a time',['(a) ⟨μ_0NI¦2L⟩','(b) ⟨μ_0 2N I¦2L⟩','(c) ⟨μ_0 2N I¦L⟩'],'(a) ⟨B¦2⟩;  (b) B;  (c) 2B. Pack the turns closer to get a stronger field','What makes it stronger?')
T('A toroid: a solenoid without ends')
s=cr(40,38,34,'none',ORG,.7)+cr(40,38,18,'none',ORG,.7)+''.join(outt(40+34*cos(radians(a)),38+34*sin(radians(a)),1.5) for a in range(0,360,30))+''.join(inn(40+18*cos(radians(a)),38+18*sin(radians(a)),1.4) for a in range(0,360,30))+cr(40,38,10,'none',GRN,.45,'1.6 1.2')+cr(40,38,26,'none',GRN,.5,'1.6 1.2')+cr(40,38,40,'none',GRN,.45,'1.6 1.2')+dot(40,28)+tx(40,33.5,'P')+dot(66,38)+tx(61,39.5,'S')+dot(68.3,9.7)+tx(73,9,'Q')
s+=tx(92,20,'loop 1 (P): no current inside',GRN,'start',3.8)+tx(92,38,'loop 2 (S): N turns, each I',GRN,'start',3.8)+tx(92,56,'loop 3 (Q): in and out cancel',GRN,'start',3.8)
FIG(s,158,80,'Draw this: a toroid with three loops')
D('Three places, one law',[('**Open space inside the ring (P):** the loop encloses no current:','B_P = 0'),('**Outside the ring (Q):** each turn passes once out and once in, so the net current is zero:','B_Q = 0'),('**Within the turns (S):** the loop of radius r encloses NI:','B_S × 2πr = μ_0NI   so   B_S = ⟨μ_0NI¦2πr⟩')])
BOX('B(toroid) = ⟨μ_0NI¦2πr⟩ = μ_0nI')
Q('Let us think a little further',[('Why is the coil of an MRI machine made of superconducting wire?','It needs a very strong field, so a very large current. A superconductor carries it without any heat loss.')])
R('Now you try',[('A solenoid of 1 m has 500 turns and carries 2 A. Find the field inside.','4π × 10^{-7} × 500 × 2 = 1.26 × 10^{-3} T'),
('A closed loop has 3 A going up through it and 5 A going down through it. Find ∮ \\v{B} · d\\v{l}.','2μ_0 in size')])

# 14
P('Currents make fields. Now the return gift: what does a field do to a **moving charge**?')
H('The sideways push')
P('A charge resting in a magnetic field feels nothing. Let it move, and it gets a push, neither forward nor backward but **sideways**. It is like a cross wind that blows only when you run.')
L(['The **magnetic Lorentz force** on a charge q moving with velocity \\v{v} in a field \\v{B}:'])
BOX('\\v{F}_m = q(\\v{v} × \\v{B})       F_m = qvB sin θ')
M('No motion, no magnetic force.')
L(['It is directly proportional to q, v, B and sin θ.','It is **perpendicular** to both \\v{v} and \\v{B}.','On a negative charge it is in the opposite direction.','It is zero if the charge moves **along** the field (θ = 0° or 180°), and greatest at 90°.','If there is an electric field too: \\v{F} = q(\\v{E} + \\v{v} × \\v{B}). This is the full **Lorentz force**.','**One tesla** is the field in which a unit charge, moving normal to the field with unit velocity, feels a unit force. 1 T = 1 N A^{-1} m^{-1}.'])
s=''
for x0,k,l in((30,0,'(a)'),(84,1,'(b)'),(138,2,'(c)')):
    s+=ar(x0,28,x0+22,28,INK,.35)+ar(x0,28,x0,4,INK,.35)+ar(x0,28,x0-13,40,INK,.35)+tx(x0+25,30,'y',z=3.6)+tx(x0-3,5,'z',z=3.6)+tx(x0-16,41,'x',z=3.6)+pos(x0+7,16,1.8)+ar(x0+9,16,x0+19,16,GRN,.6)+tx(x0+22,17,'v',GRN,z=3.6)+tx(x0,49,l)
    if k==0:s+=ar(x0+7,22,x0+19,22,BLU,.6)+tx(x0+22,23.2,'B',BLU,z=3.6)
    else:
        s+=(ar(x0+7,14,x0+7,4,BLU,.6)+tx(x0+10.5,5,'B',BLU,z=3.6)) if k==1 else (ar(x0+8.2,14.6,x0+15.5,6.5,BLU,.6)+tx(x0+19,7,'B',BLU,z=3.6)+tx(x0+15,13.6,'θ',z=3.2))
        s+=ar(x0+5.7,17.3,x0-1.6,24,RED,.7)+tx(x0-5,24,'F',RED,z=3.6)
E('A charge +q moves with velocity v along +y. Find the force if the field B is (a) along +y, (b) along +z, (c) in the y–z plane at an angle θ to v.','\\v{v} = v\\h{j}','\\v{F} = q(\\v{v} × \\v{B});   \\h{j} × \\h{j} = 0,   \\h{j} × \\h{k} = \\h{i}',['(a) q(v\\h{j} × B\\h{j})','(b) q(v\\h{j} × B\\h{k})','(c) q[v\\h{j} × (B cos θ \\h{j} + B sin θ \\h{k})]'],'(a) 0;  (b) qvB \\h{i};  (c) qvB sin θ \\h{i}','Three directions, three answers')
FIG(s,163,51,'The force is always at right angles to both v and B',.97)
E('Find the work done and the power delivered by the magnetic Lorentz force on a moving charge. What does it tell us?','','W = ∫ \\v{F} · \\v{v} dt','(\\v{v} × \\v{B}) is perpendicular to \\v{v}, so \\v{F} · \\v{v} = 0','W = 0 and P = 0. The force turns the particle but **never** changes its speed or kinetic energy')
MC('A particle of mass m and charge q starts from rest and crosses a potential difference V. It then moves at right angles to a field B. The force on it is',['√{⟨2q^3BV¦m⟩}','√{⟨q^3B^2V¦2m⟩}','√{⟨2q^3B^2V¦m⟩}','√{⟨2q^3BV¦m^3⟩}'],2,'From qV = ⟨1¦2⟩mv^2, v = √{⟨2qV¦m⟩}. Then F = qvB = √{⟨2q^3B^2V¦m⟩}.')
R('Before you turn the page',[('An electron moves at 10^6 m s^{-1} at right angles to 0.1 T. Find the force.','1.6 × 10^{-14} N'),
('A neutron flies through a strong magnetic field. Does it bend?','No (its charge is zero)')])

# 15
P('A force that is always sideways and never changes the speed: you know what path that gives. Tie a stone to a string and whirl it.')
H('Round and round in a field')
s=xs(16,6,7,6,10,9)+cr(46,28,16,'none',RED,.8)+pos(46,44,2.2)+ar(48.4,44,62,44,GRN,.7)+tx(66,45.5,'v',GRN)+ar(46,41.6,46,31,BLU,.7)+tx(50,34,'F',BLU)+ln(46,28,57.3,16.7,INK,.35)+tx(50,20,'r')+tx(84,8,'B into the page','#5570a0','start',3.7)
s+=''.join(ar(92,y,154,y,'#8aa0c8',.35) for y in(22,31,40))+pt('M94,31 '+' '.join(f'L{94+t*7.2:.1f},{31-10*sin(t*2*pi/2.0*1.0):.1f}' if 0 else f'L{94+2.0*t+4.5*(1-cos(t)):.1f},{31-10*sin(t):.1f}' for t in [i*.15 for i in range(1,152)]),RED,.7)+tx(158,32.5,'B','#5570a0')
FIG(s,163,58,'Left: a circle, when v is at right angles to B. Right: a helix, when it is not',.97)
D('The size of the circle and the time',[('The magnetic force acts as the centripetal force:','qvB = ⟨mv^2¦r⟩'),('So the radius is:','r = ⟨mv¦qB⟩'),('Time for one round:','T = ⟨2πr¦v⟩ = ⟨2πm¦qB⟩')])
BOX('r = ⟨mv¦qB⟩       T = ⟨2πm¦qB⟩       f = ⟨qB¦2πm⟩       ω = ⟨qB¦m⟩')
M('v is not there in T. This surprise makes the cyclotron possible.')
L(['A faster particle makes a **bigger** circle but takes the **same time**.','T and f depend only on ⟨q¦m⟩ and B. f is the **cyclotron frequency**.','If \\v{v} is **not** perpendicular to \\v{B}, split it. The part across the field makes a circle; the part along the field carries the particle forward at a steady speed. Together they make a **helix**. The forward distance in one round is the **pitch**.'])
E('An electron moves in a circle of radius 2.50 mm, at right angles to a field of 0.500 T. Find its speed.','r = 2.5 × 10^{-3} m, B = 0.5 T, m = 9.11 × 10^{-31} kg','v = ⟨qBr¦m⟩','v = ⟨1.6 × 10^{-19} × 0.5 × 2.5 × 10^{-3}¦9.11 × 10^{-31}⟩','v = 2.195 × 10^8 m s^{-1}. (So close to the speed of light, this simple formula is only roughly true)','How fast on this little track?')
E('A proton moves in a field \\v{B} = 0.500\\h{i} T with \\v{v} = (1.95 × 10^5 \\h{i} + 2.00 × 10^5 \\h{k}) m s^{-1}. Find (a) its acceleration at the start, (b) the shape, radius and pitch of its path.','q = 1.6 × 10^{-19} C, m = 1.67 × 10^{-27} kg','\\v{F} = q(\\v{v} × \\v{B});   R = ⟨mv_z¦qB⟩;   pitch = v_xT',['\\v{F} = 1.6 × 10^{-19} × 2 × 10^5 × 0.5 \\h{j} = 1.6 × 10^{-14} \\h{j} N   (as \\h{k} × \\h{i} = \\h{j})','a = ⟨1.6 × 10^{-14}¦1.67 × 10^{-27}⟩ = 9.58 × 10^{12} m s^{-2}','R = ⟨1.67 × 10^{-27} × 2 × 10^5¦1.6 × 10^{-19} × 0.5⟩ = 4.18 × 10^{-3} m','T = ⟨2π × 1.67 × 10^{-27}¦1.6 × 10^{-19} × 0.5⟩ = 13.1 × 10^{-8} s','pitch = 1.95 × 10^5 × 13.1 × 10^{-8}'],'(a) 9.58 × 10^{12} \\h{j} m s^{-2};  (b) a helix of radius 4.18 mm and pitch 25.5 mm')
s=ds(14,5,8,4,17,9)+ln(14,38,146,38,INK,.4)+pt('M34,38 A30,30 0 0 1 94,38',RED,.7)+pt('M34,38 A33,33 0 0 1 100,38',BLU,.7)+ar(34,46,34,39,GRN,.7)+tx(30,46,'v',GRN)+tx(88,44,'235',RED,z=3.6)+tx(104,44,'238',BLU,z=3.6)
E('Uranium ions of masses 3.90 × 10^{-25} kg (235) and 3.95 × 10^{-25} kg (238), each with charge e, enter a field of 0.500 T normally at 1.00 × 10^5 m s^{-1}. Find (a) the distance between them after half a circle and (b) the time each takes.','q = 1.6 × 10^{-19} C','r = ⟨mv¦qB⟩,   distance = 2r_{238} − 2r_{235},   t = ⟨πr¦v⟩',['r_{235} = ⟨3.90 × 10^{-25} × 10^5¦1.6 × 10^{-19} × 0.5⟩ = 48.8 cm,   r_{238} = 49.4 cm','distance = 98.8 − 97.6 = 1.2 cm','t = ⟨π × 0.488¦10^5⟩ = 15.3 × 10^{-6} s   and   ⟨π × 0.494¦10^5⟩ = 15.5 × 10^{-6} s'],'(a) about 1.2 cm;  (b) 15.3 μs and 15.5 μs. (Dividing only the straight distance by the speed gives 9.76 μs and 9.88 μs, but the ion really travels along the curve)','Sorting atoms by their mass')
FIG(s,158,49,'A tiny difference in mass becomes a gap you can see: a mass spectrometer')
R('Can you do these?',[('A proton and an alpha particle enter the same field with the same speed. Compare the radii.','r ∝ ⟨m¦q⟩: 1 : 2'),
('The speed of an electron in a field is doubled. What happens to r and T?','r doubles, T stays the same')])

# 16
P('An electric field can push a charge down. A magnetic field can push it up. What if we use **both at once**?')
H('A gate that opens for one speed only')
P('In some buildings, a rotating door lets you in only if you walk at the right pace. Too fast or too slow and you get stuck. Crossed electric and magnetic fields make such a door for charges.')
s=xs(28,4,11,6,10,9)+rc(30,8,96,3,'#f6b9b0',RED)+rc(30,42,96,3,'#b9cdf2',BLU)+''.join(ar(x,12,x,41,RED,.3) for x in(40,58,100,118))+pos(78,26,2.4)+ar(81,26,100,26,GRN,.7)+tx(94,24,'v',GRN)+ar(78,23,78,13,BLU,.7)+tx(86,16,'qvB',BLU)+ar(78,29,78,39,RED,.7)+tx(84,38,'qE',RED)+ln(8,26,75,26,INK,.35,'1.4 1.2')+tx(12,23.5,'beam',z=3.7)+tx(136,28,'E ↓',RED,'start')
FIG(s,158,54,'Draw this: a velocity selector. B goes into the page')
D('When does it go straight?',[('The electric force qE is down and the magnetic force qvB is up. For no bending:','qE = qvB'),('So only one speed passes straight:','v = ⟨E¦B⟩')])
BOX('v = ⟨E¦B⟩')
P('The speed does **not** depend on the mass or the charge. Slower ones bend towards \\v{E}, faster ones the other way. This **velocity selector** is used in the Bainbridge mass spectrometer to separate isotopes.')
E('In a selector E = 6.0 × 10^6 N C^{-1} and B = 0.83 T. Will an electron that was accelerated through 200 V go straight? If not, what voltage is needed?','e = 1.6 × 10^{-19} C, m = 9.1 × 10^{-31} kg','v = ⟨E¦B⟩;   eV = ⟨1¦2⟩mv^2',['selected speed: ⟨6.0 × 10^6¦0.83⟩ = 7.23 × 10^6 m s^{-1}','for 200 V:  v = √{⟨2 × 1.6 × 10^{-19} × 200¦9.1 × 10^{-31}⟩} = 8.39 × 10^6 m s^{-1}','needed:  V = ⟨mv^2¦2e⟩ = ⟨9.1 × 10^{-31} × (7.23 × 10^6)^2¦2 × 1.6 × 10^{-19}⟩'],'It is too fast and bends to the side of the magnetic force. The right voltage is 148.65 V','Will it pass the gate?')
MC('An electron crosses a charged capacitor of plate length l and charge density σ in a straight line, because a magnetic field B is also present. The time it takes is',['ε_0 ⟨elB¦σ⟩','ε_0 ⟨lB¦σl⟩','ε_0 ⟨lB¦eσ⟩','ε_0 ⟨lB¦σ⟩'],3,'E = ⟨σ¦ε_0⟩ and v = ⟨E¦B⟩ = ⟨σ¦ε_0B⟩. So t = ⟨l¦v⟩ = ⟨ε_0lB¦σ⟩. The charge e cannot appear, as it cancels.')
R('Your turn',[('E = 3 × 10^5 V m^{-1} and B = 0.1 T. Which speed passes straight?','3 × 10^6 m s^{-1}'),
('A proton and an electron with the same speed ⟨E¦B⟩ enter. What happens?','Both go straight.')])

# 17
P('Remember the surprise? A charge takes the same time for a small circle and a big one. An American scientist, Lawrence, saw a machine in that sentence.')
H('Many small pushes: the cyclotron')
P('Push a child on a swing gently, once in each round, at the right moment. After many pushes the swing goes very high. The **cyclotron** does this to charged particles.')
def sp():
    o='';y=40;x=72;r=3.2;side=1
    P_=[(72,40)]
    for i in range(11):
        c=P_[-1][1]-side*0 
        r=3+i*2.55
        y0=P_[-1][1];d=1 if i%2==0 else -1
        yc=y0-d*r
        for k in range(1,13):
            a=pi*k/12;P_.append((72+(1.2 if d>0 else -1.2)+d*r*sin(a),yc+d*r*cos(a)))
    return pt('M'+' L'.join(f'{a:.1f},{b:.1f}' for a,b in P_),RED,.55),P_[-1]
_s,_e=sp()
s=pt('M70,8 A33,33 0 0 0 70,74',INK,.9)+ln(70,8,70,74,INK,.9)+pt('M75,8 A33,33 0 0 1 75,74',INK,.9)+ln(75,8,75,74,INK,.9)+_s+dot(72.4,40,1.2)+tx(48,14,'D_1')+tx(97,14,'D_2')+wr((40,58),(30,66),(30,84),(66,84))+wr((105,58),(115,66),(115,84),(80,84))+cr(73,84,4,'#fff')+pt('M70.4,84 q1.3,-2.6 2.6,0 q1.3,2.6 2.6,0',INK,.5)+tx(73,94,'high frequency supply',z=3.7)+ar(73,38,130,20,INK,.25)+tx(133,20,'source S',a='start',z=3.7)+tx(118,44,'B normal to the page',a='start',z=3.7)
FIG(s,163,97,'Draw this: two Dees, a gap, and a growing spiral',.97)
L(['**Principle:** a charged particle moving at right angles to a magnetic field feels the Lorentz force and goes round in a circle.','**Construction:** two hollow, D-shaped metal boxes (**Dees**) stand face to face with a small gap, in an evacuated chamber. A strong magnetic field is normal to the Dees. The source S is at the centre, and the Dees are joined to a high-frequency alternating voltage.'])
D('How it works',[('A positive ion leaves S and is pulled into the Dee that is negative at that moment. Inside the Dee there is no electric field. The magnetic field bends it into a half circle.',''),('When it comes back to the gap, the voltage has just reversed. So it is pulled across the gap again, and goes faster.',''),('As r = ⟨mv¦qB⟩, a faster ion makes a bigger half circle. The path is a **spiral**.',''),('Near the edge a deflecting plate takes it out to hit the target.','')])
P('**Resonance condition:** the frequency of the voltage must equal the frequency of revolution of the ion:',True)
BOX('f_{osc} = ⟨qB¦2πm⟩       T = ⟨2πm¦qB⟩       KE = ⟨q^2B^2r^2¦2m⟩')
L(['**Limits:** (a) the speed of the ion cannot be increased without end; (b) electrons cannot be accelerated in it; (c) uncharged particles cannot be accelerated.'])
E('A cyclotron uses 1 T to accelerate protons. How often must the electric field between the Dees change?','q = 1.6 × 10^{-19} C, m = 1.67 × 10^{-27} kg','f = ⟨qB¦2πm⟩','f = ⟨1.6 × 10^{-19} × 1¦2π × 1.67 × 10^{-27}⟩','f = 15.3 × 10^6 Hz = 15.3 MHz','Pushing at the right moment')
P('**Good news from the laboratory.** Deuterons from a cyclotron hit a beryllium target and give fast neutrons. These are used to kill cancer cells.')
R('Pick up your pen',[('Which part of the cyclotron makes the ion faster, the electric field or the magnetic field?','Only the electric field in the gap. The magnetic field only bends the path.'),
('The same cyclotron is used for deuterons (same charge, double mass). What must be the frequency?','Half: 7.6 MHz')])

# 18
P('A current is only a crowd of moving charges. If each is pushed sideways, the whole **wire** must be pushed.')
H('A wire that jumps')
P('Put a wire between the poles of a strong magnet and switch on the current. The wire jumps! Every fan, mixer and electric scooter lives on this jump.')
D('Adding the pushes on all the electrons',[('One electron drifting with v_d feels a force −e(\\v{v}_d × \\v{B}). A small length dl of area A has nA dl electrons:','d\\v{F} = −enA dl (\\v{v}_d × \\v{B})'),('But −enA\\v{v}_d dl is just the current element I d\\v{l}:','d\\v{F} = I d\\v{l} × \\v{B}'),('For a straight wire of length l in a uniform field:','\\v{F} = I\\v{l} × \\v{B}')])
BOX('F = BIl sin θ')
L(['θ is the angle between the wire and the field. Zero when the wire lies **along** the field, greatest (BIl) at **right angles**.','**Fleming’s left hand rule:** stretch the forefinger, middle finger and thumb of the **left** hand at right angles to one another. If the forefinger points along the magnetic field and the middle finger along the current, the thumb gives the direction of the force.'])
s=ln(20,40,82,40,INK,.4)+ln(20,40,70,4,INK,.6)+outt(48,18.4,2.6,ORG)+ar(48,16,48,3,BLU,.6)+tx(52,5,'B',BLU)+ar(48,21,48,34,GRN,.6)+tx(54,33,'mg',GRN)+ar(51,18.4,67,18.4,RED,.7)+tx(73,20,'BIl',RED)+tx(30,38,'45°',z=3.7)
s+=rc(98,2,54,3,'#d8c49a')+ln(104,5,104,34)+ln(146,5,146,34)+rc(104,33,42,3,'#f3c0b8',RED,.5)+xs(100,16,6,4,10,8)+tx(155,28,'B',c='#5570a0',a='start')+ar(116,42,134,42,ORG,.7)+tx(138,43.5,'I',ORG)+ar(125,32,125,20,RED,.7)+tx(130,24,'F',RED)
E('A metal rod of mass 0.25 kg per metre lies on a smooth slope of 45°. A vertical field of 0.25 T acts. What current keeps the rod from sliding?','⟨m¦l⟩ = 0.25 kg m^{-1}, B = 0.25 T','along the slope:  mg sin 45° = BIl cos 45°','I = ⟨m¦l⟩ ⟨g¦B⟩ tan 45° = ⟨0.25 × 9.8¦0.25⟩ × 1','I = 9.8 A','Holding a rod with a current')
E('A wire of mass 0.2 g per metre hangs from two flexible leads in a field of 1 T going into the page. What current, and in which direction, makes the tension in the leads zero? (g = 10 m s^{-2})','⟨m¦l⟩ = 2 × 10^{-4} kg m^{-1}, B = 1 T','magnetic force up = weight:  BIl = mg','I = ⟨2 × 10^{-4} × 10¦1⟩','I = 2 × 10^{-3} A = 2 mA, from left to right')
FIG(s,163,48,'Left: the rod seen from its end. Right: the hanging wire',.97)
MC('A wire of length l carries a current I along Y in a field \\v{B} = ⟨β¦√{3}⟩ (\\h{i} + \\h{j} + \\h{k}) T. The size of the force on it is',['√{⟨2¦3⟩} βIl','√{⟨1¦3⟩} βIl','√{2} βIl','√{⟨1¦2⟩} βIl'],0,'\\h{j} × (\\h{i} + \\h{j} + \\h{k}) = −\\h{k} + 0 + \\h{i}, whose size is √{2}. So F = Il × ⟨β¦√{3}⟩ × √{2} = √{⟨2¦3⟩} βIl.')
T('Two wires that talk to each other')
P('A current makes a field. A current in a field feels a force. So two wires side by side must push or pull each other!')
s=ln(34,4,34,48,ORG,1)+ln(66,4,66,48,ORG,1)+ar(34,14,34,6,ORG,1)+ar(66,14,66,6,ORG,1)+tx(28,9,'I_1',ORG)+tx(72,9,'I_2',ORG)+ar(35,28,45,28,RED,.8)+ar(65,28,55,28,RED,.8)+tx(41,25.5,'F',RED,z=3.8)+tx(59,25.5,'F',RED,z=3.8)+ar(50,44,34,44,INK,.3)+ar(50,44,66,44,INK,.3)+tx(50,42.5,'r')+tx(50,56,'same direction: attract')
s+=ln(110,4,110,48,ORG,1)+ln(136,4,136,48,ORG,1)+ar(110,14,110,6,ORG,1)+ar(136,38,136,46,ORG,1)+tx(104,9,'I_1',ORG)+tx(142,45,'I_2',ORG)+ar(109,28,98,28,RED,.8)+ar(137,28,148,28,RED,.8)+tx(103,25.5,'F',RED,z=3.8)+tx(143,25.5,'F',RED,z=3.8)+tx(123,56,'opposite: repel')
FIG(s,158,59,'Draw this: friends when parallel, enemies when opposite')
D('How strong is the pull?',[('The field of wire A at wire B:','B_1 = ⟨μ_0I_1¦2πr⟩'),('The force on a length l of wire B in this field:','F = B_1I_2l = ⟨μ_0I_1I_2¦2πr⟩ l'),('For each metre (and wire A feels the same, by Newton’s third law):','⟨F¦l⟩ = ⟨μ_0I_1I_2¦2πr⟩')])
BOX('⟨F¦l⟩ = ⟨μ_0I_1I_2¦2πr⟩')
L(['**One ampere** is that constant current which, when passed through each of two infinitely long parallel straight conductors kept one metre apart in vacuum, makes each feel a force of 2 × 10^{-7} newton per metre length.','Since 2019 the ampere has been fixed in a new way, through the value of the elementary charge e.'])
R('Now you try',[('Two parallel wires 10 cm apart carry 5 A and 10 A in the same direction. Find the force on each metre.','2 × 10^{-7} × ⟨50¦0.1⟩ = 10^{-4} N, attraction'),
('A 0.5 m wire carrying 4 A is at 30° to a field of 0.2 T. Find the force.','0.2 × 4 × 0.5 × 0.5 = 0.2 N')])

# 19
P('One straight wire jumps. Bend it into a rectangle: one side jumps up, the opposite side jumps down. What will the rectangle do?')
H('The secret of the motor')
P('Pedalling a cycle: one foot pushes down in front, the other comes up behind, and the wheel turns. The two sides of a current loop work like two feet.')
s=ln(18,14,18,46,INK,.25,'1.2 1.2')+ln(20,12,96,40,ORG,1.2)+outt(20,12,2.4)+inn(96,40,2.4)+dot(58,26)+tx(58,31.5,'O')+ar(20,9,20,-6,RED,.8)+tx(28,-3,'F = BIa',RED,'start')+ar(96,43,96,58,RED,.8)+tx(100,57,'F = BIa',RED,'start')+ar(58,26,66,4,GRN,.7)+tx(69,6,'n',GRN)+ln(58,26,96,26,INK,.3,'1.2 1.2')+pt('M74,26 A16,16 0 0 0 63.5,11',INK,.35)+tx(75,17,'θ')+ar(118,26,142,26,BLU,.8)+tx(146,27.5,'B',BLU)
FIG('<g transform="translate(0,8)">'+s+'</g>',158,68,'Draw this: the loop seen from its edge. Its side of length a goes into the page')
D('Two feet on the pedal',[('A rectangular loop has sides a and b. On the two sides of length a the forces are equal and opposite, but not in the same line:','F = BIa'),('On the two sides of length b the forces are equal, opposite and in the same line, so they cancel.',''),('Each force F is at a distance ⟨b¦2⟩ sin θ from the axis, so:','τ = 2 × BIa × ⟨b¦2⟩ sin θ = BI(ab) sin θ')])
BOX('τ = NIAB sin θ       \\v{τ} = \\v{p}_m × \\v{B}')
S('N is the number of turns, A = ab is the area and θ is the angle between the **normal** to the loop and the field.')
L(['The **net force is zero**, but the torque is not.','Plane of the loop **parallel** to B (θ = 90°): torque is greatest, NIAB.','Plane **perpendicular** to B (θ = 0° or 180°): torque is zero.'])
MC('Three wires of equal length are bent into a circle, a semicircle and a square. They carry equal currents in the same field. The greatest torque can act on the',['circle','semicircle','square','all of them equally'],0,'Torque depends on the area. For a fixed length of wire, the circle has the largest area.')
MC('A disc of radius R has a surface charge density σ and spins with angular speed ω about its axis. It is in a field B perpendicular to this axis. The torque on it is',['⟨1¦4⟩ σωπBR','⟨1¦2⟩ σωπBR^2','⟨1¦4⟩ σωπBR^3','⟨1¦4⟩ σωπBR^4'],3,'A ring of radius r and width dr carries dq = σ2πr dr and acts as a current ⟨ω¦2π⟩ dq. Its moment is ⟨ω¦2⟩ r^2 dq. Adding from 0 to R gives p_m = ⟨1¦4⟩ σωπR^4. Then τ = p_mB. Units also tell the answer: only R^4 fits.')
E('A circular coil carries 3 A in a uniform field of 0.2 T, with its plane perpendicular to the field. Its wire has a cross-section of 0.1 cm^2 and 10^{28} free electrons in each m^3. Find (a) the torque, (b) the total force on the coil, (c) the average force on each electron.','B = 0.2 T, I = 3 A, area of wire = 10^{-5} m^2','τ = NIAB sin θ;   F(electron) = ev_dB,  with v_d = ⟨I¦neA⟩',['θ = 0°, so τ = 0','forces on opposite parts cancel, so the total is 0','F = ⟨BI¦nA⟩ = ⟨0.2 × 3¦10^{28} × 10^{-5}⟩'],'(a) zero;  (b) zero;  (c) 0.6 × 10^{-23} N','A quiet coil')
s=pt('M14,50 L14,8 L84,50 Z',INK,.5,'rgba(224,170,80,.35)')+cr(49,17,11,'rgba(200,60,60,.25)',RED,.7)+f'<g transform="rotate(31 49 17)">{ln(37,17,61,17,ORG,1.1)}</g>'+dot(43.4,26.6)+tx(38,31,'contact',z=3.3)+ar(49,17,49,40,GRN,.7)+tx(55,39,'mg',GRN)+ar(98,40,98,14,BLU,.8)+tx(103,17,'B',BLU)+tx(70,48,'θ')
E('A ball of mass 100 g and radius 20 cm has a flat coil of 5 turns wound tightly round its middle. It rests on a rough slope with the plane of the coil parallel to the slope. A field of 0.5 T acts straight up. What current keeps the ball from rolling? (g = 10 m s^{-2})','m = 0.1 kg, R = 0.2 m, N = 5, B = 0.5 T','about the contact point:  mgR sin θ = N I πR^2 B sin θ','I = ⟨mg¦NπRB⟩ = ⟨0.1 × 10¦5 × π × 0.2 × 0.5⟩','I = ⟨2¦π⟩ A = 0.64 A. The slope angle cancels','A ball held by a current')
FIG(s,116,54,'The weight tries to roll it down; the coil tries to turn it back')
R('Before you turn the page',[('A coil of 100 turns and area 20 cm^2 carries 1 A in a field of 0.5 T. Find the greatest torque.','100 × 1 × 2 × 10^{-3} × 0.5 = 0.1 N m'),
('In what position will a free current loop come to rest?','With its normal along the field, its plane perpendicular to B')])

# 20
P('If the turning of a coil grows with the current, then the turning can **measure** the current. That is how the most sensitive needle in the laboratory was born.')
H('The needle that feels a millionth of an ampere')
s=pt('M31,16 A20,20 0 0 0 31,56 L4,56 L4,16 Z',RED,.5,'#f3b5ab')+pt('M79,16 A20,20 0 0 1 79,56 L106,56 L106,16 Z',BLU,.5,'#b9cdf2')+tx(10,53,'N',RED)+tx(100,53,'S',BLU)+cr(55,36,11,'#c9c9d6',INK,.5)+rc(38,20,34,32,'none',ORG,1.1)+ln(55,20,55,4,INK,.5)+rc(52,8,6,5,'#e8f2ff',INK,.4)+ln(55,52,55,56,INK,.4)+pt('M55,56 l3,1.5 l-6,2 l6,2 l-6,2 l3,1.5',INK,.45)+ln(55,65,55,68,INK,.4)+rc(49,0,12,4,'#d8c49a')
s+=ar(118,2,63,2,INK,.25)+tx(121,3.5,'torsion head',a='start',z=3.7)+ar(118,10.5,60,10.5,INK,.25)+tx(121,12,'small mirror',a='start',z=3.7)+ar(118,18,56,15,INK,.25)+tx(121,19.5,'phosphor bronze strip',a='start',z=3.7)+ar(118,28,73,28,INK,.25)+tx(121,29.5,'coil of many turns',a='start',z=3.7)+ar(118,38,67,38,INK,.25)+tx(121,39.5,'soft iron core',a='start',z=3.7)+ar(118,62,60,60,INK,.25)+tx(121,63.5,'hair spring',a='start',z=3.7)
FIG(s,163,71,'Draw this with labels: the moving coil galvanometer',.97)
L(['**Principle:** a current-carrying loop in a uniform magnetic field experiences a torque.','**Construction:** a rectangular coil of many turns of fine insulated copper wire on a light metal frame hangs between the curved poles of a horse-shoe magnet, with a soft iron cylinder inside it. A fine strip of **phosphor bronze** holds it from above, and a hair spring is below. A small mirror on the strip, with a lamp and scale, shows the turn.','**Why curved poles?** They make a **radial field**: the plane of the coil is always parallel to B. So sin θ is always 1, and the scale is even.'])
D('Current becomes an angle',[('The deflecting torque on the coil:','τ = NABI'),('The strip twists back with a torque proportional to the twist:','τ = Kθ'),('At rest the two are equal:','I = ⟨K¦NAB⟩ θ = Gθ')])
BOX('I = Gθ       G = ⟨K¦NAB⟩')
S('K is the couple for unit twist, and G is the **galvanometer constant** or current reduction factor.')
L(['**Figure of merit:** the current that gives a deflection of one scale division.','**Current sensitivity:** the deflection for unit current.  I_s = ⟨θ¦I⟩ = ⟨NAB¦K⟩ = ⟨1¦G⟩.','**Voltage sensitivity:** the deflection for unit voltage.  V_s = ⟨θ¦V⟩ = ⟨NAB¦KR_g⟩ = ⟨I_s¦R_g⟩.','To make it more sensitive: increase N, A or B, or decrease K. Phosphor bronze is used because its K is very small.'])
E('A galvanometer coil has 5 turns, each of area 2 × 10^{-2} m^2, in a field of 4 × 10^{-2} Wb m^{-2}. K = 4 × 10^{-9} N m per degree. (a) Find the current sensitivity in divisions per μA. (b) Find the voltage sensitivity if 25 mV gives the full scale of 50 divisions. (c) Find its resistance.','','I_s = ⟨NAB¦K⟩,   V_s = ⟨θ¦V⟩,   R_g = ⟨I_s¦V_s⟩',['I_s = ⟨5 × 2 × 10^{-2} × 4 × 10^{-2}¦4 × 10^{-9}⟩ = 10^6 divisions per ampere','V_s = ⟨50¦25 × 10^{-3}⟩ = 2 × 10^3 divisions per volt','R_g = ⟨10^6¦2 × 10^3⟩'],'(a) 1 division per μA;  (b) 2 × 10^3 divisions per volt;  (c) 500 Ω = 0.5 kΩ','How sensitive is it?')
E('The resistance of a galvanometer is doubled to raise its current sensitivity by 50%. By how much does its voltage sensitivity change?','new I_s = 1.5I_s, new R_g = 2R_g','V_s = ⟨I_s¦R_g⟩','new V_s = ⟨1.5I_s¦2R_g⟩ = ⟨3¦4⟩ V_s','it falls by 25%')
R('Can you do these?',[('The number of turns is doubled with the same kind of wire. What happens to I_s and V_s?','I_s doubles. R_g also doubles, so V_s stays the same.'),
('Why is the core made of soft iron?','It makes the field stronger and radial.')])

# 21
P('This needle is so delicate that a torch cell can break it. How can it measure the 5 amperes of a heater, or the 230 volts of the mains?')
H('One needle, two jobs')
P('A small boat can’t carry a crowd, so you build a wide bridge next to it for most of the people. That is an **ammeter**. A small shop can’t face a rush, so you put a narrow gate before it. That is a **voltmeter**.')
s=wr((6,30),(20,30))+ln(20,30,34.4,30)+mt(38,30)+ln(41.6,30,56,30)+wr((56,30),(70,30))+wr((20,30),(20,12))+rz(20,12,56,12,'S')+wr((56,12),(56,30))+ar(9,30,16,30,RED,.6)+tx(12,27,'I',RED,z=3.8)+tx(28,36,'I_g',RED,z=3.8)+tx(12,18,'I − I_g',RED,z=3.6)+tx(38,46,'ammeter: small S beside')
s+=wr((88,22),(102.4,22))+mt(106,22)+ln(109.6,22,120,22)+rz(120,22,142,22,'R_h')+ln(142,22,152,22)+ar(90,22,98,22,RED,.6)+tx(94,19,'I_g',RED,z=3.8)+wr((94,22),(94,34),(146,34),(146,22),w=0)+tx(120,46,'voltmeter: large R_h in line')
FIG(s,158,49,'Draw both')
D('Galvanometer to ammeter',[('Join a **low** resistance S (a **shunt**) in **parallel**. Both have the same voltage:','I_gR_g = (I − I_g)S'),('So:','S = ⟨I_g¦I − I_g⟩ R_g'),('Resistance of the ammeter:','R_a = ⟨R_gS¦R_g + S⟩,  very small')])
D('Galvanometer to voltmeter',[('Join a **high** resistance R_h in **series**. The current is I_g everywhere:','V = I_g(R_g + R_h)'),('So:','R_h = ⟨V¦I_g⟩ − R_g'),('Resistance of the voltmeter:','R_v = R_g + R_h,  very large')])
BOX('S = ⟨I_gR_g¦I − I_g⟩       R_h = ⟨V¦I_g⟩ − R_g')
TAB([['','Ammeter','Voltmeter'],['Joined in the circuit','in **series**','in **parallel**'],['Resistance','low, so that it does not reduce the current','high, so that it draws almost no current'],['Ideal value','zero','infinite'],['To make the range n times','S = ⟨R_g¦n − 1⟩','R_h = (n − 1)R_g']])
AN('Is an ammeter connected in series or in parallel? Why?','In series. The current to be measured must pass through it. Its resistance is very low, so it hardly changes the current. If it were joined in parallel, a very large current would rush through it and burn it.')
E('A galvanometer of 50 Ω gives full scale for 1 mA. How will you make it read (a) up to 1 A, (b) up to 10 V?','R_g = 50 Ω, I_g = 10^{-3} A','S = ⟨I_gR_g¦I − I_g⟩,   R_h = ⟨V¦I_g⟩ − R_g',['(a) S = ⟨10^{-3} × 50¦1 − 0.001⟩ = 0.05 Ω','(b) R_h = ⟨10¦10^{-3}⟩ − 50'],'(a) 0.05 Ω in parallel;  (b) 9950 Ω in series','Give the needle a helper')
R('Your turn',[('A voltmeter of range 5 V and resistance 1000 Ω must read up to 20 V. What must be added?','(4 − 1) × 1000 = 3000 Ω in series'),
('An ammeter reads slightly less than the true current. Why?','Its own small resistance reduces the current a little.')])

# end
H('Mind the step! Places where good students slip')
L(['**Dip** is measured from the horizontal, not the vertical.','**Cutting a magnet:** along the length halves the pole strength; across halves the length.','**Axial and equatorial fields** of a magnet point in opposite directions.','**Sign in U = −p_mB cos θ.** The stable position has the **lowest** energy, −p_mB.','**Lines inside** a magnet go from S to N.','**Straight wire:** B ∝ ⟨1¦r⟩, not ⟨1¦r^2⟩. The ⟨1¦r^2⟩ is for one small element.','**Semicircle** gives half, quarter circle gives one fourth of ⟨μ_0I¦2R⟩.','**Turns per metre:** change “per cm” before using n.','**Magnetic force does no work.** Speed stays, direction changes.','**Angle in τ = NIAB sin θ** is from the normal. Plane parallel to B means θ = 90°.','**Left hand** for force on a current; **right hand** for the field of a current.','**Shunt in parallel, high resistance in series.** Do not mix them.'])
H('Four locks to open')
P('For the first two, choose: (a) both lines are true and the second explains the first; (b) both are true but the second does not explain the first; (c) the first is true, the second is false; (d) the first is false, the second is true.')
R('Take your time',[('**Assertion:** A magnetic field can bend the path of an electron.  **Reason:** A magnetic field can increase the kinetic energy of an electron.','(c). It does no work.'),
('**Assertion:** Two parallel wires with currents in the same direction attract each other.  **Reason:** Each wire lies in the magnetic field of the other.','(a)'),
('A wire of length 2πr carries I. It is bent into (i) a circle of one turn, (ii) a circle of two turns. Compare the magnetic moments.','Area becomes one fourth, turns double: 2 : 1'),
('A proton (charge e, mass m) and an alpha particle (2e, 4m) are accelerated through the same voltage and enter the same field. Compare the radii.','r = ⟨1¦B⟩ √{⟨2mV¦q⟩}: 1 : √{2}')])
H('Take your pencil and underline these')
P('A star (★) marks a likely long answer. Learn it with its diagram.')
L(['★ Earth’s magnetic field; declination, dip, B_H','Pole strength, magnetic moment, magnetic flux, Coulomb’s law of magnetism','★ Field of a bar magnet on the axial line; ★ on the equatorial line','★ Torque on a magnet in a uniform field; potential energy','Permeability, magnetisation, susceptibility; χ_m = μ_r − 1','★ Dia, para and ferromagnetic materials; Curie’s law; Curie–Weiss law','★ Hysteresis; soft and hard materials','Oersted’s experiment; thumb rule; cork screw rule; Biot–Savart law','★ Field of a long straight wire; ★ field on the axis of a coil','★ Tangent law and tangent galvanometer','Current loop as a magnet; ★ magnetic moment of a revolving electron; Bohr magneton','★ Ampère’s law: straight wire, solenoid, toroid','★ Lorentz force; ★ motion in a uniform field; velocity selector; ★ cyclotron','★ Force on a current-carrying conductor; Fleming’s left hand rule','★ Force between parallel currents; definition of ampere','★ Torque on a current loop; ★ moving coil galvanometer','★ Galvanometer into ammeter and voltmeter'])
