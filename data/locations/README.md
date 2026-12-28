# Localizações de Pardilhó

Inventário público de locais não residenciais. A base privada editável é a fonte de trabalho; este diretório contém apenas dados destinados à publicação.

## Contrato GeoJSON

`places.geojson` é uma FeatureCollection de pontos WGS84, com coordenadas [longitude, latitude]. Cada Feature deve ter um ID estável e propriedades `name`, `category_id`, `subcategory`, `description`, `address`, `website`, `source_urls` e `last_verified` (ISO 8601). Campos opcionais desconhecidos ficam nulos. A categoria deve existir em `categories.json`.

Publicar apenas locais ativos, aprovados, com coordenadas verificadas e fonte identificada. Excluir habitações individuais, dados pessoais, notas internas e submissões pendentes. Não inventar coordenadas. Respeitar licenças e atribuição das fontes, incluindo OSM quando aplicável.

A coleção começa vazia até à validação dos registos. Sincronização e integração com o mapa ainda por implementar.
