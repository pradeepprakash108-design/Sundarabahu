# Story books: how they are made
Not served to users. Only `public/` is served.

- `bookA.py` the lesson, `bookB.py` play with it, `bookC.py` NEET and JEE (Lesson 1, English). `lib.py` is the shared writing kit.
- PDF: `python3 page.py bookA A "Electrostatics" "Check yourself"` (needs Chrome, Playwright and the @fontsource fonts; adjust the paths at the top).
- App data: `python3 export.py bookA u01-en-a.json`, then `python3 crop.py u01-en-a.json`. Put the JSON and PDF in `public/books/`.
- App reader: `reader.js`. After any change run `python3 integ_books.py public/index.html public/student.html`.
- `worker.js` serves `/books/*` to signed-in users only.

## Adding a lesson
1. Write `uNNa.py`, `uNNb.py`, `uNNc.py` and `mNN.json` (concept names, animation numbers, links between the books).
2. `python3 pub.py NN "Title A" "Title B" "Title C"` makes the PDFs, the app data and the entry in `public/books/lessons.json`.
3. Push. `index.html` and `student.html` do not need any change.
