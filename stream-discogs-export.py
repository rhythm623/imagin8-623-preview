"""Stream contiguous byte ranges from the official public Discogs data export."""
import argparse
import sys
from urllib.request import Request, urlopen


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url")
    parser.add_argument("size", type=int)
    parser.add_argument("--chunk-size", type=int, default=64 * 1024 * 1024)
    args = parser.parse_args()

    for lo in range(0, args.size, args.chunk_size):
        hi = min(lo + args.chunk_size, args.size) - 1
        request = Request(args.url, headers={"Range": f"bytes={lo}-{hi}"})
        with urlopen(request, timeout=90) as response:
            expected = f"bytes {lo}-{hi}/{args.size}"
            if response.status != 206 or response.headers.get("Content-Range") != expected:
                raise ValueError(f"Unexpected Discogs range response for {lo}-{hi}")
            data = response.read(hi - lo + 1)
            if len(data) != hi - lo + 1:
                raise ValueError(f"Incomplete Discogs range for {lo}-{hi}")
            sys.stdout.buffer.write(data)
            sys.stdout.buffer.flush()
        if (lo // args.chunk_size) % 8 == 0:
            print(f"Read {hi+1:,} of {args.size:,} export bytes", file=sys.stderr, flush=True)


if __name__ == "__main__":
    main()
