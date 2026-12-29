import json
import unittest
from unittest.mock import patch
from datetime import date
from scripts import validate_places as v

class Gate(unittest.TestCase):
    def setUp(self):
        self.p={"ID":"A","Nome":"Café Exemplo","Categoria":"Cafés e pastelarias",
                "Latitude":40.8,"Longitude":-8.62,"Fonte URL":"https://www.openstreetmap.org/node/1",
                "Estado":"Ativo","Validação":"Pendente","Última verificação":"2026-12-01",
                "Precisão geográfica":"Exata"}
        self.ai={"category":"cafes","risk":"clear","reason":"Café"}
        self.ev=dict(id="A",point=(40.8,-8.62),public=True,reuse=True,active=True,
                     inside=True,caop_version="teste",independent=True,
                     source="https://example.org/cafe",verified="2026-12-01")
    def check(self,**changes):
        return v.assess(self.p,[],self.ai,evidence={**self.ev,**changes},today=date(2026,12,28))
    def test_thresholds(self):
        self.assertEqual([v.decide(x,[],[]) for x in (49,50,74,75,89,90)],
                         [v.ARCHIVE,v.RESEARCH,v.RESEARCH,v.RESEARCH,v.RESEARCH,v.APPROVE])
    def test_complete(self):
        self.assertEqual(self.check()["Decisão proposta"],v.APPROVE)
        self.assertEqual(self.check()["Pontos"],100)
    def test_gates(self):
        for k in self.ev:
            self.assertNotEqual(self.check(**{k:None})["Decisão proposta"],v.APPROVE,k)
        self.assertNotEqual(self.check(source=self.p["Fonte URL"])["Decisão proposta"],v.APPROVE)
        self.assertNotEqual(self.check(verified="2027-01-01")["Decisão proposta"],v.APPROVE)
        self.assertNotEqual(self.check(verified="2025-01-01")["Decisão proposta"],v.APPROVE)
    def test_private(self):
        self.ai["risk"]="private"
        self.assertEqual(self.check()["Decisão proposta"],v.ARCHIVE)
    def test_missing(self):
        self.p.update(Latitude="",Longitude="")
        self.assertEqual(v.assess(self.p,[],None)["Decisão proposta"],v.RESEARCH)
    def test_bad_point(self):
        self.p["Latitude"]="NaN"
        self.assertEqual(self.check()["Decisão proposta"],v.RESEARCH)
    def test_conflict(self):
        self.assertEqual(self.check(conflict=True)["Decisão proposta"],v.RESEARCH)
        self.ai["category"]="empresas"
        self.assertEqual(self.check()["Decisão proposta"],v.RESEARCH)
    def test_duplicate(self):
        rows=v.evaluate([self.p,dict(self.p,ID="B")],[],{})
        self.assertTrue(all("duplicado" in r["Divergências"] for r in rows))
    def test_boundary_does_not_override_missing_evidence(self):
        with patch("scripts.caop_boundary.classify", return_value="Interior"):
            result = v.evaluate([self.p], [], {"A": self.ai}, boundary=object())[0]
        self.assertEqual(result["Decisão proposta"], v.RESEARCH)
        self.assertIn("Cruzar fonte independente", result["Por verificar"])

    def test_unknown_id(self):
        with self.assertRaises(ValueError):
            v.evaluate([self.p],[{"ID local":"B"}],{})
    def test_public_only(self):
        self.assertEqual(list(v.public_inputs([self.p],[],[])),[])
        self.p["Contacto público"]="segredo"
        public={"source_url":self.p["Fonte URL"],"name":"X","tags":{}}
        self.assertNotIn("segredo",str(list(v.public_inputs([self.p],[public],[]))))
    def test_response(self):
        with patch.object(v.agent,"request_json") as req, patch.dict(v.os.environ,GEMINI_API_KEY="test"):
            def response(risk):
                return {"candidates":[{"content":{"parts":[{"text":json.dumps([dict(self.ai,id="0",risk=risk)])}]}}]}
            req.return_value=response("clear")
            self.assertEqual(v.ask([{"id":"0"}],"test")["0"],self.ai)
            req.return_value=response("invalid")
            with self.assertRaises(RuntimeError):
                v.ask([{"id":"0"}],"test")

    def test_offline_snapshot(self):
        import tempfile
        import io
        from contextlib import redirect_stdout
        from pathlib import Path
        with tempfile.TemporaryDirectory() as t, patch.object(v.agent,"ROOT",Path(t)), patch.object(
            v.agent,"existing_records",side_effect=[[self.p],[]]), patch.object(
            v.agent,"candidates",side_effect=RuntimeError()), patch.object(v,"ask",return_value={
                "0":dict(self.ai,reason="secret")}), patch.dict(v.os.environ,GITHUB_ACTIONS="true"):
            (Path(t)/"docs").mkdir()
            (Path(t)/"agents/territorial").mkdir(parents=True)
            (Path(t)/"docs/pardilho.json").write_text(json.dumps({"places":[{"src":self.p["Fonte URL"],"name":self.p["Nome"]}]}))
            (Path(t)/"agents/territorial/map-tags.json").write_text('{"tags":{},"snapshot":"test"}')
            logs=io.StringIO()
            with redirect_stdout(logs):
                v.run()
            self.assertNotIn("secret",logs.getvalue())
            out=Path(t)/"agent-output"
            self.assertFalse((out/"validation.csv").exists())
            stats=json.loads((out/"validation-summary.json").read_text())
            self.assertEqual(stats["ai_reviews"],1)
            self.assertFalse(stats["overpass"])
