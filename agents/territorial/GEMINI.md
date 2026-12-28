# Execução inicial (Gemini)

Projeto Google AI Studio Pardilho: Free tier. Usa Gemini 3.5 Flash Lite sem ferramentas pagas, até quatro pedidos de classificação por execução, com pausas de 15 segundos; para em qualquer erro de API. A chave está em GitHub Actions Secrets (GEMINI_API_KEY), nunca no código.

Em Actions → Territorial agent (Gemini) → Run workflow → smoke, testar a API com um café fictício. Em seguida usar discover: consulta a área administrativa OSM chamada Pardilhó, obtém locais nomeados com tags de interesse público, lê Places por identidade federada **somente para excluir duplicados**, classifica os candidatos com Gemini e gera o artefacto territorial-review (CSV no formato Review Queue e relatório JSON). O ficheiro contém só dados públicos de OSM, não dados privados de Sheets. O revisor pode importar propostas ainda não existentes, confirmar coordenadas/CAOP, cruzar fontes e aprovar manualmente. Não importa nem publica automaticamente. OSM/ODbL: https://www.openstreetmap.org/copyright.

Esta versão é um piloto, não um inventário completo. A geometria OSM não substitui CAOP; centros de geometrias são aproximados. Não verifica que o local continua aberto, não faz Google Search/Maps grounding nem cobre património desaparecido. A cadência mensal e a integração de escrita na Review Queue ficam desligadas até o teste e a definição de permissões de escrita mínimas. 
