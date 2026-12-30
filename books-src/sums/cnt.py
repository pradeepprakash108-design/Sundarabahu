import json,re
M={'Public exam June 2024 handwritten':'Jun 2024','Public exam June 2023 handwritten':'Jun 2023','Public exam July 2022 handwritten':'Jul 2022','Quarterly 2024 (Kanchipuram)':'Quarterly 2024','Half-yearly 2024 (Kanchipuram)':'Half-yearly 2024'}
def papers(q):return sorted({M.get(r,r) for r in q.get('refs')or[]})
def load(l='en',k='all'):return json.load(open('/tmp/q2/%s-%s.json'%(k,l)))
