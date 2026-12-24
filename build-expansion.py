"""Build metadata-only collection from FMA CC BY 4.0 and Wikidata CC0.
Usage: python build-expansion.py fma_metadata.zip wikidata.json curated.json
Reads tracks.csv and genres.csv only from the archive. No audio, lyrics or prose.
"""
import csv, io, json, zipfile, sys, re, unicodedata, ast
from collections import Counter
from pathlib import Path

def key(t,a):
    def norm(x):
        return ''.join(c for c in unicodedata.normalize('NFKD',x).lower() if c.isalnum())
    return norm(t)+'|'+norm(a)
def clean(x):
    return ' '.join(str(x or '').split())[:300]
def valid(x):
    return bool(x and x.lower() not in {'unknown','untitled','[unknown]','[untitled]','n/a','none','various artists'} and not re.fullmatch(r'Q\d+',x))
def year(x):
    return int(x[:4]) if re.match(r'^(18|19|20)\d{2}',x or '') else 0

archive,wiki,curated=sys.argv[1:4]
seen={key(r['title'],r['artist']) for r in json.load(open(curated))}
rows=[]
def add(t,a,g,y,s,i):
    t,a=clean(t),clean(a); k=key(t,a)
    if not valid(t) or not valid(a) or k in seen or not all(k.split('|')):return
    seen.add(k);rows.append([t,a,clean(g),y,s,str(i)])
# Prioritize mainstream titles where sources overlap.
for b in json.load(open(wiki))['results']['bindings']:
    add(b['songLabel']['value'],b['artistLabel']['value'],'',0,'W',b['song']['value'].rsplit('/',1)[-1])
with zipfile.ZipFile(archive) as z:
    with z.open('fma_metadata/genres.csv') as f:
        genres={int(r['genre_id']):r['title'] for r in csv.DictReader(io.TextIOWrapper(f,encoding='utf-8'))}
    with z.open('fma_metadata/tracks.csv') as f:
        r=csv.reader(io.TextIOWrapper(f,encoding='utf-8')); ix={p:i for i,p in enumerate(zip(next(r),next(r)))};next(r)
        for row in r:
            def get(group,field):return row[ix[group,field]]
            tags=[get('track','genre_top')]
            try:tags.extend(genres.get(i,'') for i in ast.literal_eval(get('track','genres_all')))
            except (ValueError,SyntaxError):pass
            g=' / '.join(dict.fromkeys(x for x in tags if x))
            y=year(get('album','date_released')) # Album release year, not composition date.
            add(get('track','title'),get('artist','name'),g,y,'F',row[0])
assert len(rows)>=100000, f'Phase 2 minimum not met: {len(rows)}'
counts=Counter(r[4] for r in rows)
data={'version':1,'count':len(rows),'sources':dict(counts),'rows':rows}
Path('expanded-catalog.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
print('Validated catalog records:',len(rows),dict(counts))
