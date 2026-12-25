from lib import *
from math import *
add('title',mm('Electronics, faster'),True)
add('subt',mm('ON or OFF, 0 or 1: decide first, calculate later'),True)
P('Questions here are quick if you **decide first**. Is the diode ON or OFF? Is the transistor in the active region? Which input makes this gate shout? Each quick route has its reason and its limit.')
H('Everything on one page')
TAB([['Thing','Relation','Quick view'],['carriers','n_en_h = n_i^{2}','more electrons, fewer holes'],['conductivity','σ = e(n_eμ_e + n_hμ_h)','μ_e > μ_h'],['LED and photodiode','λ = ⟨1240¦E_g⟩ nm','photon must be ≥ E_g'],['diode','V_{Si} = 0.7 V, V_{Ge} = 0.3 V','r = ⟨ΔV¦ΔI⟩'],['half wave','ripple f, mean ⟨V_m¦π⟩','40.6%'],['full wave','ripple 2f, mean ⟨2V_m¦π⟩','81.2%'],['transistor','I_E = I_B + I_C','β = ⟨α¦1 − α⟩'],['CE amplifier','A_v = β ⟨R_C¦R_i⟩','180° turned'],['power gain','β^2 ⟨R_C¦R_i⟩ = βA_v',''],['oscillator','Aβ = 1','f = ⟨1¦2π√{LC}⟩'],['tower','d = √{2Rh}','d(km) ≈ 3.57√{h(m)}'],['AM index','μ = ⟨E_s¦E_c⟩ = ⟨max − min¦max + min⟩','sidebands f_c ± f_s']])

H('Doping sums')
P('In a doped crystal n_en_h stays equal to n_i^{2}, because recombination and generation must balance. **Limit:** at a fixed temperature.')
E('Pure silicon has 1.5 × 10^{16} electrons and holes per m^3. Phosphorus is added, 4.5 × 10^{22} atoms per m^3. Find the electrons and holes.','each donor gives one electron','n_e ≈ N_D,   n_h = ⟨n_i^{2}¦n_e⟩','⟨(1.5 × 10^{16})^2¦4.5 × 10^{22}⟩','n_e = 4.5 × 10^{22}, n_h = 5 × 10^9 per m^3')
R('Quick round',[('Which photons can a photodiode of E_g = 2.5 eV detect: 600 nm or 450 nm?','450 nm (2.76 eV)'),
('In pure silicon μ_e : μ_h = 3 : 1. What part of the current is due to electrons?','⟨3¦4⟩'),
('With aluminium added, 5 × 10^{22} per m^3 (n_i = 1.5 × 10^{16}), find the number of electrons.','4.5 × 10^9 per m^3')])

H('Diodes: ON or OFF')
L(['Compare the potentials at the two ends with the diode **removed**. If p is higher by the barrier voltage, it is ON.','ON: replace it by a wire (ideal) or by a 0.7 V cell (silicon). OFF: cut it out.','**Two diodes side by side** towards the same point: the one with the higher p-side (or the smaller barrier) wins and switches the other off.','**Zener:** take it out and find the voltage across its place. If it is less than V_Z, it stays asleep.'])
s=wr((14,18),(14,10),(24,10))+rz(24,10,50,10,'1 kΩ')+wr((50,10),(104,10))+dio(70,40,70,10,'z')+rz(104,10,104,40,'R_L',7,1.5)+wr((104,40),(14,40),(14,34))+cel(14,18,14,34,'20 V',-9,1.5,3.6)+tx(80,26.4,'10 V',z=3.8)
E('In the figure R_L = 500 Ω. Find the Zener current. What if R_L = 2 kΩ?','without the Zener: V = 20 × ⟨R_L¦R_L + 1000⟩','R_L = 500: 6.7 V < 10 V → asleep.   R_L = 2000: 13.3 V > 10 V → working','I = ⟨10¦1000⟩ = 10 mA,  I_L = ⟨10¦2000⟩ = 5 mA','0 in the first case; 5 mA in the second')
FIG(s,130,45,'Wake-up test: remove the Zener and look')
R('Quick round',[('A Si and a Ge diode are in parallel, both forward biased, with 12 V and 5 kΩ. Voltage across them?','0.3 V: the Ge diode wins'),
('Half wave rectifier with V_m = 31.4 V: mean output?','10 V'),
('Four diodes in a bridge. Peak of the secondary is V_m. What must each diode bear in reverse?','V_m (centre tap: 2V_m)')])

H('Transistors by ratio')
D('Gain of the CE amplifier',[('Input change: ΔV_i = ΔI_B R_i. Output change: ΔV_o = −ΔI_C R_C. Divide:','A_v = −β ⟨R_C¦R_i⟩'),('Power gain is current gain times voltage gain:','A_p = β × βR_C ÷ R_i = β^2 ⟨R_C¦R_i⟩')])
P('**DC check:** I_B = ⟨V_{BB} − 0.7¦R_B⟩, then I_C = βI_B. If I_CR_C comes out **more** than V_{CC}, the transistor is saturated: I_C is really ⟨V_{CC}¦R_C⟩ and β no longer applies.')
E('V_{CC} = 10 V, R_C = 1 kΩ, R_B = 100 kΩ from 10 V, β = 200, V_{BE} neglected. Find I_C.','I_B = 0.1 mA','βI_B = 20 mA would need a drop of 20 V, more than V_{CC}','so it is saturated:  I_C = ⟨10¦1000⟩','10 mA, not 20 mA')
R('Quick round',[('β = 50, R_C = 2 kΩ, R_i = 500 Ω. Find A_v and A_p.','200 and 10 000'),
('α changes from 0.98 to 0.99. β changes from … to …','49 to 99'),
('I_E = 10 mA and 98% of the electrons reach the collector. I_B?','0.2 mA'),
('Two stages of voltage gain 20 and 30. Total? Phase between input and output?','600; in phase (360°)')])

H('Gates without a table')
L(['**One look:** AND shouts only for all 1. OR is silent only for all 0. NAND is silent only for all 1. NOR shouts only for all 0. Ex-OR shouts for different.','**Bubbles:** two bubbles on one wire cancel. A bubble pushed through a gate turns AND into OR.','**Timing diagrams:** test only the places where the output changes.','**Useful:** A + AB = A;  A(A + B) = A;  A + \\b{A}B = A + B;  A ⊕ A = 0;  A ⊕ 1 = \\b{A}.','**Universal count:** with NAND gates NOT needs 1, AND 2, OR 3, NOR 4, Ex-OR 4.'])
s=gin('nand',20,8)+gate('nand',20,8)+wr((33,8),(42,8),(42,15.4),(56,15.4))+gin('nand',20,28)+gate('nand',20,28)+wr((33,28),(42,28),(42,20.6),(56,20.6))+gate('nand',56,18)+gout('nand',56,18)
s=s.replace(tx(9.4,26.7,'A',a='end',z=3.8),tx(9.4,26.7,'C',a='end',z=3.8)).replace(tx(9.4,31.9,'B',a='end',z=3.8),tx(9.4,31.9,'D',a='end',z=3.8))
E('Find Y for this network of three NAND gates.','','push the bubble of the last gate back: NAND = bubbled OR','the bubbles cancel','Y = AB + CD')
FIG(s,95,36,'Three equal gates do the work of AND, AND, OR')
R('Quick round',[('Y = \\b{\\b{A} + \\b{B}}. Which gate?','AND'),
('A = 1100, B = 1010 (one after another in time). Write the output of NOR and Ex-OR.','0001; 0110'),
('Which inputs make Y = A·\\b{B} + C zero always? (choose C)','C = 0, and not (A = 1, B = 0)'),
('How many different gates (functions) of two inputs are possible?','2^4 = 16')])

H('Signals and towers')
L(['An antenna must be about **⟨λ¦4⟩** long. For 1 kHz sound that is 75 km! With a 1 MHz carrier it is 75 m. This is one reason for modulation.','**AM:** the wave has f_c, f_c + f_s and f_c − f_s. Bandwidth = 2f_s. For no distortion μ must not exceed 1.','**Highest sky wave:** critical frequency f = 9√{N_{max}}.','**Range:** if the height becomes n times, the range becomes √{n} times, the area n times.'])
R('Quick round',[('A 1 MHz carrier is modulated by 5 kHz. What frequencies are in the wave? Bandwidth?','995, 1000, 1005 kHz; 10 kHz'),
('An AM wave swings between 12 V and 4 V. Find μ.','0.5'),
('A tower’s range must be doubled. The height must be?','4 times'),
('N_{max} = 10^{12} per m^3. Critical frequency?','9 MHz')])

H('Traps that catch even good students')
TAB([['It is easy to think','But in truth'],['p-type has a positive charge','it is neutral'],['the barrier is measured by a voltmeter joined to an unbiased diode','it reads zero: the contacts cancel it'],['depletion region is wider on the heavily doped side','wider on the **lightly** doped side'],['LED works in reverse bias','forward; the photodiode in reverse'],['more β is always I_C = βI_B','not in saturation'],['the base current is large as the base is in the middle','it is the smallest'],['output of CE is in phase','opposite phase'],['an oscillator needs an input signal','only DC power'],['NAND of equal inputs gives the input','gives its complement'],['ionosphere turns back TV waves','they pass through it']])

H('Now race the clock')
P('The first ten should take about a minute each. The later ones need two ideas together. Try every one before you look.')
R('Warm up',[('Doping silicon with indium gives  (a) n-type  (b) p-type  (c) an insulator  (d) a metal','(b)'),
('In reverse bias the depletion region  (a) narrows  (b) widens  (c) vanishes  (d) is the same','(b)'),
('A full wave rectifier on 60 Hz has an output ripple of  (a) 30  (b) 60  (c) 120  (d) 240  Hz','(c)'),
('α = 0.95 gives β =  (a) 9.5  (b) 19  (c) 95  (d) 0.95','(b)'),
('The gate whose output is 1 only for A = B = 0 is  (a) AND  (b) OR  (c) NAND  (d) NOR','(d)'),
('A Zener diode is used as  (a) amplifier  (b) rectifier  (c) regulator  (d) oscillator','(c)'),
('The most heavily doped part of a transistor is  (a) base  (b) emitter  (c) collector  (d) all equal','(b)'),
('Waves of 100 MHz travel as  (a) ground  (b) sky  (c) space  (d) sound  waves','(c)'),
('A solar cell’s light energy must be  (a) less than  (b) at least  (c) half of  (d) unrelated to  the gap','(b)'),
('1 + 1 in Boolean algebra is  (a) 2  (b) 10  (c) 1  (d) 0','(c)')])
R('A little steeper',[('A silicon diode, 200 Ω and a 3 V battery are in series. What power does the diode use?','I = 11.5 mA, P = 0.7 × 11.5 = 8 mW'),
('A Zener of 5.6 V, 0.28 W is used. The greatest safe Zener current is?','50 mA'),
('In a CE amplifier a change of 20 mV at the input changes I_B by 20 μA and I_C by 2 mA. R_C = 5 kΩ. Find β, R_i and A_v.','100, 1 kΩ, 500'),
('V_{CE} at the Q point is 5 V, V_{CC} = 10 V, I_C = 2 mA. Find R_C.','2.5 kΩ'),
('Simplify Y = A·B + A·\\b{B} + \\b{A}·B.','A + B'),
('The LC tank has 1 mH and 100 pF. Find f.','⟨1¦2π√{10^{-13}}⟩ = 503 kHz'),
('Two towers are 32 m high each. Greatest distance for line of sight?','2 × √{2 × 6.4 × 10^6 × 32} = 40.5 km'),
('Electron mobility 0.4, hole mobility 0.2 m^2 V^{-1} s^{-1}, n_i = 2.5 × 10^{19} m^{-3}. Find the conductivity.','1.6 × 10^{-19} × 2.5 × 10^{19} × 0.6 = 2.4 Ω^{-1} m^{-1}')])
R('For the brave',[('Three ideal diodes with p-sides at 5 V, 3 V and 1 V have their n-sides joined to a resistor going to 0 V. Find the output voltage.','5 V; the others are OFF (this is an OR gate)'),
('The same three diodes are reversed and the resistor goes to 5 V. Output?','1 V: the lowest wins (an AND gate)'),
('A full wave rectifier feeds 1 kΩ; each diode has 10 Ω. The secondary is 100 V RMS to the centre tap. Find the mean current.','⟨2 × 141.4¦π × 1010⟩ = 89 mA'),
('How many NOR gates make an AND gate?','3'),
('**Assertion:** An oscillator is an amplifier with positive feedback. **Reason:** The feedback makes up for the energy lost in the tank circuit. (Both true and explained / both true, not explained / only one true?)','Both are true and the reason explains it.')])
