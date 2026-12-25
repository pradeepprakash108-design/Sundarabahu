from lib import *
from math import *
# ---------- opening
add('title',mm('Electrostatics'),True)
add('subt',mm('The quiet charges that run a noisy world'),True)
P('Physics does not begin in a laboratory. It begins at home, in the bus, and in your pocket. Read these four small scenes first. The whole lesson is hiding inside them.')
M('Rub a plastic scale on dry hair and try it tonight.')
T('The comb that picks up paper')
P('Comb your dry hair and bring the comb near tiny bits of paper. They jump to it! The comb took some electrons from your hair. Things that have extra or missing electrons can pull and push **without touching**.')
T('The torch in a dark street')
P('Hold a torch close to a wall: the spot is small and bright. Walk back: the light spreads and becomes weak. Go twice as far and the light on each part becomes one fourth. Electric force also becomes weak in the same way.')
T('The water tank on the terrace')
P('Water in the terrace tank runs down by itself. To take it up again, a motor must do work. Charges also have “high places” and “low places”. We call this height **electric potential**.')
T('The flash of a phone camera')
P('A phone battery gives energy slowly. But the flash needs it all in one blink. So a small part inside the phone collects charge first and then throws it out at once. That part is a **capacitor**.')
P('Tag, torch, tank and flash: **charge, force, potential, capacitor**. Keep these four pictures in mind as you turn the page.')

# ---------- 1 charge
H('The invisible tag on everything')
P('Think of charge as a tag that nature puts on particles. A proton wears a **+** tag, an electron wears a **−** tag, and a neutron wears no tag. When we rub two things, electrons move from one to the other. No new charge is made.')
SEE('Have you met this already?',['The crackle when you pull off a sweater in the dark.','Dust that sticks to a TV screen or to the edges of a running fan.','A balloon rubbed on hair that stays on the wall.','A tiny shock from a car door on a dry day.'])
P('Long ago the Greeks rubbed **amber** (a hard yellow tree resin) with fur and saw it pick up leaves and dust. Later people saw the same thing with a glass rod rubbed with silk. Benjamin Franklin named the two kinds of charge **positive** and **negative**.')
L(['Glass rubbed with silk becomes **positive**. Rubber or amber rubbed with fur becomes **negative**.','Charging by rubbing is called **triboelectric charging**.','If the net charge of a body is zero, it is **electrically neutral**.','Tension, friction and the push of the floor on your feet all come from electric forces between atoms. Among everyday forces, only gravity is different.'])
M('Rubbing moves electrons, never protons.')
L(['**Electrostatics** is the study of charges at rest.',
'Like charges repel. Unlike charges attract.',
'SI unit of charge: **coulomb (C)**. Charge is a scalar.',
'**Conservation:** the total charge of an isolated system stays constant. Charge can only be shifted, not created or destroyed.',
'**Quantisation:** any charge is a whole-number multiple of the basic charge e.'])
BOX('q = n e',True)
S('q is the charge, n = 0, ±1, ±2, … and e = 1.6 × 10^{-19} C.')
E('Rubbing two objects gives each a charge of 50 nC. How many electrons moved?','q = 50 × 10^{-9} C,  e = 1.6 × 10^{-19} C','n = ⟨q¦e⟩','n = ⟨50 × 10^{-9}¦1.6 × 10^{-19}⟩','n = 3.125 × 10^{11} electrons','Let us count the electrons')
E('How many electrons are there in one coulomb of negative charge?','q = 1 C (size),  e = 1.6 × 10^{-19} C','n = ⟨q¦e⟩','n = ⟨1¦1.6 × 10^{-19}⟩','n = 6.25 × 10^{18} electrons')
AN('If someone asks you: what is meant by quantisation of charge?','The charge q on any object is a whole-number multiple of the basic charge e. That is, q = ne, where n = 0, ±1, ±2, … and e = 1.6 × 10^{-19} C. Robert Millikan found this value of e by experiment.')
Q('Let us think a little further',[('A body is charged with −e. Can it lose half an electron?','No. An electron cannot be cut. Charge changes only in steps of e.'),
('Then why does charge look smooth in a bulb circuit?','The steps are extremely small and there are crores of crores of electrons, so we do not notice them. Sand also looks smooth from far away.')])
R('Pick up your pen',[('Write the basic properties of electric charge in three points.','Charge is a basic property of particles; total charge is conserved; charge is quantised, q = ne.'),
('A glass rod loses 5 × 10^{10} electrons when rubbed with silk. Find the charge on the rod and on the silk.','q = 5 × 10^{10} × 1.6 × 10^{-19} = 8 × 10^{-9} C. Rod +8 nC, silk −8 nC.'),
('Can a body have a charge of 2.4 × 10^{-19} C? Give the reason.','No. n = ⟨2.4¦1.6⟩ = 1.5, which is not a whole number.')])

# ---------- 2 coulomb
P('So charges push and pull. But **how hard**? In 1786 a French scientist measured it. That is our next stop.')
H('A push and a pull through empty space')
P('Two friends standing close can hear each other’s whisper. When they move apart, the whisper dies quickly. The electric force between two charges behaves in the same way.')
SEE('A few pictures to hold in mind',['Two magnets on a table: the nearer they are, the harder the pull.','The smell of hot dosa: strong near the stove, weak in the next room.','A torch spot on a wall: double the distance, one fourth of the brightness.'])
M('Force acts along the line joining the two charges.')
L(['**Coulomb’s law:** the force between two point charges at rest is directly proportional to the product of the charges and inversely proportional to the square of the distance between them.',
'Direction: along the line joining the charges.','SI unit of force: **newton (N)**.','Condition: it is true for **point charges** at rest.'])
BOX('F = @k ⟨q_1q_2¦r^2⟩',True)
S('q_1 and q_2 are the charges, r is the distance between them, and @k = 9 × 10^9 N m^2 C^{-2}. The permittivity of free space is ε_0 = 8.85 × 10^{-12} C^2 N^{-1} m^{-2}.')
FIG(pos(35,12)+pos(120,12)+ln(37.6,12,117.4,12,INK,.35,'1.5 1.5')+ar(32.4,12,16,12,RED,.7)+ar(122.6,12,139,12,RED,.7)+tx(35,20.5,'q_1')+tx(120,20.5,'q_2')+tx(78,10,'r')+tx(22,9,'F_{12}',RED)+tx(133,9,'F_{21}',RED)+ar(45,17.5,58,17.5,GRN)+tx(61,19,'unit vector from q_1 to q_2',GRN,'start',3.8),158,23,'Two like charges push each other away with equal forces')
L(['Double one charge: the force **doubles**. Double both: it becomes **4 times**.','Double the distance: the force becomes **one fourth**. Make it three times: **one ninth**.','Two charges of 1 C each, 1 m apart, would push with 9 × 10^9 N. That is like the weight of about a million tonnes! So in real life we meet only μC and nC.'])
T('Writing it with arrows (vector form)')
F('\\v{F}_{21} = @k ⟨q_1q_2¦r^2⟩ \\h{r}_{12}',True)
L(['\\v{F}_{21} is the force **on q_2 due to q_1**, and \\h{r}_{12} is the unit vector from q_1 to q_2.','The force on q_1 is equal and opposite: \\v{F}_{12} = −\\v{F}_{21}. So Coulomb’s law obeys Newton’s third law.',
'In a medium, the force becomes smaller: F_m = ⟨F¦ε_r⟩, where ε_r is the relative permittivity (dielectric constant). For water, ε_r = 80.'])
L(['For any medium, ε = ε_0ε_r. For air ε_r is almost 1, and for every other medium it is more than 1.','The law is exact only for point charges. We can use it for bigger charged balls if the distance between them is much larger than their size.'])
AN('How would you write Coulomb’s law in vector form in an exam?',['Write \\v{F}_{21} = @k ⟨q_1q_2¦r^2⟩ \\h{r}_{12}.','\\v{F}_{21}: force on q_2 due to q_1.','q_1, q_2: the two point charges;  r: the distance between them.','\\h{r}_{12}: unit vector from q_1 to q_2.','ε_0: permittivity of free space, 8.85 × 10^{-12} C^2 N^{-1} m^{-2}.'])
T('Coulomb force and gravitational force: two cousins')
TAB([['What we compare','Coulomb force','Gravitational force'],['Acts between','charges','masses'],['Nature','attraction or repulsion','always attraction'],['Constant','9 × 10^9 N m^2 C^{-2}, very large','6.67 × 10^{-11} N m^2 kg^{-2}, very small'],['Medium','depends on the medium','does not depend on the medium'],['Moving bodies','magnetic force also appears when charges move','the law stays the same']])
s=''
for i,(t,sg,b) in enumerate((('(a) +2 μC, +3 μC',1,0),('(b) +2 μC, −3 μC',-1,0),('(c) same as (b), in water',-1,1))):
    x=10+i*50
    if b:s+=rc(x-4,3,42,20,'rgba(120,180,230,.25)',BLU,.4)
    s+=ln(x+5,13,x+29,13,INK,.35)+pos(x+5,13)+(pos if sg>0 else neg)(x+29,13)
    if sg>0:s+=ar(x+2.4,13,x-4,13,RED,.7)+ar(x+31.6,13,x+38,13,RED,.7)
    else:s+=ar(x+7.6,13,x+13.5,13,RED,.7)+ar(x+26.4,13,x+20.5,13,RED,.7)
    s+=tx(x+17,29,t,z=3.8)
E('Two charges are at rest, 1 m apart on the x-axis, with q_2 to the right of q_1. Find the force on each when (a) q_1 = +2 μC, q_2 = +3 μC, (b) q_1 = +2 μC, q_2 = −3 μC, (c) the charges of (b) are in water, ε_r = 80.','r = 1 m, \\h{r}_{12} = \\h{i}, @k = 9 × 10^9 N m^2 C^{-2}','\\v{F}_{21} = @k ⟨q_1q_2¦r^2⟩ \\h{r}_{12},   \\v{F}_{12} = −\\v{F}_{21}',['(a) \\v{F}_{21} = ⟨9 × 10^9 × 2 × 10^{-6} × 3 × 10^{-6}¦1^2⟩ \\h{i} = 54 × 10^{-3} \\h{i} N','(b) \\v{F}_{21} = −54 × 10^{-3} \\h{i} N','(c) \\v{F}_{21} = −⟨54 × 10^{-3}¦80⟩ \\h{i} = −0.675 × 10^{-3} \\h{i} N'],'(a) 54 × 10^{-3} N, repel; (b) 54 × 10^{-3} N, attract; (c) 0.675 × 10^{-3} N, attract. The force on q_1 is equal and opposite each time.','A small calculation in three scenes')
FIG(s,158,31,'Look at the arrows first, then at the numbers')
s=rc(20,3,34,3,'#c9c9d6')+ln(37,6,37,42,INK,.3,'1.2 1.2')+ln(37,6,20.3,35)+ln(37,6,53.7,35)+pos(20.3,35)+pos(53.7,35)+tx(33.6,17,'θ')+tx(41,17,'θ')+tx(24,19,'L')+tx(50.5,19,'L')+ln(20.3,41,37,41,INK,.3)+tx(28.6,46,'a')
s+=pos(112,28)+ar(112,25.4,123,6,INK,.6)+ar(114.6,28,114.6,28)*0+ar(109.4,28,92,28,RED,.6)+ar(112,30.6,112,46,GRN,.6)+ln(112,25.4,112,6,INK,.3,'1.2 1.2')+ln(123,6,123,28,INK,.3,'1.2 1.2')+ln(114.6,28,123,28,INK,.3,'1.2 1.2')+tx(127,7,'T')+tx(115,15,'θ')+tx(98,25,'F_e',RED)+tx(118,45,'mg',GRN)+tx(133,29.5,'T sin θ')+tx(103,10,'T cos θ')
E('Two small equal balls, each of mass 1 g, hang from one point by threads 10 cm long. They carry the same charge and rest with each thread at 30° to the vertical. Find the charge on each (g = 10 m s^{-2}).','m = 10^{-3} kg, L = 0.1 m, θ = 30°, distance r = 2L sin θ = 0.1 m','T sin θ = F_e  and  T cos θ = mg.  Divide:  tan θ = ⟨F_e¦mg⟩ = ⟨kq^2¦mg (2L sin θ)^2⟩,  k = @k',['q = 2L sin θ √{⟨mg tan θ¦k⟩}','q = 2 × 0.1 × 0.5 × √{⟨10^{-3} × 10 × 0.577¦9 × 10^9⟩} = 0.1 × 8.01 × 10^{-7}'],'q = 8.01 × 10^{-8} C = 80.1 nC')
FIG(s,158,49,'Left: the two balls. Right: the forces on one ball')
E('In a hydrogen atom the electron and proton are 5.3 × 10^{-11} m apart. Compare the electric and gravitational forces (m_e = 9.1 × 10^{-31} kg, m_p = 1.6 × 10^{-27} kg).','q = 1.6 × 10^{-19} C each, r = 5.3 × 10^{-11} m','F_e = @k ⟨e^2¦r^2⟩,   F_G = ⟨G m_e m_p¦r^2⟩',['F_e = ⟨9 × 10^9 × (1.6 × 10^{-19})^2¦(5.3 × 10^{-11})^2⟩ = 8.2 × 10^{-8} N','F_G = ⟨6.67 × 10^{-11} × 9.1 × 10^{-31} × 1.6 × 10^{-27}¦(5.3 × 10^{-11})^2⟩ = 3.5 × 10^{-47} N'],'⟨F_e¦F_G⟩ is about 2.4 × 10^{39}. Inside an atom, gravity hardly matters')
P('That is why a small comb can lift paper **up** while the whole Earth is pulling the paper **down**.')
E('A body has about 10^{28} electrons. Suppose you and your friend each lose 1% of them and stand 1 m apart. Find the force and compare it with your weight (mass 60 kg).','n = 1% of 10^{28} = 10^{26},  q = 10^{26} × 1.6 × 10^{-19} = 1.6 × 10^7 C','F_e = @k ⟨q^2¦r^2⟩,   W = mg',['F_e = ⟨9 × 10^9 × (1.6 × 10^7)^2¦1^2⟩ = 2.3 × 10^{24} N','W = 60 × 9.8 = 588 N'],'F_e = 23 × 10^{23} N, and ⟨F_e¦W⟩ = 3.9 × 10^{21}. Luckily nature keeps us neutral!')
M('6.67 × 10^{-11} is G, the gravitational constant.')
E('What charge +q must be on the Earth and also on the Moon to balance their gravitational pull? If the distance becomes half, does q change? (m_E = 5.9 × 10^{24} kg, m_M = 7.9 × 10^{22} kg)','electric push = gravitational pull','@k ⟨q^2¦r^2⟩ = ⟨G m_E m_M¦r^2⟩   so   q = √{⟨G m_E m_M¦9 × 10^9⟩}','q = √{⟨6.67 × 10^{-11} × 5.9 × 10^{24} × 7.9 × 10^{22}¦9 × 10^9⟩}','q = 5.87 × 10^{13} C. r cancels, so q does not change')
MC('Two identical metal balls with positive charges q_1 and q_2 are kept a distance r apart. They are made to touch and are put back at the same distance. The force between them will be',['less than before','same as before','more than before','zero'],2,'After touching, each has ⟨q_1 + q_2¦2⟩. When a sum is fixed, the product is greatest if both numbers are equal. Try 2 and 6: before 12, after 4 × 4 = 16. (If q_1 = q_2 already, nothing changes.)')
Q('Pause and wonder',[('Salt breaks up in water but not in air. Why?','Water has ε_r = 80. The pull between the Na^+ and Cl^− ions becomes 80 times weaker, so they come apart.'),
('Our body is full of charges. Why do we not feel electric forces from a friend?','Positive and negative charges in the body are equal, so the net charge is almost zero.')])
R('Now you try',[('Two charges are 10 cm apart. The distance is made 20 cm. What happens to the force?','It becomes one fourth.'),
('Two charges of 1 μC each repel with 0.9 N in air. Find the distance.','r^2 = ⟨9 × 10^9 × 10^{-12}¦0.9⟩ = 0.01, so r = 0.1 m'),
('A force of 0.8 N acts between two charges in air. What is the force when the gap is filled with a liquid of ε_r = 4?','⟨0.8¦4⟩ = 0.2 N')])

# ---------- 3 superposition
P('Two charges are easy. But in real life there are always **many**. Does the third one disturb the first two? Let us see.')
H('When many charges pull together')
P('In tug of war, each child pulls the rope alone. The rope moves according to the **total** of all the pulls. One child’s pull does not change because another child has joined.')
L(['**Superposition principle:** the total force on a charge is the **vector sum** of the forces due to all the other charges.','The force between any two charges is not changed by the presence of others.'],)
BOX('\\v{F}_1 = \\v{F}_{12} + \\v{F}_{13} + \\v{F}_{14} + … + \\v{F}_{1n}',True)
S('\\v{F}_{12} is the force on q_1 due to q_2, and so on.')
import math as _m
c=(79,8);r=34;s=pt(f'M{c[0]-r},{c[1]} A{r},{r} 0 0 0 {c[0]+r},{c[1]}',INK,.4,'none','1.4 1.4')
s=''.join([s]+[ln(c[0],c[1],c[0]+r*cos(radians(a)),c[1]+r*sin(radians(a)),'#8a8aa0',.3,'1 1.2') for a in(0,45,90,135,180)]+[pos(c[0]+r*cos(radians(a)),c[1]+r*sin(radians(a)),2.4) for a in(0,45,90,135,180)])
s+=pos(*c)+tx(79,4,'q')+tx(39,9,'Q',a='end')+tx(119,9,'Q',a='start')+tx(50,38,'Q',a='end')+tx(108,38,'Q',a='start')+tx(84,46,'Q',a='start')+tx(97,6.5,'R')
E('Five equal charges Q sit at equal gaps on a semicircle of radius R. A charge q is at the centre. Find the force on q.','','force from each Q:  F_0 = @k ⟨qQ¦R^2⟩',[ 'the two end charges cancel each other','the two slanting ones give 2F_0 cos 45° = √{2} F_0 along the middle line','the middle charge gives F_0 along the same line'],'F = @k ⟨qQ¦R^2⟩ (1 + √{2}), along the middle line, away from the middle charge','A pretty puzzle, solved by symmetry')
FIG(s,158,47,'Look for pairs that cancel before you calculate')
s=cr(38,27,19,'none',RED,.5)+ln(12,27,70,27,INK,.3)+ln(38,3,38,52,INK,.3)+pos(57,27)+pos(38,8)+pos(19,27)+pos(38,46)+tx(62,24.5,'q_1')+tx(43,7,'q_2')+tx(14,24.5,'q_3')+tx(43,51,'q_4')
s+=pos(105,27)+ar(105,27,123,9,RED,.6)+ar(105,27,123,45,RED,.6)+ar(107.6,27,118,27,RED,.9)+ln(105,27,140,27,INK,.25,'1.2 1.2')+tx(128,9,'F_{14}',RED)+tx(128,47,'F_{12}',RED)+tx(121,25,'F_{13}',RED)+tx(100,31.5,'q_1')+tx(145,28.5,'x')
E('Four charges of +1 μC each are placed at equal gaps on a circle of radius 1 m. Find the total force on q_1.','q_2 and q_4 are √{2} m from q_1;  q_3 is 2 m from q_1','\\v{F}_1 = \\v{F}_{12} + \\v{F}_{13} + \\v{F}_{14}',['F_{13} = ⟨9 × 10^9 × 10^{-12}¦2^2⟩ = 2.25 × 10^{-3} N','F_{12} = F_{14} = ⟨9 × 10^9 × 10^{-12}¦(√{2})^2⟩ = 4.5 × 10^{-3} N','up and down parts cancel; along x:  F_1 = F_{12} cos 45° + F_{13} + F_{14} cos 45°','F_1 = (⟨4.5¦√{2}⟩ + 2.25 + ⟨4.5¦√{2}⟩) × 10^{-3}'],'\\v{F}_1 = 8.61 × 10^{-3} \\h{i} N, along the +x direction')
FIG(s,158,54,'Left: the arrangement. Right: the three pushes on q₁')
s=ln(12,17,146,17,INK,.4)+neg(15,17)+neg(143,17)+pos(79,17,2.2)+ar(76.5,17,64,17,RED,.6)+ar(81.5,17,94,17,RED,.6)+ar(79,14.5,79,3,RED,.6)+ar(79,19.5,79,31,RED,.6)+tx(62,14,'A_1',RED)+tx(96,14,'A_2',RED)+tx(84,5,'B_1',RED)+tx(84,32,'B_2',RED)+tx(74.5,23,'P')+tx(15,24.5,'−q')+tx(143,24.5,'−q')
MC('Two charges −q are fixed. A charge +q is exactly midway, at P. It is moved a little along the arrows. For which directions will it come back (stable)?',['A_1 and A_2','B_1 and B_2','both directions','none'],1,'Move it towards A_1: the nearer −q pulls harder, so it runs away. Move it towards B_1: both charges pull it back to P. So it is stable only along B_1 and B_2.')
FIG(s,158,34,'Which way will the middle charge return?')
R('Before you turn the page',[('Two equal charges Q are fixed. A charge q is exactly midway. What is the force on it?','Zero. The two forces are equal and opposite.'),
('Forces of 3 N and 4 N act on a charge at right angles. Find the net force.','√{3^2 + 4^2} = 5 N, at 53° to the 3 N force'),
('Four equal charges are at the corners of a square, and q is at the centre. One corner charge is removed. Which way is the force on q, if all are positive?','Towards the empty corner. Its size equals the force from one corner charge.')])

# ---------- 4 field
P('Here is a strange thing. The charges never touch each other. Then how does one **know** that the other is there? Michael Faraday had a beautiful answer.')
H('The neighbourhood of a charge')
P('A jasmine flower in a room is not touching you, but you can smell it everywhere near. The flower has changed the space around it. In the same way, a charge changes the space around it. This changed space is the **electric field**.')
M('Imagine a tiny +1 C at the point. The way it is pushed is the way of E.')
L(['**Electric field** at a point is the force felt by a unit positive charge placed at that point.','It is a **vector**. SI unit: **N C^{-1}** or **V m^{-1}**.','Direction: away from +q and towards −q.','The test charge must be very small, so that it does not disturb the source charge.'])
BOX('\\v{E} = ⟨\\v{F}¦q_0⟩       E = @k ⟨q¦r^2⟩',True)
S('q_0 is the test charge, q is the source charge and r is the distance from the source.')
L(['A charge q kept in a field feels a force \\v{F} = q\\v{E}. A positive charge moves along \\v{E}, a negative charge moves against it.','**Uniform field:** same size and direction everywhere, as between two charged plates.','**Many charges:** \\v{E} = \\v{E}_1 + \\v{E}_2 + … (vector sum).'])
L(['\\v{E} depends only on the source charge and the distance. It does **not** depend on the test charge.','Double the source charge: E doubles. Double the distance: E becomes one fourth.','**Non-uniform field:** size or direction changes from place to place, as around a single point charge.','The formula is for a point charge. For a big charged body we add up small parts, or use it only from very far away.'])
s=''.join(ar(12+28*i,y,34+28*i,y,INK,.45) for i in(0,1) for y in(8,16,24,32))
for a in range(0,360,45):s+=ar(105+4*cos(radians(a)),20+4*sin(radians(a)),105+11*cos(radians(a)),20+11*sin(radians(a)),INK,.7)+ar(105+13.5*cos(radians(a)),20+13.5*sin(radians(a)),105+17.5*cos(radians(a)),20+17.5*sin(radians(a)),INK,.35)
FIG(s+pos(105,20)+tx(36,42,'uniform field')+tx(105,44,'non-uniform field'),158,46,'Same everywhere, and different everywhere')
T('When charge is spread like butter on bread')
TAB([['Charge spread on','Name','Meaning','Unit'],['a wire','linear charge density λ','λ = ⟨Q¦L⟩','C m^{-1}'],['a sheet','surface charge density σ','σ = ⟨Q¦A⟩','C m^{-2}'],['a solid','volume charge density ρ','ρ = ⟨Q¦V⟩','C m^{-3}']])
F('\\v{E} = @k ∫ ⟨dq¦r^2⟩ \\h{r}')
P('We need not count the electrons one by one. A charged body has so many that we treat the charge as smooth, cut it into tiny pieces dq, and add up their fields.')
E('Find the field 0.5 m from a point charge of 5 μC. What force acts on 2 nC kept there?','q = 5 × 10^{-6} C, r = 0.5 m, q_0 = 2 × 10^{-9} C','E = @k ⟨q¦r^2⟩,   F = q_0E',['E = ⟨9 × 10^9 × 5 × 10^{-6}¦(0.5)^2⟩ = 1.8 × 10^5 N C^{-1}','F = 2 × 10^{-9} × 1.8 × 10^5 = 3.6 × 10^{-4} N'],'E = 1.8 × 10^5 N C^{-1}, F = 3.6 × 10^{-4} N, both away from the 5 μC charge','Let us measure the field')
E('An electron enters a uniform field E with speed v_0 at right angles to it. Find its acceleration, velocity and position after time t.','force = eE, opposite to \\v{E};  no gravity','a = ⟨F¦m⟩',['along v_0: speed v_0 stays the same, x = v_0t','against \\v{E}: a = ⟨eE¦m⟩,  v_y = ⟨eE¦m⟩ t,  y = ⟨1¦2⟩ ⟨eE¦m⟩ t^2'],'Put t = ⟨x¦v_0⟩:  y = ⟨eE¦2mv_0^{2}⟩ x^2. The path is a parabola')
s=''
for x in range(20,140,17): s+=ar(x,5,x,37,'#8a8aa0',.35)
s+=tx(146,22,'E',c='#555')+neg(10,28)+ar(13,28,25,28,GRN,.6)+tx(28.5,34.5,'v_0',GRN)+pt('M13,28 Q75,27 132,8',BLU,.6)+head(132,8,-.32,BLU)
FIG(s,158,40,'The electron bends against the field, like a ball thrown sideways bends down')
s=''
for x0,q in((35,1),(118,0)):
    s+=ln(x0-(26 if not q else 14),26,x0+24,26,INK,.35)+(pos if q else neg)(x0,26)+dot(x0+12,26)+tx(x0+12,32.5,'P')
s+=ln(35,26,35,4,INK,.35)+dot(35,10)+tx(31,11.5,'Q')+ar(47,26,59,26,RED,.7)+ar(35,10,35,1,RED,.7)+tx(40,18,'4 m',z=3.6)+tx(41,24,'2 m',z=3.6)+tx(28,33,'+1 μC')+tx(56,23,'E_P',RED)+tx(40,4.5,'E_Q',RED)
s+=dot(94,26)+tx(94,32.5,'Q')+ar(130,26,122,26,RED,.7)+ar(94,26,100,26,RED,.7)+tx(107,24,'6 m',z=3.6)+tx(118,35,'−2 μC')+tx(129,22,'E_P',RED)+tx(96,22,'E_Q',RED)+tx(38,41,'case (a)')+tx(118,41,'case (b)')
E('(a) A charge of +1 μC is at the origin. Find the field at P (2 m away on +x) and Q (4 m away on +y). (b) The charge is −2 μC, with P at 2 m on +x and Q at 6 m on −x. Find the fields.','','E = @k ⟨q¦r^2⟩;  away from +q, towards −q',['(a) E_P = ⟨9 × 10^9 × 10^{-6}¦4⟩ = 2.25 × 10^3,   E_Q = ⟨9 × 10^9 × 10^{-6}¦16⟩ = 0.56 × 10^3','(b) E_P = ⟨9 × 10^9 × 2 × 10^{-6}¦4⟩ = 4.5 × 10^3,   E_Q = ⟨9 × 10^9 × 2 × 10^{-6}¦36⟩ = 0.5 × 10^3'],'(a) 2.25 × 10^3 \\h{i} and 0.56 × 10^3 \\h{j} N C^{-1};  (b) −4.5 × 10^3 \\h{i} and +0.5 × 10^3 \\h{i} N C^{-1}')
FIG(s,158,43,'Mark the direction before you calculate')
s=ar(45,40,45,3)+ar(45,40,105,40)+pos(45,14)+pos(77,40)+ln(47.6,14,77,14,RED,.3,'1.2 1.2')+ln(77,37.4,77,14,RED,.3,'1.2 1.2')+dot(77,14)+tx(74,11,'A')+ar(77,14,93,14,BLU,.6)+ar(77,14,77,1,BLU,.6)+ar(77,14,91,2,RED,.8)+ar(77,14,67,22.5,GRN,.7)+tx(97,3,'E_A',RED)+tx(65,28,'a_e',GRN)+tx(33,15.5,'+1 μC')+tx(77,48,'+1 μC')+tx(40,28,'2 mm')+tx(61,45.5,'2 mm')
E('Charges of +1 μC are placed at (2 mm, 0) and (0, 2 mm). Find the field at A (2 mm, 2 mm). What is the acceleration of an electron placed at A?','r = 2 × 10^{-3} m from each charge','\\v{E}_A = \\v{E}_1 + \\v{E}_2,   \\v{a} = ⟨q\\v{E}¦m⟩',['each field = ⟨9 × 10^9 × 10^{-6}¦(2 × 10^{-3})^2⟩ = 2.25 × 10^9 N C^{-1}','\\v{E}_A = 2.25 × 10^9 (\\h{i} + \\h{j}),   E_A = 2.25 × √{2} × 10^9 = 3.18 × 10^9 N C^{-1}','\\v{a} = ⟨−1.6 × 10^{-19} × 2.25 × 10^9 (\\h{i} + \\h{j})¦9.1 × 10^{-31}⟩'],'\\v{E}_A is 3.18 × 10^9 N C^{-1} at 45°;  \\v{a} = −3.95 × 10^{20} (\\h{i} + \\h{j}) m s^{-2}, opposite to the field')
FIG(s,158,50,'Two equal fields at right angles')
s=pt('M20,42 L20,8 L72,42 Z',INK,.5,'rgba(224,170,80,.35)')+f'<g transform="rotate(33.2 44 20)">{rc(40,17,8,6,"#d9c2ea",INK)}</g>'+ar(57,23.5,49.5,18.6,RED,.6)+tx(60,22,'E',RED)+tx(60,40,'θ')+tx(16,27,'h')+tx(38,31,'L')
s+=dot(118,24,1.4)+ar(118,24,104,14.5,RED,.6)+tx(100,13,'qE',RED)+ar(118,24,128,9,BLU,.6)+tx(133,10,'N',BLU)+ar(118,24,118,44,GRN,.6)+tx(124,44,'mg',GRN)
E('A block of mass m and charge +q rests on a smooth slope of angle θ. A uniform field E acts up along the slope and keeps it at rest. Find E.','three forces: mg, N and qE','along the slope the net force is zero:  mg sin θ − qE = 0','qE = mg sin θ','E = ⟨mg sin θ¦q⟩. As sin θ = ⟨h¦L⟩, we can also write E = ⟨mgh¦qL⟩')
FIG(s,158,47,'A heavier block needs more field; more charge needs less')
s=rc(8,8,3,22,'#c9c9d6')+rc(8,30,40,3,'#c9c9d6')+pt('M11,24 l3,0 l1.5,-4 l3,8 l3,-8 l3,8 l1.5,-4 l3,0',INK,.5)+rc(29,18,11,12,'#d9c2ea')+tx(34.5,26,'+Q',z=3.6)+ar(41,24,50,24,RED,.6)+tx(48,20,'E',RED)
s+=rc(62,3,18,2.4,'#c9c9d6')+ln(71,5.4,71,31,INK,.3,'1.2 1.2')+ln(71,5.4,81,27)+pos(81,29)+rc(58,8,2.6,25,'#f6b9b0',RED)+rc(90,8,2.6,25,'#b9cdf2',BLU)
s+=rc(108,6,40,2.6,'#f6b9b0',RED)+rc(108,30,40,2.6,'#b9cdf2',BLU)+neg(122,22)+ar(124,20,130,13,GRN,.5)+tx(134,16,'v_0',GRN)
s+=''.join(dot(x,52,1) for x in(28,78,128))
s+=ar(28,52,28,42,INK,.6)+tx(32,44,'N')+ar(28,52,28,62,INK,.6)+tx(34,62,'mg')+ar(28,52,42,52,RED,.6)+tx(47,53,'QE',RED)+ar(28,52,14,52,BLU,.6)+tx(10,53,'kx',BLU)
s+=ar(78,52,71,40,INK,.6)+tx(68,43,'T')+ar(78,52,92,52,RED,.6)+tx(97,53,'qE',RED)+ar(78,52,78,63,INK,.6)+tx(84,63,'mg')+ar(128,52,128,41,RED,.6)+tx(134,43,'qE',RED)+ar(128,52,128,63,INK,.6)+tx(134,63,'mg')
AN('Draw the forces on the charge in each case: (a) a charged block tied to a spring, with a field to the right; (b) a charged ball hanging between two charged plates; (c) an electron moving between plates, positive plate on top.','In (a) there are four forces: weight, normal force, electric force and the spring pull. In (b) there are three: weight, tension and electric force. In (c) there are two: weight down and electric force up, towards the positive plate. The speed v_0 is **not** a force, so we do not draw it.')
FIG(s,158,66,'Top: the situations. Bottom: only the forces')
E('A capacitor has plates 1 mm apart with 5 V across them. An electron, a proton and a neutron start from rest and cross the gap. How long does each take? (m_p = 1.6 × 10^{-27} kg, g = 10 m s^{-2})','h = 10^{-3} m,  E = ⟨5¦10^{-3}⟩ = 5 × 10^3 V m^{-1}','h = ⟨1¦2⟩ at^2   so   t = √{⟨2h¦a⟩},  a = ⟨eE¦m⟩ for charges, a = g for the neutron',['electron: t = √{⟨2 × 10^{-3} × 9.1 × 10^{-31}¦1.6 × 10^{-19} × 5 × 10^3⟩} = 1.5 × 10^{-9} s','proton: t = √{⟨2 × 10^{-3} × 1.6 × 10^{-27}¦1.6 × 10^{-19} × 5 × 10^3⟩} = 63 × 10^{-9} s','neutron: t = √{⟨2 × 10^{-3}¦10⟩} = 14.1 × 10^{-3} s'],'1.5 ns, 63 ns and 14.1 ms. The electron arrives first, as it is the lightest charge')
Q('What do you think?',[('A small charge feels no force at a point. Is there a field there?','No. F = qE, so if q is not zero and F = 0, then E = 0.'),
('Electron and proton in the same field: who runs faster?','The electron. The force is the same size, but the electron is about 1836 times lighter.')])
R('Can you do these?',[('A charge of 4 μC feels a force of 0.02 N. Find the field.','E = ⟨0.02¦4 × 10^{-6}⟩ = 5000 N C^{-1}'),
('+4 μC and +1 μC are 3 m apart. Where is the field zero?','⟨4¦x^2⟩ = ⟨1¦(3 − x)^2⟩, x = 2 m from the 4 μC charge, between them'),
('An electron starts from rest in a field of 1000 N C^{-1}. Find its acceleration (m = 9.1 × 10^{-31} kg).','a = ⟨1.6 × 10^{-19} × 1000¦9.1 × 10^{-31}⟩ = 1.76 × 10^{14} m s^{-2}, opposite to E'),
('A drop of mass 3.2 × 10^{-15} kg carries 10 extra electrons. What field will hold it still in air? (g = 10 m s^{-2})','qE = mg, E = ⟨3.2 × 10^{-14}¦1.6 × 10^{-18}⟩ = 2 × 10^4 N C^{-1}, pointing down'),
('Two charges of +4 μC and +9 μC are 5 m apart. Where is the field zero?','⟨2¦x⟩ = ⟨3¦5 − x⟩, so x = 2 m from the 4 μC charge')])

# ---------- 5 lines
P('The field is everywhere, but we cannot see it. Can we at least **draw** it?')
H('Drawing the invisible')
P('Wind cannot be seen, but the bent trees show its direction. **Electric field lines** are our bent trees. We draw them only to see the field with our eyes.')
SEE('Pictures that help',['Iron filings around a magnet settle in curves.','Flow lines painted on a weather map show the wind.','Combed hair shows the way the comb moved.'])
M('Practise these three drawings. They are easy marks.')
L(['Lines start from **positive** charges and end on **negative** charges (or go to infinity).','The **tangent** at any point gives the direction of \\v{E}.','Lines are **crowded** where the field is strong and far apart where it is weak.','Two lines **never cross**.','The number of lines is proportional to the size of the charge.'])
s=pos(24,24)+neg(74,24)
for a in range(0,360,45):
    ca,sa=cos(radians(a)),sin(radians(a));s+=ar(24+3*ca,24+3*sa,24+17*ca,24+17*sa,INK,.4);s+=ar(74+17*ca,24+17*sa,74+3.2*ca,24+3.2*sa,INK,.4)
x1,x2=110,146
s+=pos(x1,24)+neg(x2,24)+ar(x1+3,24,x2-3,24,INK,.4)
for h in(9,19):
    for sg in(1,-1):
        s+=pt(f'M{x1+2},{24-2*sg} C{x1+8},{24-h*1.35*sg} {x2-8},{24-h*1.35*sg} {x2-2},{24-2*sg}',INK,.4)+head(129.5,24-(h*1.0125+.5)*sg,0,INK)
s+=tx(24,50,'positive charge')+tx(74,50,'negative charge')+tx(128,50,'a dipole')
FIG(s,158,52,'Out from plus, into minus')
P('For a positive charge alone, the lines start at the charge and end only at infinity. For a negative charge alone, they come from infinity and end at the charge.')
_a,_h=flines([(45,14,3),(45,33,-1)],[(0,18,0.0,1)],(4,-6,84,50));print('1.9a',_h)
_b,_hb=flines([(105,20,1),(133,20,1)],[(0,14,.2,1),(1,14,math.pi-.2,1)],(82,-4,156,46))
E('Look at the two patterns. (i) In the left one, find the signs of q_1 and q_2 and the ratio of their sizes. (ii) In the right one both charges are positive. Compare them, and compare the field at A, B and C.','left: 18 lines leave q_2 and 6 lines end on q_1','number of lines ∝ size of the charge','⟨|q_1|¦|q_2|⟩ = ⟨6¦18⟩ = ⟨1¦3⟩','(i) q_2 is positive, q_1 is negative, and |q_2| = 3|q_1|. (ii) Equal lines, so equal charges. The field is strong at A (crowded), weak at B, and zero at C (no line passes)','Reading a picture like a detective')
FIG('<g transform="translate(0,6)">'+_a+_b+pos(45,14)+neg(45,33)+tx(51,12,'q_2')+tx(51,36,'q_1')+pos(105,20)+pos(133,20)+dot(98,20)+tx(96,18,'A',BLU)+dot(126,2)+tx(129,2,'B',BLU)+dot(119,20)+tx(119,17.5,'C',BLU)+'</g>',158,55,'Count the lines, see the crowding')
E('Three charges lie in a row. 8 lines go from q_1 to q_2 and 8 lines go from q_3 to q_2. If q_2 = −20 nC, find q_1 and q_3.','16 lines end on q_2','⟨|q_1|¦|q_2|⟩ = ⟨8¦16⟩ = ⟨|q_3|¦|q_2|⟩','|q_1| = |q_3| = ⟨20¦2⟩ = 10 nC','q_1 = q_3 = +10 nC, positive because lines start from them')
_c,_hc=flines([(50,24,-11),(82,24,25)],[(1,25,0.03769911184307752,1)],(16,-3,142,51));print('mcq3',_hc)
MC('In this pattern 25 lines leave q_2 and 11 of them end on q_1. What is the ratio ⟨|q_1|¦|q_2|⟩?',['⟨1¦5⟩','⟨25¦11⟩','5','⟨11¦25⟩'],3,'Size goes with the number of lines: 11 for q_1 and 25 for q_2. Option (b) is the ratio upside down, a very common slip.')
FIG('<g transform="translate(0,4)">'+_c+neg(50,24)+pos(82,24)+tx(45,31,'q_1')+tx(86,31,'q_2')+'</g>',158,56,'Lines arriving at q₁, lines leaving q₂')
Q('Why, sir? Why, miss?',[('Why can two field lines not cross?','At the crossing point there would be two tangents, so two directions for the field. A charge placed there can move only one way. So crossing is impossible.'),
('Do field lines really exist?','No. They are only drawings. But the field is real.')])
R('Pick up your pen',[('Two lines cross at a point in a friend’s drawing. What will you tell your friend?','A point can have only one field direction, so field lines can never cross.'),
('How do the lines of a uniform field look?','Straight, parallel and equally spaced.')])

# ---------- 6 dipole
P('One pattern keeps coming back: a plus and a minus sitting close together. Nature loves this pair. Even water is made of it.')
H('The inseparable pair')
P('Bullocks tied to one yoke stay at a fixed distance. An **electric dipole** is a pair like that: +q and −q, equal in size, kept a small distance 2a apart.')
SEE('Where are such pairs?',['Every drop of water: the oxygen side is a little negative, the hydrogen side a little positive.','HCl gas and ammonia.','A bar magnet is a similar pair, with north and south ends.'])
M('p points from the minus to the plus.')
L(['**Electric dipole moment:** the product of the size of one charge and the distance between the charges.','It is a **vector**, from **−q to +q**. SI unit: **C m**.','**Polar molecules** always have a dipole moment: H_2O, HCl, NH_3, N_2O.','**Non-polar molecules** have none without a field: O_2, N_2, H_2, CO_2.'])
BOX('p = q × 2a       \\v{p} = 2qa \\h{p}',True)
S('q is the size of either charge and 2a is the distance between them. For many point charges, \\v{p} = q_1\\v{r}_1 + q_2\\v{r}_2 + … + q_n\\v{r}_n.')
s=''
def _ax(x0,y0):return ln(x0-17,y0,x0+17,y0,INK,.3)+ln(x0,y0-17,x0,y0+19,INK,.3)
s+=_ax(20,22)+pos(9,22)+pos(31,22)+tx(9,29,'+q',z=3.6)+tx(31,29,'+q',z=3.6)+tx(20,47,'(a)')
s+=_ax(59,22)+pos(59,22)+pos(71,22)+tx(64,29,'+q',z=3.6)+tx(72,29,'+q',z=3.6)+tx(66,20,'a',z=3.6)+tx(59,47,'(b)')
s+=_ax(98,22)+neg(98,13)+pos(98,38)+tx(105,14,'−2q',z=3.6)+tx(105,39,'+q',z=3.6)+tx(95,18.5,'a',z=3.6)+tx(94,31,'2a',z=3.6)+tx(98,47,'(c)')
s+=_ax(137,22)+neg(126,22)+pos(137,11)+pos(137,33)+tx(125,29,'−2q',z=3.6)+tx(144,12,'+q',z=3.6)+tx(144,34,'+q',z=3.6)+tx(137,47,'(d)')
E('Find the dipole moment of each arrangement. All small gaps are a, except the one marked 2a.','charges and their position vectors from the origin','\\v{p} = q_1\\v{r}_1 + q_2\\v{r}_2 + …',['(a) \\v{p} = qa\\h{i} + q(−a\\h{i}) = 0','(b) \\v{p} = q(0) + qa\\h{i} = qa\\h{i}','(c) \\v{p} = (−2q)a\\h{j} + q(2a)(−\\h{j}) = −4qa\\h{j}','(d) \\v{p} = (−2q)(−a\\h{i}) + qa\\h{j} + q(−a\\h{j}) = 2qa\\h{i}'],'0,  qa\\h{i},  −4qa\\h{j},  2qa\\h{i}','Four small arrangements')
FIG(s,158,49,'(d) is how a water molecule is arranged')
P('When the total charge is zero, as in (d), the dipole moment is the same wherever we keep the origin. That is why a dipole always has one clear value of \\v{p}.')
P('Now a natural question: what field does this pair make around itself?')
T('The field on the axis of the pair')
P('Take a point C on the line of the dipole, at distance r from its centre O, on the side of +q.',True)
FIG(neg(20,14)+pos(60,14)+ln(22.6,14,57.4,14)+ln(62.6,14,125,14,INK,.3,'1.2 1.2')+cr(40,14,.7,INK)+cr(125,14,.8,INK)+tx(20,9,'−q')+tx(60,9,'+q')+tx(40,11,'O')+tx(125,9.5,'C')+ar(126,14,150,14,RED,.7)+tx(146,10.5,'E_+',RED)+ar(124,14,112,14,BLU,.7)+tx(114,10.5,'E_−',BLU)+ln(20,21,60,21,INK,.3)+tx(49,25.5,'2a')+ln(40,16,40,30,INK,.25,'1 1.2')+ln(125,16,125,30,INK,.25,'1 1.2')+ar(82,29,40,29,INK,.3)+ar(82,29,125,29,INK,.3)+tx(82,34,'r (from O)')+ar(28,17.5,52,17.5,GRN)+tx(68,18.7,'p',GRN),158,35,'Draw this first: a point on the axial line')
M('Write the condition “r is much greater than a” to keep the last step safe.')
D('Two fields pull opposite ways: which one wins?',[('Field due to +q, along \\v{p}:','E_+ = @k ⟨q¦(r − a)^2⟩'),('Field due to −q, opposite to \\v{p}:','E_− = @k ⟨q¦(r + a)^2⟩'),('They are opposite, and E_+ is bigger. So subtract:','E = ⟨q¦4πε_0⟩ [ ⟨1¦(r − a)^2⟩ − ⟨1¦(r + a)^2⟩ ]'),('Take a common denominator. The top becomes (r + a)^2 − (r − a)^2 = 4ra:','E = ⟨q¦4πε_0⟩ ⟨4ra¦(r^2 − a^2)^2⟩'),('When r is much greater than a, (r^2 − a^2)^2 becomes r^4. Also 2qa = p:','E = @k ⟨4qa¦r^3⟩ = @k ⟨2p¦r^3⟩')])
BOX('\\v{E}_{axial} = @k ⟨2\\v{p}¦r^3⟩   (along \\v{p})')
P('On the other side, near −q, the axial field is **still along \\v{p}**.')
T('The field on the middle line')
P('Now take C on the perpendicular line through O, called the **equatorial line**. C is at the same distance √{r^2 + a^2} from both charges.',True)
s=neg(45,44)+pos(105,44)+ln(47.6,44,102.4,44)+ln(75,44,75,8,INK,.3,'1.2 1.2')+ln(46,41.6,75,12,INK,.3,'1.2 1.2')+ln(104,41.6,75,12,INK,.3,'1.2 1.2')+cr(75,12,.9,INK)
s+=ar(75,12,62.6,-0.2+0,RED,.6)+ar(75,12,62.6,24.2,BLU,.6)+ar(75,12,50,12,GRN,.8)+tx(78,10,'C',a='start')+tx(59,3.4,'E_+',RED)+tx(57,24,'E_−',BLU)+tx(46,13.5,'E',GRN)+tx(75,49,'O')+tx(45,51,'−q')+tx(105,51,'+q')+tx(78,30,'r')+tx(60,42.5,'a')+tx(90,42.5,'a')+tx(97,41.5,'θ')+pt('M98.5,44 A6,6 0 0 1 100.4,39.4',INK,.3)
FIG('<g transform="translate(0,3)">'+s+'</g>',158,55,'Draw this first: a point on the equatorial line')
D('Two equal fields and one clever cancellation',[('Both fields have the same size:','E_+ = E_− = @k ⟨q¦r^2 + a^2⟩'),('Break each field into two parts. The parts perpendicular to the dipole cancel. The parts parallel to the dipole add, and they point opposite to \\v{p}:','E = 2 E_+ cos θ'),('From the triangle:','cos θ = ⟨a¦√{r^2 + a^2}⟩'),('Put it in, and use 2qa = p:','E = @k ⟨2qa¦(r^2 + a^2)^{3/2}⟩ = @k ⟨p¦(r^2 + a^2)^{3/2}⟩'.replace('^{3/2}','^{⟨3¦2⟩}')),('When r is much greater than a:','E = @k ⟨p¦r^3⟩')])
BOX('\\v{E}_{equatorial} = −@k ⟨\\v{p}¦r^3⟩   (opposite to \\v{p})')
SEE('What the two results are telling us',['At the same far distance, the axial field is **twice** the equatorial field.','Axial field: along \\v{p}. Equatorial field: opposite to \\v{p}.','The field falls as ⟨1¦r^3⟩, faster than ⟨1¦r^2⟩ of a single charge. From far away the + and − seem to sit together and cancel.','A **point dipole** has 2a almost zero and q very large, with p = 2qa finite. For it these formulas are exact at every r.'])
E('A dipole has moment 5 × 10^{-8} C m. Find the field 15 cm from its centre on the axis and on the equatorial line.','p = 5 × 10^{-8} C m, r = 0.15 m','E_{ax} = @k ⟨2p¦r^3⟩,   E_{eq} = ⟨E_{ax}¦2⟩',['E_{ax} = ⟨9 × 10^9 × 2 × 5 × 10^{-8}¦(0.15)^3⟩ = ⟨900¦3.375 × 10^{-3}⟩'],'E_{ax} = 2.67 × 10^5 N C^{-1} along p;  E_{eq} = 1.33 × 10^5 N C^{-1} opposite','Let us try a small calculation')
Q('Have you ever wondered?',[('The total charge of a dipole is zero. Then why is there a field?','The two charges are not at the same place. At any point, one is slightly nearer, so the two fields do not cancel fully.'),
('CO_2 has polar bonds. Why is the molecule non-polar?','It is a straight molecule. The two bond dipoles are equal and opposite, so they cancel.')])
R('Now you try',[('Charges +2 μC and −2 μC are 1 cm apart. Find the dipole moment.','p = 2 × 10^{-6} × 10^{-2} = 2 × 10^{-8} C m, from −2 μC to +2 μC'),
('The distance from a short dipole is doubled. How does the field change?','It becomes one eighth.'),
('At the same distance from a short dipole, what is the ratio of the axial field to the equatorial field?','2 : 1, in opposite directions')])

# ---------- 7 torque
P('So far the dipole made a field. What if we put the dipole into **someone else’s** field?')
H('Why a dipole turns')
P('Open a tap with two fingers. One finger pushes, the other pulls, and the tap **turns** without going anywhere. A uniform field does the same thing to a dipole.')
M('Net force zero, but turning is not zero.')
cx,cy=79,22;th=radians(35);dx,dy=22*cos(th),22*sin(th)
s=''.join(ar(12,y,146,y,'#a5a5b8',.3) for y in(5,39))+tx(150,6.5,'E',c='#555')
s+=ln(cx-dx,cy+dy,cx+dx,cy-dy,INK,.7)+neg(cx-dx,cy+dy)+pos(cx+dx,cy-dy)+ar(cx+dx+2.8,cy-dy,cx+dx+24,cy-dy,RED,.7)+tx(cx+dx+17,cy-dy+5.5,'qE',RED)+ar(cx-dx-2.8,cy+dy,cx-dx-24,cy+dy,BLU,.7)+tx(cx-dx-17,cy+dy-2,'qE',BLU)
s+=ln(cx-dx+2.8,cy+dy,cx+dx,cy+dy,INK,.3,'1.2 1.2')+ln(cx+dx,cy-dy+2.8,cx+dx,cy+dy,GRN,.4,'1.2 1.2')+tx(cx+dx+2,cy+1.5,'2a sin θ',GRN,'start')+tx(cx-dx+12,cy+dy-1.6,'θ')+tx(76,18,'2a')
FIG(s,158,43,'Draw this: a dipole in a uniform field')
L(['Force on +q is q\\v{E}, along the field. Force on −q is −q\\v{E}, opposite to the field.','**Net force = 0** in a uniform field.','The two forces act along different lines, so they form a couple and give a **torque**. SI unit: **N m**.'])
D('Finding the torque',[('Torque = one force × perpendicular distance between the forces','τ = qE × 2a sin θ'),('Since 2qa = p:','τ = pE sin θ')])
BOX('\\v{τ} = \\v{p} × \\v{E}       τ = pE sin θ')
S('θ is the angle between \\v{p} and \\v{E}. The torque turns \\v{p} towards \\v{E}. It is greatest at 90° and zero at 0° and 180°.')
E('A dipole of length 1 cm is at 30° to a field of 2 × 10^5 N C^{-1}. The torque is 8 N m. Find the charge.','2a = 0.01 m, E = 2 × 10^5 N C^{-1}, τ = 8 N m, θ = 30°','q = ⟨τ¦2a E sin θ⟩','q = ⟨8¦0.01 × 2 × 10^5 × 0.5⟩ = ⟨8¦1000⟩','q = 8 × 10^{-3} C = 8 mC','Let us turn one')
E('HCl gas is kept in a field of 3 × 10^4 N C^{-1}. Each molecule has p = 3.4 × 10^{-30} C m. Find the greatest torque on a molecule.','p = 3.4 × 10^{-30} C m, E = 3 × 10^4 N C^{-1}','τ_{max} = pE sin 90°','τ_{max} = 3.4 × 10^{-30} × 3 × 10^4','τ_{max} = 10.2 × 10^{-26} N m')
Q('Stop and imagine',[('How does a microwave oven heat food?','Water molecules are dipoles. The field in the oven changes direction very fast. The molecules keep turning to follow it, rub against their neighbours, and the food becomes hot.'),
('What happens in a non-uniform field?','The two forces are not equal. So the dipole feels a net force as well as a torque.')])
R('Before you turn the page',[('A dipole of moment 2 × 10^{-8} C m lies at 90° to a field of 5 × 10^4 N C^{-1}. Find the torque. What is it when the dipole has turned to lie along the field?','10^{-3} N m; then zero'),
('At what angle is the torque half of its maximum value?','30° (or 150°)')])

# ---------- 8 potential
P('Force and torque have arrows, and arrows are hard work. Is there a way to do electrostatics **without arrows**? Yes. We use energy.')
H('Electric height: potential')
P('Lifting a bag to the first floor needs work, and the bag stores it. Pushing a + charge towards another + charge also needs work, and this work is stored too. The work stored **for each coulomb** is the electric potential.')
M('Think: E tells “which way”, V tells “how high”.')
L(['**Electric potential** at a point is the work done by an external force to bring a unit positive charge, slowly, from infinity to that point.','It is a **scalar**. SI unit: **volt (V)**, or J C^{-1}.','**Potential difference** between two points is the work done per unit charge in moving it between them.','The work does not depend on the path, because the electric force is conservative.'])
BOX('V = ⟨W¦q_0⟩       W = q (V_B − V_A)',True)
S('W is the work done by the external force in taking q from A to B.')
SEE('High places and low places',['A ball rolls from the top of a slide to the bottom.','Water flows from the overhead tank to the tap.','Heat goes from a hot tumbler to a cool hand.','In the same way, a + charge moves by itself from **high** potential to **low** potential. A − charge does the opposite: low to high.'])
D('Where the idea comes from',[('We bring a small test charge q′ slowly from R to P near a charge q. We push with a force equal and opposite to the electric force:','\\v{F}_{ext} = −q′\\v{E}'),('Our work is stored as potential energy:','U_P − U_R = W = −q′ ∫\\I{R}{P} \\v{E} · d\\v{r}'),('Divide by q′. Now the test charge has gone, and only the source matters:','V_P − V_R = −∫\\I{R}{P} \\v{E} · d\\v{r}'),('Take R at infinity and call the potential there zero:','V_P = −∫\\I{∞}{P} \\v{E} · d\\v{r}')])
P('Why **slowly**? If the charge gained speed, some of our work would become kinetic energy and would not be stored.')
T('Potential near a point charge')
FIG(pos(20,9)+ln(22.6,9,150,9,INK,.35)+cr(62,9,.9,INK)+cr(105,9,.9,INK)+tx(20,17,'q')+tx(62,17,'P  (distance r)')+tx(106,17,'+1 C  (distance x)')+ar(150,5,135,5,GRN)+tx(143,3.6,'dx',GRN,z=3.8)+tx(150,14,'∞',z=6)+ar(107,9,124,9,RED,.7)+tx(118,7,'E',RED),158,20,'Bringing +1 C from far away')
D('Adding up the work from far away',[('Field at distance x from q:','E = @k ⟨q¦x^2⟩'),('Work done against the field for a small step dx on +1 C:','dV = −E dx'),('Add all the steps from infinity to r:','V = −∫\\I{∞}{r} @k ⟨q¦x^2⟩ dx'),('The integral of ⟨1¦x^2⟩ is −⟨1¦x⟩:','V = ⟨q¦4πε_0⟩ [ ⟨1¦x⟩ ]\\I{∞}{r}')])
BOX('V = @k ⟨q¦r⟩')
L(['For +q the potential is positive; for −q it is negative.','For many charges, just add with signs: V = @k ( ⟨q_1¦r_1⟩ + ⟨q_2¦r_2⟩ + … ). No angles, because V is a scalar.'])
L(['Near +q the potential falls as we go away. Near −q it **rises** (it becomes less negative) as we go away.','At infinity the potential is zero.','Double q: V doubles. Double r: V becomes **half** (not one fourth!).'])
E('Points A and B are at 7 V and −4 V. How much work is done in moving 50 electrons from A to B?','q = −50 × 1.6 × 10^{-19} = −8 × 10^{-18} C','W = q (V_B − V_A)','W = −8 × 10^{-18} × (−4 − 7) = −8 × 10^{-18} × (−11)','W = 8.8 × 10^{-17} J','Let us climb and count')
E('+q is at x = 0 and −2q is at x = 9 m. Where on this line is the potential zero?','','@k [ ⟨q¦r_1⟩ − ⟨2q¦r_2⟩ ] = 0   so   r_2 = 2r_1',['between them: 9 − x = 2x gives x = 3 m','to the left of +q: 9 + d = 2d gives d = 9 m'],'at x = 3 m and at x = −9 m')
E('A +9 μC charge is fixed at the origin. P is 10 m away and Q is 16 m away on the same line. (a) Find V_P, V_Q and their difference. (b) What if the charge is −9 μC? (c) Find the work done to bring +2 μC from infinity to Q, with +9 μC at the origin.','q = 9 × 10^{-6} C, r_P = 10 m, r_Q = 16 m','V = @k ⟨q¦r⟩,   W = q′V',['(a) V_P = ⟨9 × 10^9 × 9 × 10^{-6}¦10⟩ = 8.1 × 10^3 V,   V_Q = ⟨81 × 10^3¦16⟩ = 5.06 × 10^3 V','(b) V_P = −8.1 × 10^3 V,   V_Q = −5.06 × 10^3 V','(c) W = 2 × 10^{-6} × 5.06 × 10^3'],'(a) V_P − V_Q = +3.04 × 10^3 V;  (b) −3.04 × 10^3 V, now Q is higher;  (c) W = 10.12 × 10^{-3} J')
Q('A question to carry home',[('A bird sits on a high-voltage line and is safe. Why?','Both its feet are at almost the same potential. No potential difference, so almost no current through it.'),
('Can V be zero where E is not zero?','Yes. At the midpoint of a dipole, V = 0 but E is not zero.')])
R('Can you do these?',[('Find the potential 0.3 m from a charge of 9 nC.','V = ⟨9 × 10^9 × 9 × 10^{-9}¦0.3⟩ = 270 V'),
('Find the work needed to bring +2 μC from infinity to a point at 500 V.','W = 2 × 10^{-6} × 500 = 10^{-3} J'),
('The distance from a point charge is doubled. How do V and E change?','V becomes half; E becomes one fourth.')])

# ---------- 9 dipole potential
P('One charge is a hill, or a pit. What does the land look like when a hill and a pit are neighbours?')
H('The height map of a dipole')
P('Between a hill and a pit there is a place at ground level. Near +q the potential is a hill, near −q it is a pit, and exactly in the middle it is zero.')
s=neg(25,40)+pos(75,40)+ln(27.6,40,72.4,40)+cr(50,40,.8,INK)+cr(125,8,.9,INK)+ln(50,40,125,8,INK,.45)+ln(77,38.4,125,8,INK,.35,'1.2 1.2')+ln(27,38.4,125,8,INK,.35,'1.2 1.2')
s+=tx(25,47.5,'−q')+tx(75,47.5,'+q')+tx(50,47,'O')+tx(129,8,'P')+tx(82,24.4,'r')+tx(106,25,'r_1')+tx(62,22,'r_2')+tx(61,39,'θ')+tx(38,45,'a')+tx(62,45,'a')
FIG(s,158,49,'Draw this: P is at distance r, at angle θ from p')
M('For a long answer, do not skip step 2.')
D('A hill minus a pit',[('Potential at P is the sum of two terms:','V = ⟨q¦4πε_0⟩ [ ⟨1¦r_1⟩ − ⟨1¦r_2⟩ ]'),('Use the cosine rule in the triangle with +q, and drop the tiny a^2 term, as r is much greater than a:','r_1^{2} = r^2 + a^2 − 2ra cos θ ≈ r^2 (1 − ⟨2a cos θ¦r⟩)'),('Use the binomial theorem:','⟨1¦r_1⟩ = ⟨1¦r⟩ (1 + ⟨a cos θ¦r⟩)     ⟨1¦r_2⟩ = ⟨1¦r⟩ (1 − ⟨a cos θ¦r⟩)'),('Subtract. The two 1s cancel:','V = ⟨q¦4πε_0⟩ ⟨2a cos θ¦r^2⟩')])
BOX('V = @k ⟨p cos θ¦r^2⟩')
L(['On the axis near +q (θ = 0°): V = @k ⟨p¦r^2⟩','On the axis near −q (θ = 180°): V = −@k ⟨p¦r^2⟩','On the equatorial line (θ = 90°): **V = 0**'])
P('We can also write p cos θ = \\v{p} · \\h{r}, so V = @k ⟨\\v{p} · \\h{r}¦r^2⟩. It is true when r is much greater than a. A dipole’s potential falls as ⟨1¦r^2⟩, faster than the ⟨1¦r⟩ of a single charge.')
E('A short dipole has p = 16 × 10^{-9} C m. Find V at 0.6 m from its centre on a line at 60° to its axis.','p = 16 × 10^{-9} C m, r = 0.6 m, θ = 60°','V = @k ⟨p cos θ¦r^2⟩','V = ⟨9 × 10^9 × 16 × 10^{-9} × 0.5¦(0.6)^2⟩ = ⟨72¦0.36⟩','V = 200 V','Let us read the map')
R('Pick up your pen',[('Work done in moving a charge along the equatorial line of a dipole is ______.','Zero, because V = 0 all along it.'),
('For a point charge V falls as ⟨1¦r⟩. How does it fall for a short dipole?','As ⟨1¦r^2⟩'),
('A dipole of moment 2 × 10^{-8} C m is in air. Find V on its axis at 0.3 m from the centre, on the +q side.','V = ⟨9 × 10^9 × 2 × 10^{-8}¦0.09⟩ = 2000 V')])

# ---------- 10 equipotential
P('If every place has a height, some places must have the **same** height. Join them and you get something very useful.')
H('Walking without climbing')
P('Walk along one level step of a big stadium. You go a long way but you do not climb. An **equipotential surface** is such a level step: every point on it has the same potential.')
M('Field and surface always meet at 90°.')
L(['Work done to move a charge on it is **zero**: W = q (V_B − V_A) = 0.','\\v{E} is always **perpendicular** to the surface.','Around a point charge the surfaces are concentric spheres.','In a uniform field they are parallel planes.','Surfaces are close together where the field is strong.'])
s=pos(40,24)
for r in(8,14,22):s+=cr(40,24,r,'none',GRN,.45,'1.5 1.2')
for a in range(0,360,60):s+=ar(40+3*cos(radians(a+30)),24+3*sin(radians(a+30)),40+25*cos(radians(a+30)),24+25*sin(radians(a+30)),INK,.35)
for y in(9,19,29,39):s+=ar(92,y,146,y,INK,.35)
for x in(102,117,132):s+=ln(x,4,x,44,GRN,.5,'1.5 1.2')
FIG(s+tx(150,25.5,'E'),158,50,'Solid lines: field. Dashed lines: equal potential')
P('**Why must \\v{E} be perpendicular to the surface?** Suppose it were not. Then a part of \\v{E} would lie along the surface, and we would have to do work to move a charge along it. But the potential is the same all over the surface, so the work is zero. The two do not agree. So \\v{E} has no part along the surface.')
T('How field and potential are related')
P('For a small step dx along the field, dV = −E dx. So the field is the **steepness** of the potential. A steep road means a strong field.',True)
BOX('E = −⟨dV¦dx⟩       for a uniform field:  E = ⟨V¦d⟩',True)
S('the minus sign says: the field points from **high** potential to **low** potential. V is the potential difference across the distance d.')
P('If V changes in all three directions, we write \\v{E} = −( ⟨∂V¦∂x⟩ \\h{i} + ⟨∂V¦∂y⟩ \\h{j} + ⟨∂V¦∂z⟩ \\h{k} ).')
def _grid(x0,y0,w,h,nx,ny):return ''.join(ln(x0+w*i/nx,y0,x0+w*i/nx,y0-h,'#b5b5c4',.2) for i in range(nx+1))+''.join(ln(x0,y0-h*i/ny,x0+w,y0-h*i/ny,'#b5b5c4',.2) for i in range(ny+1))
s=_grid(18,40,48,32,6,4)+ar(18,40,72,40)+ar(18,40,18,3)+tx(20,1.5,'V (volt)',a='start',z=3.6)+tx(76,41,'x (cm)',z=3.4,a='start')+pt('M18,40 L26,13.3 L50,13.3 L58,40',RED,.8)+tx(14,14.5,'25',z=3.4)+''.join(tx(18+8*i,44.5,str(i),z=3.4) for i in range(6))
s+=ar(100,23,153,23)+ar(100,41,100,3)+tx(102,1.5,'E (V cm⁻¹)',a='start',z=3.6)+tx(152,28,'x (cm)',z=3.4)+pt('M100,37 L108,37 L108,23 L132,23 L132,9 L140,9',BLU,.8)+tx(94.5,10,'+25',z=3.4)+tx(94.5,38,'−25',z=3.4)+''.join(tx(101.5+8*i,27,str(i),z=3.4) for i in(1,4,5))+ln(100,9,132,9,INK,.2,'1 1.2')
E('The left graph shows the potential along x. Draw the graph of the electric field.','V rises 25 V in the first cm, stays the same from 1 to 4 cm, and falls 25 V in the last cm','E = −⟨dV¦dx⟩ = −(slope)',['0 to 1 cm: slope = +25, so E = −25 V cm^{-1}','1 to 4 cm: slope = 0, so E = 0','4 to 5 cm: slope = −25, so E = +25 V cm^{-1}'],'The field graph is the one on the right','Slope of the hill')
FIG('<g transform="translate(0,4)">'+s+'</g>',158,51,'Left: the hill. Right: its steepness, with the sign reversed')
E('A spark plug has a gap of 0.6 mm. Air sparks at 3 × 10^6 V m^{-1}. What voltage is needed? What if the gap is 1 mm?','E = 3 × 10^6 V m^{-1}, d = 0.6 × 10^{-3} m','V = E d',['V = 3 × 10^6 × 0.6 × 10^{-3} = 1800 V','for 1 mm:  V = 3 × 10^6 × 10^{-3} = 3000 V'],'1800 V; it rises to 3000 V for the bigger gap','Let us light a bike')
E('In a region \\v{E} = 10x \\h{i}. Find V_0 − V_A, where V_0 is at x = 0 and V_A is at x = 2 m.','','V_0 − V_A = ∫\\I{0}{2} E dx','V_0 − V_A = ∫\\I{0}{2} 10x dx = [ 5x^2 ]\\I{0}{2} = 20 − 0','+20 V')
s=_grid(16,41,40,36,8,8)+ar(16,41,62,41)+ar(16,41,16,2)+pt('M16,5 L26,18.5 L36,18.5 L46,9.5 L56,36.5',RED,.8)+tx(12,3,'V')+tx(66,42,'x (m)',z=3.4,a='start')
s+=''.join(tx(12.5,42.2-9*i,str(2*i),z=3.4) for i in range(5))+''.join(tx(16+10*i,46,f'{.2*i:.1f}',z=3.4) for i in range(1,5))+tx(24,10,'A',BLU)+tx(31,16.5,'B',BLU)+tx(39,12,'C',BLU)+tx(55,22,'D',BLU)
s+=_grid(100,41,40,36,5,6)+ar(100,23,145,23)+ar(100,41,100,2)+pt('M100,23 L108,5 L116,23 L124,23 L132,41 L140,23',RED,.8)+tx(96,3,'V')+tx(147,24,'x (cm)',z=3.4,a='start')+tx(95,6.5,'30',z=3.4)+tx(94.5,42,'−30',z=3.4)+''.join(tx(101.5+8*i,27,str(i),z=3.2) for i in range(1,6))
E('(i) From the left graph find the field in A, B, C and D. (ii) From the right graph draw the field.','left: V goes 8, 5, 5, 7, 1 volt at x = 0, 0.2, 0.4, 0.6, 0.8 m','E = −⟨ΔV¦Δx⟩',['A: −⟨5 − 8¦0.2⟩ = +15,   B: 0,   C: −⟨7 − 5¦0.2⟩ = −10,   D: −⟨1 − 7¦0.2⟩ = +30 V m^{-1}','right, each cm in turn:  −30, +30, 0, +30, −30 V cm^{-1}'],'(i) +15, 0, −10, +30 V m^{-1};  (ii) steps of −30, +30, 0, +30 and −30 V cm^{-1}')
FIG(s,158,48,'Potential graphs for the question above')
s=_grid(50,41,50,36,5,6)+ar(50,23,107,23)+ar(50,41,50,2)+pt('M50,41 L60,41 L60,5 L70,5 L70,23 L80,23 L80,5 L90,5 L90,41 L100,41',BLU,.8)+tx(46,3,'E')+tx(44.5,6.5,'30',z=3.4)+tx(44.5,42,'−30',z=3.4)+tx(109,24,'x (cm)',z=3.4,a='start')+''.join(tx(48.5+10*i,27,str(i),z=3.2) for i in range(1,6))
FIG(s,158,45,'The field for the right-hand graph, in V per cm')
R('Now you try',[('Two plates 1 cm apart have 10 V between them. Find E.','E = ⟨10¦0.01⟩ = 1000 V m^{-1}, from the + plate to the − plate'),
('200 μC is moved 2 cm along an equipotential surface. Find the work done.','Zero'),
('V = 5x^2 volt. Find E at x = 2 m.','E = −10x = −20 V m^{-1}, so 20 V m^{-1} along −x'),
('The potential is the same everywhere in a room. What is the electric field there?','Zero. No slope means no field.')])

# ---------- 11 PE
P('Lifting **one** charge to a height stores energy. What about building a whole group of charges, piece by piece?')
H('Energy stored in a group of charges')
P('To make three friends who dislike each other sit together, you must do some work for every **pair**. Charges are the same: energy is counted pair by pair.')
M('3 charges: 3 pairs. 4 charges: 6 pairs.')
L(['**Electrostatic potential energy** of a system is the work done to bring the charges from infinity to their places.','It is a scalar. SI unit: **joule (J)**.','Positive U: the charges want to fly apart. Negative U: they are bound together.'])
s=pos(45,36)+pos(113,36)+pos(79,5.5)+ln(47.6,36,110.4,36)+ln(46.8,34.2,77.2,7.4)+ln(111.2,34.2,80.8,7.4)+tx(38,38,'q_1')+tx(120,38,'q_2')+tx(86,6,'q_3')+tx(79,41,'r_{12}')+tx(56,20,'r_{13}')+tx(103,20,'r_{23}')
FIG(s,158,43,'Draw this: three charges and three distances')
D('Bring them one by one',[('Bring q_1 first. The space is empty, so no work is needed.','W_1 = 0'),('Bring q_2 to a distance r_{12} from q_1:','W_2 = q_2V_1 = @k ⟨q_1q_2¦r_{12}⟩'),('Bring q_3. It feels both q_1 and q_2:','W_3 = @k ( ⟨q_1q_3¦r_{13}⟩ + ⟨q_2q_3¦r_{23}⟩ )'),('Add all the work. The order of bringing them does not matter.','')])
BOX('U = @k ( ⟨q_1q_2¦r_{12}⟩ + ⟨q_1q_3¦r_{13}⟩ + ⟨q_2q_3¦r_{23}⟩ )')
E('Three charges of +2 μC each are at the corners of a triangle of side 0.3 m. Find the energy.','q = 2 × 10^{-6} C, r = 0.3 m, 3 equal pairs','U = 3 × @k ⟨q^2¦r⟩','U = 3 × ⟨9 × 10^9 × (2 × 10^{-6})^2¦0.3⟩ = 3 × 0.12','U = +0.36 J',None)
s=ln(20,8,56,8)+ln(56,8,56,40)+ln(20,40,56,40)+ln(20,8,20,40)+pos(20,8)+neg(56,8)+pos(56,40)+neg(20,40)+dot(38,24)+tx(43,25,'O')+tx(13,7,'P')+tx(63,7,'Q')+tx(63,44,'R')+tx(13,44,'S')+tx(38,6,'a')+tx(60,25,'a')
s+=ln(96,34,150,34)+pos(96,34)+pos(150,34)+dot(109.5,34)+ln(109.5,34,109.5,16,GRN,.5,'1.2 1.2')+neg(109.5,16)+tx(96,42,'10 μC')+tx(150,42,'10 μC')+tx(103,31.5,'5 cm',z=3.5)+tx(130,31.5,'15 cm',z=3.5)+tx(116,26,'5 cm',z=3.5)+tx(109.5,41,'a')+tx(105,13,'b')+tx(122,14,'−2 μC')
E('Charges +q, −q, +q and −q sit at the corners P, Q, R, S of a square of side a. (a) Find the work done to build it. (b) How much extra work brings a charge q′ to the centre O?','sides a;  diagonals √{2} a','bring them one by one:  W = charge × potential already there',['W_P = 0,   W_Q = −@k ⟨q^2¦a⟩','W_R = @k ⟨q^2¦a⟩ (−1 + ⟨1¦√{2}⟩),   W_S = −@k ⟨q^2¦a⟩ (2 − ⟨1¦√{2}⟩)','add:  W = −@k ⟨q^2¦a⟩ (4 − √{2})','at O the potentials of +q, −q, +q, −q cancel, so V_O = 0'],'(a) W = −@k ⟨q^2¦a⟩ (4 − √{2});  (b) zero')
E('Two charges of +10 μC are 20 cm apart. A charge of −2 μC is moved from a (on the line, 5 cm from one) to b (5 cm straight up from a). Find the change in energy.','at a: 5 cm and 15 cm.  At b: √{5^2 + 5^2} = 7.07 cm and √{15^2 + 5^2} = 15.81 cm','ΔU = q (V_b − V_a),  V = kQ ( ⟨1¦r_1⟩ + ⟨1¦r_2⟩ ),  k = @k',['V_a = 9 × 10^4 (⟨1¦0.05⟩ + ⟨1¦0.15⟩) = 2.4 × 10^6 V','V_b = 9 × 10^4 (⟨1¦0.0707⟩ + ⟨1¦0.1581⟩) = 1.84 × 10^6 V','ΔU = −2 × 10^{-6} × (1.84 − 2.40) × 10^6'],'ΔU = +1.12 J. The plus sign means **we** must do this work')
FIG(s,158,48,'Left: the square of charges. Right: moving a charge from a to b')
s=''
for i,(p1,p2,l1,l2,d,t) in enumerate(((1,0,'Q','−Q',15,'r'),(0,0,'−Q','−Q',15,'r'),(0,0,'−Q','−2Q',15,'r'),(1,0,'Q','−2Q',24,'2r'))):
    x=10+i*37;s+=ln(x,12,x+d,12)+(pos if p1 else neg)(x,12)+(pos if p2 else neg)(x+d,12)+tx(x,7,l1,z=3.8)+tx(x+d,7,l2,z=3.8)+tx(x+d/2,10,t,z=3.8)+tx(x+d/2,22,f'({i+1})')
MC('Arrange the energies of these four pairs in increasing order.',['1 = 4 < 2 < 3','2 = 4 < 3 < 1','2 = 3 < 1 < 4','3 < 1 < 2 < 4'],0,'With k = @k, the energies are −k⟨Q^2¦r⟩, +k⟨Q^2¦r⟩, +2k⟨Q^2¦r⟩ and −k⟨2Q^2¦2r⟩ = −k⟨Q^2¦r⟩. Do not drop the signs: negative is smaller than positive.')
FIG(s,158,24,'Find the sign first, then the size')
T('Energy of a dipole in a field')
P('A compass needle rests pointing north. Turn it, and it swings back. A dipole “rests” along \\v{E} in the same way. Turning it away stores energy.')
D('Finding that energy',[('Work done by us against the torque for a small turn dθ:','dW = τ dθ = pE sin θ dθ'),('Add from θ′ to θ:','W = ∫\\I{θ′}{θ} pE sin θ dθ = pE (cos θ′ − cos θ)'),('Choose the zero of energy at θ′ = 90°, where cos θ′ = 0:','U = −pE cos θ')])
BOX('U = −pE cos θ = −\\v{p} · \\v{E}')
L(['θ = 0°: U = −pE, lowest energy, **stable**.','θ = 90°: U = 0, torque is greatest.','θ = 180°: U = +pE, highest energy, **unstable**.'])
E('A dipole of moment 4 × 10^{-9} C m is in a field of 5 × 10^4 N C^{-1}. Find the torque at 30° and the work done to turn it from 0° to 90°.','p = 4 × 10^{-9} C m, E = 5 × 10^4 N C^{-1},  pE = 2 × 10^{-4} J','τ = pE sin θ,   W = pE (cos θ′ − cos θ)',['τ = 2 × 10^{-4} × 0.5','W = 2 × 10^{-4} × (1 − 0)'],'τ = 10^{-4} N m,  W = 2 × 10^{-4} J')
E('A water molecule has p = 6.3 × 10^{-30} C m. A sample has 10^{22} molecules, all lined up along a field of 3 × 10^5 N C^{-1}. Find the work needed to turn all of them from 0° to 90°.','p, E, number N = 10^{22}','W = U(90°) − U(0°) = 0 − (−pE) = pE',['one molecule: W = 6.3 × 10^{-30} × 3 × 10^5 = 18.9 × 10^{-25} J','all: W = 18.9 × 10^{-25} × 10^{22}'],'W = 18.9 × 10^{-3} J')
Q('Let us think a little further',[('The energy of two charges is negative. What does it tell us?','They attract. We must supply energy to separate them, like pulling two magnets apart.'),
('Torque is zero at both 0° and 180°. Why is only one of them stable?','A small push at 0° brings the dipole back. A small push at 180° makes it turn right round to 0°.')])
R('Before you turn the page',[('Find the energy of +1 μC and −1 μC kept 0.1 m apart.','U = −⟨9 × 10^9 × 10^{-12}¦0.1⟩ = −0.09 J'),
('How much work is needed to turn a dipole from 0° to 180°?','2pE'),
('Three charges +q, +q and −q are at the corners of an equilateral triangle of side a. Find the energy.','(+1 − 1 − 1) gives U = −@k ⟨q^2¦a⟩')])

# ---------- 12 flux gauss
P('We can now find field and potential. But for a long wire or a big sheet, adding up tiny pieces is tiring. Is there a **short cut**? A mathematician found one, and it begins with counting lines.')
H('Counting lines through a window')
P('Hold a window frame in the rain. Face it to the rain and plenty of drops pass through. Tilt it and fewer pass. Keep it edge-on and none pass. **Electric flux** counts field lines in the same way.')
SEE('Counting what passes through',['Sunlight coming through a window in the morning and at noon.','Water passing through a fishing net, held straight or sideways.','Air through the blades of a window shutter as you turn them.'])
M('θ is the angle with the normal, not with the surface!')
L(['**Electric flux** is the number of field lines passing normally through a surface.','It is a **scalar**. SI unit: **N m^2 C^{-1}** or **V m**.','For a closed surface, lines going out are positive and lines coming in are negative.'])
BOX('Φ_E = \\v{E} · \\v{A} = EA cos θ       closed surface:  Φ_E = ∮ \\v{E} · d\\v{A}',True)
S('A is the area and θ is the angle between \\v{E} and the **normal** to the surface.')
s=''
for x0,l in((8,'Φ = EA'),(60,'Φ = 0'),(112,'Φ = EA cos θ')):
    s+=''.join(ar(x0,y,x0+38,y,'#a5a5b8',.35) for y in(8,15,22,29))+tx(x0+19,43,l)
s+=pt('M25,5 L29,2 L29,30 L25,35 Z',RED,.5,'rgba(246,185,176,.7)')+ar(29,18.5,38,18.5,BLU,.6)+tx(39,14,'n',BLU)
s+=pt('M64,19 L92,19 L95,17 L67,17 Z',RED,.5,'rgba(246,185,176,.7)')+ar(79,18,79,6,BLU,.6)+tx(83,6,'n',BLU)
s+=pt('M124,5 L128,3 L140,31 L136,34 Z',RED,.5,'rgba(246,185,176,.7)')+ar(132,18.5,146,11,BLU,.6)+tx(149,10,'n',BLU)+tx(143,17.5,'θ')
FIG(s,158,45,'Facing the field, lying along it, and tilted. n is the normal')
E('A sheet 5 cm × 10 cm is in a field of 100 N C^{-1}. Find the flux when θ = 60° and when θ = 0°.','A = 0.05 × 0.10 = 5 × 10^{-3} m^2','Φ = EA cos θ',['Φ_{60} = 100 × 5 × 10^{-3} × 0.5','Φ_0 = 100 × 5 × 10^{-3} × 1'],'0.25 N m^2 C^{-1} and 0.5 N m^2 C^{-1}','Let us tilt the window')
s=''.join(ar(12,y,64,y,'#a5a5b8',.4) for y in(8,17,26))+tx(8,18.5,'E')
s+=pt('M72,34 L72,14 L106.6,34 Z',INK,.6)+pt('M72,14 L90,5 L124.6,25 L106.6,34',INK,.4)+ln(72,34,90,25,INK,.3,'1 1.2')+ln(90,25,124.6,25,INK,.3,'1 1.2')+ln(90,25,90,5,INK,.3,'1 1.2')+tx(68.5,33,'5 cm',a='end',z=3.8)+tx(76.4,21.5,'60°',z=3.4)+tx(112,12,'slanted side 10 cm',a='start',z=3.8)+tx(118,33,'length 15 cm',a='start',z=3.8)
E('A closed box with a triangular end is in a horizontal field of 2 × 10^3 N C^{-1}. Its upright face is 5 cm high and 15 cm long. The slanted face makes 60° with the upright face. Find the flux through each and through the whole box.','upright area = 0.05 × 0.15 m^2;  slanted side = ⟨5¦cos 60°⟩ = 10 cm','Φ = EA cos θ',['upright: 2 × 10^3 × 0.05 × 0.15 × cos 180° = −15 N m^2 C^{-1}','slanted: 2 × 10^3 × 0.10 × 0.15 × cos 60° = +15 N m^2 C^{-1}'],'−15, +15 and total 0. What enters must leave, as no charge is inside')
FIG(s,158,41,'Field lines enter by the upright face and leave by the slanted face')
P('If the surface is curved or the field is not uniform, cut the surface into tiny flat pieces, find E dA cos θ for each, and add: Φ_E = ∫ \\v{E} · d\\v{A}. For a closed surface, d\\v{A} always points **outward**.')
T('Gauss’s law: one line that saves pages')
L(['**Statement:** the total electric flux through any closed surface is ⟨1¦ε_0⟩ times the net charge **enclosed** by it.'],True)
BOX('Φ_E = ∮ \\v{E} · d\\v{A} = ⟨Q_{enclosed}¦ε_0⟩')
FIG(cr(79,22,18,'none',GRN,.6,'1.6 1.3')+pos(79,22)+''.join(ar(79+3*cos(radians(a)),22+3*sin(radians(a)),79+25*cos(radians(a)),22+25*sin(radians(a)),INK,.4) for a in(0,60,120,180,240,300) if a not in(60,120,240,300))+''.join(ar(79+3*cos(radians(a)),22+3*sin(radians(a)),79+21*cos(radians(a)),22+21*sin(radians(a)),INK,.4) for a in(50,130,230,310))+tx(94,13,'r')+tx(112,16,'Gaussian sphere',GRN,'start')+tx(79,30,'Q'),158,43,'A charge at the centre of an imagined sphere')
D('Getting it from Coulomb’s law',[('On the sphere, \\v{E} and d\\v{A} both point outward, so cos 0° = 1:','Φ_E = ∮ E dA = E ∮ dA'),('E is the same at every point of the sphere, and ∮ dA = 4πr^2:','Φ_E = @k ⟨Q¦r^2⟩ × 4πr^2'),('r^2 cancels! So the flux does not depend on the size of the sphere:','Φ_E = ⟨Q¦ε_0⟩')])
L(['The closed surface may have **any shape**. It is only imagined.','Charges outside add **zero** net flux. Their lines go in and come out.','But \\v{E} on the surface is due to **all** charges, inside and outside.','In a medium: Φ_E = ⟨Q¦ε_0ε_r⟩.'])
s=cr(30,22,13,'none',GRN,.6)+pos(30,22)+cr(60,22,13,'none',GRN,.6)+neg(70,5)+pos(72,40)+tx(30,40,'A_1',GRN)+tx(60,40,'A_2',GRN)+tx(24,20,'+Q',z=3.6)
s+=rc(100,12,26,26,'none',GRN,.6)+rc(110,4,26,26,'none',GRN,.4)+ln(100,12,110,4,GRN,.4)+ln(126,12,136,4,GRN,.4)+ln(126,38,136,30,GRN,.4)+ln(100,38,110,30,GRN,.4)+pos(115,17)+neg(121,26)+neg(146,14)+tx(108.5,18.5,'+5q',z=3.6)+tx(114.5,28,'−2q',z=3.6)+tx(149,22,'−10q',z=3.6)
E('(i) Find the flux through the closed surfaces A_1 and A_2. (ii) Find the flux through the cube.','','Φ_E = ⟨Q_{enclosed}¦ε_0⟩',['A_1 has Q inside;  A_2 has nothing inside','cube: inside charge = +5q − 2q = 3q;  −10q is outside'],'(i) ⟨Q¦ε_0⟩ and 0;  (ii) ⟨3q¦ε_0⟩')
FIG(s,158,43,'Only the inside counts')
s=el(79,26,42,24,'rgba(120,170,220,.12)',INK,.6)+pos(88,14)+neg(68,24)+pos(98,37)+tx(95,13,'+2q')+tx(62,22,'−q')+tx(105,37,'+q')
s+=f'<g transform="rotate(-27 78 19)">{el(78,19,19,8,"none",RED,.6)}</g><g transform="rotate(24 83 30.5)">{el(83,30.5,24,7.5,"none",GRN,.6)}</g>'+el(66,27,6.5,14,'none',BLU,.6)
s+=tx(116,10,'A')+tx(99.5,8,'B',RED)+tx(108,44,'C',GRN)+tx(62,46,'D',BLU)
MC('Four closed surfaces A, B, C and D surround the charges as shown. Arrange the flux in increasing order.',['D < C < B < A','A < B = C < D','C < A = B < D','D > C > B > A'],0,'Add the charges inside each. A: 2q − q + q = 2q. B: 2q − q = q. C: −q + q = 0. D: −q. So D is the smallest and A the largest.')
FIG(s,158,54,'A holds all three. B: +2q and −q. C: −q and +q. D: only −q')
MC('A closed bag in water (ε_r = 80) holds the charges −q, +2q and +q. The total flux through the bag is',['⟨80q¦ε_0⟩','⟨q¦40ε_0⟩','⟨q¦80ε_0⟩','⟨q¦160ε_0⟩'],1,'The net charge is 2q. In water, Φ = ⟨Q¦ε_0ε_r⟩ = ⟨2q¦80ε_0⟩ = ⟨q¦40ε_0⟩.')
Q('What do you think?',[('The flux through a closed surface is zero. Is the field zero on it?','Not always. Put a dipole inside: net charge zero, flux zero, but the field is not zero.'),
('A balloon with a charge at its centre is blown bigger. Does the flux change?','No. The same lines still pass through the bigger balloon.')])
R('Can you do these?',[('A charge of 17.7 nC is at the centre of a cube. Find the total flux and the flux through one face.','Total = ⟨17.7 × 10^{-9}¦8.85 × 10^{-12}⟩ = 2000 N m^2 C^{-1}; one face = 333.3 N m^2 C^{-1}'),
('A closed surface has +5 μC, −3 μC and −2 μC inside. What is the net flux?','Zero, as the net charge is zero'),
('What is the flux through a closed surface that holds one electron and two protons?','⟨e¦ε_0⟩ = 1.8 × 10^{-8} N m^2 C^{-1}')])

# ---------- 13 applications
P('Gauss gave us a key. Let us open three famous locks with it.')
H('Three famous shapes, one easy law')
P('To buy a shirt you first check the size. To use Gauss’s law you first pick a surface that **fits the shape** of the charge. Then the integral becomes simple multiplication.')
T('A long charged wire')
s=el(79,8,16,3.6,'none',GRN,.6)+el(79,40,16,3.6,'none',GRN,.6)+ln(63,8,63,40,GRN,.6)+ln(95,8,95,40,GRN,.6)+ln(79,0,79,49,RED,1)+''.join(tx(76.5,y,'+',RED) for y in(5,14,22,30,38,47))+ar(79,24,95,24,INK,.4)+tx(87,22.5,'r')+ar(95,17,113,17,BLU,.6)+tx(116,18.5,'E')+ar(63,17,45,17,BLU,.6)+tx(42,18.5,'E')+ln(125,8,125,40,INK,.3)+tx(130,25,'L')
FIG(s,158,50,'Draw this: a cylinder of radius r and length L around the wire')
M('Flat ends: E is along the surface, so no lines pass.')
D('Choose a cylinder and count the flux',[('Let the charge per unit length be λ. Then the charge inside the cylinder is:','Q = λL'),('Top and bottom faces: \\v{E} is perpendicular to d\\v{A}, so the flux is zero.',''),('Curved face: \\v{E} is parallel to d\\v{A}, so the flux is E × area:','Φ_E = E × 2πrL'),('Use Gauss’s law. L cancels:','E × 2πrL = ⟨λL¦ε_0⟩')])
BOX('E = ⟨λ¦2πε_0r⟩   (outward if λ is positive)')
L(['E falls as ⟨1¦r⟩. Double the distance: the field becomes **half**.','It is exact for an endless wire. For a real wire, use it near the middle, far from the ends.'])
T('A huge charged sheet')
s=pt('M62,8 L82,2 L82,42 L62,48 Z',RED,.5,'rgba(246,185,176,.35)')+''.join(tx(x,y,'+',RED) for x,y in((67,14),(76,11),(67,27),(76,38),(67,39)))
s+=el(38,25,3.5,8,'none',GRN,.6)+el(106,25,3.5,8,'none',GRN,.6)+ln(38,17,62,17,GRN,.5)+ln(38,33,62,33,GRN,.5)+ln(82,17,106,17,GRN,.5)+ln(82,33,106,33,GRN,.5)+ar(34,25,14,25,BLU,.7)+ar(110,25,130,25,BLU,.7)+tx(10,26.5,'E')+tx(134,26.5,'E')+tx(38,40,'area A')+tx(106,40,'area A')
FIG(s,158,50,'Draw this: a cylinder passing through the sheet')
D('Where do the lines leave?',[('Let the charge per unit area be σ. The sheet area cut by the cylinder is A:','Q = σA'),('Curved face: no flux, as \\v{E} runs along it. Each flat face gives EA:','Φ_E = EA + EA = 2EA'),('Use Gauss’s law. A cancels:','2EA = ⟨σA¦ε_0⟩')])
BOX('E = ⟨σ¦2ε_0⟩   (the same at every distance!)')
P('**Two parallel sheets** with +σ and −σ: between them the two fields add, and outside they cancel.',True)
F('between the sheets:  E = ⟨σ¦2ε_0⟩ + ⟨σ¦2ε_0⟩ = ⟨σ¦ε_0⟩       outside:  E = 0')
T('A charged hollow ball')
s=cr(32,25,13,'rgba(246,185,176,.3)',RED,.7)+cr(32,25,21,'none',GRN,.5,'1.6 1.3')+cr(32,25,7,'none',BLU,.5,'1.6 1.3')+ar(32,25,41.2,15.8)+tx(41,23,'R')+tx(59,12,'r > R',GRN)+tx(32,36.3,'r < R',BLU,z=3.6)
s+=ar(88,44,88,3)+ar(88,44,150,44)+tx(83,6,'E')+tx(154,45.5,'r')+pt('M88,44 L108,44',BLU,.9)+ln(108,44,108,10,INK,.3,'1 1.2')+pt('M108,10 '+' '.join(f'L{x},{44-34*(20/(x-88))**2:.1f}' for x in range(109,150,2)),BLU,.8)+tx(108,49.5,'R')+tx(98,41,'E = 0',BLU,z=3.6)+tx(128,20,'falls as 1 ÷ r²',BLU,z=3.8)
FIG(s,158,51,'Draw both: the shell with its two imagined spheres, and the graph')
D('Outside, on the skin, and inside',[('Outside (r > R): take a sphere of radius r. All the charge Q is inside it:','E × 4πr^2 = ⟨Q¦ε_0⟩   so   E = @k ⟨Q¦r^2⟩'),('On the surface (r = R):','E = @k ⟨Q¦R^2⟩'),('Inside (r < R): the sphere has no charge in it:','E × 4πr^2 = 0   so   E = 0')])
P('From outside, the shell acts as if all its charge were at the centre. Inside, the field is zero, so the **potential is constant**: V = @k ⟨Q¦R⟩.')
MC('Which charge arrangement gives a uniform electric field?',['a point charge','a uniformly charged infinite line','a uniformly charged infinite plane','a uniformly charged spherical shell'],2,'For the plane, E = ⟨σ¦2ε_0⟩ has no r in it. For a point charge and outside a shell E falls as ⟨1¦r^2⟩, and for a line as ⟨1¦r⟩.')
s=''
for i,k in enumerate('abcd'):
    x=12+37*i;s+=ar(x,30,x+29,30,INK,.4)+ar(x,30,x,4,INK,.4)+tx(x-2.5,4,'V',z=3.4)+tx(x+30,34.5,'r',z=3.4)+tx(x+10,34.5,'R',z=3.4)+tx(x+14,41,f'({k})')+ln(x+10,30,x+10,10,INK,.2,'1 1.2')
    dec=' '.join(f'L{x+10+j},{30-20*10/(10+j):.1f}' for j in range(0,17))
    s+=pt({'a':f'M{x+10},30 L{x+10},10 '+dec,'b':f'M{x},10 L{x+10},10 '+dec,'c':f'M{x},30 L{x+10},10 L{x+20},30','d':f'M{x},30 L{x+10},10 '+dec}[k],RED,.7)
MC('A thin metal shell of radius R has charge Q. Which graph shows its potential?',['graph (a)','graph (b)','graph (c)','graph (d)'],1,'Inside, E = 0, so V does not change: it stays at @k ⟨Q¦R⟩. Outside it falls as ⟨1¦r⟩. Many students pick (a), but that is the shape of the graph for **E**, not V.')
FIG(s,158,43,'Potential against distance from the centre')
E('A long wire has λ = 5 × 10^{-7} C m^{-1}. Find E at 10 cm from it.','r = 0.1 m,  ⟨1¦2πε_0⟩ = 18 × 10^9','E = ⟨λ¦2πε_0r⟩','E = ⟨18 × 10^9 × 5 × 10^{-7}¦0.1⟩','E = 9 × 10^4 N C^{-1}, away from the wire','Let us use all three')
E('A shell of radius 10 cm has 4 nC. Find E at 5 cm, 10 cm and 20 cm from the centre.','Q = 4 × 10^{-9} C, R = 0.1 m','E = @k ⟨Q¦r^2⟩ for r ≥ R;  E = 0 for r < R',['at 10 cm: ⟨9 × 10^9 × 4 × 10^{-9}¦(0.1)^2⟩ = 3600 N C^{-1}','at 20 cm: ⟨36¦(0.2)^2⟩ = 900 N C^{-1}'],'0, 3600 N C^{-1} and 900 N C^{-1}, outward')
P('Gauss’s law gives E quickly only when the charge has a neat shape: a ball, a long cylinder or a flat plane. For a dipole there is no such neat surface, so we used Coulomb’s law there.')
Q('Have you ever wondered?',[('Go farther from a huge sheet. The field does not fall. How?','Far away, each small part pulls less, but more parts of the sheet “look straight” at you. The two effects balance.'),
('Is a real sheet ever infinite?','No. The result is good when we are near the middle and the distance is small compared with the sheet.')])
R('Pick up your pen',[('The fields at 10 cm from a small charge and at 10 cm from a long wire are equal. You move to 20 cm from each. Which field is bigger now?','The field of the wire. It becomes half; that of the small charge becomes one fourth.'),
('A sheet has σ = 1.77 × 10^{-9} C m^{-2}. Find E near it. What is E between two such sheets with opposite charges?','⟨σ¦2ε_0⟩ = 100 N C^{-1}; between two sheets ⟨σ¦ε_0⟩ = 200 N C^{-1}'),
('E is 600 N C^{-1} at 2 cm from a long wire. Find E at 6 cm.','E falls as ⟨1¦r⟩, so 200 N C^{-1}')])

# ---------- 14 conductors
P('We found that a charged hollow ball has no field inside. Is that true only for a ball? For metals, something even better is true.')
H('Metals keep their inside calm')
P('In a noisy market, a good house keeps its rooms quiet. A metal does the same with electricity: whatever happens outside, the field **inside** stays zero.')
SEE('Have you noticed?',['A mobile phone often loses its signal inside a lift.','A person inside a car is safe when lightning strikes the car.','Costly electronic parts come packed in shiny metal-coated bags.'])
s=rc(58,8,42,32,'#dcdce6')+''.join(ar(20,y,57,y,RED,.4)+ar(101,y,138,y,RED,.4)+tx(61.5,y+1.4,'−',BLU)+tx(96.5,y+1.4,'+',RED) for y in(12,18,24,30,36))+ar(79,20,90,20,RED,.6)+tx(80,17.5,'E',RED)+ar(79,28,68,28,BLU,.6)+tx(80,34.5,'E_{int}',BLU)+tx(14,25,'E',RED)
FIG(s,158,43,'Free electrons shift until the field inside becomes zero')
P('When a metal is put in a field, its free electrons rush to one side. The two sides become charged and make an inside field that cancels the outside one. This takes only about 10^{-16} s.')
M('“At rest” is the key condition.')
L(['Inside a conductor in **electrostatic equilibrium**, \\v{E} = 0, whether it is solid or hollow. If not, free electrons would move.','There is **no net charge inside**. Any extra charge stays on the surface.','Just outside, \\v{E} is **perpendicular** to the surface and E = ⟨σ¦ε_0⟩.','The potential is the **same** on the surface and inside.'])
T('Four facts about a metal at rest, with reasons')
L(['**E = 0 inside.** If there were a field, free electrons would move, and the metal would not be at rest.','**No net charge inside.** Draw a closed surface just under the skin. E = 0 on it, so the flux is zero, and by Gauss’s law the charge inside is zero.','**E is perpendicular to the surface.** A part along the surface would push the electrons along it.','**Same potential everywhere.** No field inside and none along the surface, so no work is needed to move a charge.'],True)
D('The field just outside a metal',[('Take a small flat cylinder, half inside the metal and half outside. Only the outer flat face has flux:','Φ_E = EA'),('The charge inside the cylinder is σA:','EA = ⟨σA¦ε_0⟩   so   E = ⟨σ¦ε_0⟩')])
T('A metal umbrella: electrostatic shielding')
L(['A hollow metal box protects its inside from outside electric fields. Such a box is a **Faraday cage**.','In a thunderstorm, sit inside a **closed bus or car**, not under a tree. The charge stays on the metal body.'])
T('Charging without touching: electrostatic induction')
s=''
def ball(x,n,l):
    return cr(x,14,9,'rgba(255,255,255,.5)')+tx(x,35.5,l,z=3.5)
s+=rc(8,11,11,5,'#b9cdf2',BLU)+tx(13.5,15,'− − −',BLU,z=3.4)+ball(34,1,'electrons move away')+tx(27.5,15.5,'+',RED)+tx(28.5,10.5,'+',RED,z=3.6)+tx(28.5,21,'+',RED,z=3.6)+tx(41,15.5,'−',BLU)+tx(40,10.5,'−',BLU,z=3.6)+tx(40,21,'−',BLU,z=3.6)
s+=rc(57,11,11,5,'#b9cdf2',BLU)+tx(62.5,15,'− − −',BLU,z=3.4)+ball(82,1,'connect to earth')+tx(75.5,15.5,'+',RED)+tx(76.5,10.5,'+',RED,z=3.6)+tx(76.5,21,'+',RED,z=3.6)+ln(91,14,98,14)+ln(98,14,98,26)+ln(94,26,102,26)+ln(95.5,27.5,100.5,27.5)+ln(97,29,99,29)
s+=ball(134,1,'remove earth, then the rod')+tx(127.5,15.5,'+',RED)+tx(140.5,15.5,'+',RED)+tx(134,9.5,'+',RED)+tx(134,21.8,'+',RED)
FIG(s,158,37,'A negative rod leaves the ball positive, without any touch')
L(['Bring a negative rod near a neutral metal ball on an insulating stand. Electrons move to the far side. The near side becomes positive.','Connect the ball to the earth. The electrons go to the ground. The positive charges stay, held by the rod.','Remove the earth wire **first**.','Take the rod away. The positive charge spreads evenly over the ball.'])
P('The ball got charged **without contact**. This is **electrostatic induction**, and the new charge is **opposite** to that of the rod.')
E('A metal surface has σ = 2 × 10^{-6} C m^{-2}. Find the field just outside.','σ = 2 × 10^{-6} C m^{-2}','E = ⟨σ¦ε_0⟩','E = ⟨2 × 10^{-6}¦8.85 × 10^{-12}⟩','E = 2.26 × 10^5 N C^{-1}, perpendicular to the surface',None)
s=''
for y in range(6):s+=ar(20+y*17,2,20+y*17,40,'#d9a0a0',.3)
s+=ln(12,42,140,42)+ln(12,42,12,2)+tx(143,46,'x')+tx(8,5,'y')+tx(112,6,'E',RED)
for hh,R_,c_,l in((20,70,BLU,'+q'),(27,92,INK,'no charge'),(35,118,RED,'−q')):
    s+=pt(f'M12,42 Q{12+R_/2},{42-2*hh} {12+R_},42',c_,.6,'none','' if l=='no charge' else '1.6 1')+tx(12+R_,47.5,l,c_,z=3.7)
E('A small ball of mass m and charge +q is thrown with speed v_0 at angle θ. There is a uniform field E pointing down. Find the time of flight, greatest height and range. What changes for −q?','two downward forces: mg and qE','a = g + ⟨qE¦m⟩, constant. So use the projectile formulas with a in place of g',['T = ⟨2v_0 sin θ¦g + ⟨qE¦m⟩⟩,   h_{max} = ⟨v_0^{2} sin^2 θ¦2 (g + ⟨qE¦m⟩)⟩','R = ⟨v_0^{2} sin 2θ¦g + ⟨qE¦m⟩⟩'],'All three become smaller for +q. For −q, a = g − ⟨qE¦m⟩, so all three become bigger. The path is still a parabola')
FIG('<g transform="translate(0,4)">'+s+'</g>',158,54,'Same throw, three different charges')
R('Now you try',[('Why is the field at a metal surface always perpendicular to it?','If a part of E were along the surface, free charges would move along it. At rest they do not, so that part is zero.'),
('A metal shell has a cavity with a charge +q inside it. The shell is neutral. What charges appear on its inner and outer surfaces?','−q on the inner surface, +q on the outer surface'),
('Your phone loses signal inside a lift. Explain in one line.','The metal walls act as a shield and stop most of the electric field of the signal.')])

# ---------- 15 dielectrics
P('Metals have free electrons. Wood, glass and plastic do not. So does a field do **nothing** to them? Not quite.')
H('Insulators that lean a little')
P('In a packed bus, people cannot walk, but when the driver brakes everyone **leans**. In an insulator the electrons are bound to their atoms and cannot walk away, but in a field they lean a little. Such a material is called a **dielectric**.')
SEE('You have seen this lean',['A rubbed balloon stays stuck to the wall.','Plastic wrap clings to a bowl.','A thin stream of tap water bends towards a rubbed comb.'])
L(['**Non-polar molecules** (H_2, O_2, CO_2): the centres of + and − charge are at the same point. No dipole moment. A field pulls the centres apart and **creates** a dipole moment.','**Polar molecules** (H_2O, N_2O, HCl, NH_3): the centres are already apart. But the molecules point in all directions, so the total is zero. A field **turns** them to point its own way.'])
L(['**Dielectric:** a non-conducting material with no free electrons. Examples: ebonite, glass, mica.','**Polarisation** \\v{P} is the total dipole moment per unit volume of the dielectric. SI unit: C m^{-2}.','For most dielectrics it is directly proportional to the outside field.'])
BOX('\\v{P} = χ_e \\v{E}_{ext}',True)
S('χ_e is the electric susceptibility: it tells how easily the material is polarised. (Some books write ε_0χ_e\\v{E}, with χ_e as a pure number.)')
s=rc(20,6,4,36,'#f6b9b0',RED)+rc(134,6,4,36,'#b9cdf2',BLU)+rc(42,8,74,32,'rgba(255,255,255,.45)')
for y in(14,24,34):
    for x in(52,70,88,106):s+=el(x,y,6,3,'rgba(255,255,255,.7)',INK,.3)+tx(x-3.4,y+1.3,'−',BLU,z=3.8)+tx(x+3.4,y+1.3,'+',RED,z=3.8)
s+=''.join(tx(22,y,'+',RED,z=3.8) for y in(12,20,28,36))+''.join(tx(136,y,'−',BLU,z=3.8) for y in(12,20,28,36))+ar(24.6,3,133,3,INK,.5)+tx(79,1.6,'E_{ext}',z=3.6)+ar(110,45.5,48,45.5,GRN,.5)+tx(79,50.5,'E_{int}',GRN,z=3.8)
FIG('<g transform="translate(0,2)">'+s+'</g>',158,54,'The molecules line up and make a small field of their own, the other way round')
M('Metal: field inside is zero. Dielectric: field inside is only reduced.')
L(['The aligned molecules leave − charges on one face and + charges on the other.','These bound charges make an internal field **opposite** to the outside field.','So the net field inside is **reduced**, but not zero.'])
F('E = E_{ext} − E_{int} = ⟨E_{ext}¦ε_r⟩')
L(['If the field is too strong, electrons are torn out and the dielectric starts to conduct. This is **dielectric breakdown**.','**Dielectric strength** is the maximum field a dielectric can bear before breakdown. For air it is **3 × 10^6 V m^{-1}**.'])
TAB([['Material','Dielectric strength (V m^{-1})'],['Mica','100 × 10^6'],['Teflon','60 × 10^6'],['Paper','16 × 10^6'],['Pyrex glass','14 × 10^6'],['Air','3 × 10^6']])
P('Air is the weakest in this list. That is why sparks jump through air, and why good capacitors use mica or plastic between their plates.')
E('In a thunderstorm the bottom of a cloud is 1000 m above the ground. Air breaks down at 3 × 10^6 V m^{-1}. (a) Find the potential difference between the cloud and the ground. (b) A flash carries 25 C. How much energy reaches the ground?','d = 1000 m, E = 3 × 10^6 V m^{-1}, Q = 25 C','V = Ed,   U = QV',['V = 3 × 10^6 × 1000 = 3 × 10^9 V','U = 25 × 3 × 10^9'],'V = 3 × 10^9 V,  U = 75 × 10^9 J')
Q('Stop and imagine',[('What is lightning, in one line?','It is the breakdown of air: the field between cloud and ground goes above 3 × 10^6 V m^{-1}.'),
('Why does a rubbed balloon stick to a neutral wall?','The balloon polarises the wall. The opposite charges in the wall are nearer to the balloon than the like charges, so attraction wins.')])
R('Before you turn the page',[('Two plates are 2 mm apart in air. What is the highest voltage they can hold?','V = 3 × 10^6 × 2 × 10^{-3} = 6000 V'),
('An outside field of 6000 V m^{-1} acts on a slab with ε_r = 3. Find the net field inside.','2000 V m^{-1}')])

# ---------- 16 capacitor
P('We know how charges sit on metals and how insulators lean. Put two metal plates together with an insulator between them, and you get one of the most useful parts in electronics.')
H('A little tank for charge')
P('A water tank stores water. A **capacitor** stores charge and electrical energy. A wide tank takes more water for the same rise in level. A “big” capacitor takes more charge for the same rise in voltage.')
SEE('Where is it hiding?',['In the ceiling fan: the small box called the condenser gives the first push to turn the fan.','Under each key of many computer keyboards: pressing brings two plates closer, C changes, and the computer knows the key.','In a camera flash and in a phone charger.','In the heart-shock machine used in hospitals.'])
M('Farad is huge. Real ones are μF, nF and pF.')
L(['A capacitor has two conductors separated by a small gap. One has +Q, the other −Q.','**Capacitance** is the ratio of the charge on either conductor to the potential difference between them.','SI unit: **farad (F)**. 1 F = 1 C V^{-1}. It is a scalar and always positive.','It depends on shape, size and the medium. It does **not** depend on Q or V.'])
BOX('C = ⟨Q¦V⟩',True)
T('Two flat plates')
s=rc(35,8,88,2.6,'#f6b9b0',RED)+rc(35,32,88,2.6,'#b9cdf2',BLU)+''.join(ar(x,12,x,31,INK,.4) for x in range(43,120,15))+''.join(tx(x,6.5,'+',RED) for x in range(43,120,11))+''.join(tx(x,39.6,'−',BLU) for x in range(43,120,11))+ln(128,10.6,128,32,INK,.3)+tx(132,23,'d')+tx(28,11,'+Q',RED)+tx(28,35,'−Q',BLU)+tx(84,23,'E')+tx(144,11,'area A')
FIG(s,158,41,'Draw this: area A, gap d, uniform field between the plates')
D('From charge to capacitance',[('Surface charge density on each plate:','σ = ⟨Q¦A⟩'),('Field between the plates:','E = ⟨σ¦ε_0⟩ = ⟨Q¦Aε_0⟩'),('The field is uniform, so:','V = Ed = ⟨Qd¦Aε_0⟩'),('Put this in C = ⟨Q¦V⟩. Q cancels:','C = ⟨ε_0A¦d⟩')])
BOX('C = ⟨ε_0A¦d⟩')
S('A is the area of one plate and d is the gap. Bigger plates or a smaller gap give a bigger C.')
E('A capacitor has square plates of side 5 cm, 1 mm apart in air. Find C. How much charge does it take from a 10 V battery?','A = (0.05)^2 = 2.5 × 10^{-3} m^2, d = 10^{-3} m','C = ⟨ε_0A¦d⟩,   Q = CV',['C = ⟨8.85 × 10^{-12} × 2.5 × 10^{-3}¦10^{-3}⟩ = 22.1 × 10^{-12} F','Q = 22.1 × 10^{-12} × 10'],'C = 22.1 pF,  Q = 221 pC','Let us build one')
L(['Area doubled: C **doubles**. Gap doubled: C becomes **half**. V doubled: C does **not** change; Q doubles.','Total charge of a capacitor is +Q − Q = 0. “Charge stored” means the charge on **one** plate.','The formula holds when the gap is very small compared with the plates.'])
T('The energy inside the tank')
P('The first drop of charge goes in easily. Later drops are pushed back by those already there, so each one needs more work.',True)
D('Adding up the work',[('When the charge is q, the voltage is ⟨q¦C⟩. Work to add dq:','dW = V dq = ⟨q¦C⟩ dq'),('Add from 0 to Q:','W = ∫\\I{0}{Q} ⟨q¦C⟩ dq = ⟨Q^2¦2C⟩'),('This work is stored as energy. Use Q = CV:','U = ⟨Q^2¦2C⟩ = ⟨1¦2⟩ CV^2 = ⟨1¦2⟩ QV')])
M('Energy lives in the field, in the space between the plates.')
P('**Energy density** is the energy stored per unit volume. Put C = ⟨ε_0A¦d⟩ and V = Ed, and divide by the volume Ad:',True)
BOX('u_E = ⟨1¦2⟩ ε_0E^2   (unit: J m^{-3})')
E('Find the energy stored in a 10 μF capacitor charged to 200 V.','C = 10 × 10^{-6} F, V = 200 V','U = ⟨1¦2⟩ CV^2','U = ⟨1¦2⟩ × 10 × 10^{-6} × (200)^2','U = 0.2 J')
MC('The voltage on a capacitor is raised from V to 2V. Which is correct?',['Q is the same, C is doubled','Q is doubled, C is doubled','C is the same, Q is doubled','both stay the same'],2,'C depends only on size, gap and material. So Q = CV simply doubles. The energy becomes four times.')
MC('A parallel plate capacitor stores charge Q at voltage V. The plate area and the gap are both doubled. Which quantity changes?',['capacitance','charge','voltage','energy density'],3,'C = ⟨ε_0A¦d⟩ is unchanged, so for the same V the charge is the same. But E = ⟨V¦d⟩ becomes half, so u_E = ⟨1¦2⟩ ε_0E^2 becomes one fourth.')
AN('Write any four uses of capacitors. Is there any danger?',['Flash capacitors in digital cameras.','Heart defibrillators, which give a sudden burst of energy to the chest.','Ignition systems of vehicles, to remove sparking.','Power supplies, to reduce changes in voltage, and in power transmission, to raise efficiency.','Danger: a capacitor keeps its charge for some time after the power is off. So do not touch the back of a TV just after switching it off.'])
Q('A question to carry home',[('Voltage on a capacitor is doubled. What happens to C, Q and U?','C stays the same, Q doubles, U becomes four times.'),
('An old TV can give a shock even after it is unplugged. Why?','Its capacitors may still hold charge.')])
R('Can you do these?',[('A 12 pF capacitor holds 6 nC. Find the voltage.','V = ⟨6 × 10^{-9}¦12 × 10^{-12}⟩ = 500 V'),
('A 5 μF capacitor stores 0.1 J. Find its voltage.','V = √{⟨2U¦C⟩} = √{4 × 10^4} = 200 V'),
('Charge is doubled and voltage becomes 4 times on a changed capacitor. How did C change?','C′ = ⟨2Q¦4V⟩ = half of C')])

# ---------- 17 dielectric in cap
P('We left air between the plates. What if we slide in the “leaning” material from a few pages ago?')
H('Slipping a slab into the gap')
P('Sit on a full suitcase and there is room for more clothes. A dielectric slab does the same: it weakens the field inside, so the capacitor can take **more charge for the same voltage**.')
M('First ask: is the battery still joined? The whole answer depends on it.')
s=''
for x0,l,b in((8,'battery removed',0),(88,'battery joined',1)):
    s+=rc(x0+12,5,40,2.2,'#f6b9b0',RED)+rc(x0+12,25,40,2.2,'#b9cdf2',BLU)+rc(x0+12,7.6,40,17,'rgba(224,170,80,.4)',ORG)+tx(x0+32,17.6,'ε_r')+tx(x0+32,45 if b else 34,l,GRN)
    if b:s+=pt(f'M{x0+12},6 L{x0+2},6 L{x0+2},36 L{x0+30},36',INK,.45)+pt(f'M{x0+33},36 L{x0+62},36 L{x0+62},26 L{x0+52},26',INK,.45)+ln(x0+30,31.5,x0+30,40.5,INK,.5)+ln(x0+33,33.5,x0+33,38.5,INK,1)
FIG(s,158,47,'Two stories: Q is locked, or V is locked')
D('Story one: the battery is removed first',[('Charge has no way out, so Q = Q_0. The field is reduced by the slab:','E = ⟨E_0¦ε_r⟩'),('Voltage:','V = Ed = ⟨V_0¦ε_r⟩'),('Capacitance:','C = ⟨Q_0¦V⟩ = ε_rC_0 = ⟨ε_rε_0A¦d⟩'),('Energy:','U = ⟨Q_0^{2}¦2C⟩ = ⟨U_0¦ε_r⟩')])
D('Story two: the battery stays joined',[('The battery holds the voltage, so V = V_0. It sends extra charge:','Q = ε_rQ_0'),('Capacitance:','C = ⟨Q¦V_0⟩ = ε_rC_0'),('Energy:','U = ⟨1¦2⟩ CV_0^{2} = ε_rU_0')])
TAB([['Quantity','Battery removed','Battery joined'],['Charge Q','same','ε_r times'],['Voltage V','⟨1¦ε_r⟩ times','same'],['Field E','⟨1¦ε_r⟩ times','same'],['Capacitance C','ε_r times','ε_r times'],['Energy U','⟨1¦ε_r⟩ times','ε_r times']])
E('A capacitor filled with mica (ε_r = 5) is joined to 10 V. Plate area is 6 cm^2 and gap is 6 mm. (a) Find C, Q and the energy. (b) The battery is removed and then the mica is pulled out. Find the new C, Q and energy. Where does the extra energy come from?','A = 6 × 10^{-4} m^2, d = 6 × 10^{-3} m','C = ⟨ε_rε_0A¦d⟩,  Q = CV,  U = ⟨1¦2⟩ CV^2',['(a) C = ⟨5 × 8.85 × 10^{-12} × 6 × 10^{-4}¦6 × 10^{-3}⟩ = 4.425 × 10^{-12} F','Q = 4.425 × 10^{-12} × 10 = 44.25 × 10^{-12} C;   U = ⟨1¦2⟩ × 4.425 × 10^{-12} × (10)^2 = 2.21 × 10^{-10} J','(b) C_0 = ⟨C¦ε_r⟩ = 0.885 × 10^{-12} F;   Q stays 44.25 pC','U_0 = ε_rU = 5 × 2.21 × 10^{-10} = 11.05 × 10^{-10} J'],'(a) 4.425 pF, 44.25 pC, 2.21 × 10^{-10} J;  (b) 0.885 pF, 44.25 pC, 11.05 × 10^{-10} J. The extra 8.84 × 10^{-10} J is the work we do in pulling the mica out','Let us fill the gap, then empty it')
s=''
for x0,l in((20,'P: side by side'),(95,'Q: one above the other')):
    s+=rc(x0,5,44,2.2,'#f6b9b0',RED)+rc(x0,27,44,2.2,'#b9cdf2',BLU)+tx(x0+22,36,l,GRN)
s+=rc(20,7.6,22,19,'rgba(224,170,80,.4)',ORG)+tx(31,18.5,'ε_r')+tx(53,18.5,'air')+rc(95,7.6,44,9.5,'rgba(224,170,80,.4)',ORG)+tx(117,14,'ε_r')+tx(117,23.5,'air')
E('A slab fills half of the gap: in P it covers half the area, in Q it covers half the thickness. Find C for both.','','P is two capacitors in parallel; Q is two in series',['C_P = ⟨ε_0ε_r(A ÷ 2)¦d⟩ + ⟨ε_0(A ÷ 2)¦d⟩'.replace('ε_0ε_r(A ÷ 2)¦d','ε_0ε_rA¦2d').replace('ε_0(A ÷ 2)¦d','ε_0A¦2d'),'⟨1¦C_Q⟩ = ⟨d¦2ε_0ε_rA⟩ + ⟨d¦2ε_0A⟩'],'C_P = ⟨ε_0A¦2d⟩ (1 + ε_r),   C_Q = ⟨2ε_0A¦d⟩ ⟨ε_r¦1 + ε_r⟩')
FIG(s,158,38,'Half filled in two ways')
R('Pick up your pen',[('A capacitor stays joined to a battery. A slab with ε_r = 4 fills it. The energy was U. What is it now?','4U'),
('The battery is removed and then a slab with ε_r = 4 is put in. The energy was U. Where did the rest go?','It becomes ⟨U¦4⟩. The rest does work: the field pulls the slab in.')])

# ---------- 18 combos
P('One capacitor may not be the size we want. So we join several, just as we join friends for a job.')
H('Capacitors holding hands')
P('Two doors one after another slow a crowd. Two doors side by side let more people through. Capacitors in **series** together hold less; capacitors in **parallel** together hold more.')
def cap(x,y,l):return ln(x-1.3,y-5,x-1.3,y+5,INK,.8)+ln(x+1.3,y-5,x+1.3,y+5,INK,.8)+tx(x,y-7,l)
def bat(x,y):return ln(x-1.3,y-4.5,x-1.3,y+4.5,INK,.5)+ln(x+1.3,y-2.4,x+1.3,y+2.4,INK,1.1)
s=ln(5,14,18.7,14)+cap(20,14,'C_1')+ln(21.3,14,36.7,14)+cap(38,14,'C_2')+ln(39.3,14,54.7,14)+cap(56,14,'C_3')+ln(57.3,14,71,14)+ln(5,14,5,40)+ln(71,14,71,40)+ln(5,40,36.7,40)+ln(39.3,40,71,40)+bat(38,40)+tx(38,34,'V')+tx(20,24.5,'V_1',GRN)+tx(38,24.5,'V_2',GRN)+tx(56,24.5,'V_3',GRN)
s+=ln(92,8,92,46)+ln(150,8,150,46)
for i,y in enumerate((8,20,32)):s+=ln(92,y,119.7,y)+ln(122.3,y,150,y)+ln(119.7,y-4,119.7,y+4,INK,.8)+ln(122.3,y-4,122.3,y+4,INK,.8)+tx(128,y-1.6,f'C_{i+1}',a='start')
s+=ln(92,46,119.7,46)+ln(122.3,46,150,46)+bat(121,46)+tx(128,44,'V',a='start')+tx(38,52,'in series')+tx(121,55,'in parallel')
FIG(s,158,56,'Draw both circuits')
M('Series: same Q. Parallel: same V.')
D('In series',[('Each capacitor gets the **same charge** Q. The voltages add:','V = V_1 + V_2 + V_3 = ⟨Q¦C_1⟩ + ⟨Q¦C_2⟩ + ⟨Q¦C_3⟩'),('Write V = ⟨Q¦C_S⟩ and cancel Q.','')])
BOX('⟨1¦C_S⟩ = ⟨1¦C_1⟩ + ⟨1¦C_2⟩ + ⟨1¦C_3⟩')
D('In parallel',[('Each capacitor has the **same voltage** V. The charges add:','Q = Q_1 + Q_2 + Q_3 = C_1V + C_2V + C_3V'),('Write Q = C_PV and cancel V.','')])
BOX('C_P = C_1 + C_2 + C_3')
P('C_S is smaller than the smallest one. C_P is bigger than the biggest one.')
E('2 μF, 3 μF and 6 μF are in series across 12 V. Find the charge, each voltage and the total energy.','V = 12 V','⟨1¦C_S⟩ = ⟨1¦2⟩ + ⟨1¦3⟩ + ⟨1¦6⟩ = 1   so   C_S = 1 μF',['Q = 1 × 10^{-6} × 12 = 12 μC on each','V_1 = ⟨12¦2⟩ = 6 V,  V_2 = ⟨12¦3⟩ = 4 V,  V_3 = ⟨12¦6⟩ = 2 V','U = ⟨1¦2⟩ × 10^{-6} × (12)^2'],'12 μC;  6 V, 4 V, 2 V (total 12 V);  U = 72 μJ','Three in a row across a battery')
s=''
for (xa,ya),(xb,yb) in(((40,36),(118,36)),((40,36),(79,6)),((79,6),(118,36))):
    L_=hypot(xb-xa,yb-ya);ux,uy=(xb-xa)/L_,(yb-ya)/L_;mx,my=(xa+xb)/2,(ya+yb)/2
    for sg,(px,py) in((-1,(xa,ya)),(1,(xb,yb))):
        gx,gy=mx+sg*1.3*ux,my+sg*1.3*uy
        s+=ln(px,py,gx,gy)+ln(gx-4.5*uy,gy+4.5*ux,gx+4.5*uy,gy-4.5*ux,INK,.8)
s+=cr(40,36,1,INK)+cr(118,36,1,INK)+cr(79,6,1,INK)+tx(34,38,'A')+tx(124,38,'C')+tx(85,6,'B')+tx(79,29,'1 μF')+tx(48,18,'2 μF')+tx(110,18,'2 μF')
MC('Three capacitors form a triangle: AB = 2 μF, BC = 2 μF and AC = 1 μF. The capacitance between A and C is',['1 μF','2 μF','3 μF','⟨1¦4⟩ μF'],1,'Path A–B–C is 2 μF and 2 μF in series: ⟨2 × 2¦2 + 2⟩ = 1 μF. It is in parallel with the 1 μF of AC. So 1 + 1 = 2 μF.')
FIG(s,158,43,'Trace the paths from A to C with a pencil')
s=tx(8,27,'P')+dot(13,26)+ln(13,26,20,26)+ln(20,12,20,40)+tx(153,27,'Q')+dot(148,26)+ln(141,26,148,26)+ln(141,12,141,40)
s+=ln(20,12,28,12)+capseg(28,12,48,12,'4 μF',0,-5)+ln(48,12,60,12)+ln(60,6,60,18)+capseg(60,6,100,6,'1 μF',11,-1.5,z=3.8)+capseg(60,18,100,18,'3 μF',11,-1.5,z=3.8)+ln(100,6,100,18)+ln(100,12,141,12)
s+=ln(20,40,28,40)+ln(28,33,28,47)+capseg(28,33,68,33,'6 μF',11,-1.5,z=3.8)+capseg(28,47,68,47,'2 μF',11,-1.5,z=3.8)+ln(68,33,68,47)+ln(68,40,90,40)+capseg(90,40,120,40,'8 μF',0,-5)+ln(120,40,141,40)
E('Find the capacitance between P and Q.','','parallel: add.   two equal ones in series: half',['1 + 3 = 4 μF;   6 + 2 = 8 μF','upper branch: 4 and 4 in series = 2 μF;   lower branch: 8 and 8 in series = 4 μF','the two branches are in parallel: 2 + 4'],'6 μF')
FIG(s,158,53,'Start with the smallest groups and work outward')
def par(x,y1,y2,l1='C_0',l2='C_0',w=16):
    return ln(x-w/2,y1,x+w/2,y1)+ln(x-w/2,y2,x+w/2,y2)+capseg(x-w/2,y1,x-w/2,y2,l1,-6.5,1.5,z=3.6)+capseg(x+w/2,y1,x+w/2,y2,l2,6.8,1.5,z=3.6)
s=dot(20,2)+capseg(20,2,20,16,'C_0',7,1.5,z=3.6)+par(20,16,34)+ln(20,34,20,40)+dot(20,40)+tx(20,48,'(a)')
s+=dot(56,2)+ln(56,2,56,5)+par(56,5,20)+par(56,20,36)+ln(56,36,56,40)+dot(56,40)+tx(56,48,'(b)')
s+=dot(92,2)+ln(92,2,92,8)+ln(82,8,102,8)+ln(82,34,102,34)+capseg(82,8,82,34,'C_0',-6.5,1.5,z=3.6)+capseg(102,8,102,34,'C_0',6.8,1.5,z=3.6)+capseg(92,8,92,34,'C_0',6.3,-5,z=3.3)+ln(92,34,92,40)+dot(92,40)+tx(92,48,'(c)')
s+=dot(138,2)+dot(138,40)+capseg(138,2,120,21,'C_1',-6,-2,z=3.6)+capseg(138,2,156,21,'C_2',6,-2,z=3.6)+capseg(120,21,138,40,'C_3',-6,5,z=3.6)+capseg(156,21,138,40,'C_4',6,5,z=3.6)+dot(120,21)+dot(156,21)+tx(143,3,'P',z=3.8)+tx(143,43,'Q',z=3.8)+tx(115.5,22,'R',z=3.8)+tx(160,22,'S',z=3.8)+tx(138,49,'(d)')
E('Find the capacitance of each network. In (d), find it across PQ and then across RS. (e) What do we get if all four in (d) are C_0 and one more C_0 is joined between P and Q?','','series: C = ⟨C_1C_2¦C_1 + C_2⟩;   parallel: add',['(a) C_0 in series with 2C_0:  ⟨C_0 × 2C_0¦3C_0⟩ = ⟨2¦3⟩ C_0','(b) 2C_0 in series with 2C_0 = C_0','(c) all three join the same two points:  3C_0','(d) PQ:  ⟨C_1C_3¦C_1 + C_3⟩ + ⟨C_2C_4¦C_2 + C_4⟩;   RS:  ⟨C_1C_2¦C_1 + C_2⟩ + ⟨C_3C_4¦C_3 + C_4⟩','(e) ⟨C_0¦2⟩ + ⟨C_0¦2⟩ + C_0'],'(a) ⟨2¦3⟩ C_0,  (b) C_0,  (c) 3C_0,  (d) as above,  (e) 2C_0')
FIG(s,163,51,'Ask of each: do they share the same two points?',.97)
s=ln(30,46,74,46)+ln(76.6,46,128,46)+bat(75.3,46)+tx(75.3,56,'9 V')+capseg(30,46,30,18,'8 μF',-11,1.5)+ln(30,18,50,18)+ln(50,10,50,26)+capseg(50,10,100,10,'6 μF',0,-5)+capseg(50,26,100,26,'2 μF',0,9)+ln(100,10,100,26)+ln(100,18,128,18)+capseg(128,18,128,46,'8 μF',11,1.5)+tx(24,24,'a',GRN)+tx(84,8,'b',GRN)+tx(84,33,'c',GRN)+tx(134,24,'d',GRN)
E('For this circuit find the charge, voltage and energy of each capacitor.','a = 8 μF, b = 6 μF, c = 2 μF, d = 8 μF, battery 9 V','b and c in parallel: 6 + 2 = 8 μF. Then three 8 μF in series: C = ⟨8¦3⟩ μF',['Q = ⟨8¦3⟩ × 9 = 24 μC, the same for a, (b and c together) and d','V_a = V_d = ⟨24¦8⟩ = 3 V;   V_b = V_c = 3 V','Q_b = 6 × 3 = 18 μC;   Q_c = 2 × 3 = 6 μC','U = ⟨1¦2⟩ CV^2:   ⟨1¦2⟩ × 8 × 9 = 36,   ⟨1¦2⟩ × 6 × 9 = 27,   ⟨1¦2⟩ × 2 × 9 = 9 μJ'],'Q: 24, 18, 6, 24 μC;  V: 3 V each;  U: 36, 27, 9, 36 μJ (a, b, c, d)')
FIG(s,158,58,'Make it simple first, then come back to each part')
R('Now you try',[('6 μF and 3 μF are in series across 9 V. Find the voltage on the 3 μF.','C = 2 μF, Q = 18 μC, V = 6 V'),
('2 μF, 3 μF and 6 μF are in parallel across 12 V. Find the total charge.','C = 11 μF, Q = 132 μC'),
('You have many 4 μF capacitors. How will you make 6 μF?','Two in series give 2 μF. Join this in parallel with one 4 μF.')])

# ---------- 19 points
P('On a round ball the charge spreads evenly. But metal things are not always round. Where does the charge go on a metal **pear**, or on a needle?')
H('Why lightning loves sharp points')
P('In a round room people spread out evenly. In a room with a narrow corner, those in the corner are squeezed. Charges on a metal also crowd at the **sharp ends**.')
s=cr(35,20,14,'rgba(255,255,255,.5)')+cr(125,20,7,'rgba(255,255,255,.5)')+ln(49,20,118,20,INK,.5)+tx(35,21.5,'r_1')+tx(125,21.5,'r_2')+tx(35,40.5,'q_1 , σ_1')+tx(125,34,'q_2 , σ_2')+tx(84,17.5,'long wire')
FIG(s,158,42,'Draw this: two metal spheres joined by a wire')
D('Who gets the bigger share?',[('The wire makes their potentials equal:','@k ⟨q_1¦r_1⟩ = @k ⟨q_2¦r_2⟩   so   ⟨q_1¦r_1⟩ = ⟨q_2¦r_2⟩'),('Charge on a sphere is q = 4πr^2σ. Put it in:','σ_1r_1 = σ_2r_2')])
BOX('σ r = constant')
M('Small radius = sharp = large σ = strong field.')
L(['So the **smaller** the radius, the **larger** the surface charge density.','At a sharp point the field is very strong. It ionises the air near it. Ions of the same sign are pushed away and opposite ions come and neutralise the point.','So a sharp point slowly **leaks its charge**. This is **action of points** or **corona discharge**.'])
AN('What is corona discharge?','Near a sharp point of a charged conductor the electric field is very strong. It ionises the air around. Ions of the same sign are pushed away and ions of the opposite sign are pulled to the point. So the conductor slowly loses its charge. This is called action of points or corona discharge.')
T('The rod on the temple tower')
s=rc(60,22,46,28,'rgba(255,255,255,.45)')+ln(83,22,83,8,INK,.9)+pt('M80,9 L83,1.5 L86,9',INK,.6)+pt('M83,22 L108.5,22 L108.5,50',ORG,.8)+rc(103,54,11,4,'#d9a15a',ORG)+ln(108.5,50,108.5,54,ORG,.8)+ln(20,50,150,50,GRN,.5)+pt('M20,8 q6,-8 14,-3 q9,-5 12,3 q8,3 0,7 l-24,0 q-9,-1 -2,-7',INK,.45,'rgba(150,160,185,.45)')+tx(33,11,'− − −',BLU)+tx(95,8,'sharp spikes',a='start')+tx(116,38,'thick copper rod',a='start',z=3.9)+tx(118,58,'copper plate in the ground',a='start',z=3.2)
FIG(s,158,60,'Draw this: a lightning conductor')
L(['A **lightning conductor** is a long thick copper rod, from the top of the building to a copper plate deep in the ground.','A negative cloud induces + charge on the spikes. The spikes leak this charge, which neutralises the cloud and reduces the chance of a strike.','If lightning still strikes, the rod takes the charge safely to the earth. It does not stop lightning, it **diverts** it.'])
E('Two metal spheres of radii r_1 = 8 cm and r_2 = 2 cm are far apart and joined by a thin wire. A total charge of 100 nC is given. Find (a) the charge and surface charge density of each and (b) the potential.','Q = q_1 + q_2 = 100 nC','⟨q_1¦r_1⟩ = ⟨q_2¦r_2⟩   so   q_2 = Q ⟨r_2¦r_1 + r_2⟩;   σ = ⟨q¦4πr^2⟩',['q_2 = 100 × ⟨2¦10⟩ = 20 nC,   q_1 = 100 − 20 = 80 nC','σ_1 = ⟨80 × 10^{-9}¦4π × 64 × 10^{-4}⟩ = 0.99 × 10^{-6} C m^{-2}','σ_2 = ⟨20 × 10^{-9}¦4π × 4 × 10^{-4}⟩ = 3.9 × 10^{-6} C m^{-2}','V = ⟨9 × 10^9 × 80 × 10^{-9}¦8 × 10^{-2}⟩ = 9000 V'],'80 nC and 20 nC;  the small sphere has about 4 times the charge density;  V = 9 kV for both')
MC('Two metal spheres of radii 1 cm and 3 cm have charges −1 × 10^{-2} C and 5 × 10^{-2} C. They are joined by a wire. The final charge on the bigger sphere is',['3 × 10^{-2} C','4 × 10^{-2} C','1 × 10^{-2} C','2 × 10^{-2} C'],0,'Total = 5 × 10^{-2} − 1 × 10^{-2} = 4 × 10^{-2} C. Charge is shared as the radius, 1 : 3. So the bigger one gets ⟨3¦4⟩ × 4 × 10^{-2} = 3 × 10^{-2} C.')
Q('Let us think a little further',[('The big sphere has more charge. Then why do we say the small one is “crowded”?','Charge goes as r, but area goes as r^2. So charge **per unit area** is larger on the small sphere: here 3 times larger.')])
R('Before you turn the page',[('Two joined spheres have radii 3 cm and 9 cm. The small one has a surface charge density of 6 μC m^{-2}. Find it for the big one.','σ_1r_1 = σ_2r_2, so σ_2 = ⟨6 × 3¦9⟩ = 2 μC m^{-2}'),
('Why are the metal parts of high-voltage machines made smooth and round?','To avoid sharp points, so that charge does not leak by corona discharge.')])

# ---------- 20 VdG
P('Sharp points leak charge. Can that “fault” be turned into a **use**? In 1929 Robert Van de Graaff did exactly that.')
H('The machine that makes ten million volts')
P('A conveyor belt in a brick kiln carries bricks up one by one until there is a big heap. The **Van de Graaff generator** carries charge up on a belt and heaps it on a big metal sphere.')
L(['**Principle:** electrostatic induction and action of points.','**Use:** its high voltage speeds up positive ions (protons, deuterons) to break nuclei.'])
M('Hair stands up when you touch one in a science museum!')
s=pt('M57,43.4 A20,20 0 1 1 67,43.4',INK,.8,'rgba(255,255,255,.45)')+cr(62,26,3.6,'#ddd')+cr(62,82,3.6,'#ddd')+ln(58.4,26,58.4,82,ORG,.8)+ln(65.6,26,65.6,82,ORG,.8)+rc(46,44,5,44,'rgba(150,160,185,.35)')+rc(73,44,5,44,'rgba(150,160,185,.35)')+ln(40,88,84,88,INK,.6)
s+=''.join(tx(55.6,y,'+',RED,z=3.6) for y in(74,66,58,50,40,33))+pt('M48,76 l3.5,0 M52,74 l4,2 l-4,2',INK,.6)+ar(35,76,48,76,INK,.35)+pt('M72,30 l-3,-2 l3,-1.5 M72,28 L80,33',INK,.6)
s+=''.join(tx(62+23*cos(radians(a)),25.5+23*sin(radians(a)),'+',RED) for a in range(150,391,30))
s+=tx(34,77.5,'comb D, 10⁴ V supply',a='end',z=3.7)+ln(79,32,96,34,INK,.3)+tx(98,35.5,'comb E, joined to the sphere',a='start',z=3.7)+ln(70,8,96,8,INK,.3)+tx(98,9.5,'hollow metal sphere A',a='start',z=3.7)+ln(65,26,96,22,INK,.3)+tx(98,23.5,'pulley B',a='start',z=3.7)+ln(66,62,96,60,INK,.3)+tx(98,61.5,'belt of silk or rubber',a='start',z=3.7)+ln(78,52,96,48,INK,.3)+tx(98,49.5,'insulating stand',a='start',z=3.7)+ln(65,82,96,80,INK,.3)+tx(98,81.5,'pulley C, run by a motor',a='start',z=3.7)
FIG('<g transform="translate(0,3)">'+s+'</g>',158,92,'Draw this with labels: the Van de Graaff generator')
D('How it works',[('Comb D is kept at a positive potential of 10^4 V. The strong field at its points ionises the air, and positive charges stick to the belt.',''),('The belt carries them up to comb E, near the sphere.',''),('By induction, comb E gets negative charge and the sphere gets positive charge. The negative charge at E leaks out and neutralises the belt, which goes down uncharged.',''),('This repeats again and again. The charge moves to the outer surface, and the potential rises to about **10^7 V**.',''),('Beyond this the air breaks down and charge leaks away. To reduce the leak, the machine is kept in a steel chamber filled with gas at very high pressure.','')])
E('The sphere of a Van de Graaff generator has radius 0.5 m. Air breaks down at 3 × 10^6 V m^{-1}. Find the maximum potential in open air.','R = 0.5 m, E_{max} = 3 × 10^6 V m^{-1}','E = @k ⟨Q¦R^2⟩ and V = @k ⟨Q¦R⟩   so   V = ER','V = 3 × 10^6 × 0.5','V = 1.5 × 10^6 V','How high can it go?')
R('Can you do these?',[('A sphere in open air must reach 3 × 10^6 V. What is its smallest radius?','R = ⟨V¦E⟩ = 1 m'),
('Why does the charge given to the inside of the sphere always go to its outer surface?','Inside a conductor E = 0 and no net charge can stay there; like charges repel to the outer surface.')])

# ---------- end
H('Mind the step! Places where good students slip')
L(['**Sign in Coulomb’s law:** use only sizes for F. Decide attraction or repulsion separately.','**Sign in potential:** always put the sign of q in V and U.','**E = 0 does not mean V = 0.** Inside a charged shell E = 0, but V is not zero.','**V = 0 does not mean E = 0.** On the equatorial line of a dipole V = 0, but E is not zero.','**Angle in flux** is measured from the normal. If the angle with the **surface** is 30°, use θ = 60°.','**Direction of p** is from − to +, but field lines go from + to −.','**Sheet and metal:** a thin charged sheet gives ⟨σ¦2ε_0⟩, a metal surface gives ⟨σ¦ε_0⟩.','**Dielectric:** read the words “battery removed” or “remains connected” twice.','**Electron:** it moves against E and towards **higher** potential.','**Units:** change cm, mm, μC, pF and cm^2 to SI first. 1 cm^2 = 10^{-4} m^2.'])
H('Four locks to open')
P('For the first two, choose: (a) both lines are true and the second explains the first; (b) both are true but the second does not explain the first; (c) the first is true, the second is false; (d) the first is false, the second is true.')
R('Take your time',[('**Assertion:** The potential inside a charged hollow metal sphere is zero.  **Reason:** The electric field inside it is zero.','(d). E = 0 inside, so V is constant and equal to the surface value, not zero.'),
('**Assertion:** Two electric field lines never cross.  **Reason:** The field at a point has only one direction.','(a)'),
('**Assertion:** A dipole in a uniform field feels no net force.  **Reason:** The forces on its two charges are equal and opposite.','(a)'),
('A 4 μF capacitor is charged to 100 V. The battery is removed and a slab of ε_r = 5 is put in. Find the new Q, V and energy.','Q = 400 μC (same), V = 20 V, U = 4 mJ (it was 20 mJ)')])
H('Take your pencil and underline these')
P('A star (★) marks a likely long answer. Learn it with its diagram.')
L(['Quantisation and conservation of charge, q = ne; superposition principle','Coulomb’s law, its vector form, and how it differs from gravitation','Electric field; properties of electric field lines','★ Field of a dipole on the axial and equatorial lines; ★ torque on it','★ Potential due to a point charge; ★ potential due to a dipole','Equipotential surface and its properties; E = −⟨dV¦dx⟩','★ Potential energy of three point charges; energy of a dipole in a field','Electric flux; ★ Gauss’s law from Coulomb’s law','★ Field of a long wire, ★ a plane sheet, ★ a spherical shell','★ Properties of conductors in electrostatic equilibrium; electrostatic shielding','Polar and non-polar molecules, polarisation, dielectric strength','★ Capacitance of a parallel plate capacitor; ★ energy stored in it','★ Effect of a dielectric; ★ capacitors in series and in parallel','★ Charge distribution, action of points and the lightning conductor','★ Van de Graaff generator: principle, diagram, working'])
