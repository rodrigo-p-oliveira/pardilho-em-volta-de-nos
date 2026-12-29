"""Conservative independent-source research. No inferred approval attestations."""
import hashlib
import re
import unicodedata
from datetime import date
from html.parser import HTMLParser
from urllib.parse import urlsplit
import requests

SOURCES = ("https://cm-estarreja.pt/onde_comer",
           "https://www.carnavalestarreja.pt/onde_comer",
           "https://www.cm-estarreja.pt/index.php/pardilho",
           "https://www.aldeiasdeportugal.pt/aldeia/pardilho/",
           "https://saavedraguedes.weebly.com/histoacuteria.html")

class VisibleText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.hidden = 0
    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.hidden += 1
    def handle_endtag(self, tag):
        if tag in ("script", "style") and self.hidden:
            self.hidden -= 1
    def handle_data(self, data):
        if not self.hidden:
            self.parts.append(data)

def normal(value):
    return " ".join(re.findall(r"\w+", unicodedata.normalize("NFKD", str(value)).encode("ascii","ignore").decode().lower()))

def fetch_sources():
    pages = {}
    for url in SOURCES:
        try:
            with requests.get(url, timeout=20, stream=True, allow_redirects=False,
                              headers={"User-Agent":"PardilhoEmVoltaDeNos/1.0"}) as response:
                if response.status_code != 200 or "text/html" not in response.headers.get("Content-Type",""):
                    continue
                data = bytearray()
                for chunk in response.iter_content(16384):
                    data.extend(chunk)
                    if len(data) > 2000000:
                        break
                else:
                    parser = VisibleText()
                    parser.feed(data.decode(response.encoding or "utf-8", errors="replace"))
                    pages[url] = normal(" ".join(parser.parts))
        except (requests.RequestException, ValueError, LookupError):
            continue
    return pages

def publisher(url):
    host = (urlsplit(url).hostname or "").lower().removeprefix("www.")
    # Municipal and municipal event pages are not independent publishers.
    if host in {"cm-estarreja.pt", "carnavalestarreja.pt"}:
        return "municipio-estarreja"
    return host

def investigate(place, pages):
    name = normal(place.get("Nome",""))
    source = str(place.get("Fonte URL","")).rstrip("/")
    # A name mention is a lead, not proof of identity, activity or independence.
    leads = []
    if len(name) >= 8 and len(name.split()) >= 2:
        for url, body in pages.items():
            if publisher(url) == publisher(source):
                continue
            if " "+name+" " in " "+body+" ":
                leads.append(url)
    return {"consulted": sorted(pages), "leads": leads, "date": date.today().isoformat(),
            "evidence": [{"url": url, "kind": "name_mention", "publisher": publisher(url), "verified_on": date.today().isoformat(), "sha256": hashlib.sha256(pages[url].encode()).hexdigest()} for url in leads],
            "identity_verified": False, "activity_verified": False, "coordinates_verified": False}
