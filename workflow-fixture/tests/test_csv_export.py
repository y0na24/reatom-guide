import csv
import unittest
from collections import UserDict
from io import StringIO

from app.csv_export import export


class CsvExportTests(unittest.TestCase):
    def test_round_trip_quotes_delimiters_and_newlines(self):
        rows = [
            {"id": 'comma, and "quote"', "amount": -2},
            {"id": "line\nfeed", "amount": 1.25},
            {"id": "carriage\rreturn", "amount": 0},
            {"id": "both\r\nlines", "amount": -0.5},
            {"id": "雪", "amount": 10 ** 400},
        ]
        before = [dict(row) for row in rows]
        text = export(iter(rows))
        self.assertIsInstance(text, str)
        self.assertEqual(list(csv.reader(StringIO(text, newline=""))),
                         [["id", "amount"]] +
                         [[row["id"], str(row["amount"])] for row in rows])
        self.assertEqual(rows, before)

    def test_mapping_key_order_does_not_change_columns(self):
        rows = [UserDict(amount=2, id="first"), {"amount": 3, "id": "second"}]
        self.assertEqual(export(row for row in rows),
                         "id,amount\r\nfirst,2\r\nsecond,3\r\n")

    def test_empty_inputs_produce_header(self):
        self.assertEqual(export([]), "id,amount\r\n")
        self.assertEqual(export(iter(())), "id,amount\r\n")

    def test_rejects_invalid_rows(self):
        invalid = [None, [], {}, {"id": "x"},
                   {"id": "x", "amount": 1, "extra": 2},
                   {"id": "", "amount": 1}, {"id": 1, "amount": 2}]
        invalid.extend({"id": "x", "amount": amount}
                       for amount in (True, False, "1", None,
                                      float("nan"), float("inf"), float("-inf")))
        for row in invalid:
            with self.subTest(row=row):
                with self.assertRaises(ValueError):
                    export(iter([{"id": "valid", "amount": 1}, row]))

    def test_invalid_input_is_unchanged(self):
        rows = [{"id": "valid", "amount": 1}, {"id": "", "amount": 2}]
        before = [dict(row) for row in rows]
        with self.assertRaises(ValueError):
            export(rows)
        self.assertEqual(rows, before)

    def test_noniterable_input(self):
        with self.assertRaises(ValueError):
            export(None)
