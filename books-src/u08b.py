from lib import *
from math import *
add('title',mm('Photons and matter waves, in play'),True)
add('subt',mm('Counting light, one grain at a time'),True)
P('This lesson sounds far from daily life. It is not. Your solar calculator, the sensor in a lift door, a hospital X-ray and even a sunburn all run on it. Guess first, then calculate. Every answer waits at the end.')
H('How many grains of light?')
P('A photon is so small that nobody notices a single one. But the numbers are fun.')
E('A 9 W LED bulb turns about 3 W into light of mean wavelength 550 nm. How many photons does it throw out in a second? Compare with the world’s population, about 8 × 10^9.','P = 3 W, λ = 550 nm: one photon has ⟨1240¦550⟩ = 2.25 eV = 3.6 × 10^{-19} J','n = ⟨P¦E⟩','⟨3¦3.6 × 10^{-19}⟩','8 × 10^{18}: a hundred crore photons for each person on the Earth, every second!')
E('A dark-adapted eye can notice about 100 photons of 500 nm. How much energy is that?','E = ⟨hc¦λ⟩ = 4 × 10^{-19} J','total = 100 × E','100 × 4 × 10^{-19}','4 × 10^{-17} J. No instrument in your house is so sensitive')
TAB([['Radiation','Wavelength','Energy of one photon'],['FM radio','3 m','0.0000004 eV'],['Mobile phone','30 cm','0.000004 eV'],['Warm hand (infrared)','10 μm','0.12 eV'],['Red light','700 nm','1.8 eV'],['Violet light','400 nm','3.1 eV'],['Ultraviolet (burns skin)','300 nm','4.1 eV'],['Dental X-ray','0.02 nm','62 000 eV']])
Q('Look at the table and think',[('It takes about 3 to 5 eV to break a chemical bond. Which rays can harm living cells directly?','Ultraviolet and X-rays. Radio, infrared and visible photons are too weak, however many they are. They can only warm.'),
('Why does a coloured cloth fade in sunlight but not under a table lamp?','The violet and ultraviolet photons of the Sun have enough energy to break the dye.')])
R('Guess, then check',[('A blue lamp and a red lamp have the same power. Which one throws out more photons?','The red one: each photon has less energy, so more are needed.'),
('How many photons of 1 eV make 1 joule?','6.25 × 10^{18}')])

H('Will it knock out an electron?')
P('Think of a coconut stuck in a tree. A thousand pebbles thrown gently do nothing. One good stone brings it down.')
TAB([['Light','Photon energy','Caesium (2.14 eV)','Sodium (2.75 eV)','Zinc (4.3 eV)'],['red 700 nm','1.8 eV','no','no','no'],['green 530 nm','2.3 eV','yes','no','no'],['violet 400 nm','3.1 eV','yes','yes','no'],['ultraviolet 250 nm','5.0 eV','yes','yes','yes']])
E('Violet light of 400 nm falls on sodium. How fast do the quickest electrons come out? How many volts will stop them?','K_{max} = 3.1 − 2.75 = 0.35 eV','v = 5.93 × 10^5 √{V_0}','5.93 × 10^5 × √{0.35}','3.5 × 10^5 m s^{-1}, over a thousand times faster than a jet plane, yet a third of a volt stops them')
E('A solar cell of 100 cm^2 gets sunlight of 1000 W m^{-2}. If its photons have a mean energy of 2 eV and 60% of them free an electron, what current can it give?','power on the cell = 1000 × 0.01 = 10 W','photons per second = ⟨P¦E⟩;   I = 0.6 × n × e','n = ⟨10¦3.2 × 10^{-19}⟩ = 3.1 × 10^{19}','I = 3 A. Real panels of this size give nearly that')
Q('What if …',[('… you use a magnifying glass to make red light a hundred times stronger on a zinc plate?','Still no electrons. The photons are more in number but not stronger.'),
('… a zinc plate far out in space gets sunlight for a long time?','It loses electrons and becomes positively charged. Space scientists must take care of this in satellites.')])
R('Your turn',[('A metal gives electrons with 450 nm but not with 500 nm. Between what values is its work function?','2.48 eV and 2.76 eV'),
('The stopping potential for a metal is 1 V with 5 eV photons. What will it be with 7 eV photons?','3 V')])

H('Read the graph like a detective')
s=ar(16,46,120,46,INK,.4)+ar(16,62,16,2,INK,.4)+ln(16,58,36,46,BLU,.4,'1.3 1.2')+ln(36,46,96,10,BLU,.8)+ln(16,62,46,46,RED,.4,'1.3 1.2')+pt('M46,46 L106,14',RED,.8)+tx(123,47.5,'ν (10^{14} Hz)',a='start',z=3.6)+tx(20,4,'V_0 (volt)',a='start',z=3.6)+tx(36,51,'5',BLU,z=3.7)+tx(47,51,'6.5',RED,z=3.7)+tx(98,9,'P',BLU)+tx(109,14,'Q',RED)
s=ar(16,40,120,40,INK,.4)+ar(16,46,16,2,INK,.4)+ln(46,40,102,8.6,BLU,.8)+ln(55,40,111,8.6,RED,.8)+tx(123,41.5,'ν (10^{14} Hz)',a='start',z=3.6)+tx(20,4,'V_0 (volt)',a='start',z=3.6)+tx(45,45.5,'5',BLU,z=3.7)+tx(56,45.5,'6.5',RED,z=3.7)+tx(98,7.6,'P',BLU)+tx(114,9,'Q',RED)
FIG(s,150,49,'Two metals, P and Q, in the same experiment')
R('Answer from the graph',[('Which metal has the larger work function? Find both in eV.','Q. P: 2.07 eV, Q: 2.69 eV'),
('What is the same for both lines, and what does it mean?','The slope, ⟨h¦e⟩. It is the same for every metal.'),
('Light of 6 × 10^{14} Hz falls on each. What happens?','P gives electrons (V_0 = 0.41 V); Q gives none'),
('How would the graph change if the light were made twice as bright?','Not at all')])

H('Matter that waves')
P('Your own wavelength is λ = ⟨h¦mv⟩. Walk at 1 m s^{-1} with a mass of 60 kg, and it is 10^{-35} m. That is why you do not bend round doors!')
TAB([['Thing','Speed','de Broglie wavelength'],['a student of 60 kg','1 m s^{-1}','1.1 × 10^{-35} m'],['a cricket ball of 0.16 kg','40 m s^{-1}','1.0 × 10^{-34} m'],['a speck of dust of 10^{-9} kg','1 mm s^{-1}','6.6 × 10^{-22} m'],['a neutron at room temperature','2200 m s^{-1}','1.8 × 10^{-10} m'],['an electron after 100 V','5.9 × 10^6 m s^{-1}','1.2 × 10^{-10} m']])
E('An electron microscope works at 100 kV. Find the wavelength of its electrons by our simple formula. How many times smaller is it than green light (550 nm)?','V = 10^5 V','λ = ⟨12.27¦√{V}⟩ Å','⟨12.27¦316⟩ = 0.039 Å','0.0039 nm, about 1 40 000 times smaller. (At such speeds the exact value is a little less)')
E('If h were 1 J s, what would be the wavelength of a 60 kg student walking through a door at 1 m s^{-1}?','','λ = ⟨h¦mv⟩','⟨1¦60⟩','1.7 cm. We would still go straight, but a cat might bend a little! It is good for us that h is so small')
R('Three quick ones',[('An electron and a proton are both accelerated through 100 V. Whose wave is longer, and how many times?','The electron’s, √{1836} = 43 times'),
('To halve the wavelength of electrons, by how many times must the voltage be raised?','4 times'),
('Why can we not see an atom with even the best light microscope?','An atom is about 1 Å and light is about 5000 Å.')])

H('A photograph of the inside')
P('An X-ray picture is a **shadow** picture. Bones and metals stop the rays and stay white on the film. Soft parts let them pass and become dark.')
E('A dental X-ray machine works at 60 kV. Find the shortest wavelength it can give and the energy of that photon.','','λ_0 = ⟨12 400¦V⟩ Å','⟨12 400¦60 000⟩','0.21 Å; 60 keV: thirty thousand times the energy of a photon of green light')
E('An X-ray tube takes 10 mA at 50 kV, and only 1% of the energy becomes X-rays. How much heat is produced each second in the target?','P = 50 000 × 0.01 = 500 W','heat = 99% of P','0.99 × 500','495 J every second on a spot the size of a pin head. Now you know why the target must be cooled')
R('A last handful',[('A doctor wants a more penetrating beam. Should she raise the voltage or the filament current?','The voltage. The current only gives more rays.'),
('Bags at the airport move through an X-ray machine. Why does a steel knife show clearly inside clothes?','Steel absorbs far more X-rays than cloth.'),
('Write one thing in your home that works because light comes in packets, and one that works because light is a wave.','For example: solar calculator or camera sensor; the coating on spectacles, a CD, a hologram sticker')])
