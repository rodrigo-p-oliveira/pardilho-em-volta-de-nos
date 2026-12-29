import unittest
from scripts.research_places import investigate, publisher

class ResearchTests(unittest.TestCase):
    def test_same_publisher(self):
        self.assertEqual(publisher("https://www.cm-estarreja.pt/pardilho"),
                         publisher("https://cm-estarreja.pt/onde_comer"))
        p = {"Nome": "Cafe Exemplo", "Fonte URL": "https://cm-estarreja.pt/onde_comer"}
        result = investigate(p, {"https://www.carnavalestarreja.pt/onde_comer": "cafe exemplo"})
        self.assertEqual(result["leads"], [])

    def test_mention_not_attestation(self):
        p = {"Nome": "Cafe Exemplo", "Fonte URL": "https://www.openstreetmap.org/node/1"}
        result = investigate(p, {"https://example.org/places": "cafe exemplo"})
        self.assertEqual(len(result["evidence"]), 1)
        self.assertEqual(result["evidence"][0]["kind"], "name_mention")
        self.assertFalse(result["identity_verified"])
        self.assertFalse(result["activity_verified"])
        self.assertFalse(result["coordinates_verified"])
