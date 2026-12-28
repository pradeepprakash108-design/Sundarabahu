"""python3 put.py [folder of make.py]     puts the figures into the app: pictures to public/books/img, names into ZIMG, figure into each question"""
import sys, os, io, json, hashlib, re
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, '..', '..'); D = sys.argv[1] if len(sys.argv) > 1 else '/tmp/figs'
sys.path.insert(0, H); from draw import F
def put(k, L):
    f = f'{D}/{k}-{L}.png'
    if not os.path.exists(f): f = f'{D}/{k}-en.png'
    b = io.BytesIO(); Image.open(f).quantize(96, dither=Image.Dither.NONE).convert('RGB').save(b, 'WEBP', lossless=True, quality=50, method=3)
    h = hashlib.sha1(b.getvalue()).hexdigest()[:12]; open(f'{R}/public/books/img/{h}.webp', 'wb').write(b.getvalue()); return h
pic = {k: {L: put(k, L) for L in ('en', 'ta')} for k in F}
ser = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c').replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')
old = set()
for fn in ('index-main.js', 'student-main.js'):
    p = f'{R}/app-src/{fn}'; L = open(p, encoding='utf8').read().split('\n')
    i = next(n for n, x in enumerate(L) if x.startswith('var ZB=')); j = next(n for n, x in enumerate(L) if x.startswith('var ZIMG=sbImgs('))
    Z = json.loads(L[i][7:-1]); assert ser(Z) == L[i][7:-1]; I = json.loads(L[j][len('var ZIMG=sbImgs('):-2])
    for z in Z:
        if z['i'] not in pic: continue
        k = z['i']
        for d in z['dg']: old.update(v for v in d['f'].values())
        n = {'id': 'F' + k, 'fig': None, 'f': {L2: pic[k][L2][:10] for L2 in ('en', 'ta')}, 'q': 1}
        for L2 in ('en', 'ta'): I[pic[k][L2][:10]] = pic[k][L2]
        z['dg'] = [n]
        z['q']['en'] = z['q']['en'].replace(' (Your teacher will draw the figure.)', ''); z['q']['ta'] = z['q']['ta'].replace(' (படத்தை ஆசிரியர் வரைவார்.)', '')
    used = {v for z in Z for d in z['dg'] for v in d['f'].values()}
    gone = [k for k in I if k not in used]; files = [I.pop(k) for k in gone]
    L[i] = 'var ZB=' + ser(Z) + ';'; L[j] = 'var ZIMG=sbImgs(' + ser(I) + ');'; open(p, 'w', encoding='utf8').write('\n'.join(L))
print(len(pic), 'figures;', 'no longer used:', files)
