import json,subprocess,sys
T=json.load(open('titles.json'))
for n in (sys.argv[1:] or T):
    r=subprocess.run(['python3','pub.py',n]+T[n],capture_output=True,text=True)
    o=[l for l in r.stdout.split('\n') if 'pages' in l or 'WIDE' in l or 'sections' in l]
    print(n,' | '.join(o),r.stderr[-400:] if r.returncode else '',flush=True)
