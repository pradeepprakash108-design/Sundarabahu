"""Signs that the handwriting fonts do not have, drawn as pen strokes.  python3 books-src/pen_font.py  -> public/books/fonts/pen-400.woff2"""
import math,os
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from shapely.geometry import LineString,Polygon
from shapely.ops import unary_union
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','books','fonts')
K=TTFont(F+'/kalam-400.woff2');G=TTFont(F+'/greek-400.woff2');W=31                       # half the width of the pen
def curve(f,a=0,b=1,n=60):return [f(a+(b-a)*k/n) for k in range(n+1)]
def arc(x,y,rx,ry,a,b):return curve(lambda t:(x+rx*math.cos(math.radians(t)),y+ry*math.sin(math.radians(t))),a,b)
def wob(p,k=5):return [(x+k*math.sin(y/61+x/97),y+k*math.sin(x/83+1)) for x,y in p]     # a hand is never quite straight
def seg(a,b,n=14):return [(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n) for i in range(n+1)]
def pl(*q):
    o=[]
    for a,b in zip(q,q[1:]):o+=seg(a,b)
    return o
integ=[(118,-150)]+[]
S_=[(70,-150),(100,-205),(150,-205),(180,-140),(200,40),(222,330),(240,640),(262,820),(300,880),(350,875),(376,820)]
def smooth(p,n=10):
    o=[];q=[p[0]]+p+[p[-1]]
    for i in range(1,len(q)-2):
        for k in range(n):
            t=k/n;a,b,c,d=q[i-1:i+3];o.append(tuple(.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3) for j in(0,1)))
    return o+[p[-1]]
inf=curve(lambda t:(370+300*math.cos(t)/(1+math.sin(t)**2),300+430*math.sin(t)*math.cos(t)/(1+math.sin(t)**2)),0,2*math.pi,120)
SH={'→':(860,[pl((70,290),(780,300)),pl((570,470),(785,300),(585,120))]),
 '⇒':(900,[pl((70,385),(655,392)),pl((70,205),(660,208)),pl((545,560),(815,300),(555,40))]),
 '↔':(960,[pl((80,295),(880,300)),pl((275,465),(78,295),(290,125)),pl((690,470),(885,300),(700,125))]),
 '∞':(740,[inf]),'∝':(700,[smooth([(640,480),(520,455),(400,330),(290,180),(180,130),(90,200),(75,310),(130,430),(240,440),(350,320),(470,175),(560,125),(645,130)])]),
 '∠':(640,[pl((560,560),(80,30),(590,34))]),'∫':(430,[smooth(S_)]),'∮':(430,[smooth(S_),arc(221,330,125,125,0,360)]),
 '≈':(640,[smooth([(70,350),(160,420),(290,390),(400,340),(570,430)]),smooth([(70,180),(160,250),(290,220),(400,170),(570,260)])]),
 '⊕':(760,[arc(380,300,290,290,0,360),pl((95,300),(665,303)),pl((380,20),(383,580))]),
 '′':(230,[pl((160,800),(95,560))]),'″':(370,[pl((160,800),(95,560)),pl((310,800),(245,560))])}
def put(pen,g):
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        for r,cw in [(p.exterior,True)]+[(i,False) for i in p.interiors]:
            c=list(r.coords)[:-1];c=c[::-1] if (r.is_ccw==cw) else c
            pen.moveTo(tuple(map(round,c[0])));[pen.lineTo(tuple(map(round,z))) for z in c[1:]];pen.closePath()
gl={'.notdef':TTGlyphPen(None).glyph()};adv={'.notdef':(500,0)};cm={}
for ch,(w,st) in SH.items():
    p=TTGlyphPen(None);put(p,unary_union([LineString(wob(q)).buffer(W,quad_segs=5) for q in st]).simplify(1.2));n='u%04X'%ord(ch);gl[n]=p.glyph();adv[n]=(w,0);cm[ord(ch)]=n
def take(ch,src,font,sc,dy):
    gs=font.getGlyphSet();n0=font.getBestCmap()[ord(src)];p=TTGlyphPen(None);gs[n0].draw(TransformPen(Cu2QuPen(p,1,reverse_direction=False),(sc,0,0,sc,0,dy)));n='u%04X'%ord(ch);gl[n]=p.glyph();adv[n]=(round(gs[n0].width*sc),0);cm[ord(ch)]=n
take('ϕ','φ',G,1.12,0)
for a,b in zip('₀₁₂₃₄₅₆₇₈₉ₐₘ','0123456789am'):take(a,b,K,.66,-190)
for a,b in zip('⁰⁴⁵⁶⁷⁸⁹⁺⁻','0456789+−'):take(a,b,K,.66,330)
fb=FontBuilder(1000,isTTF=True);fb.setupGlyphOrder(list(gl));fb.setupCharacterMap(cm);fb.setupGlyf(gl);fb.setupHorizontalMetrics({k:(v[0],gl[k].xMin if hasattr(gl[k],'xMin') else 0) for k,v in adv.items()})
fb.setupHorizontalHeader(ascent=1063,descent=-531);fb.setupNameTable({'familyName':'Sb Pen','styleName':'Regular'});fb.setupOS2(sTypoAscender=1063,sTypoDescender=-531,usWinAscent=1063,usWinDescent=531);fb.setupPost()
fb.font.flavor='woff2';fb.save(F+'/pen-400.woff2');print(os.path.getsize(F+'/pen-400.woff2'),'bytes',''.join(map(chr,sorted(cm))))
