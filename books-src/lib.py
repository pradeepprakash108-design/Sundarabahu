import re,html
def _grab(s,i):
    if s[i]!='{': return s[i],i+1
    d=0
    for j in range(i,len(s)):
        if s[j]=='{':d+=1
        elif s[j]=='}':
            d-=1
            if d==0:return s[i+1:j],j+1
    raise ValueError(s)
def _frac(s,i):
    d=0;mid=None
    for j in range(i,len(s)):
        if s[j]=='⟨':d+=1
        elif s[j]=='⟩':
            d-=1
            if d==0:return s[i+1:mid],s[mid+1:j],j+1
        elif s[j]=='¦' and d==1:mid=j
    raise ValueError(s)
def mm(s):
    s=re.sub(r'(?<=\d) (?=\d{3}\b)','\u00a0',s)
    s=s.replace('@k','⟨1¦4πε_0⟩')
    s=re.sub(r'(?<=[\d}π]) (?=(?:[μnpkM]?(?:C|N|V|F|m|J|s)|cm|mm|kg|μF|pF|nC)\b)','\u00a0',s)
    s=re.sub(r'(?<=[A-Za-z}\d]) (?=(?:C|m|N|V|kg|s)\^)','\u00a0',s)
    s=re.sub(r'(?<=[\d}]) (?=(?:[kMm]?Ω|[kMmμ]?A|[kMm]?W|kWh|kJ|MJ|GW|K|°C|T|H|mH|Hz|kHz|MHz|eV|MeV|keV|nm|Å|D|Wb|rad)(?![A-Za-z]))','\u00a0',s)
    s=re.sub(r'(?<=[NC]) (?=m\b)','\u00a0',s)
    s=re.sub(r'\(([a-eஅஆஇஈஉ])\) (?=\S)','(\\1)\u00a0',s)
    s=re.sub(r' {2,}',lambda m:'\u2003' if len(m[0])<5 else '\u2003\u2003',s)
    s=re.sub(r' × (?=10)','\u00a0×\u00a0',s)
    return _m(s)
def _m(s):
    o='';i=0
    while i<len(s):
        c=s[i]
        if s.startswith('**',i):
            j=s.index('**',i+2);o+='<b>'+_m(s[i+2:j])+'</b>';i=j+2
        elif c=='⟨':
            a,b,i=_frac(s,i);o+='<span class="fr"><span>'+_m(a)+'</span><span>'+_m(b)+'</span></span>'
        elif c in '^_' and i+1<len(s):
            a,i=_grab(s,i+1);sup='⟨' in a
            t='sup' if c=='^' else 'sub'
            # stacked sub+sup not needed
            o+=f'<{t}>'+_m(a)+f'</{t}>'
        elif c=='√':
            a,i=_grab(s,i+1);o+='<span class="rt"><span class="rs">√</span><span class="rb">'+_m(a)+'</span></span>'
        elif s.startswith('\\v',i):
            a,i=_grab(s,i+2);o+='<span class="vec">'+_m(a)+'</span>'
        elif s.startswith('\\I',i):
            a,i=_grab(s,i+2);b,i=_grab(s,i);o+='<span class="lim"><span>'+_m(b)+'</span><span>'+_m(a)+'</span></span>'
        elif s.startswith('\\N{',i):
            a,i=_grab(s,i+2);b,i=_grab(s,i);q=re.match(r'[A-Za-z]+\*?',s[i:]);q=q.group() if q else '';i+=len(q);o+='<span style="white-space:nowrap"><span class="lim nu"><span>'+_m(a)+'</span><span>'+_m(b)+'</span></span>'+q+'</span>'
        elif s.startswith('\\b{',i):
            a,i=_grab(s,i+2);o+='<span class="br">'+_m(a)+'</span>'
        elif s.startswith('\\h',i):
            a,i=_grab(s,i+2);o+='<span class="hat">'+_m(a)+'</span>'
        else:
            o+=html.escape(c);i+=1
    return o
B=[];ANS=[];N=[0];note=[None];LANG=['en']
TAW={'Given':'தரவு','Formula':'சமன்பாடு','Substitution':'பிரதியிட','Answer':'விடை','Here, ':'இங்கு, '}
def W(k):return TAW[k] if LANG[0]=='ta' else k
def add(cls,inner,keep=False,tag=''):
    n='';
    if note[0]:n=f'<div class="mn">{mm(note[0])}</div>';note[0]=None
    B.append(f'<div class="b {cls}"{" data-keep=1" if keep else ""} {tag}>{n}{inner}</div>')
def M(t):note[0]=t
def brk():B.append('<div class="brk"></div>')
def H(t):add('h',mm(t),True)
def T(t):add('t',mm(t),True)
def P(t,keep=False):add('p',mm(t),keep)
def L(items,keep=False):
    for i,x in enumerate(items):add('li',mm(x),keep and i==0)
def F(t,keep=False):add('f',mm(t),keep)
def BOX(t,keep=False):
    if B and 'data-keep' not in B[-1]:B[-1]=B[-1].replace('" ','" data-keep=1 ',1)
    add('f box','<span>'+mm(t)+'</span>',keep)
def S(t):add('p sm',mm(W('Here, ')+t))
def D(title,steps):
    T(title)
    for i,(a,f) in enumerate(steps):
        add('st',f'<i class="n">{i+1}</i>'+mm(a)+(f'<div class="ff">{mm(f)}</div>' if f else ''))
def E(q,g,f,s,a,title=None):
    if title:T(title)
    add('q',mm(q),True)
    r=''
    if g:add('ws','<b class="k">'+W('Given')+'</b><span>'+mm(g)+'</span>',True)
    add('ws','<b class="k">'+W('Formula')+'</b><span>'+mm(f)+'</span>',True)
    for i,x in enumerate(s if isinstance(s,list) else [s]):add('ws','<b class="k">'+(W('Substitution') if i==0 else '')+'</b><span>'+mm(x)+'</span>',True)
    add('ws an','<b class="k">'+W('Answer')+'</b><span>'+mm(a)+'</span>')
def Q(title,qa):
    T(title)
    for q,a in qa:add('wq','<div class="qq">'+mm(q)+'</div><div class="aa">'+mm(a)+'</div>')
def R(title,qa):
    T(title)
    for q,a in qa:
        N[0]+=1;add('pr',f'<i class="n">{N[0]}</i>'+mm(q));ANS.append((N[0],a))
def FIG(svg,w,h,cap,s=1):
    add('fig',f'<svg viewBox="0 0 {w} {h}" style="width:{w*s}mm;height:{h*s}mm">{svg}</svg><div class="cap">{mm(cap)}</div>')
def TAB(rows):
    add('tb','<table>'+''.join('<tr>'+''.join(f'<{"th" if i==0 else "td"}>{mm(c)}</{"th" if i==0 else "td"}>' for c in r)+'</tr>' for i,r in enumerate(rows))+'</table>')
# svg helpers (units = mm)
INK='#23233f';RED='#b3261e';BLU='#1f4fa3';GRN='#1d7a45';ORG='#b35a00'
def ln(x1,y1,x2,y2,c=INK,w=.45,d=''):return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}" {f"stroke-dasharray={chr(34)}{d}{chr(34)}" if d else ""} stroke-linecap="round"/>'
import math
def head(x,y,ang,c,s=2.4):
    p=[(x,y)]+[(x-s*math.cos(ang+k),y-s*math.sin(ang+k)) for k in(.42,-.42)]
    return '<polygon points="'+' '.join(f'{a:.2f},{b:.2f}' for a,b in p)+f'" fill="{c}"/>'
def ar(x1,y1,x2,y2,c=INK,w=.5,d=''):
    a=math.atan2(y2-y1,x2-x1);return ln(x1,y1,round(x2-1.2*math.cos(a),2),round(y2-1.2*math.sin(a),2),c,w,d)+head(x2,y2,a,c)
def cr(x,y,r,f='none',c=INK,w=.45,d=''):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}" stroke="{c}" stroke-width="{w}" {f"stroke-dasharray={chr(34)}{d}{chr(34)}" if d else ""}/>'
def rc(x,y,w,h,f='none',c=INK,sw=.45,d='',r=0):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{c}" stroke-width="{sw}" {f"stroke-dasharray={chr(34)}{d}{chr(34)}" if d else ""}/>'
def el(x,y,a,b,f='none',c=INK,w=.45,d=''):return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}" stroke="{c}" stroke-width="{w}" {f"stroke-dasharray={chr(34)}{d}{chr(34)}" if d else ""}/>'
def pt(d,c=INK,w=.45,f='none',da=''):return f'<path d="{d}" fill="{f}" stroke="{c}" stroke-width="{w}" {f"stroke-dasharray={chr(34)}{da}{chr(34)}" if da else ""} stroke-linecap="round" stroke-linejoin="round"/>'
def tx(x,y,s,c=INK,a='middle',z=4.3):
    o='';i=0
    while i<len(s):
        if s[i]=='_':
            g,i=_grab(s,i+1);o+=f'<tspan dy="{z*.25}" font-size="{z*.68}">{html.escape(g)}</tspan><tspan dy="-{z*.25}">&#8203;</tspan>'
        elif s[i]=='^':
            g,i=_grab(s,i+1);o+=f'<tspan dy="-{z*.36}" font-size="{z*.68}">{html.escape(g)}</tspan><tspan dy="{z*.36}">&#8203;</tspan>'
        else:o+=html.escape(s[i]);i+=1
    return f'<text x="{x}" y="{y}" fill="{c}" text-anchor="{a}" font-size="{z}">{o}</text>'
def pos(x,y,r=2.6,l='+'):return cr(x,y,r,'#f6b9b0',RED)+tx(x,y+r*.55,l,RED,z=r*1.7)
def neg(x,y,r=2.6,l='−'):return cr(x,y,r,'#b9cdf2',BLU)+tx(x,y+r*.55,l,BLU,z=r*1.7)
# ---------- extras
def MC(q,opts,ans,why,title=None):
    if title:T(title)
    add('q',mm(q),True)
    long=max(len(re.sub(r'[\^_{}⟨⟩¦\\]','',o)) for o in opts)
    add('op'+(' op1' if long>(26 if LANG[0]=='ta' else 34) else ''),''.join('<span>('+'abcd'[i]+') '+mm(o)+'</span>' for i,o in enumerate(opts)),True)
    add('aw','<b class="k">'+W('Answer')+' ('+'abcd'[ans]+')</b> '+mm(why))
_seen=[None];_kpE=['The points to remember','In clear words','Now the physics of it','What we can say for sure','Keep these in your notes'];_kpT=['நினைவில் கொள்ள வேண்டியவை','தெளிவாகச் சொன்னால்','இதன் இயற்பியல்','உறுதியாகச் சொல்லக்கூடியவை','குறிப்பேட்டில் எழுதிக்கொள்ளுங்கள்']
_oldL=L
def L(items,keep=False):
    if _seen[0] is not None and _seen[0]==len(B):
        k=_kpT if LANG[0]=='ta' else _kpE;T(k[0]);k.append(k.pop(0))
    _oldL(items,keep)
def SEE(title,items):
    T(title);_oldL(items);_seen[0]=len(B)
def AN(q,a,title=None):
    if title:T(title)
    add('q',mm(q),True)
    for i,x in enumerate(a if isinstance(a,list) else [a]):add('li' if isinstance(a,list) else 'p',mm(x))
def capseg(x1,y1,x2,y2,l='',lx=0,ly=0,c=INK,z=4.3):
    L_=math.hypot(x2-x1,y2-y1);ux,uy=(x2-x1)/L_,(y2-y1)/L_;mx,my=(x1+x2)/2,(y1+y2)/2;s=''
    for sg,(px,py) in((-1,(x1,y1)),(1,(x2,y2))):
        gx,gy=mx+sg*1.1*ux,my+sg*1.1*uy
        s+=ln(px,py,gx,gy)+ln(gx-3.6*uy,gy+3.6*ux,gx+3.6*uy,gy-3.6*ux,INK,.8)
    return s+(tx(mx+lx,my+ly,l,c,z=z) if l else '')
def dot(x,y,r=.9,c=INK):return cr(x,y,r,c,c)
def flines(ch,starts,box,step=.4,arrow=.45,c=RED,w=.4,view=None):
    # view: draw only the parts inside this box, though the lines are followed to the end of `box`
    """ch: (x,y,q). starts: (index,n,phase,sign)"""
    out='';hits={}
    for idx,n,ph,sg in starts:
        for k in range(n):
            a=2*math.pi*k/n+ph;x=ch[idx][0]+2.6*math.cos(a);y=ch[idx][1]+2.6*math.sin(a);P_=[(x,y)];end=None
            for _ in range(2500):
                def f(x,y):
                    ex=ey=0
                    for cx,cy,q in ch:
                        dx,dy=x-cx,y-cy;r3=dx*dx+dy*dy;ex+=q*dx/r3;ey+=q*dy/r3
                    m=math.hypot(ex,ey) or 1;return sg*ex/m,sg*ey/m
                e1=f(x,y);e2=f(x+step/2*e1[0],y+step/2*e1[1]);x+=step*e2[0];y+=step*e2[1];P_.append((x,y))
                if not(box[0]<x<box[2] and box[1]<y<box[3]):break
                h=[i for i,(cx,cy,q) in enumerate(ch) if i!=idx and math.hypot(x-cx,y-cy)<2.6]
                if h:end=h[0];break
            hits[end]=hits.get(end,0)+1
            if view:
                runs=[[]]
                for q in P_:
                    if view[0]<q[0]<view[2] and view[1]<q[1]<view[3]:runs[-1].append(q)
                    elif runs[-1]:runs.append([])
                runs=[u for u in runs if len(u)>6]
                for u in runs[1:]:out+=pt('M'+' L'.join(f'{a_:.1f},{b_:.1f}' for a_,b_ in u[::4]+[u[-1]]),c,w)+head(*u[len(u)//2],math.atan2(u[len(u)//2+1][1]-u[len(u)//2][1],u[len(u)//2+1][0]-u[len(u)//2][0])+(0 if sg>0 else math.pi),c,2.2)
                P_=runs[0] if runs else []
            if len(P_)<4:continue
            out+=pt('M'+' L'.join(f'{a_:.1f},{b_:.1f}' for a_,b_ in P_[::4]+[P_[-1]]),c,w)
            m=int(len(P_)*arrow);m=max(2,min(len(P_)-2,m));p,q=P_[m-1],P_[m+1]
            an=math.atan2(q[1]-p[1],q[0]-p[0])+(0 if sg>0 else math.pi);out+=head(P_[m][0],P_[m][1],an,c,2.2)
    return out,hits
def axes(x0,y0,w,up,down=0,xl='',yl=''):
    return ar(x0,y0,x0+w,y0)+ar(x0,y0+down,x0,y0-up)+tx(x0+w+4,y0+1.5,xl)+tx(x0-1,y0-up-2,yl)

def rz(x1,y1,x2,y2,l='',lx=0,ly=-4.5,c=INK,z=4.1,n=12):
    L_=math.hypot(x2-x1,y2-y1);ux,uy=(x2-x1)/L_,(y2-y1)/L_;h=min(n,L_)/2;mx,my=(x1+x2)/2,(y1+y2)/2
    P=[(-h,0)]+[(-h+(2*i+1)*2*h/12,1.7*(1 if i%2 else -1)) for i in range(6)]+[(h,0)]
    d='M'+' L'.join(f'{mx+a*ux-b*uy:.2f},{my+a*uy+b*ux:.2f}' for a,b in P)
    return ln(x1,y1,round(mx-h*ux,2),round(my-h*uy,2),c)+pt(d,c,.5)+ln(round(mx+h*ux,2),round(my+h*uy,2),x2,y2,c)+(tx(mx+lx,my+ly,l,c,z=z) if l else '')
def cel(x1,y1,x2,y2,l='',lx=0,ly=-6,z=4.1,sg=1):
    """cell between two points; + is on the side of point 1"""
    L_=math.hypot(x2-x1,y2-y1);ux,uy=(x2-x1)/L_,(y2-y1)/L_;mx,my=(x1+x2)/2,(y1+y2)/2;s=''
    a,b=(mx-1.2*ux,my-1.2*uy),(mx+1.2*ux,my+1.2*uy)
    s=ln(x1,y1,*a)+ln(*b,x2,y2)+ln(a[0]-4.2*uy,a[1]+4.2*ux,a[0]+4.2*uy,a[1]-4.2*ux,INK,.5)+ln(b[0]-2.2*uy,b[1]+2.2*ux,b[0]+2.2*uy,b[1]-2.2*ux,INK,1.2)
    if sg:s+=tx(a[0]-3*ux-3*uy,a[1]-3*uy-2.2*ux+1.2,'+',RED,z=3.6)+tx(b[0]+3*ux-3*uy,b[1]+3*uy-2.2*ux+1.2,'−',BLU,z=3.6)
    return s+(tx(mx+lx,my+ly,l,z=z) if l else '')
def mt(x,y,l='G',r=3.6):return cr(x,y,r,'#fff',INK,.5)+tx(x,y+1.5,l,z=4)
def key(x,y):return cr(x-2.2,y,.8,'#fff')+cr(x+2.2,y,.8,'#fff')+cr(x,y,.9,INK)
def bulb(x,y,l='',on=1,r=3.4):return cr(x,y,r,'#ffe27a' if on else '#e6e6ee',ORG,.5)+ln(x-r*.7,y-r*.7,x+r*.7,y+r*.7,ORG,.4)+ln(x-r*.7,y+r*.7,x+r*.7,y-r*.7,ORG,.4)+(tx(x,y-r-1.6,l) if l else '')
def wr(*p,c=INK,w=.45):return pt('M'+' L'.join(f'{x},{y}' for x,y in p),c,w)
def grid(x0,y0,w,h,nx,ny):return ''.join(ln(x0+w*i/nx,y0,x0+w*i/nx,y0-h,'#b5b5c4',.2) for i in range(nx+1))+''.join(ln(x0,y0-h*i/ny,x0+w,y0-h*i/ny,'#b5b5c4',.2) for i in range(ny+1))
def mg(x,y,w,h=8,n=1,lab=1):
    """bar magnet; n=1: S on the left, N on the right"""
    a,b=(('#a9c0ee','S'),('#f3a59b','N'));a,b=(a,b) if n>0 else (b,a)
    return rc(x,y,w/2,h,a[0])+rc(x+w/2,y,w/2,h,b[0])+((tx(x+w*.12,y+h/2+1.5,a[1])+tx(x+w*.88,y+h/2+1.5,b[1])) if lab else '')
def xs(x0,y0,nx,ny,dx,dy,c='#7d93b8',r=1.1):
    return ''.join(ln(x0+i*dx-r,y0+j*dy-r,x0+i*dx+r,y0+j*dy+r,c,.35)+ln(x0+i*dx-r,y0+j*dy+r,x0+i*dx+r,y0+j*dy-r,c,.35) for i in range(nx) for j in range(ny))
def ds(x0,y0,nx,ny,dx,dy,c='#7d93b8',r=1.4):
    return ''.join(cr(x0+i*dx,y0+j*dy,r,'none',c,.3)+cr(x0+i*dx,y0+j*dy,.45,c,c,.1) for i in range(nx) for j in range(ny))
def inn(x,y,r=1.8,c=BLU):return cr(x,y,r,'#fff',c,.45)+ln(x-r*.6,y-r*.6,x+r*.6,y+r*.6,c,.45)+ln(x-r*.6,y+r*.6,x+r*.6,y-r*.6,c,.45)
def outt(x,y,r=1.8,c=RED):return cr(x,y,r,'#fff',c,.45)+cr(x,y,.6,c,c,.1)
def ind(x1,y1,x2,y2,l='',lx=0,ly=-5,c=INK,z=4.1,n=14,k=5):
    """inductor (loops) between two points, horizontal or vertical"""
    L_=math.hypot(x2-x1,y2-y1);ux,uy=(x2-x1)/L_,(y2-y1)/L_;mx,my=(x1+x2)/2,(y1+y2)/2;h=min(n,L_)/2;w=2*h/k
    sx,sy=mx-h*ux,my-h*uy;d=f'M{sx:.2f},{sy:.2f}'
    for i in range(1,k+1):d+=f' A{w/2:.2f},{w/2*1.25:.2f} {math.degrees(math.atan2(uy,ux)):.0f} 0 1 {sx+i*w*ux:.2f},{sy+i*w*uy:.2f}'
    return ln(x1,y1,round(sx,2),round(sy,2),c)+pt(d,c,.6)+ln(round(mx+h*ux,2),round(my+h*uy,2),x2,y2,c)+(tx(mx+lx,my+ly,l,c,z=z) if l else '')
def cpc(x1,y1,x2,y2,l='',lx=0,ly=-6,c=INK,z=4.1):
    """capacitor between two points"""
    L_=math.hypot(x2-x1,y2-y1);ux,uy=(x2-x1)/L_,(y2-y1)/L_;mx,my=(x1+x2)/2,(y1+y2)/2;s=''
    for q in(-1,1):
        a,b=mx+q*1.2*ux,my+q*1.2*uy;s+=ln(round(a-4*uy,2),round(b+4*ux,2),round(a+4*uy,2),round(b-4*ux,2),c,.8)+ln(round(a,2),round(b,2),x1 if q<0 else x2,y1 if q<0 else y2,c)
    return s+(tx(mx+lx,my+ly,l,c,z=z) if l else '')
def src(x,y,l='',lx=0,ly=9,r=3.6):
    return cr(x,y,r,'#dcebff',INK,.5)+pt(f'M{x-2.2},{y} q1.1,-2.6 2.2,0 q1.1,2.6 2.2,0',INK,.5)+(tx(x+lx,y+ly,l) if l else '')
def sn(x0,y0,w,a,ph=0,cy=1,c=RED,lw=.8,f=None,n=60,da=''):
    """sine curve: w wide for cy cycles, amplitude a, phase ph (radian)"""
    f=f or (lambda t:math.sin(t+ph))
    return pt('M'+' L'.join(f'{x0+w*i/n:.2f},{y0-a*f(2*math.pi*cy*i/n):.2f}' for i in range(n+1)),c,lw,'none',da) if da else pt('M'+' L'.join(f'{x0+w*i/n:.2f},{y0-a*f(2*math.pi*cy*i/n):.2f}' for i in range(n+1)),c,lw)
def acaxes(x0,y0,w,h,yl='',xl='ωt',tk=1):
    s=ar(x0,y0,x0+w+7,y0,INK,.35)+ar(x0,y0+h+2,x0,y0-h-5,INK,.35)+tx(x0+w+10.5,y0+1.4,xl,z=3.6)+(tx(x0-4,y0-h-2,yl,z=3.8) if yl else '')
    return s+(tx(x0+w/2+2.6,y0-1.6,'π',z=3.5)+tx(x0+w+1.5,y0-1.8,'2π',z=3.5) if tk else '')
def rainbow(x,y,w,h,n=36,a=0.0,b=1.0,border=1):
    """visible spectrum, violet at x to red at x+w"""
    stops=[(0,(110,50,170)),(.16,(60,70,215)),(.33,(40,150,225)),(.48,(50,175,85)),(.62,(240,220,60)),(.76,(245,150,45)),(1,(215,45,40))]
    s=''
    for i in range(n):
        t=a+(b-a)*(i+.5)/n
        for (t0,c0),(t1,c1) in zip(stops,stops[1:]):
            if t0<=t<=t1:
                k=(t-t0)/(t1-t0);c='#%02x%02x%02x'%tuple(round(p+(q-p)*k) for p,q in zip(c0,c1));break
        s+=f'<rect x="{x+w*i/n:.2f}" y="{y}" width="{w/n+.12:.2f}" height="{h}" fill="{c}"/>'
    return s+(rc(x,y,w,h,'none',INK,.35) if border else '')
def ry(p,c=RED,w=.6,k=.55,da='',heads=1):
    """light ray through points p, an arrow head inside every segment"""
    s=pt('M'+' L'.join(f'{x:.2f},{y:.2f}' for x,y in p),c,w,'none',da)
    if heads:
        for (a,b),(d,e) in zip(p,p[1:]):
            if math.hypot(d-a,e-b)>7:s+=head(round(a+(d-a)*k,2),round(b+(e-b)*k,2),math.atan2(e-b,d-a),c)
    return s
def hat(x1,y1,x2,y2,side=1,n=0,c=INK):
    """a plane mirror; the shaded back is on the right-hand side of the direction 1->2 when side=1"""
    L_=math.hypot(x2-x1,y2-y1);ux,uy=(x2-x1)/L_,(y2-y1)/L_;n=n or int(L_/3.2);s=ln(x1,y1,x2,y2,c,.7)
    for i in range(n):
        t=(i+.7)*L_/n;a,b=x1+ux*t,y1+uy*t;s+=ln(round(a,2),round(b,2),round(a-ux*1.5-uy*2*side,2),round(b-uy*1.5+ux*2*side,2),c,.28)
    return s
def cmir(xp,y,h,R,conc=1,c=INK):
    g=R-math.sqrt(R*R-h*h);x0=xp-g if conc else xp+g
    a=lambda d:f'M{x0+d:.2f},{y-h} A{R},{R} 0 0 {1 if conc else 0} {x0+d:.2f},{y+h}'
    return pt(a(1),'#a3a3b8',1.9)+pt(a(0),c,.7)
def mx(xp,y,R,yy,conc=1):
    d=yy-y;g=R-math.sqrt(R*R-d*d);return xp-g if conc else xp+g
def lens(x,y,h,w=3,kind=1,f='rgba(120,180,240,.35)'):
    if kind:return pt(f'M{x},{y-h} Q{x+2*w},{y} {x},{y+h} Q{x-2*w},{y} {x},{y-h} Z',INK,.55,f)
    return pt(f'M{x-w},{y-h} L{x+w},{y-h} Q{x-w*.6},{y} {x+w},{y+h} L{x-w},{y+h} Q{x+w*.6},{y} {x-w},{y-h} Z',INK,.55,f)
def ang(x,y,r,a1,a2,c=INK,w=.35):
    p=lambda a:(x+r*math.cos(math.radians(a)),y+r*math.sin(math.radians(a)))
    (x1,y1),(x2,y2)=p(a1),p(a2);return pt(f'M{x1:.2f},{y1:.2f} A{r},{r} 0 {1 if abs(a2-a1)>180 else 0} {1 if a2>a1 else 0} {x2:.2f},{y2:.2f}',c,w)
def eye(x,y,d=1,s=1):
    return pt(f'M{x-3.6*s*d},{y} Q{x},{y-3.6*s} {x+3*s*d},{y-.4*s} Q{x},{y+3*s} {x-3.6*s*d},{y} Z',INK,.45,'#fff')+cr(round(x+.6*s*d,2),y,1.25*s,'#7a5a3a',INK,.3)+cr(round(x+.8*s*d,2),y,.5*s,INK)
def obj(x,y,h,l='',c=GRN,w=.9,lx=-3):return ar(x,y,x,y-h,c,w)+(tx(x+lx,y-h/2+1,l,c,z=3.8) if l else '')
def wav(x1,y1,x2,y2,a=1.8,n=6,c=RED,w=.6,ph=0):
    """a small wave running from point 1 to point 2"""
    L_=math.hypot(x2-x1,y2-y1);ux,uy=(x2-x1)/L_,(y2-y1)/L_;N=n*12
    return pt('M'+' L'.join(f'{x1+ux*L_*i/N-uy*a*math.sin(2*math.pi*n*i/N+ph):.2f},{y1+uy*L_*i/N+ux*a*math.sin(2*math.pi*n*i/N+ph):.2f}' for i in range(N+1)),c,w)
def arcs(x,y,rs,a1,a2,c=RED,w=.45,da=''):
    return ''.join(pt(f'M{x+r*math.cos(math.radians(a1)):.2f},{y+r*math.sin(math.radians(a1)):.2f} A{r},{r} 0 0 1 {x+r*math.cos(math.radians(a2)):.2f},{y+r*math.sin(math.radians(a2)):.2f}',c,w,'none',da) for r in rs)
def pold(x,y,rot=0,l='',c=BLU,rx=6,ry_=12):
    """polaroid sheet seen at a slant; rot = direction of its axis from the vertical"""
    s=el(x,y,rx,ry_,'rgba(140,180,230,.4)',INK,.5);k=math.radians(rot)
    for d in(-.75,-.5,-.25,0,.25,.5,.75):
        # chord of unit circle at offset d along direction rot, squeezed in x
        h=math.sqrt(1-d*d);px,py=d*math.cos(k),d*math.sin(k);qx,qy=h*math.sin(k),-h*math.cos(k)
        s+=ln(round(x+rx*(px-qx),2),round(y+ry_*(py-qy),2),round(x+rx*(px+qx),2),round(y+ry_*(py+qy),2),c,.35)
    return s+(tx(x,y+ry_+5,l,z=3.7) if l else '')
def star(x,y,r=5,n=4,c=RED):
    return ''.join(ar(round(x-r*math.cos(math.pi*i/n),2),round(y-r*math.sin(math.pi*i/n),2),round(x+r*math.cos(math.pi*i/n),2),round(y+r*math.sin(math.pi*i/n),2),c,.35)+ar(round(x+r*math.cos(math.pi*i/n),2),round(y+r*math.sin(math.pi*i/n),2),round(x-r*math.cos(math.pi*i/n),2),round(y-r*math.sin(math.pi*i/n),2),c,.35) for i in range(n))
def dbl(x1,y1,x2,y2,c=RED,w=.4):
    mx_,my_=(x1+x2)/2,(y1+y2)/2;return ar(mx_,my_,x1,y1,c,w)+ar(mx_,my_,x2,y2,c,w)
def dim(x1,x2,y,l,dy=-1.6,z=3.8):
    return dbl(x1,y,x2,y,INK,.3)+tx((x1+x2)/2,y+dy,l,z=z)

def nuc(x,y,r=4,n=9,seed=1,cs=('#f0a08e','#c9c4bb')):
    """cluster of protons and neutrons"""
    import random as _r;q=_r.Random(seed);o='';k=0
    pts=[(0,0)]+[(math.cos(2*math.pi*i/6)*.62,math.sin(2*math.pi*i/6)*.62) for i in range(6)]+[(math.cos(2*math.pi*i/9+.3)*1.05,math.sin(2*math.pi*i/9+.3)*1.05) for i in range(9)]
    pts=pts[:n][::-1]
    for i,(a,b) in enumerate(pts):o+=cr(round(x+a*r*.8,2),round(y+b*r*.8,2),round(r*.36,2),cs[i%2],INK,.25)
    return o
def dio(x1,y1,x2,y2,k='',l='',lx=0,ly=-5,z=4):
    """diode between two points; the arrow points from 1 (p) to 2 (n). k: '' z (zener) l (LED) p (photodiode)"""
    L_=math.hypot(x2-x1,y2-y1);ux,uy=(x2-x1)/L_,(y2-y1)/L_;mx_,my_=(x1+x2)/2,(y1+y2)/2
    P=lambda a,b:(round(mx_+a*ux-b*uy,2),round(my_+a*uy+b*ux,2))
    a,b,c=P(-2.6,-3),P(-2.6,3),P(2.6,0);d,e=P(2.6,-3),P(2.6,3)
    s=ln(x1,y1,*P(-2.6,0))+ln(*c,x2,y2)+pt(f'M{a[0]},{a[1]} L{b[0]},{b[1]} L{c[0]},{c[1]} Z',INK,.5,'#f2a65a')+ln(*d,*e,INK,.9)
    if k=='z':s+=ln(*d,*P(1.2,-4.2),INK,.7)+ln(*e,*P(4,4.2),INK,.7)
    if k in('l','p'):
        for q in(-1,1.6):
            u,v=P(q,-4.4),P(q+2.6,-8);s+=ar(*(u if k=='l' else v),*(v if k=='l' else u),RED,.45)
    return s+(tx(mx_+lx,my_+ly,l,z=z) if l else '')
def bjt(x,y,p=0,up=0,lab=1,c=INK):
    """transistor: base lead ends at (x,y); collector at (x+12,y-9), emitter at (x+12,y+9). p=1: PNP. up=1: emitter on top"""
    q=-1 if up else 1
    s=cr(x+8,y,8.2,'rgba(255,255,255,.5)',INK,.35)+ln(x,y,x+5,y,c)+ln(x+5,y-5.5,x+5,y+5.5,c,1.2)+ln(x+5,y-3*q,x+12,y-9*q,c,.6)+ln(x+5,y+3*q,x+12,y+9*q,c,.6)
    a=(x+5,y+3*q);b=(x+12,y+9*q);dx,dy=b[0]-a[0],b[1]-a[1]
    s+=ar(a[0]+dx*.1,a[1]+dy*.1,a[0]+dx*.75,a[1]+dy*.75,RED,.7) if not p else ar(b[0]-dx*.1,b[1]-dy*.1,a[0]+dx*.22,a[1]+dy*.22,RED,.7)
    return s+((tx(x-1.5,y-1.6,'B',z=3.6)+tx(x+15,y-7.6*q+(1 if q>0 else 2),'C',z=3.6)+tx(x+15,y+8.6*q+(1.6 if q>0 else 1),'E',z=3.6)) if lab else '')
def gnd(x,y):return ln(x-3,y,x+3,y,INK,.6)+ln(x-1.9,y+1.3,x+1.9,y+1.3,INK,.6)+ln(x-.8,y+2.6,x+.8,y+2.6,INK,.6)
GO={'and':11,'nand':13,'or':12,'nor':14,'xor':12,'not':11}
def gate(k,x,y,l='',f='#fbe3b4'):
    if k in('and','nand'):s=pt(f'M{x},{y-5} L{x+6},{y-5} A5,5 0 0 1 {x+6},{y+5} L{x},{y+5} Z',INK,.55,f);e=x+11
    elif k=='not':s=pt(f'M{x},{y-4.5} L{x+9},{y} L{x},{y+4.5} Z',INK,.55,f);e=x+9
    else:
        s=pt(f'M{x},{y-5} Q{x+4},{y} {x},{y+5} Q{x+8},{y+5} {x+12},{y} Q{x+8},{y-5} {x},{y-5} Z',INK,.55,f);e=x+12
        if k=='xor':s+=pt(f'M{x-1.9},{y-5} Q{x+2.1},{y} {x-1.9},{y+5}',INK,.55)
    if k in('nand','nor','not'):s+=cr(e+1,y,1,'#fff',INK,.45)
    return s+(tx(x+5.6,y+1.3,l,z=3.3) if l else '')
def gin(k,x,y,A='A',B='B',w=9,z=3.8):
    """two input leads with names"""
    o=1.5 if k in('or','nor','xor') else 0
    return ''.join(ln(x-w,y+d,x+o,y+d,INK,.45)+cr(x-w,y+d,.6,'#fff',INK,.35)+(tx(x-w-1.6,y+d+1.3,n,a='end',z=z) if n else '') for d,n in((-2.6,A),(2.6,B)))
def gout(k,x,y,l='Y',w=8,z=3.8):
    e=x+GO[k];return ln(e,y,e+w,y,INK,.45)+cr(e+w,y,.6,'#fff',INK,.35)+(tx(e+w+1.6,y+1.3,l,a='start',z=z) if l else '')
def blk(x,y,w,h,l,f='#cfe3f7',z=3.5):
    """block with one or two lines of text (split by |)"""
    t=l.split('|');return rc(x,y,w,h,f,INK,.5,'',1.2)+''.join(tx(x+w/2,y+h/2+1.2+(i-(len(t)-1)/2)*4,q,z=z) for i,q in enumerate(t))
def latt(x0,y0,mid='Si',col='#e9b872',d=14):
    """3 x 3 silicon lattice with paired electrons"""
    s=''
    for i in range(3):
        for j in range(3):
            x,y=x0+i*d,y0+j*d
            if i<2:s+=pt(f'M{x+3},{y-1.5} Q{x+d/2},{y-3} {x+d-3},{y-1.5}',INK,.25)+pt(f'M{x+3},{y+1.5} Q{x+d/2},{y+3} {x+d-3},{y+1.5}',INK,.25)
            if j<2:s+=pt(f'M{x-1.5},{y+3} Q{x-3},{y+d/2} {x-1.5},{y+d-3}',INK,.25)+pt(f'M{x+1.5},{y+3} Q{x+3},{y+d/2} {x+1.5},{y+d-3}',INK,.25)
    for i in range(3):
        for j in range(3):
            x,y=x0+i*d,y0+j*d;m=i==1 and j==1
            if i<2 and not(mid=='B' and j==1 and i==0):s+=dot(x+d/2-1.3,y,.75).replace(INK,GRN)+dot(x+d/2+1.3,y,.75).replace(INK,GRN)
            if i==0 and j==1 and mid=='B':s+=dot(x+d/2-1.3,y,.75).replace(INK,GRN)+cr(x+d/2+1.3,y,.9,'#fff',RED,.4)
            if j<2:s+=dot(x,y+d/2-1.3,.75).replace(INK,GRN)+dot(x,y+d/2+1.3,.75).replace(INK,GRN)
            s+=cr(x,y,3,col if m and mid!='Si' else '#d9dde8',INK,.4)+tx(x,y+1.2,mid if m else 'Si',z=3.2)
    return s
