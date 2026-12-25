from lib import *
from math import *
add('title',mm('Wave Optics, faster'),True)
add('subt',mm('Everything here is a path difference'),True)
P('Find the **path difference**. Divide it by λ. A whole number: bright. A half number: dark. That one habit solves double slits, films, gratings and glass plates. Each quick route has its reason and its limit.')
H('Everything on one page')
TAB([['Thing','Relation','Quick view'],['two waves','I_1 + I_2 + 2√{I_1I_2} cos φ','equal: 4I_0 cos^2 ⟨φ¦2⟩'],['double slit','β = ⟨λD¦d⟩','angular width ⟨λ¦d⟩, no D'],['film, reflected','bright: 2μd = (2n − 1)⟨λ¦2⟩','transmitted: opposite'],['plate on a slit','shift = ⟨(μ − 1)tD¦d⟩','⟨(μ − 1)t¦λ⟩ fringes'],['single slit','dark: a sin θ = nλ','central width ⟨2λD¦a⟩'],['grating','(a + b) sin θ = mλ','m_{max} = ⟨a + b¦λ⟩'],['Fresnel distance','⟨a^2¦2λ⟩','some books use ⟨a^2¦λ⟩'],['resolution','⟨1.22λ¦a⟩ | ⟨1.22λ¦2n sin β⟩','telescope | microscope'],['polaroids','I_0 cos^2 θ','first one: half'],['Brewster','tan i_p = n','r_p = 90° − i_p'],['microscope','⟨L¦f_o⟩ ⟨D¦f_e⟩','near point: 1 + ⟨D¦f_e⟩'],['telescope','⟨f_o¦f_e⟩','near point: ⟨f_o¦f_e⟩ (1 + ⟨f_e¦D⟩)']])

H('Intensity without square roots')
P('Always go through **amplitudes**. If I_1 : I_2 = p^2 : q^2, then a_1 : a_2 = p : q and I_{max} : I_{min} = (p + q)^2 : (p − q)^2.')
E('Two slits have widths in the ratio 9 : 4. Find I_{max} : I_{min}.','intensity is proportional to the slit width','a_1 : a_2 = 3 : 2','(3 + 2)^2 : (3 − 2)^2','25 : 1')
P('**Intensity at any point of the screen:** I = I_{max} cos^2 (⟨πy¦β⟩). At y = ⟨β¦4⟩ it is ⟨I_{max}¦2⟩; at ⟨β¦3⟩ it is ⟨I_{max}¦4⟩; at ⟨β¦6⟩ it is ⟨3I_{max}¦4⟩. **Limit:** equal slits only.')
P('**Coherent or not?** Coherent lights: add amplitudes. Incoherent lights: just add intensities. N equal coherent sources in phase give N^2I_0; incoherent, NI_0.')
R('Quick round',[('I_{max} : I_{min} = 49 : 9. Find the ratio of the intensities of the two sources.','a: ⟨7 + 3¦7 − 3⟩ = ⟨5¦2⟩, so 25 : 4'),
('Path difference is ⟨λ¦6⟩ for two equal waves of I_0. Find I.','φ = 60°: 3I_0'),
('Intensity is K where the path difference is λ. What is it where the path difference is ⟨λ¦4⟩?','⟨K¦2⟩')])

H('Moving the fringes')
D('A plate on one slit',[('A plate of thickness t and index μ adds (μ − 1)t of optical path. The centre moves until ⟨dy¦D⟩ makes up for it:','y = ⟨(μ − 1)tD¦d⟩ = ⟨(μ − 1)t¦λ⟩ β'),('It moves **towards** the covered slit. The fringe width does not change.','')])
L(['**Dipped in a liquid:** β becomes ⟨β¦n⟩.','**Angular fringe width** ⟨λ¦d⟩ does not depend on D.','**Two colours meet** at n_1λ_1 = n_2λ_2. Take the smallest whole numbers.','**How many fringes on a screen?** The path difference can never be more than d. Highest order = whole part of ⟨d¦λ⟩.','**White light:** at a point in front of one slit, ⟨d^2¦2D⟩ = (2n − 1)⟨λ¦2⟩ gives the missing colours, λ = ⟨d^2¦D⟩, ⟨d^2¦3D⟩ …'])
E('A mica sheet of μ = 1.58 on one slit moves the 7th bright fringe of 550 nm light to the centre. Find its thickness.','shift = 7 fringes','(μ − 1)t = 7λ','t = ⟨7 × 550 × 10^{-9}¦0.58⟩','6.6 × 10^{-6} m')
R('Quick round',[('Fringes of 500 nm and 600 nm: which bright fringes coincide first?','6th of 500 with 5th of 600'),
('β = 0.6 mm in air. Find it in water (⟨4¦3⟩).','0.45 mm'),
('Two plates of the same t but μ_1 = 1.7 and μ_2 = 1.4 cover the two slits. The 5th bright fringe of 480 nm comes to the centre. t?','(0.3)t = 5 × 480 nm, t = 8 μm')])

H('Single slit, grating, resolution')
L(['Width of the central maximum = ⟨2λD¦a⟩; every other maximum is half as wide.','Path difference between the **edges** of the slit is nλ at a minimum. Phase difference between edge and centre at the first minimum is π.','**Double slit with real slits:** number of bright interference fringes inside the central diffraction maximum = ⟨2d¦a⟩ − 1 (when ⟨d¦a⟩ is a whole number).','**Grating:** orders on one side = whole part of ⟨1¦Nλ⟩. Total spots = 2m + 1.','**Resolution:** telescope wants a big a; microscope wants a big n sin β and a small λ. An electron microscope wins because its λ is thousands of times smaller.'])
E('A slit of 0.1 mm is lit by 600 nm light. A lens of f = 50 cm focuses the pattern. Find the width of the central maximum.','','⟨2λf¦a⟩','⟨2 × 600 × 10^{-9} × 0.5¦10^{-4}⟩','6 mm')
R('Quick round',[('In a double slit d = 5a. How many bright fringes lie in the central diffraction maximum?','9'),
('A grating of 5000 lines per cm is used with 500 nm. How many bright spots in all?','⟨2 × 10^{-6}¦5 × 10^{-7}⟩ = 4; the 4th is at 90°, so 7 can be seen'),
('The first minimum of 450 nm falls on the first secondary maximum of λ. Find λ.','450 = 1.5λ, λ = 300 nm')])

H('Polaroids and Brewster')
L(['n polaroids, each at θ to the one before: I = ⟨I_0¦2⟩ (cos^2 θ)^{n−1}.','Crossed pair with a third at θ from the first: I = ⟨I_0¦8⟩ sin^2 2θ. Greatest at 45°: ⟨I_0¦8⟩.','**Partly polarised light:** polarised part I_p and unpolarised part I_u. Turning a polaroid: I_{max} = I_p + ⟨I_u¦2⟩, I_{min} = ⟨I_u¦2⟩.','**Brewster and critical angle:** tan i_p = n and sin i_c = ⟨1¦n⟩, so sin i_c × tan i_p = 1.'])
R('Quick round',[('A beam through a turning polaroid changes from 5 units to 1 unit. What part of it is polarised?','I_u = 2, I_p = 4: ⟨2¦3⟩'),
('The critical angle of a medium is 45°. Find its polarising angle.','tan i_p = √{2}, 54.7°'),
('Three polaroids, each at 60° to the one before. What part of the first light comes out?','⟨1¦2⟩ × ⟨1¦16⟩ = ⟨1¦32⟩')])

H('Traps that catch even good students')
TAB([['It is easy to think','But in truth'],['I = 4I_0 breaks energy conservation','the average is still 2I_0'],['covering a slit shifts fringes away from it','towards it'],['a sin θ = λ is bright for a single slit','it is the first **dark**'],['moving the screen changes angular width','only the linear width'],['slit twice as wide: same brightness','central peak is narrower and 4 times as bright'],['at Brewster’s angle no light is refracted','most of it is, partially polarised'],['polaroid lets half of any light through','half of **unpolarised** light only'],['big magnification means big resolving power','resolving power depends on aperture and λ'],['Lloyd’s mirror has a bright centre, like Young’s slits','its centre is dark: reflection adds a phase of π']])

H('Now race the clock')
P('The first ten should take about a minute each. The later ones need two ideas together. Try every one before you look.')
R('Warm up',[('In Young’s experiment D is halved and d is doubled. β becomes  (a) β  (b) ⟨β¦2⟩  (c) ⟨β¦4⟩  (d) 4β','(c)'),
('Two coherent sources of equal intensity give I_{max} equal to  (a) I_0  (b) 2I_0  (c) 4I_0  (d) 0','(c)'),
('The wavefront from a tube light nearby is  (a) plane  (b) spherical  (c) cylindrical  (d) elliptical','(c)'),
('Two polaroids at 45° pass what part of unpolarised light?  (a) ⟨1¦2⟩  (b) ⟨1¦4⟩  (c) ⟨1¦8⟩  (d) 0','(b)'),
('Polarising angle for n = √{3} is  (a) 30°  (b) 45°  (c) 60°  (d) 90°','(c)'),
('A telescope has f_o = 100 cm and f_e = 5 cm. m =  (a) 500  (b) 105  (c) 95  (d) 20','(d)'),
('A slit is made half as wide. The central maximum becomes  (a) half  (b) double  (c) same  (d) 4 times  as wide','(b)'),
('The far point of an eye is 2 m. The lens needed is  (a) +0.5  (b) −0.5  (c) −2  (d) +2  D','(b)'),
('Which cannot be polarised?  (a) X-rays  (b) radio waves  (c) sound in air  (d) light','(c)'),
('Resolving power of a microscope increases with  (a) longer λ  (b) shorter λ  (c) smaller NA  (d) longer tube','(b)')])
R('A little steeper',[('Two slits 1 mm apart, 600 nm, screen 1.5 m away. Find the distance between the 3rd bright on one side and the 5th dark on the other.','β = 0.9 mm; 3β + 4.5β = 6.75 mm'),
('The intensity at a point is one fourth of the maximum. Find the phase difference.','cos ⟨φ¦2⟩ = ⟨1¦2⟩: 120°'),
('A film of μ = 1.5 is 500 nm thick. Which visible colours are strongly reflected? (400 to 700 nm)','2μd = 1500 = (n − ½)λ: 600 nm and 429 nm'),
('The headlights of a car are 1.2 m apart; pupil 3 mm; λ = 500 nm. Farthest distance to see them as two?','⟨1.2 × 3 × 10^{-3}¦1.22 × 5 × 10^{-7}⟩ = 5.9 km'),
('A compound microscope: f_o = 1 cm, f_e = 5 cm, object 1.1 cm away, image at the near point. Find m.','v_o = 11 cm, m_o = 10, m_e = 6: 60'),
('In a double slit with d = 2 mm, D = 2 m, light has 500 nm and 700 nm. Find the least distance where bright fringes coincide.','7 × 500 = 5 × 700; y = 7 × 0.5 = 3.5 mm'),
('Light of 5000 Å falls on a slit; the first minimum is 5 mm from the centre on a screen 2 m away. Find the slit width.','⟨λD¦y⟩ = 2 × 10^{-4} m'),
('Unpolarised light passes 4 polaroids, each at 30° to the one before. What part comes out?','⟨1¦2⟩ × (⟨3¦4⟩)^3 = 0.21')])
R('For the brave',[('Three equal coherent slits, spacing d each, are lit in phase. Find the intensity where the path difference between neighbours is ⟨λ¦3⟩. And where it is ⟨λ¦2⟩?','0, and I_0 (two cancel, one is left)'),
('In a double slit one slit is covered by a filter that lets only ⟨1¦4⟩ of the intensity through. Compare I_{max} and I_{min} with the open case.','a = 1 and ½: (1.5)^2 = 2.25I_0 and 0.25I_0, instead of 4I_0 and 0'),
('A parallel beam falls on a double slit at a small angle α. Where does the central fringe move?','By y = αD, to the side where the two paths become equal again'),
('A thin wedge of air between two glass plates (angle α) gives fringes. Find the fringe width.','⟨λ¦2α⟩'),
('**Assertion:** Fringes disappear when the two slits are lit by two different lamps. **Reason:** Two different lamps cannot keep a constant phase difference. (Both true and explained / both true, not explained / only one true?)','Both are true and the reason explains it.')])
