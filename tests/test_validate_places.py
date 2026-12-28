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
                         [v.ARCHIVE,v.REVIEW,v.REVIEW,v.RESEARCH,v.RESEARCH,v.APPROVE])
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
        self.assertEqual(self.check()["Decisão proposta"],v.REVIEW)
    def test_missing(self):
        self.p.update(Latitude="",Longitude="")
        self.assertEqual(v.assess(self.p,[],None)["Decisão proposta"],v.RESEARCH)
    def test_bad_point(self):
        self.p["Latitude"]="NaN"
        self.assertEqual(self.check()["Decisão proposta"],v.REVIEW)
    def test_conflict(self):
        self.assertEqual(self.check(conflict=True)["Decisão proposta"],v.REVIEW)
        self.ai["category"]="empresas"
        self.assertEqual(self.check()["Decisão proposta"],v.REVIEW)
    def test_duplicate(self):
        rows=v.evaluate([self.p,dict(self.p,ID="B")],[],{})
        self.assertTrue(all("duplicado" in r["Divergências"] for r in rows))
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
