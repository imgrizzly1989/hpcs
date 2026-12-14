"""Compare French Search Console drilldown ZIPs locally. No Google credentials required.

python3 scripts/compare-indexing.py before.zip after.zip --release 2026-12-14 --csv /tmp/crawls.csv
"""

import argparse
import csv
from collections import Counter
from datetime import date
from io import StringIO
from pathlib import Path
from zipfile import BadZipFile, ZipFile


def day(value):
    parsed = date.fromisoformat(value)
    if parsed.isoformat() != value:
        raise ValueError("Expected YYYY-MM-DD")
    return parsed


def table(archive, name, header):
    # Read only the requested members in memory. Never extract uploaded archives.
    entries = [item for item in archive.infolist() if item.filename == name]
    if len(entries) != 1 or entries[0].file_size > 8 * 1024 * 1024:
        raise ValueError(f"Missing, repeated or oversized {name}")
    data = archive.read(entries[0]).decode("utf-8-sig")
    rows = csv.reader(StringIO(data), strict=True)
    if next(rows, None) != header:
        raise ValueError(f"Unexpected header in {name}. Use a French Coverage Drilldown export.")
    return rows


def load(path):
    with ZipFile(path) as archive:
        metadata = dict(table(archive, "Métadonnées.csv", ["Propriété", "Valeur"]))
        if (metadata.get("Sitemap") != "Toutes les pages connues" or
                metadata.get("Problème") != "Explorée, actuellement non indexée"):
            raise ValueError("Expected Explorée, actuellement non indexée for Toutes les pages connues")
        chart = table(archive, "Graphique.csv", ["Date", "Pages concernées"])
        latest, count = max((day(d), int(n)) for d, n in chart)
        pages = {}
        for url, crawl in table(archive, "Tableau.csv", ["URL", "Dernière exploration"]):
            # A literal HTTPS origin followed by / also keeps CSV cells non-executable.
            if not url.startswith("https://chinapieceauto.com/") or any(c.isspace() for c in url):
                raise ValueError("Expected only https://chinapieceauto.com/ URLs")
            if url in pages:
                raise ValueError("Duplicate URL in Tableau.csv")
            pages[url] = day(crawl)
        if not pages:
            raise ValueError("No example URLs to verify the site in Tableau.csv")
        return latest, count, pages


def compare(previous, current, release):
    for url in sorted(previous.keys() | current.keys()):
        before, after = previous.get(url), current.get(url)
        if not after:
            yield url, before, "", "No longer listed", ""
            continue
        change = "Listed in both" if before else "Newly listed"
        timing = "Release day" if after == release else "After release" if after > release else "Before release"
        yield url, before or "", after, change, timing


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("previous", type=Path)
    parser.add_argument("current", type=Path)
    parser.add_argument("--release", type=day, required=True, metavar="YYYY-MM-DD")
    parser.add_argument("--csv", type=Path, help="Create a new local CSV with one row per URL")
    args = parser.parse_args()
    try:
        old_day, old_count, previous = load(args.previous)
        new_day, new_count, current = load(args.current)
        if new_day <= old_day:
            raise ValueError(f"No newer chart data. The second report must extend beyond {old_day}.")
        rows = list(compare(previous, current, args.release))
        if args.csv:
            if args.csv.suffix.lower() != ".csv":
                raise ValueError("Choose a .csv output file")
            with args.csv.open("x", encoding="utf-8-sig", newline="") as stream:
                writer = csv.writer(stream)
                writer.writerow(["URL", "Previous crawl", "Latest crawl", "Report change", "Latest crawl vs release"])
                writer.writerows(rows)
    except (OSError, ValueError, RuntimeError, BadZipFile, csv.Error) as error:
        parser.error(str(error))

    print(f"Chart totals    {old_day} ({old_count}) → {new_day} ({new_count})")
    print(f"Example URLs    {len(previous)} → {len(current)}")
    if old_count != len(previous) or new_count != len(current):
        print("Example counts differ from chart totals. The tables may be partial.")
    if previous == current:
        print("No changes to the URL examples or their crawl dates.")
    changes = Counter(row[3] for row in rows)
    for label in ["Listed in both", "Newly listed", "No longer listed"]:
        print(f"{label:<20} {changes[label]}")
    print(f"Last Google crawl of current examples relative to {args.release}")
    dates = Counter(row[4] for row in rows)
    for label in ["Before release", "Release day", "After release"]:
        print(f"{label:<20} {dates[label]}")
    print("Release-day timing is unknown. Leaving the example list does not confirm indexing.")
    print("Use Inspection de l’URL in Search Console to verify the current status.")


if __name__ == "__main__":
    main()
