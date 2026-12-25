from lib import *
from math import *
add('title',mm('Wave Optics, in play'),True)
add('subt',mm('Bubbles, CDs, sunglasses and the tiny letters of light'),True)
P('You can see the waves of light with things worth a few rupees: a bubble, a CD, a laser pointer, a hair, two polaroid glasses. Guess first, then calculate. Every answer waits at the end. (Never let a laser beam reach an eye.)')
H('The hair and the laser')
P('Pull out one hair, stretch it across the front of a laser pointer, and shine the light on a wall in a dark room. You expect a thin shadow. You get a **row of bright dashes** spread sideways! Light has bent round the hair.')
E('With a red laser (650 nm) and a wall 3 m away, the dark gaps are 26 mm apart. How thick is the hair? (A hair gives the same dark places as a slit of the same width.)','λ = 650 × 10^{-9} m, D = 3 m, spacing = 26 × 10^{-3} m','spacing = ⟨λD¦a⟩   so   a = ⟨λD¦spacing⟩','⟨650 × 10^{-9} × 3¦26 × 10^{-3}⟩','7.5 × 10^{-5} m = 0.075 mm. You have measured a hair with light!')
E('Make a double slit: two scratches 0.4 mm apart on a painted glass. What fringe width will the same laser give on a wall 4 m away?','d = 0.4 × 10^{-3} m','β = ⟨λD¦d⟩','⟨650 × 10^{-9} × 4¦0.4 × 10^{-3}⟩','6.5 mm: easy to see')
Q('What if …',[('… you use a green laser (532 nm) in place of the red one?','All the gaps shrink: the pattern becomes 532/650 = 0.82 times as wide.'),
('… you use a thicker wire instead of the hair?','The dashes come closer together. For a pencil they are too close to be seen, and you get an ordinary shadow.')])
R('Guess, then check',[('You hear your friend round a corner but cannot see him. The sound has a frequency of 340 Hz. What is its wavelength? Compare with a door 1 m wide.','1 m: the same as the door, so it bends strongly'),
('Two loudspeakers play the same note. As you walk along a line in front of them, the sound grows and fades. Why?','Interference: the path difference changes as you walk.'),
('Is energy lost at the dark fringes?','No. It has gone to the bright fringes.')])

H('Colours that no one painted')
P('Dip a wire ring in soap water and hold it upright against a dark background. Bands of colour form, and they slide down as the film thins at the top. Just before it bursts, the top turns **black**.')
E('A film of soap water (μ = 1.33) looks green (532 nm) in reflected light. What is the least thickness it can have there?','','2μd = ⟨λ¦2⟩','d = ⟨532¦4 × 1.33⟩','100 nm. You are looking at something a thousand times thinner than a hair')
E('A CD has tracks 1.6 μm apart. White light falls straight on it. At what angle do you see the first-order red (650 nm)? And blue (450 nm)?','a + b = 1.6 × 10^{-6} m','sin θ = ⟨mλ¦a + b⟩','red: ⟨0.65¦1.6⟩ = 0.41;   blue: ⟨0.45¦1.6⟩ = 0.28','24° and 16°. So blue comes first and red after it as you tilt the disc')
E('A DVD has tracks 0.74 μm apart. Will its colours be spread more or less than those of a CD?','','sin θ = ⟨λ¦0.74 μm⟩','red: 0.88 (61°);   blue: 0.61 (37°)','Much more. Closer lines, wider spread')
R('Colour questions',[('Why are the wings of some butterflies shining blue though they contain no blue dye?','Thin layers in the wing reflect only blue strongly by interference.'),
('Why does the oil patch on the road have rings of different colours?','The thickness of the oil changes from the centre to the edge.'),
('Newton’s rings in white light: what is the colour of the very first contact spot, seen by reflection?','Black, as in the thin top of a soap film')])

H('Turning light off with a twist')
P('Take two polaroid glasses (an old pair of 3D cinema glasses will do, or a phone screen and one polaroid). Put one behind the other and turn. At one position it is dark. Now put a stretched plastic ruler between the two: bright colours appear where the plastic is stressed!')
E('Sunlight reflected from a road is mostly horizontal in its vibration. How should the axis of a driver’s polaroid be, and how much of a fully polarised glare gets through if he tilts his head by 20°?','axis upright: θ = 90° for the glare','I = I_0 cos^2 θ,   after the tilt θ = 70°','cos^2 70° = 0.117','Axis upright. With the head tilted, about 12% of the glare returns')
E('At what height of the Sun will its light reflected from a calm lake (n = 1.33) be fully polarised?','i_p = 53.1° from the vertical','height of the Sun = 90° − i_p','90° − 53.1°','36.9° above the horizon')
E('You have 10 polaroids. Each is turned by 9° from the one before it. What part of the light after the first polaroid comes out of the last?','9 steps of 9° = 81° in all','I = I_0 (cos^2 9°)^9','(0.9755)^9','0.80! Though the last one is almost crossed with the first, 80% gets through. With only the first and the last, just 2.4% would')
Q('Look around',[('Why does the screen of a calculator or an old LCD watch go black when seen through a polaroid at some angle?','The light coming out of an LCD is already polarised.'),
('Bees find their way even when the Sun is behind a cloud. How?','Their eyes sense the polarisation of the blue sky, which tells the direction of the Sun.')])

H('How far can you read?')
P('Print two thin black lines 1 mm apart and stick the paper on a wall. Walk backwards until the two become one. Measure the distance. You have tested the resolving power of your eye.')
E('An eye with a pupil of 2.5 mm looks at green light of 550 nm. Find its smallest angle. From how far can it separate two headlights 1.5 m apart?','a = 2.5 × 10^{-3} m','θ = ⟨1.22λ¦a⟩,   distance = ⟨1.5¦θ⟩','θ = 2.7 × 10^{-4} rad','5.6 km in perfect conditions. Farther than that, the car is a single light')
E('A spy satellite 200 km up has a mirror of 2.4 m. What is the smallest thing it can see on the ground in light of 500 nm?','','size = ⟨1.22λ¦a⟩ × height','⟨1.22 × 500 × 10^{-9}¦2.4⟩ × 2 × 10^5','5 cm. It can see you, but it cannot read your newspaper')
E('Make a telescope with two magnifying lenses of 50 cm and 5 cm. How long is it and how much does it magnify?','','m = ⟨f_o¦f_e⟩,   L = f_o + f_e','⟨50¦5⟩,   50 + 5','10 times, 55 cm long. Everything will be upside down')
R('A last handful',[('Why does an owl, with its huge pupils, see finer detail at night than we do?','A larger opening collects more light and gives a smaller angle θ.'),
('A child holds a book 10 cm from his eyes to read. What may be his problem?','Myopia'),
('Your grandfather holds the newspaper at arm’s length, 60 cm. What power will let him read at 25 cm?','f = ⟨60 × 25¦35⟩ = 42.9 cm; +2.33 D'),
('Why does squeezing the eyes to a slit help a person without his glasses?','A smaller opening gives a smaller blur, like a pinhole.')])
