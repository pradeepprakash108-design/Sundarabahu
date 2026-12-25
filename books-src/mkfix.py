"""Four clear letters (I l 1 Z) in the slant and weight of the handwriting font, drawn as strokes. Own drawing, no outline copied."""
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from shapely.geometry import LineString
from shapely.ops import unary_union
import math,sys
S=.17
def bez(p,n=14):
    a,b,c,d=p;return [tuple((1-t)**3*a[i]+3*(1-t)**2*t*b[i]+3*(1-t)*t*t*c[i]+t**3*d[i] for i in(0,1)) for t in [k/n for k in range(n+1)]]
def glyphs(w):
    k=(w-70)/2 # extra half width for bold
    x=lambda x0,y:x0+S*y
    I=[[(x(150+k,50),50),(x(150+k,688),688)],[(x(52,50),46),(x(262+2*k,50),54)],[(x(40,688),684),(x(256+2*k,688),692)]]
    l=[[(x(92+k,765),765),(x(92+k,190),190)]+bez([(x(92+k,190),190),(x(86+k,60),88),(x(120+k,40),36),(x(222+2*k,86),72)])]
    one=[[(x(168+k,45),45),(x(168+k,700),700)],[(x(168+k,700),700),(x(30,560),556)]]
    Z=[[(x(18,684),680),(x(424+k,690),690),(x(62,52),52),(x(468+k,58),58)],[(x(116,372),366),(x(372+k,384),386)]]
    return {'I':(I,372+2*k),'l':(l,300+2*k),'one':(one,352+2*k),'Z':(Z,600+2*k)}
def build(w,name,out):
    fb=FontBuilder(1000,isTTF=True);G={'.notdef':TTGlyphPen(None).glyph()};A={'.notdef':(500,0)}
    for g,(st,adv) in glyphs(w).items():
        sh=unary_union([LineString(s).buffer(w/2,quad_segs=10) for s in st]).simplify(.8)
        pen=TTGlyphPen(None)
        for poly in (sh.geoms if sh.geom_type=='MultiPolygon' else [sh]):
            for ring,cw in [(poly.exterior,True)]+[(r,False) for r in poly.interiors]:
                p=[(round(a),round(b)) for a,b in ring.coords[:-1]]
                area=sum(p[i][0]*p[(i+1)%len(p)][1]-p[(i+1)%len(p)][0]*p[i][1] for i in range(len(p)))
                if (area<0)!=cw:p=p[::-1]
                pen.moveTo(p[0]);[pen.lineTo(q) for q in p[1:]];pen.closePath()
        G[g]=pen.glyph();A[g]=(round(adv),0)
    fb.setupGlyphOrder(list(G));fb.setupCharacterMap({0x49:'I',0x6c:'l',0x31:'one',0x5a:'Z'});fb.setupGlyf(G)
    for g in A:A[g]=(A[g][0],fb.font['glyf'][g].xMin if hasattr(fb.font['glyf'][g],'xMin') and G[g].numberOfContours else 0)
    fb.setupHorizontalMetrics(A);fb.setupHorizontalHeader(ascent=1063,descent=-531);fb.setupNameTable({'familyName':'Sb Clear','styleName':name})
    fb.setupOS2(sTypoAscender=1063,sTypoDescender=-531,usWinAscent=1063,usWinDescent=531,usWeightClass=700 if w>90 else 400);fb.setupPost()
    fb.font.flavor='woff2';fb.save(out)
build(66,'Regular','clear-400.woff2');build(112,'Bold','clear-700.woff2')
