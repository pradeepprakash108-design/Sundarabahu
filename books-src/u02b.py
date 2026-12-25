from lib import *
from math import *
add('title',mm('Current, in play'),True)
add('subt',mm('Experiments, guesses and small sums from the house around you'),True)
P('You know the rules of the game now. Let us use them on real things: the torch, the phone, the electricity bill, the car battery. Guess first, then calculate. Every answer waits at the end.')
H('How slow is slow?')
P('Electrons drift at about a tenth of a millimetre each second. Let us feel how slow that is.')
E('An electron drifts at 10^{-4} m s^{-1}. The bulb is 5 m from the switch. How long would this one electron need to get there?','v = 10^{-4} m s^{-1}, d = 5 m','t = ⟨d¦v⟩','t = ⟨5¦10^{-4}⟩ = 5 × 10^4 s','almost 14 hours! The bulb glows at once only because every electron in the wire starts together')
E('A phone charges at 2 A for one hour. How many electrons pass through the cable?','I = 2 A, t = 3600 s','n = ⟨It¦e⟩','n = ⟨7200¦1.6 × 10^{-19}⟩','4.5 × 10^{22}. If we could count a thousand crore in a second, it would still take over a lakh years')
Q('What if …',[('… the wire is made twice as thick but the current is the same?','The area is 4 times (radius doubled), so the drift speed is one fourth. A wider road needs less speed.'),
('… AC is used, as at home? Do the electrons ever reach the bulb?','No. They only shake to and fro a tiny distance, 50 times a second. The energy arrives all the same.')])
R('Guess, then check',[('A battery is marked 5000 mAh. For how many hours can it give 0.5 A? How much charge does it hold?','10 hours; 5 A × 3600 s = 18 000 C'),
('A wire narrows to half its diameter. How many times faster do the electrons drift there?','Area is one fourth, so 4 times')])

H('Straws and wires')
P('Take one straw and drink water. Now join two straws end to end, then hold two side by side. You have just felt series and parallel resistance with your own mouth.')
E('A copper wire and an aluminium wire have the same length and the same resistance. Copper is 1.7 and aluminium 2.7 (× 10^{-8} Ω m). Which is thicker, and by how much?','same R and l','R = ρ ⟨l¦A⟩   so   A ∝ ρ','⟨A_{Al}¦A_{Cu}⟩ = ⟨2.7¦1.7⟩ = 1.6','Aluminium must be 1.6 times thicker in area. But it is so light that it still weighs half as much. That is why tall power lines use it')
E('How long must a nichrome wire (ρ = 1.1 × 10^{-6} Ω m, area 0.1 mm^2) be to make a 1000 W heater for 220 V?','P = 1000 W, V = 220 V, A = 10^{-7} m^2','R = ⟨V^2¦P⟩,   l = ⟨RA¦ρ⟩','R = 48.4 Ω,   l = ⟨48.4 × 10^{-7}¦1.1 × 10^{-6}⟩','4.4 m. Now you see why it is wound into a coil')
Q('Let us argue',[('A wire is stretched to double its length. Rani says R doubles. Selvi says it becomes four times. Who is right?','Selvi. The length doubles and the area becomes half.'),
('A dimmer has a sliding contact on a long wire. How does it dim the lamp?','More wire in the path means more resistance, less current and less light.')])
R('Your turn to pull and cut',[('A 9 Ω wire is cut into three equal parts, and the parts are joined side by side. Find the resistance.','Each 3 Ω, so 1 Ω'),
('A 4 Ω wire is stretched to 3 times its length. Find the new resistance.','36 Ω'),
('Which has more resistance: a 1 m copper wire of 1 mm^2 or a 2 m copper wire of 4 mm^2?','The first. Ratio ⟨1¦1⟩ : ⟨2¦4⟩ = 2 : 1')])

H('Build it with a few resistors')
P('You have three resistors of 6 Ω in your pocket. How many different values can you make using **all three**?',True)
TAB([['How they are joined','Total'],['all in series','18 Ω'],['two in series, the third beside them','⟨12 × 6¦18⟩ = 4 Ω'],['two in parallel, then the third in series','3 + 6 = 9 Ω'],['all in parallel','2 Ω']])
s=dot(10,16)+ln(10,16,20,16)+wr((20,16),(20,6),(28,6))+wr((20,16),(20,26),(28,26))+rz(28,6,52,6,'R')+rz(28,26,52,26,'R',0,7.5)+wr((52,6),(60,6),(60,26),(52,26))+ln(60,16,72,16)+dot(72,16)+tx(41,41,'is this parallel?')
s+=dot(92,16)+rz(92,16,112,16,'R')+rz(112,16,132,16,'R')+rz(132,16,152,16,'R')+dot(152,16)+pt('M92,16 Q112,-8 132,16',GRN,.6)+pt('M112,16 Q132,40 152,16',BLU,.6)+tx(122,41,'and this?')
FIG(s,163,45,'Do not trust the shape. Ask which points are joined by plain wire',.97)
P('The right one is a famous trick. Name the ends 1, 2, 3, 4. The green wire joins 1 with 3, and the blue wire joins 2 with 4. So each resistor sits between the **same two points**. All three are in parallel: ⟨R¦3⟩!')
R('Puzzle corner',[('Make 5 Ω using 2 Ω, 3 Ω and 6 Ω (not all need be used).','2 Ω and 3 Ω in series'),
('Make 4 Ω using all of 2 Ω, 3 Ω and 6 Ω.','3 and 6 in parallel (2 Ω), then 2 Ω in series'),
('A cube is made of 12 wires of 1 Ω each. By symmetry, find the resistance between two opposite corners.','Current splits 3, 6, 3: ⟨1¦3⟩ + ⟨1¦6⟩ + ⟨1¦3⟩ = ⟨5¦6⟩ Ω')])

H('The detective and the electricity bill')
P('Look at the label behind any appliance at home. It tells power and voltage. With these two you can find everything else.')
E('A family uses four 10 W LED bulbs for 6 hours, two 75 W fans for 10 hours and a 150 W fridge that runs for 8 hours in all, every day. How many units do they use in 30 days?','','units = ⟨watt × hours¦1000⟩',['bulbs: 4 × 10 × 6 = 240 Wh','fans: 2 × 75 × 10 = 1500 Wh','fridge: 150 × 8 = 1200 Wh','total for a day = 2940 Wh = 2.94 units'],'about 88 units in 30 days. The fans and the fridge, not the bulbs, make the bill')
E('An old 60 W bulb is replaced by a 9 W LED that gives the same light. It is on for 5 hours a day. How many units are saved in a year?','saving = 51 W, time = 5 × 365 = 1825 h','units = ⟨W × h¦1000⟩','⟨51 × 1825¦1000⟩','93 units saved by a single bulb')
E('Two bulbs, 40 W and 100 W (both 220 V), are joined in **series** on 220 V. Which is brighter? Find its power.','R_{40} = ⟨220^2¦40⟩ = 1210 Ω,  R_{100} = 484 Ω','I = ⟨V¦R_1 + R_2⟩,   P = I^2R',['I = ⟨220¦1694⟩ = 0.13 A','P_{40} = 0.13^2 × 1210 = 20.4 W,   P_{100} = 0.13^2 × 484 = 8.2 W'],'the 40 W bulb, at 20.4 W. The “stronger” one hardly glows')
Q('Then why …',[('… does a thin filament bulb often blow when switched on, not while glowing?','Cold tungsten has about one tenth of its hot resistance. So for a moment the current is about ten times larger.'),
('… do we need three pins in a plug for an iron box?','The big pin is the earth. If a live wire touches the metal body, the current goes to the earth and blows the fuse, instead of passing through you.')])
R('Detective work',[('A 220 V heater of 1100 W is taken to a country with 110 V. What power will it give?','One fourth: 275 W'),
('Can a 5 A fuse protect a line with a 2000 W geyser on 220 V?','No. The geyser takes 9.1 A, so the fuse would melt at once.'),
('Which costs more: a 2 W night lamp on all the time for a month or a 1000 W iron for 1 hour?','The lamp: 2 × 720 = 1440 Wh. The iron: 1000 Wh.')])

H('Making a battery from a lemon')
P('Push a copper coin and a zinc-coated nail into a lemon. A meter across them shows about 0.9 V. Three lemons in a line can light a small LED. But a hundred lemons cannot start a car. Why not?')
E('A lemon cell has emf 0.9 V and internal resistance 1000 Ω. Find the greatest current it can give. Compare it with a car battery of 12 V and 0.02 Ω.','','I_{max} = ⟨ε¦r⟩','lemon: ⟨0.9¦1000⟩ = 0.9 mA.   car battery: ⟨12¦0.02⟩ = 600 A','The lemon has voltage but hardly any muscle. Internal resistance decides the strength')
E('A torch cell reads 1.5 V when nothing is joined to it, and 1.2 V when the bulb draws 0.3 A. Find r. What part of the energy is lost inside the cell?','ε = 1.5 V, V = 1.2 V, I = 0.3 A','r = ⟨ε − V¦I⟩','r = ⟨0.3¦0.3⟩ = 1 Ω;   lost part = ⟨Ir¦ε⟩ = ⟨0.3¦1.5⟩','1 Ω, and 20% of the energy')
Q('What if …',[('… old and new cells are mixed in one torch?','The old cell has a high internal resistance. It wastes the energy of the good ones, and can leak. Always change all the cells together.'),
('… two equal cells are joined in parallel but one is reversed?','They drive a big current round and round through each other, get hot, and die quickly. Never do this.')])
R('Your turn at the cell',[('Six cells of 1.5 V and 0.5 Ω are joined in series to a 6 Ω bulb. Find the current.','⟨9¦3 + 6⟩ = 1 A'),
('In that set two cells are put in reversed. Find the current now.','Four push forward (6 V) and two push back (3 V), so emf = 3 V. I = ⟨3¦9⟩ = 0.33 A')])

H('Finding a secret with zero')
P('The best measurements in physics are often made by finding **nothing**: no movement, no current, no difference.')
E('You have a metre bridge and a coil of unknown resistance. With 6 Ω in the right gap the balance is at 60 cm. Find the coil. Where will the balance be if the coil is heated?','Q = 6 Ω, l_1 = 60 cm','P = Q ⟨l_1¦100 − l_1⟩','P = 6 × ⟨60¦40⟩','9 Ω. When hot, P is bigger, so the balance moves beyond 60 cm. You have made a thermometer!')
E('A thermocouple gives 40 μV for each degree. Its cold joint is in ice, and it reads 6 mV in a flame of a small oven. Find the temperature.','6 mV = 6000 μV','T = ⟨total emf¦emf per degree⟩','T = ⟨6000¦40⟩','150 °C. It can go where a glass thermometer would melt')
R('A last handful',[('A potentiometer wire has a drop of 0.2 V for each metre. Where does a 1.1 V cell balance?','At 5.5 m'),
('You touch a cold steel tumbler and a wooden table in the same room. Which feels colder, and is there any link with electrons?','Steel. The free electrons that carry current also carry heat away from your hand quickly.'),
('Write one thing in your house that uses current but is **not** meant to get hot. Why does it still get warm?','Phone, television, fan motor … All wires have resistance, so I^2R heat is always there.')])
