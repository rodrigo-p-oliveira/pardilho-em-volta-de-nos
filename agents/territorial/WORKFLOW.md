# Processo
1. Definir âmbito, versão CAOP e fontes.
2. Descobrir candidatos por categoria e zona; registar cobertura e lacunas.
3. Cruzar evidências, coordenadas, licenças e datas.
4. Comparar com Places por ID, nome, aliases e localização.
5. Propor novos registos e alterações na Review Queue, com justificação e fonte; não substituir valores aprovados.
6. Executar validate para obter propostas de decisão. A revisão humana mantém-se antes de alterar o Sheets. Consultar VALIDATION.md.
7. Sincronização existente publica apenas registos elegíveis.
8. Produzir relatório com fontes consultadas, contagens, conflitos, lacunas e custos.
Cadência mensal: dia 1 às 05:30 UTC, em modo de simulação sem escrita no Sheets nem publicação. A execução manual validate pode escrever pareceres na folha de validação. A publicação autónoma permanece bloqueada até existirem adaptadores de evidência independente e testes integrais aprovados. Não tratar falhas de fonte como remoções. Limitar chamadas e custo por execução; interromper em erro de autorização. Não guardar segredos no repositório.