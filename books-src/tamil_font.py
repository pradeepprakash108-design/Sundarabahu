#!/usr/bin/env python3
# Makes the Tamil handwriting file of the app from "Ila Sundaram 10" (SIL Open Font License, reserved name "Uni Ila.Sundaram").
# The small file is a changed version, so it carries another name. Usage: python3 books-src/tamil_font.py "Uni Ila.Sundaram-10.ttf"
import sys, os
from fontTools.ttLib import TTFont
from fontTools import subset
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NAME = 'Sundarabahu Tamil Hand'
f = TTFont(sys.argv[1])
o = subset.Options(); o.layout_features = ['*']; o.hinting = False; o.name_IDs = ['*']; o.notdef_outline = True; o.glyph_names = False
s = subset.Subsetter(o); s.populate(unicodes=list(range(0xB80, 0xC00)) + [0x20, 0xA0, 0x200C, 0x200D, 0x25CC]); s.subset(f)
n = f['name']; cr = n.getDebugName(0) or ''
n.names = []
for i, t in ((0, cr), (1, NAME), (2, 'Regular'), (3, NAME + ' 1.0'), (4, NAME), (5, 'Version 1.0'), (6, NAME.replace(' ', '')),
             (13, 'Licensed under the SIL Open Font License, Version 1.1'), (14, 'https://scripts.sil.org/OFL')):
    n.setName(t, i, 3, 1, 0x409)
f['OS/2'].fsType = 0
f.flavor = 'woff2'
for p in ('public/books/fonts/tamil-hand.woff2',):
    f.save(os.path.join(R, p)); print(p, os.path.getsize(os.path.join(R, p)))
