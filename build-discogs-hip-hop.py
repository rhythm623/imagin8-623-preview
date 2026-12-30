"""Build a title/artist index from the public Discogs releases XML export."""
import argparse
import gzip
import json
import re
import sys
import unicodedata
from collections import defaultdict
from pathlib import Path
from xml.etree.ElementTree import fromstring


def normalize(value):
    return "".join(
        char for char in unicodedata.normalize("NFKD", value).lower()
        if unicodedata.category(char)[0] in "LN"
    )


def prefix(value):
    return "-".join(f"{ord(char):x}" for char in value[:3])


def artist_credit(node):
    parts = []
    for credit in node.findall("./artists/artist"):
        name = re.sub(r"\s*\(\d+\)$", "", (credit.findtext("name") or "").strip())
        if not name or normalize(name) in {"various", "variousartists", "unknownartist", "anonymous", "noartist"}:
            continue
        join = (credit.findtext("join") or "").strip()
        parts.append((name, join))
    if not parts:
        return ""
    credit = parts[0][0]
    for (_, join), (name, _) in zip(parts, parts[1:]):
        credit += f" {join or '&'} {name}"
    return credit


def tracks_from_releases(stream):
    # The snapshot uses a single releases root and literal release delimiters.
    # Split bounded chunks and parse only the releases carrying the genre tag.
    delimiter = b"</release>"
    buffer = stream.read(1024 * 1024)
    if b"<releases>" not in buffer[:1024]:
        raise ValueError("Expected Discogs releases XML")
    while buffer:
        parts = buffer.split(delimiter)
        buffer = parts.pop()
        for part in parts:
            if b"<genre>Hip Hop</genre>" not in part:
                continue
            start = part.find(b"<release ")
            if start < 0:
                raise ValueError("Malformed Discogs release boundary")
            release = fromstring(part[start:] + delimiter)
            if release.get("status", "accepted").lower() != "accepted":
                continue
            release_id = int(release.attrib["id"])
            artist = artist_credit(release)
            date = release.findtext("released") or ""
            year = int(date[:4]) if re.match(r"^\d{4}", date) else 0
            for track in release.findall("./tracklist/track"):
                title = " ".join((track.findtext("title") or "").split())
                credit = artist_credit(track) or artist
                if track.findtext("position") and title and credit:
                    yield [title, credit, release_id, year]
        chunk = stream.read(1024 * 1024)
        if not chunk:
            if buffer.strip() != b"</releases>":
                raise ValueError("Discogs export ended before the root closed")
            return
        buffer += chunk


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("existing_catalog", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--snapshot", required=True)
    parser.add_argument("--min-new", type=int, default=8_111)
    args = parser.parse_args()

    old = json.loads(args.existing_catalog.read_text(encoding="utf-8"))["rows"]
    genre = re.compile(r"hip.hop|\brap\b", re.IGNORECASE)
    previous = {
        (normalize(title), normalize(artist))
        for title, artist, styles, *_ in old if genre.search(styles)
    }
    assert len(previous) == 8_111
    seen = set(previous)
    overlap = set()
    shards = defaultdict(list)
    rows_read = 0
    new = 0
    for row in tracks_from_releases(sys.stdin.buffer):
        rows_read += 1
        title, artist, *_ = row
        key = normalize(title), normalize(artist)
        if not all(key):
            continue
        if key in previous:
            overlap.add(key)
        if key in seen:
            continue
        seen.add(key)
        new += 1
        for route in {prefix(part) for part in key}:
            shards[route].append(row)
        if new % 100_000 == 0:
            print(f"Indexed {new:,} additional title/artist pairs so far", file=sys.stderr, flush=True)

    if new < args.min_new:
        raise SystemExit(f"Only {new:,} additional tracks. No catalog written.")
    args.output.mkdir()
    for route, rows in shards.items():
        with gzip.open(args.output / (route + ".json.gz"), "wt", encoding="utf-8", compresslevel=5) as shard:
            json.dump(rows, shard, ensure_ascii=False, separators=(",", ":"))
    manifest = {
        "version": 1, "snapshot": args.snapshot, "discogsTracks": new + len(overlap),
        "existingHipHop": len(previous), "overlap": len(overlap), "additional": new,
        "total": len(seen), "sourceRows": rows_read, "shards": sorted(shards),
    }
    (args.output / "manifest.json").write_text(
        json.dumps(manifest, separators=(",", ":")), encoding="utf-8"
    )
    print(json.dumps({k: v for k, v in manifest.items() if k != "shards"}), flush=True)


if __name__ == "__main__":
    main()
