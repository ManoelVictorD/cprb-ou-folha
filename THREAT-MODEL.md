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

## Canary (A49) — NÃO plantada, ressalva explícita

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
