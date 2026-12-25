from lib import *
import lib
from math import *
add('title',mm('Charge, in play'),True)
add('subt',mm('Things to try, imagine and work out, once you know the basics'),True)
P('You already know the laws. Now let us **play** with them. There is no hurry here and no marks to lose. Read a scene, guess first, and then check your guess with a small calculation. All the answers wait on the last page.')
P('Keep one number ready: @k = 9 × 10^9 N m^2 C^{-2}. We will call it k.')

H('The doubling game')
P('A shopkeeper does not add up the price of ten pens again and again. He multiplies. In physics too, we can often skip the long sum and just ask: **how many times?**')
TAB([['You change this','Point charge: F or E','Point charge: V','Long wire: E','Big sheet: E'],['distance × 2','⟨1¦4⟩','⟨1¦2⟩','⟨1¦2⟩','same'],['distance × 3','⟨1¦9⟩','⟨1¦3⟩','⟨1¦3⟩','same'],['charge × 2','× 2','× 2','× 2','× 2']])
s=axes(20,46,58,42,0,'r','E')+''.join('') 
P1=lambda f,c,w=.7:pt('M'+' L'.join(f'{20+x:.1f},{46-min(38,f(x)):.1f}' for x in range(8,54,1)),c,w)
s+=P1(lambda x:38*(8/x)**2,RED)+P1(lambda x:38*(8/x),BLU)+P1(lambda x:38,GRN)+tx(80,9,'sheet',GRN,'start')+tx(80,40,'wire',BLU,'start')+tx(80,46,'',RED)+tx(87,46.6,'point charge',RED,'start')
FIG(s,158,51,'Three fields that start equal. Who falls fastest?')
E('Two charges repel with 36 N. The distance is made 3 times and one charge is doubled. What is the new force?','F_1 = 36 N','F ∝ ⟨q_1q_2¦r^2⟩','F_2 = 36 × ⟨2¦3^2⟩ = 36 × ⟨2¦9⟩','8 N. No need to know the charges at all!')
E('What if nature had made k ten times bigger? Would a comb still lift paper? Would you feel a push from your friend?','F ∝ k','every electric force becomes 10 times','comb and paper: 10 times the pull.   You and your friend: net charge is zero, and 10 × 0 = 0','The comb would become a champion. But two neutral people would still feel nothing')
R('Guess, then check',[('The force between two charges is 5 N. Both charges are made 3 times and the distance is also made 3 times. New force?','5 N. 9 on top and 9 below cancel.'),
('At 2 cm from a long charged wire E = 900 N C^{-1}. At what distance is it 300 N C^{-1}?','E ∝ ⟨1¦r⟩, so 6 cm'),
('At 2 cm from a point charge E = 900 N C^{-1}. At what distance is it 100 N C^{-1}?','E is one ninth, so r is 3 times: 6 cm')])

H('Floating on a push')
P('Magicians hang things in the air with thin threads. A physicist can do it with charge.')
s=rc(45,38,40,3,'#c9c9d6')+pos(65,35.4)+pos(65,12)+ar(65,9.4,65,1,RED,.6)+ar(65,14.6,65,23,GRN,.6)+tx(76,5,'push F',RED)+tx(74,24,'mg',GRN)+ln(50,12,50,35,INK,.3)+tx(46,25,'h')+tx(76,13,'m, q')+tx(76,36,'Q')
E('A tiny ball of mass 1 g and charge 1 μC floats above a fixed charge of 1 μC. How high does it float? (g = 10 m s^{-2})','m = 10^{-3} kg, q = Q = 10^{-6} C','push up = weight:  k ⟨qQ¦h^2⟩ = mg','h = √{⟨kqQ¦mg⟩} = √{⟨9 × 10^9 × 10^{-12}¦10^{-2}⟩} = √{0.9}','h = 0.95 m, almost one metre!')
FIG(s,130,44,'A charge resting on nothing')
Q('What if …',[('… we press the ball down a little and let go?','Closer means a stronger push. The push now beats the weight, so the ball goes up. It bounces up and down about h. The height is **stable** up and down.'),
('… the ball moves a little sideways?','The push now has a sideways part, and it slides away. That is why nobody floats balls like this without a glass tube.')])
E('How does an inkjet printer place its dots? A drop of mass 10^{-10} kg and charge 10^{-13} C enters a 2 cm long pair of plates at 20 m s^{-1}. The field is 10^6 N C^{-1}. How far is it pushed sideways?','m = 10^{-10} kg, q = 10^{-13} C, L = 0.02 m, v = 20 m s^{-1}','a = ⟨qE¦m⟩,   t = ⟨L¦v⟩,   y = ⟨1¦2⟩ at^2',['a = ⟨10^{-13} × 10^6¦10^{-10}⟩ = 10^3 m s^{-2},   t = ⟨0.02¦20⟩ = 10^{-3} s','y = ⟨1¦2⟩ × 10^3 × (10^{-3})^2'],'y = 5 × 10^{-4} m = 0.5 mm. By changing the charge on each drop, the printer writes letters')
R('Your turn to float',[('The floating ball loses three fourths of its charge. What is the new height?','h ∝ √{q}. Charge is ⟨1¦4⟩, so the height is half: 0.47 m'),
('In the printer, the speed of the drop is doubled. What happens to y?','Time is half, so y becomes one fourth: 0.125 mm'),
('An electron and a proton are released in the same field from rest. After the same distance, which has more kinetic energy?','Equal. Work = eEd is the same for both. The electron is only faster.')])

H('Reading a map of arrows')
P('A good traveller can look at a map and say where the hill is steep. Can you look at field lines and say where the field is strong?')
_a,_h=flines([(45,24,2),(105,24,-1)],[(0,16,.1,1)],(-150,-150,320,220),view=(4,-8,154,56));print(_h)
FIG('<g transform="translate(0,4)">'+_a+pos(45,24)+neg(105,24)+dot(36,14)+tx(32,13,'A',BLU)+dot(75,24)+tx(75,31,'B',BLU)+dot(118,24)+tx(122,22.5,'C',BLU)+'</g>',158,58,'16 lines leave the plus; some of them never reach the minus')
Q('Look at the picture and say',[('Which charge is bigger?','The positive one. All 16 lines start on it, but only 8 end on the negative one. So it is twice as big.'),
('Where do the other lines go?','Very far away, to infinity. From a great distance the pair looks like a single charge of +2 − 1 = +1 unit.'),
('A small + charge is left at B. Which way does it go?','Along the line through B, towards the negative charge.')])
R('Map questions',[('Can a field line be a closed loop in electrostatics?','No. It starts on + and ends on − (or infinity). If it were a loop, a charge going round would gain energy for nothing.'),
('A charge is released from rest on a **curved** field line. Will it travel along the line?','Not exactly. The force is along the line only at the start. Once it has speed, it cannot turn sharply, so it leaves the line. It follows the line only when the line is straight.')])

H('Two charges that play hide and seek')
P('Stand very near a dipole and you see both charges. Go far away and they seem to vanish. How fast do they hide?')
E('A dipole has p = 4 × 10^{-9} C m. Find the field 20 cm from its centre (a) on the axis, (b) on the equatorial line.','p = 4 × 10^{-9} C m, r = 0.2 m','E_{ax} = k ⟨2p¦r^3⟩,   E_{eq} = k ⟨p¦r^3⟩','E_{ax} = ⟨9 × 10^9 × 2 × 4 × 10^{-9}¦8 × 10^{-3}⟩ = ⟨72¦8 × 10^{-3}⟩','(a) 9000 N C^{-1}, along p;  (b) 4500 N C^{-1}, opposite to p')
E('Find the potential of a dipole with p = 2 × 10^{-9} C m at 30 cm, for θ = 0°, 60°, 90° and 180°.','r = 0.3 m','V = k ⟨p cos θ¦r^2⟩ = 200 cos θ','200 × 1,   200 × 0.5,   200 × 0,   200 × (−1)','200 V, 100 V, 0 and −200 V. As you walk round it, you climb a hill and come down into a pit')
P('**A kitchen story.** In a microwave oven the field changes its direction about 2450 million times each second. Water molecules, being dipoles, try to follow every change. A dry glass plate has very few free-turning dipoles, so it stays cool until the hot food warms it.')
R('Hide and seek',[('You move from 10 cm to 30 cm from a short dipole. How many times weaker is the field?','27 times'),
('On the axis of a short dipole E = 1600 N C^{-1} at 10 cm. Find E on the equatorial line at 20 cm.','half for the equatorial line, ⟨1¦8⟩ for the distance: 100 N C^{-1}'),
('CO_2 has two polar bonds but is non-polar. H_2O also has two polar bonds but is polar. Why?','CO_2 is straight, so its two small dipoles cancel. H_2O is bent, so they add.')])

H('Shoes, sparks and door handles')
P('Walk on a carpet with rubber shoes, then touch a metal handle. Tick! What just happened, in numbers?')
E('Your body acts like a capacitor of about 100 pF. After walking it may reach 10 000 V. Find the charge, the energy, and the length of the spark (air breaks down at 3 × 10^6 V m^{-1}).','C = 10^{-10} F, V = 10^4 V','Q = CV,   U = ⟨1¦2⟩ CV^2,   d = ⟨V¦E⟩',['Q = 10^{-10} × 10^4 = 10^{-6} C','U = ⟨1¦2⟩ × 10^{-10} × 10^8 = 5 × 10^{-3} J','d = ⟨10^4¦3 × 10^6⟩ = 3.3 × 10^{-3} m'],'1 μC, 5 mJ and a spark of about 3 mm')
Q('Then why …',[('… does 10 000 V from a carpet not hurt, while 230 V at home can kill?','The danger is in how much charge flows through the body. The carpet gives 1 μC once. The home supply keeps sending charge as long as you touch it. **Never** touch it.'),
('… do we get fewer shocks in the rainy season?','Moist air and damp surfaces let the charge leak away before it can build up.')])
P('**A tiny unit for tiny things.** When an electron crosses 1 V, it gains 1.6 × 10^{-19} J. We call this **one electron volt (eV)**. So an electron crossing 5 V gains 5 eV. No powers of ten needed!')
R('Sparky sums',[('An alpha particle (charge 2e) crosses 1000 V. Find its energy gain in eV and in joule.','2000 eV = 3.2 × 10^{-16} J'),
('A gas lighter makes a 4 mm spark in air. About what voltage does it make?','V = 3 × 10^6 × 4 × 10^{-3} = 12 000 V'),
('Points A and B are on the same equipotential surface, one near and one far along it. A student says more work is needed to go farther. Is that right?','No. The work is zero, however long the path.')])

H('Small sums with big shapes')
P('Some formulas are derived with great care and then never used again. Poor things! Let us give each of them a chance.')
E('**The wire.** A long wire has 10^{-8} C on each metre. Find E at 9 cm from it. At what distance is E half of this?','λ = 10^{-8} C m^{-1}, r = 0.09 m','E = ⟨λ¦2πε_0r⟩ = ⟨2kλ¦r⟩','E = ⟨2 × 9 × 10^9 × 10^{-8}¦0.09⟩','2000 N C^{-1}; it is half at 18 cm')
E('**The sheet.** A large sheet has σ = 8.85 × 10^{-9} C m^{-2}. Find E at 1 cm and at 5 cm. A second sheet with −σ is kept parallel. Find E between them and outside.','ε_0 = 8.85 × 10^{-12}','E = ⟨σ¦2ε_0⟩','E = ⟨8.85 × 10^{-9}¦2 × 8.85 × 10^{-12}⟩ = 500 N C^{-1}','500 at both places; 1000 N C^{-1} between the sheets and 0 outside')
E('**The shell.** A hollow metal ball of radius 5 cm has 5 nC. Find E and V at its surface, at its centre, and 10 cm from the centre.','R = 0.05 m, Q = 5 × 10^{-9} C, kQ = 45','E = ⟨kQ¦r^2⟩,   V = ⟨kQ¦r⟩',['surface: E = ⟨45¦25 × 10^{-4}⟩ = 18 000,   V = ⟨45¦0.05⟩ = 900','centre: E = 0,   V = 900 (the same as the surface)','10 cm: E = ⟨45¦0.01⟩ = 4500,   V = ⟨45¦0.1⟩ = 450'],'E: 18 000, 0, 4500 N C^{-1};   V: 900, 900, 450 V')
E('**The field’s own energy.** How much energy sits in one cubic metre of air just before it sparks?','E = 3 × 10^6 V m^{-1}','u = ⟨1¦2⟩ ε_0E^2','u = ⟨1¦2⟩ × 8.85 × 10^{-12} × 9 × 10^{12}','about 40 J. That is like lifting a 1 kg book by 4 m. It sounds small, but a thundercloud fills a **huge** number of cubic metres')
s=rc(20,8,26,26,'none',GRN,.5)+rc(28,2,26,26,'none',GRN,.4)+ln(20,8,28,2,GRN,.4)+ln(46,8,54,2,GRN,.4)+ln(46,34,54,28,GRN,.4)+ln(20,34,28,28,GRN,.4)+pos(20,34)+tx(37,43,'charge at a corner')
s+=rc(100,8,26,26,'none',GRN,.5)+rc(108,2,26,26,'none',GRN,.4)+ln(100,8,108,2,GRN,.4)+ln(126,8,134,2,GRN,.4)+ln(126,34,134,28,GRN,.4)+ln(100,34,108,28,GRN,.4)+pos(130,18)+tx(117,43,'charge at the middle of a face')
E('A charge q sits exactly at the corner of a cube. How much flux goes through the cube?','','Φ = ⟨q¦ε_0⟩ needs the charge **inside**','Imagine 8 such cubes packed round the corner. Now q is at the centre of the big cube, and all 8 share the flux equally','Φ = ⟨q¦8ε_0⟩. For a charge at the middle of a face, 2 cubes share it: ⟨q¦2ε_0⟩')
FIG(s,158,46,'When a problem looks hard, add a few imaginary friends')
R('More for the big shapes',[('E is 400 N C^{-1} near a big sheet. You walk 3 times farther (still near it). What is E?','400 N C^{-1}'),
('A shell has potential 600 V at its surface. What is the potential at its centre? And the field there?','600 V; zero'),
('A charge is at the middle of one **edge** of a cube. How much flux passes through the cube?','4 cubes can share an edge, so ⟨q¦4ε_0⟩')])

H('Hiding from the field')
P('Try this at home. Wrap a mobile phone fully in kitchen foil and call it from another phone. Then wrap it in paper and call again.')
Q('Think about it',[('Why does the call fail in foil but not in paper?','The radio signal is a changing electric (and magnetic) field. The free electrons in the foil move and block it. Paper has no free electrons.'),
('A charge +q is inside a hollow metal box. Does the box hide it from people outside?','No! −q appears on the inner wall and +q on the outer wall. The outside still feels a field. To hide it, **earth** the box.'),
('A bird’s metal cage has gaps. Can it still protect the bird from lightning?','Mostly yes, if the gaps are small. The charge stays on the outer bars.')])

H('Make your own capacitor')
P('Two sheets of kitchen foil with a sheet of paper between them: that is already a capacitor. Roll it up and it looks just like the one in the shop.')
E('Take two foil sheets of 20 cm × 30 cm with paper of thickness 0.1 mm between them (ε_r about 3.5). Find C.','A = 0.06 m^2, d = 10^{-4} m','C = ⟨ε_rε_0A¦d⟩','C = ⟨3.5 × 8.85 × 10^{-12} × 0.06¦10^{-4}⟩','C = 1.86 × 10^{-8} F, about 19 nF')
E('How big must the plates be to get 1 F with a 1 mm air gap?','C = 1 F, d = 10^{-3} m','A = ⟨Cd¦ε_0⟩','A = ⟨10^{-3}¦8.85 × 10^{-12}⟩ = 1.13 × 10^8 m^2','A square with a side of about 10.6 km. As big as a town! Now you know why we use μF')
E('A camera flash uses a 150 μF capacitor at 300 V. It empties in 1 ms. Find the energy and the average power.','C = 150 × 10^{-6} F, V = 300 V, t = 10^{-3} s','U = ⟨1¦2⟩ CV^2,   P = ⟨U¦t⟩','U = ⟨1¦2⟩ × 150 × 10^{-6} × 9 × 10^4 = 6.75 J','6.75 J and 6750 W. For a thousandth of a second, it is as strong as 700 LED bulbs')
P('**A puzzle with three friends.** You have three capacitors of 6 μF. How many different values can you make using all three?',True)
TAB([['How they are joined','Total'],['all in series','⟨6¦3⟩ = 2 μF'],['two in parallel, then the third in series','⟨12 × 6¦18⟩ = 4 μF'],['two in series, then the third in parallel','3 + 6 = 9 μF'],['all in parallel','18 μF']])
Q('Battery in or battery out?',[('A capacitor is joined to a battery. You pull the plates apart. What happens to C, Q and the energy?','V is fixed. C falls, so Q falls and the energy falls. The extra charge goes back to the battery.'),
('Now the battery is removed first, then you pull the plates apart. What changes?','Q is fixed. C falls, so V rises and the energy **rises**. You did the work against the pull of the plates.'),
('A keyboard key: pressing brings the plates closer. How does the computer know?','C rises, a little extra charge flows, and the circuit notices it.')])
R('For your workshop',[('You need 5 μF and have only 2 μF, 3 μF and 6 μF. How?','2 μF and 3 μF in parallel'),
('You need 1 μF from the same three. How?','All three in series'),
('A capacitor of 20 μF charged to 50 V is joined to an equal empty one. What is the new voltage? How much energy is left?','25 V. Energy was 25 mJ, now 12.5 mJ. Half is lost as heat and a small spark.'),
('The gap of an air capacitor is filled with plastic and C becomes 2.5 times. What is ε_r? How does the field change if the battery had been removed?','ε_r = 2.5; the field becomes ⟨1¦2.5⟩ = 0.4 times')])

H('Round heads and sharp noses')
P('Why is the ball on a Van de Graaff generator so round and smooth, while a lightning rod is so sharp? One wants to **keep** charge. The other wants to **lose** it.')
E('What is the greatest charge and potential that a metal ball of radius 10 cm can have in air?','R = 0.1 m, E_{max} = 3 × 10^6 V m^{-1}','V = ER,   Q = ⟨VR¦k⟩',['V = 3 × 10^6 × 0.1 = 3 × 10^5 V','Q = ⟨3 × 10^5 × 0.1¦9 × 10^9⟩'],'3 lakh volt, but only 3.3 μC. Even “1 coulomb” is an impossible guest for such a ball')
R('A last handful',[('A pin head has a radius of 0.5 mm. What voltage makes the air near it break down?','V = 3 × 10^6 × 5 × 10^{-4} = 1500 V only. That is why sharp things leak.'),
('Two joined balls have radii 1 cm and 4 cm. Which has more charge? Which has the stronger field at its surface, and how many times?','The big ball has 4 times the charge. The small ball has 4 times the field.'),
('Is it safe to stand under a tall lone tree in a storm? What is better?','No. A tall point invites the strike. A closed car or a building is better.'),
('Write one question of your own on charge that you cannot answer yet.','Share it in class. Good questions are how physics began.')])
