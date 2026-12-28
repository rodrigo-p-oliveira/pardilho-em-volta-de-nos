# Validação
Verificar limites oficiais CAOP com versão registada, geometria WGS84 e ordem longitude/latitude em GeoJSON. Não geocodificar por aproximação silenciosa. Classificar precisão: exata, aproximada, desconhecida. Comparar nome normalizado, aliases, proximidade e identidade antes de propor duplicados; nunca fundir automaticamente. Estados atuais: ativo, encerrado, por confirmar; históricos: existente, desaparecido, localização incerta (extensão proposta, ainda não suportada pelo exportador). Evidência contraditória fica pendente. Nunca declarar encerramento apenas por ausência de resultados. Publicação exige revisão humana, fonte, data ISO e regras do exportador vigente. Locais históricos ficam em revisão até existir suporte explícito.
## Etapa 2 — parecer sem publicação

Em Actions → Territorial agent (Gemini) → Run workflow, selecionar main e validate.
O comando equivalente é python -m scripts.validate_places na raiz, com google-auth,
requests, credenciais de leitura da folha e GEMINI_API_KEY no ambiente. Não guardar
credenciais ou relatórios privados no repositório.

O agente lê Places e Review Queue, consulta a relação OSM 6021239 e usa os dados
já públicos de docs/pardilho.json para os diretórios. Só nomes e etiquetas públicas
com identificadores temporários seguem para Gemini. Uma ausência no OSM não prova
encerramento. O relatório público validation-summary.json contém apenas contagens.
Localmente, agent-output/validation.csv contém os pareceres individuais. Uma falha
do modelo interrompe novos pedidos e marca a execução parcial.

A pontuação mede a evidência disponível, sem estimar probabilidades.

| Critério | Pontos possíveis |
|---|---|
| Fontes | 0 sem fonte reconhecida, 15 OSM, 18 diretório, 25 confirmação independente |
| Geografia | 0 em falta, 8 aproximada, 14 por verificar, 25 ponto exato confirmado |
| Atualidade | 0 desconhecida, 8 registo de fonte reconhecida, 20 atividade confirmada nos últimos 180 dias |
| Interesse | 0 exclusão proposta, 10 por avaliar, 15 uso público ou comercial claro |
| Consistência | 0 conflito, 5 fonte única, 15 fontes independentes concordantes |

90–100 propõe aprovação, 75–89 investigação, 50–74 revisão humana e abaixo de 50
arquivo apenas com inelegibilidade comprovada. A falta de evidência ou parecer
leva a investigação em vez de arquivo. Conflitos, duplicados ou risco privado
têm prioridade e vão para revisão humana. A distância arredondada entre pontos
é um alerta, não uma correção automática de linhas ou polígonos.

A aprovação exige evidência externa de identidade, atividade, precisão, CAOP,
uso público e direitos de reutilização. Os adaptadores dessas evidências ainda
não estão ligados. Nenhuma aprovação real é possível nesta fase. Os testes usam
evidência fictícia para verificar as condições de aprovação. A IA não pode
fornecer esses comprovativos. Não há escrita, agendamento ou publicação.

Se o Overpass falhar, usar os nomes já públicos do mapa e as etiquetas OSM
guardadas em map-tags.json. O resumo indica overpass e a data desta cópia.
A lista Map votes contém apenas índices do mapa público, categorias e códigos
de risco permitidos. Não contém dados da folha nem texto livre do modelo.
Um local sem entrada pública ou sem resposta não recebe um parecer inventado.
