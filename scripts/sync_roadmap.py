import json
from pathlib import Path
from datetime import date
import google.auth
from google.auth.transport.requests import AuthorizedSession

SHEET = "1Zi-i6haNA3t-Tt2-5MPPtB5yCv7ivAoeME5aRwrC9l8"
HEADERS = ["ID", "Iniciativa", "Descrição pública", "Estado", "Publicar", "Ordem"]
STATES = {"Disponível · em melhoria", "Disponível", "Em melhoria contínua", "Em desenvolvimento", "Planeado", "Em consideração"}

def convert(rows):
    if not rows or rows[0] != HEADERS:
        raise ValueError("Unexpected roadmap headers")
    items, seen = [], set()
    for raw in rows[1:]:
        if not any(raw):
            continue
        row = (raw + [""] * 6)[:6]
        ident, title, description, status, publish, order = map(lambda x: str(x).strip(), row)
        if publish != "Sim":
            continue
        if not ident or ident in seen or not title or not description or status not in STATES:
            raise ValueError("Invalid public roadmap row")
        seen.add(ident)
        items.append(dict(id=ident, title=title, description=description, status=status, order=int(order)))
    return sorted(items, key=lambda x: (x["order"], x["id"]))

def sync(session, tab, filename):
    response = session.get(f"https://sheets.googleapis.com/v4/spreadsheets/{SHEET}/values/'{tab}'!A1:F100", timeout=30)
    if not response.ok:
        print("Sheets API:", response.status_code, response.text[:1000])
    response.raise_for_status()
    items = convert(response.json()["values"])
    target = Path(filename)
    if target.exists() and json.loads(target.read_text())["items"] == items:
        return
    target.write_text(json.dumps({"updated": date.today().isoformat(), "items": items}, ensure_ascii=False, indent=2) + "\n")

def sync_sources(session):
    response = session.get("https://sheets.googleapis.com/v4/spreadsheets/1KQh1ahAuab1RkMrUzCUkaRPw5YllDzZonj1qopJOV0Y/values/Fontes!A1:J1000", timeout=30)
    if not response.ok:
        print("Sources API:", response.status_code, response.text[:1000])
    response.raise_for_status()
    rows = response.json()["values"]
    if rows[0] != ["ID", "Título", "Autor", "Data publicação", "URL", "Localizador", "ID arquivo", "Estado", "Referência original", "Publicar catálogo"]:
        raise ValueError("Unexpected source headers")
    items, seen = [], set()
    for raw in rows[1:]:
        row = (raw + [""] * 10)[:10]
        ident, title, _, _, url, _, _, status, _, publish = map(lambda x: str(x).strip(), row)
        if publish != "Sim":
            continue
        if not ident or not title or ident in seen:
            raise ValueError("Invalid public source")
        seen.add(ident)
        items.append(dict(id=ident, title=title, status=status or "Em revisão", url=url if ident != "FON-001" and url.startswith("https://") else ""))
    target = Path("docs/fontes.json")
    if target.exists() and json.loads(target.read_text())["items"] == items:
        return
    target.write_text(json.dumps({"updated": date.today().isoformat(), "note": "Inventário de referências; a inclusão não constitui validação documental.", "items": items}, ensure_ascii=False, indent=2) + "\n")

def main():
    credentials, _ = google.auth.default(scopes=["https://www.googleapis.com/auth/spreadsheets.readonly"])
    session = AuthorizedSession(credentials)
    sync(session, "Roadmap público", "docs/roadmap.json")
    sync(session, "Transparência pública", "docs/transparencia.json")
    sync_sources(session)

if __name__ == "__main__":
    main()
