"""Small drawing kit for the question figures: every function adds SVG to the current figure."""
import math, re, html
INK, RED, BLU, GRN, ORG, GRY = '#1f2a44', '#c62828', '#1e4fbf', '#1b7f4b', '#d9731a', '#7a8499'
LB, LR, LG, LY, LO = '#dbe8ff', '#ffdfdc', '#d8f0df', '#fff3cc', '#ffe6cf'

class Fig:
    def __init__(s, w, h, lang): s.w, s.h, s.L, s.o = w, h, lang, []
    def t(s, en, ta): return ta if s.L == 'ta' else en
    def add(s, x): s.o.append(x)
    def svg(s): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s.w} {s.h}" width="{s.w}" height="{s.h}">' + ''.join(s.o) + '</svg>'
    # --- basic marks
    def line(s, *p, c=INK, w=3, dash='', fill='none', close=False):
        d = 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in p) + (' Z' if close else '')
        s.add(f'<path d="{d}" fill="{fill}" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"' + (f' stroke-dasharray="{dash}"' if dash else '') + '/>')
    def path(s, d, c=INK, w=3, fill='none', dash=''):
        s.add(f'<path d="{d}" fill="{fill}" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"' + (f' stroke-dasharray="{dash}"' if dash else '') + '/>')
    def rect(s, x, y, w, h, fill='none', c=INK, sw=3, r=0): s.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{c}" stroke-width="{sw}"/>')
    def circ(s, x, y, r, fill='none', c=INK, w=3): s.add(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{fill}" stroke="{c}" stroke-width="{w}"/>')
    def dot(s, x, y, r=5, c=INK): s.add(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{c}"/>')
    def arrow(s, x1, y1, x2, y2, c=RED, w=3.5, hd=13, both=False):
        a = math.atan2(y2 - y1, x2 - x1)
        def head(x, y, a): return f'<path d="M{x:.1f} {y:.1f} L{x-hd*math.cos(a-.42):.1f} {y-hd*math.sin(a-.42):.1f} L{x-hd*math.cos(a+.42):.1f} {y-hd*math.sin(a+.42):.1f} Z" fill="{c}"/>'
        k = hd * .7
        s.add(f'<path d="M{x1+(k*math.cos(a) if both else 0):.1f} {y1+(k*math.sin(a) if both else 0):.1f} L{x2-k*math.cos(a):.1f} {y2-k*math.sin(a):.1f}" stroke="{c}" stroke-width="{w}" fill="none"/>' + head(x2, y2, a) + (head(x1, y1, a + math.pi) if both else ''))
    # --- words: *x* is a symbol in italics, _x or _{xy} below, ^x or ^{xy} above
    def text(s, x, y, t, c=INK, z=23, a='middle', b=False, halo=False):
        out = ''
        for part in re.split(r'(\*[^*]+\*)', t):
            it = part.startswith('*') and part.endswith('*') and len(part) > 2
            if it: part = part[1:-1]
            for q in re.split(r'([_^](?:\{[^}]*\}|.))', part):
                if not q: continue
                f = "SI,NS,NST" if it else "NS,NST,SI"
                st = f"font-family:{f};" + ("font-style:italic;" if it else '')
                if q[0] in '_^' and len(q) > 1:
                    v = q[1:].strip('{}'); d = .28 if q[0] == '_' else -.36
                    out += f'<tspan dy="{d*z:.1f}" style="{st}font-size:{z*.7:.1f}px">{html.escape(v)}</tspan><tspan dy="{-d*z:.1f}" style="font-size:1px">\u200b</tspan>'
                else: out += f'<tspan style="{st}font-size:{z*(1.1 if it else 1):.1f}px">{html.escape(q)}</tspan>'
        s.add(f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{a}" fill="{c}" xml:space="preserve" style="font-family:NS,NST;font-size:{z}px;' + ('font-weight:700;' if b else '') + ('paint-order:stroke;stroke:#fff;stroke-width:6px;stroke-linejoin:round;' if halo else '') + f'">{out}</text>')
    def vec(s, x, y, t, c=INK, z=25):   # a symbol with an arrow above
        s.text(x, y, t, c, z); s.arrow(x - 10, y - z * .82, x + 12, y - z * .82, c, 2, 7)
    # --- charges and plates
    def charge(s, x, y, sign, r=14):
        c, f = {'+': (RED, LR), '-': (BLU, LB), '0': (GRY, '#eceff4')}[sign]
        s.circ(x, y, r, f, c, 3); k = r * .5
        if sign != '0': s.line((x - k, y), (x + k, y), c=c, w=3)
        if sign == '+': s.line((x, y - k), (x, y + k), c=c, w=3)
    def plate(s, x, y, w, h, sign):
        c, f = {'+': (RED, LR), '-': (BLU, LB), '': (INK, '#e4e8f0')}[sign]
        s.rect(x, y, w, h, f, c, 2.5, 2)
        if sign:
            n = max(3, int(max(w, h) / 26)); k = 5
            for i in range(n):
                px, py = (x + w * (i + .5) / n, y + h / 2) if w > h else (x + w / 2, y + h * (i + .5) / n)
                s.line((px - k, py), (px + k, py), c=c, w=2.5)
                if sign == '+': s.line((px, py - k), (px, py + k), c=c, w=2.5)
    def crosses(s, x0, y0, x1, y1, nx, ny, c=BLU, k=6):
        for i in range(nx):
            for j in range(ny):
                x, y = x0 + (x1 - x0) * i / (nx - 1), y0 + (y1 - y0) * j / (ny - 1)
                s.line((x - k, y - k), (x + k, y + k), c=c, w=2.2); s.line((x - k, y + k), (x + k, y - k), c=c, w=2.2)
    # --- circuit parts between two points
    def part(s, p, q, half, inner, at=.5):
        L = math.hypot(q[0] - p[0], q[1] - p[1]); a = math.atan2(q[1] - p[1], q[0] - p[0]); m = L * at
        u = lambda d: (p[0] + d * math.cos(a), p[1] + d * math.sin(a))
        s.line(p, u(m - half)); s.line(u(m + half), q)
        X, Y = u(m); s.add(f'<g transform="translate({X:.1f} {Y:.1f}) rotate({math.degrees(a):.2f})">{inner}</g>')
        return X, Y
    def res(s, p, q, at=.5, half=34):
        n = 6; d = f'M{-half} 0 '; st = 2 * half / (n * 2)
        for i in range(n): d += f'L{-half+st*(2*i+.5):.1f} -11 L{-half+st*(2*i+1.5):.1f} 11 '
        return s.part(p, q, half, f'<path d="{d}L{half} 0" fill="none" stroke="{INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>', at)
    def cap(s, p, q, at=.5, half=6, c=BLU, h=17):
        return s.part(p, q, half, f'<path d="M{-half} -{h} V{h} M{half} -{h} V{h}" stroke="{c}" stroke-width="4.5" stroke-linecap="round"/>', at)
    def batt(s, p, q, at=.5, cells=1):      # long plate (+) on the side of p
        i = ''; half = 6 + 10 * (cells - 1)
        for k in range(cells):
            x = -half + 20 * k; i += f'<path d="M{x} -19 V19" stroke="{RED}" stroke-width="3.5" stroke-linecap="round"/><path d="M{x+12} -10 V10" stroke="{INK}" stroke-width="6"/>'
        return s.part(p, q, half, i, at)
    def diode(s, p, q, at=.5, z=False):     # conducts from p to q
        b = '<path d="M13 -15 V15" ' if not z else '<path d="M7 -21 L13 -15 V15 L19 21" '
        return s.part(p, q, 13, f'<path d="M-13 -14 L13 0 L-13 14 Z" fill="#ffc061" stroke="{INK}" stroke-width="2.5" stroke-linejoin="round"/>' + b + f'stroke="{INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>', at)
    def lamp(s, p, q, at=.5):
        return s.part(p, q, 20, f'<circle r="20" fill="{LY}" stroke="{INK}" stroke-width="3"/><path d="M-14 -14 L14 14 M-14 14 L14 -14" stroke="{ORG}" stroke-width="3"/>', at)
    def gal(s, p, q, at=.5):
        X, Y = s.part(p, q, 21, f'<circle r="21" fill="{LB}" stroke="{INK}" stroke-width="3"/>', at); s.text(X, Y + 8, 'G', b=True)
    def earth(s, x, y):
        for i, w in enumerate((22, 14, 6)): s.line((x - w, y + i * 8), (x + w, y + i * 8))
    # --- gates: left edge at x, middle at y; return the output point
    def gate(s, k, x, y, w=74, h=56):
        a = h / 2; inv = k in ('NAND', 'NOR', 'NOT'); st = dict(fill=LO, w=3)
        if k in ('AND', 'NAND'): s.path(f'M{x} {y-a} H{x+w-a} A{a} {a} 0 0 1 {x+w-a} {y+a} H{x} Z', **st)
        elif k == 'NOT': w = 40; s.path(f'M{x} {y-19} L{x+w} {y} L{x} {y+19} Z', **st)
        else: s.path(f'M{x} {y-a} Q{x+w*.62} {y-a} {x+w} {y} Q{x+w*.62} {y+a} {x} {y+a} Q{x+17} {y} {x} {y-a} Z', **st)
        if inv: s.circ(x + w + 7, y, 6.5, '#fff', INK, 3); return x + w + 14, y
        return x + w, y
    def npn(s, x, y, pnp=False, arrow=RED):  # base bar at x; returns base, top, bottom points
        s.line((x, y - 34), (x, y + 34), w=6)
        s.line((x, y - 12), (x + 46, y - 48)); s.line((x, y + 12), (x + 46, y + 48))
        if pnp: s.arrow(x + 40, y - 43.3, x + 8, y - 18.3, arrow, 3, 15)
        else: s.arrow(x + 6, y + 16.7, x + 40, y + 43.3, arrow, 3, 15)
        return (x, y), (x + 46, y - 48), (x + 46, y + 48)
    def graph(s, x, y, w, h, nx, ny):
        for i in range(nx + 1): s.line((x + w * i / nx, y), (x + w * i / nx, y + h), c='#cfd6e4', w=1.5)
        for j in range(ny + 1): s.line((x, y + h * j / ny), (x + w, y + h * j / ny), c='#cfd6e4', w=1.5)
