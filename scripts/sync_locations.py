import csv
import json
import math
from pathlib import Path
from datetime import date
import google.auth
from google.auth.transport.requests import AuthorizedSession

SHEET = "1XAaRA3z5BTVOLzjWPEsEB1gdjdALXInl-lZrC4Ga5Zw"
ROOT = Path(__file__).resolve().parents[1] / "data/locations"
CATEGORIES = dict(zip(
    ["Cafés e pastelarias","Restaurantes","Ria e natureza","Serviços e ensino","Património","Empresas","Saúde e apoio","Cultura e desporto","Comércio","Infraestruturas","Alojamento"],
    ["cafes","restaurantes","natureza","servicos","patrimonio","empresas","saude","cultura-desporto","comercio","infraestruturas","alojamento"]))
FIELDS = ["id","name","category_id","subcategory","description","latitude","longitude","address","website","source_urls","last_verified"]

def main():
    credentials, _ = google.auth.default(scopes=["https://www.googleapis.com/auth/spreadsheets.readonly"])
    response = AuthorizedSession(credentials).get(
        f"https://sheets.googleapis.com/v4/spreadsheets/{SHEET}/values/Places!A1:R",
        params={"valueRenderOption":"FORMATTED_VALUE"}, timeout=60)
    response.raise_for_status()
    rows = response.json()["values"]
    required = ["ID","Nome","Categoria","Subcategoria","Descrição","Latitude","Longitude","Morada","Website","Fonte URL","Estado","Última verificação","Validação","Precisão geográfica","Publicar"]
    if not set(required).issubset(rows[0]):
        raise ValueError("Unexpected Places headers")
    records, features, seen = [], [], set()
    for values in rows[1:]:
        r = dict(zip(rows[0], values + [""] * len(rows[0])))
        if r["Publicar"].strip().casefold() not in ("sim","yes","true"):
            continue
        if r["Validação"].strip().casefold() != "aprovado" or r["Estado"].strip().casefold() != "ativo" or r["Precisão geográfica"].strip().casefold() not in ("exata","exato"):
            raise ValueError("Publish flag conflicts with approval rules")
        lat, lon = (float(r[k].replace(",", ".")) for k in ("Latitude","Longitude"))
        if not (math.isfinite(lat) and math.isfinite(lon) and -90 <= lat <= 90 and -180 <= lon <= 180):
            raise ValueError("Invalid coordinates")
        ident = r["ID"].strip()
        if not ident or ident in seen or not r["Nome"].strip() or not r["Fonte URL"].startswith("https://"):
            raise ValueError("Missing or duplicate public identity/source")
        seen.add(ident)
        verified = date.fromisoformat(r["Última verificação"]).isoformat()
        p = dict(name=r["Nome"],category_id=CATEGORIES[r["Categoria"]],subcategory=r["Subcategoria"] or None,description=r["Descrição"] or None,address=r["Morada"] or None,website=r["Website"] or None,source_urls=[r["Fonte URL"]],last_verified=verified)
        records.append(dict(id=ident,latitude=lat,longitude=lon,**p))
        features.append(dict(type="Feature",id=ident,geometry=dict(type="Point",coordinates=[lon,lat]),properties=p))
    records.sort(key=lambda r:r["id"])
    features.sort(key=lambda r:r["id"])
    with (ROOT/"places.csv").open("w",encoding="utf-8",newline="") as f:
        writer=csv.DictWriter(f,fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(dict(r,source_urls=json.dumps(r["source_urls"],ensure_ascii=False)) for r in records)
    (ROOT/"places.geojson").write_text(json.dumps(dict(type="FeatureCollection",features=features),ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(f"Published {len(records)} approved locations")

if __name__ == "__main__":
    main()
