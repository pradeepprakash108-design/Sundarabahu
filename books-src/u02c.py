from lib import *
from math import *
add('title',mm('Current Electricity, faster'),True)
add('subt',mm('See the circuit, skip the algebra'),True)
P('Most circuit questions look long and are really short. The skill is to **see** what is equal, what is zero and what cancels. Every quick route here has its reason beside it, and also the place where it stops working.')
H('Everything on one page')
TAB([['Quantity','Relation','Quick view'],['current','I = neAv_d','same everywhere in a series path'],['drift speed','v_d = ⟨eEτ¦m⟩ = ⟨I¦neA⟩','thin part: faster'],['resistance','ρ ⟨l¦A⟩ = ρ ⟨l^2¦volume⟩ = ρ ⟨volume¦A^2⟩','fixed volume: R ∝ l^2 ∝ r^{−4}'],['temperature','R_2 = R_1 [1 + α(T_2 − T_1)]','metals up, semiconductors down'],['power','VI = I^2R = ⟨V^2¦R⟩','series: I^2R.   parallel: ⟨V^2¦R⟩'],['cell','V = ε − Ir','charging: ε + Ir'],['bridge','⟨P¦Q⟩ = ⟨R¦S⟩','rub out the middle arm'],['potentiometer','ε ∝ l','zero current from the cell']])

H('Small changes, no recalculation')
P('A wire of fixed volume is stretched. As R = ρ ⟨l^2¦volume⟩, R depends on l^2 alone.',True)
BOX('stretch n times:  R′ = n^2R       small stretch:  ⟨ΔR¦R⟩ = 2 ⟨Δl¦l⟩')
P('**Why 2?** For a small change x, (1 + x)^2 ≈ 1 + 2x. **Limit:** use it only below about 5%. For a 20% stretch, do (1.2)^2 = 1.44, a rise of 44%, not 40%.')
E('A wire is stretched by 0.5%. By how much does its resistance change? What if it is stretched by 10%?','','small: 2 × percentage.   large: square it','0.5% → 1%;   (1.1)^2 = 1.21','1% and 21%')
E('Two wires of the same material have masses in the ratio 3 : 2 and lengths in the ratio 1 : 2. Find the ratio of their resistances.','','R ∝ ⟨l¦A⟩ and mass ∝ lA,   so   R ∝ ⟨l^2¦mass⟩','⟨1^2¦3⟩ : ⟨2^2¦2⟩ = ⟨1¦3⟩ : 2','1 : 6')
T('Two metals that cancel each other')
P('Join a metal (α_1 positive) and a carbon rod (α_2 negative) in series. The total does not change with temperature if the rise of one equals the fall of the other: R_1α_1 = R_2|α_2|. For any two in series and in parallel:',True)
F('α_S = ⟨R_1α_1 + R_2α_2¦R_1 + R_2⟩       α_P = ⟨R_2α_1 + R_1α_2¦R_1 + R_2⟩')
R('Quick round',[('The radius of a wire is halved by drawing it (same volume). R becomes how many times?','R ∝ r^{−4}: 16 times'),
('A wire has 5 Ω at 50 °C and 6 Ω at 100 °C. Find its resistance at 0 °C.','Straight line: 1 Ω for 50 °C, so 4 Ω'),
('A cylinder of 8 Ω is melted and made into one with half the radius. New resistance?','128 Ω')])

H('What is joined to what?')
P('Never trust the drawing. **Name the points.** Any two points joined by plain wire get the same name. Then redraw.')
L(['**Equal potentials:** if two points are at the same potential, you may join them or cut the link between them. Nothing changes.','**Mirror line:** if a circuit is the same on both sides of the line joining the battery points, matching points have equal potentials.','**A plain wire across a resistor** kills it: no voltage, no current.'])
s=dot(12,20)+rz(12,20,34,20,'R')+rz(34,20,56,20,'R')+rz(56,20,78,20,'R')+tx(86,21.5,'…')+rz(34,20,34,42,'R',5,1.5)+rz(56,20,56,42,'R',5,1.5)+rz(78,20,78,42,'R',5,1.5)+ln(12,42,84,42)+dot(12,42)+tx(8,18,'A')+tx(8,45,'B')
s+=rz(104,24,128,6,'R',-5,-2)+rz(128,6,152,24,'R',5,-2)+rz(104,24,128,42,'R',-5,5)+rz(128,42,152,24,'R',5,5)+rz(128,6,128,42,'R',5,1.5)+dot(104,24)+dot(152,24)
FIG(s,160,49,'Left: a ladder without end. Right: a diamond with a useless middle')
E('Find the resistance between A and B of the endless ladder, where every resistor is R.','','remove one step: the rest is still the same endless ladder X','X = R + ⟨RX¦R + X⟩   so   X^2 − RX − R^2 = 0','X = ⟨1 + √{5}¦2⟩ R = 1.62R')
P('**A cube of 12 equal resistors.** Send a current 6 in at a corner. It splits 2, 2, 2, then each into 1, 1, and joins again. From this: body diagonal ⟨5R¦6⟩, face diagonal ⟨3R¦4⟩, one edge ⟨7R¦12⟩.')
T('The method that solves almost any circuit')
D('Give each point a height',[('Call one point 0 V. Write the potentials you know. Name the unknown one x.',''),('At that point, the currents going out add to zero:','⟨x − V_1¦R_1⟩ + ⟨x − V_2¦R_2⟩ + ⟨x − V_3¦R_3⟩ = 0'),('One equation, one unknown. Then every current follows.','')])
E('Batteries of 12 V and 6 V (− sides joined at 0 V) feed a common point through 2 Ω and 3 Ω. A 6 Ω resistor goes from that point to 0 V. Find its current.','unknown potential x','⟨x − 12¦2⟩ + ⟨x − 6¦3⟩ + ⟨x¦6⟩ = 0','multiply by 6:  3x − 36 + 2x − 12 + x = 0   so   6x = 48','x = 8 V, I = ⟨8¦6⟩ = 1.33 A. Kirchhoff’s loops would need two equations')
R('Quick round',[('Five equal resistors R form a diamond with a middle arm. Find the resistance across the ends.','R. The middle arm is useless.'),
('A wire of 24 Ω is bent into a circle. Two points a quarter of the circle apart are used. Find the resistance.','⟨6 × 18¦24⟩ = 4.5 Ω'),
('n equal resistors have S in series and P in parallel. Find ⟨S¦P⟩.','⟨nR¦⟨R¦n⟩⟩ = n^2'),
('In a balanced bridge the middle arm of 10 Ω is replaced by 1000 Ω. What changes?','Nothing')])

H('Bulbs and heaters in one line each')
P('Rated power P means R = ⟨V^2¦P⟩. Put that in the series and parallel rules, and R disappears:',True)
BOX('series:  ⟨1¦P⟩ = ⟨1¦P_1⟩ + ⟨1¦P_2⟩       parallel:  P = P_1 + P_2')
S('P_1 and P_2 are ratings at the same supply voltage. The rule fails if the ratings are for different voltages.')
D('Two coils, one kettle',[('The same heat H is needed each time: H = P_1t_1 = P_2t_2. So P ∝ ⟨1¦t⟩. Put this in the two rules:','series: t = t_1 + t_2       parallel: ⟨1¦t⟩ = ⟨1¦t_1⟩ + ⟨1¦t_2⟩')])
E('One coil boils a kettle in 10 minutes and another in 15 minutes. Find the time with both in series and with both in parallel.','','series: add.   parallel: ⟨t_1t_2¦t_1 + t_2⟩','25;   ⟨10 × 15¦25⟩','25 minutes and 6 minutes')
E('Three equal bulbs: A alone in the main line, then B and C in parallel. Compare their brightness. What happens if C is removed?','current in A = I, in B and C = ⟨I¦2⟩','P = I^2R','4 : 1 : 1.   Without C: total 1.5R becomes 2R','A becomes dimmer (current falls to ⟨3¦4⟩), and B becomes brighter (from ⟨I¦2⟩ to ⟨3I¦4⟩)')
P('**A small fall in voltage.** As P ∝ V^2, a 2% fall in voltage gives about a 4% fall in power. For a 10% fall use (0.9)^2 = 0.81.')
R('Quick round',[('Three bulbs of 60 W are in series on their rated voltage. Total power?','⟨60¦3⟩ = 20 W'),
('A heater coil is cut in half and one half is used on the same mains. Power?','Double'),
('25 W and 100 W bulbs (220 V) are in series on 440 V. Which fuses?','R ratio 4 : 1, so the 25 W gets 352 V. It fuses.')])

H('Cells: who gets the most out?')
D('The most power outside',[('The power in R is:','P = ( ⟨ε¦R + r⟩ )^2 R'),('It is small when R is tiny (no voltage left) and small when R is huge (no current). It is greatest in between, when:','R = r,     P_{max} = ⟨ε^2¦4r⟩')])
L(['At that point only **half** of the energy reaches R. So it is good for signals but bad for power stations.','**Same power from two resistors:** if R_1 and R_2 take equal power from one cell, then r = √{R_1R_2}.'])
D('Different cells side by side',[('Give the top line a potential V. Each cell sends ⟨ε − V¦r⟩. With nothing outside, these add to zero:','ε_{eq} = ⟨⟨ε_1¦r_1⟩ + ⟨ε_2¦r_2⟩¦⟨1¦r_1⟩ + ⟨1¦r_2⟩⟩ = ⟨ε_1r_2 + ε_2r_1¦r_1 + r_2⟩       r_{eq} = ⟨r_1r_2¦r_1 + r_2⟩')])
P('If one cell is reversed, change the sign of its ε.')
P('**Mixed group.** n cells in each row and m rows: I = ⟨nε¦R + ⟨nr¦m⟩⟩. The current is greatest when R = ⟨nr¦m⟩, that is, when the outside resistance equals the total inside resistance. **One reversed cell** in a series set of n takes away 2ε, not ε. The internal resistances still add.')
E('Cells of 6 V, 1 Ω and 3 V, 2 Ω are joined in parallel, + to +. Find the emf and internal resistance of the pair, and the current through 4 Ω.','','ε_{eq} = ⟨ε_1r_2 + ε_2r_1¦r_1 + r_2⟩','ε = ⟨6 × 2 + 3 × 1¦3⟩ = 5 V,   r = ⟨2¦3⟩ Ω,   I = ⟨5¦4.67⟩','5 V, 0.67 Ω and 1.07 A')
R('Quick round',[('A cell gives equal power to 2 Ω and 8 Ω. Find r.','√{16} = 4 Ω'),
('24 cells of 1.5 V, 1 Ω light a 1.5 Ω lamp. Find the best arrangement.','nm = 24 and n = 1.5m, so m = 4 rows of n = 6'),
('10 cells of ε in series, 3 of them reversed. Net emf?','10 − 6 = 4ε')])

H('Measuring instruments, with traps')
L(['**Metre bridge:** ⟨P¦Q⟩ = ⟨l¦100 − l⟩. Interchange P and Q: the balance goes to 100 − l. The error is least near 50 cm.','**End error:** if the ends add α and β cm, use ⟨P¦Q⟩ = ⟨l_1 + α¦l_2 + β⟩.','**Potentiometer:** gradient k = ⟨V_{wire}¦L⟩. More sensitive = **smaller** k = longer wire or smaller current.','**Cells helping and opposing:** if ε_1 + ε_2 balances at l_1 and ε_1 − ε_2 at l_2, then ⟨ε_1¦ε_2⟩ = ⟨l_1 + l_2¦l_1 − l_2⟩.','**No balance:** the driver emf is too small, or a cell is reversed.'])
E('In a metre bridge the balance is at 40 cm. When 10 Ω is added in series with P, it moves to 60 cm. Find P and Q.','','⟨P¦Q⟩ = ⟨2¦3⟩,   ⟨P + 10¦Q⟩ = ⟨3¦2⟩','subtract:  ⟨10¦Q⟩ = ⟨3¦2⟩ − ⟨2¦3⟩ = ⟨5¦6⟩','Q = 12 Ω, P = 8 Ω')
E('Two cells balance at 6 m when they help and at 2 m when they oppose. Find the ratio of their emfs.','','⟨ε_1¦ε_2⟩ = ⟨l_1 + l_2¦l_1 − l_2⟩','⟨8¦4⟩','2 : 1')

H('Traps that catch even good students')
TAB([['It is easy to think','But in truth'],['more watts always means brighter','only in parallel. In series the lower wattage wins'],['battery gives a fixed current','it gives a (nearly) fixed emf. The circuit decides the current'],['stretching n times makes R n times','n^2 times, as the area falls too'],['drift speed falls after the bulb','the current is the same before and after. Energy is lost, not charge'],['a cell’s V is always less than ε','while charging V is more than ε'],['longer potentiometer wire, less accurate','longer is **more** sensitive'],['a wire heated by current obeys Ohm’s law','R changes as it warms, so the V–I line bends'],['two bulbs in series on rated V give half power each','the total is half, so each gives one fourth (equal bulbs)']])

H('Now race the clock')
P('The first ten should take about a minute each. The later ones need two ideas together. Try every one before you look.')
R('Warm up',[('A wire of resistance R is stretched to 3 times its length and then cut into 3 equal parts joined in parallel. The result is  (a) R  (b) 3R  (c) ⟨R¦3⟩  (d) 9R','(a). 9R, each part 3R, in parallel R'),
('The drift speed in a wire is v. Both the current and the diameter are doubled. The new drift speed is  (a) v  (b) ⟨v¦2⟩  (c) ⟨v¦4⟩  (d) 2v','(b). ⟨2¦4⟩'),
('The slope of the I–V line of a wire at temperatures T_1 and T_2 is 2 and 1. Then  (a) T_1 > T_2  (b) T_1 < T_2  (c) T_1 = T_2  (d) nothing can be said','(b). Smaller slope, more R, hotter'),
('Two equal bulbs in series use 50 W in all. In parallel on the same mains they use  (a) 50  (b) 100  (c) 200  (d) 25  W','(c). R_{total} goes from 2R to ⟨R¦2⟩, 4 times'),
('A 6 V cell of 1 Ω is being **charged** by 2 A. Its terminal voltage is  (a) 4  (b) 6  (c) 8  (d) 2  V','(c)'),
('The rings orange, black, red, gold mean  (a) 30 Ω  (b) 300 Ω  (c) 3 kΩ  (d) 30 kΩ','(c). 30 × 10^2'),
('Potential gradient is 0.5 V m^{-1}. A cell balances at 3 m. Its emf is  (a) 1.5  (b) 6  (c) 0.17  (d) 3  V','(a)'),
('A 220 V, 100 W bulb is used at 110 V. Its power is  (a) 100  (b) 50  (c) 25  (d) 75  W','(c)'),
('Kirchhoff’s junction rule comes from conservation of  (a) energy  (b) charge  (c) momentum  (d) mass','(b)'),
('Which quantity does not change along a wire whose thickness varies?  (a) J  (b) v_d  (c) E  (d) I','(d)')])
R('A little steeper',[('Copper and aluminium wires of equal length and area are in series. Compare the fields in them (ρ = 1.7 and 2.7).','E = ρJ with the same J: 1.7 : 2.7'),
('A 100 W and a 60 W bulb (220 V) are in series on 220 V. Find the total power.','⟨100 × 60¦160⟩ = 37.5 W'),
('A battery gives 0.5 A through 9 Ω and 0.25 A through 19 Ω. Find ε and r.','0.5(9 + r) = 0.25(19 + r), r = 1 Ω, ε = 5 V'),
('Current in a wire grows as I = 2 + 3t ampere. How much charge passes from t = 0 to 4 s?','∫ I dt = 8 + 24 = 32 C'),
('A 2 V cell of 10 Ω inside drives a 10 m potentiometer wire of 30 Ω. Find the gradient.','Drop = 2 × ⟨30¦40⟩ = 1.5 V; 0.15 V m^{-1}'),
('Four resistors 10, 20, 30 and x Ω form a balanced bridge in order P, Q, R, S. Find x and the current from a 9 V cell.','x = 60 Ω. Paths 30 Ω and 90 Ω: 22.5 Ω, 0.4 A'),
('A voltmeter of 1000 Ω is put across one of two 1000 Ω resistors in series on 6 V. What does it read?','That part is 500 Ω: 6 × ⟨500¦1500⟩ = 2 V, not 3 V'),
('A fuse wire of radius r melts at current I_0. How does I_0 depend on r, if heat is lost from its surface?','I^2 ⟨ρl¦πr^2⟩ ∝ 2πrl, so I_0 ∝ r^{⟨3¦2⟩}. Length does not matter')])
R('For the brave',[('The current in a 10 Ω resistor falls steadily from 4 A to 0 in 6 s. Find the heat produced.','I = 4 − ⟨2t¦3⟩. ∫ I^2R dt = 10 × ⟨16 × 6¦3⟩ = 320 J'),
('A cone-shaped rod of resistivity ρ and length L has end radii a and b. Find its resistance.','∫ ρ ⟨dx¦πr^2⟩ with r changing evenly = ⟨ρL¦πab⟩'),
('In an electric kettle the water boils in 8 minutes at 220 V. How long at 200 V, if no heat is lost?','t ∝ ⟨1¦V^2⟩: 8 × 1.21 = 9.7 minutes'),
('Cells ε_1 = 2 V, r_1 = 1 Ω and ε_2 = 4 V, r_2 = 1 Ω are joined in parallel, + to +, with 1 Ω outside. Find the current in each cell.','ε = 3 V, r = 0.5 Ω, I = 2 A, V = 2 V. Cell 1 gives 0, cell 2 gives 2 A'),
('**Assertion:** A potentiometer measures emf more truly than a voltmeter. **Reason:** At balance no current is drawn from the cell. (Both true and explained / both true, not explained / only one true?)','Both are true and the reason explains it.')])
