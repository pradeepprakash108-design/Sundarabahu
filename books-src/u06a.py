from lib import *
from math import *
D2=degrees;R2=radians
add('title',mm('Ray Optics'),True)
add('subt',mm('Follow the light, and it will show you where the picture is'),True)
P('We now know what light is: a wave. But when a wave is much smaller than the things around it, it goes in straight lines, and we can simply follow it with a pencil and a ruler. That pencil line is a **ray**. Four small scenes to begin with.')
T('The back of a spoon')
P('In the back of a shining spoon you are small and upright. Turn it over, and you are upside down!')
T('The coin in the bucket')
P('Reach for a coin at the bottom of a bucket of water, and your finger goes deeper than your eye had promised.')
T('Your grandmother’s glasses')
P('Two thin pieces of curved glass, and the newspaper becomes clear again.')
T('The morning sky')
P('Blue at noon, red at sunset, white where there are clouds. The same sunlight, three colours.')

H('The mirror in the morning')
P('Throw a rubber ball straight at a wall and it comes straight back. Throw it slanting and it leaves slanting, on the other side. Light does the same.')
SEE('Smooth and rough',['A still pond shows the temple tower. Drop a stone, and the picture breaks.','A mirror shows your face; a white wall does not, though both send back most of the light.','A polished car shines; a dusty one does not.'])
def refl(x,y,i,L,ang_=1):
    s=ry([(x-L*sin(R2(i)),y-L*cos(R2(i))),(x,y),(x+L*sin(R2(i)),y-L*cos(R2(i)))])
    return s
s=hat(8,40,72,40)+refl(40,40,45,40)+ln(40,40,40,8,INK,.3,'1.3 1.2')+tx(40,5.5,'normal',z=3.7)+ang(40,40,11,-135,-90)+ang(40,40,11,-90,-45)+tx(35.6,26,'i')+tx(44.6,26,'r')+tx(10,10,'A')+tx(70,10,'B')+tx(40,48,'O')
s+=hat(92,40,154,40)+refl(120,40,45,38)+ln(120,40,140,60,BLU,.5,'1.4 1.2')+tx(142,63,'C')+ang(120,40,14,-45,45,GRN)+tx(140,38.5,'d',GRN)+tx(91,14,'A')+tx(149,14,'B')+ang(120,40,9,-180,-135)+tx(107,37.6,'α')+ang(120,40,9,-45,0)+tx(132.5,37.6,'α')
FIG(s,163,66,'Left: the law of reflection. Right: how far the light has turned',.97)
L(['**Ray optics** treats light as rays travelling in straight lines. A ray gives only the **direction** of light.','**Reflection:** the bouncing back of light into the same medium when it meets a reflecting surface.','**Laws of reflection:** (i) the incident ray, the reflected ray and the normal to the surface all lie in the same plane; (ii) the angle of incidence i is equal to the angle of reflection r.','These laws hold at **every point**, on flat, curved and rough surfaces. A rough surface sends parallel rays in many directions, because its normals point in many directions.','**Angle of deviation due to reflection:** the angle between the direction of the incident ray and the reflected ray.'])
BOX('i = r       d = 180° − 2i = 2α',True)
S('all angles i and r are measured from the **normal**. α is the glancing angle, measured from the mirror.')
s=hat(14,44,86,44)+f'<g opacity=".8">'+hat(16,33.5,84,54.5,1,20,BLU)+'</g>'+ry([(50-30*sin(R2(40)),44-38*cos(R2(40))),(50,44)])+ry([(50,44),(50+36*sin(R2(35)),44-36*cos(R2(35)))])+ry([(50,44),(50+38*sin(R2(69)),44-38*cos(R2(69)))],BLU)+ln(50,44,50,10,INK,.3,'1.3 1.2')+ln(50,44,50+34*sin(R2(17)),44-34*cos(R2(17)),BLU,.3,'1.3 1.2')+tx(49,7.5,'N')+tx(62,9.5,"N'",BLU)+tx(73,13,'R_1',RED)+tx(89,30,'R_2',BLU)+ang(50,44,26,-55,-21,GRN)+tx(80,22,'2θ',GRN)+ang(50,44,20,-90,-73,GRN)+tx(54.4,21.5,'θ',GRN,z=3.8)+tx(24,12,'I',RED)
E('The incident ray stays the same, but the mirror is tilted by an angle θ. Show that the reflected ray turns by 2θ.','at first the angle of incidence is i','the normal also turns by θ, so the new angle of incidence is i + θ',['new reflected ray is at i + θ from the new normal N′','the old reflected ray is at i − θ from N′','angle between them = (i + θ) − (i − θ)'],'2θ','Tilt the mirror a little')
FIG(s,110,60,'The mirror turns by θ, the light turns by 2θ')
T('The person behind the glass')
s=hat(70,60,70,4)+dot(24,34)+tx(21,38.5,'A')+ln(24,34,116,34,INK,.35,'1.4 1.2')+cr(116,34,1.1,'#fff')+tx(119,38.5,"A'")+ry([(24,34),(70,18)])+ry([(70,18),(34,5.5)])+ln(70,18,116,34,RED,.4,'1.4 1.2')+eye(28,4,1)+ln(50,18,70,18,INK,.25,'1.2 1.2')+tx(73.5,17,'O',a='start')+tx(73.5,38.5,'D',a='start')+ar(47,44,24,44,INK,.3)+ar(47,44,70,44,INK,.3)+tx(47,49,'d_o')+ar(93,44,70,44,INK,.3)+ar(93,44,116,44,INK,.3)+tx(93,49,'d_i')+tx(58,16.3,'i',z=3.7)+tx(58,21.4,'i',z=3.7)
FIG(s,140,64,'Draw this: a point A and its image A′ in a plane mirror')
D('Why the image is as far behind as we are in front',[('Ray AO is reflected along OB. Ray AD falls normally and comes straight back. Extended backwards, both meet at A′. Alternate and corresponding angles give:','∠DAO = i   and   ∠OA′D = i'),('So the triangles ODA and ODA′ are equal in every way:','AD = A′D')])
L(['The image in a plane mirror is **virtual, erect and laterally inverted** (left and right are exchanged).','It is of the **same size** as the object.','It is as far **behind** the mirror as the object is in front.','For two mirrors at an angle θ, the number of images is given below.'])
TAB([['⟨360¦θ⟩ is','Object','Number of images'],['even','anywhere','⟨360¦θ⟩ − 1'],['odd','on the bisector (symmetrical)','⟨360¦θ⟩ − 1'],['odd','not on the bisector','⟨360¦θ⟩']])
s=ln(20,4,20,64,GRN,1.1)+dot(20,4,1.2)+dot(20,11,1.2)+dot(20,64,1.2)+tx(15,6,'H')+tx(15,13,'E')+tx(15,66,'F')+hat(70,37.5,70,7.5)+ry([(20,4),(70,7.5),(20,11)],ORG)+ry([(20,64),(70,37.5),(20,11)])+ln(120,4,120,64,GRN,.8,'1.6 1.2')+ln(70,7.5,120,4,ORG,.35,'1.3 1.2')+ln(70,37.5,120,64,RED,.35,'1.3 1.2')+ar(82,22,82,7.5,INK,.3)+ar(82,22,82,37.5,INK,.3)+tx(88,23.5,'⟨h¦2⟩'.replace('⟨','').replace('¦','/').replace('⟩',''),a='start')+tx(70,45,'mirror')+tx(120,69,'image')
E('What is the least height of a mirror in which you can see your full image?','distance head to eye = h_1, eye to feet = h_2, and h = h_1 + h_2','by i = r, the ray from the head meets the mirror half way between head and eye, and the ray from the feet half way between feet and eye','mirror height = ⟨h_1¦2⟩ + ⟨h_2¦2⟩','⟨h¦2⟩, half your height. It does not depend on how far you stand','How tall must the mirror be?')
FIG(s,140,72,'Only half of your height is needed')
R('Your turn',[('Light falls on a mirror at 30° to its **surface**. Find i, r and d.','i = r = 60°, d = 60°'),
('Two mirrors are at 60°. How many images of a flower placed between them?','5'),
('You walk towards a mirror at 1 m s^{-1}. How fast does your image come towards you?','2 m s^{-1}')])

# spherical mirrors
P('Bend the mirror a little, and the picture grows, shrinks or turns upside down. Welcome to the spoon.')
H('The spoon that turns you upside down')
P('Cut a piece from a hollow shining ball. Polish the hollow side and you have a **concave** mirror. Polish the bulging side and you have a **convex** mirror.')
SEE('Where they live',['Concave: shaving mirror, dentist’s mirror, torch and headlamp reflector, solar cooker.','Convex: the rear-view mirror of a bus, the big round mirror at a road bend.','A dish antenna is a concave mirror for radio waves.'])
Rm=60;xp=70
s=cmir(xp,28,22,Rm)+ln(6,28,82,28,INK,.35)+dot(xp-Rm,28)+tx(xp-Rm,33.5,'C')+dot(xp-30,28)+tx(xp-31,33.5,'F')+tx(xp+3.8,33.5,'P')
for h in(-15,-8,8,15):
    xx=mx(xp,28,Rm,28+h);s+=ry([(14,28+h),(xx,28+h)])+ry([(xx,28+h),(xp-30,28)],RED,.6,.7)
s+=ar(55,53,40,53,INK,.3)+ar(55,53,70,53,INK,.3)+tx(55,51.6,'f',z=3.8)+ar(40,58,10,58,INK,.3)+ar(40,58,70,58,INK,.3)+tx(32,56.6,'R',z=3.8)
xq=112
s+=cmir(xq,28,22,Rm,0)+ln(90,28,160,28,INK,.35)+dot(xq+30,28)+tx(xq+30,33.5,'F')+tx(xq-4,33.5,'P')
for h in(-14,-7,7,14):
    xx=mx(xq,28,Rm,28+h,0);k=h/(xq+30-xx);s+=ry([(88,28+h),(xx,28+h)])+ry([(xx,28+h),(xx-20,28+h+20*k)],BLU)+ln(xx,28+h,xq+30,28,BLU,.3,'1.3 1.2')
FIG(s,163,62,'Left: concave, the rays meet at F. Right: convex, they only seem to come from F',.97)
L(['**Centre of curvature (C):** the centre of the sphere of which the mirror is a part. **Radius of curvature (R):** the radius of that sphere.','**Pole (P):** the middle point of the mirror. **Principal axis:** the line joining P and C.','**Focus (F):** light rays travelling parallel and close to the principal axis meet at a point (concave) or appear to come from a point (convex) on the axis. This point is the focus.','**Focal length (f):** the distance PF. **Focal plane:** the plane through F, perpendicular to the axis.','**Paraxial rays** travel very close to the principal axis and make small angles with it. **Marginal rays** fall far from the pole and make large angles; they meet at a different point. All our formulas are for paraxial rays.'])
s=cmir(120,40,33,110)+ln(4,40,132,40,INK,.35)
h=24;Mq=(mx(120,40,110,16),16)
s+=ry([(30,16),Mq])+ry([Mq,(65,40),(38,52)],RED,.6,.6)+ln(10,40,*Mq,BLU,.45,'1.4 1.2')+ln(Mq[0],16,Mq[0],40,INK,.3,'1.2 1.2')+dot(10,40)+dot(65,40)+tx(10,45.5,'C')+tx(66,45.5,'F')+tx(124,45.5,'P')+tx(Mq[0]+4,14,'M')+tx(30,38,'i',z=3.8)+tx(78,38,'2i',z=3.8)+tx(96,20.4,'i',z=3.8)+tx(97,25.6,'i',z=3.8)
FIG(s,140,60,'Draw this: a ray parallel to the axis meets the mirror at M')
D('The focus is half way to the centre',[('CM is the normal at M. The angle of incidence is i, so ∠MCP = i, and ∠MFP = 2i. In the right-angled triangles:','tan i = ⟨PM¦PC⟩       tan 2i = ⟨PM¦PF⟩'),('For paraxial rays the angles are small, so tan i ≈ i and tan 2i ≈ 2i:','2 ⟨PM¦PC⟩ = ⟨PM¦PF⟩   so   2PF = PC'),('PF = f and PC = R:','f = ⟨R¦2⟩')])
BOX('f = ⟨R¦2⟩')
Q('What do you think?',[('Why are dish antennas curved?','A dish is a concave reflector. Signals from a far satellite come as parallel rays. The dish brings them all to its focus, where the small receiver sits. So even a weak signal becomes strong.')])
R('Pick up your pen',[('A mirror is cut from a ball of radius 40 cm. Find its focal length.','20 cm'),
('A concave mirror is dipped in water. Does its focal length change?','No. Reflection does not depend on the medium.')])

H('Where will the image be?')
P('Four special rays know the way. Draw any two of them from the top of the object. Where they meet, there is the image.')
L(['A ray **parallel to the axis** goes, after reflection, through F (or seems to come from F).','A ray **through F** goes back parallel to the axis.','A ray **through C** falls normally and returns along the same path.','A ray falling **at P** is reflected with the axis as the normal.'])
T('Signs: a small promise we all keep')
s=cmir(80,30,18,60)+ln(8,30,152,30,INK,.4)+tx(83,36,'P',a='start')+ar(20,6,50,6,RED,.6)+tx(35,3.8,'incident light',RED,z=3.7)+ar(78,42,40,42,BLU,.6)+tx(58,47,'to the left: negative',BLU,z=3.7)+ar(83,42,122,42,GRN,.6)+tx(104,47,'to the right: positive',GRN,z=3.7)+ar(28,30,28,14,GRN,.6)+tx(26,20,'up: +',GRN,'end',3.7)+ar(28,30,28,43,BLU,.6)+tx(26,40,'down: −',BLU,'end',3.7)
FIG(s,158,51,'The Cartesian sign convention')
L(['Light is taken to travel from left to right, so the object is on the left.','All distances are measured from the **pole**.','To the right of the pole: **positive**. To the left: **negative**.','Heights above the axis: **positive**. Below the axis: **negative**.','So u is negative for a real object. f is **negative for a concave** mirror and **positive for a convex** mirror.'])
xp=146;f=33;u=126;h=15;y0=30;v=1/(1/f-1/u);hh=h*v/u;Rm=2*f
Dp=(mx(xp,y0,110,y0-h),y0-h)
s=cmir(xp,y0,25,110)+ln(8,y0,156,y0,INK,.35)+obj(xp-u,y0,h)+tx(xp-u,y0+5,'A')+tx(xp-u-3,y0-h,'B')+dot(xp-2*f,y0)+tx(xp-2*f,y0+5.2,'C')+dot(xp-f,y0)+tx(xp-f+2,y0-2,'F')+tx(xp+4,y0+5,'P')+tx(Dp[0]+4.5,Dp[1]+1,'D')
B=(xp-v,y0+hh)
s+=ry([(xp-u,y0-h),Dp])+ry([Dp,B,(B[0]-14,B[1]+14*(B[1]-Dp[1])/(Dp[0]-B[0]))],RED)+ry([(xp-u,y0-h),(xp,y0)],BLU)+ry([(xp,y0),B,(B[0]-20,B[1]+20*hh/v)],BLU)
m_=(hh+h)/(u-v);E_=(xp-.9,y0-h+m_*(u-.9));s+=ry([(xp-u,y0-h),E_],GRN)+ar(B[0],y0,B[0],B[1],ORG,.9)+tx(B[0]+.5,y0-2,"A'")+tx(B[0]+1,B[1]+5,"B'")+tx(E_[0]+4,E_[1]+2,'E')
FIG(s,158,62,'Draw this: object AB beyond C, image A′B′ between C and F')
D('The mirror equation',[('Triangles BPA and B′PA′ are similar (equal angles at P):','⟨A′B′¦AB⟩ = ⟨PA′¦PA⟩'),('Triangles DPF and B′A′F are similar, and PD = AB:','⟨A′B′¦AB⟩ = ⟨A′F¦PF⟩ = ⟨PA′ − PF¦PF⟩'),('Equate the two:','⟨PA′¦PA⟩ = ⟨PA′ − PF¦PF⟩'),('Put in the signs: PA = −u, PA′ = −v, PF = −f:','⟨v¦u⟩ = ⟨v − f¦f⟩ = ⟨v¦f⟩ − 1'),('Divide by v and rearrange:','⟨1¦v⟩ + ⟨1¦u⟩ = ⟨1¦f⟩')])
D('The size of the image',[('**Lateral magnification** m is the ratio of the height of the image to the height of the object:','m = ⟨h′¦h⟩'),('Use the first pair of triangles with A′B′ = −h′, AB = h:','⟨−h′¦h⟩ = ⟨−v¦−u⟩   so   m = −⟨v¦u⟩'),('With the mirror equation:','m = ⟨f − v¦f⟩ = ⟨f¦f − u⟩')])
BOX('⟨1¦v⟩ + ⟨1¦u⟩ = ⟨1¦f⟩       m = ⟨h′¦h⟩ = −⟨v¦u⟩ = ⟨f¦f − u⟩')
M('m negative: inverted and real. m positive: erect and virtual.')
TAB([['Object (concave mirror)','Image','Nature'],['at infinity','at F','real, inverted, a point'],['beyond C','between C and F','real, inverted, smaller'],['at C','at C','real, inverted, same size'],['between C and F','beyond C','real, inverted, bigger'],['at F','at infinity','—'],['between F and P','behind the mirror','virtual, erect, bigger'],['**convex** mirror, anywhere','between P and F, behind','virtual, erect, smaller']])
E('An object is 20 cm from a concave mirror of focal length 15 cm. Where must a screen be placed, and what is the nature of the image?','u = −20 cm, f = −15 cm','⟨1¦v⟩ = ⟨1¦f⟩ − ⟨1¦u⟩,   m = −⟨v¦u⟩',['⟨1¦v⟩ = ⟨1¦−15⟩ − ⟨1¦−20⟩ = ⟨−4 + 3¦60⟩ = −⟨1¦60⟩','m = −⟨−60¦−20⟩ = −3'],'v = −60 cm: screen 60 cm in front of the mirror. The image is real, inverted and 3 times bigger','Mirror sums, sign by sign')
E('An object 4 cm tall is 6 cm in front of a concave mirror of radius 24 cm. Find the position, height, magnification and nature of the image.','u = −6 cm, f = −12 cm, h = 4 cm','⟨1¦v⟩ = ⟨1¦f⟩ − ⟨1¦u⟩,   m = −⟨v¦u⟩',['⟨1¦v⟩ = −⟨1¦12⟩ + ⟨1¦6⟩ = ⟨1¦12⟩   so   v = +12 cm','m = −⟨12¦−6⟩ = +2,   h′ = 2 × 4'],'12 cm behind the mirror; 8 cm tall; m = 2; virtual, erect and twice the size')
E('A concave mirror of focal length 20 cm forms an image three times the size of the object. Find the two possible distances of the object.','f = −20 cm, m = +3 or −3','m = ⟨f¦f − u⟩',['m = +3:  3(−20 − u) = −20   so   u = −⟨40¦3⟩ cm','m = −3:  −3(−20 − u) = −20   so   u = −⟨80¦3⟩ cm'],'⟨40¦3⟩ cm (virtual image) and ⟨80¦3⟩ cm (real image) in front of the mirror')
E('A thin rod of length ⟨f¦3⟩ lies along the axis of a concave mirror of focal length f. Its image is real and longer, and one end of the image just touches one end of the rod. Find the longitudinal magnification.','the common end must be at C, at 2f','the other end is at u_B = 2f − ⟨f¦3⟩ = ⟨5f¦3⟩',['⟨1¦v_B⟩ = ⟨1¦f⟩ − ⟨3¦5f⟩ = ⟨2¦5f⟩   so   v_B = ⟨5f¦2⟩ (distances)','length of image = ⟨5f¦2⟩ − 2f = ⟨f¦2⟩'],'⟨f¦2⟩ ÷ ⟨f¦3⟩ = 1.5')
MC('A rod of length 10 cm lies along the axis of a concave mirror of focal length 10 cm, with its nearer end 20 cm from the mirror. The length of the image is',['2.5 cm','5 cm','10 cm','15 cm'],1,'The near end is at C, so its image is at 20 cm. For the far end, u = −30: ⟨1¦v⟩ = −⟨1¦10⟩ + ⟨1¦30⟩ = −⟨1¦15⟩, so 15 cm. Length = 20 − 15 = 5 cm.')
MC('An object is in front of a **convex** mirror of focal length f. The greatest and least distances of the object for a real and magnified image are',['2f and c','c and ∞','f and 0','none of these'],3,'A convex mirror never makes a real or a magnified image of a real object. The word “convex” is the trap.')
R('Now you try',[('An object is 30 cm from a convex mirror of f = 15 cm. Find v and m.','v = +10 cm, m = +⟨1¦3⟩'),
('Why is a convex mirror used as the rear-view mirror of a bus?','The image is always erect and small, so a wide view of the road is seen.')])

# speed of light
P('Mirrors turn light around. In 1849 a Frenchman used one, 8 km away, to measure the unmeasurable: how fast light runs.')
H('Catching light with a toothed wheel')
P('Look at a friend through the blades of a table fan. Slow fan: the friend blinks. At certain speeds he may vanish. Hippolyte Fizeau used a wheel with teeth in the same way.')
s=''
a0=[(x,y) for x,y in((0,0),)]
def gear(x,y,r,n=20):
    p=[]
    for i in range(n):
        for a,rr in((0,r),(.5,r),(.5,r*.84),(1,r*.84)):
            t=2*pi*(i+a)/n;p.append((x+rr*cos(t),y+rr*sin(t)))
    return pt('M'+' L'.join(f'{a:.2f},{b:.2f}' for a,b in p)+' Z',INK,.4,'rgba(190,190,205,.6)')
s+=bulb(40,7,'')+tx(33,6,'S')+ry([(40,11),(40,30)],ORG,.7)+ln(33,37,47,23,BLU,1)+tx(50,22.5,'G',BLU,'start')+ry([(40,30),(136,30)],ORG,.7,.62)+ry([(136,31.4),(14,31.4)],RED,.5,.35)+hat(137,42,137,18,1)+tx(144,31.5,'M',a='start')+f'<g transform="translate(74,0) scale(.32,1) translate(-74,0)">{gear(74,44,16)}</g>'+dot(74,44)+tx(80,55,'toothed wheel',a='start',z=3.7)+eye(9,31.4,-1)+ar(105,40,74,40,INK,.3)+ar(105,40,136,40,INK,.3)+tx(105,45,'d (about 8 km)',z=3.7)+tx(41,42,'half-silvered glass',z=3.6)
FIG(s,158,63,'Draw this: Fizeau’s apparatus')
L(['**Arrangement:** light from S falls on a half-silvered glass plate G kept at 45°. It is sent through a **cut** of a rotating toothed wheel (N teeth and N cuts of equal width), travels a long distance d (about 8 km) to a mirror M and comes back. It passes through the wheel and the glass G to the observer.','**Working:** when the wheel is still, the returning light passes through the same cut and is seen. The speed of the wheel is slowly increased until the light **vanishes for the first time**. Now the light that went out through a cut comes back to find the next **tooth** in its place.'])
D('From a wheel to the speed of light',[('Light goes to the mirror and back, a distance 2d, in time t:','v = ⟨2d¦t⟩'),('In the same time the wheel turns from a cut to the next tooth. There are N teeth and N cuts, so:','θ = ⟨2π¦2N⟩ = ⟨π¦N⟩'),('If the angular speed is ω:','ω = ⟨θ¦t⟩ = ⟨π¦Nt⟩   so   t = ⟨π¦Nω⟩'),('Put this t in the first line:','v = ⟨2dNω¦π⟩')])
BOX('v = ⟨2dNω¦π⟩')
P('Fizeau’s value was close to the modern one, 2.99792 × 10^8 m s^{-1} in air. If the wheel is turned at 2ω, the light is seen again through the **next cut**. It vanishes at odd multiples of ω and appears at even multiples.')
R('Before you turn the page',[('Why did Fizeau need a mirror so far away?','Light is so fast that a short path would need a wheel turning impossibly fast.'),
('N = 720, d = 8 km, and the light vanishes at 13 turns a second. Find v.','ω = 81.7 rad s^{-1}; v = ⟨2 × 8000 × 720 × 81.7¦π⟩ = 3.0 × 10^8 m s^{-1}')])

H('Light changes gear')
P('You run fast on a road, slower on a beach, and slowest in water. Light, too, is slower in water and glass than in vacuum. How many times slower? That number is the **refractive index**.')
L(['**Refractive index** n of a transparent medium is the ratio of the speed of light in vacuum c to the speed of light in that medium v. It has no unit.','n = 1 for vacuum, the smallest. For every other medium n > 1.','A medium with a higher n is **optically denser**: light is slower in it. This has nothing to do with ordinary density. Oil floats on water, yet it is optically denser.'])
BOX('n = ⟨c¦v⟩')
TAB([['Medium','n','Medium','n'],['Air','1.0003','Glass','1.52'],['Ice','1.31','Sapphire','1.77'],['Pure water','1.33','Zircon','1.92'],['Ethyl alcohol','1.36','Cubic zirconia','2.16'],['Quartz','1.46','Diamond','2.42'],['Olive oil','1.48','Gallium phosphide','3.50']])
L(['**Optical path** of a medium is the distance d′ light travels in vacuum in the same time in which it travels a distance d in the medium.'])
D('A longer road in disguise',[('Time in the medium for a distance d, and in vacuum for a distance d′, are the same:','t = ⟨d¦v⟩ = ⟨d′¦c⟩'),('So:','d′ = ⟨c¦v⟩ d = nd')])
BOX('d′ = nd')
E('Water has a refractive index of 1.33. Find the speed of light in it.','n = 1.33','v = ⟨c¦n⟩','⟨3 × 10^8¦1.33⟩','2.26 × 10^8 m s^{-1}','Slower and slower')
E('Light goes through a glass slab 50 cm thick, n = 1.5. Find (a) its speed in glass, (b) the time taken, (c) the optical path.','d = 0.5 m','v = ⟨c¦n⟩,   t = ⟨d¦v⟩,   d′ = nd',['v = ⟨3 × 10^8¦1.5⟩ = 2 × 10^8 m s^{-1}','t = ⟨0.5¦2 × 10^8⟩','d′ = 1.5 × 0.5'],'2 × 10^8 m s^{-1};  2.5 × 10^{-9} s;  0.75 m. In vacuum it would have gone 25 cm more')
MC('The speed of light in a uniform medium depends on',['its intensity','its wavelength','the nature of propagation','the motion of the source with respect to the medium'],1,'In a medium red light is a little faster than violet. That is why a prism makes colours. A brighter light is not faster.')
MC('The velocity and wavelength of light in air are V_a and λ_a, and in water V_w and λ_w. The refractive index of water is',['⟨V_w¦V_a⟩','⟨V_a¦V_w⟩','⟨λ_w¦λ_a⟩','⟨V_aλ_a¦V_wλ_w⟩'],1,'n = speed in air ÷ speed in water. The frequency is the same in both, so n is also ⟨λ_a¦λ_w⟩, the upside-down of option (c).')
R('Can you do these?',[('Light takes 10^{-9} s to cross 20 cm of a liquid. Find n.','v = 2 × 10^8, n = 1.5'),
('Which is optically denser, water or ice?','Water (1.33 against 1.31)')])

# refraction
P('Light changes its speed at a boundary. If it arrives slanting, one side of the beam slows down first, and the beam **turns**.')
H('The straw that breaks in water')
P('A row of people marches slanting from a hard road into sand. Those who enter the sand first slow down, so the whole row swings round. Light swings round for the same reason.')
def refr(x,y,i,n1,n2,L1,L2,c=RED):
    r=D2(asin(n1*sin(R2(i))/n2));return ry([(x-L1*sin(R2(i)),y-L1*cos(R2(i))),(x,y),(x+L2*sin(R2(r)),y+L2*cos(R2(r)))],c),r
s=rc(6,30,66,28,'rgba(120,180,240,.35)','none',0)+ln(6,30,72,30,INK,.5)+ln(39,3,39,57,INK,.3,'1.3 1.2')
a,r=refr(39,30,50,1,1.5,34,30);s+=a+ln(39,30,39+28*sin(R2(50)),30+28*cos(R2(50)),BLU,.4,'1.4 1.2')+ang(39,30,10,-140,-90)+tx(33.6,18.4,'i')+ang(39,30,12,90-r,90)+tx(42.6,45.5,'r')+ang(39,30,20,40,90-r,GRN)+tx(57.5,49,'d',GRN)+tx(66,27,'n_1',z=3.8)+tx(66,35.5,'n_2',z=3.8)+tx(39,64,'into a denser medium: d = i − r',z=3.7)
s+=rc(90,4,66,26,'rgba(120,180,240,.35)','none',0)+ln(90,30,156,30,INK,.5)+ln(123,3,123,57,INK,.3,'1.3 1.2')
a,r=refr(123,30,32,1.5,1,30,34);s+=a+ln(123,30,123+27*sin(R2(32)),30+27*cos(R2(32)),BLU,.4,'1.4 1.2')+ang(123,30,11,-122,-90)+tx(119.4,17,'i')+ang(123,30,10,90-r,90)+tx(128,43,'r')+ang(123,30,20,90-r,58,GRN)+tx(141,46,'d',GRN)+tx(150,27,'n_1',z=3.8)+tx(150,35.5,'n_2',z=3.8)+tx(123,64,'into a rarer medium: d = r − i',z=3.7)
FIG(s,163,67,'Draw both. Denser: towards the normal. Rarer: away from the normal',.97)
L(['**Refraction** is the passing of light from one optical medium to another through a boundary.','**Laws of refraction:** (i) the incident ray, the refracted ray and the normal all lie in the same plane; (ii) the ratio of the sine of the angle of incidence in the first medium to the sine of the angle of refraction in the second medium is equal to the ratio of the refractive index of the second medium to that of the first. This is **Snell’s law**.','**Angle of deviation due to refraction:** the angle between the directions of the incident ray and the refracted ray.','At **normal incidence**, i = 0 and the light goes straight in.'])
BOX('⟨sin i¦sin r⟩ = ⟨n_2¦n_1⟩       n_1 sin i = n_2 sin r')
L(['**Simultaneous reflection and refraction:** at any surface a part of the light is reflected and the other part refracted at the same time. So the refracted light is weaker. Half-silvered glass is made for this.','**Principle of reversibility:** light will follow exactly the same path if its direction of travel is reversed.','**Relative refractive index** of the second medium with respect to the first: n_{21} = ⟨n_2¦n_1⟩.','Inverse rule: n_{12} = ⟨1¦n_{21}⟩.   Chain rule: n_{32} = n_{31} × n_{13+}'.replace('n_{13+}','n_{12}')+', that is, ⟨n_3¦n_2⟩ = ⟨n_3¦n_1⟩ × ⟨n_1¦n_2⟩.'])
E('Light goes from an oil into glass of refractive index 1.5. The refractive index of glass with respect to the oil is 1.25. Find the refractive index of the oil.','n_g = 1.5, n_{go} = 1.25','n_{go} = ⟨n_g¦n_o⟩','n_o = ⟨1.5¦1.25⟩','1.2','Relative, not absolute')
MC('For light falling from air on a slab of refractive index 2, the greatest possible angle of refraction is',['30°','45°','60°','90°'],0,'The greatest i is 90°. sin r = ⟨sin 90°¦2⟩ = ⟨1¦2⟩, so r = 30°.')
Q('Is it a trick mirror?',[('Some glass is half-silvered: a mirror from the bright side and a window from the dark side. How can you test a mirror in a strange room?','Touch it with your finger nail. If there is a small gap between the nail and its image, it is an ordinary mirror, silvered at the back. If the nail touches its image, someone may be able to see through it.')])
R('Your turn',[('Light enters glass (n = 1.5) from air at 30°. Find r. (sin 19.5° = 0.333)','19.5°'),
('n of glass is 1.5 and of water ⟨4¦3⟩. Find n of glass with respect to water.','1.125')])

H('The tank that looks shallow')
P('Children who jump into a clear pond are often surprised: it is deeper than it looked. Light from the bottom bends away from the normal as it leaves the water. Our eye follows it straight back and sees the bottom **raised**.')
r_=D2(asin(1.33*sin(R2(22))))
s=rc(20,26,100,40,'rgba(120,180,240,.35)','none',0)+wr((20,16),(20,66),(120,66),(120,16))+ln(20,26,120,26,INK,.4)
xo=56;xb=xo+40*tan(R2(22));yi=26+(xb-xo)/tan(R2(r_))
s+=dot(xo,66)+tx(xo-4,64,'O')+ln(xo,66,xo,10,INK,.3,'1.3 1.2')+ry([(xo,66),(xb,26),(xb+22*tan(R2(r_)),4)])+ln(xb,26,xo,yi,RED,.4,'1.3 1.2')+cr(xo,yi,1.2,'#fff')+tx(xo-4,yi+1.5,'I')+ln(xb,8,xb,44,INK,.3,'1.3 1.2')+tx(xo-4,24,'D')+tx(xb+4,31.5,'B')+tx(xb-3,41,'i',z=3.8)+tx(xb+4,15,'r',z=3.8)+tx(xo+2.6,55,'i',z=3.8)+tx(xo+2.8,yi-7,'r',z=3.8)+eye(xb+26*tan(R2(r_)),2,1,.9)+ar(36,46,36,26,INK,.3)+ar(36,46,36,66,INK,.3)+tx(32,47,'d')+ar(45,(26+yi)/2,45,26,INK,.3)+ar(45,(26+yi)/2,45,yi,INK,.3)+tx(41,(26+yi)/2+1.5,"d'")+tx(108,22,'air, n_2',z=3.7)+tx(106,36,'water, n_1',z=3.7)
FIG(s,140,70,'Draw this: O is the real bottom, I is where it appears')
D('How shallow does it look?',[('Snell’s law at B:','n_1 sin i = n_2 sin r'),('We look nearly straight down, so the angles are small and sin ≈ tan:','n_1 tan i = n_2 tan r'),('From triangles DOB and DIB, tan i = ⟨DB¦DO⟩ and tan r = ⟨DB¦DI⟩. DB cancels:','⟨n_1¦DO⟩ = ⟨n_2¦DI⟩'),('With DO = d and DI = d′:','d′ = ⟨n_2¦n_1⟩ d')])
BOX('from air (n_2 = 1):  d′ = ⟨d¦n⟩       raised by  d − d′ = d (1 − ⟨1¦n⟩)')
E('A coin lies under three liquids: 30 cm of n = 1.3, 16 cm of n = 1.4 and 20 cm of n = 1.5. How deep does it appear from above?','three layers','d′ = ⟨d_1¦n_1⟩ + ⟨d_2¦n_2⟩ + ⟨d_3¦n_3⟩','⟨30¦1.3⟩ + ⟨16¦1.4⟩ + ⟨20¦1.5⟩ = 23.1 + 11.4 + 13.3','47.8 cm. Each layer looks thinner, but the coin still appears at the bottom of the lowest one','Three liquids, one coin')
MC('An air bubble in a glass slab (n = 1.5) appears 5 cm deep from one side and 3 cm deep from the opposite side. The thickness of the slab is',['8 cm','10 cm','12 cm','16 cm'],2,'Real depth = n × apparent depth on each side: 1.5 × 5 + 1.5 × 3 = 12 cm. Just adding 5 and 3 gives the wrong option (a).')
T('The sky plays the same trick')
L(['The air near the Earth is denser, so light from the Sun bends as it comes down. We see the Sun about **2 minutes before** it really rises and 2 minutes after it really sets.','Near the horizon the Sun looks a little flat (oval) for the same reason.','**Stars twinkle** because the layers of air keep moving, and their refractive index keeps changing. The light bends a little this way and that, all the time.'])
MC('Stars twinkle due to',['reflection','total internal reflection','refraction','polarisation'],2,'Starlight is refracted by layers of air that are always moving.')
R('Pick up your pen',[('A fish is 1.2 m below the surface (n = ⟨4¦3⟩). How deep does it appear?','0.9 m'),
('A mark under a 6 cm glass slab appears raised by 2 cm. Find n.','⟨6¦4⟩ = 1.5')])

# TIR
P('Light leaving water bends away from the normal. Make it more slanting, and it bends still more. At some angle it can only crawl along the surface. And after that?')
H('When light cannot get out')
P('Skip a flat stone on a lake. Thrown steeply, it sinks. Thrown very flat, it bounces. Light coming from below the water does this at the surface.')
s=rc(6,26,150,30,'rgba(120,180,240,.35)','none',0)+ln(6,26,156,26,INK,.5)
ic=D2(asin(1/1.33))
for x0,i,l in((28,25,'small i: goes out'),(78,ic,'i = i_c: r = 90°'),(130,62,'i > i_c: comes back')):
    s+=ln(x0,8,x0,54,INK,.3,'1.3 1.2');L1=28 if i<60 else 27
    p=(x0-L1*sin(R2(i)),26+L1*cos(R2(i)))
    if i<40:
        rr=D2(asin(1.33*sin(R2(i))));s+=ry([p,(x0,26),(x0+24*sin(R2(rr)),26-24*cos(R2(rr)))])+tx(x0+4,14,'r',z=3.8)
    elif i<60:s+=ry([p,(x0,26)])+ry([(x0,25.6),(x0+24,25.6)])
    else:s+=ry([p,(x0,26),(x0+L1*sin(R2(i)),26+L1*cos(R2(i)))])
    s+=tx(x0-3.4 if i<60 else x0-6,40 if i<60 else 35,'i' if i<40 else 'i_c' if i<60 else 'i',z=3.8)+tx(x0,61.5,l,z=3.7)
s+=tx(150,22,'air',z=3.7)+tx(149,53,'water',z=3.7)
FIG(s,163,64,'Draw this: three rays from under water',.97)
L(['**Critical angle** i_c: the angle of incidence in the denser medium for which the angle of refraction is 90°, so that the refracted ray grazes the boundary.','**Total internal reflection:** for any angle of incidence greater than the critical angle, the entire light is reflected back into the denser medium itself.','**Two conditions:** (i) light must travel from a denser to a rarer medium; (ii) the angle of incidence in the denser medium must be greater than the critical angle.'])
D('Finding the critical angle',[('Put r = 90° in Snell’s law:','n_1 sin i_c = n_2 sin 90° = n_2'),('So:','sin i_c = ⟨n_2¦n_1⟩'),('If the rarer medium is air:','sin i_c = ⟨1¦n⟩')])
BOX('sin i_c = ⟨n_2¦n_1⟩       with air:  sin i_c = ⟨1¦n⟩')
TAB([['Material','n','i_c','Material','n','i_c'],['Ice','1.310','49.8°','Calcite','1.658','37.0°'],['Water','1.333','48.6°','Flint glass','1.890','31.9°'],['Fused quartz','1.458','43.3°','Diamond','2.417','24.4°'],['Crown glass','1.541','40.5°','Rutile','2.621','22.4°']])
s=''
MC('A ray in a transparent medium of refractive index n falls at 45° on its surface with air. It will be totally reflected if n is',['1.25','1.33','1.4','1.5'],3,'We need n sin 45° > 1, that is n > 1.414. Only 1.5 is greater. 1.4 just misses.')
s=pt('M20,6 L20,46 L62,46 Z',INK,.6,'rgba(120,180,240,.35)')+ry([(4,26),(40.9,26)])+ln(32,35,50,17,INK,.3,'1.3 1.2')+rc(20,42.6,3.4,3.4,'none',INK,.3)+tx(31,31.5,'45°',z=3.5)
E('Red, green and blue light together enter a right-angled 45° prism normally and fall on its slanting face. The refractive indices are 1.39, 1.44 and 1.47. Which colours are totally reflected?','i = 45° at the slanting face','total reflection needs n > ⟨1¦sin 45°⟩ = 1.414','red 1.39: less.   green 1.44: more.   blue 1.47: more','Green and blue are totally reflected. Red goes out','Red escapes')
FIG(s,72,50,'One face, two fates')
R('Now you try',[('Find the critical angle of a liquid with n = 2.','30°'),
('Can light going from air into glass be totally reflected?','No. It must go from denser to rarer.')])

H('Diamonds, deserts and doctors')
P('One small idea, total internal reflection, explains a jewel, a ghost lake on a hot road, a fish’s view of the world, and the cable that brings the internet to your town.')
AN('Why does a diamond glitter?',['Its refractive index is very high (2.417), so its critical angle is very small, only 24.4°.','Light that enters it meets the inner faces at angles between 24.4° and 90° most of the time and is totally reflected again and again.','The faces are cut so that the light finally comes out at a few places, with great brightness.'])
s=rc(4,44,70,10,'rgba(235,190,110,.6)','none',0)+pt('M62,14 C48,30 40,40 34,40 C26,40 16,28 10,18',RED,.6)+head(22,34,-2.4,RED)+ln(10,18,40,54,RED,.35,'1.3 1.2')+eye(7,15,-1)+ln(62,44,62,20,'#7a5230',1.2)+cr(62,14,5.5,'#5a9a4a','#3a7a3a',.4)+tx(38,62,'mirage: hot ground',z=3.8)+tx(60,51,'hot air, rarer',z=3.3,a='middle')
s+=rc(88,44,70,10,'rgba(200,225,245,.9)','none',0)+pt('M146,40 C132,22 122,16 116,16 C108,16 100,26 94,36',RED,.6)+head(104,22,2.4,RED)+ln(94,36,130,2,RED,.35,'1.3 1.2')+eye(91,39,-1)+rc(142,38,8,6,'#c98a5a')+pt('M141,38 L146,33 L151,38 Z',INK,.4,'#8a4a3a')+tx(122,62,'looming: cold ground',z=3.8)+tx(124,51,'cold air, denser',z=3.3)
FIG(s,163,65,'Light bends little by little, and at last turns back',.97)
L(['**Mirage:** on hot days the air near the ground is hotter and rarer. Light coming down from a tall tree bends away from the normal in each layer, and near the ground it is totally reflected. It enters our eye from below. We see an upside-down tree, as if there were water on the road.','**Looming:** in very cold places the air near the ground is colder and denser. Light going up from an object is turned back down. So an image is seen hanging in the air above the object.'])
s=pt('M22,4 L22,44 L62,44 Z',INK,.6,'rgba(120,180,240,.35)')+ry([(6,16),(34,16),(34,62)],RED)+ry([(6,28),(46,28),(46,62)],BLU)+tx(5,14,'A',z=3.7)+tx(5,31.5,'B',z=3.7)+tx(34,67,"A'",z=3.7)+tx(46,67,"B'",z=3.7)+tx(13,52,'turned by 90°',z=3.6)
s+=pt('M92,2 L92,58 L120,30 Z',INK,.6,'rgba(120,180,240,.35)')+ry([(76,14),(104,14),(104,46),(76,46)],RED)+ry([(76,23),(113,23),(113,37),(76,37)],BLU)+tx(74,13,'A',z=3.7)+tx(74,27,'B',z=3.7)+tx(74,50,"A'",z=3.7)+tx(74,36,"B'",z=3.7)+tx(100,66,'turned by 180°',z=3.6)
FIG(s,130,70,'Glass prisms that work better than mirrors')
L(['**Reflecting prisms:** a 45°–90°–45° glass prism can turn light through **90°** or **180°** by total internal reflection. The critical angle of the glass must be less than 45°. They are used in binoculars and periscopes, and give brighter images than mirrors.'])
T('The fish’s round window')
hd=26;Rr=hd*tan(R2(ic))
s=rc(8,24,144,38,'rgba(120,180,240,.35)','none',0)+ln(8,24,152,24,INK,.5)+dot(80,24+hd,1.2)+tx(80,57,'A')+ln(80,8,80,24+hd,INK,.3,'1.3 1.2')
for q in(-1,1):s+=ry([(80+q*62,22.6),(80+q*Rr,23.6)],RED)+ry([(80+q*Rr,24),(80,24+hd)],RED)
s+=tx(76,20,'C')+tx(80+Rr+3,30,'B')+ln(80+Rr,10,80+Rr,38,INK,.3,'1.3 1.2')+ang(80,24+hd,10,-90,-90+ic)+tx(84.6,37.5,'i_c',z=3.7)+ar(80+Rr/2,15,80,15,INK,.3)+ar(80+Rr/2,15,80+Rr,15,INK,.3)+tx(80+Rr/2,13.4,'R',z=3.8)+ar(66,37,66,24,INK,.3)+ar(66,37,66,50,INK,.3)+tx(62,38.5,'d')
FIG(s,158,64,'Draw this: the whole world above enters through one circle')
D('How wide is the window?',[('A ray that just grazes the surface enters at the critical angle:','sin i_c = ⟨n_2¦n_1⟩'),('In triangle ABC:','sin i_c = ⟨CB¦AB⟩ = ⟨R¦√{d^2 + R^2}⟩'),('Equate, square and turn upside down:','⟨R^2 + d^2¦R^2⟩ = ⟨n_1^{2}¦n_2^{2}⟩   so   ⟨d^2¦R^2⟩ = ⟨n_1^{2} − n_2^{2}¦n_2^{2}⟩'),('Take the root:','R = d √{⟨n_2^{2}¦n_1^{2} − n_2^{2}⟩}')])
BOX('radius of illumination:  R = ⟨d¦√{n^2 − 1}⟩   (air above)')
P('**Snell’s window** is this bright circle through which an eye under water sees everything outside. The angle of view is 2i_c, about 97° for water. In the same way, light from a lamp inside a tank comes out only through such a circle.')
E('A swimmer looks up from a depth of 10 m in a pool (n = ⟨4¦3⟩). Find the radius of the circle of light and the angle of view.','d = 10 m','R = ⟨d¦√{n^2 − 1}⟩,   sin i_c = ⟨1¦n⟩',['R = ⟨10¦√{⟨16¦9⟩ − 1}⟩ = ⟨30¦√{7}⟩','i_c = sin^{-1}(⟨3¦4⟩) = 48.6°'],'11.3 m, and 2 × 48.6° = 97.2°','Looking up from below')
T('The pipe that carries light')
s=rc(40,8,116,8,'rgba(170,205,235,.5)',INK,.4)+rc(40,16,116,20,'rgba(90,160,235,.45)',INK,.4)+rc(40,36,116,8,'rgba(170,205,235,.5)',INK,.4)+ln(14,26,60,26,INK,.3,'1.3 1.2')
ra=26;s+=ry([(16,26+24*tan(R2(38))),(40,26)])+ry([(40,26),(40+10/tan(R2(ra)),16),(40+30/tan(R2(ra)),36),(40+50/tan(R2(ra)),16)])+tx(34,33,'i_a',z=3.7,a='end')+tx(52,24.8,'r_a',z=3.7)+tx(37,24,'A',a='end')+tx(40+10/tan(R2(ra)),13.6,'B')+tx(150,28,'core n_1',z=3.6,a='end')+tx(150,13.6,'cladding n_2',z=3.6,a='end')+tx(20,14,'outside n_3',z=3.6)
FIG(s,163,48,'Draw this: light trapped inside an optical fibre',.97)
L(['An **optical fibre** has an inner **core** and an outer **cladding** (sleeving). The core has the higher refractive index.','Light enters so that it meets the wall at more than the critical angle. It is totally reflected thousands of times and travels very far with almost no loss, even round bends.','**Uses:** telephone, cable television, internet. An **endoscope** is a bundle of fibres that carries light into the body and the picture out, so a doctor can see the stomach without cutting.'])
L(['**Acceptance angle** i_a: the angle at which light must enter the end of the fibre so that it meets the core–cladding boundary at the critical angle. Light within the cone of this angle (**acceptance cone**) is guided.'])
D('How wide is the open door?',[('Snell’s law at the end A:','n_3 sin i_a = n_1 sin r_a'),('At B, sin i_c = ⟨n_2¦n_1⟩, and i_c = 90° − r_a. So:','cos r_a = ⟨n_2¦n_1⟩'),('Then:','sin r_a = √{1 − cos^2 r_a} = ⟨√{n_1^{2} − n_2^{2}}¦n_1⟩'),('Put it in the first line. n_1 cancels:','n_3 sin i_a = √{n_1^{2} − n_2^{2}}')])
BOX('sin i_a = ⟨√{n_1^{2} − n_2^{2}}¦n_3⟩       NA = n_3 sin i_a = √{n_1^{2} − n_2^{2}}')
S('NA is the **numerical aperture**. For air outside, n_3 = 1.')
E('A fibre has a core of n = 1.68 and cladding of n = 1.44. Find the acceptance angle in air (a) with the cladding, (b) without any cladding.','n_1 = 1.68, n_2 = 1.44, n_3 = 1','sin i_a = √{n_1^{2} − n_2^{2}}',['(a) √{(1.68)^2 − (1.44)^2} = 0.865','(b) n_2 = 1:  √{(1.68)^2 − 1} = 1.35, more than 1'],'(a) about 60°.  (b) No angle has a sine above 1. It means that light entering at **any** angle from 0° to 90° is guided. This happens whenever n_1 is more than √{2}','Opening the door of a fibre')
R('Before you turn the page',[('A lamp is 1.2 m deep in water (n = ⟨4¦3⟩). Find the radius of the bright circle on the surface.','1.2 × ⟨3¦√{7}⟩ = 1.36 m'),
('Why must the cladding have a lower refractive index than the core?','Total internal reflection needs light to go from denser to rarer')])

# slab
P('After so much drama, a quiet case. Light goes into a flat slab and comes out on the other side. Has anything changed?')
H('A step to the side')
P('Walk through a revolving crowd at a slant and you come out facing the same way, but a little to one side. Light does so in a glass slab.')
i=55;n=1.5;r=D2(asin(sin(R2(i))/n));t=30;x1=66;y1=18;x2=x1+t*tan(R2(r));xe=x1+t*tan(R2(i))
s=rc(24,18,110,30,'rgba(120,180,240,.35)',INK,.5)+ry([(x1-15*tan(R2(i)),3),(x1,18),(x2,48),(x2+13*tan(R2(i)),61)])+ln(x1,18,x1+42*tan(R2(i)),60,BLU,.4,'1.4 1.2')+ln(x1,3,x1,56,INK,.3,'1.3 1.2')+ln(x2,34,x2,62,INK,.3,'1.3 1.2')
L_=(xe-x2)*cos(R2(i));ex,ey=x2+L_*cos(R2(i)),48-L_*sin(R2(i));s+=ln(x2,48,ex,ey,GRN,.7)+tx((x2+ex)/2+3.4,(48+ey)/2+3.8,'L',GRN)+tx(x1-4,10,'i',z=3.8)+tx(x1+4,31,'r',z=3.8)+tx(x1+17,42.5,'i − r',z=3.4,a='middle')+tx(x1-3.4,22.4,'B',a='end')+tx(x2-3,52.6,'C',a='end')+tx(x1-4,46.5,'F',a='end')+tx(ex+2,ey-1.5,'E',a='start')+ar(32,33,32,18,INK,.3)+ar(32,33,32,48,INK,.3)+tx(36,34.5,'t')+tx(120,24,'glass',z=3.7)+tx(x2+4,56,'i',z=3.8)
FIG(s,158,65,'Draw this: the ray leaves parallel to itself, shifted by L')
D('How far to the side?',[('In the right-angled triangle BCE:','sin (i − r) = ⟨L¦BC⟩'),('In the right-angled triangle BCF:','cos r = ⟨t¦BC⟩'),('Divide one by the other. BC cancels:','L = t ⟨sin (i − r)¦cos r⟩')])
BOX('L = t ⟨sin (i − r)¦cos r⟩')
P('The **lateral displacement** L is larger for a thicker slab, a larger angle of incidence and a higher refractive index. For normal incidence it is zero.')
E('A slab is 0.25 m thick with n = 1.5. Light falls on it at 60°. Find the lateral displacement.','t = 0.25 m, i = 60°','sin r = ⟨sin i¦n⟩,   L = t ⟨sin (i − r)¦cos r⟩',['sin r = ⟨0.866¦1.5⟩ = 0.58,   r = 35.25°','L = 0.25 × ⟨sin 24.75°¦cos 35.25°⟩'],'0.1281 m = 12.81 cm','Measuring the step')
R('Can you do these?',[('When light falls normally on a slab, find L and the angle of the emergent ray.','L = 0; it goes straight on'),
('Two slabs of the same thickness have n = 1.5 and 1.7. Which shifts the ray more at the same i?','The one with 1.7')])

# single surface
P('Flat glass only shifts light. Curve its face, and it can gather light to a point. First one curved face, then two.')
H('One curved step')
P('Think of a round glass paperweight. Its bulging face pulls the rays together, because the normal at each point leans towards the centre.')
s=pt('M66,6 A56,56 0 0 0 66,58 L156,58 L156,6 Z','none',0,'rgba(120,180,240,.35)')+pt('M66,6 A56,56 0 0 0 66,58',INK,.6)
xP=66-(56-sqrt(56**2-26**2));Cx=xP+56
yN=18;xN=Cx-sqrt(56**2-(32-yN)**2)
Ix=148
s+=ln(6,32,158,32,INK,.35)+ry([(12,32),(xN,yN)])+ry([(xN,yN),(Ix,32)])+ln(xN-14,yN-14*(32-yN)/(Cx-xN),Cx,32,BLU,.4,'1.3 1.2')+ln(xN,yN,xN,32,INK,.3,'1.2 1.2')+dot(12,32)+dot(Cx,32)+dot(Ix,32)+tx(12,37.5,'O')+tx(Cx,37.5,'C')+tx(Ix,37.5,'I')+tx(xP-2,37.5,'P',a='end')+tx(xN+2,yN-3,'N')+tx(24,30.4,'α',z=3.8)+tx(Cx-14,30.4,'β',z=3.8)+tx(Ix-16,30.4,'γ',z=3.8)+tx(xN-6,yN+1.4,'i',z=3.8)+tx(xN+14,yN+4.4,'r',z=3.8)+tx(20,10,'n_1')+tx(140,14,'n_2')
s+=ar((12+xP)/2,47,12,47,INK,.3)+ar((12+xP)/2,47,xP,47,INK,.3)+tx((12+xP)/2,45.5,'u',z=3.8)+ar((Ix+xP)/2,47,xP,47,INK,.3)+ar((Ix+xP)/2,47,Ix,47,INK,.3)+tx((Ix+xP)/2,45.5,'v',z=3.8)+ar((Cx+xP)/2,54,xP,54,INK,.3)+ar((Cx+xP)/2,54,Cx,54,INK,.3)+tx((Cx+xP)/2,52.6,'R',z=3.8)
FIG(s,163,61,'Draw this: a point object O and its image I',.97)
D('Three small angles',[('Snell’s law at N, with small angles:','n_1i = n_2r'),('From the right-angled triangles, for small angles:','α = ⟨PN¦PO⟩       β = ⟨PN¦PC⟩       γ = ⟨PN¦PI⟩'),('Exterior angles: in triangle ONC, i = α + β. In triangle INC, β = r + γ. So:','n_1(α + β) = n_2(β − γ)   so   n_1α + n_2γ = (n_2 − n_1)β'),('Put the angles in. PN cancels:','⟨n_1¦PO⟩ + ⟨n_2¦PI⟩ = ⟨n_2 − n_1¦PC⟩'),('Signs: PO = −u, PI = +v, PC = +R:','⟨n_2¦v⟩ − ⟨n_1¦u⟩ = ⟨n_2 − n_1¦R⟩')])
BOX('⟨n_2¦v⟩ − ⟨n_1¦u⟩ = ⟨n_2 − n_1¦R⟩       from air:  ⟨n¦v⟩ − ⟨1¦u⟩ = ⟨n − 1¦R⟩')
P('We assume light of one colour and paraxial rays. With proper signs this holds for every spherical surface.')
E('A convex surface of radius 15 cm separates air (n_1 = 1) from a medium with n_2 = 2. A point object is on the axis in air, (i) 10 cm and (ii) 30 cm from the surface. Find the image in each case.','R = +15 cm','⟨n_2¦v⟩ − ⟨n_1¦u⟩ = ⟨n_2 − n_1¦R⟩',['(i) ⟨2¦v⟩ + ⟨1¦10⟩ = ⟨1¦15⟩   so   ⟨2¦v⟩ = −⟨1¦30⟩','(ii) ⟨2¦v⟩ + ⟨1¦30⟩ = ⟨1¦15⟩   so   ⟨2¦v⟩ = ⟨1¦30⟩'],'(i) v = −60 cm: virtual, in the air side.  (ii) v = +60 cm: real, inside the second medium','Near or far makes the difference')
R('Your turn',[('For a flat surface R is infinite. What does the formula become?','⟨n_2¦v⟩ = ⟨n_1¦u⟩: the apparent depth formula!'),
('Parallel light falls on a glass ball surface (n = 1.5, R = 5 cm). Where would it meet inside a long glass rod?','v = ⟨nR¦n − 1⟩ = 15 cm')])

# lens
P('Now put two such faces back to back, very close. That is a **lens**, the heart of cameras, microscopes and your own eye.')
H('Two curved steps make a lens')
P('A drop of water on a newspaper makes the letters bigger. It is a lens! Thick in the middle: it **converges** light (convex). Thin in the middle: it **diverges** light (concave).')
s=''
for x0,y0,k,m_,l in((22,20,1,1,'F_1, convex'),(100,20,0,1,'F_1, concave'),(22,58,1,2,'F_2, convex'),(100,58,0,2,'F_2, concave')):
    x=x0+18;s+=ln(x0-16,y0,x0+56,y0,INK,.3)+lens(x,y0,13,2.4 if k else 2,k);Ff=22
    for h in(-8,8):
        if m_==1 and k:s+=ry([(x-Ff,y0),(x,y0+h),(x+34,y0+h)])
        if m_==1 and not k:s+=ry([(x-30,y0+h*(1+30/Ff)),(x,y0+h),(x+34,y0+h)])+ln(x,y0+h,x+Ff,y0,RED,.3,'1.2 1.2')
        if m_==2 and k:s+=ry([(x-32,y0+h),(x,y0+h),(x+Ff,y0),(x+Ff+10,y0-h*10/Ff)])
        if m_==2 and not k:s+=ry([(x-32,y0+h),(x,y0+h),(x+30,y0+h*(1+30/Ff))])+ln(x,y0+h,x-Ff,y0,RED,.3,'1.2 1.2')
    fx=x-Ff if (m_==1)==bool(k) else x+Ff
    s+=dot(fx,y0)+tx(fx,y0+5,'F_'+str(m_),z=3.7)
s+=tx(6,5,'primary focus',z=3.7,a='start')+tx(6,43,'secondary focus',z=3.7,a='start')
FIG(s,163,74,'Left: convex lenses. Right: concave lenses',.97)
L(['A **thin lens** is a transparent material bounded by two spherical surfaces, or one plane and one spherical surface, very close together.','**Primary focus F_1:** the point where a point source must be kept (or towards which the light must be going) to give rays **parallel** to the axis after the lens.','**Secondary focus F_2:** the point where rays parallel to the axis meet, or from which they appear to come, after the lens. We mostly use F_2.','If the medium is the same on both sides, the two focal lengths are equal.','**Signs:** f is **positive for a converging** lens and **negative for a diverging** lens. All other signs are the same as for mirrors, measured from the centre P.'])
s=ln(4,32,158,32,INK,.35)+lens(70,32,27,5)+tx(70,38,'P')+dot(10,32)+tx(10,37.5,'O')
s+=ry([(10,32),(67.4,14)])+ry([(67.4,14),(74.2,16.8)],RED)+ry([(74.2,16.8),(116,32)])+ln(74.2,16.8,150,32,BLU,.4,'1.3 1.2')+dot(116,32)+tx(116,37.5,'I')+cr(150,32,1,'#fff')+tx(150,37.5,"I'")+tx(60,9,'surface 1',z=3.5,a='end')+tx(80,9,'surface 2',z=3.5,a='start')+tx(36,55,'n_1')+tx(70,49,'n_2')+tx(108,55,'n_1')
s+=ar(40,46,10,46,INK,.3)+ar(40,46,69,46,INK,.3)+tx(36,44.4,'u',z=3.8)+ar(94,46,71,46,INK,.3)+ar(94,46,116,46,INK,.3)+tx(94,44.4,'v',z=3.8)+ar(122,60,71,60,INK,.3)+ar(122,60,150,60,INK,.3)+tx(122,58.4,"v'",z=3.8)
FIG(s,163,65,'Draw this: I′ is made by surface 1. Surface 2 turns it into I',.97)
D('The lens maker’s formula',[('At surface 1, light goes from n_1 to n_2:','⟨n_2¦v′⟩ − ⟨n_1¦u⟩ = ⟨n_2 − n_1¦R_1⟩'),('At surface 2, light goes from n_2 to n_1, and I′ is the (virtual) object:','⟨n_1¦v⟩ − ⟨n_2¦v′⟩ = ⟨n_1 − n_2¦R_2⟩'),('Add the two. ⟨n_2¦v′⟩ goes away. Divide by n_1:','⟨1¦v⟩ − ⟨1¦u⟩ = ( ⟨n_2¦n_1⟩ − 1 ) ( ⟨1¦R_1⟩ − ⟨1¦R_2⟩ )'),('For an object at infinity, v = f:','⟨1¦f⟩ = ( ⟨n_2¦n_1⟩ − 1 ) ( ⟨1¦R_1⟩ − ⟨1¦R_2⟩ )'),('In air, n_1 = 1 and n_2 = n:','⟨1¦f⟩ = (n − 1) ( ⟨1¦R_1⟩ − ⟨1¦R_2⟩ )'),('Compare lines 3 and 4:','⟨1¦v⟩ − ⟨1¦u⟩ = ⟨1¦f⟩')])
BOX('⟨1¦f⟩ = (n − 1) ( ⟨1¦R_1⟩ − ⟨1¦R_2⟩ )       ⟨1¦v⟩ − ⟨1¦u⟩ = ⟨1¦f⟩')
P('The first tells a **lens maker** what curves to grind for the focal length he wants. The second is the **lens equation**, true for every thin lens. (Mirror: plus between them. Lens: **minus**.)')
E('A biconvex lens has faces of radii 20 cm and 15 cm, n = 1.5. (a) Find its focal length. (b) Does it change if the lens is turned round?','R_1 = +20 cm, R_2 = −15 cm','⟨1¦f⟩ = (n − 1) ( ⟨1¦R_1⟩ − ⟨1¦R_2⟩ )',['(a) ⟨1¦f⟩ = 0.5 ( ⟨1¦20⟩ + ⟨1¦15⟩ ) = 0.5 × ⟨7¦60⟩ = ⟨7¦120⟩','(b) now R_1 = +15, R_2 = −20:  0.5 ( ⟨1¦15⟩ + ⟨1¦20⟩ ), the same'],'(a) 17.14 cm, converging.  (b) No, it stays the same','Grinding a lens')
s=ln(8,24,122,24,INK,.35)+pt('M42,4 Q24,24 42,44 Q32.5,24 42,4 Z',INK,.55,'rgba(120,180,240,.4)')+dot(66,24)+tx(66,20,'C_1')+dot(100,24)+tx(100,20,'C_2')+ar(50,50,34,50,INK,.3)+ar(50,50,66,50,INK,.3)+tx(50,55,'10 cm',z=3.7)+ar(70,60,35,60,INK,.3)+ar(70,60,100,60,INK,.3)+tx(70,65,'20 cm',z=3.7)
E('A convexo-concave lens of n = 1.52 has both centres of curvature on the right side, at 10 cm and 20 cm for the first and second surfaces. Find its focal length.','both R are positive: R_1 = 10 cm, R_2 = 20 cm','⟨1¦f⟩ = (n − 1) ( ⟨1¦R_1⟩ − ⟨1¦R_2⟩ )','0.52 ( ⟨1¦10⟩ − ⟨1¦20⟩ ) = ⟨0.52¦20⟩','38.46 cm. It is positive, so the lens converges light')
FIG(s,130,68,'A lens that bends the same way on both sides')
E('Obtain the lens maker’s formula for a lens of index n_2 with a medium n_1 on its left and n_3 on its right.','','write the single-surface formula for each face',['⟨n_2¦v′⟩ − ⟨n_1¦u⟩ = ⟨n_2 − n_1¦R_1⟩   and   ⟨n_3¦v⟩ − ⟨n_2¦v′⟩ = ⟨n_3 − n_2¦R_2⟩','add:  ⟨n_3¦v⟩ − ⟨n_1¦u⟩ = ⟨n_2 − n_1¦R_1⟩ + ⟨n_3 − n_2¦R_2⟩','for u at infinity, v = f'],'⟨1¦f⟩ = ⟨1¦n_3⟩ ( ⟨n_2 − n_1¦R_1⟩ + ⟨n_3 − n_2¦R_2⟩ )')
E('A thin converging lens of n = 1.5 has a power of +5 D in air. In a liquid it acts as a diverging lens of focal length 100 cm. Find n of the liquid.','f in air = 20 cm, f in liquid = −100 cm','⟨1¦f⟩ = ( ⟨n_g¦n_l⟩ − 1 ) K,   where K = ⟨1¦R_1⟩ − ⟨1¦R_2⟩',['air: ⟨1¦20⟩ = 0.5K   so   K = 0.1','liquid: −⟨1¦100⟩ = ( ⟨1.5¦n_l⟩ − 1 ) × 0.1   so   ⟨1.5¦n_l⟩ = 0.9'],'n_l = ⟨5¦3⟩ = 1.67')
MC('A biconvex lens of refractive index 1.47 is dipped in a liquid and acts as a plane sheet of glass. The refractive index of the liquid is',['less than one','less than that of glass','greater than that of glass','equal to that of glass'],3,'If ⟨n_2¦n_1⟩ = 1, then ⟨1¦f⟩ = 0 and light is not bent at all.')
Q('Let us think a little further',[('What kind of lens is an air bubble inside water?','Its shape is convex, but it is **rarer** than the water around it. ⟨n_2¦n_1⟩ − 1 is negative, so it is a **diverging** lens.'),
('A biconvex lens of focal length f passes light of intensity I. It is cut (a) vertically into two plano-convex halves, or (b) horizontally along its axis. What happens to the focal length and the intensity for each piece?','(a) Only one curved face is left, so f becomes **2f**. The area is the same, so the intensity is **I**. (b) Both faces are the same as before, so **f** does not change. Half the area is lost, so the intensity is **⟨I¦2⟩**.')])
R('Pick up your pen',[('A plano-convex lens of n = 1.5 has R = 10 cm. Find f.','20 cm'),
('An object is 30 cm from a convex lens of f = 20 cm. Find v.','⟨1¦v⟩ = ⟨1¦20⟩ − ⟨1¦30⟩, v = 60 cm')])

H('How big and how strong?')
fL=30;uL=50;x=80;y=26;h=15;vL=1/(1/fL-1/uL);hh=h*vL/uL
sc=1
s=ln(18,y,158,y,INK,.35)+lens(x,y,22,3.4)+obj(x-uL,y,h,'h')+ry([(x-uL,y-h),(x,y-h),(x+vL,y+hh)])+ry([(x-uL,y-h),(x+vL,y+hh)],BLU)+ar(x+vL,y,x+vL,y+hh,ORG,.9)
s=ln(10,y,158,y,INK,.35)+lens(76,y,22,3.4);uL=46;fL=26;vL=1/(1/fL-1/uL);k=1;hh=h*vL/uL
s+=obj(76-uL,y,h,"h")+ry([(76-uL,y-h),(76,y-h),(76+vL,y+hh)])+ry([(76-uL,y-h),(76+vL,y+hh)],BLU)+ar(76+vL,y,76+vL,y+hh,ORG,.9)+tx(76+vL+4,y+hh/2+1,"h'",ORG)+dot(76+fL,y)+tx(76+fL+1,y-2,'F')+tx(73,y+5,'P',a='end')+tx(76-uL,y+5,'O')+tx(76+vL,y-2,'I')+ar(76-uL/2,54,76-uL,54,INK,.3)+ar(76-uL/2,54,76,54,INK,.3)+tx(76-uL/2,52.4,'u',z=3.8)+ar(76+vL/2,54,76,54,INK,.3)+ar(76+vL/2,54,76+vL,54,INK,.3)+tx(76+vL/2,52.4,'v',z=3.8)
FIG(s,163,58,'Draw this: a real, inverted image',.97)
D('Magnification of a lens',[('The two triangles at P are similar:','⟨image height¦object height⟩ = ⟨PI¦PO⟩'),('Signs: image height −h′, PO = −u, PI = v:','⟨−h′¦h⟩ = ⟨v¦−u⟩   so   m = ⟨h′¦h⟩ = ⟨v¦u⟩'),('With the lens equation:','m = ⟨f¦f + u⟩ = ⟨f − v¦f⟩')])
L(['**Power** of a lens is a measure of the degree of convergence or divergence it produces. It is the reciprocal of the focal length **in metres**.','Unit: **dioptre (D)**; 1 D = 1 m^{-1}. Positive for converging, negative for diverging.','A bulky lens (small R) or a high n gives more power.'])
BOX('m = ⟨v¦u⟩ = ⟨f¦f + u⟩       P = ⟨1¦f⟩ = (n − 1) ( ⟨1¦R_1⟩ − ⟨1¦R_2⟩ )')
TAB([['Object (convex lens)','Image','Nature'],['at infinity','at F','real, inverted, a point'],['beyond 2F','between F and 2F','real, inverted, smaller (camera)'],['at 2F','at 2F','real, inverted, same size'],['between F and 2F','beyond 2F','real, inverted, bigger (projector)'],['between F and P','same side','virtual, erect, bigger (magnifier)'],['**concave** lens, anywhere','between F and P, same side','virtual, erect, smaller']])
E('The focal length of a lens is 150 cm. Find its power.','f = 1.5 m','P = ⟨1¦f⟩','⟨1¦1.5⟩','+0.67 D, a converging lens','Sums with lenses')
E('A convex lens of focal length 20 cm gives an image magnified 4 times. Find the object distance.','f = +20 cm','m = ⟨f¦f + u⟩',['virtual, erect image (m = +4):  4(20 + u) = 20   so   u = −15 cm','real, inverted image (m = −4):  −4(20 + u) = 20   so   u = −25 cm'],'15 cm for a magnifying-glass image. (25 cm also gives 4 times, but real and inverted)')
E('Prove that a concave lens always forms a virtual, erect and smaller image of a real object.','f = −|f|, u = −|u|','⟨1¦v⟩ = ⟨1¦f⟩ + ⟨1¦u⟩,   m = ⟨f¦f + u⟩',['⟨1¦v⟩ = −( ⟨1¦|f|⟩ + ⟨1¦|u|⟩ ), always negative: the image is on the object’s side, so it is **virtual**','m = ⟨−|f|¦−|f| − |u|⟩ = ⟨|f|¦|f| + |u|⟩, positive and less than 1'],'v is always negative, m is positive (erect) and less than 1 (smaller)')
E('The distance D between an object and a screen is more than 4f. A convex lens then gives a sharp image at two positions, a distance d apart: one bigger, one smaller. Find f in terms of D and d.','','by reversibility, u and v just change places in the two positions',['u + v = D   and   v − u = d (sizes)','v = ⟨D + d¦2⟩,   u = ⟨D − d¦2⟩','⟨1¦f⟩ = ⟨1¦v⟩ + ⟨1¦u⟩ = ⟨u + v¦uv⟩ = ⟨D × 4¦(D + d)(D − d)⟩'],'f = ⟨D^2 − d^2¦4D⟩. This is the conjugate foci method')
T('Lenses in contact')
s=ln(4,30,156,30,INK,.35)+lens(62,30,24,3.6)+lens(69,30,24,3.6)+tx(60,3,'1',z=3.8)+tx(71,3,'2',z=3.8)+dot(8,30)+tx(8,35.5,'O')+ry([(8,30),(62,16)])+ry([(62,16),(69,17.2),(110,30)],RED)+ln(69,17.2,148,30,BLU,.4,'1.3 1.2')+dot(110,30)+tx(110,35.5,'I')+cr(148,30,1,'#fff')+tx(148,35.5,"I'")+ar(36,46,8,46,INK,.3)+ar(36,46,65,46,INK,.3)+tx(36,44.4,'u',z=3.8)+ar(88,46,66,46,INK,.3)+ar(88,46,110,46,INK,.3)+tx(88,44.4,'v',z=3.8)+ar(106,54,66,54,INK,.3)+ar(106,54,148,54,INK,.3)+tx(106,52.4,"v'",z=3.8)
FIG(s,163,59,'Draw this: lens 1 aims at I′, lens 2 brings it to I',.97)
D('Two lenses become one',[('Lens 1 alone would form I′:','⟨1¦v′⟩ − ⟨1¦u⟩ = ⟨1¦f_1⟩'),('I′ is the object for lens 2:','⟨1¦v⟩ − ⟨1¦v′⟩ = ⟨1¦f_2⟩'),('Add:','⟨1¦v⟩ − ⟨1¦u⟩ = ⟨1¦f_1⟩ + ⟨1¦f_2⟩'),('One lens of focal length F that does the same job has ⟨1¦v⟩ − ⟨1¦u⟩ = ⟨1¦F⟩:','⟨1¦F⟩ = ⟨1¦f_1⟩ + ⟨1¦f_2⟩')])
BOX('⟨1¦F⟩ = ⟨1¦f_1⟩ + ⟨1¦f_2⟩ + …       P = P_1 + P_2 + …       m = m_1 × m_2 × …')
E('Lenses of focal lengths −70 cm and 150 cm are in contact. Find the focal length and the power of the pair.','','⟨1¦F⟩ = ⟨1¦f_1⟩ + ⟨1¦f_2⟩',['⟨1¦F⟩ = −⟨1¦70⟩ + ⟨1¦150⟩ = −⟨80¦10 500⟩','P = ⟨1¦−1.3125 m⟩'],'−131.25 cm and −0.76 D: a diverging pair')
s=ln(4,24,158,24,INK,.35)+lens(50,24,16,3)+lens(130,24,16,3)+obj(20,24,8,'')+tx(14,20,'5 mm',z=3.6)+ry([(20,16),(50,16),(110,40)])+ry([(20,16),(110,40)],BLU)+ar(110,24,110,40,ORG,.8)+tx(50,5,'f = 10 cm',z=3.6)+tx(130,5,'f = 5 cm',z=3.6)+ar(150,24,150,8,GRN,.9)+ry([(110,40),(130,24),(150,8)],BLU)+tx(35,45,'15 cm',z=3.6)+tx(80,48.5,'30 cm',z=3.6)+tx(120,48.5,'10 cm',z=3.6)+tx(141,34,'10 cm',z=3.6)
E('A 5 mm tall object is 15 cm from a convex lens of f = 10 cm. A second convex lens of f = 5 cm is 40 cm beyond the first. Find the position, nature and size of the final image.','u_1 = −15 cm, h = 0.5 cm','⟨1¦v⟩ = ⟨1¦f⟩ + ⟨1¦u⟩,   m = ⟨v¦u⟩',['lens 1: ⟨1¦v_1⟩ = ⟨1¦10⟩ − ⟨1¦15⟩ = ⟨1¦30⟩, v_1 = 30 cm,  h′ = 0.5 × ⟨30¦−15⟩ = −1 cm','lens 2: u_2 = −(40 − 30) = −10 cm,  ⟨1¦v_2⟩ = ⟨1¦5⟩ − ⟨1¦10⟩ = ⟨1¦10⟩, v_2 = 10 cm','h″ = −1 × ⟨10¦−10⟩ = +1 cm'],'10 cm to the right of the second lens; real, erect and 10 mm tall')
FIG(s,163,52,'The image of the first lens is the object of the second',.97)
AN('Is it possible for two lenses to give zero power?','Yes. Place a converging and a diverging lens of the **same** focal length in contact: P = P_1 + P_2 = ⟨1¦f⟩ − ⟨1¦f⟩ = 0. The pair behaves like a flat glass plate.')
R('Now you try',[('An eye doctor prescribes −2 D. What lens is it and what is its focal length?','Diverging, −50 cm'),
('Lenses of +3 D and +2 D are in contact. Find F.','5 D, 20 cm')])

# silvered
H('Half lens, half mirror')
P('Paint silver on the back of a lens. Light goes through the lens, bounces, and goes through the lens **again**. So the lens works twice and the mirror once.')
s=ln(8,30,110,30,INK,.35)+lens(80,30,24,4.4)+pt('M80.6,6 Q89.8,30 80.6,54','#8a8aa0',1.8)+ry([(34,8),(76.6,16),(84,18)])+ry([(84,18),(76,20.5),(50,30),(38,34.5)],RED)
FIG(s,130,60,'In through the lens, back through the lens')
BOX('P = 2P_l + P_m       −⟨1¦f⟩ = ⟨2¦f_l⟩ − ⟨1¦f_m⟩',True)
S('f_l is the focal length of the lens and f_m that of the mirror made by the silvered face (f_m = ⟨R¦2⟩ with its sign). For a mirror, P = −⟨1¦f⟩, because a concave mirror has negative f but converges light.')
P('The silvered lens behaves like a **mirror**. So to find u and v, use the **mirror equation**.')
E('A thin biconvex lens of n = 1.5 has both radii 30 cm. One face is silvered from outside. (a) Find the focal length and power. (b) Where must an object be placed so that its image falls on itself?','R_1 = +30 cm, R_2 = −30 cm','⟨1¦f_l⟩ = (n − 1) ( ⟨1¦R_1⟩ − ⟨1¦R_2⟩ ),   f_m = ⟨R_2¦2⟩',['⟨1¦f_l⟩ = 0.5 × ⟨2¦30⟩ = ⟨1¦30⟩,   f_l = 30 cm;   f_m = −15 cm','−⟨1¦f⟩ = ⟨2¦30⟩ + ⟨1¦15⟩ = ⟨2¦15⟩   so   f = −7.5 cm','P = ⟨1¦0.075⟩ = 13.33 D','(b) u = v:  ⟨2¦u⟩ = ⟨1¦−7.5⟩'],'(a) −7.5 cm (a concave mirror) and +13.33 D;  (b) 15 cm in front of it','A mirror made from a lens')
E('A point object is 20 cm from a thin plano-convex lens of focal length 15 cm whose plane face is silvered. Locate the final image.','f_l = 15 cm; plane mirror: ⟨1¦f_m⟩ = 0','−⟨1¦f⟩ = ⟨2¦f_l⟩,   then ⟨1¦v⟩ + ⟨1¦u⟩ = ⟨1¦f⟩',['f = −7.5 cm','⟨1¦v⟩ = −⟨1¦7.5⟩ + ⟨1¦20⟩ = −⟨1¦12⟩'],'v = −12 cm: a real image 12 cm in front, on the same side as the object')
MC('The curved face of a thin plano-convex lens has R = 10 cm and n = 1.5. If the plane face is silvered, the focal length is',['5 cm','10 cm','15 cm','20 cm'],1,'f_l = ⟨R¦n − 1⟩ = 20 cm. Silvering the plane face halves it: 10 cm.')
R('Before you turn the page',[('Why does the lens power count twice in a silvered lens?','Light passes through the lens two times, going and coming.'),
('A plano-convex lens (f_l = 20 cm) has its plane side silvered. Where must an object be placed to get its image on itself?','f = −10 cm, so at 20 cm')])

# prism
P('In a slab the two faces are parallel, and the bending is undone. Tilt one face, and the light cannot come back to its old direction. That is a prism.')
H('The three-cornered glass')
P('A **prism** is a triangular block of glass. Two faces are polished (the refracting faces). The angle between them is the **angle of the prism** A. The third face, the base, is rough.')
def prism(cx,ty,sd,i1,n=1.5,q=.52,L1=34,L2=34):
    H_=sd*sqrt(3)/2;A=(cx,ty);B=(cx-sd/2,ty+H_);C=(cx+sd/2,ty+H_)
    Q_=(A[0]+(B[0]-A[0])*q,A[1]+(B[1]-A[1])*q)
    r1=D2(asin(sin(R2(i1))/n));r2=60-r1;i2=D2(asin(min(1,n*sin(R2(r2)))))
    ai=30-i1;ins=30-r1;ae=-30+i2
    # intersection with AC: param
    dx,dy=cos(R2(ins)),sin(R2(ins));ex,ey=C[0]-A[0],C[1]-A[1]
    t=((A[0]-Q_[0])*ey-(A[1]-Q_[1])*ex)/(dx*ey-dy*ex);Rr=(Q_[0]+t*dx,Q_[1]+t*dy)
    return A,B,C,Q_,Rr,r1,r2,i2,ai,ae
A,B,C,Q_,Rr,r1,r2,i2,ai,ae=prism(76,6,82,42)
s=pt(f'M{A[0]},{A[1]} L{B[0]},{B[1]} L{C[0]},{C[1]} Z',INK,.6,'rgba(120,180,240,.3)')+tx(A[0],A[1]-2,'A')+tx(B[0]-4,B[1]+1,'B')+tx(C[0]+4,C[1]+1,'C')
P0=(Q_[0]-34*cos(R2(ai)),Q_[1]-34*sin(R2(ai)));S0=(Rr[0]+34*cos(R2(ae)),Rr[1]+34*sin(R2(ae)))
s+=ry([P0,Q_,Rr,S0])+tx(P0[0]-3,P0[1]+1,'P')+tx(S0[0]+3,S0[1]+2,'S')+tx(Q_[0]-2,Q_[1]+5.5,'Q')+tx(Rr[0]+1,Rr[1]+6.5,'R')
# normals
for (px,py),a in((Q_,30),(Rr,150)):s+=ln(px-12*cos(R2(a)),py-12*sin(R2(a)),px+22*cos(R2(a)),py+22*sin(R2(a)),BLU,.35,'1.3 1.2')
# M
k=((Rr[0]-Q_[0])*sin(R2(ae))-(Rr[1]-Q_[1])*cos(R2(ae)))/(cos(R2(ai))*sin(R2(ae))-sin(R2(ai))*cos(R2(ae)));Mx,My=Q_[0]+k*cos(R2(ai)),Q_[1]+k*sin(R2(ai))
s+=ln(*Q_,Mx+20*cos(R2(ai)),My+20*sin(R2(ai)),RED,.35,'1.3 1.2')+ln(Mx,My,*Rr,RED,.35,'1.3 1.2')+ang(Mx,My,9,ai,ae,GRN)+tx(Mx+13,My+2,'d',GRN)+tx(Mx,My-2,'M',z=3.7)+tx(Q_[0]-13,Q_[1]-2.2,'i_1',z=3.8)+tx(Q_[0]+13,Q_[1]+4.8,'r_1',z=3.8)+tx(Rr[0]+14,Rr[1]-1.2,'i_2',z=3.8)+tx(Rr[0]-12,Rr[1]+4.6,'r_2',z=3.8)+tx((Q_[0]+Rr[0])/2,(Q_[1]+Rr[1])/2+17,'N',z=3.8)
FIG(s,158,84,'Draw this: a ray PQRS through a prism')
D('How much does it turn?',[('At the first face the light turns by d_1 = i_1 − r_1 and at the second by d_2 = i_2 − r_2. Total:','d = (i_1 + i_2) − (r_1 + r_2)'),('In the quadrilateral AQNR, the angles at Q and R are 90° each:','∠A + ∠QNR = 180°'),('In the triangle QNR:','r_1 + r_2 + ∠QNR = 180°'),('Compare:','r_1 + r_2 = A'),('So:','d = i_1 + i_2 − A')])
BOX('r_1 + r_2 = A       d = i_1 + i_2 − A')
P('d is the **angle of deviation**: the angle between the directions of the incident ray and the emergent ray. It depends on the angle of incidence, the angle of the prism and the refractive index of its material.')
E('Light falls on an equilateral prism at 30° and comes out at 75°. Find the deviation.','A = 60°, i_1 = 30°, i_2 = 75°','d = i_1 + i_2 − A','30° + 75° − 60°','45°','Turning corners')
E('A ray falls normally on the first face of an equilateral prism and grazes the second face as it comes out. Find (a) the deviation, (b) the refractive index.','A = 60°, i_1 = 0°, i_2 = 90°','d = i_1 + i_2 − A,   n = ⟨1¦sin i_c⟩',['(a) 0° + 90° − 60°','(b) r_1 = 0, so r_2 = A = 60° = i_c;   n = ⟨1¦sin 60°⟩ = ⟨2¦√{3}⟩'],'(a) 30°;  (b) 1.15')
T('The gentlest turn')
def dev(i,n=1.5):
    r1=D2(asin(sin(R2(i))/n));r2=60-r1;v=n*sin(R2(r2));return None if v>=1 else i+D2(asin(v))-60
pts=[(i/2,dev(i/2)) for i in range(56,172) if dev(i/2) and dev(i/2)<60]
fx=lambda i:16+(i-20)*1.7;fy=lambda d:48-(d-32)*1.6
s=ar(16,50,136,50,INK,.4)+ar(16,50,16,2,INK,.4)+tx(139,51.5,'i_1',a='start')+tx(11,4,'d')+pt('M'+' L'.join(f'{fx(a):.1f},{fy(b):.1f}' for a,b in pts),RED,.8)
Dm=dev(48.59);ia=36.0;da=dev(ia);ib=D2(asin(1.5*sin(R2(60-D2(asin(sin(R2(ia))/1.5))))))
s+=ln(16,fy(Dm),fx(48.6),fy(Dm),BLU,.35,'1.3 1.2')+ln(fx(48.6),fy(Dm),fx(48.6),50,BLU,.35,'1.3 1.2')+tx(11,fy(Dm)+1.4,'D',BLU)+tx(fx(48.6),55,'i_1 = i_2',BLU,z=3.7)+ln(16,fy(da),fx(ib),fy(da),INK,.3,'1.2 1.2')+ln(fx(ia),fy(da),fx(ia),50,INK,.3,'1.2 1.2')+ln(fx(ib),fy(da),fx(ib),50,INK,.3,'1.2 1.2')+tx(fx(ia),55,'i_1',z=3.7)+tx(fx(ib),55,'i_2',z=3.7)
FIG(s,150,58,'Draw this: as i grows, d falls, reaches its least value D, and rises again')
L(['The least value of the angle of deviation is the **angle of minimum deviation D**. At this position:','the angle of incidence equals the angle of emergence, i_1 = i_2;','the two angles inside are equal, r_1 = r_2;','the refracted ray inside the prism is **parallel to its base**.'])
D('Refractive index of the prism',[('At minimum deviation, i_1 = i_2 = i and r_1 = r_2 = r:','D = 2i − A   so   i = ⟨A + D¦2⟩'),('Also 2r = A:','r = ⟨A¦2⟩'),('Put them in Snell’s law n = ⟨sin i¦sin r⟩:','n = ⟨sin (⟨A + D¦2⟩)¦sin (⟨A¦2⟩)⟩')])
BOX('n = ⟨sin (⟨A + D¦2⟩)¦sin (⟨A¦2⟩)⟩')
E('The angle of minimum deviation of an equilateral prism is 37°. Find its refractive index.','A = 60°, D = 37°','n = ⟨sin (⟨A + D¦2⟩)¦sin (⟨A¦2⟩)⟩','⟨sin 48.5°¦sin 30°⟩ = ⟨0.75¦0.5⟩','1.5','Measuring glass with an angle')
R('Can you do these?',[('For A = 60° and D = 30°, find i and n.','i = 45°, n = ⟨sin 45°¦sin 30°⟩ = 1.41'),
('At minimum deviation the ray inside a prism of 60° makes what angle with the normal?','30°')])

H('Seven colours come out to play')
P('In a school run, all children start together. On a muddy track the small ones slow down more, and the group spreads out. In vacuum all colours run together. In glass, **violet is the slowest and red the fastest**. So they bend differently and spread.')
A,B,C,Q_,Rr,r1,r2,i2,ai,ae=prism(56,4,56,49)
s=pt(f'M{A[0]},{A[1]} L{B[0]},{B[1]} L{C[0]},{C[1]} Z',INK,.6,'rgba(120,180,240,.25)')
P0=(Q_[0]-34*cos(R2(ai)),Q_[1]-34*sin(R2(ai)));s+=ry([P0,Q_],INK,.9)+tx(P0[0]+2,P0[1]-7,'white light',z=3.7,a='middle')
cols=[('red','#d62d28'),('orange','#f0962d'),('yellow','#e0c020'),('green','#32af55'),('blue','#2896e1'),('indigo','#3c46d7'),('violet','#6e32aa')]
for j,(nm,cc) in enumerate(cols):
    y1=Rr[1]-1.8+j*.6;x1=A[0]+(y1-A[1])/sqrt(3);x2=138;y2=20+j*5.2
    s+=ln(*Q_,x1,y1,cc,.45)+ln(x1,y1,x2,y2,cc,.8)+tx(141,y2+1.3,nm,cc,'start',3.8)
FIG(s,160,58,'Draw this: red turns the least, violet the most')
L(['**Dispersion** is the splitting of white light into its constituent colours. The band of colours is the **spectrum**: Violet, Indigo, Blue, Green, Yellow, Orange, Red (VIBGYOR).','In vacuum all colours have the same speed, so vacuum does not disperse light.','In a medium each colour has its own speed, and so its own refractive index. n is **highest for violet** and least for red.','Newton sent the seven colours into a second, inverted prism, and white light came out again.'])
TAB([['Colour','Wavelength (nm)','n of crown glass','n of flint glass'],['violet','396.9','1.533','1.663'],['blue','486.1','1.523','1.639'],['yellow','589.3','1.517','1.627'],['red','656.3','1.515','1.622']])
D('Small prisms, simple formula',[('For a small angle A (about 10°), D is also small; call it δ. For small angles sin x ≈ x:','n = ⟨sin (⟨A + δ¦2⟩)¦sin (⟨A¦2⟩)⟩ ≈ ⟨A + δ¦A⟩ = 1 + ⟨δ¦A⟩'),('So:','δ = (n − 1)A'),('For violet and red:','δ_V = (n_V − 1)A       δ_R = (n_R − 1)A'),('Subtract:','δ_V − δ_R = (n_V − n_R)A')])
L(['**Angular dispersion** (δ_V − δ_R): the angular separation between the two extreme colours of the spectrum.','**Dispersive power** ω: the ratio of the angular dispersion for the extreme colours to the deviation of the middle colour. It has no unit, is always positive, and depends only on the **material**, not on the angle of the prism.'])
BOX('ω = ⟨δ_V − δ_R¦δ⟩ = ⟨n_V − n_R¦n − 1⟩')
E('The refractive indices of flint glass for red, green and violet are 1.613, 1.620 and 1.632. Find its dispersive power.','n_V = 1.632, n_R = 1.613, n = 1.620','ω = ⟨n_V − n_R¦n − 1⟩','⟨1.632 − 1.613¦1.620 − 1⟩ = ⟨0.019¦0.620⟩','0.0306','How well does it spread?')
AN('How is a rainbow formed?',['When there are water drops in the air and the Sun is **behind** us, sunlight enters each drop and is split into colours. It is reflected inside the drop and comes out again towards us.','**Primary rainbow:** one internal reflection. It is seen between 40° (violet) and 42° (red), so red is on the outer side.','**Secondary rainbow:** two internal reflections. It is fainter, seen between 52° and 54° outside the first, and its colours are in the **reverse** order.'])
R('Your turn',[('A thin prism of 6° has n = 1.5. Find the deviation.','3°'),
('Which spreads light more, crown or flint glass? Use the table.','Flint: 1.663 − 1.622 = 0.041 against 0.018')])

H('Why the sky is blue')
P('Small stones in a stream disturb tiny ripples much more than big waves. Tiny molecules of air disturb **short** waves (blue) much more than long ones (red).')
s=pt('M30,58 A60,60 0 0 1 130,58 Z',INK,.4,'rgba(120,180,120,.5)')+pt('M8,58 A84,84 0 0 1 152,58',BLU,.3,'none','1.5 1.5')+cr(146,10,5.5,'#ffd040',ORG,.5)+tx(146,20,'Sun',z=3.6)
s+=ry([(140,10),(80,14),(20,18)],ORG,.8)+''.join(ry([(x,y),(x+dx,y+16)],BLU,.5) for x,y,dx in((112,12,-6),(98,13,-4),(84,14,-3)))+tx(124,33,'blue is scattered',BLU,z=3.7)+tx(30,13,'red goes on',RED,z=3.7)
FIG(s,160,62,'Noon: blue comes from all sides. Evening: only red survives the long way')
L(['**Scattering:** the particles of the atmosphere change the direction of light.','**Rayleigh scattering:** scattering by atoms and molecules whose size a is much smaller than the wavelength of light (a << λ).'.replace('<<','much less than'),'Its intensity is inversely proportional to the fourth power of the wavelength.'])
BOX('I ∝ ⟨1¦λ^4⟩')
L(['**Blue sky:** violet and blue are scattered the most. Our eyes are more sensitive to blue than to violet, so the sky looks blue.','**Red sunrise and sunset:** the light travels a much longer way through the air. The blue is scattered away on the way, and mostly red reaches us.','**White clouds:** dust and water drops are bigger than the wavelength. They scatter **all colours equally** (non-Rayleigh scattering). Rain clouds look dark because thick clouds do not let the light through.','Without an atmosphere there is no scattering. That is why the sky is **black** for an astronaut.'])
E('Find the ratio of the intensities of Rayleigh-scattered light of wavelengths 500 nm and 300 nm.','','⟨I_1¦I_2⟩ = ( ⟨λ_2¦λ_1⟩ )^4','( ⟨300¦500⟩ )^4 = ( ⟨3¦5⟩ )^4','81 : 625','A power of four')
AN('Why is yellow light preferred for fog lamps?','Yellow has a longer wavelength than blue or violet, so the tiny drops scatter it less and it goes farther. Our eyes are also very sensitive to yellow.')
R('Pick up your pen',[('Why are danger signals red?','Red is scattered the least, so it is seen from far away.'),
('How many times more is light of 400 nm scattered than that of 800 nm?','2^4 = 16 times')])

H('Mind the step! Places where good students slip')
L(['**Angles** are measured from the normal, not from the surface.','**Mirror:** ⟨1¦v⟩ **+** ⟨1¦u⟩. **Lens:** ⟨1¦v⟩ **−** ⟨1¦u⟩.','**Magnification:** mirror −⟨v¦u⟩, lens +⟨v¦u⟩.','**u is negative** for every real object.','**Concave mirror** f is negative; **convex lens** f is positive.','**Power needs f in metres.**','**Total internal reflection** only from denser to rarer.','**Apparent depth:** divide by n to go from real to apparent; multiply to go back.','**A bubble** in water is a diverging lens, though it looks convex.','**Silvered lens:** use the mirror equation at the end.','**Prism:** r_1 + r_2 = A, but i_1 + i_2 = A + d.','**In vacuum** red and violet have the same speed.'])
H('Four locks to open')
P('For the first two, choose: (a) both lines are true and the second explains the first; (b) both are true but the second does not explain the first; (c) the first is true, the second is false; (d) the first is false, the second is true.')
R('Take your time',[('**Assertion:** The focal length of a lens increases when it is dipped in water.  **Reason:** The refractive index of glass with respect to water is less than that with respect to air.','(a)'),
('**Assertion:** The focal length of a mirror changes when it is dipped in water.  **Reason:** The speed of light in water is less than in air.','(d). f = ⟨R¦2⟩ does not depend on the medium.'),
('A convex lens of f = 10 cm and a concave lens of f = −20 cm are in contact. An object is 30 cm from them. Find the image.','F = 20 cm, v = 60 cm, real'),
('A ray enters a 60° prism of n = √{2} at 45°. Find r_1, i_2 and d.','r_1 = 30°, r_2 = 30°, i_2 = 45°, d = 30° (the minimum)')])
H('Take your pencil and underline these')
P('A star (★) marks a likely long answer. Learn it with its diagram.')
L(['Laws of reflection; deviation; image in a plane mirror','f = ⟨R¦2⟩; sign convention; ★ mirror equation and magnification','★ Fizeau’s method; refractive index; optical path','Snell’s law; reversibility; relative refractive index; ★ apparent depth; why stars twinkle','Critical angle; total internal reflection; diamond; mirage and looming; reflecting prisms','★ Radius of illumination (Snell’s window); ★ acceptance angle and numerical aperture; endoscope','★ Lateral displacement in a slab','★ Refraction at a single spherical surface; primary and secondary focus','★ Lens maker’s formula; lens equation; ★ magnification; power; ★ lenses in contact','★ Prism: d = i_1 + i_2 − A and refractive index; minimum deviation','★ Dispersion and dispersive power; rainbow','Rayleigh scattering; blue sky, red sunset, white clouds'])
