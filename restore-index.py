"""Restore the two compressed search routes from a verified track export."""
import gzip
import json
import lzma
import re
import sys
from collections import defaultdict
from pathlib import Path

from importlib import import_module

builder = import_module('build-discogs-hip-hop')
source = Path(sys.argv[1])
output = Path(sys.argv[2])
base = json.loads(Path('expanded-catalog.json').read_text())['rows']
genre = re.compile(r'hip.hop|\brap\b', re.I)
seen = {(builder.normalize(t), builder.normalize(a)) for t,a,g,*_ in base if genre.search(g)}
baseline = len(seen)
shards = defaultdict(list)
with lzma.open(source, 'rt', encoding='utf-8') as file:
    manifest = json.loads(next(file))
    for line in file:
        row = json.loads(line)
        title, artist, release, year = row
        key = builder.normalize(title), builder.normalize(artist)
        assert all(key) and key not in seen and type(release) is int and release > 0 and type(year) is int
        seen.add(key)
        for route in {builder.prefix(part) for part in key}:
            shards[route].append(row)
assert baseline == manifest['existingHipHop']
assert len(seen) == manifest['total'] == baseline + manifest['additional']
assert set(shards) == set(manifest['shards'])
output.mkdir()
for route, rows in shards.items():
    with gzip.open(output / (route + '.json.gz'), 'wt', encoding='utf-8', compresslevel=5) as shard:
        json.dump(rows, shard, ensure_ascii=False, separators=(',', ':'))
(output / 'manifest.json').write_text(json.dumps(manifest, separators=(',', ':')), encoding='utf-8')
print('Verified combined distinct Hip Hop index records:', len(seen))
