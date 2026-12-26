# Class 9 Science (page: /class9, English only)

| File | What it holds |
| --- | --- |
| `public/class9.html` | The page: list of 25 lessons, six tabs, practice, test, class plan, report |
| `public/books/c9/film.js` | Drawing kit and film player (stage 1600 x 900) |
| `public/books/c9/labs.js` | Experiments. `C9.labs.u06 = [...]` |
| `public/books/c9/u06.js` | Film of lesson 6: parts, sentences, drawings, one question for each part |
| `public/books/c9/u06d.js` | Questions, short answers, sums, class plan |
| `public/books/c9/u06w.js` | Long answers, played by `public/books/five/player.js` |
| `public/books/c9/voice/` | One sound file for each part, and the start time of every sentence |
| `books-src/c9/voice_rec.py` | Puts a teacher's own recordings into the film (one file for each part, 2 seconds between lines). Used for lesson 6 |
| `books-src/c9/voice.py` | Makes the voice on a computer: an Indian woman's voice in Indian English (AI4Bharat Indic-TTS, MIT licence). Run again after a sentence changes |

A new lesson: add `uNN.js`, `uNNd.js`, `uNNw.js`, its labs and voice, then add it to `OPEN` and `PART` in `class9.html`.

Test scores: `POST /api/c9/score` (student sign-in only) keeps one line for each student in KV under `c9:<lesson>:<section>:<roll>`.
Only the admin can read or remove them (`/api/admin/c9-scores`, `/api/admin/c9-del`).

Publish: `bash books-src/ship.sh "message"`
