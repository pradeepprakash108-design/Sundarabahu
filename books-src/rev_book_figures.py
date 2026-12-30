"""Cuts the diagrams of the 5-mark answers out of the four textbook PDF files (black and white, 300 dots per inch) for rev_book_bw.py.
python3 books-src/rev_book_figures.py FOLDER BOOKS      BOOKS: folder with 12th-physics-{english,tamil}-medium-volume-{1,2}-2024.pdf
Writes FOLDER/map.json and FOLDER/bw/en-2.25.png ... Keep these pictures out of this repo: it is public."""
import warnings;warnings.filterwarnings('ignore')
import sys,re,json,os
import numpy as np
from PIL import Image,ImageFilter
import pymupdf as fitz
# question -> its diagrams in the book (a, b: halves of one diagram; T: truth table; +: on a page of its own)
MAP={"u02-q6": ["2.25"],
 "u02-q7": ["2.26"],
 "u04-q19": ["4.46", "4.47"],
 "u04-q18": ["4.42", "4.43"],
 "u02-q8": ["2.28"],
 "r21-q1": ["2.29"],
 "u01-q22": ["1.63"],
 "u03-q8": ["3.50"],
 "u04-q13": ["4.28", "4.29"],
 "u04-q15": ["4.32"],
 "u08-q12": ["8.19"],
 "u07-q12": ["7.36", "7.37"],
 "u07-q13": ["7.39"],
 "u07-q4": ["7.12", "7.13"],
 "u08-q13": ["8.17", "8.18"],
 "u09-q1": ["9.3", "9.5"],
 "u09-q2": ["9.6", "9.7"],
 "u06-q1": ["6.12"],
 "u06-q7": ["6.34"],
 "u06-q8": ["6.35"],
 "u08-q8": ["8.13", "8.14"],
 "u05-q1": [],
 "u02-q1": ["2.5"],
 "u04-q9": ["4.22"],
 "u04-q23": ["4.52"],
 "u05-q8": ["5.13", "5.14"],
 "u05-q9": ["5.15"],
 "r21-q3": ["8.21", "8.22", "8.23"],
 "u09-q4": ["9.23"],
 "u06-q3": ["6.27"],
 "r21-q2": ["9.17", "9.18"],
 "u01-q11": ["1.36", "1.37"],
 "u03-q2": ["3.32"],
 "u03-q3": ["3.33"],
 "u01-q4": ["1.15", "1.17a", "1.17b"],
 "u01-q7": ["1.25"],
 "u03-q12": ["3.41"],
 "u03-q16": ["3.51"],
 "u03-q13": ["3.53"],
 "u04-q11": ["4.24", "4.25"],
 "u10-q10": ["10.36"],
 "u10-q9": ["10.35"],
 "u10-q14": ["10.52"],
 "u09-q15": ["9.29"],
 "u10-q3": ["10.17"],
 "u10-q4": ["10.18"],
 "u09-q10": ["9.26"],
 "u07-q6": ["7.16"],
 "u07-q7": ["7.17"],
 "u07-q8": ["7.20"],
 "u06-q9": ["6.40", "6.42"],
 "u06-q6": ["6.31"],
 "u01-q17": ["1.54"],
 "u04-q7": ["4.20"],
 "u09-q3": ["9.17", "+9.20"],
 "u10-q12": ["T1", "10.47", "T2", "10.48"]}
OUT=sys.argv[1]
fitz.TOOLS.mupdf_display_errors(False)
U=sys.argv[2]+'/12th-physics-%s-medium-volume-%d-2024.pdf'
need=[f for f in sorted({re.sub(r'^\+|[ab]$','',f) for L in MAP.values() for f in L if f[0]!='T'},key=lambda s:[int(x) for x in s.split('.')])]+['T1','T2']
def rects(p):
    o=[]
    for g in p.get_drawings():
        c=g.get('fill');r=g['rect']
        if c and r.width>90 and r.height>40 and r.y0>50 and r.y1<800 and r.x0>60 and r.x1<600:
            if min(c)>.7 or max(c)<.15:o.append((r,c))
    for g in p.get_image_info():
        r=fitz.Rect(g['bbox'])
        if r.width>90 and r.height>40 and r.x0>60 and r.x1<600 and r.y0>50 and r.y1<800:o.append((r,'img'))
    return o
MAN={'en-T1':(2,239,[340,541,569,651]),'ta-T1':(2,239,[340,522,569,634]),'en-T2':(2,240,[86,466,314,576]),'ta-T2':(2,240,[86,443,314,553]),'en-8.14':(2,128,[86,394,313,581]),'ta-8.14':(2,128,[86,364,313,551]),'en-6.27':(2,30,[342,596,569,771.5]),'ta-6.27':(2,30,[342,605,569,774.5]),'en-9.26':(2, 182, [335.4, 389.2, 562.1, 564.0]),'ta-9.26':(2, 182, [333.3, 450.0, 562.1, 622.2]),'en-4.46':(1,252,[86,632,313,763]),'ta-4.46':(1,253,[86,184,313,317]),'en-9.6':(2,154,[80,74,320,366.5]),'ta-9.6':(2,153,[335,351,571,618]),
 'en-9.29':(2,190,[122,530,546,768]),'ta-9.29':(2,190,[122,528,546,768]),
 'en-10.47':(2,240,[86,85,313,125]),'en-10.48':(2,240,[88,714,310,754]),'ta-10.47':(2,240,[86,82,313,122]),'ta-10.48':(2,240,[88,714,310,754]),
 'en-10.36':(2,232,[90,85,310,233]),'ta-10.36':(2,232,[90,85,310,231]),'ta-10.17':(2,216,[86,400,314,712]),'ta-10.18':(2,217,[86,85,314,441]),'ta-10.35':(2,230,[341,455,567,551]),'ta-10.52':(2,244,[87,453,567,773]),
 'en-5.16':(1,287,[86,649,557,766]),'ta-5.16':(1,288,[86,659,557,767])}
QR={('english',1,74):[491,303,571,383],('tamil',1,74):[488,285,568,365],('english',2,244):[483,596,554,667],('tamil',2,244):[482,577,553,648]}
STACK={'7.37':2,'9.23':2,'10.17':2,'10.18':2}
def bw(im,dark=False,lite=False):
    a=np.asarray(im.convert('RGB')).astype(float)/255
    if dark:return Image.fromarray((np.clip(a@[.299,.587,.114]*1.08,0,1)*255).astype('uint8'))
    v=.62*a.min(2)+.38*(a@[.299,.587,.114]);m=Image.fromarray((v*255).astype('uint8'))
    k=25;s=m.resize((max(1,m.width//2),max(1,m.height//2)),Image.BILINEAR);bg=s.filter(ImageFilter.MaxFilter(13)).filter(ImageFilter.MinFilter(13)).filter(ImageFilter.GaussianBlur(2)).resize(m.size,Image.BILINEAR)
    b=np.maximum(np.asarray(bg)/255.,v);r=np.clip(v/np.maximum(b,.02)/.87,0,1)                    # r: how dark a thin line is against its ground
    g=np.interp(b,[0,.12,.35,.6,.80,1],[.10,.22,.55,.80,1,1])                       # grounds: light tints become white, strong fills light grey
    if lite:g=np.interp(b,[0,.12,.35,.6,.80,1],[.55,.62,.72,.85,1,1])
    return Image.fromarray((np.clip(g*np.clip(r,0,1)**1.7,0,1)*255).astype('uint8'))
os.makedirs(OUT+'/bw',exist_ok=True);json.dump(MAP,open(OUT+'/map.json','w'));out={}
for l in('english','tamil'):
    D={v:fitz.open(U%(l,v)) for v in(1,2)};cap={}
    for v,d in D.items():
        for i,p in enumerate(d):
            for b in p.get_text('blocks'):
                t=re.sub(r'\s+',' ',b[4]).strip();m=re.match(r'(?:Figure|Fig\.?|ப\S{0,7}(?: \S{1,3})?)\s*(\d+\.\d+)',t)
                if m and m.group(1) in need and (90<=b[0]<=145 or 340<b[0]<355) and round(b[0]) not in(86,341):cap.setdefault(m.group(1),(v,i,b[:4]) if m.group(1)!='8.21' else (v,i,b[:4]))
                if m and m.group(1)=='8.21' and '(b)' in t[:20] or m and m.group(1)=='8.21' and '(ஆ)' in t[:20]:cap['8.21']=(v,i,b[:4])
    for f in need:
        k=l[:2]+'-'+f
        if k in MAN:v,pg,box=MAN[k];p=D[v][pg-1];box=fitz.Rect(box)
        else:
            v,i,c=cap[f];pg=i+1;p=D[v][i];C=[(r,q) for r,q in rects(p) if r.y1<c[1]+14 and r.x0<c[2] and r.x1>c[0] and (r.x0<330)==(c[0]<330)]
            C.sort(key=lambda z:(-z[0].y1,-z[0].width))
            if f=='6.12':C=[z for z in C if z[1]!='#231f20' and z[0].width>200]
            if f=='6.31':C=[z for z in C if z[0].width>200]
            if f=='4.28':C=[z for z in C if z[0].width>200]
            box=fitz.Rect(C[0][0])
            if f in STACK:box|=C[1][0]
            if k=='ta-1.15':box.y0-=2
            box.y1=min(box.y1,c[1]-1 if f not in('7.17','6.42') else c[1]+3)
        px=p.get_pixmap(clip=box,dpi=300);im=Image.frombytes('RGB',(px.width,px.height),px.samples)
        q=QR.get((l,v,pg));Q=None
        if q:
            z=300/72;x0,y0,x1,y1=[(q[0]-box.x0)*z-6,(q[1]-box.y0)*z-6,(q[2]-box.x0)*z+6,(q[3]-box.y0)*z+6];x0,y0=max(0,x0),max(0,y0);x1,y1=min(im.width,x1),min(im.height,y1)
            if x1>x0 and y1>y0:im.paste(im.getpixel((8,8)),(int(x0),int(y0),int(x1),int(y1)));Q=(int(max(0,x0-6)),int(max(0,y0-6)),int(min(im.width,x1+6)),int(min(im.height,y1+6)))
        g=bw(im,f in('5.13','5.14','5.15'),f in('3.51','4.22','4.20','2.5','7.16','6.31','6.27','4.24'))
        if Q:g.paste(255,Q)
        g.save(OUT+'/bw/%s.png'%k,optimize=True);out[k]=[g.width,g.height]
print(len(out),'diagrams')
# 1.17 is two drawings side by side: cut in two, so that each can be shown in book size
for l in('en','ta'):
    a=np.asarray(Image.open(OUT+'/bw/%s-1.17.png'%l)).copy()
    if l=='en':p,q=a[:,:925].copy(),a[:,895:].copy();p[300:,890:]=255;q[:135,:32]=255
    else:p,q=a[:,:897],a[:,897:]
    for n,p in(('a',p),('b',q)):
        c=np.where((p<235).any(0))[0];r=np.where((p<235).any(1))[0];Image.fromarray(p[max(0,r[0]-10):r[-1]+10,max(0,c[0]-10):c[-1]+10]).save(OUT+'/bw/%s-1.17%s.png'%(l,n),optimize=True)
