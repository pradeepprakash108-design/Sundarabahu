#!/bin/bash
# bash books-src/five_ship.sh "message"  -> list, commit, push, wait for the Cloudflare build
cd "$(dirname "$0")/.." && node books-src/five_index.js && for f in public/books/five/*.js; do node --check $f || exit 1; done
git add -A public/books/five public/books/fonts books-src public/index.html public/student.html worker.js && git commit -qm "$1" && git push -q origin main 2>&1 | grep -v "moved\|new location\|github.com" ; git log --oneline -1
for i in $(seq 1 16); do r=$(gh api repos/pradeepprakash108-design/Sundarabahu/commits/$(git rev-parse HEAD)/check-runs --jq '.check_runs[]|.name+" "+.status+" "+(.conclusion//"")' 2>&1); echo "$r" | grep -q completed && break; sleep 15; done; echo "$r"
