# Política de Segurança — CPRB ou Folha 2027

## Como reportar uma vulnerabilidade

Use o **reporte privado de vulnerabilidade** do GitHub deste repositório
(aba *Security → Report a vulnerability*):
https://github.com/ManoelVictorD/cprb-ou-folha/security/advisories/new

Não abra issue pública com detalhe explorável antes da correção. O
`/.well-known/security.txt` do site publicado aponta para o mesmo canal.

## Escopo

Site estático no GitHub Pages + código deste repositório. Não há
back-end, banco de dados, autenticação nem coleta de dados de visitante
— receita e folha informadas ficam no navegador. A superfície é o
conteúdo publicado (integridade das regras, dos rótulos
regra/estimativa/exemplo e da conta), o CSV que o visitante importa
localmente e a cadeia de suprimentos do CI.

## Práticas aplicadas

- CSP estrita via `<meta>`, sem script/estilo inline, frame-buster,
  `referrer: no-referrer`, zero requisição de rede a partir da página;
- renderização só com `textContent` (sem `innerHTML` com dado);
  CSV importado é dado não confiável: parser com tetos, faixas
  validadas, duplicata/mês faltante rejeitados e contados, coberto
  por fuzz determinístico;
- CI bloqueante: testes, `npm audit`, Gitleaks com trava de
  configuração (A51), TruffleHog com verificação de validade, Trivy,
  Semgrep + CodeQL `security-extended` (SARIF), ZAP DAST contra o site
  publicado, OSSF Scorecard, Socket, pre-commit, SBOM, `actions.lock`
  verificado, console do navegador silencioso (A39);
- Actions de terceiros fixadas por SHA completo, permissões mínimas
  por job, timeouts, `persist-credentials: false` nos checkouts;
- Dependabot (alertas + security updates), secret scanning + push
  protection, branch protection no `main` exigindo os checks do CI;
- nenhum segredo no código nem no histórico.

## Ressalva A49 (canary)

A canary token tipo URL **não está plantada** neste repo: a criação em
canarytokens.org não pôde ser concluída nesta construção (rota web
indisponível ao executor; travamentos sem retorno registrados nos
lotes de 12/12 a 14/12/2026). Nenhuma URL de canário foi acessada. O
plantio fica registrado como pendência explícita no README e no
THREAT-MODEL — não é exceção silenciosa.

## Resposta a incidente

1. Confirmar e classificar o reporte (conteúdo publicado, rótulos de
   procedência, conta, cadeia de suprimentos ou dado de terceiro —
   este projeto não guarda dado de visitante).
2. Corrigir na mesma passada, com teste que reproduz o problema.
3. Republicar e re-verificar: CI verde no HEAD, Pages respondendo,
   console silencioso, ZAP sem finding HIGH.
4. Registrar no CHANGELOG e, se aplicável, no THREAT-MODEL.
