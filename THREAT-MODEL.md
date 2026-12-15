# Modelo de Ameaças — CPRB ou Folha 2027

Site estático público (GitHub Pages), sem back-end, sem autenticação,
sem coleta de dados. O ativo principal é a **integridade da conta e a
procedência das regras** — numa decisão tributária irretratável,
exemplo disfarçado de alíquota oficial ou estimativa disfarçada de
apuração pode induzir a empresa ao regime errado por um ano inteiro.

## Ativos

- Conteúdo publicado (regras com fonte/data, rótulos
  regra/estimativa/exemplo, método e limites) e sua reputação;
- Repositório e cadeia de suprimentos do CI (Actions, dependências);
- Conta do mantenedor no GitHub;
- Navegador do visitante que importa um CSV (dado não confiável) e
  os números financeiros que ele digita (ficam locais).

## Ameaças e mitigações

| Ameaça | Mitigação |
|---|---|
| Exemplo lido como alíquota setorial oficial | Rótulo em tela, README e dados; botões de alíquota sem nome de setor; teste exige o rótulo |
| Estimativa lida como apuração/decisão | Método e limites escritos onde o número aparece; "não substitui o contador" em tela e README |
| Regra desatualizada citada como vigente | Fonte, período e data de verificação em cada cartão; percentuais editáveis; aviso para confirmar |
| Conta errada no ponto de virada | Virada analítica testada (8× mês, 6× ano com 13º), empate exato testado, fuzz de parâmetros |
| XSS via CSV importado | Só `textContent`; parser rejeita `<`/`>`; fuzz determinístico |
| CSV gigante / flood | Tetos de caracteres e linhas antes de processar |
| Injeção de fórmula no CSV exportado | Escape anti-fórmula com apóstrofo e aspas |
| Framing em site de terceiro | Frame-buster; Pages sem header, compensação registrada |
| Action trocada por tag móvel | SHA completo + `actions.lock` verificado em CI |
| Segredo commitado | Gitleaks (trava A51) + TruffleHog verificado + push protection + pre-commit |
| Console com mensagem escondida | Chromium headless com interação completa reprova qualquer mensagem (A39) |


A criação do token em canarytokens.org não pôde ser concluída nesta
construção (rota web indisponível ao executor; mesma falha registrada
nos lotes de 12/12 a 14/12/2026). Nenhuma URL de canário foi acessada.
Pendência: criar token tipo URL (nunca credencial), registrar a URL
https no README e aqui, em commit próprio. Até lá, este item está
**não cumprido e declarado** — não é exceção silenciosa nem
cumprimento fingido.

## Fora de escopo (com motivo)

- Autenticação, sessão, RLS, pagamentos, upload para servidor: não
  existem (site estático sem dado de usuário; CSV é leitura local).
- Headers de segurança por HTTP: o Pages não permite header
  customizado; compensação é CSP via `<meta>`, frame-buster e zero
  requisição de rede. Findings de header do ZAP são MEDIUM/LOW;
  HIGH bloqueia.
- Correção tributária do caso concreto: depende de enquadramento,
  atividades concomitantes e exclusões da base — fora do modelo
  declarado; o risco tratado é a estimativa ser lida como apuração.

## Cobertura por catálogo (A57–A64) — auditoria quíntupla 15/12/2026

Catálogo canônico de 40 ameaças: OWASP Top10/ASVS/API/LLM/Agentic,
MITRE ATT&CK/ATLAS, CWE Top25, SSDF, SLSA, KEV. Cobertura por superfície,
nunca absoluta. ASVS proporcional ao risco (A58); LLM/MCP N/A sem IA no
produto (A59); KEV∩inventário via alertas/Dependabot (A60); SLSA sem
release binária = N/A registrado (A61); humano: voz/vídeo não autenticam,
callback em número conhecido (A63); resposta em INCIDENT-RESPONSE (A64).
Toda vulnerabilidade, ainda que improvável, entra na matriz ou é N/A por
superfície inexistente.

| # | Ameaça (catálogo) | Aplicação | Prevenção/detecção/teste/evidência ou motivo do N/A |
|---|---|---|---|
| 1 | Broken Access Control/IDOR/BOLA | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 2 | Misconfiguration/headers/CSP | aplicável | CSP via meta sem frame-ancestors + frame-buster; ZAP baseline no CI (A43) |
| 3 | Supply chain/pacote malicioso | aplicável | lockfile + Dependabot + SCA/Socket/SBOM no CI; actions pinadas por SHA + actions.lock |
| 4 | Injection | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 5 | XSS | aplicável | renderização só textContent; CSV importado com tetos e rejeição de marcação; testes de segurança |
| 6 | SSRF | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 7 | Auth quebrada/credential stuffing | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 8 | Phishing/deepfake IA (humano) | aplicável | humano: callback em número conhecido; voz/vídeo não autenticam (A63) |
| 9 | Segredo vazado | aplicável | Gitleaks + TruffleHog + push protection + pre-commit no CI |
| 10 | Crypto fraca/JWT | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 11 | Desserialização/upload/path traversal | aplicável | CSV local não confiável: tetos de tamanho/linhas, validação e fuzz |
| 12 | XXE/zip-slip | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 13 | Rate limit/custo/DoS | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 14 | Prompt injection | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 15 | Excessive agency/tool misuse MCP | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 16 | Tool poisoning/memória/RAG | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 17 | Vazamento prompt/PII em LLM | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 18 | Modelo ML malicioso/pickle | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 19 | CI/CD poisoning/PPE | aplicável | workflows com permissions mínimas, timeout, SHA pin e CODEOWNERS (workflows + config de agente) |
| 20 | Conta bot/GitHub roubada | aplicável | conta do mantenedor: MFA/passkey e revisão de sessões (processo, INCIDENT-RESPONSE) |
| 21 | KEV sem patch | aplicável | Dependabot/alertas de vulnerabilidade monitorados; KEV∩inventário (A60) |
| 22 | Container/K8s privilegiado | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 23 | Cloud IAM/rede exposta | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 24 | IoT credencial/OTA/debug | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 25 | Mobile storage/pinning | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 26 | Desktop auto-update/segredo binário | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 27 | Insider/offboarding | aplicável | projeto de um mantenedor; acesso revogado em offboarding de colaboradores |
| 28 | Físico: tela/dispositivo | aplicável | tela/dispositivo do visitante fora do controle do site; sem dado persistido |
| 29 | Privacidade/LGPD/RIPD | aplicável | sem coleta nem dado pessoal; cálculo local no navegador (minimização) |
| 30 | Webhook replay/pagamento | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 31 | Race/TOCTOU | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 32 | DNS/domain takeover/email spoof | aplicável | Pages do GitHub; security.txt e monitoramento de uptime |
| 33 | Localhost/dev server exposto | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 34 | Extensão editor/navegador | aplicável | extensão maliciosa lê a página: sem dado sensível persistido nem segredo no cliente |
| 35 | Malware que chama LLM/agente atacante | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 36 | Data poisoning/backdoor | aplicável | dado de exemplo rotulado e regra com fonte/data; integridade testada |
| 37 | Roubo de modelo/inferência | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 38 | Backup/ransomware/restore | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 39 | Log forjado/ausente | N/A | superfície inexistente neste repo — nunca por improbabilidade |
| 40 | Licença/acessibilidade/performance | aplicável | licença MIT; acessibilidade/performance como GAP nomeado na matriz A65 quando sem evidência |

## Canary token (A49)

Tripwire de deteccao plantado neste repositorio (URL unica no README e no
THREAT-MODEL). Nunca acessar para testar — acessar dispara o alarme.

https://canarytokens.com/images/stuff/tags/j3iun4ay8gpji19096qf1uqqo/post.jsp
