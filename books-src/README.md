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
