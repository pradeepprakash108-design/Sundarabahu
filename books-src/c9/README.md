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

A new lesson: add `uNN.js`, `uNNd.js`, `uNNw.js`, its labs and voice, then add it to `FULL` and `PART` in `class9.html`.

Test scores: `POST /api/c9/score` (student sign-in only) keeps one line for each student in KV under `c9:<lesson>:<section>:<roll>`.
Only the admin can read or remove them (`/api/admin/c9-scores`, `/api/admin/c9-del`).

Publish: `bash books-src/ship.sh "message"`

## The short films (lessons 1 to 5 and 7 to 25)

Prakash sent one recording of about 3 minutes for each lesson, with captions and text (Class_9_Science_24_Units.zip, 2026-12-28). Each lesson is a film of 3 to 5 parts, with one question after each part and the words to read along.

| File | What it holds |
| --- | --- |
| `books-src/c9/film/words.json` | The words of the voice, one entry for each line. They must match the recording |
| `books-src/c9/film/parts.js` | Title, number of lines and the question of each part |
| `books-src/c9/film/uNN.js` | The drawings: one function for each line. `q.w('word')` grows from 0 to 1 when that word is spoken |
| `books-src/c9/film/build.py` | Writes `public/books/c9/uNN.js` (never edit those files). Needs the free pictures: `npm i @iconify-json/fluent-emoji-flat @iconify-json/healthicons` |
| `books-src/c9/film/voice_srt.py` | Cuts the recording into the parts and finds the start of every sentence: `python3 books-src/c9/film/voice_srt.py /folder/Class_9_Science [u10]` |
| `public/books/c9/kit.js` | Drawing kit for these films and the clock of the words |

Lesson 10: the recording left out half of its first line and spoke the next sentence too early. `FIX` in `voice_srt.py` repairs it; remove those entries when a new recording comes.
Pictures: Fluent Emoji (Microsoft) and Healthicons, both MIT licence.

## Questions and answers of the short-film lessons (`ask/`)

Every topic of the book has at least one quick question and one answer, also the topics that are not in the film.

| File | What it holds |
| --- | --- |
| `books-src/c9/ask/uNN.txt` | The text: goals, key points, quick questions, short answers, long answers, sums, practicals, class plan |
| `books-src/c9/ask/topics.py` | The 402 topics of the book. C = in the film, S = only a little in the film, N = not in the film |
| `books-src/c9/ask/build.py` | Checks the text and writes `public/books/c9/uNNd.js` (never edit those files). The line format is at the top of the file |

Change a question: edit `uNN.txt`, run `python3 books-src/c9/ask/build.py`, then publish.
The topic numbers of a lesson are used by the saved scores. Do not change the order of the `T` line after a class has taken the test.
