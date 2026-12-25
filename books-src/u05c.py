from lib import *
from math import *
add('title',mm('Electromagnetic Waves, faster'),True)
add('subt',mm('Few formulas, sure marks'),True)
P('This lesson is small, but a question from it comes easily to those who keep three things in mind: **E = cB**, the **direction rule** and the **order of the spectrum**.')
H('Everything on one page')
TAB([['Quantity','Relation','Quick view'],['displacement current','ε_0 ⟨dΦ_E¦dt⟩ = C ⟨dV¦dt⟩','equals i_c in the wire'],['speed','⟨1¦√{μ_0ε_0}⟩ = ⟨E_0¦B_0⟩ = ⟨ω¦k⟩ = fλ','in a medium divide by n'],['refractive index','√{μ_rε_r}','most media: √{ε_r}'],['energy density','⟨1¦2⟩ε_0E_0^{2} = ⟨B_0^{2}¦2μ_0⟩','average; half electric, half magnetic'],['intensity','⟨1¦2⟩ε_0E_0^{2}c = ⟨P¦4πr^2⟩','E_0 ∝ ⟨1¦r⟩ for a small source'],['momentum','⟨U¦c⟩ absorbed, ⟨2U¦c⟩ reflected',''],['pressure','⟨I¦c⟩ absorbed, ⟨2I¦c⟩ reflected','']])
D('Why half and half',[('The average electric energy density is ⟨1¦4⟩ε_0E_0^{2}. The magnetic one is ⟨B_0^{2}¦4μ_0⟩. Put B_0 = ⟨E_0¦c⟩ and c^2 = ⟨1¦μ_0ε_0⟩:','⟨E_0^{2}¦4μ_0c^2⟩ = ⟨1¦4⟩ε_0E_0^{2}'),('They are equal. Total:','u = ⟨1¦2⟩ε_0E_0^{2}')])

H('Direction in two seconds')
P('Point the fingers of the right hand along \\v{E} and curl them towards \\v{B}. The thumb gives the direction of travel. In letters: \\h{i} → \\h{j} → \\h{k} → \\h{i}. Going forward in this ring gives +, going backward gives −.',True)
L(['From the equation: (kx − ωt) moves along **+x**; (kx + ωt) moves along **−x**.','The letter inside the bracket tells the direction of travel. \\v{E} and \\v{B} can never be along it.'])
E('\\v{E} = 60 sin (2 × 10^7 z + 6 × 10^{15} t) \\h{i} V m^{-1}. Find the direction of travel, the speed and \\v{B}.','plus sign: along −z','v = ⟨ω¦k⟩,   B_0 = ⟨E_0¦v⟩,   \\v{E} × \\v{B} along −\\h{k}',['v = ⟨6 × 10^{15}¦2 × 10^7⟩ = 3 × 10^8 m s^{-1},   B_0 = 2 × 10^{-7} T','\\h{i} × (−\\h{j}) = −\\h{k}, so \\v{B} is along −\\h{j}'],'\\v{B} = −2 × 10^{-7} sin (2 × 10^7 z + 6 × 10^{15} t) \\h{j} T')
E('A 100 W lamp turns 5% of its power into light. Find the intensity and E_0 at 2 m.','P = 5 W, r = 2 m','I = ⟨P¦4πr^2⟩,   E_0 = √{⟨2I¦ε_0c⟩}','I = ⟨5¦50.3⟩ = 0.1 W m^{-2},   E_0 = √{⟨0.2¦8.85 × 10^{-12} × 3 × 10^8⟩}','0.1 W m^{-2} and 8.7 V m^{-1}')
R('Quick round',[('ω = 6 × 10^{14} rad s^{-1} and k = 3 × 10^6 m^{-1}. Find the refractive index.','v = 2 × 10^8, n = 1.5'),
('The amplitude E_0 is doubled. The intensity becomes?','4 times'),
('A wave goes from vacuum to a medium with ε_r = 4, μ_r = 1. What happens to λ, f and v?','λ half, f same, v half'),
('Light of 18 W cm^{-2} falls normally on a perfectly absorbing 20 cm^2 for 30 minutes. Find the momentum given.','U = 18 × 20 × 1800 = 6.48 × 10^5 J; p = 2.16 × 10^{-3} kg m s^{-1}')])

H('The spectrum in one breath')
P('**R**aju **M**ade **I**dli, **V**ada, **U**pma with e**X**tra **G**hee: Radio, Microwave, Infrared, Visible, Ultraviolet, X-ray, Gamma. Frequency and energy go up; wavelength comes down.',True)
TAB([['Wave','Rough wavelength','Key word'],['radio','more than 0.3 m','antenna, LC circuit'],['microwave','0.3 m to 1 mm','radar, oven, satellite'],['infrared','1 mm to 700 nm','heat, remote, green house, fog'],['visible','700 nm to 400 nm','eye'],['ultraviolet','400 nm to 1 nm','ozone, germs, water purifier'],['X-ray','1 nm to 10^{-3} nm','bones, crystals, inner electrons'],['gamma','below 10^{-3} nm','nucleus, cancer']])
P('X-rays and gamma rays overlap in wavelength. They are named by their **birth place**: electrons for X-rays, nucleus for gamma rays.')
R('Quick round',[('A photon has 12 keV. Which part of the spectrum? (λ in nm = ⟨1240¦E in eV⟩)','0.1 nm: X-ray'),
('Which has the longer wavelength: the wave from the nucleus or from a klystron?','From the klystron (microwave)'),
('Which layer protects us from ultraviolet, and which waves keep the Earth warm?','Ozone; infrared')])

H('Traps that catch even good students')
TAB([['It is easy to think','But in truth'],['displacement current is a flow of charges','it is a changing electric field'],['the electric part carries more energy, as E_0 is much bigger','E_0 is c times B_0, but both carry **equal** energy'],['a charge moving steadily radiates','only an accelerated one does'],['E is at its top when B is zero','both are at the top together'],['speed depends on brightness or frequency','in vacuum it is always c'],['gamma rays can be bent by a magnet','no charge, no bending'],['refractive index changes the frequency','only the speed and wavelength']])

H('Now race the clock')
P('The first ten should take about a minute each. The later ones need two ideas together. Try every one before you look.')
R('Warm up',[('The ratio of E_0 to B_0 is  (a) c  (b) c^2  (c) ⟨1¦c⟩  (d) 1','(a)'),
('A wave has \\v{E} along \\h{j} and travels along \\h{k}. \\v{B} is along  (a) \\h{i}  (b) −\\h{i}  (c) \\h{j}  (d) \\h{k}','(b). \\h{j} × (−\\h{i}) = \\h{k}'),
('The waves used in RADAR are  (a) radio  (b) microwave  (c) infrared  (d) ultraviolet','(b)'),
('A capacitor of 2 μF has its voltage rising at 5 V s^{-1}. i_d is  (a) 10  (b) 2.5  (c) 0.4  (d) 5  μA','(a)'),
('Which has the smallest wavelength?  (a) red  (b) X-ray  (c) microwave  (d) ultraviolet','(b)'),
('Speed of light in a medium with ε_r = 2.25, μ_r = 4 is  (a) 1  (b) 2  (c) 3  (d) 0.5  × 10^8 m s^{-1}','(a). n = 3'),
('The share of energy in the magnetic field of a wave is  (a) 0  (b) ⟨1¦4⟩  (c) ⟨1¦2⟩  (d) 1','(c)'),
('Dark lines in sunlight are due to  (a) the core  (b) the Sun’s atmosphere  (c) our eyes  (d) the Moon','(b)'),
('Band spectra come from  (a) atoms  (b) molecules  (c) nuclei  (d) free electrons','(b)'),
('Gauss’s law for magnetism says  (a) no monopole  (b) no current  (c) no charge  (d) no field','(a)')])
R('A little steeper',[('E_0 = 48 V m^{-1}, f = 2 × 10^{10} Hz. Find B_0 and λ.','1.6 × 10^{-7} T and 1.5 cm'),
('Find the average energy density of this wave.','⟨1¦2⟩ × 8.85 × 10^{-12} × 48^2 = 1.02 × 10^{-8} J m^{-3}'),
('A point source gives E_0 = 10 V m^{-1} at 3 m. Find E_0 at 6 m.','5 V m^{-1}'),
('An LC circuit should send 300 m waves. C = 2.4 μF. Find L.','f = 10^6 Hz; L = ⟨1¦4π^2f^2C⟩ = 1.06 × 10^{-8} H'),
('A capacitor with round plates of radius R is being charged by I. Find B at a distance ⟨R¦2⟩ from the axis, between the plates.','Enclosed i_d = ⟨I¦4⟩, so B = ⟨μ_0(I¦4)¦2π(R¦2)⟩ = ⟨μ_0I¦4πR⟩'.replace('(I¦4)','I').replace('(R¦2)','2R') if 0 else 'Enclosed i_d = ⟨I¦4⟩, so B = ⟨μ_0I¦4πR⟩, half of its value at the edge'),
('A 1.5 mW laser beam falls on a mirror and is reflected. Find the force on it.','⟨2 × 1.5 × 10^{-3}¦3 × 10^8⟩ = 10^{-11} N')])
R('For the brave',[('Show that i_d = i_c for a capacitor on AC with V = V_0 sin ωt.','i_d = C ⟨dV¦dt⟩ = ωCV_0 cos ωt, the same as the current in the wire'),
('Light of intensity I falls on a surface that reflects 60% and absorbs the rest. Find the pressure.','⟨I¦c⟩ (0.4 + 2 × 0.6) = ⟨1.6I¦c⟩'),
('An electron moves at v beside a wave, at right angles to its B. Compare the electric and magnetic forces on it.','eE : evB = c : v. For v much less than c, the electric force wins'),
('**Assertion:** Microwaves are better than radio waves for sending a signal in one direction. **Reason:** Microwaves have a shorter wavelength and spread less. (Both true and explained / both true, not explained / only one true?)','Both are true and the reason explains it.')])
