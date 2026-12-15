# Teste adversarial — CPRB ou Folha 2027

Método: mapa de fronteiras, caça guiada e tentativa de desprova de
cada achado no código real. Superfícies: página estática, CSV
importado, controles numéricos, exportação, cadeia de suprimentos.

| Tentativa | Resultado esperado | Onde está a prova |
|---|---|---|
| Alíquota 99% / receita negativa nos controles | Valor recusado com aviso nomeado; padrão aplicado, nada silencioso | `validarParametros` + teste |
| CSV com `<script>` na célula | Linha rejeitada e contada; render só com `textContent` | `pipeline.mjs` + testes |
| CSV sem dezembro | Importação recusada nomeando o mês; simulação anterior mantida | `parseCsvMeses` + teste |
| CSV gigante (flood) | Recusado pelo teto antes de processar | `MAX_CARACTERES` + teste |
| Exportar célula `=2+2` | Escape anti-fórmula com apóstrofo | `celulaCsv` + teste |
| Parâmetros aleatórios hostis (500 rodadas) | Série finita, sem NaN/Infinity, virada nula ou finita | `tests/fuzz.test.js` |
| Custo com NaN/Infinity/string/objeto | Nunca NaN; vencedor sempre válido | `tests/fuzz.test.js` |
| CSV aleatório (300 rodadas) | Parser nunca lança; sucesso só com 12 meses válidos | `tests/fuzz.test.js` |
| Framing em site de terceiro | Frame-buster redireciona/bloqueia | `src/app.mjs` |
| Exemplo lido como oficial | Rótulo exigido por teste em tela/README/dados | `tests/security.test.js` |
| Action por tag móvel | SHA de 40 hex exigido por teste + `actions.lock` | `tests/security.test.js` |

Achados confirmados viram correção na mesma passada, com teste que
reproduz. Nenhum achado confirmado em aberto nesta versão; a canary
A49 não plantada está declarada no README/SECURITY/THREAT-MODEL.
