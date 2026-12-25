from lib import *
from math import *
add('title',mm('Induction and AC, faster'),True)
add('subt',mm('Slopes, signs and triangles'),True)
P('Two pictures solve almost the whole lesson. For induction: **emf is the slope of the flux graph**. For AC: **a right-angled triangle**. Each quick route has its reason and its limit beside it.')
H('Everything on one page')
TAB([['Quantity','Relation','Remember'],['emf','−N ⟨dΦ¦dt⟩','slope of Φ–t with the sign changed'],['charge','⟨NΔΦ¦R⟩','does not depend on time'],['moving rod','Blv','only the part of l across the motion'],['turning rod or disc','⟨1¦2⟩ Bωl^2','centre to rim'],['turning coil','NBAω sin ωt','90° behind the flux'],['solenoid L','μ_0n^2Al = ⟨μ_0N^2A¦l⟩','∝ N^2'],['energy | density','⟨1¦2⟩LI^2 | ⟨B^2¦2μ_0⟩','like ⟨1¦2⟩mv^2'],['transformer','⟨V_s¦V_p⟩ = ⟨N_s¦N_p⟩ = ⟨I_p¦I_s⟩','currents need 100% efficiency'],['X_L | X_C','ωL | ⟨1¦ωC⟩','up with f | down with f'],['impedance','√{R^2 + (X_L − X_C)^2}','3-4-5 triangles are common'],['resonance','ω = ⟨1¦√{LC}⟩','Z = R'],['power','V_{RMS}I_{RMS} cos φ = I_{RMS}^{2}R','only R eats power'],['Q-factor','⟨ω_rL¦R⟩ = ⟨ω_r¦width⟩','tall and sharp']])

H('Which way? In two seconds')
P('Do not start with formulas. Ask: is the flux **growing** or **falling**?',True)
L(['Growing: the induced field is **opposite** to the given field. Falling: it is in the **same** direction.','Then curl the right hand along the induced field.','Forces: a loop always resists. Whatever you do, it pushes the other way.'])
s=xs(56,6,6,5,9,9)+rc(12,14,24,22,'rgba(240,190,90,.35)',INK,.7)+ar(38,25,50,25,GRN,.8)+tx(24,26.5,'loop',z=3.8)
s+=ar(118,26,160,26,INK,.35)+ar(118,46,118,6,INK,.35)+tx(114,8,'i')+tx(163,27.5,'t')+pt('M118,26 L122,26 L122,14 L132,14 L132,26 L144,26 L144,38 L154,38 L154,26 L159,26',RED,.8)
FIG(s,163,50,'A loop crosses a field: current while entering, none inside, the opposite while leaving',.96)
E('A square loop of side a, resistance R, crosses a field B of width more than a at a steady speed v. Find the total heat produced.','emf = Bav only while entering and leaving','time for each = ⟨a¦v⟩','heat = 2 × ⟨(Bav)^2¦R⟩ × ⟨a¦v⟩','⟨2B^2a^3v¦R⟩')
D('A rod sliding down rails',[('A rod of mass m falls along two vertical rails joined by R, across a field B. The magnetic force is up:','F = BIl = ⟨B^2l^2v¦R⟩'),('It grows with v until it equals the weight. After that the speed is steady:','v_{max} = ⟨mgR¦B^2l^2⟩')])
P('On a slope of angle θ use mg sin θ in place of mg (field normal to the slope). **Limit:** friction is not included.')
T('A field that changes without anything moving')
P('If B changes inside a round region of radius R, a circular **electric field** appears around it. It is not made by charges, so its lines are closed loops.',True)
F('inside (r < R):  E = ⟨r¦2⟩ ⟨dB¦dt⟩       outside (r > R):  E = ⟨R^2¦2r⟩ ⟨dB¦dt⟩')
R('Quick round',[('Φ = (3t^2 + 2t) mWb links a 50-turn coil. Find the emf at t = 2 s.','50 × 14 mV = 0.7 V'),
('A rod of length l is moved with v at 30° to its own length, across B. Find the emf.','Blv sin 30° = ⟨Blv¦2⟩'),
('A coil of 100 turns and 5 Ω is pulled out of a field in 0.1 s and 4 mC flows. How much flows if it is done in 0.01 s?','4 mC'),
('A wheel with 10 metal spokes instead of 5 turns at the same rate. How does the emf change?','No change: spokes are in parallel'),
('B rises at 2 T s^{-1} in a region of radius 10 cm. Find E at 5 cm and at 20 cm from the centre.','0.05 and 0.05 V m^{-1}')])

H('Coils in circuits')
L(['**Series** (far apart): L = L_1 + L_2. **Parallel:** ⟨1¦L⟩ = ⟨1¦L_1⟩ + ⟨1¦L_2⟩.','**With mutual induction in series:** L_1 + L_2 ± 2M (+ if they help each other).','**Best possible M** = √{L_1L_2}; in general M = k√{L_1L_2}, with k between 0 and 1.','**At the moment of switching on**, a coil acts like an **open** wire. **After a long time** it acts like a **plain wire**. (A capacitor does just the opposite.)'])
D('How fast does the current grow?',[('With a battery ε, a resistor R and a coil L:','i = ⟨ε¦R⟩ (1 − e^{−Rt/L})'),('The time constant is τ = ⟨L¦R⟩. After τ the current is 63% of its final value.',''),('At the start the current is zero, but it grows fastest: ⟨di¦dt⟩ = ⟨ε¦L⟩.','')])
E('A 12 V battery, 6 Ω and 3 H are in series. Find the current and its rate of growth at the start, the final current, and the rate of growth when i = 1 A.','','ε = iR + L ⟨di¦dt⟩',['start: ⟨di¦dt⟩ = ⟨12¦3⟩ = 4 A s^{-1};   end: ⟨12¦6⟩ = 2 A','at 1 A: ⟨12 − 6¦3⟩ = 2 A s^{-1}'],'0 and 4 A s^{-1};  2 A;  2 A s^{-1}')
R('Quick round',[('Two coils have 4 H and 9 H, and k = 0.5. Find M.','0.5 × 6 = 3 H'),
('A solenoid is stretched to double its length without changing its turns. L becomes?','Half'),
('The energy in a coil is 0.4 J at 2 A. What is it at 4 A?','1.6 J'),
('A wire of fixed length is wound as one layer on a longer, thinner former. For the same length of wire and coil length 2l, how does L change? (L = ⟨μ_0 (wire length)^2¦4π l⟩)','Half')])

H('AC with one triangle')
P('Draw R along the base and X_L − X_C along the height. The slanting side is Z. Multiply every side by I and you have voltages. Multiply every side by I^2 and you have powers.',True)
s=''
for x0,(b,h,z) in zip((6,60,114),(('R','X','Z'),('V_R','V_L − V_C','V'),('P','reactive','VI'))):
    s+=ln(x0,30,x0+30,30,GRN,.9)+ln(x0+30,30,x0+30,8,BLU,.9)+ln(x0,30,x0+30,8,RED,.9)+tx(x0+15,36,b,GRN,z=4)+tx(x0+32,21,h,BLU,'start',3.7)+tx(x0+11,17,z,RED,z=4)+tx(x0+8.5,28.6,'φ',z=3.6)
s+=tx(51,45,'× I')+tx(105,45,'× I^{2}'.replace('^{2}','²'))+ar(40,41,64,41,INK,.3)+ar(94,41,118,41,INK,.3)
FIG(s,163,48,'One triangle, three uses',.97)
E('In a series RLC circuit the voltmeters read V_R = 40 V, V_L = 60 V and V_C = 30 V. The current is 2 A. Find the supply voltage, power factor and power.','','V = √{V_R^{2} + (V_L − V_C)^2}','√{40^2 + 30^2} = 50 V,   cos φ = ⟨40¦50⟩,   P = 40 × 2','50 V, 0.8 and 80 W. The readings do **not** simply add to 130 V')
E('A coil takes 4 A from 12 V DC and 2.4 A from 12 V, 50 Hz AC. Find its R, X_L and power on AC.','DC sees only R','R = ⟨12¦4⟩ = 3 Ω,   Z = ⟨12¦2.4⟩ = 5 Ω','X_L = √{25 − 9} = 4 Ω,   P = (2.4)^2 × 3','3 Ω, 4 Ω and 17.3 W')
T('Average and RMS of odd shapes')
TAB([['Wave (peak V_0)','Average of half cycle','RMS'],['full sine','⟨2V_0¦π⟩','⟨V_0¦√{2}⟩'],['half-wave rectified (whole cycle)','⟨V_0¦π⟩','⟨V_0¦2⟩'],['square (±V_0)','V_0','V_0'],['triangle or saw-tooth','⟨V_0¦2⟩','⟨V_0¦√{3}⟩']])
P('**DC and AC together:** i = I_0 + I_1 sin ωt has I_{RMS} = √{I_0^{2} + ⟨I_1^{2}¦2⟩}. Squares add; the mixed term averages to zero.')
R('Quick round',[('i = 3 + 4√{2} sin ωt. Find the RMS value.','√{9 + 16} = 5 A'),
('i = 3 sin ωt + 4 cos ωt. Find the RMS value.','Amplitude 5, so ⟨5¦√{2}⟩ = 3.54 A'),
('v = 200 sin (ωt + 60°), i = 2 sin (ωt + 0°). Find the power.','⟨200 × 2¦2⟩ cos 60° = 100 W'),
('In a series RC circuit X_C = R. The frequency is halved. What is the new tan φ?','2'),
('In a series RLC circuit the lamp is brightest at 100 Hz. L is made 4 times. For the brightest lamp again the frequency must be?','50 Hz')])

H('Resonance without tears')
L(['At resonance V_L = V_C = Q × V_{supply}, and Z = R. The current is in phase.','Below resonance the circuit is **capacitive**; above it, **inductive**.','Width of the peak: Δω = ⟨R¦L⟩. So Q = ⟨ω_r¦Δω⟩. More R gives a wider and lower peak, but the **same** resonant frequency.','Two frequencies f_1 and f_2 that give the same current satisfy f_1f_2 = f_r^{2}.'])
P('**LC oscillation.** q = Q_m cos ωt, I_m = ωQ_m. The energy in each field changes at **double** the frequency. It is shared equally at t = ⟨T¦8⟩.')
R('Quick round',[('R = 10 Ω, L = 0.1 H, C = 10 μF. Find ω_r and Q.','1000 rad s^{-1} and 10'),
('The current is the same at 40 Hz and 90 Hz. Find the resonant frequency.','60 Hz'),
('A 20 μF capacitor is charged to 50 V and joined to 0.2 H. Find the greatest current.','ω = 500, Q_m = 10^{-3} C, I_m = 0.5 A')])

H('Traps that catch even good students')
TAB([['It is easy to think','But in truth'],['zero flux means zero emf','a turning coil has its greatest emf when the flux is zero'],['induced current always opposes the field','it opposes the **change** of the field'],['a transformer raises power','it only trades voltage for current'],['V_L can never be more than the supply','at resonance it can be Q times'],['RMS is always 0.707 of the peak','only for a sine wave'],['power factor 0 means no current','the current flows, but does no net work'],['a coil opposes current','it opposes a **change** of current'],['emf in a coil needs a closed circuit','only the current does']])

H('Now race the clock')
P('The first ten should take about a minute each. The later ones need two ideas together. Try every one before you look.')
R('Warm up',[('The flux falls from 1 Wb to 0.1 Wb in 0.1 s. The emf is  (a) 9  (b) 10  (c) 1  (d) 0.9  V','(a)'),
('A coil of L = 2 H has i = 2 sin (t^2). The energy when i = 2 A is  (a) 1  (b) 2  (c) 4  (d) 8  J','(c)'),
('The core of a transformer is laminated to reduce  (a) hysteresis  (b) eddy currents  (c) copper loss  (d) flux leakage','(b)'),
('The unit H Ω^{-1} is that of  (a) current  (b) time  (c) flux  (d) energy','(b). It is ⟨L¦R⟩'),
('An ideal 1 : 10 step-up transformer takes 5 A. The secondary current is  (a) 50  (b) 5  (c) 0.5  (d) 0.05  A','(c)'),
('At resonance of a series RLC circuit, the power factor is  (a) 0  (b) 0.5  (c) 0.707  (d) 1','(d)'),
('A capacitor of reactance X at 50 Hz has at 200 Hz the reactance  (a) 4X  (b) ⟨X¦4⟩  (c) 2X  (d) ⟨X¦2⟩','(b)'),
('A magnet falls through a long copper tube. After some time its speed becomes  (a) zero  (b) steady  (c) greater and greater  (d) up and down','(b)'),
('v = 200√{2} sin 100t across 1 μF. The meter in series reads  (a) 10  (b) 20  (c) 40  (d) 80  mA','(b). ωCV = 100 × 10^{-6} × 200'),
('A coil turns at a steady rate in a uniform field. The emf leads or lags the flux by  (a) 0°  (b) 45°  (c) 90°  (d) 180°','(c)')])
R('A little steeper',[('A rod of 1 m turns at 10 rad s^{-1} about its middle point in 0.2 T. Find the emf between its two ends, and between the middle and an end.','0 between the ends; ⟨1¦2⟩ × 0.2 × 10 × 0.25 = 0.25 V'),
('A wire loop of area 0.02 m^2 and 2 Ω is in B = 0.3 sin 100t. Find the greatest current.','⟨0.02 × 0.3 × 100¦2⟩ = 0.3 A'),
('A 60 W, 120 V lamp must run on 240 V, 50 Hz. What inductance is needed in series?','I = 0.5 A; V_L = √{240^2 − 120^2} = 208 V; X_L = 416 Ω; L = 1.32 H'),
('In a series RLC circuit R = 3 Ω, X_L = 8 Ω, X_C = 4 Ω on 100 V RMS. Find the power.','Z = 5, I = 20 A, P = 1200 W'),
('A small ring of radius r is at the centre of a big ring of radius R, in the same plane. Find M.','Φ = ⟨μ_0I¦2R⟩ πr^2, so M = ⟨μ_0πr^2¦2R⟩'),
('A power line has 10 Ω and carries 1 MW. What voltage keeps the loss within 1%?','Loss 10^4 = I^2 × 10, I = 31.6 A, V = 31.6 kV'),
('A circuit has 0.1 H and 25 μF. A charge of 5 mC is on the capacitor at first. Find the total energy and the greatest current.','⟨(5 × 10^{-3})^2¦5 × 10^{-5}⟩ = 0.5 J; I_m = √{⟨2 × 0.5¦0.1⟩} = 3.16 A'),
('The power factor of an R–L circuit is ⟨1¦√{2}⟩ at frequency f. Find it at 2f.','X = 2R: ⟨1¦√{5}⟩ = 0.45')])
R('For the brave',[('A square loop of side a moves away from a long wire carrying I with speed v. Its near side is at x. Find the emf.','⟨μ_0Iav¦2π⟩ (⟨1¦x⟩ − ⟨1¦x + a⟩) = ⟨μ_0Ia^2v¦2πx(x + a)⟩'),
('A rod of mass m and length l slides without friction on level rails joined by R in a field B. It is given speed v_0. How far does it go?','m dv = −⟨B^2l^2¦R⟩ dx, so x = ⟨mv_0R¦B^2l^2⟩'),
('Find the mutual inductance of a long wire and a square loop of side a, with its near side at a distance a.','⟨μ_0a¦2π⟩ ln 2'),
('In a series circuit V_R = 30, V_L = 50 and V_C = 10 V. The capacitor is shorted out. Find the new V_R if the supply is the same.','V = 50 V. New ratio R : X_L = 3 : 5, Z ∝ √{34}. V_R = 50 × ⟨3¦5.83⟩ = 25.7 V'),
('**Assertion:** The energy of the magnetic field in an LC circuit is greatest when the capacitor is empty. **Reason:** The total energy stays the same. (Both true and explained / both true, not explained / only one true?)','Both are true and the reason explains it.')])
