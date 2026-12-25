from lib import *
from math import *
add('title',mm('Modern Physics, faster'),True)
add('subt',mm('The physics hiding behind the new machines'),True)
P('NEET and JEE do not list this lesson by name. But the physics **behind** these machines is asked again and again: photons, energy levels, X-rays, half life, echoes, torque, escape speed. So this small book revises them through nano, robots, scans and black holes.')
H('Everything on one page')
TAB([['Idea','Relation','Where it is used'],['surface ÷ volume','cube ⟨6¦a⟩, sphere ⟨3¦r⟩','nano is active'],['electron in a box of length L','E_n = ⟨n^2h^2¦8mL^2⟩','small dot, big gap, bluer light'],['photon','E (eV) = ⟨1240¦λ (nm)⟩','LED, scan, laser'],['echo','d = ⟨vt¦2⟩','robot, ultrasound, radar'],['moving target','Δf ≈ ⟨2vf¦c⟩','blood flow, speed gun'],['X-ray in the body','I = I_0 e^{−μx}','bone and flesh'],['half thickness','x_{½} = ⟨0.693¦μ⟩','shielding'],['MRI','f = 42.6 MHz for each tesla','hydrogen nuclei'],['PET','e^+ + e^− → 2γ, each 0.51 MeV','back to back'],['wheel and motor','v = rω, P = τω','robot'],['black hole','R = ⟨2GM¦c^2⟩','R ∝ M'],['quarks','up +⟨2¦3⟩ e, down −⟨1¦3⟩ e','p = uud, n = udd']])

H('Nano by ratio')
P('**Surface ÷ volume ∝ ⟨1¦size⟩.** If the size becomes 1000 times smaller, each gram has 1000 times more surface. **Limit:** the shape must stay the same.')
D('Why a smaller dot shines bluer',[('An electron shut in a length L must fit half waves:  L = n ⟨λ¦2⟩. So its momentum is','p = ⟨h¦λ⟩ = ⟨nh¦2L⟩'),('Its energy:','E_n = ⟨p^2¦2m⟩ = ⟨n^2h^2¦8mL^2⟩'),('Smaller L gives larger gaps between levels, so photons of larger energy:','ΔE ∝ ⟨1¦L^2⟩')])
E('An electron is shut in a length of 1 nm. Find its lowest energy.','m = 9.1 × 10^{-31} kg, h = 6.63 × 10^{-34} J s','E_1 = ⟨h^2¦8mL^2⟩','⟨(6.63 × 10^{-34})^2¦8 × 9.1 × 10^{-31} × 10^{-18}⟩ = 6.0 × 10^{-20} J','0.38 eV. In a length of 1 cm it would be 10^{14} times less: that is why we never notice it')
R('Quick round',[('A sphere of radius r is broken into 1000 equal spheres. Total surface becomes?','10 times'),
('The box is made half as long. E_1 becomes?','4 times'),
('Which dot gives red light, 2 nm or 6 nm of the same material?','6 nm'),
('An STM works by electrons crossing a thin gap which they should not be able to cross. Name the effect.','Quantum tunnelling')])

H('Echoes, wheels and motors')
P('**Two rules for echoes:** divide by 2 for distance; the factor is 2 for the Doppler shift also, because the wave is shifted once on the way in and once on the way out. **Limit:** speed of the target much less than the speed of the wave.')
E('A 5 MHz ultrasound beam meets blood moving straight towards it at 0.3 m s^{-1}. The speed of sound is 1540 m s^{-1}. Find the shift.','','Δf = ⟨2vf¦c⟩','⟨2 × 0.3 × 5 × 10^6¦1540⟩','1950 Hz: a sound you can hear! That is the “whoosh” in the scan room')
E('A robot arm 0.8 m long holds 5 kg at its end, straight out. Neglect the weight of the arm. What torque must the shoulder motor give? What power, if the arm rises at 0.5 rad s^{-1} from there? (g = 10)','','τ = mgL,   P = τω','5 × 10 × 0.8;   40 × 0.5','40 N m and 20 W')
R('Quick round',[('Wheel radius 10 cm, 300 turns per minute. Speed?','0.1 × 31.4 = 3.14 m s^{-1}'),
('Small gear 10 teeth drives a big gear 40 teeth. Speed and torque of the big one?','⟨1¦4⟩ of the speed, 4 times the torque'),
('A robot arm folds to half its length with the same load. The torque becomes?','Half')])

H('Physics of the scan room')
L(['**Who uses what:** X-ray and CT: absorption (bone has more calcium, higher Z). Ultrasound: reflection at boundaries. MRI: nuclear spin and radio waves. PET: positrons. Endoscope: total internal reflection.','**X-ray tube:** the shortest wavelength is λ (nm) = ⟨1.24¦V (kV)⟩.','**PET:** positron and electron at rest vanish together. Two photons must fly out in opposite directions, or momentum would not be conserved.'])
E('A layer of tissue lets ⟨1¦2⟩ of the X-rays pass through every 4 cm. How much passes through 12 cm?','12 cm = 3 half thicknesses','I = I_0 ( ⟨1¦2⟩ )^n','( ⟨1¦2⟩ )^3','⟨1¦8⟩ = 12.5%')
E('Find the frequency of the radio waves in a 1.5 T MRI machine and their photon energy.','42.6 MHz for each tesla','f = 42.6 × 1.5;   E = hf','E = ⟨6.63 × 10^{-34} × 63.9 × 10^6¦1.6 × 10^{-19}⟩ eV','63.9 MHz; 2.6 × 10^{-7} eV. Far too small to harm a molecule')
R('Quick round',[('An X-ray tube works at 62 kV. Shortest wavelength?','0.02 nm'),
('Wavelength of a 0.51 MeV photon?','⟨1240¦0.51 × 10^6⟩ = 2.4 × 10^{-3} nm'),
('An isotope for a scan has a half life of 6 hours. What part remains after one day?','⟨1¦16⟩')])

H('Quarks and black holes')
L(['Charge check: uud = ⟨2¦3⟩ + ⟨2¦3⟩ − ⟨1¦3⟩ = 1;  udd = ⟨2¦3⟩ − ⟨1¦3⟩ − ⟨1¦3⟩ = 0. In β^− decay one d changes to u.','**Radius of a black hole** R = ⟨2GM¦c^2⟩: 3 km for every solar mass. As R ∝ M, the mean density is ∝ ⟨1¦M^2⟩: giant black holes are **not** very dense on the average.','Gravitational waves and light both travel with speed c in vacuum. The first is made by accelerated mass, the second by accelerated charge.'])
R('Quick round',[('A black hole has 10 times the mass of the Sun. Radius?','30 km'),
('Its mass doubles. The mean density becomes?','⟨1¦4⟩'),
('What is the charge of the particle uuu?','+2e')])

H('Traps that catch even good students')
TAB([['It is easy to think','But in truth'],['nano gold looks like gold','it can look red or purple: size changes colour'],['bigger dot, bluer light','smaller dot, bluer light'],['MRI uses X-rays or radioactivity','radio waves and a magnet'],['ultrasound is an electromagnetic wave','it is a mechanical, longitudinal wave'],['one photon can come out in PET','two, for the sake of momentum'],['quarks have been seen alone','they are always found in groups'],['a black hole swallows everything far and near','far away, its pull is the same as that of any star of the same mass'],['electron is made of quarks','it is a fundamental particle']])

H('Now race the clock')
P('The first ten should take less than a minute each. Try every one before you look.')
R('Warm up',[('A nano solid has a particle size below  (a) 1 mm  (b) 1 μm  (c) 100 nm  (d) 1 pm','(c)'),
('Shape memory alloys are used in  (a) solar cells  (b) muscle wires  (c) lasers  (d) lenses','(b)'),
('An endoscope works on  (a) diffraction  (b) total internal reflection  (c) polarisation  (d) scattering','(b)'),
('Breaking a cube into 8 equal cubes makes the surface  (a) 2  (b) 4  (c) 6  (d) 8  times','(a)'),
('The neutron is  (a) uud  (b) udd  (c) uuu  (d) ddd','(b)'),
('Which is not ionising?  (a) γ rays  (b) X-rays  (c) ultrasound  (d) α rays','(c)'),
('Gravitational waves travel with speed  (a) of sound  (b) c  (c) more than c  (d) zero','(b)'),
('In MRI the nuclei used are mostly of  (a) carbon  (b) calcium  (c) hydrogen  (d) iron','(c)'),
('Particles which hold the quarks together:  (a) photons  (b) gluons  (c) electrons  (d) neutrinos','(b)'),
('Depositing atoms from vapour to grow a layer is  (a) top down  (b) bottom up  (c) milling  (d) cutting','(b)')])
R('A little steeper',[('A 40 nm gold sphere and a 4 nm one: ratio of surface to volume?','1 : 10'),
('A dot absorbs 620 nm light. The gap is 2 eV. If its extra gap energy due to confinement is 0.5 eV and the size is halved, what is the new gap?','1.5 + 4 × 0.5 = 3.5 eV'),
('An echo from the far wall of the heart comes 130 μs after the pulse (1540 m s^{-1}). Depth?','10 cm'),
('A radar gun of 10 GHz gets a shift of 2 kHz from a car. Speed of the car?','⟨2000 × 3 × 10^8¦2 × 10^{10}⟩ = 30 m s^{-1} = 108 km h^{-1}'),
('A laser of 1240 nm and 1 W: photons per second?','⟨1¦1.6 × 10^{-19}⟩ = 6.25 × 10^{18}'),
('How long is the wave of a 1.5 T MRI signal (63.9 MHz)?','4.7 m')])
R('For the brave',[('At what radius would the Sun (2 × 10^{30} kg) become a black hole, and what would be its mean density?','2.96 km; about 1.8 × 10^{19} kg m^{-3}'),
('The electron in a 1 nm box falls from n = 2 to n = 1. Which wavelength comes out?','ΔE = 3 × 0.38 = 1.13 eV, so 1100 nm (infrared)'),
('An alloy wire shortens by 5% while lifting 200 g. It is 40 cm long. What is the work done in one pull? (g = 10)','2 × 0.02 = 0.04 J'),
('**Assertion:** In PET two γ photons are emitted in opposite directions. **Reason:** Linear momentum is conserved. (Both true and explained / both true, not explained / only one true?)','Both are true and the reason explains it.')])
