from lib import *
from math import *
add('title',mm('Electromagnetic Waves'),True)
add('subt',mm('The invisible rope between a star and your eye'),True)
P('In the last lesson, a changing magnetic field made an electric field. A Scottish scientist, James Clerk Maxwell, loved patterns. He asked: does it also work the **other way round**? From that single question came radio, television, the mobile phone, X-rays, and the answer to an old puzzle: what is light?')
T('Your phone rings in a closed room')
P('Something came through the wall and found your phone. You did not see it, hear it or feel it.')
T('The warmth of the morning Sun')
P('Between the Sun and the Earth there are 15 crore kilometres of emptiness. Sound cannot cross it. Warmth and light can.')
T('The TV remote')
P('Press a button and nothing seems to come out. Look at the tip of the remote through a phone camera and press again. You will see it blink!')
P('All these are the same thing in different clothes: **electromagnetic waves**.')

H('The current that nobody carries')
P('A teacher asks a class to pass a message to the next room, but there is a wall between them. A student on this side knocks, and the other side hears. No student crossed the wall, but the message did. A capacitor has such a wall: the **gap** between its plates.')
s=''
for x0,t,k in((0,'surface S_1: cut by the wire',0),(84,'surface S_2: passes through the gap',1)):
    s+=ln(x0+4,24,x0+44,24,ORG,.9)+ar(x0+6,24,x0+16,24,ORG,.9)+tx(x0+11,20.5,'i_c',ORG)+el(x0+24,24,3.4,15,'none' if k else 'rgba(90,150,220,.4)',RED,.7)
    if k:s+=pt(f'M{x0+24},9 C{x0+44},9 {x0+51},17 {x0+51},24 C{x0+51},31 {x0+44},39 {x0+24},39',BLU,.7,'rgba(90,150,220,.25)')
    s+=el(x0+44,24,2.4,11,'rgba(240,200,70,.85)',INK,.5)+el(x0+58,24,2.4,11,'rgba(240,200,70,.85)',INK,.5)+tx(x0+44,42,'+',RED)+tx(x0+58,42,'−',BLU)+ln(x0+60.4,24,x0+76,24,ORG,.9)+ar(x0+62,24,x0+73,24,ORG,.9)+dot(x0+24,9)+tx(x0+20,8,'P')+tx(x0+38,50,t,z=3.7)
FIG(s,163,53,'Draw this: one loop through P, and two surfaces with the same edge',.97)
P('**The puzzle.** Charge a capacitor. A current i_c flows in the wires, but nothing crosses the gap. We want the magnetic field at P, near the wire. Ampère’s law says we may choose **any** surface that has our loop as its edge.')
D('Two surfaces, two answers?',[('Surface S_1 is cut by the wire:','∮ \\v{B} · d\\v{l} = μ_0i_c'),('Surface S_2 is like a balloon that passes through the gap. No wire touches it:','∮ \\v{B} · d\\v{l} = 0'),('The same loop cannot give two answers. Something is missing in Ampère’s law.','')])
D('Maxwell finds the missing current',[('While the capacitor is charging, the electric field in the gap is growing. By Gauss’s law, the electric flux between the plates is:','Φ_E = EA = ⟨q¦ε_0⟩'),('Take the rate of change:','⟨dΦ_E¦dt⟩ = ⟨1¦ε_0⟩ ⟨dq¦dt⟩   so   ⟨dq¦dt⟩ = ε_0 ⟨dΦ_E¦dt⟩'),('This has the unit of a current. Maxwell called it the **displacement current**:','i_d = ε_0 ⟨dΦ_E¦dt⟩')])
BOX('i_d = ε_0 ⟨dΦ_E¦dt⟩       ∮ \\v{B} · d\\v{l} = μ_0 (i_c + i_d) = μ_0i_c + μ_0ε_0 ⟨dΦ_E¦dt⟩')
M('Conduction current in the wire = displacement current in the gap.')
L(['**Displacement current** is the current which comes into play in the region in which the electric field (or the electric flux) is changing with time.','**Conduction current** i_c is the ordinary current of moving electrons.','The corrected law is the **Ampère–Maxwell law**: both conduction current and displacement current produce a magnetic field.','When the current in the circuit is **steady** and the field does not change, the displacement current is **zero**.','The name is not a good one. Nothing is really displaced in the gap!'])
s=ln(8,24,54,24,ORG,.9)+ar(12,24,30,24,ORG,.9)+tx(20,20.5,'i_c',ORG)+el(58,24,4,16,'rgba(240,200,70,.7)',INK,.5)+el(100,24,4,16,'rgba(240,200,70,.7)',INK,.5)+''.join(ar(63,y,95,y,RED,.4) for y in(12,18,24,30,36))+tx(79,46,'E grows: i_d',RED)+ln(104,24,150,24,ORG,.9)+ar(120,24,142,24,ORG,.9)+tx(134,20.5,'i_c',ORG)+el(38,24,3.6,13,'none',BLU,.5,'1.6 1.2')+el(79,24,4.6,19,'none',BLU,.5,'1.6 1.2')+el(114,24,3.6,13,'none',BLU,.5,'1.6 1.2')+tx(38,43,'B',BLU)+tx(88,5,'B',BLU)+tx(114,43,'B',BLU)
FIG(s,158,49,'The magnetic field circles the wire and also the gap')
AN('Why is Maxwell’s correction so important?',['Light from the Sun and the stars comes through empty space, where there are no charges and no conduction current. By Ampère’s old law, no magnetic field could exist there, and so no radiation.','With Maxwell’s term, even in empty space:  ∮ \\v{B} · d\\v{l} = μ_0ε_0 ⟨dΦ_E¦dt⟩.','So a changing electric field makes a magnetic field. By Faraday’s law, this changing magnetic field makes an electric field again, and so on.','The two fields keep each other alive and travel through empty space at the speed of light. This is an **electromagnetic wave**.'])
E('The plates of a capacitor are 1 mm apart and have an area of 20 cm^2. It is joined to 230 V (RMS), 50 Hz. Find the displacement current at t = 1 s.','d = 10^{-3} m, A = 20 × 10^{-4} m^2, V_m = 230√{2} = 325 V','V = 325 sin 100πt,   i_d = ε_0 ⟨d(EA)¦dt⟩ = ⟨ε_0A¦d⟩ ⟨dV¦dt⟩',['i_d = ⟨ε_0A¦d⟩ × 325 × 100π × cos 100πt','= ⟨8.85 × 10^{-12} × 20 × 10^{-4} × 325 × 314¦10^{-3}⟩ × 1   (as cos 100π = 1)'],'1.81 × 10^{-6} A = 1.81 μA','Finding the invisible current')
E('The current in the wire of a capacitor with round plates of radius R is 5 A. Find the displacement current between the plates by calculating the rate of change of electric flux.','I_c = ⟨dq¦dt⟩ = 5 A','E = ⟨q¦ε_0πR^2⟩   so   Φ_E = E × πR^2 = ⟨q¦ε_0⟩','I_d = ε_0 ⟨dΦ_E¦dt⟩ = ε_0 × ⟨1¦ε_0⟩ ⟨dq¦dt⟩ = ⟨dq¦dt⟩','I_d = I_c = 5 A. The radius does not matter')
R('Your turn',[('A capacitor is fully charged and joined to a battery. What are i_c and i_d?','Both zero, as nothing changes'),
('The electric flux in a region changes at 10^{12} V m s^{-1}. Find i_d.','8.85 × 10^{-12} × 10^{12} = 8.85 A')])

P('Maxwell now had all the pieces. He put the whole of electricity and magnetism into just four lines.')
H('Four lines that run the world')
P('Newton’s laws tell how things move. Maxwell’s four equations tell how charges, currents and fields behave. You already know every one of them!')
TAB([['Equation','Name','What it says'],['∮ \\v{E} · d\\v{A} = ⟨Q_{enclosed}¦ε_0⟩','Gauss’s law for electricity','charges make electric fields. Lines start at + and end at −. A single charge can exist'],['∮ \\v{B} · d\\v{A} = 0','Gauss’s law for magnetism','magnetic lines are closed loops. A single pole (monopole) does not exist'],['∮ \\v{E} · d\\v{l} = −⟨dΦ_B¦dt⟩','Faraday’s law','a changing magnetic field makes an electric field'],['∮ \\v{B} · d\\v{l} = μ_0i_c + μ_0ε_0 ⟨dΦ_E¦dt⟩','Ampère–Maxwell law','a current and a changing electric field both make a magnetic field']])
P('These are **Maxwell’s equations in integral form**. Look at the last two. Each field gives birth to the other. That is the secret of the wave.')
MC('If a magnetic monopole is discovered one day, which of Maxwell’s equations must be changed?',['∮ \\v{E} · d\\v{A} = ⟨Q_{enclosed}¦ε_0⟩','∮ \\v{B} · d\\v{A} = 0','∮ \\v{B} · d\\v{l} = μ_0i_c + μ_0ε_0 ⟨d¦dt⟩ ∮ \\v{E} · d\\v{A}','∮ \\v{E} · d\\v{l} = −⟨dΦ_B¦dt⟩'],1,'This zero means “no single pole”. With a monopole inside, more lines would come out than go in, and the right side would no longer be zero.')
R('Pick up your pen',[('Which equation tells us that a generator is possible?','Faraday’s law'),
('Which two laws did Maxwell join with a new term to predict light?','Ampère’s law with his new term, together with Faraday’s law')])

P('Maxwell predicted the waves with pen and paper. He died in 1879 without seeing them. Nine years later, a young German made a spark jump across a room.')
H('A spark that crossed the room')
P('Switch a mixer on near an old radio, and the radio crackles. A spark sends out waves. Heinrich Hertz used this in 1888.')
s=rc(30,4,28,14,'rgba(230,150,200,.4)',INK,.6)+tx(44,9.8,'induction',z=3.6)+tx(44,14.6,'coil',z=3.6)+wr((36,18),(36,24),(14,24),(14,40),(34,40),c=ORG,w=.7)+wr((52,18),(52,24),(74,24),(74,40),(54,40),c=ORG,w=.7)+pos(37,40,3)+neg(51,40,3)+pt('M40,40 l2,-2 l1.5,3 l2,-3 l1.5,3 l1,-1',ORG,.6)+tx(44,49,'transmitter',z=3.8)
s+=''.join(pt(f'M{84+7*i},{30-3*i*.8} A{12+5*i},{12+5*i} 0 0 1 {84+7*i},{50+3*i*.8}',GRN,.45) for i in range(3))+pt('M126,37 A14,14 0 1 0 126,43',ORG,.9)+cr(126.5,36.2,1.6,'#fff',INK,.4)+cr(126.5,43.8,1.6,'#fff',INK,.4)+pt('M126.5,38 l1,1 l-2,1 l2,1 l-1,1',ORG,.5)+tx(112,61,'receiver ring',z=3.8)+tx(140,40.5,'spark!',ORG,'start',3.8)
FIG(s,160,64,'Draw this: Hertz’s apparatus')
L(['**Transmitter:** two small metal spheres (electrodes) are joined to larger spheres and to an **induction coil** with a very large number of turns. The coil gives a very high emf.','The high voltage **ionises the air** in the gap, and a **spark** jumps. Charges rush to and fro, and electromagnetic waves go out.','**Receiver:** a ring that is not completely closed, kept some distance away. When the waves reach it, a small **spark** jumps in its gap too. So energy has travelled through space.','When the receiver is turned through **90°**, there is **no spark**. This proves that the waves are **transverse**.','Hertz had detected **radio waves**. He also measured their speed. It was equal to the speed of light, 3 × 10^8 m s^{-1}.'])
E('A transmitter has an LC circuit with 1 μH and 1 μF. What wavelength does it send out?','L = 10^{-6} H, C = 10^{-6} F','f = ⟨1¦2π√{LC}⟩,   λ = ⟨c¦f⟩ = c × 2π√{LC}','λ = 3 × 10^8 × 2 × 3.14 × √{10^{-12}} = 3 × 10^8 × 6.28 × 10^{-6}','18.84 × 10^2 m, almost two kilometres','An LC circuit that shouts')
MC('A charged particle oscillates about its mean position with a frequency of 300 MHz. The wavelength of the waves it produces is',['1 m','10 m','100 m','1000 m'],0,'The wave has the same frequency as the oscillator. λ = ⟨c¦f⟩ = ⟨3 × 10^8¦300 × 10^6⟩ = 1 m.')
R('Now you try',[('Suryan FM is at 93.5 MHz. Find the wavelength.','⟨3 × 10^8¦93.5 × 10^6⟩ = 3.2 m'),
('In Hertz’s experiment, what tells us that energy has reached the ring?','The spark in its gap')])

P('So the waves are real. Let us get to know them: how they are born, how they move, and what they carry.')
H('Two fields holding hands')
P('Shake one end of a rope steadily and a wave runs along it. Shake a **charge**, and the electric and magnetic fields around it shake, and a wave runs away in all directions.')
L(['A charge **at rest** makes only an electric field.','A charge moving at a **steady speed** makes a steady current, and so a steady magnetic field also. No wave yet.','A charge that is **accelerated** makes electric and magnetic fields that change with time. These are the **electromagnetic waves**. An oscillating charge is always accelerated, so it is a source.','The frequency of the wave is the same as that of the oscillating charge. The energy of the wave comes from the energy of the charge.'])
import numpy as np
s=ar(10,30,150,30,INK,.4)+ar(10,30,10,2,INK,.4)+ar(10,30,26,46,INK,.4)+tx(155,31.5,'z',a='middle')+tx(6,4,'x')+tx(30,48,'y')
xs_=[10+124*i/120 for i in range(121)]
s+=pt('M'+' L'.join(f'{x:.1f},{30-17*sin((x-10)/124*4*pi):.1f}' for x in xs_),RED,.7)+pt('M'+' L'.join(f'{x+7*sin((x-10)/124*4*pi):.1f},{30+7*sin((x-10)/124*4*pi):.1f}' for x in xs_),BLU,.7)
for i in range(1,24):
    x=10+124*i/24;v=sin(i/24*4*pi)
    if abs(v)>.1:s+=ar(x,30,x,round(30-17*v,2),RED,.3)+ar(x,30,round(x+7*v,2),round(30+7*v,2),BLU,.3)
s+=tx(25.5,9,'E',RED)+tx(37,45,'B',BLU)+tx(148,24,'travels this way',a='middle',z=3.6)
FIG(s,163,51,'Draw this: E, B and the direction of travel are at right angles to one another',.97)
P('If \\v{E} is along x and the wave goes along z, then \\v{B} is along y:',True)
BOX('E_x = E_0 sin (kz − ωt)       B_y = B_0 sin (kz − ωt)',True)
S('E_0 and B_0 are the amplitudes, k = ⟨2π¦λ⟩ is the wave number and ω = 2πf. Both have the **same phase**: they rise and fall together.')
BOX('c = ⟨E_0¦B_0⟩ = ⟨1¦√{μ_0ε_0}⟩ = 3 × 10^8 m s^{-1}       in a medium:  v = ⟨E_0¦B_0⟩ = ⟨1¦√{με}⟩')
D('Refractive index from electricity and magnetism',[('Compare the speeds in vacuum and in the medium:','n = ⟨c¦v⟩ = ⟨√{με}¦√{μ_0ε_0}⟩'),('Write μ = μ_0μ_r and ε = ε_0ε_r:','n = √{μ_rε_r}')])
T('Their character certificate')
L(['They are produced by any **accelerated charge**.','They need **no medium**. They are non-mechanical waves.','They are **transverse**. \\v{E}, \\v{B} and the direction of travel are mutually perpendicular.','In vacuum they travel at c = ⟨1¦√{μ_0ε_0}⟩ = 3 × 10^8 m s^{-1}. In a medium they are slower.','They are **not deflected** by electric or magnetic fields, as they carry no charge.','They show interference, diffraction and polarisation.','They carry energy, linear momentum and angular momentum.','Fully **absorbed** by a surface, a wave of energy U gives it a momentum p = ⟨U¦c⟩. Fully **reflected**, it gives ⟨2U¦c⟩.'])
SEE('Light can push!',['The tail of a comet always points away from the Sun, because sunlight and the particles from the Sun push it.','A focused laser beam, the **optical tweezer**, can hold a single living cell. It won a Nobel Prize in 2018.','Space scientists have sailed small craft with sunlight on a thin shining sail.'])
E('A medium has relative permeability 2.5 and relative permittivity 2.25. Find its refractive index.','μ_r = 2.5, ε_r = 2.25','n = √{ε_rμ_r}','√{2.25 × 2.5}','2.37','Fields into numbers')
E('In a medium the amplitudes of the electric and magnetic fields are 3 × 10^4 N C^{-1} and 2 × 10^{-4} T. Find the speed of the wave.','','v = ⟨E_0¦B_0⟩','⟨3 × 10^4¦2 × 10^{-4}⟩','1.5 × 10^8 m s^{-1}, half the speed in vacuum')
E('The relative permeability and permittivity of a medium are 1.0 and 2.25. Find the speed of electromagnetic waves in it.','','v = ⟨c¦√{μ_rε_r}⟩','⟨3 × 10^8¦√{2.25}⟩ = ⟨3 × 10^8¦1.5⟩','2 × 10^8 m s^{-1}. (This is glass!)')
E('A light pulse of 10^{-6} s and power 60 × 10^{-3} W is fully absorbed by a small object at rest. Find its final momentum.','U = power × time','p = ⟨U¦c⟩','⟨60 × 10^{-3} × 10^{-6}¦3 × 10^8⟩','20 × 10^{-17} kg m s^{-1}')
E('A wave travels along x. Its magnetic field oscillates along y at 10^{10} Hz with an amplitude of 10^{-5} T. Find the wavelength and write the equation of the electric field.','f = 10^{10} Hz, B_0 = 10^{-5} T','λ = ⟨c¦f⟩,   E_0 = cB_0,   k = ⟨2π¦λ⟩,   ω = 2πf',['λ = ⟨3 × 10^8¦10^{10}⟩ = 3 × 10^{-2} m','E_0 = 3 × 10^8 × 10^{-5} = 3 × 10^3 N C^{-1},   k = 2.09 × 10^2 m^{-1},   ω = 6.28 × 10^{10} rad s^{-1}','\\v{E} × \\v{B} must be along +x. As (−\\h{k}) × \\h{j} = \\h{i}, \\v{E} is along −\\h{k}'],'3 cm;   \\v{E} = 3 × 10^3 sin (2.09 × 10^2 x − 6.28 × 10^{10} t) (−\\h{k}) N C^{-1}')
MC('The dimension of ⟨1¦μ_0ε_0⟩ is',['[L T^{−1}]','[L^2 T^{−2}]','[L^{−1} T]','[L^{−2} T^2]'],1,'⟨1¦μ_0ε_0⟩ = c^2, a speed squared. Option (a) is for its square root.')
MC('The amplitude of the magnetic field of a wave is 3 × 10^{-6} T. The amplitude of its electric field is',['100 V m^{-1}','300 V m^{-1}','600 V m^{-1}','900 V m^{-1}'],3,'E_0 = cB_0 = 3 × 10^8 × 3 × 10^{-6} = 900 V m^{-1}.')
MC('In a wave in free space the RMS value of the electric field is 3 V m^{-1}. The peak value of the magnetic field is',['1.414 × 10^{-8} T','1.0 × 10^{-8} T','2.828 × 10^{-8} T','2.0 × 10^{-8} T'],0,'First change RMS to peak: E_0 = 3√{2}. Then B_0 = ⟨3√{2}¦3 × 10^8⟩ = 1.414 × 10^{-8} T. Forgetting √{2} gives option (b).')
MC('A wave travels along the **negative** x-axis. Its fields can be',['\\v{E} = E_0\\h{i} and \\v{B} = B_0\\h{k}','\\v{E} = E_0\\h{k} and \\v{B} = B_0\\h{j}','\\v{E} = E_0\\h{i} and \\v{B} = B_0\\h{j}','\\v{E} = E_0\\h{j} and \\v{B} = B_0\\h{i}'],1,'\\v{E} × \\v{B} gives the direction of travel. \\h{k} × \\h{j} = −\\h{i}. In the other options one field is along x itself, which is impossible.')
MC('A wave travels along +x and its electric field is along +y at some instant. Its magnetic field is then along',['−y','−x','+z','−z'],2,'\\h{j} × \\h{k} = \\h{i}. So \\v{B} is along +z.')
MC('The electric field of a wave is E = E_0 sin (10^6 x − ωt). The value of ω is',['0.3 × 10^{-14} rad s^{-1}','3 × 10^{-14} rad s^{-1}','0.3 × 10^{14} rad s^{-1}','3 × 10^{14} rad s^{-1}'],3,'k = 10^6 and c = ⟨ω¦k⟩, so ω = 3 × 10^8 × 10^6 = 3 × 10^{14}.')
MC('Which statement about electromagnetic waves is **false**? They are',['transverse','non-mechanical waves','longitudinal','produced by accelerating charges'],2,'Hertz’s receiver gave no spark after a turn of 90°. That happens only with transverse waves.')
MC('Which of these produces an electromagnetic wave that travels away?',['an accelerating charge','a charge moving with constant velocity','a stationary charge','an uncharged particle'],0,'Only acceleration makes the fields change in the way needed for a wave.')
MC('Which is **not** true for electromagnetic waves?',['they transport energy','they transport momentum','they transport angular momentum','in vacuum they travel at speeds that depend on their frequency'],3,'In vacuum all of them, from radio to gamma, travel at the same speed c.')
MC('The electric and magnetic fields of an electromagnetic wave are',['in phase and perpendicular to each other','out of phase and not perpendicular','in phase and not perpendicular','out of phase and perpendicular'],0,'They rise and fall together, at right angles to each other.')
AN('Why are electromagnetic waves called non-mechanical waves?','Sound or water waves need particles of a medium to move. In electromagnetic waves only the electric and magnetic fields oscillate, and fields can exist in empty space. So they need no medium.')
R('Before you turn the page',[('Light of the Sun has E_0 = 1000 V m^{-1} on the Earth. Find B_0.','3.3 × 10^{-6} T'),
('A medium has n = 1.5 and μ_r = 1. Find ε_r.','2.25'),
('A laser pulse of 3 J is reflected by a mirror. What momentum does it give?','⟨2 × 3¦3 × 10^8⟩ = 2 × 10^{-8} kg m s^{-1}')])

P('One family, one speed, but very different sizes. The longest waves are as long as a town and the shortest are smaller than an atom.')
H('One family, seven brothers')
P('In a family, the grandfather walks slowly with long steps, and the child runs along with tiny quick steps, and they reach together. All electromagnetic waves travel at the same speed. Long wavelength goes with low frequency.')
s=''
bands=[('radio','#d9c8a8'),('micro-','#e6b98c'),('infra-','#e98b74'),('visible',''),('ultra-','#b79be0'),('X-rays','#93b4e6'),('gamma','#8fcfb0')];s2=['','waves','red','','violet','','rays']
for i,((n,c),m) in enumerate(zip(bands,s2)):
    x=4+21.4*i;s+=(rc(x,14,21.4,14,c,INK,.35) if c else rainbow(x,14,21.4,14,24,1,0))+tx(x+10.7,20.4 if m else 22.4,n,z=3.5)+(tx(x+10.7,25.6,m,z=3.5) if m else '')
s+=ar(12,8,148,8,RED,.6)+tx(80,5.5,'frequency and energy increase',RED,z=3.8)+ar(148,34,12,34,BLU,.6)+tx(80,39.5,'wavelength increases',BLU,z=3.8)
s+=''.join(tx(4+21.4*i,33 if 0 else 45.5,t,z=3.3) for i,t in((1,'10^{9} Hz'),(2,'10^{11}'),(3,'4×10^{14}'),(4,'8×10^{14}'),(5,'10^{17}'),(6,'10^{19}')))
FIG(s,158,49,'Draw this: the electromagnetic spectrum')
P('The **electromagnetic spectrum** is an orderly arrangement of electromagnetic waves according to their wavelength or frequency.',True)
TAB([['Wave and frequency','Born from','Work it does'],['**Radio waves**: a few Hz to 10^9 Hz','accelerated charges in conducting wires','radio, television, mobile phone. They reflect and bend (diffract)'],['**Microwaves**: 10^9 to 10^{11} Hz','special tubes: klystron, magnetron, Gunn diode','radar for aircraft and speed of vehicles, microwave oven, talking through satellites'],['**Infrared**: 10^{11} to 4 × 10^{14} Hz','hot bodies; rotation and vibration of molecules','satellite solar cells, drying fruits, green houses, relief of muscle pain, TV remote, seeing through fog, night photography'],['**Visible light**: 4 × 10^{14} to 8 × 10^{14} Hz','glowing bodies; excited atoms in gases','seeing; studying molecules and outer electrons'],['**Ultraviolet**: 8 × 10^{14} to 10^{17} Hz','the Sun, arcs, ionised gases','killing germs on surgical tools, burglar alarms, finding invisible writing and finger prints'],['**X-rays**: 10^{17} to 10^{19} Hz','sudden stopping of fast electrons at a heavy target; inner electrons of atoms','finding fractures, stones and diseased organs; checking faults in metals; crystal structure'],['**Gamma rays**: 10^{18} Hz and above','radioactive nuclei, decay of some particles','treating cancer, killing germs in food, knowing the nucleus']])
P('**Take care.** Ultraviolet, X-rays and gamma rays can harm living cells. The **ozone layer** absorbs most of the ultraviolet rays of the Sun for us. Penetrating power grows from ultraviolet to X-rays to gamma rays.')
E('The magnetron of a microwave oven sends out waves of 2450 MHz. What magnetic field makes electrons go round in circles at this frequency? (m = 9.11 × 10^{-31} kg)','f = 2450 × 10^6 Hz','ω = 2πf,   B = ⟨mω¦q⟩',['ω = 2 × 3.14 × 2450 × 10^6 = 1.54 × 10^{10} rad s^{-1}','B = ⟨9.11 × 10^{-31} × 1.54 × 10^{10}¦1.6 × 10^{-19}⟩'],'0.0877 T. An ordinary permanent magnet can give it. Water molecules absorb these waves strongly, so food becomes hot','Inside your kitchen')
MC('Which waves are used to see objects through fog?',['microwaves','gamma rays','X-rays','infrared'],3,'Infrared has a longer wavelength than visible light, so tiny drops of fog scatter it much less.')
MC('Which of these is an electromagnetic wave?',['α-rays','β-rays','γ-rays','all of them'],2,'α-rays are helium nuclei and β-rays are electrons. Both are particles with charge. Only γ-rays are waves of this family.')
Q('Try it yourself',[('How can you measure the speed of light with a microwave oven and a chapati?','Take out the turning plate and heat a chapati for a few seconds. Some spots burn first. The distance between two neighbouring burnt spots is **half** the wavelength. If it is 6 cm, λ = 0.12 m. The label says 2450 MHz. So c = fλ = 2450 × 10^6 × 0.12 = 2.94 × 10^8 m s^{-1}!')])
R('Can you do these?',[('Arrange by frequency, lowest first: X-rays, red light, microwaves, ultraviolet.','microwaves, red light, ultraviolet, X-rays'),
('Find the frequency of green light of wavelength 550 nm.','5.45 × 10^{14} Hz'),
('Which ray is used (a) in a TV remote, (b) to clean drinking water, (c) in radar?','infrared; ultraviolet; microwaves')])

P('Light carries one more gift. It carries the **signature** of whatever made it or touched it. By reading that signature, we know what the Sun is made of, without ever going there.')
H('Reading the signature of light')
P('Heat an iron rod: it glows dull red, then orange, then nearly white. The hotter it is, the more light it gives, and the bluer the light. Such a curve depends only on the **temperature**.')
def bb(T,x0,y0,w,h,mx):
    pts=[]
    for i in range(3,121):
        l=2.4*i/120
        v=(1/l**5)/(exp(14.388/(l*T/1000))-1)
        pts.append((x0+w*l/2.4,y0-h*v/mx))
    return 'M'+' L'.join(f'{a:.1f},{b:.1f}' for a,b in pts)
pk=max((1/(l/100)**5)/(exp(14.388/(l/100*6))-1) for l in range(10,240))
s=ln(16+110*.39/2.4,46,16+110*.39/2.4,6,INK,.2)+rainbow(16+110*.39/2.4,6,110*(.75-.39)/2.4,40,24,0,1,0).replace('<rect','<rect opacity=".45"')+ar(16,46,134,46,INK,.4)+ar(16,46,16,2,INK,.4)+pt(bb(6000,16,46,110,40,pk),RED,.8)+pt(bb(4500,16,46,110,40,pk),ORG,.7)+pt(bb(3500,16,46,110,40,pk),BLU,.7)+tx(52,12,'6000 K (surface of the Sun)',RED,'start',3.6)+tx(62,30,'4500 K',ORG,'start',3.6)+tx(84,40.6,'3500 K',BLU,'start',3.6)+tx(140,47.5,'wavelength',a='middle',z=3.6)+tx(12,1,'intensity',z=3.6,a='middle')+tx(23,51,'ultraviolet',z=3.2)+tx(90,51,'infrared',z=3.2)
FIG(s,160,54,'Hotter body: more light, and the peak moves towards blue')
P('Pass white light through a prism and it opens into its colours. This splitting is **dispersion**, and the pattern of colours on the screen is a **spectrum**. There are two kinds.')
L(['**Emission spectrum:** the spectrum of light coming directly from a source that glows by itself. Every source has its own.','**Absorption spectrum:** the spectrum obtained when light is passed through a medium or an absorbing substance. It is the signature of the **absorbing** substance.'])
lines=[.12,.2,.3,.45,.72]
s=rainbow(56,4,92,9)+tx(28,10,'continuous emission',z=3.7)
s+=rc(56,18,92,9,'#16161f',INK,.35)+''.join(rc(56+92*t,18,1.2,9,c,c,.1) for t,c in zip(lines,('#7a3ac8','#3a5ae0','#2aa0e8','#36c060','#ff9a30')))+tx(28,24,'line emission',z=3.7)
s+=rc(56,32,92,9,'#16161f',INK,.35)
for a in(.08,.32,.56,.78):
    for k in range(9):s+=rc(56+92*(a+.014*k),32,.75,9,['#6a4ad0','#2a94e0','#8ac23a','#e88a2a'][[.08,.32,.56,.78].index(a)],'none',0).replace('<rect',f'<rect opacity="{1-.1*k:.1f}"')
s+=tx(28,38,'band emission',z=3.7)+rainbow(56,46,92,9)+''.join(rc(56+92*t,46,1.2,9,'#16161f','#16161f',.1) for t in lines)+tx(28,52,'line absorption',z=3.7)
FIG(s,158,58,'Draw this: line absorption is dark exactly where line emission is bright')
TAB([['Type','Emission','Absorption'],['**Continuous**','all colours from violet to red, without a gap. From a filament lamp, carbon arc, glowing solids','white light through **blue glass**: all colours except blue are absorbed'],['**Line**','sharp bright lines of definite wavelengths, from **excited atoms** of a hot gas. Each element has its own lines. Hydrogen, helium','light of a lamp through a cold gas: dark lines. Carbon arc light through **sodium vapour**: two dark lines in the yellow'],['**Band**','many lines packed so close that they look like bands, sharp at one end and fading at the other. From **excited molecules**. Ammonia gas in a discharge tube','dark bands on a bright background: white light through **iodine vapour**, diluted blood or chlorophyll']])
T('The dark lines of the Sun')
s=rainbow(10,6,138,16)+''.join(rc(10+138*(w-380)/(760-380)-.35,6,.8,16,'#101018','#101018',.1)+tx(10+138*(w-380)/(760-380),3.6,n,z=3.6) for w,n in((393.4,'K'),(397+3.4,'H'),(430.8,'G'),(486.1,'F'),(527,'E'),(589.3,'D'),(656.3,'C'),(686.7,'B'),(757,'A')))+''.join(ln(10+138*(w-380)/380,22,10+138*(w-380)/380,24,INK,.3)+tx(10+138*(w-380)/380,28.4,str(w*10),z=3.3) for w in(400,450,500,550,600,650,700,750))+tx(79,34,'wavelength in Å',z=3.6)
FIG(s,158,37,'The solar spectrum with its Fraunhofer lines')
L(['When the spectrum of the Sun is examined closely, it has a large number of dark lines. It is a line **absorption** spectrum. These dark lines are the **Fraunhofer lines**.','The hot inner part of the Sun gives a continuous spectrum. The cooler gases of its atmosphere absorb their own colours.','Compare the dark lines with the absorption lines of known elements, and you know which **elements are in the Sun’s atmosphere**.','Helium was found in the Sun in this way, before it was found on the Earth!'])
MC('Fraunhofer lines are an example of',['line emission spectrum','line absorption spectrum','band emission spectrum','band absorption spectrum'],1,'They are dark lines on a bright background, so they are absorption lines. They are thin lines, not bands, because atoms and not molecules make them.')
R('Your turn',[('A spectrum has bright sharp lines on a dark background. What kind of source is it?','A hot gas of single atoms'),
('A gas gives a yellow bright line when hot. What happens when white light is passed through the same gas when it is cooler?','A dark line appears at the same place in the yellow'),
('Which star is hotter, a red one or a blue one?','The blue one')])

H('Mind the step! Places where good students slip')
L(['**Displacement current** needs a **changing** field, not just a strong one.','**Steady speed** does not make a wave. Acceleration does.','**E and B are in phase**, though at right angles in space.','**Direction of travel** is \\v{E} × \\v{B}, not \\v{B} × \\v{E}.','**E_0 is big and B_0 is tiny**: E_0 = cB_0.','**In a medium** the frequency stays the same. The speed and the wavelength become smaller.','**Absorbed** gives ⟨U¦c⟩; **reflected** gives ⟨2U¦c⟩.','**α and β rays** are particles, not electromagnetic waves.','**Line** spectra come from atoms, **band** spectra from molecules.','**Fraunhofer lines** are absorption, not emission.'])
H('Four locks to open')
P('For the first two, choose: (a) both lines are true and the second explains the first; (b) both are true but the second does not explain the first; (c) the first is true, the second is false; (d) the first is false, the second is true.')
R('Take your time',[('**Assertion:** Electromagnetic waves can travel through vacuum.  **Reason:** They are made of oscillating electric and magnetic fields and not of moving particles.','(a)'),
('**Assertion:** A beam of X-rays is bent by a strong magnetic field.  **Reason:** X-rays are produced by fast electrons.','(d). X-rays have no charge, so they do not bend.'),
('A wave of 3 GHz enters a liquid with μ_r = 1 and ε_r = 4. Find its speed, frequency and wavelength there.','1.5 × 10^8 m s^{-1}, 3 GHz, 5 cm'),
('A plane wave has B = 2 × 10^{-7} sin (500x + 1.5 × 10^{11}t) \\h{j} T. Find its direction of travel, E_0 and frequency.','Along −x; E_0 = 60 V m^{-1}; f = 2.39 × 10^{10} Hz')])
H('Take your pencil and underline these')
P('A star (★) marks a likely long answer. Learn it with its diagram.')
L(['Displacement current; ★ Maxwell’s correction to Ampère’s law; ★ its importance','★ Maxwell’s four equations in integral form','★ Hertz’s experiment','★ Properties of electromagnetic waves; ★ their sources','c = ⟨E_0¦B_0⟩ = ⟨1¦√{μ_0ε_0}⟩ and n = √{μ_rε_r}','★ Notes on radio waves, microwaves, visible light and X-rays; two uses each of infrared, microwaves and ultraviolet','★ Types of emission spectrum; ★ types of absorption spectrum','Fraunhofer lines and their use'])
