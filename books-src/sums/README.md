# Sums step by step, and the questions asked more than 6 times (printed PDF files)

The app does not use these files yet: the look of the sums waits for approval.

- `sums.dat`: 97 sums, one step in each row; at most 5 rows in a column, the rest in the column at the right (`/`), a new block (`//`). `mcq.dat`: the 1 mark questions.
- `sums.py`: reads the files and checks the number of rows and the arithmetic (`python3 sums.py`).
- `dump.py`: takes the questions out of the app (needs a local test copy of the app); `cnt.py`: counts every exam paper once (five papers have two names in the data).
- `mk1.py [en|ta]`: PDF of the sums (`sheet.css`, `sheet.js`). `mk2.py [en|ta]`: PDF of the repeated questions (`card.css`, `card.js`, and the answers of the revision notes).
- The scripts work in the folder `/tmp/q2`: copy this folder there. `mk2.py` also needs `/tmp/q2/book` with the diagrams of the textbook (see `rev_book_figures.py`; they are not in this repo).
