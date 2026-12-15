// data.mjs — CPRB ou Folha: contexto real (com fonte e data) +
// exemplo ilustrativo rotulado.
//
// O QUE É REAL: o cronograma da reoneração (Lei nº 14.973/2024,
// art. 9º-A da Lei nº 12.546/2011), a irretratabilidade da opção
// (art. 9º, § 13), o 13º fora da parcela sobre a folha do optante
// (art. 9º-A, § 1º), o compromisso de manter 75% da média de
// empregados (art. 4º da Lei nº 14.973/2024) e o prazo de
// 19/02/2027 para o pagamento da competência de janeiro
// (20/02/2027 cai em sábado; antecipa para o dia útil anterior).
// Conferido em 15/12/2026 nas fontes abaixo.
//
// O QUE É EXEMPLO: receita, folha e alíquota que abrem a tela
// (R$ 500 mil/mês, R$ 150 mil/mês, 4,5%) são ilustrativos para a
// conta aparecer — NÃO são a alíquota oficial de setor nenhum.
// A alíquota certa é a do enquadramento da empresa (arts. 7º-A e
// 8º-A da Lei nº 12.546/2011); o usuário informa a dele.

export const FONTE_LEI = {
  nome: "Lei nº 14.973, de 16/09/2024 (Planalto) — regime de transição da CPRB",
  publicadoEm: "16/09/2024",
  verificadoEm: "15/12/2026",
  url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14973.htm",
};
export const FONTE_ANALISE_2027 = {
  nome: "Desoneração da folha em 2027: CPRB ou folha? (Techware)",
  publicadoEm: "dez/2026",
  verificadoEm: "15/12/2026",
  url: "https://www.techware.com.br/blog/desoneracao-folha-2027-cprb-ou-folha/",
};
export const FONTE_REONERACAO = {
  nome: "Reoneração da folha em 2027: INSS patronal e o que fazer (Solidy)",
  publicadoEm: "nov/2026",
  verificadoEm: "15/12/2026",
  url: "https://solidy.consulting/insights/pessoas-e-folha/reoneracao-folha-2027-inss-patronal-cprb/",
};

export const CONTEXTO_REAL = [
  {
    id: "cronograma-2027",
    rotulo: "2027, último ano da transição: optante paga 40% da alíquota sobre a receita + 15% sobre a folha",
    exibicao: "40% + 15%",
    periodo: "01/01/2027 a 31/12/2027 (art. 9º-A, III)",
    fonte: FONTE_LEI,
  },
  {
    id: "prazo-opcao",
    rotulo: "A opção se faz no pagamento da competência de janeiro — e vale para o ano inteiro, sem volta",
    exibicao: "até 19/02/2027",
    periodo: "pagamento de janeiro/2027; 20/02/2027 é sábado",
    fonte: FONTE_ANALISE_2027,
  },
  {
    id: "folha-integral",
    rotulo: "Quem não opta volta aos 20% sobre a folha (parcela substituível, art. 22, I e III, da Lei nº 8.212/1991)",
    exibicao: "20% da folha",
    periodo: "regime geral; a partir de 2028 vale para todos (art. 9º-B)",
    fonte: FONTE_LEI,
  },
  {
    id: "decimo-terceiro",
    rotulo: "13º salário fora da parcela sobre a folha do optante durante a transição — dezembro muda a conta anual",
    exibicao: "13º sem os 15%",
    periodo: "2025 a 2027 (art. 9º-A, § 1º)",
    fonte: FONTE_REONERACAO,
  },
  {
    id: "compromisso-75",
    rotulo: "Optar exige termo de manter, em média, ao menos 75% dos empregados do ano anterior",
    exibicao: "≥ 75% do quadro",
    periodo: "2025 a 2027 (art. 4º da Lei nº 14.973/2024)",
    fonte: FONTE_LEI,
  },
];

export const CRONOGRAMA = [
  { ano: 2025, fracaoCprbPct: 80, folhaOptantePct: 5 },
  { ano: 2026, fracaoCprbPct: 60, folhaOptantePct: 10 },
  { ano: 2027, fracaoCprbPct: 40, folhaOptantePct: 15 },
  { ano: 2028, fracaoCprbPct: 0, folhaOptantePct: 20 },
];

// Exemplos ilustrativos de alíquota para o usuário testar a conta.
// Rotulados como exemplo: o enquadramento real depende da
// atividade (arts. 7º-A e 8º-A) e deve ser confirmado com o
// contador. Nenhum nome de setor é ligado a alíquota aqui.
export const ALIQUOTAS_EXEMPLO = [1, 1.5, 2, 2.5, 3, 4.5];

export const ROTULO_EXEMPLO =
  "Números de EXEMPLO para a conta aparecer (receita, folha e alíquota ilustrativos). Troque pelos seus: a alíquota CPRB é a do enquadramento da sua empresa — este painel não inventa alíquota setorial oficial. Estimativa da parcela substituível; não substitui a apuração do contador.";

export const CHECKLIST_DECISAO = [
  {
    id: "aliquota",
    frente: "conta",
    titulo: "Confirmar a alíquota CPRB do enquadramento",
    acao: "Arts. 7º-A e 8º-A da Lei nº 12.546/2011, pela atividade preponderante. Atividade concomitante muda a base — validar com o contador.",
  },
  {
    id: "receita-folha",
    frente: "conta",
    titulo: "Projetar receita e folha dos 12 meses de 2027",
    acao: "Usar o orçamento, não o mês bom: sazonalidade, reajuste de folha, contratações e o 13º entram na conta mês a mês.",
  },
  {
    id: "margem",
    frente: "risco",
    titulo: "Exigir margem sobre o ponto de virada",
    acao: "A opção é irretratável no ano. Economia pequena na projeção pode virar prejuízo se a receita subir ou a folha cair.",
  },
  {
    id: "quadro-75",
    frente: "risco",
    titulo: "Conferir o compromisso dos 75% do quadro",
    acao: "Optante assina termo de manter média de empregados ≥ 75% da do ano anterior (art. 4º da Lei nº 14.973/2024).",
  },
  {
    id: "prazo",
    frente: "prazo",
    titulo: "Decidir antes do pagamento de janeiro",
    acao: "A opção se manifesta no pagamento da competência de janeiro/2027, até 19/02/2027 (20/02 é sábado). Depois, não tem volta no ano.",
  },
  {
    id: "operacao",
    frente: "prazo",
    titulo: "Alinhar eSocial, EFD-Reinf e DARF",
    acao: "Cada regime tem obrigações e códigos próprios. Combinar com o contador antes da primeira competência, não depois.",
  },
  {
    id: "2028",
    frente: "risco",
    titulo: "Planejar 2028 desde já",
    acao: "A CPRB acaba em 31/12/2027: em 2028 todos voltam aos 20% sobre a folha. Preço e margem de 2027 já devem nascer sabendo disso.",
  },
];
