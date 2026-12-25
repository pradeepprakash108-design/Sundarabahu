from lib import *
from math import *
add('title',mm('Magnets and currents, in play'),True)
add('subt',mm('Needles, nails, trains and flying electrons'),True)
P('You need very little for this book: a small magnet, a compass (your phone has one), a nail, some wire and a torch cell. Try, guess and then calculate. Every answer waits at the end.')
H('Hunting for the hidden field')
P('Open the compass in your phone and walk slowly past the fridge, the speaker and the iron gate. The needle shakes its head at each of them. You have just done what archaeologists do on a big field.')
E('Chennai has a dip of about 14.5° and a horizontal component of about 0.40 G. Find the vertical component and the full field.','tan 14.5° = 0.26, cos 14.5° = 0.97','B_V = B_H tan I,   B_E = ⟨B_H¦cos I⟩','B_V = 0.40 × 0.26,   B_E = ⟨0.40¦0.97⟩','0.10 G and 0.41 G. In Chennai a free needle looks down only a little; in Delhi it looks down much more')
Q('What if …',[('… you carry a compass needle that can move up and down, from Kanyakumari to the magnetic north pole?','It lies almost flat at first, bows down more and more as you go north, and stands on its head at the pole.'),
('… you hang a magnet inside a steel cupboard?','It hardly knows where north is. The steel gives the Earth’s lines an easier path around the needle.')])
R('Guess, then check',[('A magnet is cut into 8 equal pieces, all across its length. What is the moment of each?','⟨p_m¦8⟩. Same pole strength, one eighth of the length'),
('All 8 pieces are put back in a line, N to S. What is the total moment?','p_m again'),
('Two equal magnets are kept as a cross (at right angles). Find the total moment.','√{2} p_m')])

H('The nail that becomes a magnet')
P('Wind 50 turns of insulated wire on an iron nail, join it to a cell and bring it near some pins. Take the cell away. Do all the pins fall? Try again with a steel needle.')
E('Your coil has 50 turns on 5 cm and the current is 1 A. Find the field in the middle without the nail. The iron makes it about 200 times stronger. Compare with the Earth’s 4 × 10^{-5} T.','n = ⟨50¦0.05⟩ = 1000 per metre','B = μ_0nI,   with iron B = μ_rμ_0nI','4π × 10^{-7} × 1000 × 1 = 1.26 × 10^{-3} T;   × 200 = 0.25 T','0.25 T, about 6000 times the Earth’s field, from one torch cell!')
Q('Let us argue',[('“A current always needs a battery to make a field.” Is it true for a permanent magnet?','A magnet has no battery, but its electrons spin and go round inside each atom. Those tiny currents never stop.'),
('Why does hammering or heating a magnet spoil it?','It shakes the lined-up domains and they turn in all directions again.'),
('A diamagnetic frog has floated in a laboratory! How?','Water is diamagnetic, so a very strong field that changes with height pushes it towards the weaker side, upwards. The push balanced the weight.')])
R('Three quick ones',[('Will a copper coin, an aluminium plate and a nickel ring be pulled by a fridge magnet?','Only the nickel ring, visibly'),
('The susceptibility of a gas is 2 × 10^{-6} at 300 K. What is it at 150 K?','4 × 10^{-6}'),
('Which core would you choose for a scrapyard crane: soft iron or steel? Why?','Soft iron. It must let go when the current is switched off.')])

H('How far does a wire reach?')
P('A thick power line hums above the street. Does it disturb the compass in your pocket?')
E('A power line 10 m above you carries 200 A. Find its field at your place. Compare with the Earth’s 4 × 10^{-5} T.','I = 200 A, a = 10 m','B = ⟨μ_0I¦2πa⟩ = 2 × 10^{-7} ⟨I¦a⟩','2 × 10^{-7} × ⟨200¦10⟩','4 × 10^{-6} T, one tenth of the Earth’s field. The needle turns by about 6°')
E('The two wires of a table lamp lie together in one cord, with equal and opposite currents. What field do they make 1 m away?','','the two fields are almost equal and opposite','they cancel','Nearly zero. That is why nearby cords do not disturb a compass')
TAB([['Change','Long wire','Centre of a coil','Long solenoid'],['current × 2','× 2','× 2','× 2'],['distance or radius × 2','× ⟨1¦2⟩','× ⟨1¦2⟩','no change'],['turns × 2 (same length)','—','× 2','× 2']])
R('Pocket sums',[('At what distance from a wire carrying 10 A is the field equal to 4 × 10^{-5} T?','a = ⟨2 × 10^{-7} × 10¦4 × 10^{-5}⟩ = 0.05 m'),
('A coil of 10 turns and radius 5 cm carries 0.5 A. Field at the centre?','⟨4π × 10^{-7} × 10 × 0.5¦0.1⟩ = 6.3 × 10^{-5} T'),
('A toroid has 1000 turns, a mean radius of 10 cm and a current of 2 A. Find the field in the ring.','⟨2 × 10^{-7} × 1000 × 2¦0.1⟩ = 4 × 10^{-3} T')])

H('Bending the path of an electron')
P('The aurora, an old television tube, the giant machines at CERN: all of them bend charged particles with magnets.')
E('An old television tube shoots electrons at 6 × 10^7 m s^{-1}. The Earth’s field across the beam is 4 × 10^{-5} T. What is the radius of the bend? How far does the beam shift in 30 cm?','m = 9.1 × 10^{-31} kg, e = 1.6 × 10^{-19} C','r = ⟨mv¦eB⟩,   shift ≈ ⟨d^2¦2r⟩','r = ⟨9.1 × 10^{-31} × 6 × 10^7¦1.6 × 10^{-19} × 4 × 10^{-5}⟩ = 8.5 m,   shift = ⟨0.09¦17⟩','about 5 mm. Turning the set round really moved the picture a little!')
E('A small cyclotron has a radius of 0.5 m and a field of 1.5 T. What is the greatest energy of a proton from it, in MeV?','q = 1.6 × 10^{-19} C, m = 1.67 × 10^{-27} kg','KE = ⟨q^2B^2r^2¦2m⟩','⟨(1.6 × 10^{-19} × 1.5 × 0.5)^2¦2 × 1.67 × 10^{-27}⟩ = 4.3 × 10^{-12} J','27 MeV. A straight machine would need 27 million volts; here a small voltage is used again and again')
Q('Stop and imagine',[('An electron enters a uniform field exactly along the lines. What path does it take?','A straight line. No force acts on it.'),
('A proton goes round in a field. Can it ever gain speed from this field?','No. The push is always sideways. It only turns.'),
('Why do cosmic particles mostly reach the poles and not the equator?','They wind round the Earth’s field lines in helices, and the lines come down at the poles.')])
R('Path finder',[('The magnetic field is doubled. What happens to the radius and the time of one round?','Both become half.'),
('An electron and a proton have the same speed in the same field. Whose circle is bigger, and how many times?','The proton’s, about 1836 times.')])

H('The push that drives the world')
P('Lay two strips of foil side by side, close together, and send a current through both from the same end. They pull towards each other. Send it opposite ways, and they jump apart.')
E('Two car battery cables, 5 cm apart and 1 m long, carry 100 A in opposite directions while starting. Find the force between them.','I_1 = I_2 = 100 A, r = 0.05 m, l = 1 m','F = ⟨μ_0I_1I_2¦2πr⟩ l','2 × 10^{-7} × ⟨10^4¦0.05⟩ × 1','0.04 N, a push equal to the weight of 4 g. You may see the cables twitch')
E('A toy motor has a coil of 50 turns, 2 cm × 3 cm, in a field of 0.1 T, with a current of 0.5 A. Find its greatest torque.','A = 6 × 10^{-4} m^2','τ = NIAB','50 × 0.5 × 6 × 10^{-4} × 0.1','1.5 × 10^{-3} N m. Small, but it works a thousand times a minute')
Q('Look inside',[('A motor coil would stop when its plane is perpendicular to the field. How does it keep going?','The split ring reverses the current at that very moment, so the torque stays in the same sense.'),
('How does a loudspeaker make sound?','The changing current in the coil makes it feel a changing force near the magnet. The coil shakes a paper cone, and the cone shakes the air.')])
R('A last handful',[('A meter of 100 Ω reads full scale at 1 mA. How will you make it read 1 V?','1000 − 100 = 900 Ω in series'),
('How will you make the same meter read 100 mA?','S = ⟨0.1¦0.099⟩ = 1.01 Ω in parallel'),
('An ideal ammeter is joined by mistake across a battery. What happens?','It has almost no resistance, so a huge current flows and it burns.'),
('Name five things in your house that would stop working if magnetism disappeared.','Fan, mixer, speaker, fridge door, bell, phone vibrator, washing machine … any five')])
