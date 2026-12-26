/* Class 9 Science, lesson 6: long answers written line by line (played by ../five/player.js) */
(function(){var r=String.raw,FM=window.FM,D=Math.PI/180,S=Math.sin,C=Math.cos,LES={en:'Light',ta:'Light'};
function Q(id,o){o.t=[o.t,o.t];o.q=[o.q,o.q];FM.q(id,o);FM.scenes[id].les=LES}
/* curved mirror: pole x,y; R; half height h; side 1 concave (centre on the left), -1 convex */
function dome(d,x,y,R,h,k){var a=[],i,t;for(i=-14;i<=14;i++){t=i/14*h;a.push(x-k*(R-Math.sqrt(R*R-t*t)),y+t)}d.l(a,'K',5);for(i=-6;i<=6;i++){t=i/6.4*h;var X=x-k*(R-Math.sqrt(R*R-t*t));d.l([X+2,y+t,X+11,y+t-8],'M',2)}}
function ray(d,p,c,w,o){d.l(p,c,w||3.4,o);if(!(o&&o.d)){for(var i=0;i+3<p.length;i+=2){var dx=p[i+2]-p[i],dy=p[i+3]-p[i+1];if(Math.hypot(dx,dy)>46)d.hd(p[i]+dx*.52,p[i+1]+dy*.52,Math.atan2(dy,dx)/D,c,10)}}}
function obj(d,x,y,h,c){d.v(x,y,x,y-h,c,5,{full:1})}
/* object, two rays and image; st = step of the answer; a,b,e = lines where ray 1, ray 2 and the image appear */
function bench(d,st,m,ln){var x=m.x,y=m.y,f=m.f,R=2*f,k=m.k||1,u=m.u,h=m.h,F=k*f,v=u*F/(u-F),M=-v/u,ix=x-v,iy=y-M*h,sag=function(t){return k*(R-Math.sqrt(Math.max(0,R*R-t*t)))},X1=x-sag(h);
  d.a(st).l([14,y,566,y],'M',2);dome(d,x,y,R,m.H,k);[['P',x],['F',x-F],['C',x-2*F]].forEach(function(q){d.c(q[1],y,4,'K').m(q[1]+(q[0]==='P'?(k>0?18:-16):0),y+26,q[0],'K',22)});
  d.a(st,ln[0]);obj(d,x-u,y,h,'G');d.t(x-u,y-h-12,'object','G',18);
  function out(a,b,c){var dx,dy,L;if(v>0){dx=ix-a;dy=iy-b;L=Math.hypot(dx,dy);ray(d,[a,b,ix+dx/L*34,iy+dy/L*34],c)}else{dx=a-ix;dy=b-iy;L=Math.hypot(dx,dy);var z=m.z||200;ray(d,[a,b,a+dx/L*z,b+dy/L*z],c);d.a(st,ln[3]).l([a,b,ix,iy],c,2.2,{d:1})}}
  d.a(st,ln[1],0,.9);ray(d,[x-u,y-h,X1,y-h],'O');d.a(st,ln[1],1,.9);out(X1,y-h,'O');
  d.a(st,ln[2],0,.9);ray(d,[x-u,y-h,x,y],'B');d.a(st,ln[2],1,.9);out(x,y,'B');
  d.a(st,ln[4]);obj(d,ix,y,M*h,'R');d.t(ix+(m.tx||0),iy+(M<0?26:-12),'image','R',18)}
/* flat surface with a normal; n = [top, bottom] names, i and q angles in degrees, up = the ray starts below */
function surf(d,st,n,i,q,up,ln,o){o=o||{};var X=290,Y=240,L=185,s=up?1:-1;d.a(st).r(0,Y,580,240,o.c||'lb').l([0,Y,580,Y],'B',3).t(18,Y-14,n[0],'K',20,'start').t(18,Y+30,n[1],'K',20,'start');
  d.a(st,ln[0]).l([X,42,X,438],'M',2.4,{d:1}).m(X+20,58,'N','M',21).m(X+22,436,"N'",'M',21);var A=[X-L*S(i*D),Y+s*L*C(i*D)];d.a(st,ln[0],0,.9);ray(d,[A[0],A[1],X,Y],'O',4);d.m(A[0]-14,A[1]+(up?16:4),'A','O',22).m(X+(o.ox||-16),Y+(up?-10:26),'O','K',22);
  d.a(st,ln[1],0,.9);var B=[X+L*S(q*D),Y-s*L*C(q*D)];ray(d,[X,Y,B[0],B[1]],'B',4);d.m(B[0]+(i>0?16:-18),B[1]+(up?0:10),'B','B',22);if(i>0){d.a(st,ln[1],.9).l([X,Y,X+150*S(i*D),Y-s*150*C(i*D)],'O',2,{d:1});
    d.a(st,ln[2]).arc(X,Y,48,up?-90-i:90,up?-90:90+i,'O',2.6).m(X-62*S(i*D/2)-4,Y+s*66*C(i*D/2)+8,'i','O',24).arc(X,Y,58,up?90-q:-90,up?90:-90+q,'B',2.6).m(X+78*S(q*D/2)+2,Y-s*78*C(q*D/2)+8,'r','B',24)}return A}

Q('u06-q1',{t:'Images in a concave mirror',q:'Explain the position and the nature of the image formed by a concave mirror when the object is (i) at C, (ii) between C and F, (iii) between F and P.',
s:r`# Object at C
~ Two rays are enough to find any image.
The object stands at the centre of curvature, C.
A ray parallel to the principal axis passes through F after reflection.
A ray that hits the pole P is reflected at an equal angle.
The two rays meet below C.
**Image:** at C. It is real, inverted and of the same size.
# Object between C and F
~ The object has moved closer. The image has moved farther away.
The object is now between C and F.
The parallel ray again passes through F.
The ray that hits P is reflected at an equal angle.
The rays meet beyond C.
**Image:** beyond C. It is real, inverted and magnified.
# Object between F and P
~ Now the reflected rays spread out.
The object is very close to the mirror.
The parallel ray passes through F after reflection.
The ray that hits P is reflected at an equal angle.
The rays do not meet. We draw them backwards, and they meet behind the mirror.
**Image:** behind the mirror. It is virtual, erect and magnified.`,
d:function(d){if(d.is(1))bench(d,1,{x:440,y:215,f:100,u:200,h:78,H:150},[1,2,3,4,4]);else if(d.is(2))bench(d,2,{x:450,y:190,f:92,u:150,h:66,H:145},[1,2,3,4,4]);else bench(d,3,{x:330,y:270,f:120,u:62,h:62,H:165,z:230},[1,2,3,4,4])}});

Q('u06-q2',{t:'Refraction of light',q:'Explain how light is refracted when it goes (a) from a rarer to a denser medium, (b) from a denser to a rarer medium, (c) along the normal.',
s:r`# From rarer to denser
~ Light is faster in air and slower in glass.
A ray AO travels in air and meets the glass at O. NN' is the normal.
In glass the light slows down. So the ray **bends towards the normal**.
The angle of refraction $r$ is smaller than the angle of incidence $i$.
# From denser to rarer
~ The dotted line shows the old direction.
Now the ray AO travels in glass and meets the air at O.
In air the light becomes faster. So the ray **bends away from the normal**.
The angle of refraction $r$ is greater than the angle of incidence $i$.
# Along the normal
~ The ray meets the surface at a right angle.
The ray AO comes straight along the normal. So $i$ = 0°.
The ray goes straight on. There is **no bending**.
Only its speed changes.
# Snell's law
~ This is true for any two media.
The ratio of $sin i$ to $sin r$ is a constant for two given media.
= ⟨sin i¦sin r⟩ = μ
$μ$ is called the refractive index of the second medium with respect to the first.`,
d:function(d){if(d.is(1))surf(d,1,['Air (rarer)','Glass (denser)'],50,30.7,0,[1,2,3]);else if(d.is(2))surf(d,2,['Air (rarer)','Glass (denser)'],32,52.6,1,[1,2,3]);else if(d.is(3))surf(d,3,['Air (rarer)','Glass (denser)'],0,0,0,[1,2,3]);else surf(d,4,['Air (rarer)','Glass (denser)'],50,30.7,0,[0,0,0])}});

Q('u06-q3',{t:'Sum: concave mirror',q:'An object 1 cm high is placed 15 cm in front of a concave mirror of focal length 10 cm. Find the position, the size and the nature of the image.',
s:r`# Given
~ Distances on the left of the mirror are negative.
Object distance, $u$ = −15 cm
Focal length, $f$ = −10 cm
Height of the object, $h$ = 1 cm
# Formula
~ This is the mirror equation.
= ⟨1¦f⟩ = ⟨1¦u⟩ + ⟨1¦v⟩
We need $v$. So we take $⟨1¦u⟩$ to the other side.
= ⟨1¦v⟩ = ⟨1¦f⟩ - ⟨1¦u⟩
# Substitution
~ Two minus signs together make a plus.
= ⟨1¦v⟩ = ⟨1¦-10⟩ - ⟨1¦-15⟩
= ⟨1¦v⟩ = ⟨-1¦10⟩ + ⟨1¦15⟩
= ⟨1¦v⟩ = ⟨-3+2¦30⟩ = ⟨-1¦30⟩
! v = -30 "cm"
# Size of the image
~ Magnification tells us how big the image is.
= m = ⟨h'¦h⟩ = ⟨-v¦u⟩
= m = ⟨-(-30)¦-15⟩ = ⟨30¦-15⟩ = -2
= h' = m × h = -2 × 1
! h' = -2 "cm"
# Answer
~ v and m are both negative: a real, inverted image.
The image is **30 cm in front of the mirror**.
It is **2 cm high, real, inverted and magnified**.`,
d:function(d,f){var i=f.i;d.g=1;d.op=1;var s=i+1;bench(d,s,{x:470,y:200,f:98,u:147,h:52,H:140},i<4?[0,99,99,99,99]:[0,0,0,0,0]);d.a(s).dm(323,372,470,372,'15 cm','G');if(i>=2)d.a(3,4).dm(176,416,470,416,'30 cm','R');if(i>=3)d.a(4,4).dm(140,200,140,304,'2 cm','R',-4)}});

Q('u06-q4',{t:'Sum: car mirror',q:'A car has a convex mirror of focal length 20 cm. Another car is 6 m away from it. This second car is 2 m broad and 1.6 m high. Find the position and the size of its image.',
s:r`# Given
~ F of a convex mirror is behind the mirror, so f is positive.
Focal length, $f$ = +20 cm
Object distance, $u$ = −6 m = −600 cm
Breadth of the car = 2 m = 200 cm
Height of the car = 1.6 m = 160 cm
# Position of the image
~ First write the formula. Then put in the numbers.
= ⟨1¦v⟩ = ⟨1¦f⟩ - ⟨1¦u⟩
= ⟨1¦v⟩ = ⟨1¦20⟩ - ⟨1¦-600⟩ = ⟨1¦20⟩ + ⟨1¦600⟩
= ⟨1¦v⟩ = ⟨30+1¦600⟩ = ⟨31¦600⟩
= v = ⟨600¦31⟩
! v = 19.35 "cm"
# Magnification
~ m is positive: the image is virtual and erect.
= m = ⟨-v¦u⟩ = ⟨-19.35¦-600⟩
! m = 0.0323
# Size of the image
~ Multiply each real size by m.
Breadth of the image:
= 200 × 0.0323 = 6.45 "cm"
Height of the image:
= 160 × 0.0323 = 5.16 "cm"
# Answer
~ Convex mirror: always virtual, erect and smaller.
The image is **19.35 cm behind the mirror**.
It is **virtual and erect**. It is 6.45 cm broad and 5.16 cm high.`,
d:function(d,f){var s=f.i+1;bench(d,s,{x:330,y:220,f:95,u:260,h:104,H:150,k:-1,z:180,tx:6},s<2?[0,99,99,99,99]:s===2?[0,1,2,3,5]:[0,0,0,0,0]);d.a(s).dm(70,350,330,350,'600 cm','G');if(s>=2)d.a(2,5).dm(330,402,400,402,'','R').a(2,5).t(372,436,'19.35 cm','R',19);d.a(s).t(290,468,'(not drawn to scale)','M',16)}});

Q('u06-q5',{t:'Total internal reflection',q:'What is total internal reflection? Write its two conditions. Explain any two examples.',
s:r`# Light tries to leave the water
~ Water is denser than air.
Light goes from water into air. It bends **away from the normal**.
So the angle of refraction $r$ is greater than the angle of incidence $i$.
# Critical angle
~ Now the angle of incidence is a little bigger.
When $i$ increases, $r$ also increases.
For one value of $i$, the angle $r$ becomes 90°. The ray slides along the surface.
This angle of incidence is called the **critical angle**.
# Total internal reflection
~ No light comes out now.
If $i$ is greater than the critical angle, the ray cannot come out.
All the light is reflected back into the water. This is called **total internal reflection**.
# Two conditions
~ Both conditions are needed.
1. Light must travel from a **denser** medium to a **rarer** medium.
2. The angle of incidence must be **greater than the critical angle**.
# Example 1: optical fibre
~ Light goes from wall to wall and does not escape.
An optical fibre is a very thin thread of glass.
Light is reflected inside it again and again. So signals travel over long distances.
# Example 2: diamond
~ The critical angle of diamond is small.
Light that enters a diamond is reflected many times inside it.
So a diamond **sparkles**.`,
d:function(d,f){var X=290,Y=240,s=f.i+1,n=['Air (rarer)','Water (denser)'];if(s===1)surf(d,1,n,30,41.8,1,[1,1,2]);else if(s===2){surf(d,2,n,48.6,89.6,1,[1,2,2]);d.a(2,3).t(120,440,'critical angle','R',21,undefined,700)}
 else if(s===3||s===4){var k=s,i=60,L=185;d.a(k).r(0,Y,580,240,'lb').l([0,Y,580,Y],'B',3).t(18,Y-14,n[0],'K',20,'start').t(18,Y+30,n[1],'K',20,'start').l([X,42,X,438],'M',2.4,{d:1});d.a(k,s===3?1:0,0,.9);ray(d,[X-L*S(i*D),Y+L*C(i*D),X,Y],'O',4);d.a(k,s===3?2:0,0,.9);ray(d,[X,Y,X+L*S(i*D),Y+L*C(i*D)],'B',4);d.a(k,s===3?2:0,.8).arc(X,Y,50,-90-i,-90,'O',2.6).m(X-38,Y+72,'i','O',24).arc(X,Y,58,-90,-90+i,'B',2.6).m(X+42,Y+80,'r','B',24);if(s===4){d.a(4,1).t(486,190,'2. rarer','K',22,undefined,700).t(486,284,'1. denser','K',22,undefined,700);d.a(4,2).t(150,400,'i > critical angle','R',22,undefined,700)}}
 else if(s===5){var w=function(x){return 240+70*S(x/92)},a=[],b=[],z=[],x;for(x=20;x<=560;x+=10){a.push(x,w(x)-34);b.push(x,w(x)+34)}d.a(5,1).l(a,'B',4).l(b,'B',4);for(x=20,k=0;x<=560;x+=54,k++)z.push(x,w(x)+(k===0||x===560?0:k%2?31:-31));d.a(5,2,0,2.4).l(z,'O',3.4);d.a(5,2,2.2);k=z.length;d.hd(z[k-2]-3,z[k-1],Math.atan2(z[k-1]-z[k-3],z[k-2]-z[k-4])/D,'O',12).t(110,120,'light goes in','O',20).t(478,120,'light comes out','O',20)}
 else{d.a(6).l([150,170,215,95,365,95,430,170,290,400],'B',3.4,{z:1,f:'lb'}).l([150,170,430,170],'B',2).l([215,95,245,170,290,400,335,170,365,95],'B',1.8);d.a(6,1,0,2.2);ray(d,[120,30,248,95],'O',4);d.a(6,1,.6,1.6).l([248,95,262,352,326,340,336,95],'O',4);d.a(6,1,2,.8);ray(d,[336,95,470,26],'O',4);d.a(6,2).t(480,300,'sparkle','R',22,undefined,700)}}});
FM.c9list=[['u06-q1','Images in a concave mirror'],['u06-q2','Refraction of light'],['u06-q3','Sum: concave mirror'],['u06-q4','Sum: car mirror'],['u06-q5','Total internal reflection']].map(function(q){return {id:q[0],u:6,en:q[1],ta:q[1]}});
})();
