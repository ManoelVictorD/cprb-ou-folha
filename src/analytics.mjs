// analytics.mjs — funções puras do CPRB ou Folha (2027).
//
// MODELO (estimativa declarada, não é apuração oficial):
//   Optante CPRB 2027  = fracaoCprb × aliquotaCprb × receita
//                      + aliquotaFolhaOptante × folha
//   Folha integral     = aliquotaFolhaIntegral × folha
// Padrões 2027 (Lei nº 14.973/2024, art. 9º-A, III, da Lei
// nº 12.546/2011): fracaoCprb = 40%, folha do optante = 15%
// (75% dos 20%), folha integral = 20%. Todos editáveis na tela:
// se a lei mudar, o usuário ajusta sem esperar atualização.
// A alíquota CPRB do setor NUNCA é inventada aqui: quem informa
// é o usuário (a tela mostra exemplos ilustrativos rotulados).
//
// 13º salário: na transição, a parcela sobre a folha do optante
// NÃO incide sobre o 13º (art. 9º-A, § 1º); na folha integral,
// incide. Por isso dezembro ganha uma folha extra só no regime
// integral quando `incluirDecimoTerceiro` está ligado — é o que
// desloca o ponto de virada anual de 8× para 6× a alíquota.
//
// Fora do modelo (declarado na tela): RAT/FAP, terceiros (Sistema
// S), FGTS, pró-labore, atividades concomitantes, receita de
// exportação e demais exclusões da base da CPRB. Só a parcela
// substituível (art. 22, I e III, da Lei nº 8.212/1991) entra.

export const MESES = [
  "jan", "fev", "mar", "abr", "mai", "jun",
  "jul", "ago", "set", "out", "nov", "dez",
];
export const MESES_LONGOS = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

/** @type {{aliquotaCprbPct:number,fracaoCprbPct:number,aliquotaFolhaOptantePct:number,aliquotaFolhaIntegralPct:number,receitaMensal:number,folhaMensal:number,crescimentoReceitaPctMes:number,crescimentoFolhaPctMes:number,incluirDecimoTerceiro:boolean}} */
export const PADRAO_2027 = Object.freeze({
  aliquotaCprbPct: 4.5, // EXEMPLO ilustrativo — o usuário troca pela dele
  fracaoCprbPct: 40,
  aliquotaFolhaOptantePct: 15,
  aliquotaFolhaIntegralPct: 20,
  receitaMensal: 500000,
  folhaMensal: 150000,
  crescimentoReceitaPctMes: 0.5,
  crescimentoFolhaPctMes: 0.3,
  incluirDecimoTerceiro: true,
});

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const finito = (v) => typeof v === "number" && Number.isFinite(v);
export const arred2 = (v) => Math.round(v * 100) / 100;

export function formatarMoeda(v) {
  if (!finito(v)) return "-";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency", currency: "BRL", maximumFractionDigits: 0,
  }).format(v);
}
export function formatarMoedaCentavos(v) {
  if (!finito(v)) return "-";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency", currency: "BRL",
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  }).format(v);
}
export function formatarPct(v, casas = 1) {
  if (!finito(v)) return "-";
  return `${new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: casas, maximumFractionDigits: casas,
  }).format(v)}%`;
}
export function formatarNumero(v, casas = 0) {
  if (!finito(v)) return "-";
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: casas, maximumFractionDigits: casas,
  }).format(v);
}

// Valida e normaliza os parâmetros. Entrada inválida NÃO vira zero
// silencioso: volta em `problemas` com o campo nomeado, e o valor
// usado é o padrão 2027 (a tela mostra o aviso).
export function validarParametros(entrada = {}) {
  const p = { ...PADRAO_2027 };
  const problemas = [];
  const faixas = {
    aliquotaCprbPct: [0, 20, "alíquota CPRB"],
    fracaoCprbPct: [0, 100, "fração da CPRB em 2027"],
    aliquotaFolhaOptantePct: [0, 40, "alíquota sobre a folha do optante"],
    aliquotaFolhaIntegralPct: [0, 40, "alíquota da folha integral"],
    receitaMensal: [0, 1e12, "receita mensal"],
    folhaMensal: [0, 1e12, "folha mensal"],
    crescimentoReceitaPctMes: [-50, 50, "crescimento da receita"],
    crescimentoFolhaPctMes: [-50, 50, "crescimento da folha"],
  };
  for (const [campo, [min, max, rotulo]] of Object.entries(faixas)) {
    if (entrada[campo] === undefined) continue;
    const v = entrada[campo];
    if (!finito(v) || v < min || v > max) {
      problemas.push(`${rotulo} fora da faixa ${min} a ${max}; usado o padrão ${p[campo]}`);
    } else {
      p[campo] = v;
    }
  }
  if (entrada.incluirDecimoTerceiro !== undefined) {
    p.incluirDecimoTerceiro = entrada.incluirDecimoTerceiro === true;
  }
  return { parametros: p, problemas };
}

// Custo de UM mês nos dois regimes. `folhaDecimoTerceiro` é a folha
// extra do 13º naquele mês (dezembro); só o regime integral paga
// sobre ela no modelo da transição.
export function custoMes({ receita, folha, folhaDecimoTerceiro = 0 }, p) {
  const receitaOk = finito(receita) ? Math.max(0, receita) : 0;
  const folhaOk = finito(folha) ? Math.max(0, folha) : 0;
  const decimoOk = finito(folhaDecimoTerceiro) ? Math.max(0, folhaDecimoTerceiro) : 0;
  const parcelaReceita = receitaOk * (p.fracaoCprbPct / 100) * (p.aliquotaCprbPct / 100);
  const parcelaFolhaOptante = folhaOk * (p.aliquotaFolhaOptantePct / 100);
  const optante = parcelaReceita + parcelaFolhaOptante;
  const integral = (folhaOk + decimoOk) * (p.aliquotaFolhaIntegralPct / 100);
  return {
    receita: receitaOk,
    folha: folhaOk,
    folhaDecimoTerceiro: decimoOk,
    parcelaReceita: arred2(parcelaReceita),
    parcelaFolhaOptante: arred2(parcelaFolhaOptante),
    optante: arred2(optante),
    integral: arred2(integral),
    diferenca: arred2(integral - optante), // > 0: optante economiza
    vencedor: optante < integral ? "cprb" : optante > integral ? "folha" : "empate",
  };
}

// Série de 12 meses a partir da base + crescimento mensal composto.
// `mesesManuais` (opcional): [{receita, folha}] importado/editado —
// quando presente e completo (12), manda na série.
export function serieAnual(p, mesesManuais = null) {
  const manual = Array.isArray(mesesManuais) && mesesManuais.length === 12
    && mesesManuais.every((m) => m && finito(m.receita) && finito(m.folha));
  /** @type {Array<ReturnType<typeof custoMes> & {indice:number,mes:string,mesLongo:string,acumuladoOptante?:number,acumuladoIntegral?:number,acumuladoDiferenca?:number}>} */
  const meses = [];
  for (let i = 0; i < 12; i += 1) {
    const receita = manual
      ? mesesManuais[i].receita
      : p.receitaMensal * Math.pow(1 + p.crescimentoReceitaPctMes / 100, i);
    const folha = manual
      ? mesesManuais[i].folha
      : p.folhaMensal * Math.pow(1 + p.crescimentoFolhaPctMes / 100, i);
    const folhaDecimoTerceiro = p.incluirDecimoTerceiro && i === 11 ? folha : 0;
    meses.push({
      indice: i,
      mes: MESES[i],
      mesLongo: MESES_LONGOS[i],
      ...custoMes({ receita, folha, folhaDecimoTerceiro }, p),
    });
  }
  let acumuladoOptante = 0;
  let acumuladoIntegral = 0;
  for (const m of meses) {
    acumuladoOptante = arred2(acumuladoOptante + m.optante);
    acumuladoIntegral = arred2(acumuladoIntegral + m.integral);
    m.acumuladoOptante = acumuladoOptante;
    m.acumuladoIntegral = acumuladoIntegral;
    m.acumuladoDiferenca = arred2(acumuladoIntegral - acumuladoOptante);
  }
  return meses;
}

export function resumoAnual(meses) {
  const lista = Array.isArray(meses) ? meses : [];
  const soma = (campo) => arred2(lista.reduce((s, m) => s + (m[campo] || 0), 0));
  const totalOptante = soma("optante");
  const totalIntegral = soma("integral");
  const economia = arred2(totalIntegral - totalOptante);
  const receitaAnual = soma("receita");
  const folhaAnual = soma("folha");
  return {
    meses: lista.length,
    receitaAnual,
    folhaAnual,
    folhaDecimoTerceiro: soma("folhaDecimoTerceiro"),
    parcelaReceitaAnual: soma("parcelaReceita"),
    parcelaFolhaOptanteAnual: soma("parcelaFolhaOptante"),
    totalOptante,
    totalIntegral,
    economiaOptante: economia, // > 0: optar economiza no ano
    economiaPctSobreIntegral: totalIntegral > 0 ? (economia / totalIntegral) * 100 : null,
    vencedor: economia > 0 ? "cprb" : economia < 0 ? "folha" : "empate",
    mesesVenceCprb: lista.filter((m) => m.vencedor === "cprb").length,
    mesesVenceFolha: lista.filter((m) => m.vencedor === "folha").length,
    razaoFolhaReceitaPct: receitaAnual > 0 ? (folhaAnual / receitaAnual) * 100 : null,
    custoOptanteSobreReceitaPct: receitaAnual > 0 ? (totalOptante / receitaAnual) * 100 : null,
    custoIntegralSobreReceitaPct: receitaAnual > 0 ? (totalIntegral / receitaAnual) * 100 : null,
  };
}

// Ponto de virada analítico (mês típico, sem 13º):
//   fracao × aliquota × R + folhaOptante × F = folhaIntegral × F
//   => F/R = fracao × aliquota / (folhaIntegral − folhaOptante)
// Com os padrões 2027: 0,40 × a / 0,05 = 8 × a.
// Com 13º no ano (12 receitas, 12 folhas do optante, 13 folhas do
// integral): F/R anual de virada = 12 × 0,40 × a / (13×0,20 − 12×0,15)
// = 4,8a / 0,8 = 6 × a. A função devolve os dois, sem esconder a conta.
export function pontoDeVirada(p) {
  const fracao = p.fracaoCprbPct / 100;
  const aliquota = p.aliquotaCprbPct / 100;
  const folhaOpt = p.aliquotaFolhaOptantePct / 100;
  const folhaInt = p.aliquotaFolhaIntegralPct / 100;
  const denominadorMes = folhaInt - folhaOpt;
  const razaoMes = denominadorMes > 0 ? (fracao * aliquota) / denominadorMes : null;
  const denominadorAno = 13 * folhaInt - 12 * folhaOpt;
  const razaoAnoComDecimo = denominadorAno > 0 ? (12 * fracao * aliquota) / denominadorAno : null;
  return {
    razaoFolhaReceitaMesPct: razaoMes === null ? null : razaoMes * 100,
    razaoFolhaReceitaAnoComDecimoPct: razaoAnoComDecimo === null ? null : razaoAnoComDecimo * 100,
    multiplicadorMes: aliquota > 0 && razaoMes !== null ? razaoMes / aliquota : null,
    multiplicadorAnoComDecimo: aliquota > 0 && razaoAnoComDecimo !== null
      ? razaoAnoComDecimo / aliquota : null,
    aliquotaEfetivaReceitaPct: fracao * p.aliquotaCprbPct,
    // Para a receita/folha informadas: onde fica a virada em R$.
    receitaDeEquilibrioMensal: fracao * aliquota > 0
      ? arred2((denominadorMes * p.folhaMensal) / (fracao * aliquota)) : null,
    folhaDeEquilibrioMensal: denominadorMes > 0
      ? arred2((fracao * aliquota * p.receitaMensal) / denominadorMes) : null,
  };
}

// Sensibilidade folha × receita: multiplica a base anual por fatores
// e devolve a economia do optante em cada célula (positivo = CPRB
// vence). É o mapa de "e se a receita cair / a folha subir?".
export const FATORES_SENSIBILIDADE = [0.6, 0.8, 0.9, 1, 1.1, 1.25, 1.5];
export function sensibilidade(p, fatores = FATORES_SENSIBILIDADE) {
  const celulas = [];
  for (const fatorFolha of fatores) {
    for (const fatorReceita of fatores) {
      const variado = {
        ...p,
        receitaMensal: p.receitaMensal * fatorReceita,
        folhaMensal: p.folhaMensal * fatorFolha,
      };
      const resumo = resumoAnual(serieAnual(variado));
      celulas.push({
        fatorFolha,
        fatorReceita,
        economiaOptante: resumo.economiaOptante,
        vencedor: resumo.vencedor,
      });
    }
  }
  return celulas;
}

// Cenários nomeados sobre a receita (a folha acompanha metade do
// movimento, premissa declarada) — para decidir com margem, não no fio.
export const CENARIOS = [
  { id: "receita-cai-20", rotulo: "Receita −20% no ano", fatorReceita: 0.8, fatorFolha: 0.95 },
  { id: "receita-cai-10", rotulo: "Receita −10% no ano", fatorReceita: 0.9, fatorFolha: 0.975 },
  { id: "base", rotulo: "Base informada", fatorReceita: 1, fatorFolha: 1 },
  { id: "receita-sobe-10", rotulo: "Receita +10% no ano", fatorReceita: 1.1, fatorFolha: 1.025 },
  { id: "receita-sobe-25", rotulo: "Receita +25% no ano", fatorReceita: 1.25, fatorFolha: 1.05 },
  { id: "folha-sobe-15", rotulo: "Folha +15% (contratações)", fatorReceita: 1, fatorFolha: 1.15 },
  { id: "folha-cai-15", rotulo: "Folha −15% (cortes)", fatorReceita: 1, fatorFolha: 0.85 },
];
export function cenarios(p) {
  return CENARIOS.map((c) => {
    const variado = {
      ...p,
      receitaMensal: p.receitaMensal * c.fatorReceita,
      folhaMensal: p.folhaMensal * c.fatorFolha,
    };
    const resumo = resumoAnual(serieAnual(variado));
    return { ...c, ...resumo };
  });
}

// Veredito em linguagem simples, com a margem: decisão irretratável
// pede distância do ponto de virada, não só sinal positivo.
export function veredito(resumo, virada) {
  if (!resumo || resumo.meses !== 12) return { nivel: "sem-dado", texto: "Sem série completa para decidir." };
  const economia = resumo.economiaOptante;
  const margemPct = resumo.totalIntegral > 0 ? Math.abs(economia) / resumo.totalIntegral * 100 : 0;
  const razao = resumo.razaoFolhaReceitaPct;
  const alvo = virada?.razaoFolhaReceitaAnoComDecimoPct;
  if (economia === 0) {
    return { nivel: "empate", texto: "Empate técnico no ano: qualquer variação de receita ou folha vira o jogo. Decida pelo risco e pela operação, não pela conta." };
  }
  const quem = economia > 0 ? "Optar pela CPRB" : "Ficar na folha integral";
  const folga = margemPct >= 10 ? "com folga" : margemPct >= 3 ? "com margem moderada" : "no fio da navalha";
  const distancia = finito(razao) && finito(alvo)
    ? ` Sua folha é ${formatarPct(razao)} da receita; a virada anual (com 13º) fica em ${formatarPct(alvo)}.`
    : "";
  return {
    nivel: margemPct >= 10 ? "folga" : margemPct >= 3 ? "moderado" : "fio",
    texto: `${quem} economiza ${formatarMoeda(Math.abs(economia))} em 2027 (${formatarPct(margemPct)} do custo integral), ${folga}.${distancia} A escolha vale para o ano inteiro e não tem volta depois do pagamento de janeiro.`,
  };
}

// Dias até o prazo da opção (pagamento da competência de janeiro).
export const PRAZO_OPCAO_2027 = "2027-02-19";
export function diasAtePrazo(hoje = new Date()) {
  const alvo = new Date(`${PRAZO_OPCAO_2027}T23:59:59-03:00`);
  const base = hoje instanceof Date && !Number.isNaN(hoje.getTime()) ? hoje : new Date();
  return Math.ceil((alvo.getTime() - base.getTime()) / 86400000);
}

export function celulaCsv(valor) {
  let t = String(valor ?? "");
  if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
  return `"${t.replaceAll('"', '""')}"`;
}
const numCsv = (v) => (finito(v) ? String(arred2(v)).replace(".", ",") : "");

export function gerarCsv(meses, p) {
  const cab = "mes;receita_bruta;folha;folha_13o;cprb_parcela_receita;cprb_parcela_folha;custo_optante_cprb;custo_folha_integral;diferenca_integral_menos_optante;vencedor;acumulado_optante;acumulado_integral";
  const corpo = (Array.isArray(meses) ? meses : []).map((m) => [
    celulaCsv(`${m.mes}/2027`),
    numCsv(m.receita), numCsv(m.folha), numCsv(m.folhaDecimoTerceiro),
    numCsv(m.parcelaReceita), numCsv(m.parcelaFolhaOptante),
    numCsv(m.optante), numCsv(m.integral), numCsv(m.diferenca),
    celulaCsv(m.vencedor === "cprb" ? "CPRB" : m.vencedor === "folha" ? "Folha integral" : "Empate"),
    numCsv(m.acumuladoOptante), numCsv(m.acumuladoIntegral),
  ].join(";"));
  const rodape = p
    ? `# estimativa CPRB ou Folha 2027; aliquota_cprb_informada=${p.aliquotaCprbPct}%; fracao_2027=${p.fracaoCprbPct}%; folha_optante=${p.aliquotaFolhaOptantePct}%; folha_integral=${p.aliquotaFolhaIntegralPct}%; 13o=${p.incluirDecimoTerceiro ? "sim" : "nao"}`
    : "";
  return [cab, ...corpo, rodape].filter(Boolean).join("\n") + "\n";
}

export function gerarJson(meses, p, resumo, virada) {
  return JSON.stringify({
    projeto: "cprb-ou-folha",
    ano: 2027,
    natureza: "estimativa declarada, não é apuração oficial; alíquota CPRB informada pelo usuário",
    prazoOpcao: PRAZO_OPCAO_2027,
    parametros: p,
    pontoDeVirada: virada,
    resumo,
    meses,
  }, null, 2);
}

export function validarContexto(contexto) {
  const problemas = [];
  const ids = new Set();
  for (const item of Array.isArray(contexto) ? contexto : []) {
    if (!item?.id || ids.has(item.id)) problemas.push(`id ausente/duplicado: ${item?.id}`);
    ids.add(item?.id);
    if (!item?.rotulo) problemas.push(`${item?.id}: sem rótulo`);
    if (!item?.periodo) problemas.push(`${item?.id}: sem período`);
    if (!item?.fonte?.url?.startsWith("https://")) problemas.push(`${item?.id}: fonte sem URL https`);
    if (!item?.fonte?.verificadoEm) problemas.push(`${item?.id}: fonte sem data de verificação`);
  }
  return problemas;
}

export { clamp };
