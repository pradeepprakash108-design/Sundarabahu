#!/bin/bash
# joins books-src/five/uNN-1.js, uNN-2.js ... into public/books/five/uNN.js
cd "$(dirname "$0")/.." && cat $(ls books-src/five/u$1-*.js | sort -V) > public/books/five/u$1.js && node --check public/books/five/u$1.js && node books-src/five_index.js
