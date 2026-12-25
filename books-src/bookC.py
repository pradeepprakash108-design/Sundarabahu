from lib import *
import lib
from math import *
add('title',mm('Electrostatics, faster'),True)
add('subt',mm('Short ideas, clever routes and plenty of practice'),True)
P('You know the lesson. Now the clock is ticking, and the same formula must give its answer in one minute instead of five. Every quick route here comes with its **reason** and its **limit**. A trick without a reason will fail you on the one day you need it.')
P('Throughout, k = @k = 9 × 10^9 in SI units.')
H('Everything on one page')
TAB([['Source','Field E','Potential V','E falls as'],['point charge q','⟨kq¦r^2⟩','⟨kq¦r⟩','r^{−2}'],['short dipole, axis','⟨2kp¦r^3⟩','⟨kp¦r^2⟩','r^{−3}'],['short dipole, equator','⟨kp¦r^3⟩','0','r^{−3}'],['ring, on its axis','⟨kQx¦(x^2 + R^2)^{⟨3¦2⟩}⟩','⟨kQ¦√{x^2 + R^2}⟩','0 at centre'],['long wire','⟨2kλ¦r⟩','only differences','r^{−1}'],['big sheet','⟨σ¦2ε_0⟩','only differences','constant'],['shell, outside | inside','⟨kQ¦r^2⟩ | 0','⟨kQ¦r⟩ | ⟨kQ¦R⟩','r^{−2} | 0'],['solid ball, inside','⟨kQr¦R^3⟩','⟨kQ (3R^2 − r^2)¦2R^3⟩','grows as r']])

H('Ratios beat numbers')
P('If a question gives a “before” and an “after”, never find k or the charges. Write only what changes.')
E('Two equal metal balls have +8 μC and −2 μC. They touch and go back to the same distance. Find the ratio of the force before to the force after.','','F ∝ |q_1q_2|;  after touching each has ⟨8 − 2¦2⟩ = 3 μC','before : after = 8 × 2 : 3 × 3','16 : 9. Before: attraction. After: repulsion')
P('**The limit.** Charge is shared equally only if the balls are the **same size**. For different radii, share it as r_1 : r_2.')
T('Two hanging balls in a liquid')
P('Two equal charged balls hang by threads. The whole set is lowered into a liquid, and the angle does **not** change. In air tan θ = ⟨F¦mg⟩. In the liquid F becomes ⟨F¦ε_r⟩, and the weight becomes mg (1 − ⟨ρ_l¦ρ⟩) because of buoyancy. For the same angle both must shrink equally:',True)
BOX('ε_r = ⟨ρ¦ρ − ρ_l⟩')
S('ρ is the density of the ball and ρ_l that of the liquid. Example: 1.6 and 0.8 g cm^{-3} give ε_r = 2.')

H('Where does the field vanish?')
s=pos(15,14)+pos(65,14)+ln(17.6,14,62.4,14)+dot(33,14)+tx(33,10,'N')+tx(15,22,'q_1')+tx(65,22,'q_2')+tx(24,19.5,'x')+tx(40,29,'like: between, nearer the small one',z=3.7)
s+=dot(92,14)+pos(108,14)+neg(146,14)+ln(92,14,105.4,14,INK,.3,'1.2 1.2')+ln(110.6,14,143.4,14)+tx(92,10,'N')+tx(108,22,'q_1')+tx(146,22,'q_2')+tx(99,19.5,'x')+tx(121,29,'unlike: outside, beyond the small one',z=3.7)
FIG(s,158,32,'q₁ is the smaller charge in both pictures')
D('One square root, no quadratic',[('Set the two fields equal and take the square root of both sides:','⟨q_1¦x^2⟩ = ⟨q_2¦(d ∓ x)^2⟩   so   ⟨√{q_1}¦x⟩ = ⟨√{q_2}¦d ∓ x⟩'),('Solve for x, the distance from the **smaller** charge. Use sizes only:','')])
BOX('like: x = ⟨d¦√{⟨q_2¦q_1⟩} + 1⟩       unlike: x = ⟨d¦√{⟨q_2¦q_1⟩} − 1⟩')
E('+9 μC and +1 μC are 16 cm apart. Where is E = 0?','⟨q_2¦q_1⟩ = 9, d = 16 cm','x = ⟨16¦3 + 1⟩','x = 4 cm from the 1 μC charge','4 cm from the small charge, 12 cm from the big one')
P('**The limits.** (1) This is for E, not V. For V = 0 there is no square: ⟨q_1¦x⟩ = ⟨q_2¦d ∓ x⟩. (2) Equal and opposite charges have no null point at all.')
E('Two charges Q, Q are free to move. What charge q at the midpoint keeps **all three** at rest?','gap between the Qs = 2x','force on q is zero already. Force on one Q:  ⟨kQ^2¦(2x)^2⟩ + ⟨kQq¦x^2⟩ = 0','⟨Q¦4⟩ + q = 0','q = −⟨Q¦4⟩. This balance is unstable')

H('Let symmetry do the work')
P('Equal charges at the corners of a regular shape give zero field at the centre. Now **remove one**. What is left is as if a charge of opposite sign were placed at the empty corner.')
E('Five charges q sit on five corners of a regular hexagon of side a. One corner is empty. Find E at the centre.','distance to the centre = a','six charges give 0, so E(five) = −E(the missing one)','E = ⟨kq¦a^2⟩','⟨kq¦a^2⟩, pointing **towards** the empty corner (for positive q)')
T('A charged arc')
s=pt('M46,6 A28,28 0 0 0 46,46',RED,.9)+dot(66,26)+ln(66,26,46,6,INK,.3,'1.2 1.2')+ln(66,26,46,46,INK,.3,'1.2 1.2')+tx(59,27.5,'φ')+tx(58,14,'R')+tx(34,27.5,'λ',RED)+ar(66,26,86,26,BLU,.7)+tx(90,27.5,'E',BLU)
FIG(s,130,50,'An arc of angle φ, with λ coulomb on each metre')
D('Adding only the useful parts',[('A small piece R dα at angle α from the middle line gives:','dE = ⟨kλR dα¦R^2⟩ = ⟨kλ¦R⟩ dα'),('Sideways parts cancel in pairs. Add dE cos α from −⟨φ¦2⟩ to +⟨φ¦2⟩:','')])
BOX('E = ⟨2kλ¦R⟩ sin ⟨φ¦2⟩')
L(['Half ring (φ = 180°): E = ⟨2kλ¦R⟩.   Quarter ring: E = ⟨√{2} kλ¦R⟩.   Full ring: 0.','A quick check: put φ = 360° and see that E really becomes 0.'])
T('A ring and its best point')
P('On the axis of a ring, E = 0 at the centre and E = 0 very far away. So somewhere between, it must be greatest. Put ⟨dE¦dx⟩ = 0:',True)
F('(x^2 + R^2) − 3x^2 = 0   so   x = ⟨R¦√{2}⟩,     E_{max} = ⟨2kQ¦3√{3} R^2⟩',True)
P('**Near the centre** (x much less than R), E ≈ ⟨kQx¦R^3⟩, which grows as x. So a small negative charge −q left near the centre oscillates in SHM, with T = 2π √{⟨mR^3¦kQq⟩}.')

H('Racing charges')
P('In a uniform field, starting from rest, everything follows from a = ⟨qE¦m⟩.')
TAB([['Electron and proton in the same field','Ratio e : p'],['force','1 : 1'],['after the same **distance**: kinetic energy','1 : 1'],['after the same distance: time','√{m_e} : √{m_p}'],['after the same distance: momentum','√{m_e} : √{m_p}'],['after the same **time**: momentum','1 : 1'],['after the same time: kinetic energy','m_p : m_e']])
P('**Entering sideways.** Between plates of length L, the sideways shift is y = ⟨qEL^2¦2mv^2⟩. Write the kinetic energy K = ⟨1¦2⟩ mv^2 and it becomes:',True)
BOX('y = ⟨qEL^2¦4K⟩')
P('Now mass has gone! Two particles with the same q and the same K bend equally, whatever their mass. If they were first sped up through the same voltage V_0, then K = qV_0 and y = ⟨EL^2¦4V_0⟩: even q has gone.')
E('A proton and an alpha particle start from rest and cross the same voltage V. Find the ratios of kinetic energy and speed.','alpha: charge 2e, mass 4m','K = qV,   v = √{⟨2qV¦m⟩}','K: 1 : 2.   v: √{⟨1¦1⟩} : √{⟨2¦4⟩}','K_p : K_α = 1 : 2,   v_p : v_α = √{2} : 1')
R('Quick round',[('F between two charges is F_0. Both charges and the distance are halved. New force?','F_0'),
('Two like charges 4q and q are 30 cm apart. Where is E = 0?','x = ⟨30¦2 + 1⟩ = 10 cm from q'),
('Charges +4q and −q are 10 cm apart. Where is E = 0?','x = ⟨10¦2 − 1⟩ = 10 cm beyond −q, on the side away from +4q'),
('Seven equal charges q lie on seven corners of a cube of side a. E at the centre?','Centre to corner = ⟨√{3} a¦2⟩, so E = ⟨4kq¦3a^2⟩, towards the empty corner'),
('Balls of density 2.4 g cm^{-3} hang at the same angle in air and in a liquid of density 0.8 g cm^{-3}. Find ε_r.','⟨2.4¦1.6⟩ = 1.5'),
('Charge q is placed at x = 1, 2, 4, 8, … metre, without end. Find E and V at the origin.','E = kq (1 + ⟨1¦4⟩ + ⟨1¦16⟩ + …) = ⟨4¦3⟩ kq;  V = kq (1 + ⟨1¦2⟩ + ⟨1¦4⟩ + …) = 2kq')])

H('A dipole at any angle')
P('Axis and equator are only two special places. Split \\v{p} into p cos θ along r (axial) and p sin θ across r (equatorial). Then add the two fields at right angles:',True)
F('E_{along} = ⟨2kp cos θ¦r^3⟩,     E_{across} = ⟨kp sin θ¦r^3⟩',True)
BOX('E = ⟨kp¦r^3⟩ √{3 cos^2 θ + 1}       tan α = ⟨1¦2⟩ tan θ')
S('α is the angle between \\v{E} and the line r. Check it: θ = 0 gives 2 (axis), and θ = 90° gives 1 (equator).')
E('Find E at a distance r from a short dipole along θ = 60°.','cos 60° = ⟨1¦2⟩','E = ⟨kp¦r^3⟩ √{3 cos^2 θ + 1}','√{⟨3¦4⟩ + 1} = √{⟨7¦4⟩}','E = ⟨√{7} kp¦2r^3⟩')
T('A dipole that swings')
P('Turn a dipole by a small angle θ from the field and let go. The torque −pE sin θ is nearly −pEθ, so it swings like a pendulum. With moment of inertia I:',True)
BOX('T = 2π √{⟨I¦pE⟩}')
L(['Only for **small** angles, and friction is neglected.','If E becomes 4 times, T becomes half.','In a non-uniform field along the x-axis, a dipole lined up with it feels a net force F = p ⟨dE¦dx⟩, towards the stronger field.','Work to turn it from θ_1 to θ_2: W = pE (cos θ_1 − cos θ_2). For 0° to 60° it is ⟨pE¦2⟩, for 0° to 180° it is 2pE.'])
R('Quick round',[('The axial field of a short dipole at r is E_1. The equatorial field at 2r is E_2. Find E_1 : E_2.','2 : ⟨1¦8⟩ = 16 : 1'),
('At what θ is \\v{E} of a short dipole perpendicular to \\v{p}?','The angle of E with p is θ + α = 90°, so tan α = cot θ = ⟨1¦2⟩ tan θ, tan^2 θ = 2, tan θ = √{2} (θ = 54.7°)'),
('A dipole lies along E. The work to turn it by 60° is W. What torque holds it at 60°?','W = ⟨pE¦2⟩, τ = pE ⟨√{3}¦2⟩ = √{3} W')])

H('Energy without powers of ten')
P('Nuclear and atomic sums are full of 10^{-19} and 10^{-15}. Use this one number instead:',True)
BOX('k e^2 = 1.44 MeV fm = 1.44 eV nm')
S('1 fm = 10^{-15} m and 1 nm = 10^{-9} m. It comes from 9 × 10^9 × (1.6 × 10^{-19})^2 = 2.3 × 10^{-28} J m, divided by 1.6 × 10^{-19}.')
E('How close can a 5.5 MeV alpha particle come to a gold nucleus (Z = 79), head on?','charges 2e and 79e','all its kinetic energy becomes potential energy:  K = ⟨k (2e)(79e)¦r⟩','long way: powers of ten everywhere.   Quick way:  r = ⟨1.44 × 2 × 79¦5.5⟩ fm','r = 41.4 fm = 4.1 × 10^{-14} m')
P('**The limit.** The nucleus is taken as fixed and very heavy. If two **free** particles approach each other, use the centre-of-mass energy instead.')
L(['**Count the pairs.** n charges make ⟨n (n − 1)¦2⟩ pairs. For 4 charges q on a square of side a: 4 sides and 2 diagonals, so U = ⟨kq^2¦a⟩ (4 + √{2}).','**Zero total energy.** For Q, Q and q on an equilateral triangle: Q^2 + 2Qq = 0 gives q = −⟨Q¦2⟩. The side does not matter.','**From V to E.** E_x = −⟨∂V¦∂x⟩ with y and z held constant. Do one letter at a time.'])
E('V = 4x^2 + 3y volt. Find E at (1 m, 2 m).','','E_x = −8x,   E_y = −3','E_x = −8,   E_y = −3','\\v{E} = −8\\h{i} − 3\\h{j},  size √{73} = 8.5 V m^{-1}. The y value 2 was not needed')
R('Quick round',[('How close does a 2 MeV proton come to a nucleus with Z = 50, head on?','r = ⟨1.44 × 50¦2⟩ = 36 fm'),
('V = 2x^2 − 3y volt. Find the size of E at (1, 1).','−4\\h{i} + 3\\h{j}, so 5 V m^{-1}'),
('An electron crosses 100 V from rest. Find its kinetic energy in eV and joule.','100 eV = 1.6 × 10^{-17} J'),
('Three charges q are on an equilateral triangle of side a. How much work doubles the side?','U goes from ⟨3kq^2¦a⟩ to half. Work by us = −⟨3kq^2¦2a⟩ (the charges do the work)')])

H('Gauss, with a little imagination')
L(['**Share the flux.** Charge at the centre of a cube: ⟨q¦6ε_0⟩ through each face. At a corner: ⟨q¦8ε_0⟩ through the cube, and all of it goes through the 3 far faces, ⟨q¦24ε_0⟩ each. (The 3 faces that touch the charge get none, as the field runs along them.)','**Use the shadow.** In a uniform field E along its axis, a hemisphere of radius R catches the flux of its flat face: πR^2E. A cone of base R and height h, held with its base along the field direction, catches E × (area of its side view) = ERh.','**Closed surface in a uniform field:** total flux is always zero.'])
T('Inside a solid charged ball')
D('Only the inner part pulls',[('Charge spreads evenly through the ball. A sphere of radius r inside it holds:','Q′ = Q ⟨r^3¦R^3⟩'),('Use Gauss’s law on that sphere:','E × 4πr^2 = ⟨Q′¦ε_0⟩   so   E = ⟨kQr¦R^3⟩ = ⟨ρr¦3ε_0⟩')])
s=axes(14,40,54,34,0,'r','E')+pt('M14,40 L32,12 '+' '.join(f'L{32+j},{40-28*(18/(18+j))**2:.1f}' for j in range(0,34,2)),RED,.8)+ln(32,40,32,12,INK,.25,'1 1.2')+tx(32,45,'R')+tx(41,52,'solid ball: E')
s+=axes(92,40,54,34,0,'r','V')+pt('M92,8 '+' '.join(f'L{92+j},{40-(21.3*(3-(j/18)**2)/2):.1f}' for j in range(0,19,2))+' '+' '.join(f'L{110+j},{40-21.3*(18/(18+j)):.1f}' for j in range(0,34,2)),BLU,.8)+ln(110,40,110,18.7,INK,.25,'1 1.2')+tx(110,45,'R')+tx(118,52,'solid ball: V')
FIG(s,158,54,'E rises, then falls. V is greatest at the centre and never jumps')
L(['E is greatest at the surface: ⟨kQ¦R^2⟩.','V at the centre is ⟨3¦2⟩ times V at the surface. For a **shell** (or any metal ball) it is just 1 times.','**A trap:** a charged **metal** ball behaves like a shell, not like this solid ball. The word to look for is “uniformly charged through its volume” or “non-conducting”.'])
E('For a solid non-conducting ball, find the ratio of E at ⟨R¦2⟩ to E at 2R.','','inside E ∝ r;   outside E ∝ ⟨1¦r^2⟩','⟨kQ¦2R^2⟩ : ⟨kQ¦4R^2⟩','2 : 1')
R('Quick round',[('A charge q is at the centre of the open top of a hemisphere-shaped bowl. Flux through the bowl?','Half of the total: ⟨q¦2ε_0⟩'),
('A shell of radius R and charge Q has a point charge q at its centre. Find E at r > R and at r < R.','⟨k(Q + q)¦r^2⟩ and ⟨kq¦r^2⟩'),
('For a solid non-conducting ball, at what distance outside the centre is E equal to E at ⟨R¦2⟩ inside?','⟨1¦2R^2⟩ = ⟨1¦r^2⟩, so r = √{2} R')])

H('Metals: who faces whom?')
T('Shells inside shells')
P('Potential at a shell = (its own charge and all inner charges, each divided by **this** shell’s radius) + (each outer charge divided by **its own** radius).',True)
s=cr(40,26,11,'none',RED,.8)+cr(40,26,23,'none',BLU,.8)+ln(40,26,47.8,18.2,INK,.35)+ln(40,26,17.5,31,INK,.35)+tx(47,25,'a')+tx(27,34,'b')+tx(40,42.5,'q_1',RED)+tx(68,26,'q_2',BLU)
FIG(s+tx(92,20,'V(inner) = k ( q_1 ÷ a + q_2 ÷ b )',a='start',z=4)+tx(92,34,'V(outer) = k ( q_1 + q_2 ) ÷ b',a='start',z=4),163,52,'Inner radius a, outer radius b',.97)
BOX('V_{inner} − V_{outer} = kq_1 ( ⟨1¦a⟩ − ⟨1¦b⟩ )')
L(['The difference depends only on the **inner** charge. So if the two are joined by a wire, all the charge of the inner shell goes to the outer one.','**Earthing** a shell makes its potential zero, not its charge. For an earthed inner shell: ⟨q′¦a⟩ + ⟨q_2¦b⟩ = 0, so q′ = −q_2 ⟨a¦b⟩.'])
T('Two big plates with charges Q₁ and Q₂')
P('E must be zero inside the metal. That forces: the two **outer** faces share equally, ⟨Q_1 + Q_2¦2⟩ each, and the **facing** sides have ±⟨Q_1 − Q_2¦2⟩.')
E('Plates of a 2 μF capacitor are given 10 μC and 4 μC. Find the voltage between them.','','only the facing charge makes the field between:  q = ⟨Q_1 − Q_2¦2⟩','q = ⟨10 − 4¦2⟩ = 3 μC,   V = ⟨3¦2⟩','1.5 V')
P('**How hard do capacitor plates pull each other?** One plate sits in the field of the **other** only, which is ⟨σ¦2ε_0⟩, not ⟨σ¦ε_0⟩. So F = Q × ⟨σ¦2ε_0⟩:',True)
BOX('F = ⟨Q^2¦2ε_0A⟩       pressure on any charged metal surface = ⟨σ^2¦2ε_0⟩')

H('Capacitors at speed')
D('Drops that join',[('n equal drops become one big drop. The volume adds:','⟨4¦3⟩ πR^3 = n × ⟨4¦3⟩ πr^3   so   R = n^{⟨1¦3⟩} r'),('Charge adds: Q = nq. Then V = ⟨kQ¦R⟩ and U = ⟨1¦2⟩ QV give:','V = n^{⟨2¦3⟩} V_0,     U = n^{⟨5¦3⟩} U_0,     C = n^{⟨1¦3⟩} C_0'),('Surface field and charge density:','E = n^{⟨1¦3⟩} E_0,     σ = n^{⟨1¦3⟩} σ_0')])
P('For n = 8, the cube root is 2. So R, C, E, σ are 2 times, V is 4 times, Q is 8 times and U is 32 times. For n = 27 or 64 use 3 or 4 in the same way.')
D('A slab that does not fill the gap',[('A slab of thickness t weakens the field only inside itself:','V = E_0 (d − t) + ⟨E_0¦ε_r⟩ t'),('Divide the charge by this V:','')])
BOX('C = ⟨ε_0A¦d − t + ⟨t¦ε_r⟩⟩')
L(['Its **position** in the gap does not matter.','For a **metal** slab, ε_r is infinite, so C = ⟨ε_0A¦d − t⟩. A very thin foil changes nothing.','Half thickness with ε_r: C = ⟨2ε_r¦1 + ε_r⟩ C_0.   Half area with ε_r: C = ⟨1 + ε_r¦2⟩ C_0.'])
D('Two charged capacitors shake hands',[('Join like plates together. The total charge stays:','V = ⟨C_1V_1 + C_2V_2¦C_1 + C_2⟩'),('Subtract the energies before and after:','loss = ⟨C_1C_2¦2 (C_1 + C_2)⟩ (V_1 − V_2)^2')])
P('If **unlike** plates are joined, change the sign of V_2 in both lines. The lost energy goes as heat in the wires and as a small flash of radiation, even if the wires have almost no resistance.')
E('2 μF at 100 V is joined to an empty 8 μF. Find the common voltage and the **fraction** of energy lost.','V_2 = 0','V = ⟨C_1V_1¦C_1 + C_2⟩;   fraction lost = ⟨C_2¦C_1 + C_2⟩','V = ⟨200¦10⟩ = 20;   fraction = ⟨8¦10⟩','20 V and 80%. The fraction formula works only when the second one was empty')
L(['**Two in series** share the voltage in reverse: V_1 = V ⟨C_2¦C_1 + C_2⟩. The small capacitor takes the big voltage.','**The battery’s bill.** To charge C through V, the battery gives QV = CV^2. Only half is stored. The other half is always lost, whatever the resistance.','**How much can a series pair stand?** Find Q_{max} = CV_{max} for each and use the **smaller** Q. Example: 1 μF (6 kV) and 2 μF (4 kV) can hold 6 mC and 8 mC. So Q = 6 mC and the pair stands 6 + 3 = 9 kV, not 10.','**Balanced bridge.** If ⟨C_1¦C_2⟩ = ⟨C_3¦C_4⟩, the middle capacitor has no voltage. Rub it out.','**n plates** with alternate ones joined make (n − 1) capacitors in parallel: (n − 1) ⟨ε_0A¦d⟩.'])
s=''
for i in range(4):
    x=22+i*28;s+=capseg(x,8,x+28,8,'C',0,-5,z=3.8)+capseg(x+28,8,x+28,32,'C',6,1.5,z=3.8)+ln(x,32,x+28,32)
s+=dot(22,8)+dot(22,32)+tx(17,9.5,'A')+tx(17,33.5,'B')+ln(134,8,144,8,INK,.4,'1.2 1.2')+ln(134,32,144,32,INK,.4,'1.2 1.2')+tx(151,21,'to ∞',z=3.8)
E('An endless ladder is made of equal capacitors C. Find the capacitance between A and B.','','cut off one step: what remains is still endless, so it is still X','X = C in series with (C + X):   X = ⟨C (C + X)¦2C + X⟩   so   X^2 + CX − C^2 = 0','X = ⟨√{5} − 1¦2⟩ C = 0.62 C')
FIG(s,158,38,'Remove one step from an endless ladder and it is still the same ladder')

H('Traps that catch even good students')
TAB([['It is easy to think','But in truth'],['E = 0, so V = 0','E = 0 only means V is not changing there'],['V = 0, so E = 0','middle of a dipole: V = 0, E is strong'],['an earthed body has no charge','it has zero **potential**; induced charge may stay'],['Gauss’s E comes only from inside charges','flux does; E comes from all charges'],['more voltage, more capacitance','C is fixed by shape and material'],['F between plates = QE','use half of E: ⟨QE¦2⟩'],['a field line is the path of a charge','only if it is straight and the charge starts from rest'],['energy lost in sharing depends on the wire','it does not; it depends on C and V only']])

H('Now race the clock')
P('The first ten should take about a minute each. The later ones need two ideas together. Try every one before you look.')
R('Warm up',[('Two charges attract with F in air. A slab of ε_r = 4 now fills the whole space, and the distance is halved. The force is  (a) F  (b) 4F  (c) ⟨F¦4⟩  (d) 16F','(a). ⟨4¦4⟩ = 1'),
('64 equal drops join. The potential becomes  (a) 4  (b) 16  (c) 64  (d) 256  times','(b). 64^{⟨2¦3⟩} = 16'),
('A cube has a charge q at one corner. The flux through a face that does **not** touch the charge is  (a) ⟨q¦6ε_0⟩  (b) ⟨q¦8ε_0⟩  (c) ⟨q¦24ε_0⟩  (d) 0','(c)'),
('A 4 μF air capacitor gets a metal slab of half the gap thickness. Its capacitance is  (a) 2  (b) 4  (c) 6  (d) 8  μF','(d). d − t = ⟨d¦2⟩'),
('A metal ball of radius 10 cm is at 90 V. The potential at 5 cm from its centre is  (a) 45  (b) 90  (c) 180  (d) 0  volt','(b). Same everywhere inside'),
('E on the axis of a ring is greatest at x equal to  (a) R  (b) ⟨R¦2⟩  (c) ⟨R¦√{2}⟩  (d) √{2} R','(c)'),
('3 μF and 6 μF are in series across 90 V. The voltage on the 3 μF is  (a) 30  (b) 45  (c) 60  (d) 90  volt','(c). 90 × ⟨6¦9⟩'),
('E of a dipole becomes 4 times. The time of its small swings becomes  (a) 2  (b) ⟨1¦2⟩  (c) 4  (d) ⟨1¦4⟩  times','(b)'),
('An electron and a proton start from rest in the same field. After the same time they have equal  (a) speed  (b) kinetic energy  (c) momentum  (d) displacement','(c). Same force for the same time'),
('The energy taken from the battery to charge C to V is  (a) ⟨1¦2⟩ CV^2  (b) CV^2  (c) 2CV^2  (d) ⟨1¦4⟩ CV^2','(b)')])
R('A little steeper',[('The 3 μF and 6 μF above, charged in series by 90 V, are removed and joined **like plate to like plate**. Find the common voltage.','Q = 2 × 90 = 180 μC on each. V = ⟨360¦9⟩ = 40 V'),
('Now join them **unlike plate to unlike plate** instead. Find the voltage and the energy lost.','Net charge 0, so 0 V. All of ⟨1¦2⟩ × 2 × 90^2 μJ = 8.1 mJ is lost'),
('An air capacitor of 10 pF gets a slab of ε_r = 5 and half the gap thickness. Find C.','C = ⟨10¦0.5 + 0.1⟩ = 16.7 pF'),
('Two shells of radii 10 cm and 30 cm. The inner one has 2 nC and the outer has 7 nC. Find the potential difference.','kq_1 (⟨1¦0.1⟩ − ⟨1¦0.3⟩) = 18 × 6.67 = 120 V. The 7 nC is not needed'),
('In the same shells, the inner one is now earthed and the outer has 6 nC. Find the charge on the inner one.','−6 × ⟨10¦30⟩ = −2 nC'),
('Charges q, q, q and −q are on the corners of a square of side a. Find the energy.','Two sides + and two sides −: 0. Diagonals: one + and one −: 0. So U = 0'),
('A half ring of radius R has total charge Q. Find E at its centre.','λ = ⟨Q¦πR⟩, E = ⟨2kλ¦R⟩ = ⟨2kQ¦πR^2⟩'),
('Two capacitor plates of charge Q pull with force F. Both charges are doubled and the gap is doubled. New force?','4F. The gap does not appear in ⟨Q^2¦2ε_0A⟩')])
R('For the brave',[('A charge −q (mass m) goes round a long wire of charge density +λ in a circle of radius r. Show that its speed does not depend on r.','⟨mv^2¦r⟩ = q ⟨2kλ¦r⟩, so v = √{⟨2kλq¦m⟩}. r cancels'),
('Two equal charged particles, each of mass m and charge q, are thrown towards each other from far away, each with speed v. Find the closest distance.','2 × ⟨1¦2⟩ mv^2 = ⟨kq^2¦r⟩, so r = ⟨kq^2¦mv^2⟩'),
('A solid non-conducting ball of density ρ has an empty spherical hole. The centre of the hole is at \\v{a} from the centre of the ball. Find E in the hole.','Full ball minus a small ball: ⟨ρ¦3ε_0⟩ (\\v{r} − \\v{r}′) = ⟨ρ\\v{a}¦3ε_0⟩. Uniform!'),
('Capacitors 2 μF (rated 300 V) and 6 μF (rated 200 V) are in series. Find the greatest safe voltage.','Q = min(600, 1200) = 600 μC. V = 300 + 100 = 400 V'),
('A capacitor joined to a battery has half its gap thickness filled with ε_r = 3. By what factor does the charge change?','⟨2 × 3¦1 + 3⟩ = 1.5 times'),
('**Assertion:** The energy of a charged capacitor falls when a dielectric is slid in after removing the battery. **Reason:** The field pulls the slab in and does work. (Both true and explained / both true, not explained / only one true?)','Both are true, and the reason explains it: Q is fixed, U becomes ⟨U_0¦ε_r⟩, and the difference is the work done on the slab.')])
