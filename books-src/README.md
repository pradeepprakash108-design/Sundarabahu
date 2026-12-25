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

## 5-mark animations
All long-answer questions of Lessons 1 to 11 are done (English and Tamil), shown in the teacher app (Teach) and the student app (Learn).
- Player (one for all questions): `public/books/five/player.js`. One file per lesson, `public/books/five/uNN.js`; the list is `public/books/five/index.json`.
- **Edit the parts, not the joined file:** `books-src/five/uNN-1.js`, `uNN-2.js`, ... Then `bash books-src/five_join.sh NN` joins them, checks the code and rebuilds the list.
- A question: `FM.q('u01-q4',{t:[en,ta],q:[en,ta],c:{symbol:colour},s:String.raw`script`,d:function(d,f){figure}})`.
- Script lines: `# heading | தலைப்பு` (starts a step), `~ tip | tip` (line under the figure), `= equation #number`, `! boxed result`, `+2` wait, anything else `sentence | வாக்கியம்`.
- Maths: `_ ^ ⟨a¦b⟩ √{} \v{E} arrow, \h{r} hat, \o{A} bar on top, \n{238}{92} in front of a nuclide, ∫\I{lo}{hi} \p{} \b{} ~{struck out} "word|சொல்"`; `$..$` inside sentences; `**bold**`.
- Timing is automatic; in the figure `d.a(2,1)` means "from line 1 of step 2". The drawing tools are listed in player.js. `d.hd(x,y,deg)` uses screen degrees (90 = down), `d.arc` uses maths degrees.
- Follow the book's own answer, order, symbols and Tamil terms. No page numbers or source text on screen.
- `python3 books-src/five_page.py u02-q6 out.html` makes one page that opens anywhere.
- `bash books-src/five_ship.sh "message"` publishes (list, check, commit, push, waits for the build).

### Voice
- ElevenLabs voices: **Sudhavalli** for Tamil, **Sudhavalli English** for English. One clip for each step and language.
- `python3 books-src/five_say.py 02 q1,q3` writes the spoken text from the lesson file, equations in words. Better words for one line: `books-src/five/voice/say.json`. A file with `"hand": true` is never overwritten.
- What she says: `books-src/five/voice/<id>.json`. `{4.2}` means "this phrase belongs at 4.2 s of the step's drawing"; take the `{..}` out before pasting into ElevenLabs.
- Save the clips as `en1.mp3 … ta7.mp3` in one folder, then `python3 books-src/five_voice.py u02-q6 FOLDER -v`. It evens the loudness, makes small MP3 files in `public/books/five/voice/` and writes the time table `voice/uNN.json`, so the drawing follows the voice.
- `node books-src/five_index.js` marks the question as having a voice (`"v":"…"`, a mark that changes when the clips change); the player then shows 🔊 in the question list and the Voice button, and speaks by itself. On a slow computer the button says "Getting the voice…", the drawing begins, and the step starts again with the voice when the clip arrives.
- The voice is on in both apps (approved 2026-12-25). `FM.mount(h,{voice:false})` would turn it off.

### The ruled page
- The answer side uses the handwriting of the story books (Kalam, Kavivanar, Mynerve) on a ruled page. Signs these fonts do not have (→ ⇒ ∝ ∫ ₂ ...) are drawn by `python3 books-src/pen_font.py` (`public/books/fonts/pen-400.woff2`).
- `snap()` in player.js gives every sentence and equation a whole number of ruled lines, and writes an equation smaller when it is too long for a phone.
