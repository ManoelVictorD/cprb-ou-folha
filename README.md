# CPRB ou Folha 2027

Painel da decisão da reoneração: **optar pela CPRB em 2027 ou ficar na folha integral?** Simulação mês a mês dos dois regimes, ponto de virada, mapa de sensibilidade folha × receita, cenários e o prazo da opção — com fonte e data em cada regra.

**Demo ao vivo:** https://manoelvictord.github.io/cprb-ou-folha/

## Captura de tela

![Captura de tela da interface do projeto](tests/visual-baselines/desktop.png)

## A dor

2027 é o último ano da transição criada pela Lei nº 14.973/2024. Quem opta pela CPRB recolhe **40% da alíquota sobre a receita bruta mais 15% sobre a folha**; quem não opta volta aos **20% sobre a folha**. A opção se manifesta no pagamento da competência de janeiro — até **19/02/2027** (20/02 é sábado) —, vale para o ano inteiro e é **irretratável**. Mesmo assim, muita PME decide pela intuição, sem refazer a conta com a receita e a folha projetadas. Um erro de premissa em janeiro se repete em doze competências.

Este painel refaz a conta em segundos, mostra onde fica o ponto de virada e quanta margem de segurança existe antes de assinar uma escolha sem volta.

## O que é regra, o que é estimativa e o que é exemplo

| Parte | Natureza | Fonte |
|---|---|---|
| Cronograma 2027 (40% da alíquota + 15% sobre a folha), fim da CPRB em 2028 | **Regra** | Lei nº 14.973/2024, art. 9º-A e 9º-B da Lei nº 12.546/2011 — conferido em 15/12/2026 |
| Opção no pagamento de janeiro, irretratável no ano; prazo 19/02/2027 | **Regra + calendário** | Art. 9º, § 13, da Lei nº 12.546/2011; 20/02/2027 é sábado — conferido em 15/12/2026 |
| 13º fora da parcela sobre a folha do optante na transição | **Regra** | Art. 9º-A, § 1º — conferido em 15/12/2026 |
| Compromisso de manter ≥ 75% da média de empregados | **Regra** | Art. 4º da Lei nº 14.973/2024 — conferido em 15/12/2026 |
| Receita, folha e alíquota que abrem a tela | **Exemplo ilustrativo, rotulado** | Nenhuma: são números para a conta aparecer. A alíquota certa é a do enquadramento da empresa (arts. 7º-A e 8º-A) — este painel **não inventa alíquota setorial oficial** |
| Custos mês a mês, virada, sensibilidade, cenários | **Estimativa declarada** | Conta deste painel sobre os números informados, método abaixo |

## A conta (transparente)

- **Optante CPRB 2027** = 40% × sua alíquota × receita do mês + 15% × folha do mês.
- **Folha integral** = 20% × folha do mês; em dezembro, + 20% sobre a folha do 13º (o optante não paga os 15% sobre o 13º na transição).
- **Ponto de virada do mês típico:** folha ÷ receita = 40% × alíquota ÷ (20% − 15%) = **8 × alíquota**. Com alíquota de 4,5% (exemplo), a virada é folha = 36% da receita.
- **Ponto de virada do ano com 13º:** **6 × alíquota** (27% no exemplo), porque dezembro entra com 13 folhas de um lado e 12 do outro.

Todos os percentuais são editáveis na tela: se a lei mudar, ajuste sem esperar atualização. Receita e folha aceitam crescimento mensal composto ou os 12 meses importados por CSV.

**Fora do modelo, declarado:** só a parcela substituível entra (art. 22, I e III, da Lei nº 8.212/1991). RAT/FAP, terceiros (Sistema S), FGTS, pró-labore, atividades concomitantes com rateio, exclusões da base da CPRB e o regime da construção civil por obra ficam fora. Não substitui a apuração do contador — leve a exportação CSV/JSON para a conversa.

## O que o painel mostra

1. **Regras de 2027 com fonte**: cartões do cronograma, prazo, 13º e compromisso dos 75%, mais a tabela 2025–2028.
2. **Simulador**: receita, folha, alíquota (com exemplos ilustrativos rotulados), percentuais da transição, crescimento mensal e 13º — tudo recalculando na hora, só no navegador.
3. **Mês a mês**: gráfico de barras dos dois regimes com a diferença acumulada, tabela completa dos 12 meses e clique para detalhar.
4. **Ponto de virada**: medidor folha/receita contra as viradas do mês e do ano, receita e folha de equilíbrio em R$, fórmula escrita.
5. **Sensibilidade folha × receita**: mapa 7×7 da economia anual de optar, com o seu cenário marcado; cenários nomeados (receita −20% a +25%, folha ±15%).
6. **Checklist da decisão** antes de 19/02/2027 e **exportação** CSV/JSON; importação local dos 12 meses projetados.

## Fontes (conferidas em 15/12/2026)

| Fonte | O que fornece aqui |
|---|---|
| Lei nº 14.973, de 16/09/2024 (Planalto) | Cronograma da transição, 13º, compromisso dos 75%, fim da CPRB em 2028 |
| Desoneração da folha em 2027: CPRB ou folha? (Techware, dez/2026) | Prazo de 19/02/2027 e irretratabilidade na prática |
| Reoneração da folha em 2027 (Solidy, nov/2026) | Leitura do regime misto e do 13º fora da parcela do optante |

Links completos nos cartões do painel e em `src/data.mjs`. Regra tributária muda: confirme com o contador antes de optar.

## Como rodar

Site 100% estático, zero dependência de runtime, sem build e sem coleta de dados:

```bash
node scripts/serve.mjs 4173   # http://127.0.0.1:4173/
npm test                      # testes (node:test)
npm run console-check         # A39: console do navegador totalmente silencioso
npm run export-data           # regenera data/ a partir de src/
node scripts/ingest.mjs meses.csv   # valida CSV dos 12 meses projetados
```

Requer Node.js ≥ 24.24.0 para testes/scripts. O site roda em qualquer navegador moderno, inclusive offline a partir dos arquivos.

## Arquitetura

- `src/data.mjs` — regras reais (fonte+data obrigatórios), cronograma, exemplos rotulados, checklist.
- `src/analytics.mjs` — funções puras testáveis (custo do mês, série anual, resumo, ponto de virada analítico, sensibilidade, cenários, veredito, CSV/JSON com escape anti-fórmula).
- `src/pipeline.mjs` — parser defensivo do CSV dos 12 meses: tetos, faixas, duplicata e mês faltante rejeitados e contados.
- `src/app.mjs` — interface (só `textContent`, zero requisição de rede; CSV é leitura local).
- `data/` — exemplo mês a mês, contexto real e modelo de importação, para reuso em BI.
- `docs/architecture.md`, `docs/pipeline.md`, `docs/adversarial-test.md`.

Identidade visual própria: livro-caixa noturno — marrom-preto de papel velho, verde-livro da CPRB contra coral de carimbo da folha integral, títulos em serifada de livro contábil e números em mono de calculadora. Sem paleta de outro projeto, nada de dashboard genérico.

## Segurança


Reporte de vulnerabilidade: veja [SECURITY.md](SECURITY.md). Modelo de ameaças: [THREAT-MODEL.md](THREAT-MODEL.md). Matriz de camadas de testes (A65): [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md). Resposta a incidente: [INCIDENT-RESPONSE.md](INCIDENT-RESPONSE.md).

## O que este projeto NÃO faz

- Não informa a alíquota oficial de setor nenhum: quem informa é o usuário, pelo enquadramento da empresa.
- Não apura tributo nem substitui o contador: é estimativa declarada da parcela substituível.
- Não decide por você: mostra a conta, a virada e a margem; a opção irretratável é da empresa.
- Não coleta dado de visitante, não tem back-end, não pede cadastro: receita e folha ficam no navegador.

## Licença

MIT — veja [LICENSE](LICENSE). Os textos legais pertencem às fontes citadas; a compilação com método é aberta para reuso com atribuição.

---

Segurança da informação, LGPD, IA Aplicada, Dados, Cloud e Cybersecurity aplicados à conta da CPRB contra a folha em 2027, projeto de portfólio de Manoel Victor Duarte.

## Canary token (A49)

Tripwire de deteccao plantado neste repositorio (URL unica no README e no
THREAT-MODEL). Nunca acessar para testar — acessar dispara o alarme.

https://canarytokens.com/images/stuff/tags/j3iun4ay8gpji19096qf1uqqo/post.jsp

## Como usar

```bash
npm ci --ignore-scripts
npm run serve
```

Testes: rode a suíte do repositório antes de qualquer mudança (comando no `package.json`/CI). Contribuição: veja `CONTRIBUTING.md`.
