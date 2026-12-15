# Pipeline de dados — CPRB ou Folha 2027

## Importar os 12 meses projetados

Formato (separador `;` ou `,`), cabeçalho obrigatório:

```
mes;receita;folha
jan;500000;150000
fev;502500;150450
...
dez;528000;155000
```

- `mes`: `jan`–`dez` ou `1`–`12`; os 12 meses são obrigatórios, sem
  duplicata — a decisão é anual, mês faltando recusa a importação.
- `receita`/`folha`: R$ do mês, sem o 13º na folha (o painel aplica
  o 13º em dezembro conforme o controle). Aceita `500000`,
  `500000.50`, `500.000,50` e `R$ 1.234,56`.
- Linhas `# comentário` e BOM são tolerados. Linha inválida é
  rejeitada e contada com motivo; nunca vira zero silencioso.
- Tetos: 200 mil caracteres e 1.000 linhas, antes de processar.

Modelo pronto: `data/modelo-importacao.csv`. Na página, a leitura é
local (nada sai do navegador). Fora dela:

```bash
node scripts/ingest.mjs meses.csv            # valida e grava JSON
node scripts/ingest.mjs meses.csv saida.json
```

## Exportar

- **CSV mês a mês** (botão na página ou `data/exemplo-meses.csv`):
  receita, folha, parcelas, custos, diferença, vencedor e acumulados,
  com as premissas (alíquota informada e percentuais) na última
  linha comentada. Células com escape anti-fórmula.
- **JSON da simulação**: parâmetros, ponto de virada, resumo e os 12
  meses, com a natureza de estimativa declarada.

Regenerar `data/` a partir do código: `npm run export-data`.
