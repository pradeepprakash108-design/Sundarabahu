from lib import *
from math import *
add('title',mm('Ray Optics, in play'),True)
add('subt',mm('Spoons, water drops, laser pens and the edge of a rainbow'),True)
P('A steel spoon, a glass of water, a torch and an old pair of glasses are your laboratory today. Guess first, then calculate. Every answer waits at the end. (Never look at the Sun through a lens, and never shine a laser at an eye.)')
H('Playing with mirrors')
P('Hold the hollow side of a spoon close to your nose, then move it slowly away. At first you are big and upright. Suddenly the picture breaks up, and then you are small and upside down.')
Q('What happened in between?',[('Why did the picture break up?','Your nose crossed the focus of the spoon. At the focus the image goes off to infinity.'),
('How can you find the focal length of a concave mirror with only a window and a wall?','Turn it towards a far tree through the window and catch the sharp image on the wall. The distance from the mirror to the wall is f, since far things have their image at F.')])
E('A dentist’s mirror has a focal length of 3 cm. He holds it 2 cm from a tooth. How big does the tooth look?','f = −3 cm, u = −2 cm','m = ⟨f¦f − u⟩','⟨−3¦−3 + 2⟩ = ⟨−3¦−1⟩','+3: erect and three times bigger')
E('A bus has a convex mirror of radius 2 m. A bike is 9 m behind. Where is its image, and how big does a 1.5 m tall rider look?','f = +1 m, u = −9 m','⟨1¦v⟩ = ⟨1¦f⟩ − ⟨1¦u⟩,   m = −⟨v¦u⟩','⟨1¦v⟩ = 1 + ⟨1¦9⟩ = ⟨10¦9⟩, v = 0.9 m,   m = 0.1','0.9 m behind the mirror and 15 cm tall. That is why some mirrors say “objects are closer than they appear”')
R('Guess, then check',[('You stand 2 m from a mirror and take a photo of your image. For what distance does the camera focus?','4 m'),
('Two mirrors face each other in a barber’s shop. How many images are there?','Endless in principle, each a little dimmer'),
('Write AMBULANCE so that a driver in front can read it in his mirror. Which letters look the same after turning left to right?','A, M, U')])

H('A glass of water is an optics lab')
P('Draw an arrow on a card, pointing right. Put a round glass of water in front of it and move the card slowly back. The arrow turns to the left! The glass of water is a lens, and beyond its focus the image is reversed.')
E('A pond looks 1.5 m deep to a boy looking straight down (n = ⟨4¦3⟩). How deep is it really? Can a boy of 1.75 m stand there safely?','d′ = 1.5 m','d = nd′','⟨4¦3⟩ × 1.5','2 m. No! Never judge water by its look')
E('A coin is in an empty steel tumbler, just hidden from your eye by the rim. When water is poured, it appears. The tumbler is 12 cm deep. By how much is the coin lifted?','d = 12 cm, n = ⟨4¦3⟩','lift = d (1 − ⟨1¦n⟩)','12 × ⟨1¦4⟩','3 cm')
TAB([['Light goes from','to','i = 30° gives r ='],['air (1.00)','water (1.33)','22°'],['air','glass (1.50)','19.5°'],['air','diamond (2.42)','11.9°'],['water','air','41.7°'],['glass','air','48.6°'],['diamond','air','no exit: total reflection']])
Q('What if …',[('… a glass rod is dipped in glycerine, which has almost the same n?','It vanishes! Without a change of speed there is no bending and no reflection.'),
('… you look up from the bottom of a swimming pool, towards the edge?','You see a bright circle overhead with the whole outside world squeezed into it. Outside the circle the surface is a mirror that shows the floor.'),
('… you spear a fish by aiming where you see it?','You miss: the fish is lower than it looks. Birds that dive for fish have learnt to correct this.')])
R('Your turn in water',[('Find the critical angle for glass (1.5) covered with water (1.33).','sin i_c = 0.887, i_c = 62.5°'),
('A light pulse goes through 3 km of optical fibre of n = 1.5. How long does it take?','1.5 × 10^{-5} s'),
('A slab of glass 9 cm thick (n = 1.5) is put on a printed page. By how much are the letters raised?','3 cm')])

H('Lenses at home')
P('Hold a magnifying glass or a convex spectacle lens before a white wall opposite a bright window. Move it till the window stands there, sharp, small, coloured and upside down. This is just what happens on the back of your eye.')
E('The clear picture of a far window falls on the wall when the lens is 25 cm away. Find the power of the lens.','f = 0.25 m','P = ⟨1¦f⟩','⟨1¦0.25⟩','+4 D')
E('A phone camera has a lens of f = 4 mm. Where is the image of a friend 2 m away? How tall is a 1.6 m friend on the sensor?','u = −2000 mm, f = 4 mm','⟨1¦v⟩ = ⟨1¦f⟩ + ⟨1¦u⟩,   m = ⟨v¦u⟩','v = ⟨4 × 2000¦1996⟩ = 4.008 mm,   m = −0.002','4.008 mm; 3.2 mm tall and upside down. To focus on near things the lens moves by only a hair’s breadth')
E('A man can see clearly only up to 50 cm. What lens lets him see far things?','far things must form an image at 50 cm','u = ∞, v = −50 cm, so f = v','f = −0.5 m,   P = ⟨1¦−0.5⟩','−2 D, a concave lens')
Q('Let us argue',[('Half of a lens is covered with black paper. Will half the image vanish?','No. Every part of the lens makes the full image. It only becomes dimmer.'),
('Can a lens made of ice light a fire?','Yes, in principle! A clear convex ice lens can bring sunlight to a hot point.')])
R('Lens box',[('You have lenses of +5 D and −3 D. What powers can you make?','+5, −3 and +2 D'),
('A lens forms an image of the same size on a screen 80 cm from the object. Find f.','u = v = 40 cm = 2f, f = 20 cm'),
('A drop of water sits on a phone screen, and coloured dots appear. Why?','The drop is a strong magnifier: it shows the red, green and blue dots of the screen.')])

H('Making and unmaking colours')
P('Early in the morning, stand with your back to the Sun and spray water from a hose. A rainbow comes! Each of your eyes sees its own.')
E('A thin prism of angle 5° is made of flint glass: n is 1.622 for red and 1.663 for violet. Find the deviation of each and the angle between them.','A = 5°','δ = (n − 1)A','red: 0.622 × 5 = 3.11°;   violet: 0.663 × 5 = 3.32°','0.2° apart. On a wall 5 m away the colours spread over about 1.8 cm')
E('How much more is blue light (450 nm) scattered than red (650 nm)?','','ratio = ( ⟨650¦450⟩ )^4','(1.444)^4','4.4 times. So the sky takes blue from every sunbeam and hands it round to everyone')
R('A last handful',[('Add a few drops of milk to a glass of water and shine a white torch through it. What colour is the side, and what colour is the light that comes through?','Bluish from the side; yellow-orange straight through. A sunset in a glass!'),
('Can you see a rainbow at noon? Why?','Usually not. The bow is 42° from the point opposite to the Sun; with a high Sun it lies below the ground.'),
('What would be the colour of the sky on the Moon by day?','Black'),
('Make your own list: three mirrors, three lenses and three prisms (or prism-like things) at home.','For example: spoon, steel plate, hand mirror; glasses, water drop, camera; cut glass, aquarium corner, CD cover edge')])
