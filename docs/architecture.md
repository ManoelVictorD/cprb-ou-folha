# Arquitetura — CPRB ou Folha 2027

## Decisão central: procedência ou não entra

O produto é decidir um regime tributário irretratável **sem inventar
número**. A arquitetura separa três naturezas e impede, por teste,
que uma se disfarce de outra:

```
src/data.mjs        regras REAIS da reoneração (fonte+data) +
                    cronograma, exemplos rotulados, checklist
src/analytics.mjs   funções puras: custo do mês, série anual,
                    resumo, ponto de virada analítico,
                    sensibilidade, cenários, veredito, CSV/JSON
src/pipeline.mjs    parser defensivo do CSV dos 12 meses
src/app.mjs         interface: só textContent, zero rede
data/               CSV/JSON gerados (scripts/export-data.mjs)
```

## Regras de integridade

1. **Regra tem fonte, período e data** — `validarContexto()` reprova
   cartão sem URL https ou sem data de verificação.
2. **Exemplo é rotulado** em tela, README e dados; a alíquota que
   abre a tela é ilustrativa e nenhum setor é ligado a alíquota.
3. **Estimativa declara o método e os limites** — parcela
   substituível apenas; o que fica fora está escrito onde o número
   aparece.
4. **Importado é não confiável** — parser com tetos e faixas; linha
   inválida rejeitada e contada; mês faltante recusa tudo (a decisão
   é anual).
5. **A conta é analítica e testada** — virada do mês 8× a alíquota,
   do ano com 13º 6×; empate exato e equilíbrio em R$ cobertos.

## Por que site estático sem build

Custo zero e superfície mínima: sem back-end, receita e folha da
empresa nunca saem do navegador. Zero dependência de runtime, fontes
do sistema, gráficos em SVG gerado no cliente, mapa de sensibilidade
em grade CSS. A única devDependency é `playwright-core`, para o
console silencioso (A39).

## Identidade visual

Livro-caixa noturno: marrom-preto de papel velho, verde-livro (CPRB)
contra coral de carimbo (folha integral), títulos em serifada de
livro contábil, números em mono de calculadora. Paleta própria,
distinta dos projetos irmãos — nada de dashboard genérico.

## Reuso em BI

`data/exemplo-meses.csv` (separador `;`, decimais com vírgula),
`data/exemplo-simulacao.json` e `data/contexto-real.json` abrem em
Excel/Power BI/DuckDB. Regenerar com `npm run export-data` após
editar `src/` — nunca editar o CSV à mão.
