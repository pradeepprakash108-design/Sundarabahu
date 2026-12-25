from lib import *
from math import *
add('title',mm('Electromagnetic Waves, in play'),True)
add('subt',mm('Remote controls, burnt chapatis and messages from the stars'),True)
P('You are standing in the middle of thousands of waves right now: calls, songs, films, maps. Let us catch a few of them. Guess first, then calculate. Every answer waits at the end.')
H('Catching the invisible')
P('Point a TV remote at a phone camera and press a key: a violet light blinks on the screen though your eye sees nothing. Wrap a phone fully in aluminium foil and call it: it does not ring. Two experiments, two waves caught.')
Q('What just happened?',[('Why does the camera see the remote and your eye does not?','The camera’s sensor responds to infrared a little. Your eye does not.'),
('Why does the foil stop the call, but a wooden box does not?','Metal has free electrons. The wave makes them oscillate, and they send the wave back. Wood has none.'),
('Then why does a phone work inside a car, which is made of metal?','The windows are large compared with the wavelength (about 10 to 30 cm), so the waves come in.')])
TAB([['Station or gadget','Frequency','Wavelength'],['AM radio, Chennai A','720 kHz','417 m'],['FM Rainbow','101.4 MHz','2.96 m'],['Mobile phone','900 MHz','33 cm'],['Wi-Fi','2.4 GHz','12.5 cm'],['Infrared remote','3.2 × 10^{14} Hz','940 nm']])
P('Look at the sizes. An AM wave is as long as a street and bends easily around hills. Wi-Fi is as long as your hand and is stopped by a few walls.')
R('Guess, then check',[('An aerial works best when it is about a quarter of the wavelength long. How long should it be for 100 MHz? And for 900 MHz?','75 cm and 8 cm. That is why the phone needs no long rod.'),
('Two friends talk through a satellite 36 000 km up. The signal goes up and comes down. What is the least delay?','⟨72 000 × 10^3¦3 × 10^8⟩ = 0.24 s'),
('You hear thunder 6 s after the flash. How far away was it? (sound: 340 m s^{-1}). Why did we not need the speed of light?','About 2 km. Light takes only 7 millionths of a second.')])

H('A current through nothing')
P('Join a small capacitor and an LED (with a resistor) to an AC supply of a few volts. The LED glows, though nothing passes through the gap. The changing electric field does the job of a current.')
E('Two round plates of radius 5 cm are 2 mm apart. The voltage between them rises at 10^6 V s^{-1}. Find the displacement current.','A = π(0.05)^2 = 7.85 × 10^{-3} m^2, d = 2 × 10^{-3} m','i_d = ε_0 ⟨A¦d⟩ ⟨dV¦dt⟩','⟨8.85 × 10^{-12} × 7.85 × 10^{-3} × 10^6¦2 × 10^{-3}⟩','3.5 × 10^{-5} A = 35 μA')
E('Find the magnetic field at the edge of these plates.','i_d = 3.5 × 10^{-5} A, r = 0.05 m','B = ⟨μ_0i_d¦2πr⟩','⟨2 × 10^{-7} × 3.5 × 10^{-5}¦0.05⟩','1.4 × 10^{-10} T. So tiny! No wonder nobody had noticed it before Maxwell')
R('Two to think about',[('The AC frequency is doubled with the same peak voltage. What happens to the peak displacement current?','It doubles.'),
('Oil is poured between the plates. The voltage changes at the same rate. Does i_d grow or fall?','Grows, by the factor ε_r')])

H('Waves that push and waves that cook')
E('Sunlight on the Earth brings 1400 J each second on every square metre. What push does it give to a black sheet of 1 m^2? And to a mirror?','U in one second = 1400 J','force = momentum each second = ⟨U¦c⟩ or ⟨2U¦c⟩','⟨1400¦3 × 10^8⟩ = 4.7 × 10^{-6} N;   twice for the mirror','About 5 and 9 millionths of a newton: the weight of a grain of sand. But a sail of one square kilometre would feel about 9 N, all the time, free of cost')
E('Where will the burnt spots be if you use a cheese slice in a 2450 MHz oven?','λ = ⟨3 × 10^8¦2.45 × 10^9⟩ = 12.2 cm','distance between hot spots = ⟨λ¦2⟩','⟨12.2¦2⟩','Every 6 cm or so. That is why the plate must turn round')
Q('What if …',[('… you put a sealed egg in a microwave oven?','The water inside turns to steam, which cannot escape, and the egg bursts. Never do it.'),
('… the holes in the oven’s door are 2 mm wide. Why can you see the food but the microwaves cannot come out?','Light waves are far smaller than the holes. Microwaves of 12 cm are far bigger, so the mesh behaves like a full metal sheet.'),
('… we had eyes for infrared?','Warm people, warm cups and warm engines would glow in the dark. Some snakes sense prey in this way.')])

H('Detective of colours')
P('Hold a CD under a tube light and then under a street lamp. The tube light shows a few bright separate colours. A filament bulb shows a smooth rainbow. You have just made two kinds of spectrum.')
E('The peak of a body’s light follows λ_{max} T = 2.9 × 10^{-3} m K. The Sun’s peak is at 500 nm. Find its surface temperature. What about you, at 310 K?','','T = ⟨2.9 × 10^{-3}¦λ_{max}⟩','Sun: ⟨2.9 × 10^{-3}¦5 × 10^{-7}⟩;   you: λ = ⟨2.9 × 10^{-3}¦310⟩','5800 K; and you shine at 9.4 μm, in the infrared. A thermal camera sees you in full darkness')
R('A last handful',[('Sodium lamps give yellow light of 589 nm. A star’s spectrum has a dark line at 589 nm. What do you conclude?','There is sodium in the cooler gas around the star.'),
('The same line in another star is found at 595 nm. The whole pattern has shifted to red. What could it mean?','The star is moving away from us.'),
('Which waves can we use to send a message to a submarine deep in the sea: Wi-Fi or very long radio waves?','Very long radio waves. Sea water absorbs short ones quickly.'),
('Make a list of all the electromagnetic waves you used since morning.','Sunlight, warmth of the stove, phone, Wi-Fi, TV remote, radio … your own list')])
