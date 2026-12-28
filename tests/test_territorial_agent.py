import unittest
from scripts.territorial_agent import already_known, safe_cell, validate_classification

class AgentTests(unittest.TestCase):
    def setUp(self):
        self.c = dict(id="node/1", name="Café Vitória", source_url="https://www.openstreetmap.org/node/1", latitude=40.79, longitude=-8.62)
    def test_exact_source(self):
        self.assertTrue(already_known(self.c, [{"Fonte URL": self.c["source_url"]}]))
    def test_name_and_location(self):
        self.assertTrue(already_known(self.c, [{"Nome": "Cafe Vitoria", "Latitude": "40,7901", "Longitude": "-8,62"}]))
        self.assertFalse(already_known(self.c, [{"Nome": "Cafe Vitoria", "Latitude": "40,81", "Longitude": "-8,62"}]))
    def test_classification(self):
        self.assertEqual(validate_classification([self.c], [{"id": "node/1", "category": "cafes", "reason": "amenity=cafe"}])["node/1"]["category"], "cafes")
        for bad in ([], [{"id":"invented","category":"cafes","reason":"x"}], [{"id":"node/1","category":"bogus","reason":"x"}]):
            with self.assertRaises(RuntimeError):
                validate_classification([self.c], bad)
    def test_formula_safe(self):
        self.assertEqual(safe_cell("=1+1"), "'=1+1")
if __name__ == "__main__":
    unittest.main()
