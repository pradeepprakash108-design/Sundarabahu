# Story books: how they are made
Not served to users. Only `public/` is served.

- `u01a.py` the lesson, `u01b.py` play with it, `u01c.py` NEET and JEE (Lesson 1, English). `lib.py` is the shared writing kit.
- PDF: `python3 page.py u01a A "Electrostatics" "Check yourself"` (needs Chrome, Playwright and the @fontsource fonts; adjust the paths at the top).
- App data: `python3 export.py u01a u01-en-a.json`, then `python3 crop.py u01-en-a.json`. Put the JSON and PDF in `public/books/`.
- App reader: `reader.js`. After any change run `python3 integ_books.py public/index.html public/student.html`.
- `worker.js` serves `/books/*` to signed-in users only.

## Adding a lesson
1. Write `uNNa.py`, `uNNb.py`, `uNNc.py` and `mNN.json` (concept names, animation numbers, links between the books).
2. `python3 pub.py NN "Title A" "Title B" "Title C"` makes the PDFs, the app data and the entry in `public/books/lessons.json`.
3. Push. `index.html` and `student.html` do not need any change.
`mkfix.py` draws the clear letters I, l, 1, Z (`clear-400/700.woff2`). `python3 all.py [NN ...]` rebuilds lessons.

## Tamil medium
- The Tamil books use the same drawings and formulas as the English ones. Only the words are written again, in `ta/tNN?_*.txt` (`number|text`; `=` keeps the line as it is).
- `python3 tr_get.py uNNa 1` lists every worded line of an English book with its number.
- `python3 ta_make.py NN a` makes `tNNa.py` and compares every number and symbol with the English book. `python3 ta_chk.py tNNa` lists Latin words still left.
- `mNNt.json` holds the concept names. `python3 all.py NNt` builds the PDFs and the app data (`uNN-ta-*`, lesson key `tN` in `lessons.json`).
- Tamil letters: Kavivanar (`ta/font`, SIL Open Font License). To use another font, replace that file and `public/books/fonts/tamil-400.woff2`, then rebuild.
