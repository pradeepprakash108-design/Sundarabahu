from lib import *
from math import *
add('title',mm('Ray Optics, faster'),True)
add('subt',mm('One sign rule, one power rule, many quick answers'),True)
P('Most marks lost in this lesson are lost on **signs**. Decide once: light goes left to right, measure from the pole, right and up are positive. Then every formula works by itself. Each quick route below has its reason and its limit.')
H('Everything on one page')
TAB([['Thing','Relation','Quick view'],['mirror','⟨1¦v⟩ + ⟨1¦u⟩ = ⟨1¦f⟩','m = ⟨f¦f − u⟩ = −⟨v¦u⟩'],['lens','⟨1¦v⟩ − ⟨1¦u⟩ = ⟨1¦f⟩','m = ⟨f¦f + u⟩ = ⟨v¦u⟩'],['curved surface','⟨n_2¦v⟩ − ⟨n_1¦u⟩ = ⟨n_2 − n_1¦R⟩','m = ⟨n_1v¦n_2u⟩'],['lens maker','⟨1¦f⟩ = ( ⟨n_l¦n_m⟩ − 1 ) ( ⟨1¦R_1⟩ − ⟨1¦R_2⟩ )','equal biconvex: f = ⟨R¦2(n − 1)⟩'],['contact','P = P_1 + P_2','apart by d: P_1 + P_2 − dP_1P_2'],['silvered','P = 2P_l + P_m, f = −⟨1¦P⟩','then a mirror'],['slab','shift of image t (1 − ⟨1¦n⟩)','always along the light'],['critical angle','sin i_c = ⟨n_r¦n_d⟩','circle R = ⟨d¦√{n^2 − 1}⟩'],['prism','d = i_1 + i_2 − A','thin: (n − 1)A'],['minimum','n = ⟨sin ½(A + D)¦sin ½A⟩','r = ½A']])

H('Mirrors and lenses without a diagram')
P('Use the magnification first. It turns the question into one line:',True)
BOX('mirror:  u = f (1 − ⟨1¦m⟩),   v = f (1 − m)')
BOX('lens:  u = f (⟨1¦m⟩ − 1),   v = f (1 − m)')
P('**Why?** m = ⟨f¦f − u⟩ gives f − u = ⟨f¦m⟩. The rest follows. **Signs:** real image: m negative. Virtual image: m positive.')
E('A convex lens of f = 12 cm gives a real image 3 times as big. Find u and v.','m = −3','u = f (⟨1¦m⟩ − 1),   v = f (1 − m)','u = 12 (−⟨1¦3⟩ − 1),   v = 12 × 4','u = −16 cm, v = 48 cm')
L(['**Newton’s form:** if x and y are distances of object and image from the focus, xy = f^2.','**Small rod along the axis:** length of image ÷ length of rod = m^2. (Only if the rod is short.)','**Moving object:** speed of image along the axis = m^2 × speed of object (relative to the mirror or lens).','**Least distance** between a real object and its real image: 4f for a lens, 0 for a concave mirror (both at C).','**Conjugate foci:** f = ⟨D^2 − d^2¦4D⟩; and the size of the object = √{h_1h_2}, where h_1 and h_2 are the two image sizes.'])
R('Quick round',[('An object moves at 2 cm s^{-1} towards a concave mirror of f = 10 cm when it is 30 cm away. Find the speed of the image.','m = ⟨−10¦−10 + 30⟩ = −⟨1¦2⟩; 0.5 cm s^{-1}, away from the mirror'),
('In the two positions of a lens the images are 9 cm and 4 cm tall. How tall is the object?','6 cm'),
('An object is 9 cm from one focus of a lens and the image is 16 cm from the other. f?','12 cm'),
('For which object distance does a concave mirror of f = 20 cm give an erect image twice as big?','u = −20 (1 − ⟨1¦2⟩) = −10 cm')])

H('Lenses cut, dipped and joined')
L(['**Cut along the axis:** f same, half the light. **Cut across the axis:** each half has 2f.','**In a liquid:** ⟨f_{liquid}¦f_{air}⟩ = ⟨n_g − 1¦⟨n_g¦n_l⟩ − 1⟩. Glass (1.5) in water (⟨4¦3⟩): **4 times**.','If n_l > n_g the lens changes its nature.','**Two thin lenses d apart:** P = P_1 + P_2 − dP_1P_2. Parallel light stays parallel when d = f_1 + f_2 (telescope).'])
P('**Silvered lens in one line.** The light meets the lens twice and the mirror once. For a plano-convex lens (radius R):',True)
TAB([['Silvered face','Focal length (size)'],['plane face','⟨R¦2(n − 1)⟩'],['curved face','⟨R¦2n⟩'],['equal biconvex, one face','⟨R¦2(2n − 1)⟩']])
E('An equal biconvex lens (R = 20 cm, n = 1.5) has one face silvered. Where must an object be placed to coincide with its image?','','f = ⟨R¦2(2n − 1)⟩,   object at 2f','f = ⟨20¦4⟩ = 5 cm','10 cm in front')
R('Quick round',[('A lens of f = 20 cm (n = 1.5) is put in a liquid of n = 1.5. New f?','Infinite'),
('Lenses of f = 20 cm and 30 cm are 10 cm apart. Find F.','P = 5 + 3.33 − 0.1 × 16.7 = 6.67 D; 15 cm'),
('Two equal plano-convex lenses of f = 30 cm are joined by their flat faces. F?','15 cm')])

H('Slabs, depths and critical angles')
L(['A slab between an object and a lens or mirror brings the object **nearer** by t (1 − ⟨1¦n⟩).','Looking from water at something in air: it appears **farther**, n times the height.','Many layers: d′ = ⟨d_1¦n_1⟩ + ⟨d_2¦n_2⟩ + … For parallel layers n sin i is the **same** in every layer; the middle ones do not matter.','Fibre: NA = √{n_1^{2} − n_2^{2}}.'])
E('A ray passes from air through layers of n = 1.2, 1.4 and 1.6 with parallel faces and comes out into water (⟨4¦3⟩). It entered at 53° (sin = 0.8). Find the final angle.','','n sin i is constant','1 × 0.8 = ⟨4¦3⟩ sin r','sin r = 0.6, r = 37°')
R('Quick round',[('An object is 30 cm from a plane mirror with a 6 cm slab (n = 1.5) in between. How far from the object does its image appear?','60 − 2 × 2 = 56 cm'),
('A fish looks up at a bird 3 m above the water. How high does it seem? (n = ⟨4¦3⟩)','4 m'),
('A ray falls on the vertical side of a glass block (n = √{2}) after entering its top face at angle i. What is the greatest i for total reflection at the side?','sin i = √{n^2 − 1} = 1: any angle up to 90°')])

H('Prisms made easy')
L(['**Normal entry:** r_1 = 0, r_2 = A.   **Normal exit** (also for a silvered second face, when the ray returns on its path): r_2 = 0, r_1 = A.','**Minimum deviation:** r = ⟨A¦2⟩, ray parallel to the base, i = ⟨A + D¦2⟩.','**No light comes out** if A > 2i_c.','**Grazing exit:** r_2 = i_c.'])
E('A prism of 30° has one face silvered. A ray falling on the other face at 45° goes back along its own path. Find n.','the ray meets the silvered face normally, r_2 = 0','r_1 = A = 30°','n = ⟨sin 45°¦sin 30°⟩','√{2} = 1.41')
D('Two thin prisms against each other',[('**No deviation, only colours** (direct vision):','(n − 1)A = (n′ − 1)A′'),('**No colours, only deviation** (achromatic):','(n_V − n_R)A = (n_V′ − n_R′)A′'),('**Achromatic lens pair:**','⟨ω_1¦f_1⟩ + ⟨ω_2¦f_2⟩ = 0')])
R('Quick round',[('A = 60°, n = √{3}. Find the minimum deviation.','sin i = √{3} × ⟨1¦2⟩, i = 60°, D = 60°'),
('A crown prism of 10° (n = 1.5) must be joined with a flint prism of n = 1.6 for no mean deviation. Its angle?','⟨0.5 × 10¦0.6⟩ = 8.33°'),
('Can a ray pass through a glass prism (i_c = 42°) of angle 90° by its two faces?','No: 90° > 84°'),
('The deviation is D when i = 40° and also when i = 60° for A = 60°. Find D.','40 + 60 − 60 = 40°')])

H('Traps that catch even good students')
TAB([['It is easy to think','But in truth'],['a plane mirror has f = 0','f is infinite, power is 0'],['a convex mirror never makes a real image','it can, for a **virtual object**'],['frequency changes in glass','only speed and wavelength change'],['a lens in water has the same power','much less'],['a slab makes white light coloured','the colours come out parallel and join again'],['the image is as deep as the coin','raised by d (1 − ⟨1¦n⟩)'],['half a lens gives half an image','a full image, dimmer'],['minimum deviation at normal entry','at i_1 = i_2'],['red bends most','violet bends most']])

H('Now race the clock')
P('The first ten should take about a minute each. The later ones need two ideas together. Try every one before you look.')
R('Warm up',[('Number of images between two mirrors at 45° is  (a) 6  (b) 7  (c) 8  (d) 9','(b)'),
('A concave mirror gives m = −1 when the object is at  (a) F  (b) C  (c) P  (d) infinity','(b)'),
('The power of a concave lens of 25 cm is  (a) 4  (b) −4  (c) 0.25  (d) −0.25  D','(b)'),
('Light of 600 nm in air enters glass of n = 1.5. Its wavelength there is  (a) 400  (b) 600  (c) 900  (d) 300  nm','(a)'),
('The critical angle is 30°. The refractive index is  (a) 1.5  (b) √{2}  (c) 2  (d) √{3}','(c)'),
('A thin prism of 4° with n = 1.6 deviates light by  (a) 2.4°  (b) 4°  (c) 6.4°  (d) 1.6°','(a)'),
('Lenses of +2.5 D and −1.5 D touch. The focal length is  (a) 1 m  (b) 0.25 m  (c) −1 m  (d) 0.4 m','(a)'),
('The sky is blue due to  (a) dispersion  (b) refraction  (c) scattering  (d) reflection','(c)'),
('A double convex lens of n = 1.5 has R = 10 cm on both sides. f =  (a) 5  (b) 10  (c) 20  (d) 40  cm','(b)'),
('Optical fibres work by  (a) scattering  (b) dispersion  (c) total internal reflection  (d) diffraction','(c)')])
R('A little steeper',[('A 2 cm nail lies along the axis of a concave mirror of f = 10 cm, its centre 40 cm away. Find the length of its image.','m = −⟨1¦3⟩; 2 × ⟨1¦9⟩ = 0.22 cm'),
('A glass sphere (n = 1.5, R = 10 cm) has parallel light falling on it. Where is it focused, from the centre?','F = ⟨nR¦2(n − 1)⟩ = 15 cm'),
('A tank has 10 cm of water (⟨4¦3⟩) over 10 cm of glass (1.5). A mark is under the glass. Find its apparent depth.','7.5 + 6.67 = 14.2 cm'),
('An object is 15 cm from a convex lens of 10 cm. A plane mirror is 20 cm behind the lens. Where does the first image fall, and what does the mirror do?','At 30 cm; it is a virtual object 10 cm behind the mirror; its image is 10 cm in front of the mirror'),
('An air lens (both R = 10 cm, biconvex) is inside glass of 1.5. f?','⟨1¦f⟩ = (⟨1¦1.5⟩ − 1) × ⟨2¦10⟩; f = −15 cm'),
('A ray grazes into a prism of A = 60° and grazes out. Find n.','r_1 = r_2 = i_c = 30°; n = 2'),
('A 60° prism has D = 40°. Find the angle of incidence and the angle inside.','50° and 30°'),
('A boy’s eyes are at 1.5 m and he is 1.62 m tall. How high from the floor must the bottom of a wall mirror be, at most, for him to see his feet?','0.75 m')])
R('For the brave',[('A convex lens of f = 20 cm lies flat on a plane mirror. At what height above the lens will a pin coincide with its own image? If water fills the space under the lens, does the pin have to go up or down?','20 cm: light must meet the mirror normally, so it must leave the lens parallel. With water the pair is weaker, so the pin goes up.'),
('Show that for a lens, a graph of ⟨1¦v⟩ against ⟨1¦u⟩ (sizes, real images) is a straight line. What are its cuts on the axes?','⟨1¦v⟩ + ⟨1¦u⟩ = ⟨1¦f⟩; both cuts are ⟨1¦f⟩'),
('The refractive index of a slab grows with depth as n = 1 + ay. Find the time light takes to cross depth t normally.','∫ ⟨n dy¦c⟩ = ⟨1¦c⟩ (t + ⟨at^2¦2⟩)'),
('**Assertion:** A lens has two focal points, but a mirror has only one. **Reason:** Light can pass through a lens from either side. (Both true and explained / both true, not explained / only one true?)','Both are true and the reason explains it.')])
