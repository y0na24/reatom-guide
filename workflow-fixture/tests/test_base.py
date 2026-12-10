import unittest
from app.contract import normalize
class Base(unittest.TestCase):
    def test_empty(self):
        self.assertEqual(normalize([]), [])
