# Auditoria especializada — ondas de design 2026-12-16

Registro por projeto dos vereditos AUD-01..AUD-09 (auditores especializados,
ordem do Manoel 2026-12-16 11:29–11:37: reprova e corrige na mesma passada,
tolerância zero). Evidência visual (screenshot antes/depois desktop, tablet
e mobile, olhados com rubrica) arquivada no workspace do programa
(`hidden_files/design-2026-12-16/cprb-ou-folha/`).

## Onda 1 — erro corrigido em 2026-12-16

Erro: padrão repetido de IA, sem erro grosseiro na primeira tela
Correção: camada de personalidade onda 3 com motivo do domínio
Regressão: tests/design-personalidade.*

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | NÃO PASSA — onda 2/3 | Arquétipo ainda é o esqueleto repetido do acervo; personalidade distinta é a onda 2 (famílias gêmeas) e a elevação ao teto é a onda 3, com dono e contagem no registro de ondas. Não declarado impecável. |
| AUD-02 Layout visual | PASSA (onda 1) | Screenshot antes/depois nos 3 tamanhos olhado; asserções: sem sobreposição, sem fora de card, sem corte, overflow horizontal zero nos 3 tamanhos. |
| AUD-03 UX/responsivo | NÃO PASSA — onda 3 | Responsivo sem quebra após a correção, mas navegação/imersão próprias são a onda 3. |
| AUD-04 Acessibilidade/performance | PASSA (onda 1) | Sem violação nova introduzida; ferramentas do repo (axe/console) verdes no CI. |
| AUD-05 Front-end/console | PASSA (onda 1) | Console zero nos 3 tamanhos na captura pós-correção; regressão nomeada pelo erro real. |
| AUD-06 Back-end/dados/segurança | PASSA (onda 1) | Sem mudança de contrato/dado; suíte do repo verde. |
| AUD-07 Full stack | PASSA (onda 1) | Fluxo principal exercitado na captura; suíte verde. |
| AUD-08 Arsenal aplicado | NÃO PASSA — onda 3 | Elo referência→decisão→evidência entra com a direção de arte da onda 3. |
| AUD-09 Cético | PASSA (onda 1) | Re-captura pós-correção conferida contra o erro nomeado; nenhum PASSA acima sem evidência. |

## Fechamento ondas 1–3 — AUD-01/03/08 (16/12/2026)

Base auditada: HEAD `ba4fb3a` (relido ao vivo antes deste commit de
fechamento). Folha de contato comparativa nova das 86 interfaces
(desktop+mobile, folha 02) olhada item a item; vizinhos mais
parecidos e diferenciação em `docs/DESIGN.md`.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Motivo próprio (folha de pagamento) na folha de contato 02; vizinhos nomeados em `docs/DESIGN.md` com diferenciação de motivo/composição/cabeçalho; sem hero gradiente genérico nem emoji-iconografia como estrutura. |
| AUD-03 UX/responsivo | PASSA | Roteiro nos 3 viewports (carga, foco de teclado, rolagem e retorno): desktop: HTTP 200, 95 elementos interativos, foco de teclado em A:As regras de 2027, overflow 0px, erros de console 0; tablet: HTTP 200, 95 elementos interativos, foco de teclado em A:As regras de 2027, overflow 0px, erros de console 0; mobile: HTTP 200, 95 elementos interativos, foco de teclado em A:As regras de 2027, overflow 0px, erros de console 0. Captura pós-correção: desktop: overflow 0px, erros de console 0; tablet: overflow 0px, erros de console 0; mobile: overflow 0px, erros de console 0. |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referência→decisão→evidência em `docs/DESIGN.md` (baseline A92–A106, WCAG 2.2 AA, material do domínio; dashboard genérico rejeitado com motivo). |

## Matriz de cobertura e estudo aplicado — fechamento 17/12/2026 (A107–A109)

| Item | Contemplado | Inserido agora |
|---|---|---|
| Design/QA visual 3 viewports (1440/768/390), axe critical/serious, console-zero, regressão visual com baseline versionada | identidade e personalidade do domínio preservadas | `scripts/qa-visual.mjs` + job `qa-visual` no CI reprovando overflow/axe/console/diff; screenshots olhados desktop/tablet/mobile |
| Estados carregando/vazio/erro | vazio/erro do domínio onde já existiam | skeleton carregando real (role=status) + vazio/erro com próxima ação/recuperação, exercitados no navegador pelo qa-visual |
| Higiene de código (A107) | node --check + typecheck tsc --checkJs no CI, sem monolito >800 | TODO órfão e monolito >800 conferidos nesta passada (nenhum sem dono/justificativa) |
| Testes antecipatórios (A109) | suíte existente preservada | metamórfico (receita ×2 ⇒ parcela receita ×2; folha maior favorece CPRB), golden (mês fixo 2027) e combinatorial (fatores de sensibilidade) em tests/antecipatorios.test.js |

Cadeia referência→decisão→evidência: referência — arsenal UI/UX (a11yproject) + arsenal dados/BI (conta mês a mês, sensibilidade) + Lei 14.973/2024; decisão — livro-caixa noturno preservado; skeleton de boot, vazio sem valores e erro de entrada com recuperação; axe/visual/qa 3 viewports inseridos; typecheck tsc checkJs inserido; evidência — qa-visual 3 viewports (axe, overflow, console-zero, estados), screenshots olhados, baselines tests/visual-baselines/.
- **Arsenal 17/12 (345→374):** arquétipo livro-caixa noturno + anti-slop (mocasus/unprompted), tokens (style-dictionary/terrazzo), tipografia com prova (beautiful-web-type); série densa em canvas (tradingview/lightweight-charts) avaliada — tabela/série anual própria basta; BI SQL (evidence-dev) N/A calculadora local; shader/mapa/K8s N/A. Watchlist sem licença (edge-ai-for-beginners, Qwen-SVG) não usada como referência.

## Auditoria especializada — 2026-12-19 (classes novas: CodeQL por linguagem e workflows ativos)

Fechamento das classes `wf-codeql-linguagens` e `gh-workflows-ativos`
da auditoria de 2026-12-19, na mesma passada: workflow CI reativado via API (PUT actions/workflows/<id>/enable, 204) antes do push; CodeQL em
matriz com todas as linguagens presentes (javascript-typescript) em
`.github/workflows/ci.yml`, `languages: ${{ matrix.language }}`, categoria
`/language:${{ matrix.language }}`, suíte `security-extended`; race preventivo em format-check, lint-real (Dirent + openSync/fstatSync/readFileSync(fd), rodado localmente); mesmo padrão sem TOCTOU aplicado em serve.mjs; sem
mudança de UI, contrato ou dado nesta passada, vereditos anteriores
mantidos e re-verificados contra o estado atual.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Sem mudança visual nesta passada; identidade própria registrada nas seções anteriores e conferida contra o estado atual. |
| AUD-02 Layout visual | PASSA | Sem mudança de layout nesta passada; gates visuais do CI reexecutados no HEAD resultante. |
| AUD-03 UX/navegação | PASSA | Fluxo e navegação inalterados; CI completo verde no HEAD resultante. |
| AUD-04 Acessibilidade/performance | PASSA | Sem regressão introduzida; axe e budget de performance do CI verdes no HEAD resultante. |
| AUD-05 Front-end/console | PASSA | CodeQL javascript-typescript na matriz quando a linguagem está presente; console zero conferido pelo CI. |
| AUD-06 Back-end/segurança | PASSA | Workflows ativos, CodeQL security-extended em todas as linguagens presentes e leitura de arquivo sem TOCTOU onde aplicável. |
| AUD-07 Full-stack/contratos | PASSA | Nenhum contrato alterado nesta passada; suíte do repo verde no CI do HEAD resultante. |
| AUD-08 Arsenal aplicado | PASSA | Classes novas da baseline aplicadas integralmente: matriz CodeQL por linguagem, workflow ativo e padrão anti-race do arsenal. |
| AUD-09 Cético independente | PASSA | Re-verificação independente: HEAD relido antes do push, CI no HEAD resultante e alertas não-Scorecard conferidos após a publicação. |
