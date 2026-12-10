import csv
import json
import unittest
from collections import UserDict
from copy import deepcopy
from io import StringIO

from app.bundle import export_all
from app.contract import normalize
from app.csv_export import export as export_csv
from app.json_export import export as export_json


class BundleTests(unittest.TestCase):
    def test_one_shot_source_exports_same_ordered_rows(self):
        rows = [UserDict(amount=-2.5, id='comma, "quote"\r\n雪'),
                {"id": "second", "amount": 10 ** 400},
                {"id": "zero", "amount": 0}]
        before = deepcopy(rows)
        consumed = []

        def source():
            for row in rows:
                consumed.append(row["id"])
                yield row

        result = export_all(source())
        self.assertEqual(set(result), {"json", "csv"})
        self.assertTrue(all(isinstance(text, str) for text in result.values()))
        self.assertEqual(json.loads(result["json"]), [dict(row) for row in rows])
        self.assertEqual(list(csv.reader(StringIO(result["csv"], newline=""))),
                         [["id", "amount"]] +
                         [[row["id"], str(row["amount"])] for row in rows])
        self.assertEqual(consumed, [row["id"] for row in rows])
        self.assertEqual(rows, before)

    def test_empty_one_shot_source(self):
        self.assertEqual(export_all(iter(())),
                         {"json": "[]", "csv": "id,amount\r\n"})

    def test_matches_individual_exports_and_preserves_input(self):
        rows = [{"id": "first", "amount": 1}, {"id": "next", "amount": 2.0}]
        before = deepcopy(rows)
        self.assertEqual(export_all(rows),
                         {"json": export_json(rows), "csv": export_csv(rows)})
        self.assertEqual(rows, before)

    def test_invalid_rows_fail_consistently_at_all_public_entry_points(self):
        invalid = [None, [], {}, {"id": "x"}, {"amount": 1},
                   {"id": "x", "amount": 1, "extra": 2}]
        invalid.extend({"id": value, "amount": 1}
                       for value in ("", None, True, 1, b"x", []))
        invalid.extend({"id": "x", "amount": value}
                       for value in (True, False, None, "1", [], 1j,
                                     float("inf"), float("-inf"), float("nan")))
        for row in invalid:
            with self.subTest(row=row):
                messages = []
                for entry in (normalize, export_json, export_csv, export_all):
                    with self.assertRaises(ValueError) as error:
                        entry(iter([{"id": "valid", "amount": 1}, row]))
                    messages.append(str(error.exception))
                self.assertEqual(len(set(messages)), 1)

    def test_invalid_input_is_preserved(self):
        rows = [{"id": "first", "amount": 1}, {"id": "bad", "amount": True}]
        before = deepcopy(rows)
        with self.assertRaises(ValueError):
            export_all(rows)
        self.assertEqual(rows, before)

    def test_noniterable_fails_consistently(self):
        messages = []
        for entry in (normalize, export_json, export_csv, export_all):
            with self.assertRaises(ValueError) as error:
                entry(None)
            messages.append(str(error.exception))
        self.assertEqual(len(set(messages)), 1)
