# Story books: how they are made
Not served to users. Only `public/` is served.

- `u01a.py` the lesson, `u01b.py` play with it, `u01c.py` NEET and JEE (Lesson 1, English). `lib.py` is the shared writing kit.
- PDF: `python3 page.py u01a A "Electrostatics" "Check yourself"` (needs Chrome and Playwright; the fonts are those of the app).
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
- Tamil letters: Ila Sundaram 10, chosen on 2026-12-28 (SIL Open Font License; the app carries a smaller version with the name "Sundarabahu Tamil Hand"). `python3 books-src/tamil_font.py FONT.ttf` makes `public/books/fonts/tamil-hand.woff2`. Browsers keep a font for 7 days: for another font use another file name in the pages, `reader.js`, `player.js` and `hndFaces`. Then build the Tamil story-book PDF and the Tamil 5-mark videos again.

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
- **Many questions at once (ElevenCreative connector, flow "Sundarabahu 5-mark voice"):**
  1. `python3 books-src/five_pack.py FOLDER u03-q1,u03-q2 u03-q3,u03-q4` joins the steps of several questions to one text for each language, `[long pause]` between steps (about 5,000 letters is good; below 2,000 letters the connector does not take it from a file).
  2. Put the texts in a text list node (not more than 64 KB in one call), then a speech node (`eleven_v4`, the voice) connected from the list, ask for the price first (`estimate_only`), then run it with one take. **Run one node at a time, and 3 texts at a time is best:** the plan makes 3 clips at once, and with 20 waiting some gave up (not charged) and had to be run again.
  3. Save the run status to a file; `python3 books-src/five_links.py FOLDER status.txt` lists the clips. They are fetched and saved as one file in the owner's Chrome; `python3 books-src/five_unpack.py FILE FOLDER` puts each clip beside its text.
  4. `python3 books-src/five_find.py FOLDER` listens to the whole clips (free speech recogniser, about 1 minute for 4 minutes of voice), finds where each step begins, cuts, and prints the words the voice **left out**. This is needed: the voice jumped over a sentence in about 1 of 15 steps in Tamil, mostly where two places in a text begin with the same words. (`five_cut.py` + `five_hear.py` are the older way, by the length of the pauses.)
  5. In English the recogniser sometimes writes in another script and then lists steps that are complete. Check with `five_free.py` first; `five_check.py` shows steps that are too long (a sentence twice) or too short.
  6. `python3 books-src/five_small.py FOLDER` finds skips of one or two words. One of them changed the meaning ("does not" was missing), so do not leave this out.
  7. `python3 books-src/five_patch.py FOLDER make` writes only the missing sentences; make them, then `five_patch.py FOLDER join` puts them in. This needs few credits. Then `five_voice.py` for each question.
- Price with the half-price offer of the connector: about 0.48 credits a letter. Lesson files marked `"made": true` hold the exact words that were spoken; do not write them again.
- `node books-src/five_index.js` marks the question as having a voice (`"v":"…"`, a mark that changes when the clips change); the player then shows 🔊 in the question list and the Voice button, and speaks by itself. On a slow computer the button says "Getting the voice…", the drawing begins, and the step starts again with the voice when the clip arrives.
- The voice is on in both apps (approved 2026-12-25). `FM.mount(h,{voice:false})` would turn it off.

### The ruled page
- The answer side uses the handwriting of the story books (Kalam, Ila Sundaram, Mynerve) on a ruled page. Signs these fonts do not have (→ ⇒ ∝ ∫ ₂ ...) are drawn by `python3 books-src/pen_font.py` (`public/books/fonts/pen-400.woff2`).
- `snap()` in player.js gives every sentence and equation a whole number of ruled lines, and writes an equation smaller when it is too long for a phone.

## 5-mark animations as videos (Download button)
- `python3 books-src/five_film.py FOLDER u03` makes MP4 videos (1280 x 720, English and Tamil, with the voice when there is one) of a lesson; also `all`, `missing`, `u03-q2`, `u03-q2-ta`. Two at a time: `PART=0/2` and `PART=1/2`.
- `python3 books-src/five_videos.py FOLDER` puts them into `public/books/five/video/` and writes their sizes into `index.json`. Then publish with `ship.sh`.
- **When an answer, a figure or a voice clip changes, make its two videos again.**

## Formulas, PowerPoint files and the handwritten lesson plan
- `app-src/fm.js` reads a formula from plain text (`V = kq/r`, `10⁻¹⁹`, `K_max`, `√(L/C)`) and writes it with sub/superscripts, stacked fractions, roots and tall brackets. `SBM.walk(element)` does it on a page; `KT.makeDeck` / `KT.buildDeck` do it in the PowerPoint files (each formula is real text and lines on the slide, so it can be edited).
- `KT.log([])` collects the slides whose text does not fit. After a change of the slides, make every deck once and look at this list.
- `app-src/pptx.js` (PptxGenJS 4.0.1) has one repaired line: a paragraph of several runs gets its `<a:pPr>` only once.
- The lesson plan and the weekly plan stand on a ruled page, class `.sbhw` (CSS in `<style id="hndcss">` of both pages). `hndSnap` gives every block a whole number of ruled lines. New blocks need `margin: 0` or `var(--L)`.
- Fonts of the ruled page: Kalam (English), `public/books/fonts/tamil-hand.woff2` (Tamil). The same Tamil file is used by the Tamil story books and the 5-mark animations, so changing this one file changes all of them.
- No "textbook", volume, page or State Board wording on screen or in the files that are downloaded. "Book-back" stays as the name of that group of questions.

## Figures of the exam questions
- `books-src/figs/` draws them: `lib.py` is the drawing kit (resistor, cell, diode, gate, plates …), `draw.py` has one small function for each question number, `make.py [folder]` makes the pictures (English and Tamil; one picture if there are no words) and tells when a label is cut or hits another, `put.py [folder]` puts them into the app (`ZIMG` and `dg` of the question in both main scripts).
- `dg` with `"q":1` is a figure of the question itself; it is printed in the PDF and Word papers too (`exQF`). The other `dg` pictures belong to the answer and are only on the screen.
- A Word file with figures is one MHTML file (`wordPics`), because Word shows only pictures that are packed inside.

## Revision notes (the question bank by marks and groups)
- Teach > Revision notes, in the teacher app and in the student app. English medium and Tamil medium are kept apart: each has its own pages and its own PDF.
- 261 questions in 37 groups: 2 marks r01-r09, 3 marks r10-r20, 5 marks r21-r37. The groups and their questions are listed in `books-src/rev_index.js` in the order of the question bank. A group can take questions of other files: `r10-q6`, or a 5-mark animation `u02-q6`. A topic that comes twice in the bank is written once and shown in both places.
- New questions: `public/books/rev/rNN.js` (r04, r11 and r22-r37 have no file of their own; the three new 5-mark answers are in `r21.js`). `kit.js` has the short way of writing (`RK.q`, `#D` Definition, `#F` Formula ..., `- ` one point of a list) and drawing helpers (circuit, wave, lens, tiles for uses ...).
- It uses the player of the 5-mark animations (`mix:true`: questions with `u` take their script, voice and video from `books/five`). Two columns: `h:[[left,right],[இடது,வலது]]` and lines `& left || right | இடது || வலது`.
- After a change: `python3 books-src/rev_pdf.py r16` (or `all`), then `node books-src/rev_index.js`, then `ship.sh`. The PDF maker puts the earlier pictures above the last one, and makes a long answer a little smaller so that it stays on one page.
- For a black and white printer (not in the app): one PDF of all the answers for each medium. 2 marks and 3 marks are only questions and answers; 5 marks have the diagrams of the book. First `python3 books-src/rev_book_figures.py FOLDER BOOKS` (cuts the diagrams out of the four book files), then `python3 books-src/rev_book_bw.py FOLDER`; the PDFs are in `FOLDER/out`. The cut diagrams and these PDFs stay out of this repo, because it is public.
- `#rvcss` and `#rvjs` are the same in `index.html` and `student.html`: change both.

## Toppers material (Exam practice)
- `app-src/top.js` writes the questions, options and answers in handwriting with real equations: `SBT.html` (screen), `SBT.body` (PDF), `SBT.docx` (Word file with Word's own equations). It uses `SBM.parse` of `fm.js`. Styles: `.tk...` in `#hndcss` of both pages.
- In the main scripts: `topCard`, `topLines`, `topSecs`, `topPdf`, `topWord`. Practice and Question bank still use the older `exMcqCard`, `exQaCard`.
- How to type a formula in the question data: `X_{L}`, `T_{½}`, `v_{max}²`, `R₀A^(1/3)`, `√(LC)`, `(p cosθ)/(4πε₀r²)`, `(|Q|)/e`. A step ends with a full stop or a semicolon.
