import hashlib
from datetime import date
from scripts import territorial_agent as agent

def group(tags):
    keys=set(tags)
    amenity=tags.get("amenity")
    if keys & {"historic","heritage","memorial","ruins"} or amenity=="place_of_worship": return "patrimonio"
    if keys & {"highway","route","railway","public_transport"}: return "infraestruturas"
    if keys & {"natural","waterway","water","wetland","landuse","place"}: return "natureza"
    if keys & {"club","association","leisure","sport","community_centre"} or amenity in {"theatre","community_centre","arts_centre"}: return "cultura-desporto"
    if amenity in {"cafe","bar","pub"} or tags.get("shop")=="bakery": return "cafes"
    if amenity in {"restaurant","fast_food"}: return "restaurantes"
    if "healthcare" in tags or amenity in {"pharmacy","clinic","doctors"}: return "saude"
    if "shop" in tags: return "comercio"
    if keys & {"craft","office","industrial"}: return "empresas"
    if tags.get("tourism") in {"hotel","hostel","guest_house","apartment"}: return "alojamento"
    return "servicos" if amenity else "infraestruturas"

def add_candidates(places, discovered, boundary):
    from scripts.caop_boundary import classify
    from scripts.validate_places import CATEGORIES
    added = 0
    if boundary is None:
        return added
    from collections import defaultdict
    from itertools import zip_longest
    pools=defaultdict(list)
    for c in discovered:
        pools[group(c.get("tags",{}))].append(c)
    for c in (x for row in zip_longest(*pools.values()) for x in row if x):
        if added >= 40 or agent.already_known(c, places):
            continue
        if classify(boundary,c["latitude"],c["longitude"]) != "Interior":
            continue
        p = dict.fromkeys(places[0], "")
        p.update({"ID":"PD-OSM-"+hashlib.sha256(c["id"].encode()).hexdigest()[:16],
                  "Nome":c["name"],"Categoria":CATEGORIES[group(c.get("tags",{}))],
                  "Latitude":c["latitude"],"Longitude":c["longitude"],
                  "Fonte URL":c["source_url"],"Estado":"Por confirmar",
                  "Confiança":"Por avaliar","Data inclusão":date.today().isoformat(),
                  "Validação":"Pendente","Precisão geográfica":"Aproximada","Publicar":"Não"})
        places.append(p)
        added += 1
    return added

def persist(places, results, original):
    import google.auth
    from google.auth.transport.requests import AuthorizedSession
    from scripts.validate_places import APPROVE
    creds,_ = google.auth.default(scopes=["https://www.googleapis.com/auth/spreadsheets"])
    session = AuthorizedSession(creds)
    base = f"https://sheets.googleapis.com/v4/spreadsheets/{agent.SHEET}/values"
    def call(method,url,**kw):
        response = session.request(method,url,timeout=60,**kw)
        response.raise_for_status()
        return response.json()
    rows = call("GET",base+"/Places!A1:R").get("values",[])
    headers = rows[0]
    indices = {r[0]:i for i,r in enumerate(rows[1:],2) if r}
    changes = []
    additions = []
    for p,result in zip(places,results):
        if result["Decisão proposta"] == APPROVE:
            p["Validação"]="Aprovado"
            p["Publicar"]="Sim"
            p["Confiança"]="Editorial"
            p["Última verificação"]=date.today().isoformat()
        if p["ID"] not in indices:
            additions.append([p.get(h,"") for h in headers])
            continue
        for field in ("Latitude","Longitude","Precisão geográfica","Categoria","Validação","Publicar","Confiança","Última verificação"):
            if p.get(field,"") != original.get(p["ID"],{}).get(field,""):
                col=chr(65+headers.index(field))
                changes.append({"range":f"Places!{col}{indices[p['ID']]}","values":[[p[field]]]})
    if changes:
        call("POST",base+":batchUpdate",json={"valueInputOption":"RAW","data":changes})
    if additions:
        call("POST",base+"/Places!A:R:append",params={"valueInputOption":"RAW","insertDataOption":"INSERT_ROWS"},json={"values":additions})
    return len(additions),len(changes)
