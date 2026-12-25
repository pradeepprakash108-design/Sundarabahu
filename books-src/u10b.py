from lib import *
from math import *
add('title',mm('Electronics, in play'),True)
add('subt',mm('Chargers, torches, puzzles with 0 and 1, and a tower to climb'),True)
P('Open any dead toy or an old charger (never one that is plugged in!), and you will meet the heroes of this lesson: diodes with a silver ring, transistors with three legs, and black chips with many. Guess first, then calculate. Every answer waits at the end.')
H('The diode in your hand')
P('A multimeter has a diode mode. Touch the red lead to one end of a diode and the black lead to the other. One way it shows about 0.6; the other way it shows nothing. You have found the one-way gate. The silver ring marks the n-side.')
E('An LED needs 2 V and 20 mA. You want to run it from a 9 V battery. What resistor will save its life?','V = 9 V, V_{LED} = 2 V, I = 0.02 A','R = ⟨V − V_{LED}¦I⟩','⟨9 − 2¦0.02⟩','350 Ω. Without it the LED shines like a star for one second, and never again')
E('A blue LED gives light of 460 nm and a red one 640 nm. Find their energy gaps. Which one needs a higher voltage?','','E_g (eV) = ⟨1240¦λ (nm)⟩','⟨1240¦460⟩   and   ⟨1240¦640⟩','2.7 eV and 1.9 eV. A single 1.5 V cell cannot light either. The blue one needs about 3 V')
Q('What if …',[('… you put a diode the wrong way round in a torch?','The torch does not work, but nothing is damaged. Some gadgets have a diode only to protect them when we insert the cells wrongly.'),
('… an LED is used as a light sensor?','It works! Light falling on it makes a tiny voltage. Every LED is a very small solar cell.'),
('… a solar cell is kept in the dark and joined to a battery in forward bias?','It behaves like an ordinary diode.')])
R('Guess, then check',[('A charger gives 5 V and has a bridge of four diodes. In each half cycle how many of them conduct?','2'),
('Heat makes copper resist more. Heat a diode and measure its reverse current. What will happen?','It increases: about double for every 10 °C'),
('Why are chips made mostly of silicon and not germanium?','Silicon has a larger gap, so it leaks less when warm; and sand is everywhere.')])

H('Saving the voltage')
P('The voltage from a car battery changes from 11 V to 14 V. Your music player wants exactly 6 V. The Zener safety valve will do it.')
s=wr((14,18),(14,10),(24,10))+rz(24,10,50,10,'R_s')+wr((50,10),(104,10))+dio(70,40,70,10,'z')+rz(104,10,104,40,'player',10,1.5)+wr((104,40),(14,40),(14,34))+cel(14,18,14,34,'11–14 V',-11,1.5,3.6)+tx(79,26.4,'6 V',z=3.8)
FIG(s,140,45,'A regulator for the car')
E('The player takes 100 mA. The Zener needs at least 10 mA. What R_s is right for the worst case, 11 V? What will the Zener current be at 14 V?','I = 100 + 10 = 110 mA at 11 V','R_s = ⟨V_i − V_Z¦I⟩','R_s = ⟨5¦0.11⟩ = 45 Ω;   at 14 V: I = ⟨8¦45⟩ = 176 mA','45 Ω. At 14 V the Zener takes 76 mA and the player still gets its 100 mA')
TAB([['Input','Current through R_s','Player','Zener','Output'],['11 V','110 mA','100 mA','10 mA','6 V'],['12 V','132 mA','100 mA','32 mA','6 V'],['14 V','176 mA','100 mA','76 mA','6 V']])
R('Read the table',[('What happens to the Zener current if the player is switched off at 14 V?','It takes all 176 mA. The diode must be able to bear 6 × 0.176 = 1.06 W.'),
('If the battery falls to 9 V, will the player still get 6 V?','I = ⟨3¦45⟩ = 67 mA, less than 100 mA. No, the output will fall.')])

H('A tap for current')
P('Make a touch switch: join an LED (with its resistor) to the collector of a transistor, and touch the battery’s + wire and the base wire with one finger. The tiny current through your finger, a few microamperes, lights the LED!')
E('Your finger has 1 MΩ. The battery is 9 V. β = 200. How much current goes through the LED?','I_B = ⟨9 − 0.7¦10^6⟩ = 8.3 μA','I_C = βI_B','200 × 8.3 μA','1.7 mA: the LED glows softly. Wet your finger, and it is brighter')
E('A microphone signal changes the base current by 5 μA. β = 100 and R_C = 4.7 kΩ. How big is the change at the output?','','ΔV = βΔI_BR_C','100 × 5 × 10^{-6} × 4700','2.35 V. From a whisper to a clear voice')
Q('Let us argue',[('“A transistor makes energy, since a small signal becomes big.” Is it true?','No. The extra energy comes from the battery. The transistor only controls it, like a tap controls water.'),
('Why does a public address system howl when the microphone comes near the speaker?','The output goes back to the input in phase: positive feedback. The amplifier has become an oscillator!')])
R('Your turn at the tap',[('For what base current will the 9 V circuit with R_C = 1 kΩ and β = 100 be fully ON?','I_C(max) = 9 mA, I_B = 90 μA'),
('In a common base circuit the current gain is less than 1. Then why is it useful at all?','The output resistance is much larger, so the voltage and power are still amplified.')])

H('Riddles in 0 and 1')
P('Logic is a game. Turn each sentence into an equation and then into a gate.')
TAB([['Sentence','Equation','Gate'],['The bell rings if the front **or** the back button is pressed','Y = A + B','OR'],['The bike starts only if the key is on **and** the stand is up','Y = A·B','AND'],['The fridge lamp glows when the door switch is **not** pressed','Y = \\b{A}','NOT'],['The passage lamp changes when **either** of two switches is changed','Y = A ⊕ B','Ex-OR'],['The car beeps **unless** both the belts are fastened','Y = \\b{A·B}','NAND']])
E('Three judges vote with buttons A, B, C. A singer passes if at least two press 1. Find the equation.','passing cases: AB, BC, CA','add them with OR','if all three press, all the terms are 1, and 1 + 1 + 1 = 1','Y = AB + BC + CA. Three AND gates and one OR gate')
E('Add two bits: 0 + 0 = 00, 0 + 1 = 01, 1 + 0 = 01, 1 + 1 = 10. Which gates give the two digits?','','match each digit with a truth table',['right digit: 1 only when the inputs are different','left digit (the carry): 1 only when both are 1'],'Ex-OR for the sum and AND for the carry. This half adder is the seed of every calculator')
R('More riddles',[('Your phone unlocks with a finger F or a code C, but only if the battery B is not empty. Write Y.','Y = (F + C)·B'),
('Simplify (A + B)(A + \\b{B}) and say what the circuit really does.','A. The switch B is useless!'),
('Write 5 and 6 in binary. What is the largest number with 8 bits?','101, 110; 255'),
('How will you make an OR gate with only NAND gates?','Invert both inputs with a NAND each, then NAND them: \\b{\\b{A} · \\b{B}} = A + B')])

H('Climb a tower and look around')
P('The higher you climb, the farther you see. A TV signal also sees only up to the horizon.')
E('How far can a TV tower 125 m high send its programme? How many people can watch it, if 400 people live in each square kilometre?','R = 6.4 × 10^6 m, h = 125 m','d = √{2Rh},   area = πd^2','d = √{1.6 × 10^9} = 40 000 m;   area = 3.14 × 40^2 = 5024 km^2','40 km, and about 20 lakh people')
E('A satellite is 36 000 km up. You speak to a friend through it. What is the least delay before you hear the reply?','four trips: up, down, up, down','t = ⟨distance¦c⟩','⟨4 × 3.6 × 10^7¦3 × 10^8⟩','0.48 s. You can notice it. A fibre under the sea is much quicker')
Q('Look around',[('At night you catch far-away radio stations that are silent by day. Why?','At night the lower layers of the ionosphere, which absorb the waves by day, disappear. The sky waves come back better.'),
('Why is a dish antenna turned to a fixed point of the sky and never moved?','Its satellite goes round once in 24 hours with the Earth, so it seems to stand still.')])
R('A last handful',[('A bat finds its way by echoes. What is the difference between a bat and a radar?','The bat uses ultrasound; the radar uses radio waves.'),
('An FM channel needs 200 kHz. How many channels fit between 88 and 108 MHz?','100'),
('List five things you did today in which a transistor helped you.','Phone, fan regulator, TV, card payment, traffic signal … your own list')])
