import unittest
from collections import UserDict
from types import MappingProxyType

from app.contract import normalize


class ContractTests(unittest.TestCase):
    def test_accepts_mappings_numbers_and_preserves_order(self):
        rows = [UserDict(amount=-2, id="second"),
                MappingProxyType({"id": "first", "amount": 1.25}),
                {"id": "large", "amount": 10 ** 400},
                {"id": "zero", "amount": 0}]
        expected = [dict(row) for row in rows]
        self.assertEqual(normalize(iter(rows)), expected)
        self.assertEqual([dict(row) for row in rows], expected)

    def test_result_does_not_alias_input_rows(self):
        source = [{"id": "unchanged", "amount": 2}]
        result = normalize(source)
        result[0]["id"] = "changed"
        self.assertEqual(source, [{"id": "unchanged", "amount": 2}])

    def test_empty(self):
        self.assertEqual(normalize([]), [])
        self.assertEqual(normalize(iter(())), [])

    def test_rejects_invalid_rows(self):
        invalid = [None, 1, [], [("id", "x"), ("amount", 1)], {},
                   {"id": "x"}, {"amount": 1},
                   {"id": "x", "amount": 1, "extra": 0}]
        invalid.extend({"id": value, "amount": 1}
                       for value in ("", None, 1, True, [], b"x"))
        invalid.extend({"id": "x", "amount": value}
                       for value in (True, False, None, "1", [], 1j,
                                     float("inf"), float("-inf"), float("nan")))
        for row in invalid:
            with self.subTest(row=row):
                with self.assertRaises(ValueError):
                    normalize(iter([{"id": "valid", "amount": 1}, row]))

    def test_invalid_input_is_not_modified(self):
        rows = [{"id": "valid", "amount": 1}, {"id": "", "amount": 2}]
        before = [dict(row) for row in rows]
        with self.assertRaises(ValueError):
            normalize(rows)
        self.assertEqual(rows, before)

    def test_noniterable_input(self):
        with self.assertRaises(ValueError):
            normalize(None)
