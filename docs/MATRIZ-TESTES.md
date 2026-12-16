# Matriz de camadas de testes — cprb-ou-folha (baseline A65)

Auditoria quíntupla 15/12/2026. Todas as camadas da matriz canônica
consideradas: evidência automatizada localizada no repo/CI, ou N/A
justificado por superfície inexistente (nunca por improbabilidade), ou
GAP nomeado com dono e prazo. Camada com GAP não é conformidade
declarada (revisão cética A54: auditoria quíntupla 15/12/2026); evidência sem artefato localizável vira GAP (honestidade A65).

| Camada | Estado | Evidência / motivo do N/A / GAP |
|---|---|---|
| Unidade | evidência | suíte node:test em tests/ (analytics/pipeline) no CI |
| Componente | GAP | aplicável sem evidência automatizada localizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Integração | evidência | testes de pipeline/CSV e segurança na suíte do CI |
| Contrato/API | N/A | sem API pública nem servidor |
| Sistema | evidência | fluxo completo exercitado pela suíte + demo publicada |
| E2E/UI | evidência | console silencioso A39 com Chromium headless e interação no CI |
| Acessibilidade | GAP | aplicável sem evidência automatizada localizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Visual/regressão | GAP | aplicável sem evidência automatizada localizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Performance | GAP | aplicável sem evidência automatizada localizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Carga | N/A | sem servidor sob carga de terceiros (estático) |
| Estresse | N/A | sem servidor sob carga de terceiros (estático) |
| Soak | N/A | sem servidor sob carga de terceiros (estático) |
| Spike | N/A | sem servidor sob carga de terceiros (estático) |
| Segurança SAST | evidência | CodeQL/Semgrep no CI (workflows do repo) |
| Segurança DAST | evidência | OWASP ZAP baseline no CI |
| Segurança IAST | N/A | sem runtime instrumentável em produção |
| SCA | evidência | Dependabot + auditoria de dependências no CI |
| Secret scan | evidência | Gitleaks + TruffleHog no CI |
| Fuzz | evidência | tests/fuzz.test.js na suíte do CI |
| Pentest | N/A | sem login/dados/pagamento — cético A54 cobre a superfície estática |
| Mutação | GAP | aplicável sem evidência automatizada localizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Property-based | GAP | aplicável sem evidência automatizada localizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Snapshot | GAP | aplicável sem evidência automatizada localizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Compatibilidade | GAP | aplicável sem evidência automatizada localizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Dispositivo | GAP | aplicável sem evidência automatizada localizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Responsivo | GAP | aplicável sem evidência automatizada localizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Offline/PWA | GAP | aplicável sem evidência automatizada localizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Migração/dados | N/A | sem banco de dados persistente |
| Backup/restore | N/A | sem dados persistentes do usuário |
| Caos/resiliência | GAP | aplicável sem evidência automatizada localizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Observabilidade | GAP | aplicável sem evidência automatizada localizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Aceitação/UAT | GAP | aplicável sem evidência automatizada localizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Regressão | evidência | suíte completa a cada push/PR no CI |
| Smoke/sanidade | evidência | uptime workflow (run no HEAD a re-verificar na coleta seguinte) |
| Exploratório | evidência | sessão exploratória da auditoria quíntupla 15/12/2026 |
| i18n | GAP | aplicável sem evidência automatizada localizada — dono Pôti, prazo 2026-12-21, re-verificação na auditoria seguinte (regra 23) |
| Usabilidade | evidência | interface demo testável, exportação CSV/JSON |
| Conformidade LGPD | evidência | sem coleta; THREAT-MODEL + minimização |
| Firmware/HIL | N/A | sem firmware/hardware |

GAPs abertos nesta data: Componente, Acessibilidade, Visual/regressão, Performance, Mutação, Property-based, Snapshot, Compatibilidade, Dispositivo, Responsivo, Offline/PWA, Caos/resiliência, Observabilidade, Aceitação/UAT, i18n.

## Elevação onda 5 — piso A81–A90 (baseline v2.28, regra 46, 16/12/2026)

Ferramenta real com comando que reprova, não menção. Ratchet medido:
threshold no valor atual medido (piso inteiro) ou acima; meta de subida
registrada (coverage linhas/funções ≥90, branches ≥85; mutação high=90),
próxima subida na passada seguinte sem descer o já alcançado.

| Camada | Ferramenta real + comando |
|---|---|
| Coverage threshold (A82) | node --experimental-test-coverage lines97/branches81/functions92 sobre src/analytics.mjs, src/pipeline.mjs, src/data.mjs (medido lines 97.71 branches 81.50 functions 92.11); roda no CI de push (`npm run test:coverage`) |
| Mutação (A83) | Stryker src/analytics.mjs (command runner), score medido 49.12, break=49 em stryker.conf.json; workflow agendado `elevacao.yml` |
| Axe/a11y (A84) | AGUARDANDO pausa de design 16/12 10:26 — sem mudança de interface nesta passada; dono Pôti, retomar na liberação |
| Regressão visual (A85) | AGUARDANDO pausa de design 16/12 10:26 — baseline não gerada nesta passada; dono Pôti, retomar na liberação |
| Performance (A86) | AGUARDANDO pausa de design 16/12 10:26 (budget era medido no script de UI); dono Pôti, retomar na liberação |
| Frescor (A87) | tests/frescor.test.js sobre data/contexto-real.json (fonte/período/verificadoEm + teto 365d) |
| innerHTML (A88) | zero atribuições innerHTML em src (DOM/textContent ou framework) |
| Monolito UI (A89) | nenhum arquivo de UI >800 linhas (conferido na onda 5) |
| Snapshot local (A90) | trabalho a partir do HEAD remoto confirmado via API; push com parent = HEAD da hora; snapshot local sincronizado após o push |
