"""The figures of the exam questions. Key = question number; each function draws on a Fig. Run make.py to build them."""
import math
from lib import *
F = {}
def fig(k, w, h):
    def d(f): F[k] = (w, h, f); return f
    return d
P = lambda cx, cy, r, a: (cx + r * math.cos(math.radians(a)), cy - r * math.sin(math.radians(a)))

@fig('BBK01N03', 560, 420)
def _(s):
    cx, cy, R = 300, 210, 150
    s.arrow(cx, 395, cx, 18, GRY, 2.5); s.arrow(cx, cy, 530, cy, GRY, 2.5); s.text(cx + 22, 32, '*y*', GRY); s.text(524, cy + 30, '*x*', GRY)
    s.path(f'M{cx} {cy-R} A{R} {R} 0 0 0 {cx} {cy+R}', GRY, 3, dash='7 7')
    for a in (90, 135, 180, 225, 270):
        x, y = P(cx, cy, R, a); s.charge(x, y, '+', 16)
        if a in (90, 270): s.text(x + 30, y + 8, '*Q*', a='start')
        else: s.text(x - 36, y + 8, '*Q*')
    s.text(cx + 20, cy - R / 2 + 8, '*R*', BLU); s.charge(cx, cy, '+', 12); s.text(cx + 24, cy + 34, '*q*')

@fig('BBK01N05', 680, 560)
def _(s):
    # (a) spring and block
    s.line((20, 92), (20, 200)); s.line((20, 200), (290, 200), w=4)
    for y in range(100, 200, 14): s.line((20, y), (8, y + 12), c=GRY, w=2)
    for x in range(34, 290, 16): s.line((x, 200), (x - 10, 212), c=GRY, w=2)
    d = 'M20 164 L36 164 ' + ''.join(f'L{42+i*13} {152 if i%2 else 176} ' for i in range(7)) + 'L128 164 L142 164'; s.path(d, BLU); s.text(82, 138, '*k*')
    s.rect(142, 132, 70, 66, LR, RED, 3, 4); s.text(177, 173, '+*Q*', RED); s.text(177, 120, '*m*'); s.arrow(224, 150, 284, 150, GRN); s.vec(254, 134, '*E*', GRN); s.text(150, 250, '(a)', b=True)
    # (b) hanging charge between plates
    s.plate(376, 40, 24, 180, '+'); s.plate(610, 40, 24, 180, '-')
    s.line((440, 40), (570, 40), w=5); s.line((505, 40), (505, 216), c=GRY, w=2, dash='6 6'); s.line((505, 40), (566, 172)); s.charge(566, 172, '+', 15); s.text(566, 214, '+*q*', RED); s.text(505, 250, '(b)', b=True)
    # (c) moving charge between plates
    s.plate(200, 300, 290, 26, '+'); s.plate(200, 470, 290, 26, '-'); s.charge(300, 410, '-', 15); s.arrow(314, 398, 362, 356, GRN); s.vec(384, 364, '*v*_0', GRN); s.text(262, 418, '−*q*', BLU); s.text(345, 542, '(c)', b=True)

@fig('BBK01N06', 660, 370)
def _(s):
    s.plate(130, 70, 420, 28, '-'); s.plate(130, 290, 420, 28, '+')
    s.path('M66 178 H130 Q400 178 590 292', RED, 3, dash='8 7'); s.arrow(66, 178, 124, 178, GRN); s.charge(48, 178, '-', 16); s.text(48, 222, '*e*', BLU); s.vec(96, 160, '*v*_0', GRN)
    s.arrow(270, 280, 270, 116, BLU); s.vec(300, 146, '*E*', BLU); s.text(610, 292, 'P', a='start'); s.dot(590, 292, 5, RED)
    s.arrow(30, 80, 30, 22, GRY, 2.5, 11); s.arrow(30, 80, 88, 80, GRY, 2.5, 11); s.text(48, 36, '*y*', GRY); s.text(100, 86, '*x*', GRY)

@fig('BBK01N07', 680, 460)
def _(s):
    A, B, C = (250, 200), (250, 370), (544, 370); dx, dy = -112, -142
    A2, B2, C2 = [(x + dx, y + dy) for x, y in (A, B, C)]
    for y in (90, 140, 190, 240): s.arrow(20, y, 126, y, GRN, 3, 12)
    s.vec(60, 66, '*E*', GRN)
    s.line(A, A2, B2, B, fill='#cfe0ff', close=True); s.line(A, C, C2, A2, fill='#ffe0c7', close=True); s.line(A, B, C, fill='#fff6df', close=True)
    s.line((250, 350), (270, 350), (270, 370), w=2.5); s.path('M250 246 A46 46 0 0 0 289.8 223', RED, 2.5); s.text(284, 266, '60°', RED)
    for x, y in ((390, 110), (440, 160), (500, 210)): s.arrow(x, y, 650, y, GRN, 3, 12)
    s.arrow(234, 206, 234, 356, INK, 2, 10, True); s.text(192, 262, '5 cm', z=21)
    s.arrow(B2[0] - 12, B2[1] + 12, B[0] - 12, B[1] + 12, INK, 2, 10, True); s.text(160, 334, '15 cm', a='end', z=22)
    s.text(16, 430, s.t('Blue: vertical surface', 'நீலம்: செங்குத்துப் பரப்பு'), BLU, 21, 'start'); s.text(s.w - 16, 430, s.t('Orange: slanted surface', 'ஆரஞ்சு: சாய்வான பரப்பு'), '#b4500c', 21, 'end')

@fig('BBK01N08', 700, 360)
def _(s):
    # (i) V in volt against x in metre
    x0, y0, w, h = 60, 40, 250, 240; s.graph(x0, y0, w, h, 8, 8); X = lambda v: x0 + w * v / .8; Y = lambda v: y0 + h * (1 - v / 8)
    s.line((x0, y0 - 14), (x0, y0 + h), (x0 + w + 14, y0 + h)); s.line((X(0), Y(8)), (X(.2), Y(5)), (X(.4), Y(5)), (X(.6), Y(7)), (X(.8), Y(1)), c=RED, w=4.5)
    for v in (0, 2, 4, 6, 8): s.text(x0 - 9, Y(v) + 7, str(v), a='end', z=19)
    for v in (.2, .4, .6, .8): s.text(X(v), y0 + h + 24, str(v), z=19)
    s.text(x0 - 4, 20, '*V* (V)', z=20); s.text(x0 + w / 2, y0 + h + 48, '*x* (m)', z=20); s.text(x0 + w / 2, 352, '(i)', b=True, z=21)
    for n, a, b in (('A', .13, 6.7), ('B', .3, 4.35), ('C', .48, 6.5), ('D', .74, 5)): s.text(X(a) + 6, Y(b) + 6, n, BLU, 22, b=True, halo=True)
    # (ii)
    x0, w = 410, 260; s.graph(x0, y0, w, h, 5, 6); X = lambda v: x0 + w * v / 5; Y = lambda v: y0 + h * (30 - v) / 60
    s.line((x0, y0 - 14), (x0, y0 + h)); s.line((x0, Y(0)), (x0 + w + 12, Y(0))); s.line(*[(X(a), Y(b)) for a, b in ((0, 0), (1, 30), (2, 0), (3, 0), (4, -30), (5, 0))], c=RED, w=4.5)
    for v in (30, 20, 10, 0, -10, -20, -30): s.text(x0 - 9, Y(v) + 7, str(v).replace('-', '−'), a='end', z=19)
    for v in range(1, 6): s.text(X(v) + (0 if v != 5 else -4), Y(0) + (24 if v < 3 else -9 if v > 2 else 0), str(v), z=19, halo=True)
    s.text(x0 - 4, 20, '*V* (V)', z=20); s.text(x0 + w / 2, y0 + h + 28, '*x* (cm)', z=20); s.text(x0 + w / 2, 352, '(ii)', b=True, z=21)

@fig('BBK01N09', 640, 330)
def _(s):
    m = '#d5dbe6'
    s.rect(40, 120, 130, 70, '#ffffff', INK, 3, 6); s.rect(170, 100, 90, 110, m, INK, 3, 4)
    for x in range(184, 256, 14): s.line((x, 102), (x + 6, 208), c=GRY, w=2.5)
    s.rect(260, 135, 60, 40, '#fff', INK, 3); s.rect(320, 146, 40, 18, '#9aa6bb', INK, 3)
    s.path('M260 208 H452 V146', INK, 13); s.path('M260 208 H452 V146', '#9aa6bb', 7)
    s.path('M362 155 L378 143 L390 166 L404 144 L416 165 L430 151 L445 156', ORG, 4)
    s.line((360, 140), (360, 84), c=GRY, w=2); s.line((446, 140), (446, 84), c=GRY, w=2); s.arrow(360, 94, 446, 94, RED, 2.5, 11, True); s.text(403, 76, '0.6 mm', RED)
    s.arrow(330, 270, 340, 172, GRY, 2.5, 11); s.arrow(400, 270, 448, 172, GRY, 2.5, 11); s.text(360, 298, s.t('electrodes', 'மின்முனைகள்'), z=21); s.arrow(500, 128, 418, 148, GRY, 2.5, 11); s.text(506, 124, s.t('spark', 'தீப்பொறி'), ORG, 21, 'start')
    s.text(105, 163, s.t('spark plug', 'செருகி'), z=20)

@fig('BBK01N10', 640, 330)
def _(s):
    y = 220; a, b, c = 60, 200, 580
    s.line((a, y), (c, y)); s.charge(a, y, '+', 17); s.charge(c, y, '+', 17); s.arrow(b, y - 18, b, 78, GRN); s.charge(b, y, '-', 15); s.circ(b, 60, 15, '#fff', BLU, 2.5); s.line((b - 7, 60), (b + 7, 60), c=BLU)
    s.text(a, y - 32, '+10 μC', RED); s.text(c - 10, y - 32, '+10 μC', RED); s.text(b + 26, 68, '−2 μC', BLU, a='start'); s.text(b - 30, 68, 'b', b=True); s.text(b + 24, y - 14, 'a', b=True)
    s.text(b + 18, 140, '5 cm', a='start')
    for p, q, t in ((a, b, '5 cm'), (b, c, '15 cm')): s.arrow(p + 2, y + 48, q - 2, y + 48, GRY, 2, 11, True); s.text((p + q) / 2, y + 78, t)
    for p in (a, b, c): s.line((p, y + 24), (p, y + 58), c=GRY, w=2)

C0 = '*C*_0'
@fig('BBK01N11', 760, 640)
def _(s):
    # (a)
    x = 125; s.dot(x, 24); s.cap((x, 24), (x, 110)); s.text(x + 28, 76, C0, a='start')
    s.line((x - 55, 110), (x + 55, 110)); s.cap((x - 55, 110), (x - 55, 220)); s.cap((x + 55, 110), (x + 55, 220)); s.line((x - 55, 220), (x + 55, 220)); s.line((x, 220), (x, 256)); s.dot(x, 256); s.text(x - 98, 173, C0); s.text(x + 98, 173, C0); s.text(x, 296, '(a)', b=True)
    # (b)
    x = 380; s.dot(x, 24); s.line((x, 24), (x, 50)); s.line((x - 50, 50), (x + 50, 50))
    for y1, y2 in ((50, 138), (138, 226)):
        s.cap((x - 50, y1), (x - 50, y2)); s.cap((x + 50, y1), (x + 50, y2)); s.line((x - 50, y2), (x + 50, y2)); s.text(x - 94, (y1 + y2) / 2 + 8, C0); s.text(x + 94, (y1 + y2) / 2 + 8, C0)
    s.line((x, 226), (x, 256)); s.dot(x, 256); s.text(x, 296, '(b)', b=True)
    # (c)
    x = 635; s.dot(x, 24); s.line((x, 24), (x, 60)); s.line((x - 62, 60), (x + 62, 60)); s.cap((x - 62, 60), (x - 62, 216)); s.cap((x + 62, 60), (x + 62, 216)); s.line((x - 62, 216), (x + 62, 216)); s.cap((x + 62, 60), (x - 62, 216)); s.line((x, 216), (x, 256)); s.dot(x, 256)
    s.text(x - 105, 146, C0); s.text(x + 105, 146, C0); s.text(x + 14, 190, C0, a='start'); s.text(x, 296, '(c)', b=True)
    # (d)
    cx, cy, r = 205, 468, 105; T, B, L, R = (cx, cy - r), (cx, cy + r), (cx - r, cy), (cx + r, cy)
    for p, q in ((L, T), (T, R), (L, B), (B, R)): s.cap(p, q)
    s.line((L[0] - 30, cy), L); s.line(R, (R[0] + 30, cy)); s.line((cx, T[1] - 20), T); s.line(B, (cx, B[1] + 20))
    for p in ((L[0] - 30, cy), (R[0] + 30, cy), (cx, T[1] - 20), (cx, B[1] + 20)): s.dot(*p)
    s.text(cx + 20, T[1] - 12, 'P', b=True); s.text(cx + 20, B[1] + 28, 'Q', b=True); s.text(L[0] - 48, cy + 8, 'R', b=True); s.text(R[0] + 48, cy + 8, 'S', b=True)
    for t, x, y in (('*C*_1', -88, -70), ('*C*_2', 88, -70), ('*C*_3', -88, 88), ('*C*_4', 88, 88)): s.text(cx + x, cy + y, t)
    s.text(cx - 84, 628, '(d)', b=True)
    # (e)
    cx = 565; T, B, L, R = (cx, cy - r), (cx, cy + r), (cx - r, cy), (cx + r, cy)
    for p, q in ((L, T), (T, R), (L, B), (B, R)): s.cap(p, q)
    s.cap(L, R); s.dot(*L); s.dot(*R); s.text(L[0] - 22, cy + 8, 'P', b=True); s.text(R[0] + 22, cy + 8, 'Q', b=True); s.text(cx, cy - 30, C0)
    for x, y in ((-88, -70), (88, -70), (-88, 88), (88, 88)): s.text(cx + x, cy + y, C0)
    s.text(cx, 628, '(e)', b=True)

@fig('BBK01N12', 680, 330)
def _(s):
    for x, up, dn, it in ((40, '-', '+', (('-', 84, s.t('Electron', 'எலக்ட்ரான்')), ('0', 216, s.t('Neutron', 'நியூட்ரான்')))), (390, '+', '-', (('+', 125, s.t('Proton', 'புரோட்டான்')),))):
        s.plate(x, 40, 250, 26, up); s.plate(x, 250, 250, 26, dn)
        for g, dx, n in it: s.text(x + dx - 25, 96, n, z=20); s.charge(x + dx - 25, 124, g, 14); s.arrow(x + dx - 25, 142, x + dx - 25, 204, GRN)
    s.arrow(318, 68, 318, 248, INK, 2, 11, True); s.text(330, 150, '*h* =', a='start', z=21, halo=True); s.text(328, 178, '1 mm', a='start', z=21, halo=True); s.text(340, 316, s.t('Voltage between the plates = 5 V', 'தட்டுகளுக்கு இடையே மின்னழுத்தம் = 5 V'), z=21)

@fig('BBK01N14', 560, 400)
def _(s):
    s.cap((90, 110), (90, 330)); s.text(66, 214, '8 μF', a='end'); s.text(66, 244, '(a)', GRY, 20, 'end')
    s.line((90, 110), (180, 110)); s.line((180, 60), (180, 160)); s.line((380, 60), (380, 160)); s.cap((180, 60), (380, 60)); s.cap((180, 160), (380, 160)); s.line((380, 110), (470, 110)); s.cap((470, 110), (470, 330))
    s.text(280, 32, '6 μF', a='end'); s.text(290, 32, '(b)', GRY, 20, 'start'); s.text(280, 204, '2 μF', a='end'); s.text(290, 204, '(c)', GRY, 20, 'start'); s.text(494, 214, '8 μF', a='start'); s.text(494, 244, '(d)', GRY, 20, 'start')
    s.batt((90, 330), (470, 330)); s.text(256, 318, '+', RED); s.text(306, 318, '−'); s.text(280, 378, '9 V')

@fig('BBK01N15', 680, 330)
def _(s):
    for x, k in ((40, 'P'), (390, 'Q')):
        s.line((x + 120, 30), (x + 120, 76), w=6); s.line((x + 120, 232), (x + 120, 270), w=6)
        if k == 'P': s.rect(x + 120, 98, 120, 112, '#9fdccb', GRN, 2); s.text(x + 180, 162, '*ε*_r')
        else: s.rect(x, 98, 240, 56, '#9fdccb', GRN, 2); s.text(x + 120, 134, '*ε*_r')
        s.rect(x, 76, 240, 22, '#d5dbe6', INK, 2.5); s.rect(x, 210, 240, 22, '#d5dbe6', INK, 2.5); s.text(x + 120, 306, k, b=True, z=25)
        if k == 'P':
            for p in (x, x + 120): s.arrow(p + 3, 58, p + 117, 58, GRY, 2, 10, True); s.text(p + (46 if p == x else 74), 46, '*A*/2', z=21)
            s.arrow(x + 40, 100, x + 40, 208, GRY, 2, 10, True); s.text(x + 60, 162, '*d*')
        else:
            s.arrow(x + 200, 100, x + 200, 152, GRY, 2, 9, True); s.text(x + 212, 134, '*d*/2', a='start', z=19); s.arrow(x + 200, 156, x + 200, 208, GRY, 2, 9, True); s.text(x + 212, 190, '*d*/2', a='start', z=19); s.text(x + 60, 58, '*A*')

@fig('BBK02N01', 700, 350)
def _(s):
    for x0, yl, xl, L in ((60, '*V* (V)', '*I* (A)', (('C', 2, 5), ('B', 3, 4), ('A', 4, 2))), (420, '*I* (A)', '*V* (V)', (('F', 2, 5), ('E', 3, 4), ('D', 4, 2)))):
        y0, w, h = 40, 250, 240; s.graph(x0, y0, w, h, 5, 5); s.line((x0, y0 - 14), (x0, y0 + h), (x0 + w + 14, y0 + h))
        for (n, a, b), c in zip(L, (RED, BLU, GRN)): p = (x0 + w * a / 5, y0 + h * (1 - b / 5)); s.line((x0, y0 + h), p, c=c, w=4.5); s.dot(*p, 5, c); s.text(p[0] + 16, p[1] + (22 if b == 5 else 4), n, c, 23, b=True, halo=True)
        for v in range(1, 6): s.text(x0 - 10, y0 + h * (1 - v / 5) + 7, str(v), a='end', z=19); s.text(x0 + w * v / 5, y0 + h + 24, str(v), z=19)
        s.text(x0 - 8, y0 + h + 22, '0', a='end', z=19); s.text(x0 + 2, 20, yl, z=20); s.text(x0 + w / 2, y0 + h + 54, xl, z=20)

@fig('BBK02N05', 660, 250)
def _(s):
    x0, x1, x2, y, h, d = 40, 200, 600, 70, 56, 20
    for a, b, f, g in ((x0, x1, '#c9d1de', '#e6eaf1'), (x1, x2, '#f0a864', '#ffd2a4')):
        s.rect(a, y, b - a, h, f); s.line((a, y), (a + d, y - d), (b + d, y - d), (b, y), fill=g, close=True)
    s.line((x2, y), (x2 + d, y - d), (x2 + d, y + h - d), (x2, y + h), fill='#d98c45', close=True)
    s.text((x0 + x1) / 2, y + 36, '1', b=True); s.text((x1 + x2) / 2, y + 36, '2', b=True)
    for p in (x0, x1, x2): s.line((p, y + h + 8), (p, y + h + 46), c=GRY, w=2)
    for p, q, t in ((x0, x1, '25 cm'), (x1, x2, '70 cm')): s.arrow(p + 2, y + h + 28, q - 2, y + h + 28, GRY, 2, 11, True); s.text((p + q) / 2, y + h + 62, t)
    s.text(330, 236, s.t('square ends, side 3 mm', 'சதுர முனைகள், பக்கம் 3 mm'), GRY, 20)

@fig('BBK02N06', 640, 360)
def _(s):
    s.batt((70, 90), (70, 310)); s.text(34, 208, '*ε*', z=26); s.text(98, 190, '+', RED); s.text(98, 226, '−')
    s.lamp((70, 90), (270, 90)); s.lamp((270, 90), (420, 90), .4); s.lamp((420, 90), (580, 90)); s.line((580, 90), (580, 310), (70, 310)); s.dot(420, 90); s.dot(420, 310)
    for x, n in ((170, 'A'), (330, 'B'), (500, 'C')): s.text(x, 54, n, b=True); s.text(x, 142, '*R*', z=21)
    s.line((420, 90), (420, 165)); s.line((420, 235), (420, 310)); s.dot(420, 165); s.dot(420, 235); s.line((420, 165), (456, 226), c=RED, w=4); s.text(478, 204, 'S', RED, b=True)

@fig('BBK02N09', 640, 420)
def _(s):
    x1, x2, x3, y1, y2 = 90, 330, 540, 90, 330
    s.batt((x1, y1), (x1, y2)); s.text(62, 216, '15 V', a='end', z=22); s.text(x1 + 26, 200, '+', RED); s.text(x1 + 26, 236, '−')
    s.line((x1, y1), (x2, y1)); s.batt((x2, y1), (x3, y1)); s.text(415, 72, '+', RED); s.text(458, 72, '−'); s.text(436, 140, '9 V')
    s.res((x2, y1), (x2, y2)); s.res((x3, y1), (x3, y2)); s.res((x2, y2), (x1, y2)); s.line((x2, y2), (x3, y2))
    s.text(x2 - 20, 218, '100 Ω', a='end'); s.text(x3 + 20, 218, '100 Ω', a='start'); s.text(210, 304, '100 Ω')
    s.arrow(170, 72, 240, 72); s.text(205, 54, '*I*_1', RED); s.arrow(345, 72, 392, 72); s.text(368, 54, '*I*_2', RED); s.arrow(x2 + 26, 180, x2 + 26, 250); s.text(x2 + 38, 222, '*I*_3', RED, a='start')
    s.arrow(240, 352, 170, 352); s.text(205, 384, '*I*_1', RED); s.arrow(470, 352, 400, 352); s.text(435, 384, '*I*_2', RED)
    for p in ((x1, y1), (x2, y1), (x3, y1), (x1, y2), (x2, y2), (x3, y2)): s.dot(*p)

@fig('BBK02N11', 680, 430)
def _(s):
    P0, Q, R, S = (130, 215), (340, 70), (550, 215), (340, 360)
    for a, b in ((P0, Q), (Q, R), (P0, S), (S, R)): s.res(a, b)
    s.gal(Q, S); s.arrow(20, 215, 118, 215); s.line((20, 215), P0); s.line(R, (664, 215)); s.arrow(562, 215, 660, 215); s.text(66, 196, '2 A', RED); s.text(616, 196, '2 A', RED)
    for p, n, x, y in ((P0, 'P', -4, 38), (Q, 'Q', 0, -16), (R, 'R', 4, 38), (S, 'S', 0, 36)): s.dot(*p, 6); s.text(p[0] + x, p[1] + y, n, b=True)
    s.text(208, 118, '5 Ω'); s.text(476, 118, '10 Ω'); s.text(196, 324, '15 Ω'); s.text(486, 324, '20 Ω'); s.text(370, 224, '10 Ω', a='start')
    s.arrow(324, 100, 324, 172); s.text(304, 148, '*I*_g', RED)

@fig('BBK04C01', 620, 360)
def _(s):
    x0, y0, u, H = 100, 290, 62, 200; X = lambda v: x0 + u * v
    p = [(0, 0), (1, 1), (3, 1), (4, .533), (7, 0)]; q = [(X(a), y0 - H * b) for a, b in p]
    for a, b in q[1:4]: s.line((a, b), (a, y0), c=GRY, w=2, dash='5 6')
    s.arrow(x0, y0 + 14, x0, 40, INK, 3); s.arrow(x0 - 14, y0, 580, y0, INK, 3); s.line(*q, c=BLU, w=5)
    for v in range(1, 8): s.line((X(v), y0 - 6), (X(v), y0 + 6), w=2.5)
    for n, x, y in (('a', .22, .68), ('b', 2, 1.08), ('c', 3.75, .83), ('d', 5.7, .35)): s.text(X(x), y0 - H * y, n, RED, 26, b=True)
    s.text(x0 - 14, y0 + 28, '0', z=21); s.text(x0 + 14, 34, s.t('Magnetic flux', 'காந்தப்பாயம்'), a='start', z=22); s.text(560, y0 + 36, s.t('Time', 'நேரம்'), z=22)

@fig('BBK04C02', 620, 400)
def _(s):
    s.line((30, 200), (590, 200), w=4); s.arrow(360, 200, 250, 200, RED, 5, 20); s.text(150, 184, '*I*', RED, 27)
    for y, n, f in ((102, '1', LO), (298, '2', LB)): s.circ(400, y, 72, f, INK, 5); s.text(400, y + 9, n, b=True, z=28)
    s.text(40, 246, s.t('*I* is decreasing', '*I* குறைகிறது'), RED, 21, 'start')

@fig('BBK04C03', 640, 440)
def _(s):
    s.crosses(40, 40, 600, 384, 9, 6)
    s.line((130, 70), (510, 70), (510, 350), (130, 350), c=GRY, w=3.5, dash='10 7', close=True)
    s.path('M226 150 C250 96 300 168 340 118 C372 84 410 104 418 150 C424 190 462 214 440 262 C420 306 384 252 360 292 C340 326 312 318 310 284 C308 252 262 290 236 262 C214 238 262 214 236 190 C222 178 218 166 226 150 Z', RED, 4.5, 'rgba(255,214,190,.75)')
    for n, x, y in (('a', 146, 98), ('b', 494, 98), ('c', 494, 340), ('d', 146, 340)): s.text(x, y, n, GRY, 24, b=True, halo=True)
    for n, x, y, px, py in (('a', 206, 136, 228, 146), ('b', 420, 100, 402, 112), ('c', 452, 300, 432, 276), ('d', 216, 292, 236, 262)): s.dot(px, py, 5, RED); s.text(x, y, n, RED, 24, b=True, halo=True)
    s.text(30, 428, s.t('Grey: square loop (before)', 'சாம்பல்: சதுரச் சுற்று (முன்பு)'), '#5b667c', 20, 'start'); s.text(610, 428, s.t('Red: crushed loop', 'சிவப்பு: நசுக்கிய சுற்று'), RED, 20, 'end'); s.vec(566, 222, '*B*', BLU)

@fig('BBK04C04', 680, 330)
def _(s):
    def mag(x, l, r):
        s.rect(x, 140, 75, 44, '#e25b5b' if l == 'N' else '#5b84e2'); s.rect(x + 75, 140, 75, 44, '#e25b5b' if r == 'N' else '#5b84e2'); s.text(x + 37, 171, l, '#fff', b=True); s.text(x + 112, 171, r, '#fff', b=True)
    s.line((10, 162), (670, 162), c=GRY, w=2, dash='4 7')
    a0, a1 = 40, 62; cx, cy, rx, ry = 340, 162, 70, 130
    q = lambda a: (cx + rx * math.cos(math.radians(a)), cy - ry * math.sin(math.radians(a)))
    x0, y0 = q(a0 + 4); x1, y1 = q(a1 - 4); s.path(f'M{x1:.1f} {y1:.1f} A{rx} {ry} 0 1 0 {x0:.1f} {y0:.1f}', '#6d7890', 8)
    t = math.atan2(y1 - y0, x1 - x0); n = (-math.sin(t) * 24, math.cos(t) * 24)
    for x, y in ((x0, y0), (x1, y1)): s.line((x - n[0], y - n[1]), (x + n[0], y + n[1]), c=INK, w=5)
    s.text(x1 + 34, y1 - 16, 'A', b=True); s.text(x0 + 42, y0 + 14, 'B', b=True)
    mag(30, 'N', 'S'); mag(500, 'N', 'S'); s.arrow(50, 214, 170, 214, GRN, 4, 16); s.arrow(630, 214, 510, 214, GRN, 4, 16)

@fig('BBK06C04', 680, 350)
def _(s):
    f = '#bfe3fb'; y0, y1, m = 40, 290, 165
    s.path(f'M110 {y0} Q176 {m} 110 {y1} Q44 {m} 110 {y0} Z', INK, 3.5, f); s.line((110, 22), (110, 308), c=RED, w=2.5, dash='7 6'); s.line((40, m), (180, m), c=GRN, w=2.5, dash='7 6')
    s.path(f'M330 {y0} Q396 {m} 330 {y1} Z', INK, 3.5, f); s.path(f'M560 {m} m-33 0 H593 Q588 236 560 {y1} Q532 236 527 {m} Z', INK, 3.5, f)
    s.text(110, 338, s.t('full lens', 'முழு லென்ஸ்'), z=21); s.text(340, 338, s.t('cut vertically', 'செங்குத்து வெட்டு'), RED, 21); s.text(560, 338, s.t('cut horizontally', 'கிடைமட்ட வெட்டு'), GRN, 21)

@fig('BBK06N03', 600, 400)
def _(s):
    A, B, C = (230, 40), (230, 350), (540, 350); s.line(A, B, C, fill='#d3edfb', close=True)
    m = (385, 195)
    for d, c in ((-9, RED), (0, GRN), (9, BLU)): s.line((40, 195 + d), (m[0] + d, 195 + d), c=c, w=3); s.arrow(110, 195 + d, 130, 195 + d, c, 3, 11)
    s.line((310, 270), (490, 90), c=GRY, w=2.5, dash='7 6'); s.path('M341 195 A44 44 0 0 0 354 226', INK, 2.5); s.text(318, 236, '45°')
    s.line((230, 326), (254, 326), (254, 350), w=2.5); s.text(282, 332, '90°'); s.path('M498 350 A42 42 0 0 1 510 320', INK, 2.5); s.text(470, 336, '45°')
    s.text(40, 164, s.t('red, green, blue', 'சிவப்பு, பச்சை, நீலம்'), z=19 if s.L == 'en' else 17, a='start'); s.text(494, 76, s.t('normal', 'செங்குத்துக்கோடு'), GRY, 20 if s.L == 'en' else 18)

@fig('BBK03N02', 600, 430)
def _(s):
    s.rect(30, 190, 540, 210, '#fff8e2', '#e7d9a8', 2, 8); [s.crosses(x, 222, x + 1e-3, 290, 2, 2, BLU, 8) for x in (100, 235, 300, 365)]; [s.crosses(x, 378, x + 1e-3, 379, 2, 2, BLU, 8) for x in (100, 170, 430)]; s.text(516, 290, '*B*', BLU, 29); s.text(516, 320, '1 T', BLU, 21)
    s.rect(120, 24, 360, 20, '#d5dbe6', INK, 2.5); s.line((170, 44), (170, 332)); s.line((430, 44), (430, 332)); s.batt((170, 122), (430, 122)); s.text(276, 108, '+', RED); s.text(326, 108, '−'); s.dot(170, 122); s.dot(430, 122)
    s.rect(160, 332, 280, 20, '#ffb9a8', RED, 3, 4); s.text(300, 385, s.t('conductor', 'கடத்தி'), RED, 21)

@fig('BBK03N05', 640, 420)
def _(s):
    a = math.radians(28); O = (590, 380); T = (590 - 540, 380 - 540 * math.tan(a))
    s.line(T, (T[0], 380), O, fill='#fde3c4', close=True); s.path(f'M{590-90} 380 A90 90 0 0 1 {590-90*math.cos(a):.1f} {380-90*math.sin(a):.1f}', INK, 2.5); s.text(478, 366, '*θ*', z=26)
    u = (math.cos(a), math.sin(a)); n = (math.sin(a), -math.cos(a)); k = .42; f = (T[0] + (O[0] - T[0]) * k, T[1] + (O[1] - T[1]) * k); r = 78; c = (f[0] + n[0] * r, f[1] + n[1] * r)
    for x in (440, 520): s.arrow(x, 190, x, 60, BLU, 3.5)
    s.vec(480, 116, '*B*', BLU, 27)
    s.circ(*c, r, '#ffd9d2', RED, 3.5)
    s.add(f'<g transform="translate({c[0]:.1f} {c[1]:.1f}) rotate({math.degrees(a):.1f})">' + ''.join(f'<ellipse cx="0" cy="{d}" rx="{math.sqrt(r*r-d*d):.1f}" ry="13" fill="none" stroke="{INK}" stroke-width="2.4"/>' for d in (-12, -6, 0, 6, 12)) + '</g>')
    s.arrow(330, 46, c[0] + 60, c[1] - 14, GRY, 2.5, 11); s.text(320, 34, s.t('coil, 5 turns', 'சுருள், 5 சுற்றுகள்'), INK, 21, 'middle')

def two_diodes(s):
    s.batt((80, 80), (80, 340)); s.text(56, 216, '10 V', a='end', z=22); s.text(108, 198, '+', RED); s.text(108, 236, '−')
    s.res((80, 80), (320, 80)); s.text(200, 52, '*R*_1'); s.text(200, 120, '2 Ω'); s.line((320, 80), (540, 80), (540, 90)); s.line((80, 340), (540, 340))
    s.diode((320, 210), (320, 80)); s.res((320, 210), (320, 340), .42); s.diode((540, 80), (540, 210)); s.res((540, 210), (540, 340), .42)
    s.text(346, 152, '*D*_1', a='start'); s.text(566, 152, '*D*_2', a='start'); s.text(298, 272, '*R*_2', a='end'); s.text(344, 272, '3 Ω', a='start'); s.text(518, 272, '*R*_3', a='end'); s.text(564, 272, '2 Ω', a='start'); s.dot(320, 80); s.dot(320, 340)
fig('BBK10N01', 640, 380)(two_diodes)

@fig('BBK10N02', 560, 540)
def _(s):
    C, D, A, B = (280, 50), (280, 350), (110, 200), (450, 200)
    s.diode(C, A); s.diode(A, D); s.diode(C, B); s.diode(B, D); s.res(C, D)
    s.line(A, (110, 470)); s.line(B, (450, 470)); s.batt((110, 470), (450, 470)); s.text(256, 456, '+', RED); s.text(306, 456, '−'); s.text(280, 520, '3 V')
    for p, n, x, y in ((C, 'C', 0, -16), (D, 'D', 0, 34), (A, 'A', -24, 8), (B, 'B', 24, 8)): s.dot(*p); s.text(p[0] + x, p[1] + y, n, b=True)
    s.text(158, 104, '*D*_1'); s.text(160, 312, '*D*_2'); s.text(404, 104, '*D*_3'); s.text(404, 312, '*D*_4'); s.text(302, 208, '10 Ω', a='start')

@fig('BBK10N03', 560, 440)
def _(s):
    b, t, e = s.npn(330, 250); s.res((60, 250), b, .45); s.dot(60, 250, 7); s.arrow(210, 226, 280, 226); s.text(246, 210, '*I*_B', RED)
    s.res((t[0], 44), t, .48); s.dot(t[0], 44, 7); s.text(t[0] - 20, 50, '3 V', a='end'); s.text(t[0] + 22, 132, '1 kΩ', a='start'); s.arrow(t[0] + 24, 46, t[0] + 24, 100); s.text(t[0] + 38, 82, '*I*_C', RED, a='start')
    s.line(e, (e[0], 390)); s.earth(e[0], 390)
    for n, x, y in (('B', 310, 238), ('C', 398, 210), ('E', 398, 306)): s.text(x, y, n, GRY, 21)

@fig('BBK10N04', 520, 500)
def _(s):
    b, t, c = s.npn(290, 190, True); s.line((t[0], 50), t); s.dot(t[0], 50, 7); s.text(t[0] + 20, 58, '3 V', a='start'); s.line(b, (120, 190)); s.res((120, 190), (120, 440)); s.earth(120, 440); s.res(c, (c[0], 440)); s.earth(c[0], 440)
    s.text(142, 324, '60 kΩ', a='start'); s.text(c[0] + 22, 346, '500 Ω', a='start')
    for n, x, y in (('B', 268, 178), ('E', 358, 146), ('C', 358, 248)): s.text(x, y, n, GRY, 21)

@fig('BBK10N05', 600, 460)
def _(s):
    s.line((100, 60), (300, 60)); s.res((300, 60), (500, 60)); s.text(400, 34, '3 Ω'); s.diode((100, 60), (100, 210)); s.res((100, 210), (100, 400), .4); s.res((100, 400), (300, 400)); s.line((300, 400), (500, 400)); s.batt((300, 60), (300, 400)); s.diode((500, 210), (500, 60)); s.res((500, 210), (500, 400), .4)
    s.text(70, 144, '*D*_1', a='end'); s.text(530, 144, '*D*_2', a='start'); s.text(74, 294, '2 Ω', a='end'); s.text(526, 294, '6 Ω', a='start'); s.text(200, 442, '4 Ω'); s.text(334, 238, '12 V', a='start'); s.text(274, 218, '+', RED); s.text(274, 254, '−'); s.dot(300, 60); s.dot(300, 400)

@fig('BBK10N08', 660, 420)
def _(s):
    s.batt((90, 80), (90, 350), cells=2); s.text(58, 222, '25 V', a='end', z=22); s.text(120, 188, '+', RED); s.text(120, 258, '−')
    s.res((90, 80), (340, 80)); s.text(215, 48, '*R*_S = 500 Ω'); s.arrow(118, 102, 166, 102); s.text(142, 134, '*I*', RED); s.line((340, 80), (560, 80)); s.res((560, 80), (560, 350)); s.line((90, 350), (560, 350)); s.diode((340, 350), (340, 80), .42, True)
    s.arrow(420, 62, 490, 62); s.text(455, 46, '*I*_L', RED); s.arrow(362, 110, 362, 172); s.text(376, 150, '*I*_Z', RED, a='start'); s.text(376, 246, '*V*_Z = 15 V', a='start', z=22)
    s.text(582, 208, '*R*_L =', a='start', z=21); s.text(582, 236, '3 kΩ', a='start', z=21); s.dot(340, 80); s.dot(340, 350)

@fig('BBK10N09', 620, 340)
def _(s):
    a = s.gate('AND', 150, 90); b = s.gate('NOR', 150, 250); o = s.gate('OR', 390, 170, 84, 64)
    for y in (76, 104): s.line((60, y), (150, y))
    for y in (236, 264): s.line((60, y), (157, y))
    s.line(a, (300, a[1]), (300, 156), (396, 156)); s.line(b, (300, b[1]), (300, 184), (396, 184)); s.line(o, (550, 170)); s.text(572, 178, '*Y*', z=26)
    for y, n in ((84, 'A'), (112, 'B'), (244, 'A'), (272, 'B')): s.text(40, y, f'*{n}*', z=25)

# ---------- clear drawings in place of scans ----------
@fig('PHY0669', 420, 320)
def _(s): s.circ(210, 160, 110, 'none', ORG, 6); s.dot(100, 160, 7); s.dot(320, 160, 7); s.text(72, 168, 'A', b=True, z=27); s.text(350, 168, 'B', b=True, z=27); s.line((210, 160), (287.8, 82.2), c=GRY, w=2.5, dash='6 5'); s.dot(210, 160, 4, GRY); s.text(268, 190, '10 cm', GRY, 21)

@fig('PHY0681', 700, 440)
def _(s):
    Y = (60, 150, 280, 370); out = []
    for y, n in zip(Y, 'ABCD'): s.dot(66, y); s.line((66, y), (130, y)); s.text(40, y + 9, f'*{n}*', z=26); out.append(s.gate('NOT', 130, y))
    g1 = s.gate('NOR', 290, 105); g2 = s.gate('NOR', 290, 325); o = s.gate('OR', 500, 215, 84, 64)
    for p, y in zip(out, (91, 119, 311, 339)): s.line(p, (240, p[1]), (240, y), (297, y))
    s.line(g1, (430, g1[1]), (430, 201), (507, 201)); s.line(g2, (430, g2[1]), (430, 229), (507, 229)); s.line(o, (640, 215)); s.text(664, 224, '*Y*', z=27)

@fig('PHY0732', 560, 260)
def _(s):
    for y, y2, n in ((70, 116, 'A'), (190, 144, 'B')): s.dot(66, y); s.line((66, y), (130, y)); s.text(40, y + 9, f'*{n}*', z=26); p = s.gate('NOT', 130, y); s.line(p, (250, y), (250, y2), (320, y2))
    o = s.gate('NAND', 320, 130, 84, 64); s.line(o, (490, 130)); s.text(514, 139, '*Y*', z=27)

@fig('PHY0800', 620, 320)
def _(s):
    for y, y2, n in ((80, 146, 'A'), (240, 174, 'B')):
        s.line((60, y), (120, y)); s.text(36, y + 9, f'*{n}*', z=26); s.line((160, y - 14), (120, y - 14), (120, y + 14), (160, y + 14)); s.dot(120, y); p = s.gate('NOR', 153, y); s.line(p, (300, y), (300, y2), (396, y2))
    o = s.gate('OR', 390, 160, 84, 64); s.line(o, (550, 160)); s.text(574, 169, '*Y*', z=27)

F['PHY0857'] = F['PHY0683'] = F['BBK10N01']; F['PHY0858'] = F['BBK10N02']

@fig('PHY0713', 560, 340)
def _(s):
    s.res((70, 80), (280, 80)); s.res((280, 80), (490, 80)); s.line((70, 80), (70, 270)); s.line((490, 80), (490, 270)); s.batt((70, 270), (490, 270)); s.text(175, 52, '*R*_1 = 2 Ω'); s.text(385, 52, '*R*_2 = 4 Ω'); s.text(256, 256, '+', RED); s.text(306, 256, '−'); s.text(280, 322, '12 V')
    s.arrow(70, 200, 70, 140); s.text(48, 180, '*I*', RED); s.arrow(490, 140, 490, 200); s.text(512, 180, '*I*', RED)

@fig('PHY0725', 560, 320)
def _(s): s.res((70, 70), (280, 70)); s.res((280, 70), (490, 70)); s.line((70, 70), (70, 250)); s.line((490, 70), (490, 250)); s.batt((70, 250), (490, 250)); s.text(175, 42, '4 Ω'); s.text(385, 42, '6 Ω'); s.text(256, 236, '+', RED); s.text(306, 236, '−'); s.text(280, 302, '24 V')

@fig('PHY0629', 560, 400)
def _(s):
    s.res((90, 60), (470, 60)); s.res((90, 190), (470, 190)); s.batt((90, 320), (470, 320)); s.line((90, 60), (90, 320)); s.line((470, 60), (470, 320)); s.dot(90, 190); s.dot(470, 190)
    s.text(280, 34, '*R*_1 = 4 Ω'); s.text(280, 164, '*R*_2 = 6 Ω'); s.text(256, 306, '+', RED); s.text(306, 306, '−'); s.text(280, 372, '24 V')
    s.arrow(66, 150, 66, 92); s.text(44, 130, '*I*_1', RED); s.arrow(120, 212, 180, 212); s.text(150, 244, '*I*_2', RED); s.arrow(66, 288, 66, 228); s.text(44, 268, '*I*', RED)

@fig('PHY0793', 600, 440)
def _(s):
    s.circ(362, 240, 72, '#fff', GRY, 2.5); b, t, e = s.npn(340, 240); s.res((70, 240), b, .42); s.dot(70, 240, 7); s.text(48, 230, '*V*_i', a='middle'); s.text(184, 208, '*R*_B'); s.text(184, 284, '500 kΩ')
    s.res((t[0], 50), t, .48); s.dot(t[0], 50, 7); s.text(t[0] + 18, 48, '20 V', a='start'); s.text(t[0] - 22, 128, '*R*_C', a='end'); s.text(t[0] + 22, 128, '4 kΩ', a='start'); s.line(e, (e[0], 380)); s.earth(e[0], 380)
    for n, x, y in (('B', 322, 228), ('C', 408, 172), ('E', 408, 322)): s.text(x, y, n, GRY, 20)

@fig('PHY0813', 680, 380)
def _(s):
    A, E, B, D, G, C = (90, 80), (340, 80), (570, 80), (90, 300), (340, 300), (570, 300)
    s.batt(A, E); s.res(E, B); s.res(E, G); s.batt(B, C); s.res(D, G); s.res(G, C); s.line(A, D)
    for p, n, x, y in ((A, 'A', -20, -10), (E, 'E', 0, -16), (B, 'B', 20, -10), (D, 'D', -20, 28), (G, 'F', 0, 36), (C, 'C', 20, 28)): s.dot(*p); s.text(p[0] + x, p[1] + y, n, b=True)
    s.text(215, 128, '6 V'); s.text(191, 66, '+', RED); s.text(241, 66, '−'); s.text(455, 124, '2 Ω'); s.text(362, 198, '1 Ω', a='start'); s.text(215, 346, '3 Ω'); s.text(455, 346, '3 Ω'); s.text(600, 200, '9 V', a='start'); s.text(546, 180, '+', RED); s.text(546, 216, '−')
