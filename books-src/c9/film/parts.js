/* The short films of lessons 1 to 5 and 7 to 25: title, number of lines of the text (words.json) and one question for each part.
   [title, lines, question, [answers], right answer, why] */
module.exports={
u01:{t:'Measurement',p:[
['Why we need units',4,'Three students get 6, 7 and 8 hand spans for the same desk. Why?',['The desk has changed','Their hands are of different sizes','Six is the only right answer'],1,'A hand span is not a standard unit. A metre is the same for everybody.'],
['Area and small lengths',3,'A sheet is 30 cm long and 10 cm wide. What is its area?',['40 cm²','300 cm²','300 cm'],1,'Area = length × width = 30 × 10 = 300 cm².'],
['Least count and screw gauge',3,'The pitch of a screw gauge is 1 mm. It has 100 circular divisions. What is its least count?',['0.01 mm','0.1 mm','100 mm'],0,'Least count = pitch ÷ number of circular scale divisions = 1 ÷ 100 = 0.01 mm.'],
['Vernier caliper',3,'Main scale 3 cm, 5th Vernier line coincides, least count 0.01 cm. What is the reading?',['3.5 cm','3.05 cm','8 cm'],1,'3 + 5 × 0.01 = 3.05 cm.'],
['Mass, weight and good measuring',2,'You go to the Moon. What stays the same?',['Your weight','Your mass','Both'],1,'Mass does not change. Weight is less on the Moon, because gravity is weaker there.']]},
u02:{t:'Motion',p:[
['Distance and displacement',4,'You walk 60 m east and then 20 m west. What is your displacement?',['80 m','40 m east','40 m west'],1,'You end 40 m east of the starting point. The distance is 80 m.'],
['Speed and velocity',3,'A girl walks 100 m in 50 s. What is her average speed?',['2 m/s','50 m/s','5000 m/s'],0,'Speed = distance ÷ time = 100 ÷ 50 = 2 m/s.'],
['Reading a graph',2,'In a distance and time graph, the line is horizontal. What does it mean?',['The runner is very fast','The runner has stopped','The runner is going back'],1,'Time passes, but the distance does not change. So the runner is at rest.'],
['Acceleration and the equations',4,'A bicycle starts from rest. Its acceleration is 2 m/s². What is its speed after 4 s?',['6 m/s','8 m/s','16 m/s'],1,'v = u + at = 0 + 2 × 4 = 8 m/s.'],
['Falling and turning',3,'You finish one full lap of a track. What is your displacement?',['Zero','One circumference','Half a lap'],0,'You are back at the starting point, so the change in position is zero.']]},
u03:{t:'Fluids',p:[
['Thrust and pressure',4,'A force of 20 N acts on an area of 4 m². What is the pressure?',['80 Pa','5 Pa','24 Pa'],1,'Pressure = thrust ÷ area = 20 ÷ 4 = 5 Pa.'],
['Pressure in liquids and air',5,'A tank has holes at three heights. From which hole does water come out fastest?',['The top hole','The middle hole','The lowest hole'],2,'The lowest hole has the tallest column of water above it. So the pressure there is the greatest.'],
['Pascal’s law',2,'In a hydraulic lift, the larger piston has 10 times the area. What happens to the force on it?',['It is 10 times larger','It is the same','It is 10 times smaller'],0,'The pressure is the same on both pistons. So ten times the area gives ten times the force.'],
['Why things float',5,'What is the buoyant force on a stone in water equal to?',['The weight of the stone','The weight of the water displaced','The weight of all the water'],1,'This is Archimedes’ principle.']]},
u04:{t:'Electric Charge and Electric Current',p:[
['Electric charge',3,'Two charged balls move away from each other. Which charges can they have?',['Both positive','One positive and one negative','No charge'],0,'Like charges repel. Unlike charges attract.'],
['Field and force',2,'The distance between two point charges is doubled. What happens to the force?',['It is doubled','It becomes one half','It becomes one quarter'],2,'By Coulomb’s law, double the distance gives one quarter of the force.'],
['Current and potential difference',4,'A charge of 10 C passes a point in 5 s. What is the current?',['2 A','50 A','15 A'],0,'Current = charge ÷ time = 10 ÷ 5 = 2 A.'],
['Ohm’s law and circuits',4,'How is an ammeter connected in a circuit?',['In parallel','In series','Outside the circuit'],1,'All the current must pass through the ammeter, so it is in series. A voltmeter is in parallel.'],
['What a current can do',3,'What does a fuse do?',['It makes the bulb brighter','It breaks the circuit when the current is too large','It stores charge'],1,'The fuse protects the wires and the devices.']]},
u05:{t:'Magnetism and Electromagnetism',p:[
['Magnets and field lines',4,'Where is the magnetic field stronger?',['Where the lines are close together','Where the lines are far apart','It is the same everywhere'],0,'Close lines mean a strong field, as near the poles.'],
['The field of a current',2,'What is the shape of the field lines around a straight wire with a current?',['Straight lines','Circles','Squares'],1,'The lines are circles around the wire. Your curled right-hand fingers show their direction.'],
['Force on a wire, and the motor',5,'In Fleming’s left hand rule, what does the thumb show?',['The field','The current','The force'],2,'First finger: field. Middle finger: current. Thumb: force.'],
['Making electricity',5,'A magnet is held still inside a coil. What does the meter show?',['A large current','Zero','A current that changes direction'],1,'Only a change in magnetic flux gives a voltage. A magnet at rest gives none.']]},
u07:{t:'Heat',p:[
['Heat and temperature',4,'In which direction does heat flow by itself?',['From hot to cool','From cool to hot','Both ways equally'],0,'Heat flows from the hotter region to the cooler one.'],
['How heat travels',5,'How does heat from the Sun reach us?',['Conduction','Convection','Radiation'],2,'There is empty space between the Sun and the Earth. Only radiation needs no medium.'],
['Measuring heat',4,'What does specific heat capacity refer to?',['The whole object','1 kg of the material','1 litre of water'],1,'It is the energy that raises the temperature of 1 kg of the material by 1 K.'],
['Change of state',3,'Ice is melting at 0 °C. What happens to its temperature?',['It rises','It falls','It stays the same'],2,'The energy goes into changing the state. This is latent heat.']]},
u08:{t:'Sound',p:[
['How sound is made',5,'Can sound travel through empty space?',['Yes','No','Only loud sound'],1,'Sound needs a medium, because particles must pass the energy on.'],
['Wavelength, frequency and speed',5,'Frequency 200 Hz, wavelength 1.5 m. What is the speed of the wave?',['300 m/s','201.5 m/s','133 m/s'],0,'Speed = frequency × wavelength = 200 × 1.5 = 300 m/s.'],
['Echo',4,'You hear an echo 2 s after a clap. The speed of sound is 340 m/s. How far is the wall?',['680 m','340 m','170 m'],1,'The sound goes to the wall and comes back: 680 m. So the wall is 340 m away.'],
['Ultrasound and the ear',2,'Which sound is called ultrasound?',['Below 20 Hz','Between 20 Hz and 20,000 Hz','Above 20,000 Hz'],2,'We cannot hear ultrasound. Sonar uses it to measure depth.']]},
u09:{t:'Universe',p:[
['Stars and galaxies',5,'What is our galaxy called?',['Milky Way','Solar System','Orion'],0,'Our Sun is one star in the Milky Way, a spiral galaxy.'],
['The solar system',2,'Which of these is a rocky planet?',['Jupiter','Mars','Neptune'],1,'Mercury, Venus, Earth and Mars are the rocky planets.'],
['Kepler’s laws',4,'When does a planet move fastest?',['When it is closest to the Sun','When it is farthest from the Sun','Its speed never changes'],0,'It must sweep equal areas in equal times. Near the Sun it has to move faster.'],
['Satellites and the space station',4,'Why do astronauts look weightless in the space station?',['There is no gravity there','They and the station are falling around the Earth together','They are very light'],1,'Gravity is still there. It keeps the station in its orbit.']]},
u10:{t:'Matter Around Us',p:[
['Elements, compounds, mixtures',4,'Which of these is a compound?',['Copper','Water','Salt water'],1,'Water is made of hydrogen and oxygen, combined in a fixed proportion.'],
['Solution, suspension, colloid',4,'Which one shows the Tyndall effect?',['Salt water','Milk','Pure water'],1,'Milk is a colloid. Its particles scatter light.'],
['How to separate a mixture',6,'How can we get pure water from salt water?',['Filtration','Simple distillation','A centrifuge'],1,'The water evaporates and is cooled back into liquid. The salt stays behind.']]},
u11:{t:'Atomic Structure',p:[
['Inside the atom',5,'Most alpha particles went straight through the gold foil. What does this show?',['The atom is mostly empty space','The atom is a solid ball','Gold is a liquid'],0,'Only a few came near the tiny nucleus and changed direction.'],
['Protons, neutrons, electrons',5,'Atomic number 11, mass number 23. How many neutrons are there?',['11','12','34'],1,'Neutrons = 23 − 11 = 12.'],
['Isotopes, isobars, isotones',3,'What are carbon-12 and carbon-14?',['Isobars','Isotopes','Isotones'],1,'They have the same atomic number and different mass numbers.'],
['Laws of combination',4,'2 volumes of hydrogen combine with 1 volume of oxygen. How much steam is formed?',['1 volume','2 volumes','3 volumes'],1,'The volumes are in the simple ratio 2 : 1 : 2.']]},
u12:{t:'Periodic Classification of Elements',p:[
['The search for a pattern',5,'Who left spaces for elements that were not yet discovered?',['Dobereiner','Newlands','Mendeleev'],2,'Mendeleev left gaps in his table for the missing elements.'],
['The modern table',3,'What does the modern periodic table use?',['Atomic mass','Atomic number','Colour'],1,'Atomic number is the number of protons in the atom.'],
['Families of elements',3,'Sodium has 2, 8, 1 electrons. To which group does it belong?',['Group 1','Group 8','Group 17'],0,'It has one outer electron, like all the elements of group 1.'],
['Metals, alloys and a new card',3,'Brass is an alloy of which metals?',['Iron and carbon','Copper and zinc','Gold and silver'],1,'Copper and zinc make brass.']]},
u13:{t:'Chemical Bonding',p:[
['Outer electrons',3,'What does the octet rule say?',['Atoms are more stable with 8 outer electrons','Every atom has 8 electrons','A molecule has 8 atoms'],0,'Many atoms gain, lose or share electrons to get eight in the outer shell.'],
['Ionic bond',3,'How does sodium become a positive ion?',['It gains one electron','It loses one electron','It shares one electron'],1,'After it loses an electron, it has one more proton than electrons.'],
['Covalent bond',3,'How many shared pairs are there in a nitrogen molecule?',['One','Two','Three'],2,'Nitrogen atoms share three pairs. This is a triple bond.'],
['Oxidation and reduction',4,'What is reduction?',['Gaining electrons','Losing electrons','Sharing electrons'],0,'Gaining electrons is reduction. Losing electrons is oxidation.']]},
u14:{t:'Acids, Bases and Salts',p:[
['Indicators',5,'What is the colour of phenolphthalein in a basic solution?',['Colourless','Pink','Blue'],1,'It is colourless in an acid and pink in a base.'],
['The pH scale',4,'A solution has pH 3. What is it?',['Acidic','Neutral','Basic'],0,'Below 7 is acidic, 7 is neutral, above 7 is basic.'],
['Reactions and salts',5,'Hydrochloric acid reacts with sodium hydroxide. What is formed?',['Only water','Sodium chloride and water','Carbon dioxide'],1,'Acid + base gives salt + water. This is neutralisation.']]},
u15:{t:'Carbon and its Compounds',p:[
['Why carbon is special',5,'What is catenation?',['Carbon atoms linking to one another again and again','Burning of carbon','Carbon conducting electricity'],0,'So carbon can form long chains, branches and rings.'],
['Isomers',2,'Two compounds have the same molecular formula and different structures. What are they?',['Isotopes','Isomers','Allotropes'],1,'Butane has a straight chain and a branched chain. They are structural isomers.'],
['Diamond and graphite',3,'Why does graphite conduct electricity?',['It has mobile electrons','It is very hard','It is a metal'],0,'Each carbon atom bonds to only three neighbours, so some electrons can move.'],
['Plastics and care',5,'What are plastics?',['Short molecules','Polymers','Metals'],1,'Their long molecules are built from small repeating units.']]},
u16:{t:'Applied Chemistry',p:[
['Dyes',4,'Why does a dyed cloth look coloured?',['The dye makes its own light','The dye absorbs some colours, and we see the rest','The cloth is wet'],1,'We see the light that is not absorbed.'],
['Batteries',2,'What happens when a battery is discharging?',['Chemical energy becomes electrical energy','Electrical energy becomes chemical energy','Nothing'],0,'When we charge it, the opposite change takes place.'],
['Very small particles',2,'What is one nanometre?',['One thousandth of a metre','One millionth of a metre','One billionth of a metre'],2,'1 nm = 10⁻⁹ m.'],
['Chemistry that helps us',3,'What does an analgesic do?',['It relieves pain','It kills bacteria','It gives colour'],0,'An antibiotic acts against bacteria. An analgesic relieves pain.'],
['The detective’s test',3,'How can we compare the inks of two pens?',['By weighing them','By chromatography','By heating them'],1,'The dyes in the ink travel different distances and make a pattern.']]},
u17:{t:'Animal Kingdom',p:[
['How we group animals',5,'What kind of symmetry does a butterfly have?',['Radial','Bilateral','None'],1,'Its left half and right half match.'],
['Animals without a backbone',4,'To which group do the butterfly and the crab belong?',['Molluscs','Arthropods','Annelids'],1,'Both have jointed appendages and an external skeleton.'],
['Animals with a backbone',4,'A whale lives in water. What is it?',['A fish','An amphibian','A mammal'],2,'It breathes through lungs and feeds its young with milk.']]},
u18:{t:'Organisation of Tissues',p:[
['Growing tissues',4,'Which tissue makes the root and the shoot longer?',['Apical meristem','Lateral meristem','Xylem'],0,'Apical meristems are at the tips. Lateral meristems increase the thickness.'],
['Permanent tissues',3,'Which tissue carries water from the roots?',['Phloem','Xylem','Parenchyma'],1,'Xylem carries water and minerals. Phloem carries sugars.'],
['Animal tissues',4,'What connects a muscle to a bone?',['A tendon','A ligament','A nerve'],0,'A ligament connects bone to bone.'],
['Cell division',3,'How many daughter cells does one cell make in mitosis?',['Two','Four','Eight'],0,'Mitosis gives two cells with the same number of chromosomes.']]},
u19:{t:'Plant Physiology',p:[
['Tropism',5,'A root grows downwards. What is this?',['Positive geotropism','Positive phototropism','Thigmotropism'],0,'The root grows towards gravity.'],
['The sensitive plant',2,'What makes the leaflets of the sensitive plant fold?',['Growth of the stem','A change in water pressure in special cells','Sunlight'],1,'This is a nastic movement. It does not depend on the direction of the touch.'],
['Photosynthesis',4,'Which gas does a leaf release in photosynthesis?',['Carbon dioxide','Nitrogen','Oxygen'],2,'The leaf uses carbon dioxide and water. It makes sugar and releases oxygen.'],
['Transpiration',4,'Through which openings does most water vapour leave?',['Stomata','Lenticels','Roots'],0,'Stomata are tiny pores in the leaf. Guard cells open and close them.']]},
u20:{t:'Organ Systems in Animals',p:[
['Food goes in',4,'What is peristalsis?',['Breaking food with the teeth','Waves of muscle contraction that push the food','Making bile'],1,'It moves the food along the food pipe.'],
['Digestion and absorption',4,'What do the villi do?',['They make bile','They increase the area for absorption','They store food'],1,'Villi are tiny finger-like projections of the small intestine.'],
['Removing waste',4,'What are the tiny filtering units of the kidney called?',['Neurons','Nephrons','Villi'],1,'Each kidney has a very large number of nephrons. They filter the blood.'],
['Reproduction',3,'Where does fertilisation usually take place?',['In the oviduct','In the kidney','In the ovary'],0,'Then the early embryo travels to the uterus.']]},
u21:{t:'Nutrition and Health',p:[
['What food gives us',3,'What do pulses mainly give us?',['Protein','Vitamin C','Water'],0,'Protein is needed for growth and repair.'],
['Vitamins and minerals',4,'Which vitamin do guava and amla give us?',['Vitamin A','Vitamin C','Vitamin D'],1,'A severe lack of vitamin C causes scurvy.'],
['A balanced diet',2,'What does dietary fibre help with?',['Moving material through the intestine','Building bones','Seeing at night'],0,'Fibre adds bulk to the food.'],
['Safe food',6,'Water is mixed into milk before selling it. What is this called?',['Pasteurisation','Preservation','Adulteration'],2,'Adding cheaper material lowers the quality of the food.']]},
u22:{t:'World of Microbes',p:[
['Who they are',6,'Which one can copy itself only inside a living host cell?',['A bacterium','A virus','Yeast'],1,'A virus depends on a living cell to make copies of itself.'],
['Helpful microbes',3,'What makes the bubbles in bread dough?',['Oxygen','Carbon dioxide from yeast','Steam from the oven'],1,'Yeast releases carbon dioxide, and the dough rises.'],
['Microbes and disease',4,'What can spread cholera?',['Contaminated water','A mosquito bite','Lack of vitamins'],0,'Cholera spreads through contaminated water or food.'],
['Protection',2,'What is the mosquito in malaria?',['The cause','The vector','The medicine'],1,'A parasite causes malaria. The mosquito carries it.']]},
u23:{t:'Economic Biology',p:[
['Garden crops',2,'What is pomology?',['Growing fruits','Growing flowers','Growing vegetables'],0,'Olericulture is about vegetables. Floriculture is about flowers.'],
['Feeding the soil',4,'What do earthworms make?',['Green manure','Vermicompost','Urea'],1,'Vermicompost improves the soil and helps it hold water.'],
['New ways to grow',3,'How do plants grow in hydroponics?',['In sand','In water with dissolved nutrients','In dry air'],1,'There is no soil. The roots take the minerals from the water.'],
['Dairy farming',2,'Which of these is an Indian milch breed?',['Gir','Kangayam','Prawn'],0,'Gir cattle give milk. Kangayam cattle are known for draught work.'],
['Fish and bees',4,'Which bee lays the eggs?',['The worker','The drone','The queen'],2,'Workers gather food and look after the hive.']]},
u24:{t:'Environmental Science',p:[
['The water cycle',3,'What makes water vapour form clouds?',['Heating','Cooling','Wind only'],1,'Cooling causes condensation. The small drops form clouds.'],
['The carbon cycle',3,'What adds carbon dioxide to the air?',['Photosynthesis','Burning fossil fuels','Planting trees'],1,'Plants take carbon dioxide in. Burning fuel adds it to the air.'],
['The nitrogen cycle',3,'Which living things change nitrogen gas into a form that plants can use?',['Nitrogen-fixing organisms','Fish','Algae only'],0,'Most plants cannot use nitrogen gas directly.'],
['Plants and animals adapt',3,'A cactus is a xerophyte. What do its spines do?',['They make food','They reduce water loss','They absorb water'],1,'The green stem makes the food and stores water.'],
['Saving water and life',3,'What does a farm pond do?',['It collects water that runs off, for later use','It makes the soil salty','It stops the rain'],0,'The stored water can be used later, and some goes into the ground.']]},
u25:{t:'LibreOffice Impress',p:[
['Start and save',5,'Where are the slide thumbnails?',['On the left','On the right','At the bottom'],0,'The thumbnails are on the left. The big area in the middle is the slide you edit.'],
['Text and pictures',5,'Which keys make a new slide?',['Ctrl + S','Ctrl + M','Ctrl + P'],1,'You can also choose New Slide from the Slide menu.'],
['Animation and transition',3,'What does a transition control?',['The change from one slide to the next','The size of a picture','The name of the file'],0,'An animation is for an object on a slide.'],
['Show it',2,'Which key starts the slide show?',['Esc','F5','Delete'],1,'Press F5 to begin and Escape to finish.']]}
};
