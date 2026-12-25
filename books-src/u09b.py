from lib import *
from math import *
add('title',mm('Atoms and nuclei, in play'),True)
add('subt',mm('Coins, bananas, stars and the age of a bone'),True)
P('Atoms are too small to hold, but you can play with their rules: with coins, with a barcode of light and with a little arithmetic. Guess first, then calculate. Every answer waits at the end.')
H('How empty are you?')
P('An atom is about 10^{-10} m wide and its nucleus about 10^{-14} m. All the rest is empty.')
E('Make a model: let the nucleus be a mustard seed, 1 mm wide. How wide is the atom?','ratio = ⟨10^{-10}¦10^{-14}⟩ = 10^4','atom = 10^4 × 1 mm','10 000 mm','10 m: a mustard seed in the middle of a classroom, and nothing else but a few electrons')
E('If all the empty space in your body were removed, how big would you be? (mass 60 kg, density of nuclear matter 2.3 × 10^{17} kg m^{-3})','','volume = ⟨mass¦density⟩','⟨60¦2.3 × 10^{17}⟩ = 2.6 × 10^{-16} m^3','a cube of side 0.006 mm: a speck of dust that weighs 60 kg')
Q('Then why …',[('… does your hand not pass through the table, if both are nearly empty?','The electrons of the hand and of the table repel each other. You never really touch anything: you feel this electric push.'),
('… did Rutherford say it was like firing a shell at tissue paper and having it come back?','He expected a soft watermelon. Only a tiny, heavy, charged centre could turn back a fast alpha particle.')])
R('Guess, then check',[('An alpha particle of 5 MeV flies straight at a gold nucleus (Z = 79). How close can it come? (@ke^2 = 1.44 MeV fm)','⟨2 × 79 × 1.44¦5⟩ = 45.5 fm'),
('In Millikan’s experiment the charges found were 4.8, 8.0, 3.2 and 11.2 (× 10^{-19} C). Show that 1.6 fits them all.','3, 5, 2 and 7 times')])

H('Jumping on the staircase')
P('Throw a ball up a staircase. It can rest on step 1, 2 or 3, never on step 1½. The electron of hydrogen has the steps −13.6, −3.4, −1.51, −0.85, −0.54 eV.')
s=''
for n_,y,l in((1,60,'−13.6'),(2,36,'−3.40'),(3,25,'−1.51'),(4,18,'−0.85'),(5,13,'−0.54')):s+=ln(30,y,120,y,INK,.8)+tx(25,y+1.4,f'n = {n_}',a='end',z=3.6)+tx(124,y+1.4,l+' eV',a='start',z=3.6)
s+=ar(48,25,48,36,RED,.8)+tx(44,32,'P',RED)+ar(64,18,64,36,'#2896a8',.8)+tx(60,29,'Q','#2896a8')+ar(82,36,82,60,'#6e32aa',.8)+tx(78,50,'R','#6e32aa')+ar(100,60,100,25,GRN,.8)+tx(96,45,'S',GRN)
FIG(s,150,64,'Three jumps down and one jump up')
R('Read the staircase',[('Find the energy of the photon for the jumps P, Q and R.','1.89 eV, 2.55 eV, 10.2 eV'),
('Which of them can the eye see? What colours are they? (λ in nm = ⟨1240¦E⟩)','P: 656 nm, red. Q: 486 nm, blue-green. R is ultraviolet.'),
('In jump S the electron goes up. What wavelength did the atom absorb?','12.09 eV, 103 nm'),
('Will hydrogen in its ground state absorb a photon of 11 eV? And an electron of 11 eV hits it: can it be excited?','The photon: no, it must match exactly. The electron: yes, it can give 10.2 eV and keep 0.8 eV.')])
Q('What if …',[('… you look at a street sodium lamp, a neon sign and a tube light through a CD?','Each shows its own bright lines or bands: its barcode.'),
('… an atom is made with a muon, a heavy cousin of the electron (207 times heavier), in place of the electron?','The radius becomes 207 times smaller and the energy 207 times larger.')])

H('The coin clock')
P('Take 64 coins (or 64 pieces of paper marked on one side). Shake and throw. Remove all the heads. Count what is left. Repeat. Plot the number left against the number of throws.')
TAB([['Throw','0','1','2','3','4','5','6'],['Expected number left','64','32','16','8','4','2','1']])
P('Your numbers will not be exactly these, but near. Nature also throws coins. With only 64 the luck shows; with 10^{20} nuclei the law is almost perfect.')
E('A doctor injects technetium-99m (half-life 6 hours) to take a picture of the heart. What part of it is left after one day?','n = ⟨24¦6⟩ = 4','(⟨1¦2⟩)^n','⟨1¦16⟩','about 6%. A short half-life is chosen so that it goes away soon after the picture is taken')
E('A banana has about 0.45 g of potassium, and 0.012% of it is radioactive potassium-40 (half-life 1.25 × 10^9 years = 3.9 × 10^{16} s). How many decays take place in the banana each second?','mass of K-40 = 5.4 × 10^{-5} g','N = ⟨mass¦40⟩ × 6.02 × 10^{23},   R = ⟨0.693¦T⟩ N','N = 8.1 × 10^{17};   R = ⟨0.693 × 8.1 × 10^{17}¦3.9 × 10^{16}⟩','about 14 decays per second. We eat, breathe and live with a little radioactivity, and have done so always')
R('Clock questions',[('The wood of an old temple door has 80% of the carbon-14 of living wood. How old is it? (ln 1.25 = 0.223)','⟨5730¦0.693⟩ × 0.223 = 1840 years'),
('Can carbon-14 tell the age of a dinosaur bone, 7 crore years old?','No. After about 50 000 years too little carbon-14 is left to count.'),
('Of two samples with equal numbers of atoms, one has a half-life of 1 hour and the other of 1 year. Which is more dangerous to stand near today?','The first: many more decays per second')])

H('A gram of anything')
P('Einstein’s E = mc^2 says that mass is frozen energy.')
E('If 1 g of matter could be changed fully into energy, how many units (kWh) would it give? A home uses about 200 units in a month.','m = 10^{-3} kg','E = mc^2','10^{-3} × 9 × 10^{16} = 9 × 10^{13} J = ⟨9 × 10^{13}¦3.6 × 10^6⟩ kWh','2.5 crore units: enough for one home for ten thousand years')
TAB([['1 kg of','changes into','energy (kWh)'],['coal','ash and gas (burning)','about 8'],['uranium-235','middle-sized nuclei (fission)','2.3 crore'],['hydrogen','helium (fusion)','about 18 crore']])
E('The Sun changes about 4.3 × 10^9 kg of mass into light every second. Its mass is 2 × 10^{30} kg. What part has it lost in 460 crore years (1.45 × 10^{17} s)?','','lost = rate × time','4.3 × 10^9 × 1.45 × 10^{17} = 6.2 × 10^{26} kg','only 0.03%. What a careful spender!')
Q('Let us argue',[('“Radiation is always bad.” Do you agree?','No. It kills cancer cells, finds cracks in pipes, keeps food fresh, dates old things and gives electricity. The amount and the care decide.'),
('Why is fusion power so difficult on the Earth, though the Sun does it easily?','The gas must be kept at crores of degrees without touching any wall. The Sun holds it by its huge gravity; we try with magnetic fields and lasers.')])
R('A last handful',[('Which has more binding energy per nucleon: hydrogen-2, iron-56 or uranium-238? What does it say about the future of all stars?','Iron. Stars can get energy by fusion only up to iron.'),
('A nuclear plant of 1000 MW turns ⟨1¦3⟩ of its heat into electricity. How many fissions per second does it need?','3 × 10^9 W × 3.1 × 10^{10} ≈ 9.4 × 10^{19}'),
('Name the four forces and say which one is holding this page up on your table.','Gravitational, electromagnetic, strong, weak. The electromagnetic push of the table holds it up.')])
