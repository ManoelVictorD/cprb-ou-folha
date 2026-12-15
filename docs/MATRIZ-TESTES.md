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
