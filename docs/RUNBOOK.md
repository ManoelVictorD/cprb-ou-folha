# Runbook de operação: CPRB ou Folha 2027

Procedimento de operação derivado do README, dos workflows em
`.github/workflows/` e de `docs/ROLLBACK.md` e `docs/SLO.md` deste
repositório. Sem endpoint, contato ou etapa inventados: o que não
existe aqui não está neste roteiro.

## Escopo

Painel da decisão da reoneração em 2027: simulação mês a mês da CPRB contra a folha integral, ponto de virada, mapa de sensibilidade, cenários e prazo da opção, com fonte e data em cada regra. Não substitui a apuração do contador, conforme o README.

## Subida local

- `npm ci --ignore-scripts` e `npm run serve` servem o painel em
  `http://127.0.0.1:4173/` (equivalente a `node scripts/serve.mjs 4173`).
- Verificação: `npm test` e `npm run console-check`, que confere o
  console do navegador totalmente silencioso.
- `npm run export-data` regenera `data/` a partir de `src/`.

## Publicação

- Push na `main` dispara `.github/workflows/pages.yml` (Deploy GitHub
  Pages), publicando https://manoelvictord.github.io/cprb-ou-folha/ .
- Release sai por tag no padrão `v*.*.*`, pelo workflow `release.yml`,
  com o SBOM anexado à release.

## Saúde e verificação

- `uptime.yml` roda de hora em hora contra o site publicado e abre
  uma única issue de alerta em falha; `docs/SLO.md` fixa orçamento de
  erro mensal de 1% das verificações de uptime.
- Saúde do conteúdo: regra exibida sempre com fonte e data (Lei
  14.973/2024, conferida em 15/12/2026) e exemplo ilustrativo rotulado
  como exemplo, nunca como alíquota setorial oficial.

## Incidente

- Regra ou prazo errados são o incidente grave, porque a opção pela CPRB é irretratável no ano e vence no pagamento de janeiro, até 19/02/2027: corrija a regra com a fonte nova e teste, regenere os dados e republique na mesma passada, sem apresentar estimativa do painel como apuração fiscal.
- Registre o que foi observado, o commit em produção e o horário
  antes de corrigir; correção entra pelo fluxo normal, com CI verde,
  nunca por edição direta no artefato publicado.
- Vulnerabilidade ou segredo exposto nunca vai para issue pública:
  siga o canal privado de `SECURITY.md` e o roteiro de
  `INCIDENT-RESPONSE.md` quando ele existir na raiz.

## Rollback

- Identifique a última release ou tag boa em GitHub Releases.
- Restaure o artefato dela (no Pages, redeploy do commit da tag; em
  serviço ou binário, a imagem ou o instalador da release), sem tocar
  dado do usuário, conforme `docs/ROLLBACK.md`.
- Verifique depois da restauração: página ou serviço abrindo, console
  limpo e suíte verde no commit restaurado.
- Registre causa e correção no `CHANGELOG.md` antes de nova release.

## Contatos e papéis

- Mantenedor: conta `ManoelVictorD` no GitHub, dona deste repositório.
- Dúvida de uso e bug: templates de issue do repositório, sem dado
  pessoal nem segredo, conforme `SUPPORT.md`.
- Segurança: somente o relato privado descrito em `SECURITY.md`.
- Não há plantão, telefone nem e-mail de suporte publicados neste
  repositório; não prometa prazo de resposta que não esteja em
  `SUPPORT.md` ou `docs/SLO.md`.
