#!/bin/bash
# bash books-src/ship.sh "message" [paths...]  -> pack, check, commit, push, wait for the Cloudflare build
cd "$(dirname "$0")/.." && python3 books-src/app_build.py || exit 1
for f in worker.js public/books/c9/*.js public/books/c9/voice/*.js public/books/five/player.js; do node --check $f || exit 1; done
m="$1"; shift; if [ $# -gt 0 ]; then git add -A "$@"; else git add -A worker.js app-src books-src public .gitignore; fi
git commit -qm "$m" && git push -q origin main 2>&1 | grep -v "moved\|new location\|github.com" ; git log --oneline -1
for i in $(seq 1 24); do r=$(gh api repos/pradeepprakash108-design/Sundarabahu/commits/$(git rev-parse HEAD)/check-runs --jq '.check_runs[]|.name+" "+.status+" "+(.conclusion//"")' 2>&1); echo "$r" | grep -q completed && break; sleep 15; done; echo "$r"
