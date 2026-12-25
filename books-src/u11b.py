from lib import *
from math import *
add('title',mm('The Future, in play'),True)
add('subt',mm('Leaves, robots, echoes and a pocket-sized Earth'),True)
P('You need no big laboratory for this lesson. A leaf, a toy car, a phone and a few easy sums will do. Guess first. Then calculate. The answers wait at the end.')
H('Small things, big surfaces')
P('Pour water on a colocasia (seppankizhangu) leaf. The drops roll like silver balls. Now rub one part of the leaf hard with a cloth, and try again. There the water spreads and wets it! You have destroyed the tiny bumps, and with them the magic.')
s=pt('M10,30 Q32,27 54,30',GRN,1)+''.join(pt(f'M{12+4*i},29.4 q1.6,-5 3.2,0',GRN,.6,'rgba(130,190,120,.7)') for i in range(10))+cr(33,16.6,7.6,'rgba(130,185,240,.65)',BLU,.6)+tx(32,40,'good leaf',z=3.8)+ln(80,30,124,30,GRN,1)+pt('M86,30 Q102,14 118,30 Z',BLU,.6,'rgba(130,185,240,.65)')+tx(102,40,'rubbed leaf',z=3.8)
FIG(s,134,43,'The same water, the same leaf')
E('How many nanometres does your nail grow in a second, if it grows 3 mm in a month?','3 mm = 3 × 10^6 nm;  1 month = 30 × 86 400 s','rate = ⟨length¦time⟩','⟨3 × 10^6¦2.59 × 10^6⟩','about 1.2 nm every second')
E('A cube of 1 cm side is cut into cubes of 10 nm side. Find the number of cubes and the total surface.','10 nm = 10^{-6} cm','number = ( ⟨1¦10^{-6}⟩ )^3,   surface = number × 6a^2','10^{18} × 6 × (10^{-8})^2','10^{18} cubes; 600 m^2. It was only 6 cm^2')
TAB([['Side of each cube','Number of cubes','Total surface'],['1 cm','1','6 cm^2'],['1 mm','10^3','60 cm^2'],['1 μm','10^{12}','6 m^2'],['10 nm','10^{18}','600 m^2']])
R('Look at the table',[('If the side becomes 10 times smaller, what happens to the total surface?','10 times more'),
('Why do flour mills ban open flames when fine flour is in the air?','Fine powder has a huge surface and can burn all at once.'),
('Your hair is 80 μm thick. How many particles of 40 nm can stand in a line across it?','2000')])
Q('What if …',[('… all plates and glasses had a lotus surface?','No washing powder! Water alone would carry the food away.'),
('… nanoparticles of silver were washed out of our socks into the river?','They kill bad germs, and also the useful bacteria of the river. That is why their effects must be studied.')])

H('Build a robot in your mind')
P('Every robot repeats three words: **sense, think, act**. Write them for anything around you.')
TAB([['Machine','Sense','Think','Act'],['Automatic tap','infrared light returns from the hand','hand is there?','opens the valve'],['Robot vacuum cleaner','bumper touches a wall','turn and go on','wheels turn'],['You, near a hot pan','skin feels heat','too hot!','muscles pull the hand']])
P('A bat, a car’s reverse alarm and a robot measure distance in the same way: send a sound, wait for the echo.')
s=rc(12,14,18,14,'rgba(140,180,240,.65)',INK,.5)+cr(17,31,3,'#fff',INK,.6)+cr(25,31,3,'#fff',INK,.6)+ln(6,34.4,150,34.4,INK,.5)+rc(136,8,6,26.4,'rgba(200,150,110,.7)',INK,.5)+ar(34,16,132,16,RED,.6)+ar(132,24,34,24,BLU,.6)+tx(83,13,'sound goes',RED,z=3.7)+tx(83,29.6,'echo returns',BLU,z=3.7)+dim(30,136,42,'d',4.6)
FIG(s,158,49,'The robot’s ruler is an echo')
E('A robot sends an ultrasonic pulse and hears the echo after 3 ms. The speed of sound is 340 m s^{-1}. How far is the wall?','t = 3 × 10^{-3} s','d = ⟨vt¦2⟩','⟨340 × 3 × 10^{-3}¦2⟩','0.51 m')
E('A robot’s wheel has a radius of 5 cm and turns 2 times in a second. What is its speed? How long does it need to cross a 6 m room?','r = 0.05 m, f = 2 Hz','v = 2πrf,   t = ⟨s¦v⟩','v = 2 × 3.14 × 0.05 × 2;   t = ⟨6¦0.628⟩','0.63 m s^{-1} and about 9.6 s')
R('Now you try',[('A robot must stop 20 cm before a wall. For what echo time should it stop?','⟨2 × 0.2¦340⟩ = 1.2 ms'),
('A motor lifts 2 kg through 1.5 m in 3 s. Find its power. (g = 10 m s^{-2})','10 W'),
('A signal to a Mars rover takes 12 minutes to reach. Can we drive it with a joystick from the Earth?','No. The reply comes after 24 minutes. The robot must decide many things by itself.'),
('How far is Mars at that time?','3 × 10^8 × 720 = 2.16 × 10^{11} m')])

H('The doctor’s sums')
P('Shine a phone torch through your finger in the dark. It glows red. Blood absorbs other colours more. A smartwatch shines green light on your skin and counts how often the returned light becomes weak. Each beat of the heart is one dip.')
E('A watch counts 18 dips in 15 seconds. What is the pulse per minute?','','pulse = ⟨beats¦seconds⟩ × 60','⟨18¦15⟩ × 60','72 beats per minute')
E('An ultrasound echo comes back from a kidney stone after 80 μs. The speed of sound in the body is 1540 m s^{-1}. How deep is the stone?','t = 80 × 10^{-6} s','d = ⟨vt¦2⟩','⟨1540 × 80 × 10^{-6}¦2⟩','0.062 m = 6.2 cm')
E('An X-ray photon has energy 60 keV. A photon of green light has 2.4 eV. How many green photons carry the energy of one X-ray photon?','','number = ⟨E of one X-ray photon¦E of one green photon⟩','⟨60 000¦2.4⟩','25 000. So one X-ray photon can break molecules, but green light cannot')
Q('Let us argue',[('“MRI is dangerous, because it has the word nuclear in it.” Is it?','No. It only uses the magnetism of the hydrogen nuclei. There is no radioactivity. But iron objects must be kept outside: the magnet pulls them strongly.'),
('Why does the nurse put jelly on the skin before an ultrasound scan?','Air reflects nearly all the sound. The jelly removes the air between the probe and the skin.')])
R('Your turn',[('The echo comes after 26 μs. How deep is the wall?','2.0 cm'),
('Which of these use ionising radiation: X-ray, MRI, ultrasound, CT, PET?','X-ray, CT, PET')])

H('Squeeze the Earth')
P('How much must you squeeze a body to make it a black hole? The escape speed must become the speed of light. (The simple sum below happens to give the right answer.)')
E('What should be the radius of the Earth to make it a black hole? (G = 6.67 × 10^{-11}, M = 6 × 10^{24} kg)','v = c = 3 × 10^8 m s^{-1}','√{⟨2GM¦R⟩} = c   so   R = ⟨2GM¦c^2⟩','⟨2 × 6.67 × 10^{-11} × 6 × 10^{24}¦9 × 10^{16}⟩','8.9 × 10^{-3} m: about 9 mm, a marble!')
TAB([['Body','Mass','Radius as a black hole'],['Earth','6 × 10^{24} kg','9 mm'],['Sun','2 × 10^{30} kg','3 km'],['20 Suns','4 × 10^{31} kg','60 km'],['centre of our galaxy','4 million Suns','12 million km']])
Q('What if …',[('… the Sun turned into a black hole this minute, with the same mass?','The Earth would go on in the same orbit, because the pull at our distance is the same. But it would be dark and cold.'),
('… you could hear a gravitational wave?','The detectors turned the first one into sound: a short “chirp”, less than a second long, from two black holes more than a thousand million light years away.')])
R('A last handful',[('Is the radius of a black hole proportional to M or to M^3?','To M'),
('Two protons and two neutrons make an alpha particle. How many quarks are in it?','12'),
('With 1 bit you write 2 numbers. How many with 10 bits?','2^{10} = 1024'),
('Which invention of this lesson would you like to improve? Write three lines.','Your own answer. Keep it, and read it after ten years.')])
