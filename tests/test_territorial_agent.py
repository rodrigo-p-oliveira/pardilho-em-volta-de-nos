import unittest
import csv
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch
from scripts.territorial_agent import GeminiClassifier, RemoteError, MODEL, FALLBACK_MODEL, write_output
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
    @patch("scripts.territorial_agent.time.sleep")
    @patch("scripts.territorial_agent.call_gemini")
    def test_retry_and_fallback(self, call, sleep):
        value = {"node/1": {"category": "cafes", "reason": "test"}}
        call.side_effect = [RemoteError("gemini", 503), RemoteError("gemini", 503), value, value]
        classifier = GeminiClassifier()
        self.assertEqual(classifier.classify([self.c]), value)
        self.assertEqual(classifier.model, FALLBACK_MODEL)
        self.assertEqual(classifier.classify([self.c]), value)
        self.assertEqual([x.args[1] for x in call.call_args_list], [MODEL, MODEL, FALLBACK_MODEL, FALLBACK_MODEL])
        self.assertEqual([x.args[0] for x in sleep.call_args_list], [5, 10])

    @patch("scripts.territorial_agent.time.sleep")
    @patch("scripts.territorial_agent.call_gemini")
    def test_no_retry_quota(self, call, sleep):
        call.side_effect = RemoteError("gemini", 429)
        with self.assertRaises(RemoteError):
            GeminiClassifier().classify([self.c])
        self.assertEqual(call.call_count, 1)
        sleep.assert_not_called()

    @patch("scripts.territorial_agent.call_gemini")
    def test_budget(self, call):
        classifier = GeminiClassifier()
        classifier.calls = 32
        with self.assertRaises(RuntimeError):
            classifier.classify([self.c])
        call.assert_not_called()

    def test_partial_output(self):
        second = dict(self.c, id="node/2", name="Outra localização", source_url="https://www.openstreetmap.org/node/2")
        selected = [self.c, second]
        result = {"node/1": {"category": "cafes", "reason": "amenity=cafe"}}
        with TemporaryDirectory() as tmp:
            out = Path(tmp)
            write_output(out, 42, selected, selected, selected, result, GeminiClassifier(), "HTTP 503")
            with (out / "review_queue.csv").open(encoding="utf-8-sig") as f:
                rows = list(csv.DictReader(f))
            self.assertEqual(len(rows), 1)
            self.assertEqual(rows[0]["Decisão"], "Pendente")
            report = json.loads((out / "report.json").read_text())
            self.assertEqual((report["status"], report["classified"], report["unclassified"]), ("partial", 1, 1))
            self.assertEqual(json.loads((out / "unclassified_candidates.json").read_text())[0]["id"], "node/2")

if __name__ == "__main__":
    unittest.main()
