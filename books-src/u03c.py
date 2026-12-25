from lib import *
from math import *
add('title',mm('Magnetism and Current, faster'),True)
add('subt',mm('Directions in a second, fields by adding pieces'),True)
P('This lesson has many formulas, but only a few ideas: **add the pieces, use symmetry, and let the cross product give the direction.** Each quick route below has its reason and its limit.')
H('Everything on one page')
TAB([['Source','Field','Falls as'],['long straight wire','⟨μ_0I¦2πa⟩','⟨1¦a⟩'],['finite wire','⟨μ_0I¦4πa⟩ (sin φ_1 + sin φ_2)','—'],['centre of a ring','⟨μ_0NI¦2R⟩','—'],['arc of angle θ (radian)','⟨μ_0I¦4πR⟩ θ','—'],['ring, far on its axis','⟨μ_0¦4π⟩ ⟨2p_m¦z^3⟩','⟨1¦z^3⟩'],['long solenoid, inside | at its end','μ_0nI | ⟨μ_0nI¦2⟩','uniform'],['toroid','⟨μ_0NI¦2πr⟩','⟨1¦r⟩'],['solid wire, radius R, inside','⟨μ_0Ir¦2πR^2⟩','grows as r'],['short magnet, axis | equator','⟨μ_0¦4π⟩ ⟨2p_m¦r^3⟩ | ⟨μ_0¦4π⟩ ⟨p_m¦r^3⟩','⟨1¦r^3⟩']])
P('Keep these two ready: ⟨μ_0¦4π⟩ = 10^{-7} and ⟨μ_0¦2π⟩ = 2 × 10^{-7}. Then a long wire is simply **B = 2 × 10^{-7} ⟨I¦a⟩**.')

H('Break the wire into friends')
P('Any wire made of straight parts and arcs is a sum. Three rules finish most questions:',True)
L(['A straight part whose line passes **through** the point gives **zero**.','An arc of θ gives ⟨θ¦2π⟩ of a full ring.','A half-endless wire, at a point beside its end, gives **half** of an endless wire.'])
s=ln(6,30,30,30,ORG,1)+pt('M30,30 A16,16 0 0 1 62,30',ORG,1)+ln(62,30,86,30,ORG,1)+dot(46,30)+tx(46,36.5,'O')+head(18,30,0,ORG)+tx(46,46,'half ring only')
s+=ln(100,14,130,14,ORG,1)+pt('M130,14 A16,16 0 0 1 130,46',ORG,1)+ln(100,46,130,46,ORG,1)+dot(130,30)+tx(125,31.5,'O')+head(114,14,0,ORG)+head(114,46,pi,ORG)+tx(124,55,'half ring + two half wires')
FIG(s,152,58,'Split each shape before you write anything')
E('A very long wire is bent into a U: two long parallel parts joined by a semicircle of radius R. Find the field at the centre of the semicircle.','','semicircle + 2 half-endless wires, all in the same sense','B = ⟨μ_0I¦4R⟩ + 2 × ⟨μ_0I¦4πR⟩','B = ⟨μ_0I¦4πR⟩ (π + 2)')
E('A regular polygon of n sides is made of a wire carrying I. Its centre is at a distance a from each side. Find B at the centre. Check it for a very large n.','each side: φ_1 = φ_2 = ⟨π¦n⟩','n × ⟨μ_0I¦4πa⟩ × 2 sin ⟨π¦n⟩','for a very large n, sin ⟨π¦n⟩ ≈ ⟨π¦n⟩','B = ⟨μ_0nI¦2πa⟩ sin ⟨π¦n⟩. For large n it becomes ⟨μ_0I¦2a⟩, a ring. Good!')
P('**One wire, more turns.** A wire of fixed length bent into n turns: N becomes n times and R becomes ⟨1¦n⟩. So B at the centre becomes **n^2** times, but the magnetic moment becomes **⟨1¦n⟩**.')
R('Quick round',[('An arc of 60° and radius R carries I. Its straight ends point to the centre. Find B there.','⟨1¦6⟩ × ⟨μ_0I¦2R⟩ = ⟨μ_0I¦12R⟩'),
('Two long wires at right angles (not touching) carry 3 A and 4 A. Find B at a point 10 cm from both, if the fields are perpendicular.','2 × 10^{-7} × ⟨5¦0.1⟩ = 10^{-5} T'),
('Two long parallel wires, d apart, carry I and 2I in the same direction. Where is B = 0?','Between them, ⟨d¦3⟩ from the wire with I'),
('A wire of fixed length is made into 3 turns instead of 1. By how much do B(centre) and p_m change?','9 times and ⟨1¦3⟩')])

H('Magnets in one line')
L(['**Several magnets:** add moments like vectors. Two equal ones at 90°: √{2}p_m; at 60°: √{3}p_m; joined opposite: 0.','**Field at any angle** θ from the axis: B = ⟨μ_0¦4π⟩ ⟨p_m¦r^3⟩ √{3 cos^2 θ + 1}, and tan α = ⟨1¦2⟩ tan θ. (Same as the electric dipole.)','**Force between two short magnets** falls as ⟨1¦r^4⟩, because it is the change of a ⟨1¦r^3⟩ field.','**Swinging magnet:** T = 2π √{⟨I¦p_mB_H⟩}, for small angles only. If the magnet is cut into two across its length, each half has I becoming ⟨1¦8⟩ and p_m becoming ⟨1¦2⟩, so T becomes **half**.'])
T('True and false dip')
P('If the needle’s plane is turned by an angle α from the magnetic meridian, only B_H cos α acts in it. So the apparent dip I′ is larger: tan I′ = ⟨tan I¦cos α⟩. For two planes at right angles:',True)
BOX('cot^2 I = cot^2 I_1 + cot^2 I_2')
R('Quick round',[('The apparent dips in two perpendicular planes are 45° and 45°. Find the true dip.','cot^2 I = 2, tan I = ⟨1¦√{2}⟩, I = 35.3°'),
('A magnet swings 20 times a minute where B_H = B, and 10 times a minute at another place. Find B_H there.','B ∝ (frequency)^2: ⟨B¦4⟩'),
('A paramagnetic salt has M = 8 A m^{-1} at 4 K in a field of 0.6 T. Find M at 16 K in 0.2 T.','M ∝ ⟨B¦T⟩: 8 × ⟨1¦3⟩ × ⟨1¦4⟩ = 0.67 A m^{-1}')])

H('The dancing charge')
P('Start from r = ⟨mv¦qB⟩ and dress it in what the question gives:',True)
BOX('r = ⟨mv¦qB⟩ = ⟨p¦qB⟩ = ⟨√{2mK}¦qB⟩ = ⟨1¦B⟩ √{⟨2mV¦q⟩}')
TAB([['Same …','r goes as','proton : deuteron : alpha'],['speed v','⟨m¦q⟩','1 : 2 : 2'],['momentum p','⟨1¦q⟩','2 : 2 : 1'],['kinetic energy K','⟨√{m}¦q⟩','1 : √{2} : 1'],['voltage V','√{⟨m¦q⟩}','1 : √{2} : √{2}']])
P('**Read the words with care.** “Same speed”, “same energy” and “same voltage” give three different answers. T = ⟨2πm¦qB⟩ does not care about any of them.')
s=xs(60,6,9,5,9,10)+ln(56,2,56,50,INK,.4)+pt('M20,30 L56,30',RED,.7)+head(42,30,0,RED)+pt('M56,30 A26,26 0 0 0 74.4,22.4',RED,.7)+ln(96,2,96,50,INK,.4)+pt('M56,30 A60,60 0 0 0 96,15',BLU,.7)+pt('M96,15 L124,-7',BLU,.7)+tx(76,48,'width d',z=3.8)+tx(112,8,'θ',z=4)+ln(96,15,120,15,INK,.3,'1.2 1.2')
D('A field of limited width',[('A charge enters normally a field of width d (less than r). It leaves after turning by θ:','sin θ = ⟨d¦r⟩ = ⟨qBd¦mv⟩'),('Time spent in the field:','t = ⟨m θ¦qB⟩   (θ in radian)'),('If d is more than r, it turns back completely: θ = 180° and t = ⟨πm¦qB⟩.','')])
E('Electrons entering at 45° to the field B with speed v move in a helix. Find the ratio pitch : radius.','v along = v across','pitch = v cos 45° × ⟨2πm¦qB⟩,   r = ⟨m v sin 45°¦qB⟩','divide:  2π cot 45°','2π : 1, whatever the speed')
L(['**No bending in both fields:** if \\v{E} and \\v{B} are parallel to v, or v = ⟨E¦B⟩ with \\v{E} ⊥ \\v{B}.','**A cyclotron’s limit:** K_{max} = ⟨q^2B^2R^2¦2m⟩. In the same machine, proton : deuteron : alpha = 1 : ⟨1¦2⟩ : 1.','**Energy in each round** = 2qV. So the number of rounds = ⟨K_{max}¦2qV⟩.'])
R('Quick round',[('A proton and an alpha particle have equal kinetic energies in the same field. Ratio of radii?','1 : 1'),
('An electron is accelerated through V and its circle has radius r. For radius 2r the voltage must be?','r ∝ √{V}: 4V'),
('A charge moves undeflected with E = 1000 V m^{-1} and B = 0.02 T. E is switched off. Find r if ⟨q¦m⟩ = 10^8 C kg^{-1}.','v = 5 × 10^4, r = ⟨5 × 10^4¦10^8 × 0.02⟩ = 0.025 m'),
('A charge is at rest in a uniform B and a uniform E is switched on along B. Path?','A straight line along E, going faster and faster')])

H('Forces on shapes')
L(['**Any bent wire** in a uniform field: only the straight line joining its ends matters. F = I\\v{L}_{ends} × \\v{B}. A closed loop has zero net force. **Limit:** uniform field only.','**Loop near a long wire:** the near side wins. If its near side carries current in the same direction as the wire, the loop is attracted.','**Floating wire:** ⟨μ_0I_1I_2¦2πd⟩ = weight of 1 m.','**Motor and meter:** τ = NIAB sin θ, with θ from the **normal**. If the question gives the angle with the **plane**, use cos.'])
E('A square loop of side a carries I_2. It lies beside a long wire carrying I_1, with its near side at a distance a. The near side has current in the same direction as I_1. Find the force.','far side at 2a','F = ⟨μ_0I_1I_2¦2π⟩ a (⟨1¦a⟩ − ⟨1¦2a⟩)','top and bottom sides cancel','F = ⟨μ_0I_1I_2¦4π⟩, towards the wire. The size a has gone')
T('Meters in a hurry')
L(['Ammeter, range n times: S = ⟨R_g¦n − 1⟩. Voltmeter, range n times: R_h = (n − 1)R_g.','A shunt that sends only 1% through the galvanometer: S = ⟨R_g¦99⟩.','More range means **lower** resistance for an ammeter and **higher** resistance for a voltmeter.','Current sensitivity can be raised by more turns, but voltage sensitivity cannot, since R_g grows too.'])
R('Quick round',[('A semicircular wire of radius R carrying I lies in a plane perpendicular to B. Force on it?','2BIR'),
('A galvanometer of 99 Ω needs a shunt to read 10 times the current. S?','11 Ω'),
('Voltmeter ranges 3 V and 15 V use the same coil. Ratio of their total resistances?','1 : 5')])

H('Traps that catch even good students')
TAB([['It is easy to think','But in truth'],['a magnetic field speeds up charges','it never does work on them'],['B inside a hollow pipe with current','zero inside, by Ampère’s law'],['∮ \\v{B} · d\\v{l} = 0 means B = 0','it only means no **net** current inside'],['stable equilibrium at θ = 180°','at θ = 0°; at 180° it is unstable'],['a stronger field means a longer period','T ∝ ⟨1¦B⟩: shorter'],['diamagnetism vanishes with heat','it hardly depends on temperature'],['the Earth’s N pole is its magnetic north','a magnetic **south** pole lies near the geographic north'],['parallel currents repel like charges','parallel currents **attract**']])

H('Now race the clock')
P('The first ten should take about a minute each. The later ones need two ideas together. Try every one before you look.')
R('Warm up',[('B at the centre of a ring is B_0. At a distance √{3}R on the axis it is  (a) ⟨B_0¦2⟩  (b) ⟨B_0¦4⟩  (c) ⟨B_0¦8⟩  (d) ⟨B_0¦16⟩','(c). (1 + 3)^{⟨3¦2⟩} = 8'),
('A long solenoid has field B inside. At its end the field is  (a) B  (b) ⟨B¦2⟩  (c) 0  (d) 2B','(b)'),
('A proton and a deuteron with equal speeds enter a field. Their periods are in the ratio  (a) 1 : 1  (b) 1 : 2  (c) 2 : 1  (d) 1 : √{2}','(b)'),
('The dip at a place is 60° and B_H = 0.2 G. The total field is  (a) 0.1  (b) 0.2  (c) 0.4  (d) 0.35  G','(c)'),
('A wire along the x-axis carries I in \\v{B} = B\\h{i}. The force on it is  (a) BIl\\h{j}  (b) BIl\\h{k}  (c) 0  (d) −BIl\\h{j}','(c)'),
('Work to turn a magnet from 0° to 90° is W. From 0° to 180° it is  (a) W  (b) 2W  (c) ⟨W¦2⟩  (d) 0','(b)'),
('μ_r = 1.00002 describes a  (a) dia  (b) para  (c) ferro  (d) super  … magnetic material','(b)'),
('A current loop’s torque is greatest when its plane makes with B an angle of  (a) 0°  (b) 45°  (c) 60°  (d) 90°','(a)'),
('Two wires d apart attract with F. Both currents are doubled and d is halved. New force  (a) 2F  (b) 4F  (c) 8F  (d) 16F','(c)'),
('Kinetic energy K of a charge in a magnetic field after half a circle is  (a) 0  (b) ⟨K¦2⟩  (c) K  (d) 2K','(c)')])
R('A little steeper',[('A thick wire of radius R carries a uniform current. Find B at ⟨R¦2⟩ as a part of B at the surface, and at 2R.','⟨1¦2⟩ and ⟨1¦2⟩'),
('Two equal rings with a common centre stand at right angles to each other and carry equal currents. Find the total field if each gives B.','√{2}B'),
('An electron in hydrogen moves at 2.2 × 10^6 m s^{-1} in a circle of 0.53 Å. Find B at the nucleus.','I = ⟨ev¦2πr⟩ = 1.06 mA; B = ⟨μ_0I¦2r⟩ = 12.5 T'),
('A cyclotron at 1.5 T gives protons. What frequency is needed? What if alpha particles are used?','22.9 MHz and 11.4 MHz'),
('A rod of 0.5 m and 0.02 kg hangs in a horizontal field of 0.4 T. What current removes the tension? (g = 10)','⟨0.2¦0.4 × 0.5⟩ = 1 A'),
('A charge q enters a field region of width d with r = 2d. Through what angle does it turn?','sin θ = ⟨1¦2⟩: 30°'),
('A voltmeter reading 10 V full scale has 20 kΩ. What must be joined to read 100 V?','9 × 20 = 180 kΩ in series'),
('The coil of a galvanometer has its turns doubled and its area halved. What happens to the current sensitivity?','No change: NA is the same')])
R('For the brave',[('A disc of charge Q and radius R spins at ω. Find B at its centre.','Rings: ∫ ⟨μ_0 dI¦2r⟩, dI = σωr dr gives ⟨μ_0σωR¦2⟩ = ⟨μ_0Qω¦2πR⟩'),
('A wire of length L is bent into a circle or a square. The same current flows. Compare the greatest torques in the same field.','Areas ⟨L^2¦4π⟩ : ⟨L^2¦16⟩ = 4 : π'),
('A particle (q, m) is thrown from the origin with v along x in \\v{B} = B\\h{k}. How far from its start is it after a quarter round?','√{2} r = ⟨√{2} mv¦qB⟩'),
('A long hollow pipe of radius R carries I along its wall. Draw B against r in words.','Zero up to R, jumps to ⟨μ_0I¦2πR⟩ at the wall, then falls as ⟨1¦r⟩'),
('**Assertion:** A proton beam spreads in space but two parallel wires with currents in the same direction attract. **Reason:** In a beam the electric repulsion is larger than the magnetic attraction. (Both true and explained / both true, not explained / only one true?)','Both are true and the reason explains it. A wire is neutral, a beam is not.')])
