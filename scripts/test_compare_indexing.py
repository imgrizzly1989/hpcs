"""Run with python3 scripts/test_compare_indexing.py."""

import csv
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from zipfile import ZipFile


SCRIPT = Path(__file__).with_name("compare-indexing.py")
ROOT = "https://chinapieceauto.com/"


class CompareIndexingTest(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.file = Path(directory.name) / "comparison.csv"
        self.old = self.report("previous", "2026-12-11", "a,2026-12-12", "b,2026-11-01", "c,2026-09-05")

    def report(self, name, day, *rows, scope="Toutes les pages connues",
               issue="Explorée, actuellement non indexée", origin=ROOT):
        path = self.file.with_name(name + ".zip")
        with ZipFile(path, "w") as archive:
            archive.writestr("Métadonnées.csv", f'Propriété,Valeur\nSitemap,{scope}\nProblème,"{issue}"')
            archive.writestr("Graphique.csv", f"Date,Pages concernées\n{day},{len(rows)}")
            archive.writestr("Tableau.csv", "\ufeffURL,Dernière exploration\n" + "\n".join(origin + row for row in rows))
        return path

    def compare(self, current):
        return subprocess.run([sys.executable, SCRIPT, self.old, current, "--release", "2026-12-14",
                               "--csv", self.file], capture_output=True, text=True)

    def test_all_buckets(self):
        new = self.report("new", "2026-12-18", "b,2026-12-14", "c,2026-09-05", "d,2026-12-17")
        result = self.compare(new)
        self.assertEqual(result.returncode, 0, result.stderr)
        with self.file.open(encoding="utf-8-sig", newline="") as stream:
            rows = list(csv.reader(stream))[1:]
        self.assertEqual(rows, [
            [ROOT + "a", "2026-12-12", "", "No longer listed", ""],
            [ROOT + "b", "2026-11-01", "2026-12-14", "Listed in both", "Release day"],
            [ROOT + "c", "2026-09-05", "2026-09-05", "Listed in both", "Before release"],
            [ROOT + "d", "", "2026-12-17", "Newly listed", "After release"],
        ])
        self.assertIn("does not confirm indexing", result.stdout)
        self.assertNotEqual(self.compare(new).returncode, 0)  # Never overwrite the earlier CSV.

    def test_invalid_reports(self):
        for options in [{"scope": "Sitemap.xml"}, {"issue": "Page avec redirection"},
                        {"origin": "https://chinapieceauto.com.example/"},
                        {"origin": "=HYPERLINK("}]:
            with self.subTest(options=options):
                new = self.report("new", "2026-12-18", "a,2026-12-13", **options)
                self.assertNotEqual(self.compare(new).returncode, 0)
        self.assertNotEqual(self.compare(self.report("new", "2026-12-18", "b,2026-02-31")).returncode, 0)
        self.assertIn("No newer chart", self.compare(self.old).stderr)
        self.assertFalse(self.file.exists())


if __name__ == "__main__":
    unittest.main()
