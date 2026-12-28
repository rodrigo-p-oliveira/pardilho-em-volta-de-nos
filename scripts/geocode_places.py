import time
import requests
from scripts.research_places import normal
from scripts.caop_boundary import classify

def fill_missing(places, boundary):
    if boundary is None:
        return 0
    count = 0
    for p in places:
        if p.get("Latitude") or p.get("Longitude"):
            continue
        time.sleep(1.2)
        try:
            res = requests.get("https://nominatim.openstreetmap.org/search", params={"q":p["Nome"]+", Pardilhó, Estarreja, Portugal","format":"jsonv2","limit":5,"countrycodes":"pt","namedetails":1},headers={"User-Agent":"PardilhoEmVoltaDeNos/1.0 (https://github.com/rodrigo-p-oliveira/pardilho-em-volta-de-nos)"},timeout=15)
            res.raise_for_status()
            matches = []
            for x in res.json():
                names = [x.get("name",""), *x.get("namedetails",{}).values()]
                if normal(p["Nome"]) not in [normal(n) for n in names]:
                    continue
                lat,lon = float(x["lat"]),float(x["lon"])
                if classify(boundary,lat,lon) == "Interior":
                    matches.append((lat,lon))
            if len(set(matches)) == 1:
                lat,lon = matches[0]
                p["Latitude"],p["Longitude"] = str(lat),str(lon)
                p["Precisão geográfica"] = "Aproximada"
                count += 1
        except (requests.RequestException, ValueError, KeyError, TypeError):
            continue
    return count
