# Changelog — CPRB ou Folha 2027

## 1.0.0 — 2026-12-15

- Painel da decisão da reoneração 2027: regras reais com fonte e data
  (Lei nº 14.973/2024: optante paga 40% da alíquota sobre a receita +
  15% sobre a folha; folha integral 20%; opção irretratável no
  pagamento de janeiro, até 19/02/2027; 13º fora da parcela do
  optante; compromisso de 75% do quadro), conferidas em 15/12/2026.
- Simulador com receita, folha, alíquota e percentuais editáveis
  (exemplos de alíquota rotulados, sem inventar alíquota setorial),
  crescimento mensal composto, 13º em dezembro e importação local
  dos 12 meses por CSV validado.
- Mês a mês completo: gráfico dos dois regimes com diferença
  acumulada, tabela dos 12 meses, veredito com margem.
- Ponto de virada analítico (mês: 8× a alíquota; ano com 13º: 6×),
  medidor folha/receita, receita e folha de equilíbrio em R$.
- Sensibilidade folha × receita 7×7, cenários nomeados, checklist
  da decisão e exportação CSV/JSON com premissas declaradas.
- Site estático sem build, zero dependência de runtime, identidade
  própria (livro-caixa noturno: verde-livro × coral de carimbo,
  serifada contábil + mono de calculadora), CSP estrita, console
  silencioso verificado, CI completo de segurança e Pages.
- Ressalva A49: canary não plantada (criação não concluída nesta
  construção); registrado no README, SECURITY e THREAT-MODEL.
