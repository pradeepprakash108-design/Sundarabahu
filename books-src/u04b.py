from lib import *
from math import *
add('title',mm('Induction and AC, in play'),True)
add('subt',mm('Falling magnets, clever stoves and the wave in your wall'),True)
P('Everything in this book is already in your house: the stove, the doorbell, the charger, the radio, the card you tap at a shop. Guess first, then calculate. Every answer waits at the end.')
H('Making current with your own hands')
P('Wind about 100 turns of thin insulated wire on a matchbox-sized paper tube, and join the ends to a small LED or a sensitive meter. Shake a strong magnet in and out. The faster you shake, the brighter it blinks. A shake torch has nothing more in it.')
E('Your coil has 300 turns, each of area 2 cm^2. The magnet changes the field through it by 0.05 T in 0.01 s. Will an LED that needs 2 V light up? What if you use 2000 turns?','A = 2 × 10^{-4} m^2','ε = NA ⟨ΔB¦Δt⟩','300 × 2 × 10^{-4} × ⟨0.05¦0.01⟩ = 0.3 V;   for 2000 turns: 2 V','0.3 V: no. With 2000 turns it just lights up. Now you know why such coils have thousands of turns')
E('A cyclist’s wheel has metal spokes 30 cm long and turns 3 times a second in a field of 4 × 10^{-5} T. Find the emf between the axle and the rim.','ω = 6π = 18.8 rad s^{-1}','ε = ⟨1¦2⟩ Bωl^2','⟨1¦2⟩ × 4 × 10^{-5} × 18.8 × 0.09','3.4 × 10^{-5} V. The Earth charges your wheel, but far too little to feel')
Q('What if …',[('… the magnet falls through a coil whose ends are not joined?','An emf appears but no current flows. So nothing opposes the magnet, and it falls freely.'),
('… the magnet falls through the coil: how many times does the needle kick?','Twice, in opposite directions: once when it comes in and once when it goes out. The second kick is stronger and shorter, because the magnet is faster.'),
('… you tap a bank card on a machine? There is no battery in the card.','The machine makes a rapidly changing magnetic field. A thin coil in the card feels it, and the induced emf wakes up the chip.')])
R('Guess, then check',[('A square loop falls out of a magnetic field, flat side first. Does it fall faster or slower than a stone while it is leaving?','Slower. The induced current pulls it back.'),
('The magnet is moved into the coil at half the speed. How do the emf and the total charge that flows change?','The emf is half, but the charge is the same, q = ⟨NΔΦ¦R⟩'),
('A train of steel runs over a coil buried near the track. How can this tell the station that a train has come?','The metal changes the inductance of the coil, so the current in it changes.')])

H('The stove that burns nothing')
P('Keep a paper between the vessel and an induction stove. The water boils and the paper does not burn. The fire is in the **vessel**.')
E('An induction stove of 1500 W is 85% efficient. How long does it take to boil 1 litre of water from 30 °C? (4200 J for 1 kg and 1 °C)','heat needed = 1 × 4200 × 70 = 294 000 J','t = ⟨heat¦useful power⟩','useful power = 0.85 × 1500 = 1275 W,   t = ⟨294 000¦1275⟩','231 s, under four minutes. A gas flame wastes more than half its heat into the air')
Q('Look inside',[('Why do copper and aluminium vessels hardly work on an ordinary induction stove, though they conduct so well?','They are not ferromagnetic, and their resistance is so small that the eddy currents make little heat (I^2R). Steel with iron in it is magnetic and has more resistance.'),
('Your train slows down smoothly with no screech. What kind of brake could it be?','An eddy current brake. Nothing rubs, so nothing wears out. But it becomes weak at low speed, so a normal brake is still needed at the end.')])

H('A coil that keeps a secret store')
P('Join a cell to a coil and then break the circuit in the dark. You may see a tiny spark. The energy in the magnetic field had to go somewhere.')
E('A car makes its spark with a coil. The current in a 5 mH coil falls from 4 A to 0 in 0.1 ms. Find the energy stored and the emf.','L = 5 × 10^{-3} H','U = ⟨1¦2⟩ LI^2,   ε = L ⟨ΔI¦Δt⟩','U = ⟨1¦2⟩ × 5 × 10^{-3} × 16,   ε = 5 × 10^{-3} × ⟨4¦10^{-4}⟩','0.04 J and 200 V, from a 12 V battery! A second coil with many more turns raises it to over 20 000 V')
TAB([['Change in a solenoid','L becomes'],['turns doubled, same length','4 times'],['length doubled, same total turns','half'],['radius doubled','4 times'],['current doubled','no change'],['iron core put in','hundreds of times']])
R('Three quick ones',[('An inductor and a resistor carry the same steady current. Which of them has a voltage across it, if the coil has no resistance?','Only the resistor'),
('Two coils of 3 H and 6 H, far apart, are joined in series. What is the total?','9 H, like resistors'),
('Where is the energy of a charged capacitor, and where is that of a coil with current?','In the electric field; in the magnetic field')])

H('Reading the wave in the wall')
P('In our homes the voltage goes +325, 0, −325, 0 … fifty times a second. A bulb goes off **100 times** in a second! Your eyes are too slow to see it.')
s=acaxes(16,26,120,19,'volt','ms',0)+sn(16,26,120,19,0,2)+''.join(ln(16+30*i,25,16+30*i,27,INK,.3)+tx(16+30*i,31.5 if i%4 in(1,2) else 31.5,str(10*i),z=3.5) for i in range(1,5))+ln(16,7,140,7,INK,.2,'1.2 1.2')+tx(146,8.4,'325',z=3.6)+ln(16,12.6,140,12.6,GRN,.35,'1.2 1.2')+tx(146,14.4,'230',GRN,z=3.6)
FIG(s,158,52,'The green line is the steady voltage that would heat just as well')
E('A 230 V, 60 W bulb is on AC mains. Find the RMS current, the peak current and the greatest power at any instant.','V_{RMS} = 230 V, P = 60 W','I_{RMS} = ⟨P¦V⟩,   I_m = √{2} I_{RMS},   p_{max} = V_mI_m','I_{RMS} = ⟨60¦230⟩ = 0.26 A,   I_m = 0.37 A,   p_{max} = 325 × 0.37','0.26 A, 0.37 A and 120 W: just double the average')
Q('Let us argue',[('Mani says, “A 230 V DC line and a 230 V AC line give the same shock.” Is he right?','No. The AC touches 325 V, and at 50 Hz it makes the muscles grip. AC is more dangerous at the same RMS value.'),
('Why does a charger or an adaptor hum softly?','The core is magnetised and demagnetised 100 times a second, and its sheets shake a little.')])
R('Your turn with waves',[('v = 100 sin 628t. Find the peak, the RMS value and the frequency.','100 V, 70.7 V, 100 Hz'),
('A current is steady at 3 A for half the time and zero for the other half. Find its average and RMS values over the cycle.','1.5 A and √{4.5} = 2.12 A')])

H('Coils and capacitors at different speeds')
P('Think of a speaker box with two speakers. The small one must get only the high notes and the big one only the low notes. A capacitor and a coil do the sorting.')
TAB([['Frequency','X_L of 10 mH','X_C of 10 μF'],['50 Hz (low)','3.1 Ω','318 Ω'],['500 Hz','31 Ω','32 Ω'],['5000 Hz (high)','314 Ω','3.2 Ω']])
P('So we put the **capacitor** in series with the small speaker (it stops low notes) and the **coil** in series with the big one (it stops high notes).')
E('In the table the two reactances cross near 500 Hz. Find the exact frequency.','L = 10 mH, C = 10 μF','f = ⟨1¦2π√{LC}⟩','⟨1¦2π √{10^{-2} × 10^{-5}}⟩ = ⟨1¦2π × 3.16 × 10^{-4}⟩','503 Hz: the resonant frequency')
E('A radio has a coil of 0.2 mH. What capacitance will tune it to a station at 1000 kHz?','L = 2 × 10^{-4} H, f = 10^6 Hz','C = ⟨1¦4π^2f^2L⟩','⟨1¦4 × 9.87 × 10^{12} × 2 × 10^{-4}⟩','1.27 × 10^{-10} F = 127 pF')
E('A tube light of 40 W on 230 V takes 0.4 A because of its choke. Find the power factor. A capacitor corrects it to 1. What current is needed then?','','cos φ = ⟨P¦VI⟩','⟨40¦230 × 0.4⟩ = 0.43;   I = ⟨40¦230⟩','0.43, and then only 0.17 A. Factories pay a fine for a poor power factor, because the extra current heats the lines for nothing')
R('A last handful',[('A heater coil gives 1000 W on 100 V DC. On 100 V AC it gives only 640 W. What has the coil besides resistance? Find its impedance.','Inductance. R = 10 Ω; I = √{64} = 8 A; Z = 12.5 Ω'),
('A transformer for a mobile charger changes 230 V to 5 V and gives 2 A. Find the least current it can take from the mains.','⟨10¦230⟩ = 0.043 A'),
('In an LC circuit T = 8 ms. At t = 0 the capacitor is full. When is it empty for the first time? When is it full again with the same sign?','2 ms; 8 ms'),
('Name three things in your house that have a transformer and three that have a motor.','Charger, inverter, doorbell, stabiliser …; fan, mixer, pump, washing machine …')])
