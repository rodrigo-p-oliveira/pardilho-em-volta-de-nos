"""Official DGT boundary lookup; fail closed if identity or geometry is uncertain."""
import unicodedata
import requests

URL = "https://ogcapi.dgterritorio.gov.pt/collections/freguesias/items"

def norm(s):
    return unicodedata.normalize("NFKD", str(s)).encode("ascii","ignore").decode().strip().lower()

def load_boundary():
    from shapely.geometry import shape
    response = requests.get(URL, params={"bbox":"-8.72,40.78,-8.60,40.84","limit":100,"f":"json"}, timeout=45)
    response.raise_for_status()
    data = response.json()
    if any(link.get("rel") == "next" for link in data.get("links", [])):
        raise ValueError("Incomplete boundary response")
    matches = [f for f in data["features"] if "pardilho" in [norm(v) for v in f.get("properties",{}).values()]]
    if len(matches) != 1:
        raise ValueError("Pardilho boundary not uniquely identified")
    geom = shape(matches[0]["geometry"])
    if geom.geom_type not in ("Polygon","MultiPolygon") or not geom.is_valid or geom.is_empty:
        raise ValueError("Invalid boundary geometry")
    x,y,X,Y = geom.bounds
    if not (-8.8 < x < X < -8.45 and 40.7 < y < Y < 40.9):
        raise ValueError("Unexpected boundary CRS or extent")
    return geom

def classify(geometry, lat, lon):
    from shapely.geometry import Point
    p = Point(lon,lat)
    if geometry.boundary.distance(p) < 0.0001:
        return "Fronteiriço"
    return "Interior" if geometry.contains(p) else "Exterior"


def intersects_natural(boundary, url):
    from scripts.territorial_agent import overpass
    from shapely.geometry import LineString
    import re
    match = re.fullmatch(r"https://www\.openstreetmap\.org/way/([0-9]+)",url)
    if not match:
        return False
    try:
        records = overpass(f'[out:json][timeout:15];way({match.group(1)});out geom;')
        if len(records) != 1:
            return False
        coords = [(p["lon"],p["lat"]) for p in records[0]["geometry"]]
        return len(coords)>1 and boundary.intersection(LineString(coords)).length > 0
    except (RuntimeError, ValueError, KeyError, TypeError):
        return False
