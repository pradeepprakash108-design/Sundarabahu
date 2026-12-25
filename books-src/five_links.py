"""Short list of the clips in a saved creative_get_flow_run_status answer, for downloading them by name in the browser.
python3 books-src/five_links.py FOLDER[,FOLDER] result.txt   -> first line: a page to open; then the script to run on that page"""
import sys,json,os,re
T={}
for F in sys.argv[1].split(','):
    for n in json.load(open(os.path.join(F,'pack.json'))):T[open(os.path.join(F,n+'.txt'),encoding='utf8').read().strip()]=n
D=json.load(open(sys.argv[2],encoding='utf8'));L=[];pre=None;done=set(sys.argv[3].split(',')) if len(sys.argv)>3 else set()
for m in D['media']:
    n=T.get(m['prompt'].strip());u=m['url'];z=re.match(r'(https://elevenlabsusercontent\.com/database/workspace/\w+/content_generation/)([\w-]+)/([\w-]+)/content\.mp3\?Expires=(\d+)&KeyName=([\w-]+)&Signature=(.+)$',u)
    if not n or not z:print('??',n,u[:80]);continue
    if n in done:continue
    pre=z.group(1);L.append([n,z.group(2),z.group(3),z.group(4),z.group(6)])
print(D['status_counts'],len(L));print(D['media'][0]['url'])
ex=sorted({x[3] for x in L});print("const b='%s',k='%s';"%(pre,z.group(5)),json.dumps([x[:3]+[x[4]]+([x[3]] if len(ex)>1 else []) for x in L],separators=(',',':')),'expires',ex)
