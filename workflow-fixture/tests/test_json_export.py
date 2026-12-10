import json
import unittest
from collections import UserDict
from copy import deepcopy

from app.contract import normalize
from app.json_export import export


class JsonExportTests(unittest.TestCase):
    def test_round_trip_iterator_with_escaped_and_unicode_ids(self):
        rows = [UserDict(id='quote" comma, newline\n雪', amount=-1.25),
                {"id": "second", "amount": 10 ** 400},
                {"id": "zero", "amount": 0}]
        before = deepcopy(rows)
        result = export(iter(rows))
        self.assertIsInstance(result, str)
        self.assertEqual(json.loads(result), [dict(row) for row in rows])
        self.assertEqual(rows, before)

    def test_empty_inputs_produce_json_arrays(self):
        self.assertEqual(json.loads(export([])), [])
        self.assertEqual(json.loads(export(iter(()))), [])

    def test_invalid_rows_raise_shared_validation_errors(self):
        invalid = [None, [], {}, {"id": "x"},
                   {"id": "x", "amount": 1, "extra": 2},
                   {"id": "", "amount": 1}, {"id": 4, "amount": 1}]
        invalid.extend({"id": "x", "amount": value}
                       for value in (True, False, None, "1", float("nan"),
                                     float("inf"), float("-inf")))
        for row in invalid:
            with self.subTest(row=row):
                with self.assertRaises(ValueError) as expected:
                    normalize([row])
                with self.assertRaises(ValueError) as actual:
                    export(iter([{"id": "valid", "amount": 1}, row]))
                self.assertEqual(str(actual.exception), str(expected.exception))

    def test_invalid_input_is_unchanged(self):
        rows = [{"id": "valid", "amount": 1}, {"id": "bad", "amount": True}]
        before = deepcopy(rows)
        with self.assertRaises(ValueError):
            export(rows)
        self.assertEqual(rows, before)

    def test_noniterable_uses_shared_validation(self):
        with self.assertRaises(ValueError):
            export(None)
