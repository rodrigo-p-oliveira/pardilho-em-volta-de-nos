"""Exportação pública do separador de Memórias. Python 3, sem dependências."""
import csv
import io
import json
from pathlib import Path
from urllib.request import urlopen

URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTZqJQZgVaZaEuxy6x3oFtuknqBiqxFFERwEtsTEq3ye47VDBTpH2j_pNeev00zRx0h7JaxJ7KmPo72/pub?gid=35&single=true&output=csv"
HEADER = ["ID","Título","Slug","Categoria","Texto","Estado","Data publicação","Entrada","ID arquivo","Lugar no mapa","Cronologia (data | descrição por linha)","IDs relacionados (vírgulas)","Resumo","URL fonte","Crédito da fonte"]
CATEGORIES = ("História", "Cronologia", "Álbum", "Pessoas", "Lugares", "Tradições")


def parse(text):
    import re
    rows = csv.reader(io.StringIO(text, newline=""), strict=True)
    if next(rows, []) != HEADER:
        raise ValueError("Cabeçalho inesperado")
    data = [row for row in rows if any(row)]
    if len(data) == 1 and data[0][0] == "SEM_PUBLICACOES" and not any(data[0][1:]):
        return []
    if not data:
        raise ValueError("Exportação incompleta")
    ids, slugs = set(), set()
    for i, row in enumerate(data, 2):
        if (len(row) != 15 or row[5] != "Publicado"
                or not re.fullmatch(r"ART-[0-9]+", row[0])
                or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", row[2])
                or row[2] in ("historia","cronologia","album","pessoas","lugares","tradicoes")
                or row[3] not in CATEGORIES or not row[1].strip() or not row[4].strip()
                or row[0] in ids or row[2] in slugs):
            raise ValueError(f"Artigo inválido na linha {i}")
        ids.add(row[0])
        slugs.add(row[2])
    return data


if __name__ == "__main__":
    with urlopen(URL, timeout=45) as response:
        articles = parse(response.read().decode("utf-8-sig"))
    Path("docs/memorias.json").write_text(json.dumps(articles, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Artigos publicados: {len(articles)}")
