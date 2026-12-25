from lib import *
from math import *
add('title',mm('Photons and matter waves, faster'),True)
add('subt',mm('Two magic numbers: 12 400 and 12.27'),True)
P('Almost every question here is a one-line energy account or a ratio. Work in **eV and Å**, and leave joules for the end. Each quick route has its reason and its limit.')
H('Everything on one page')
TAB([['Quantity','Relation','Quick form'],['photon energy','hν = ⟨hc¦λ⟩','⟨12 400¦λ(Å)⟩ eV'],['photon momentum','⟨h¦λ⟩ = ⟨E¦c⟩','—'],['photons per second','⟨Pλ¦hc⟩','5 × 10^{24} Pλ (SI)'],['photoelectric','K_{max} = hν − φ = eV_0','eV: V_0 = E − φ'],['threshold','λ_0 = ⟨hc¦φ⟩','⟨12 400¦φ(eV)⟩ Å'],['electron wave','⟨h¦√{2meV}⟩','⟨12.27¦√{V}⟩ Å'],['proton wave','','⟨0.286¦√{V}⟩ Å'],['alpha wave','','⟨0.101¦√{V}⟩ Å'],['thermal particle','⟨h¦√{3mkT}⟩','neutron at 300 K: 1.45 Å'],['X-ray limit','⟨hc¦eV⟩','⟨12 400¦V⟩ Å'],['K_α line','√{ν} ∝ (Z − 1)','Moseley']])

H('The energy account')
P('Money in = tax + pocket money. Photon = work function + K_{max}. For two lights on one metal, subtract the two accounts and φ goes away:',True)
BOX('e(V_1 − V_2) = hc ( ⟨1¦λ_1⟩ − ⟨1¦λ_2⟩ )')
P('**Doubling the frequency.** If hν gives K, then 2hν gives 2K + φ, which is **more than double**. The speed becomes more than √{2} times. This little fact answers many questions.')
P('**Graphs.** K_{max} against ν: slope h, cuts −φ and ν_0. V_0 against ν: slope ⟨h¦e⟩ = 4.14 × 10^{-15} V s. V_0 against ⟨1¦λ⟩: slope ⟨hc¦e⟩ = 12 400 V Å. Photocurrent against voltage: height tells intensity, the cut tells frequency.')
E('Light of 4000 Å gives a stopping potential of 1.0 V on a metal. What will it be with 3100 Å?','E_1 = 3.1 eV, E_2 = 4.0 eV','V_2 = V_1 + (E_2 − E_1)','1.0 + 0.9','1.9 V')
E('The electrons from a metal have maximum speeds in the ratio 2 : 1 for photons of 6 eV and 3 eV. Find the work function.','K_1 : K_2 = 4 : 1','6 − φ = 4 (3 − φ)','3φ = 6','2 eV')
L(['**A point source** at distance r: intensity and photocurrent ∝ ⟨1¦r^2⟩; V_0 does not change.','**Quantum efficiency** = electrons per second ÷ photons per second = ⟨I¦e⟩ ÷ ⟨P¦E⟩.','**In a magnetic field** r = ⟨√{2mK_{max}}¦eB⟩.','**Free electron:** it can never fully absorb a photon. Energy and momentum cannot both be conserved.'])
R('Quick round',[('hν = 3φ gives speed v. What speed does hν = 9φ give?','K: 2φ and 8φ, so 2v'),
('A lamp 0.5 m from a photocell gives 16 μA. At 1 m the current is? V_0?','4 μA; V_0 same'),
('λ_0 = 5000 Å. Light of 2500 Å falls. K_{max}?','4.96 − 2.48 = 2.48 eV'),
('Slope of V_0 against ν is 4.14 × 10^{-15} V s. Find h.','6.62 × 10^{-34} J s')])

H('Push of light')
D('Momentum becomes pressure',[('Each photon carries p = ⟨E¦c⟩. If a surface absorbs power P, the push is:','F = ⟨P¦c⟩'),('If it reflects perfectly, the change is double:','F = ⟨2P¦c⟩')])
P('**An atom that throws out a photon** jumps back with speed v = ⟨h¦λM⟩ and energy ⟨p^2¦2M⟩.')
R('Quick round',[('A 6 W laser falls on a mirror. Find the force.','4 × 10^{-8} N'),
('How many photons of 660 nm in each second push a black plate with 10^{-9} N? (h = 6.6 × 10^{-34})','each p = 10^{-27}: 10^{18}')])

H('De Broglie by ratios')
TAB([['What is the same','λ goes as','electron : proton : alpha'],['speed','⟨1¦m⟩','biggest for the electron'],['momentum','—','all equal'],['kinetic energy','⟨1¦√{m}⟩','p : α = 2 : 1'],['voltage','⟨1¦√{mq}⟩','p : d : α = 2√{2} : 2 : 1'],['temperature','⟨1¦√{m}⟩','like kinetic energy']])
L(['K becomes n times: λ becomes ⟨1¦√{n}⟩. A **small** rise of x% in K lowers λ by ⟨x¦2⟩%. (Only for small x.)','**Electron and photon of the same energy:** ⟨λ_{photon}¦λ_e⟩ = c √{⟨2m¦E⟩}, much more than 1.','**Electron and photon of the same wavelength:** same momentum; the photon has far more energy than the electron’s kinetic energy: ⟨E_{ph}¦K⟩ = ⟨2c¦v⟩.','**In Bohr’s orbit** 2πr = nλ: a whole number of waves fits.','**In a field:** a charge released in \\v{E} gains speed at a steady rate, so λ falls as ⟨1¦t⟩. In \\v{B} alone λ does not change.'])
E('An electron and a proton are accelerated from rest through the same potential. The mass ratio is 1836. Find the ratio of their de Broglie wavelengths.','','λ ∝ ⟨1¦√{m}⟩ for the same q and V','√{1836}','43 : 1')
R('Quick round',[('An electron’s kinetic energy rises from 100 eV to 400 eV. Its λ changes from 1.23 Å to?','0.61 Å'),
('λ of an electron is increased by 1%. By how much does K change?','falls by 2%'),
('Electrons with λ = 1 Å need what voltage?','(12.27)^2 = 150 V'),
('Find the ratio of λ for a proton and an alpha particle of the same speed.','4 : 1')])

H('X-rays at a glance')
L(['λ_0 = ⟨12 400¦V⟩ Å. If V rises by 1%, λ_0 falls by 1%.','**Filament current** up: more electrons, more intensity. **Voltage** up: harder rays, smaller λ_0. **Target** changed: K lines move, λ_0 stays.','**Moseley:** √{ν} = a(Z − b), with b = 1 for K_α. So ⟨λ_1¦λ_2⟩ = ( ⟨Z_2 − 1¦Z_1 − 1⟩ )^2, and hν(K_α) = 10.2 (Z − 1)^2 eV (nearly).','ν(K_β) = ν(K_α) + ν(L_α).'])
R('Quick round',[('The tube voltage changes from 40 kV to 20 kV. λ_0 becomes?','double, 0.62 Å'),
('K_α of element Z = 41 is λ. For Z = 21?','4λ'),
('Which is hotter work: 30 kV, 20 mA or 60 kV, 5 mA?','600 W against 300 W: the first')])

H('Traps that catch even good students')
TAB([['It is easy to think','But in truth'],['double the frequency, double K_{max}','more than double'],['every photon frees an electron','only a small part does'],['all photoelectrons have K_{max}','from 0 up to K_{max}'],['a photon has rest mass','it has momentum, but no rest mass'],['threshold wavelength is the shortest','it is the **longest** that works'],['a brighter source raises V_0','V_0 depends only on ν and the metal'],['λ = 12.27/√V works for a proton','only for electrons'],['more filament current gives harder X-rays','more X-rays, not harder'],['same λ means same energy','same **momentum**']])

H('Now race the clock')
P('The first ten should take about a minute each. The later ones need two ideas together. Try every one before you look.')
R('Warm up',[('Photons of 6200 Å have the energy  (a) 1  (b) 2  (c) 3  (d) 4  eV','(b)'),
('The work function is 4 eV. The threshold wavelength is  (a) 2000  (b) 3100  (c) 4000  (d) 6200  Å','(b)'),
('The slope of the K_{max}–ν line depends on  (a) the metal  (b) the intensity  (c) nothing: it is h  (d) V_0','(c)'),
('λ of an electron accelerated by 1.5 kV is about  (a) 0.32  (b) 3.2  (c) 12.3  (d) 1.5  Å','(a)'),
('A photocell’s light is moved to twice the distance. The number of electrons becomes  (a) ½  (b) ¼  (c) 2  (d) same','(b)'),
('Davisson and Germer proved  (a) the photon  (b) electron waves  (c) X-rays  (d) the nucleus','(b)'),
('X-rays are  (a) fast electrons  (b) positive rays  (c) electromagnetic waves  (d) neutrons','(c)'),
('Momentum of a photon of energy E is  (a) Ec  (b) ⟨E¦c⟩  (c) ⟨E¦c^2⟩  (d) zero','(b)'),
('A tube at 62 kV gives λ_0 =  (a) 0.1  (b) 0.2  (c) 2  (d) 5  Å','(b)'),
('V_0 is 2 V for some light. The fastest electron has  (a) 2 J  (b) 2 eV  (c) 1 eV  (d) 4 eV','(b)')])
R('A little steeper',[('Light of 3000 Å and 6000 Å gives K_{max} in the ratio 4 : 1. Find φ.','4.13 − φ = 4(2.07 − φ): φ = 1.38 eV'),
('A 3 mW beam of 414 nm gives 1 μA of photocurrent. Find the quantum efficiency.','photons: 3 eV each, 6.25 × 10^{15}; electrons 6.25 × 10^{12}: 0.1%'),
('Find the voltage that gives a proton the same λ as an electron at 1836 V.','1 V'),
('A sphere of φ = 2 eV alone in space is lit by 5 eV photons. To what potential will it rise?','3 V, then no more electrons can leave'),
('Radius of the path of the fastest electrons is 1 cm in 2 × 10^{-4} T. Find K_{max}.','K = ⟨(eBr)^2¦2m⟩ = 0.35 eV'),
('The kinetic energy of a neutron is 0.025 eV. Find λ.','⟨0.286¦√{0.025}⟩ = 1.81 Å'),
('An electron and a photon each have λ = 1 Å. Compare their energies.','150 eV and 12 400 eV'),
('For what voltage does the cut-off wavelength of X-rays equal the de Broglie wavelength of electrons at 100 V?','1.227 Å: 10.1 kV')])
R('For the brave',[('A metal surface is lit by λ; V_0 = 3V. With 2λ, V_0 = V. Find λ_0.','⟨hc¦λ⟩ − φ = 3eV, ⟨hc¦2λ⟩ − φ = eV: φ = ⟨hc¦4λ⟩, λ_0 = 4λ'),
('An electron at rest is released in a field E. Find the rate of change of its λ at time t.','λ = ⟨h¦eEt⟩, so −⟨h¦eEt^2⟩'),
('Light has \\v{E} = E_0 (sin 5 × 10^{15} t + sin 8 × 10^{15} t). φ = 2 eV. Find K_{max}.','Use the higher ω: ⟨hω¦2πe⟩ = 5.27 eV; 3.27 eV'),
('Can a slow electron and a photon have the same wavelength **and** the same energy?','No. Same λ means same p. ⟨p^2¦2m⟩ = pc would need v = 2c.'),
('**Assertion:** The photoelectric effect shows that light has particles. **Reason:** Below the threshold frequency even very bright light frees no electron. (Both true and explained / both true, not explained / only one true?)','Both are true and the reason explains it.')])
