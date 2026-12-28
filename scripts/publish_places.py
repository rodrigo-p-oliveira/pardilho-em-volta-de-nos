import json
from pathlib import Path

def merge(data, places, results):
    from scripts.validate_places import APPROVE, point
    from scripts.territorial_agent import normal
    approved = {r["ID"] for r in results if r["Decisão proposta"] == APPROVE}
    existing = data["places"]
    keys = {(normal(x["name"]), x["src"]) for x in existing}
    names = {normal(x["name"]) for x in existing}
    count = 0
    for p in places:
        if p["ID"] not in approved:
            continue
        xy = point(p["Latitude"], p["Longitude"])
        name = normal(p["Nome"])
        key = (name,p["Fonte URL"])
        if not xy or not name or key in keys or name in names:
            continue
        existing.append({"name":p["Nome"],"cat":p["Categoria"],"lat":xy[0],"lon":xy[1],"src":p["Fonte URL"],"approx":p["Precisão geográfica"]!="Exata"})
        keys.add(key)
        names.add(name)
        count += 1
    return count

def publish(path, places, results):
    path = Path(path)
    data = json.loads(path.read_text(encoding="utf-8"))
    count = merge(data, places, results)
    if count:
        path.write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    return count
