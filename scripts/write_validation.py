"""Append-only AI assessment history; never modifies Places or human decisions."""
import hashlib
import json
from urllib.parse import quote

HEADERS = ["ID parecer", "ID", "Nome", "Decisão proposta", "Pontos", "Fontes /25",
           "Geografia /25", "Atualidade /20", "Interesse /15", "Consistência /15",
           "Categoria", "Alternativa", "Distância (m)", "Divergências", "Por verificar",
           "Fonte", "Análise IA", "Propostas", "Data"]
TAB = "AI Validation"

def rows_for(results, day, existing):
    rows = []
    seen = set(existing)
    for result in results:
        payload = [result.get(k, "") for k in HEADERS[1:-1]]
        key = "AI-" + hashlib.sha256(json.dumps([day, payload], ensure_ascii=False).encode()).hexdigest()[:24]
        if key not in seen:
            rows.append([key, *payload, day])
            seen.add(key)
    return rows

def write_results(results, day):
    import google.auth
    from google.auth.transport.requests import AuthorizedSession
    from scripts.territorial_agent import SHEET
    creds, _ = google.auth.default(scopes=["https://www.googleapis.com/auth/spreadsheets"])
    session = AuthorizedSession(creds)
    base = f"https://sheets.googleapis.com/v4/spreadsheets/{SHEET}"
    def call(method, url, **kwargs):
        response = session.request(method, url, timeout=45, **kwargs)
        if not response.ok:
            raise RuntimeError(f"Sheets request failed: HTTP {response.status_code}")
        return response.json()
    meta = call("GET", base, params={"fields":"sheets(properties(title)" + ")"})
    if TAB not in [s["properties"]["title"] for s in meta["sheets"]]:
        call("POST", base+":batchUpdate", json={"requests":[{"addSheet":{"properties":{"title":TAB,"gridProperties":{"frozenRowCount":1}}}}]})
    url = base+"/values/"+quote("'"+TAB+"'!A:S", safe="")
    values = call("GET", url).get("values", [])
    if values and values[0] != HEADERS:
        raise RuntimeError("Unexpected AI Validation headers")
    rows = rows_for(results, day, [r[0] for r in values[1:] if r])
    pending = rows if values else [HEADERS, *rows]
    if pending:
        call("POST", url+":append", params={"valueInputOption":"RAW","insertDataOption":"INSERT_ROWS"}, json={"values":pending})
    return len(rows)
