"""Find relevant writing examples without loading the entire bibliography."""
import argparse
import csv
from itertools import zip_longest
from pathlib import Path
import re
import sys
import unicodedata

INDEX = Path(__file__).resolve().parents[1] / "references" / "papers.tsv"


def clean(text):
    text = unicodedata.normalize("NFKD", text).casefold()
    return " ".join(re.findall(r"[a-z0-9]+", text))


def examples(rows, terms, venues, full):
    # Start with the supplied teaching selection. Interleave the outlets that match
    # the query so file order alone cannot bury the other disciplines.
    groups = {}
    for row in rows:
        if not full and row["core"] != "yes":
            continue
        if venues and row["venue"] not in venues:
            continue
        haystack = clean(" ".join(row[key] for key in
                                   ("id", "title", "venue", "first_author", "observation", "locator")))
        if all(term in haystack for term in terms):
            groups.setdefault(row["venue"], []).append(row)
    return [r for part in zip_longest(*groups.values()) for r in part if r]


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    with INDEX.open(encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f, delimiter="\t"))
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("terms", nargs="*", help="English search terms or a paper ID. All terms must match.")
    parser.add_argument("--venue", action="append", choices=sorted({r["venue"] for r in rows}))
    parser.add_argument("--all", dest="full", action="store_true", help="Search the full collection.")
    parser.add_argument("--limit", type=int, default=8)
    args = parser.parse_args()
    if args.limit < 1:
        parser.error("--limit must be positive")
    terms = [clean(t) for t in args.terms]
    if any(not t for t in terms):
        parser.error("Use an English keyword, venue name or ID.")
    full = args.full or any(re.fullmatch(r"e\d{3}", t) for t in terms)
    found = examples(rows, terms, args.venue, full)
    if not found:
        print("No match. Try fewer terms or --all.")
    for r in found[:args.limit]:
        print(f"{r['id']} | {r['venue']} {r['year']} | {r['title']}")
        print(f"  {r['locator']} | {r['observation']}")
        print(f"  {r['selection']}\n  {r['url']}\n  {r['program']}")


if __name__ == "__main__":
    main()
