from lib import *
from math import *
add('title',mm('Atoms and nuclei, faster'),True)
add('subt',mm('13.6, 0.53, 931 and the power of one half'),True)
P('This lesson is a gift: few formulas and sure marks. Know how each quantity depends on **n** and **Z**, and count half-lives on your fingers. Each quick route has its reason and its limit.')
H('Everything on one page')
TAB([['Quantity','Goes as','Hydrogen, n = 1'],['radius','⟨n^2¦Z⟩','0.53 Å'],['speed','⟨Z¦n⟩','⟨c¦137⟩'],['energy','⟨Z^2¦n^2⟩','−13.6 eV'],['time of one round','⟨n^3¦Z^2⟩','1.5 × 10^{-16} s'],['current in the orbit','⟨Z^2¦n^3⟩','1 mA'],['field at the nucleus','⟨Z^3¦n^5⟩','12.5 T'],['angular momentum','n','⟨h¦2π⟩'],['nuclear radius','A^{⟨1¦3⟩}','1.2 fm'],['closest approach','⟨Z¦E_k⟩','⟨1.44 z Z¦E(MeV)⟩ fm'],['BE','Δm × 931 MeV','—'],['left after n half-lives','(⟨1¦2⟩)^n','—']])

H('The staircase in your head')
L(['Levels: −13.6, −3.4, −1.51, −0.85, −0.54. **Gaps:** 10.2, 12.09, 12.75; 1.89, 2.55; 0.66.','KE : U : E = 1 : −2 : −1. If the zero of U is shifted, KE and the gaps do not change.','**Lines from level n** (many atoms): ⟨n(n − 1)¦2⟩. For a **single** atom the greatest number is n − 1.','**Shortest λ of a series** (limit): ⟨n^2¦RZ^2⟩ = 912 Å × ⟨n^2¦Z^2⟩. **Longest λ** (first line): ⟨n^2(n + 1)^2¦(2n + 1)RZ^2⟩.','**He^+ trick:** the jump 2n_1 → 2n_2 in He^+ has the same wavelength as n_1 → n_2 in H.','**Recoil:** the atom jumps back with speed ⟨E¦Mc⟩.'])
E('Find the ratio of the longest to the shortest wavelength of the Balmer series.','','⟨1¦λ⟩ = R(⟨1¦4⟩ − ⟨1¦m^2⟩)','longest m = 3: ⟨36¦5R⟩;   shortest m = ∞: ⟨4¦R⟩','9 : 5')
E('An electron of 12.5 eV strikes hydrogen in the ground state. Which lines can be seen afterwards?','12.09 < 12.5 < 12.75','the atom can reach n = 3 at the most','3 → 1, 2 → 1 and 3 → 2','3 lines: two Lyman, one Balmer')
P('**Collisions.** For a photon the energy must match exactly. For an electron any extra stays as its kinetic energy. When two equal atoms collide, only **half** of the kinetic energy can be used (the centre of mass keeps moving).')
R('Quick round',[('The energy needed to take the electron of Li^{++} from n = 1 to n = 3?','122.4 × ⟨8¦9⟩ = 108.8 eV'),
('KE of the electron in a level is 1.51 eV. Which level? What is U?','n = 3, −3.02 eV'),
('Atoms give 10 lines. The highest level is?','n = 5'),
('Speed of the electron in the 2nd orbit of He^+?','same as in H, n = 1: 2.19 × 10^6 m s^{-1}'),
('Series limit of Lyman is 912 Å. Series limit of Paschen?','9 × 912 = 8208 Å')])

H('Mass and energy without tears')
L(['**Q from binding energies:** Q = (total BE after) − (total BE before). **Q from masses:** (mass before) − (mass after). The signs are opposite, so be careful.','**β^− with atomic masses:** Q = (M_X − M_Y)c^2. **β^+:** Q = (M_X − M_Y − 2m_e)c^2, so it needs more than 1.02 MeV.','**Alpha energy:** KE_α = Q ⟨A − 4¦A⟩, because the momenta are equal and KE ∝ ⟨1¦m⟩.','**A nucleus at rest splits into two:** speeds, and kinetic energies, are in the inverse ratio of the masses.'])
E('BE per nucleon: A = 240 has 7.6 MeV, A = 120 has 8.5 MeV. Find the energy when the first splits into two of the second.','','Q = total BE after − before','2 × 120 × 8.5 − 240 × 7.6 = 240 × 0.9','216 MeV')
R('Quick round',[('Q = 5.5 MeV for the alpha decay of A = 220. KE of the alpha?','5.5 × ⟨216¦220⟩ = 5.4 MeV'),
('BE per nucleon: ^{2}H 1.1, ^{4}He 7.0 MeV. Energy when two ^{2}H join?','28 − 4.4 = 23.6 MeV'),
('A nucleus breaks into two with speeds 2 : 1. Ratio of their radii?','masses 1 : 2, radii 1 : 2^{⟨1¦3⟩}'),
('^{238}_{92}U → ^{206}_{82}Pb. Numbers of α and β^−?','α = ⟨32¦4⟩ = 8; β = 82 − (92 − 16) = 6')])

H('Half-lives on your fingers')
L(['Left: ⟨1¦2⟩, ⟨1¦4⟩, ⟨1¦8⟩, ⟨1¦16⟩ …   Decayed: ⟨1¦2⟩, ⟨3¦4⟩, ⟨7¦8⟩, ⟨15¦16⟩ …','After one **mean life** 37% is left. T = 0.693τ.','N, activity and mass of the parent all fall in the same way.','**Two ways to decay together:** λ = λ_1 + λ_2, so ⟨1¦T⟩ = ⟨1¦T_1⟩ + ⟨1¦T_2⟩.','**Chain A → B → C:** B is largest when λ_AN_A = λ_BN_B. After a long time (steady state) the activities are equal.','**Parent : daughter = 1 : k** (stable daughter) means N_0 = 1 + k, so 2^n = 1 + k.'])
E('In a rock the ratio of a parent (T = 10^9 years) to its stable daughter is 1 : 7. Find the age.','2^n = 1 + 7','n = 3','3 × 10^9','3 × 10^9 years')
E('Two samples have equal activity now. Their half-lives are 10 h and 20 h. Compare their activities after 40 h.','n = 4 and 2','(⟨1¦2⟩)^4 : (⟨1¦2⟩)^2','⟨1¦16⟩ : ⟨1¦4⟩','1 : 4')
R('Quick round',[('Counts fall from 800 to 100 per minute in 9 min. T?','3 min'),
('99% has decayed. How many half-lives?','2^n = 100: 6.64'),
('λ_1 = 5λ, λ_2 = λ, equal N_0. When is ⟨N_1¦N_2⟩ = ⟨1¦e^2⟩?','4λt = 2: t = ⟨1¦2λ⟩'),
('20% decays in 10 h. What part decays in 20 h?','1 − 0.8^2 = 36%')])

H('Traps that catch even good students')
TAB([['It is easy to think','But in truth'],['total energy of the electron is positive','it is negative while the electron is bound'],['second excited state is n = 2','n = 3'],['the electron in β decay was in the nucleus','it is made at that moment'],['a nucleus weighs the sum of its nucleons','less, by the mass defect'],['big nuclei are denser','all have nearly the same density'],['more binding energy means less stable','more **per nucleon** means more stable'],['after two half-lives everything is gone','a quarter is left'],['heating speeds up radioactivity','temperature and pressure do not matter'],['γ emission changes the element','A and Z stay the same'],['a moderator absorbs neutrons','it slows them; the control rods absorb']])

H('Now race the clock')
P('The first ten should take about a minute each. The later ones need two ideas together. Try every one before you look.')
R('Warm up',[('The radius of the 3rd orbit of Li^{++} is  (a) 0.53  (b) 1.59  (c) 4.77  (d) 0.18  Å','(b). ⟨9¦3⟩ × 0.53'),
('Photon for n = 4 → 2 in hydrogen has  (a) 2.55  (b) 1.89  (c) 12.75  (d) 0.66  eV','(a)'),
('A nucleus ^{27}_{13}Al has how many neutrons?  (a) 13  (b) 14  (c) 27  (d) 40','(b)'),
('Radii of nuclei with A = 8 and 64 are as  (a) 1 : 8  (b) 1 : 4  (c) 1 : 2  (d) 1 : 1','(c)'),
('After 3 half-lives the decayed part is  (a) ⟨1¦8⟩  (b) ⟨3¦8⟩  (c) ⟨7¦8⟩  (d) ⟨1¦3⟩','(c)'),
('In β^− decay the ratio ⟨N¦Z⟩  (a) rises  (b) falls  (c) is the same  (d) is doubled','(b)'),
('The unit 1 u equals  (a) 931 eV  (b) 931 keV  (c) 931 MeV  (d) 931 J','(c)'),
('Isotones have the same number of  (a) protons  (b) neutrons  (c) nucleons  (d) electrons','(b)'),
('The best moderator among these is  (a) lead  (b) cadmium  (c) heavy water  (d) uranium','(c)'),
('Mean life is 100 s. The half-life is  (a) 144  (b) 100  (c) 69.3  (d) 50  s','(c)')])
R('A little steeper',[('The first line of the Lyman series of H is λ. Find the first Lyman line of He^+.','⟨λ¦4⟩'),
('An electron in H goes from n = 1 to n = 2. By how many times does the time of one round change?','8'),
('How much energy is needed to remove both electrons of helium? (first ionisation 24.6 eV)','24.6 + 54.4 = 79 eV'),
('A 10 MeV alpha particle and a 5 MeV proton are aimed at the same nucleus. Ratio of closest approach?','⟨2¦10⟩ : ⟨1¦5⟩ = 1 : 1'),
('^{4}_{2}He + ^{9}_{4}Be → ^{12}_{6}C + X. What is X?','a neutron'),
('Activity is 8 mCi now and 1 mCi after 15 days. What was it 5 days ago?','T = 5 days: 16 mCi'),
('1 μg of a substance (A = 200) has T = 1 day. Find its activity.','N = 3 × 10^{15}; ⟨0.693 × 3 × 10^{15}¦86 400⟩ = 2.4 × 10^{10} Bq'),
('Energy from 1 g of ^{235}U is 8.2 × 10^{10} J. How long can it run a 1 MW plant with full efficiency?','8.2 × 10^4 s: 23 hours')])
R('For the brave',[('A hydrogen atom in n = 2 at rest emits a photon. Find its recoil speed. (mass 1.67 × 10^{-27} kg)','⟨10.2 × 1.6 × 10^{-19}¦1.67 × 10^{-27} × 3 × 10^8⟩ = 3.3 m s^{-1}'),
('Nuclei are produced at a steady rate α and decay with λ. How many are there after a time t, starting from none?','⟨α¦λ⟩ (1 − e^{−λt})'),
('For U = ⟨1¦2⟩kr^2 with Bohr’s rule, how do r and E depend on n?','mv^2 = kr^2, mvr = nħ: r ∝ √{n}, E = nħω'),
('In positronium an electron and a positron go round each other. Find its ground state energy.','Reduced mass ⟨m¦2⟩: −6.8 eV'),
('**Assertion:** Fast neutrons are not useful to run a uranium-235 reactor. **Reason:** The chance of fission by a slow neutron is much larger. (Both true and explained / both true, not explained / only one true?)','Both are true and the reason explains it.')])
