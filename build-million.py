"""Build the static search index from the CC0 canonical MusicBrainz CSV."""
import argparse
import csv
import gzip
import json
import re
import sys
import unicodedata
from collections import defaultdict
from pathlib import Path

TARGET = 10_000_000
MBID = re.compile(r"[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}")
PLACEHOLDERS = {"unknown", "untitled", "variousartists", "na", "none"}


def normalized(value):
    return "".join(
        char for char in unicodedata.normalize("NFKD", value).lower()
        if unicodedata.category(char)[0] in "LN"
    )


def bucket(value):
    return "-".join(f"{ord(char):x}" for char in value[:3])


def write(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("curated", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--target", type=int, default=TARGET)
    args = parser.parse_args()

    previous = json.loads(Path("expanded-catalog.json").read_text(encoding="utf-8"))["rows"]
    curated = json.loads(args.curated.read_text(encoding="utf-8"))
    pairs = {(normalized(row[0]), normalized(row[1])) for row in previous}
    pairs.update((normalized(row["title"]), normalized(row["artist"])) for row in curated)
    baseline = len(pairs)
    if args.target <= baseline:
        parser.error("target must exceed the existing catalog size")

    shards = defaultdict(list)
    for raw in csv.DictReader(sys.stdin):
        title = " ".join(raw["recording_name"].split())
        artist = " ".join(raw["artist_credit_name"].split())
        mbid = raw["recording_mbid"].lower()
        pair = normalized(title), normalized(artist)
        if any(not part or part in PLACEHOLDERS for part in pair):
            continue
        if pair in pairs or not MBID.fullmatch(mbid):
            continue
        pairs.add(pair)
        row = [title, artist, mbid]
        for prefix in {bucket(part) for part in pair}:
            shards[prefix].append(row)
        if len(pairs) == args.target:
            break
        if len(pairs) % 100_000 == 0:
            print(f"Indexed {len(pairs):,} unique title/artist pairs", file=sys.stderr, flush=True)

    if len(pairs) != args.target:
        raise SystemExit(f"Only {len(pairs):,} unique pairs found. No index written.")

    args.output.mkdir()
    for prefix, rows in shards.items():
        with gzip.open(args.output / f"{prefix}.json.gz", "wt", encoding="utf-8", compresslevel=5) as shard:
            json.dump(rows, shard, ensure_ascii=False, separators=(",", ":"))
    write(args.output / "manifest.json", {
        "version": 1,
        "total": len(pairs),
        "musicBrainz": len(pairs) - baseline,
        "baseline": baseline,
        "shards": sorted(shards),
    })
    print(f"Validated {len(pairs):,} total pairs ({len(pairs)-baseline:,} new) in {len(shards):,} shards.")


if __name__ == "__main__":
    main()
