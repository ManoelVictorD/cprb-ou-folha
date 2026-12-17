// app.mjs — interface do CPRB ou Folha 2027.
// Só textContent/createElement (zero innerHTML com dado), zero rede
// (CSP connect-src 'none'): CSV é leitura local, export é Blob local.
import {
  ALIQUOTAS_EXEMPLO, CHECKLIST_DECISAO, CONTEXTO_REAL, CRONOGRAMA, ROTULO_EXEMPLO,
} from "./data.mjs";
import {
  FATORES_SENSIBILIDADE, cenarios, diasAtePrazo, formatarMoeda, formatarNumero,
  formatarPct, gerarCsv, gerarJson, pontoDeVirada, resumoAnual, sensibilidade,
  serieAnual, validarParametros, veredito,
} from "./analytics.mjs";
import { parseCsvMeses } from "./pipeline.mjs";

// Frame-buster (Pages sem header frame-ancestors).
if (window.top !== window.self) {
  try { window.top.location.href = window.self.location.href; }
  catch { document.body.textContent = "Conteúdo bloqueado em frame de terceiro."; }
}

/** @param {string} id @returns {HTMLInputElement & HTMLElement} */
const $ = (id) => /** @type {HTMLInputElement & HTMLElement} */ (document.getElementById(id));
const el = (tag, classe, texto) => {
  const n = document.createElement(tag);
  if (classe) n.className = classe;
  if (texto !== undefined) n.textContent = texto;
  return n;
};
const svgEl = (tag, attrs = {}) => {
  const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
  return n;
};

let mesesManuais = null; // CSV importado (12 meses) ou null = base+crescimento
let mesSelecionado = 11; // dezembro: o mês do 13º

function lerParametros() {
  const numero = (id) => {
    const v = Number($(id).value.replace(",", "."));
    return Number.isFinite(v) ? v : undefined;
  };
  return validarParametros({
    receitaMensal: numero("receita"),
    folhaMensal: numero("folha"),
    aliquotaCprbPct: numero("aliquota"),
    fracaoCprbPct: numero("fracao"),
    aliquotaFolhaOptantePct: numero("folha-optante"),
    aliquotaFolhaIntegralPct: numero("folha-integral"),
    crescimentoReceitaPctMes: numero("cresc-receita"),
    crescimentoFolhaPctMes: numero("cresc-folha"),
    incluirDecimoTerceiro: $("decimo").checked,
  });
}

function preencherContexto() {
  const dias = diasAtePrazo();
  $("prazo-chip").textContent = dias > 0
    ? `Prazo da opção: pagamento de janeiro/2027 até 19/02/2027 — faltam ${formatarNumero(dias)} dias. Depois, a escolha vale para o ano inteiro.`
    : "Prazo da opção de 2027: 19/02/2027 (pagamento da competência de janeiro). Confira o calendário oficial vigente.";
  $("aviso-origem").textContent = mesesManuais
    ? "Meses IMPORTADOS por você nesta sessão (CSV local) substituem a base + crescimento. Alíquota e percentuais continuam os dos controles. Nada saiu do navegador."
    : ROTULO_EXEMPLO;
  const wrap = $("contexto-kpis");
  wrap.replaceChildren();
  for (const item of CONTEXTO_REAL) {
    const card = el("article", `kpi ${item.id === "prazo-opcao" ? "kpi-folha" : "kpi-cprb"}`);
    card.append(el("p", "kpi-valor", item.exibicao), el("p", "kpi-rotulo", item.rotulo));
    const fonte = el("p", "fonte", `${item.periodo} · `);
    const a = el("a", null, item.fonte.nome);
    a.href = item.fonte.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    fonte.append(a, document.createTextNode(` · publicado ${item.fonte.publicadoEm}, verificado ${item.fonte.verificadoEm}`));
    card.append(fonte);
    wrap.append(card);
  }
  const corpo = document.querySelector("#tabela-cronograma tbody");
  corpo.replaceChildren();
  const leituras = {
    2025: "transição começa", 2026: "ano atual da transição",
    2027: "último ano com escolha — este painel", 2028: "CPRB acaba: 20% para todos",
  };
  for (const linha of CRONOGRAMA) {
    const tr = el("tr", linha.ano === 2027 ? "destaque" : null);
    tr.append(
      el("td", "num", String(linha.ano)),
      el("td", "num", linha.fracaoCprbPct === 0 ? "—" : `${linha.fracaoCprbPct}% da alíquota`),
      el("td", "num", `${linha.folhaOptantePct}%`),
      el("td", null, leituras[linha.ano]),
    );
    corpo.append(tr);
  }
  $("contexto-fonte").textContent =
    "Cronograma: Lei nº 14.973/2024, art. 9º-A da Lei nº 12.546/2011. Prazo de 19/02/2027: pagamento da competência de janeiro (20/02/2027 é sábado). Conferido em 15/12/2026 — regra tributária muda: confirme com o contador antes de optar.";
}

function detalheMes(m) {
  return `${m.mesLongo}/2027 · receita ${formatarMoeda(m.receita)} · folha ${formatarMoeda(m.folha)}`
    + `${m.folhaDecimoTerceiro ? ` + 13º de ${formatarMoeda(m.folhaDecimoTerceiro)} (só a folha integral paga sobre ele)` : ""}`
    + ` · optante ${formatarMoeda(m.optante)} (receita ${formatarMoeda(m.parcelaReceita)} + folha ${formatarMoeda(m.parcelaFolhaOptante)})`
    + ` · integral ${formatarMoeda(m.integral)} · diferença ${formatarMoeda(m.diferenca)}`
    + ` · acumulado da diferença ${formatarMoeda(m.acumuladoDiferenca)}`;
}

function renderizarGrafico(meses) {
  const wrap = $("grafico-meses");
  wrap.replaceChildren();
  const W = 1080; const H = 340; const padL = 74; const padR = 74; const padT = 22; const padB = 38;
  const maxBarra = Math.max(1, ...meses.map((m) => Math.max(m.optante, m.integral)));
  const acum = meses.map((m) => m.acumuladoDiferenca);
  const acumMax = Math.max(0, ...acum); const acumMin = Math.min(0, ...acum);
  const faixaAcum = Math.max(1, acumMax - acumMin);
  const xGrupo = (i) => padL + ((i + 0.5) / 12) * (W - padL - padR);
  const larguraGrupo = (W - padL - padR) / 12;
  const larguraBarra = Math.min(26, larguraGrupo / 2 - 4);
  const yBarra = (v) => padT + (1 - v / maxBarra) * (H - padT - padB);
  const yAcum = (v) => padT + (1 - (v - acumMin) / faixaAcum) * (H - padT - padB);
  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Gráfico mês a mês: custo do optante CPRB contra folha integral, com a diferença acumulada" });
  for (const frac of [0, 0.5, 1]) {
    const v = maxBarra * frac;
    const tx = svgEl("text", { x: 4, y: yBarra(v) + 4, class: "eixo" });
    tx.textContent = formatarMoeda(v);
    svg.append(tx);
  }
  const txAcum = svgEl("text", { x: W - padR + 8, y: padT + 4, class: "eixo" });
  txAcum.textContent = "acumulado";
  svg.append(txAcum);
  svg.append(svgEl("line", { x1: padL, x2: W - padR, y1: yAcum(0), y2: yAcum(0), class: "linha-zero" }));
  meses.forEach((m, i) => {
    const barras = [
      { valor: m.optante, classe: "barra-cprb", dx: -larguraBarra - 2 },
      { valor: m.integral, classe: "barra-folha", dx: 2 },
    ];
    for (const b of barras) {
      const rect = svgEl("rect", {
        x: xGrupo(i) + b.dx, y: yBarra(b.valor), width: larguraBarra,
        height: Math.max(2, (H - padB) - yBarra(b.valor)), class: b.classe,
      });
      const titulo = svgEl("title");
      titulo.textContent = detalheMes(m);
      rect.append(titulo);
      rect.addEventListener("click", () => { mesSelecionado = i; renderizarTudo(false); });
      svg.append(rect);
    }
    const rotulo = svgEl("text", { x: xGrupo(i) - 11, y: H - 14, class: "eixo" });
    rotulo.textContent = m.mes;
    svg.append(rotulo);
  });
  const pontos = meses.map((m, i) => `${xGrupo(i)},${yAcum(m.acumuladoDiferenca)}`).join(" ");
  svg.append(svgEl("polyline", { points: pontos, class: "linha-acumulado" }));
  meses.forEach((m, i) => {
    const p = svgEl("circle", {
      cx: xGrupo(i), cy: yAcum(m.acumuladoDiferenca),
      r: i === mesSelecionado ? 6 : 3.5, class: "ponto-acumulado",
    });
    const titulo = svgEl("title");
    titulo.textContent = detalheMes(m);
    p.append(titulo);
    p.addEventListener("click", () => { mesSelecionado = i; renderizarTudo(false); });
    svg.append(p);
  });
  wrap.append(svg);
  $("grafico-detalhe").textContent = detalheMes(meses[mesSelecionado]);
}

function renderizarTabela(meses) {
  const corpo = document.querySelector("#tabela-meses tbody");
  corpo.replaceChildren();
  meses.forEach((m, i) => {
    const tr = el("tr", i === mesSelecionado ? "destaque" : null);
    const pilula = el("span", `pilula ${m.vencedor}`,
      m.vencedor === "cprb" ? "CPRB" : m.vencedor === "folha" ? "Folha" : "Empate");
    const tdVence = el("td");
    tdVence.append(pilula);
    tr.append(
      el("td", null, `${m.mes}/2027${m.folhaDecimoTerceiro ? " (+13º)" : ""}`),
      el("td", "num", formatarMoeda(m.receita)),
      el("td", "num", formatarMoeda(m.folha)),
      el("td", "num", formatarMoeda(m.parcelaReceita)),
      el("td", "num", formatarMoeda(m.parcelaFolhaOptante)),
      el("td", "num", formatarMoeda(m.optante)),
      el("td", "num", formatarMoeda(m.integral)),
      el("td", "num", formatarMoeda(m.diferenca)),
      tdVence,
      el("td", "num", formatarMoeda(m.acumuladoDiferenca)),
    );
    corpo.append(tr);
  });
}

function renderizarVirada(p, resumo, virada) {
  const wrap = $("medidor-virada");
  wrap.replaceChildren();
  const razao = resumo.razaoFolhaReceitaPct ?? 0;
  const alvoMes = virada.razaoFolhaReceitaMesPct;
  const alvoAno = virada.razaoFolhaReceitaAnoComDecimoPct;
  const teto = Math.max(50, razao * 1.25, (alvoMes ?? 0) * 1.4);
  const W = 1080; const H = 150; const padL = 30; const padR = 30;
  const x = (v) => padL + (Math.min(v, teto) / teto) * (W - padL - padR);
  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Medidor do ponto de virada: sua razão folha sobre receita contra as viradas do mês e do ano" });
  // Fundo: esquerda da virada anual = folha vence (coral); direita = CPRB (verde).
  const corte = alvoAno ?? teto;
  svg.append(svgEl("rect", { x: padL, y: 52, width: Math.max(0, x(corte) - padL), height: 34, fill: "#5c2417" }));
  svg.append(svgEl("rect", { x: x(corte), y: 52, width: Math.max(0, W - padR - x(corte)), height: 34, fill: "#14532d" }));
  const rotFolha = svgEl("text", { x: padL + 8, y: 44, class: "eixo" });
  rotFolha.textContent = "folha integral vence";
  const rotCprb = svgEl("text", { x: W - padR - 130, y: 44, class: "eixo" });
  rotCprb.textContent = "CPRB vence";
  svg.append(rotFolha, rotCprb);
  const marcadores = [
    { valor: alvoAno, rotulo: `virada do ano c/ 13º ${formatarPct(alvoAno)}`, y: 108, cor: "#e8c872" },
    { valor: alvoMes, rotulo: `virada do mês ${formatarPct(alvoMes)}`, y: 130, cor: "#c2b096" },
    { valor: razao, rotulo: `você ${formatarPct(razao)}`, y: 24, cor: "#f3ead9" },
  ];
  for (const mk of marcadores) {
    if (mk.valor === null || mk.valor === undefined) continue;
    svg.append(svgEl("line", { x1: x(mk.valor), x2: x(mk.valor), y1: 30, y2: 92, stroke: mk.cor, "stroke-width": mk.rotulo.startsWith("você") ? 4 : 2 }));
    const tx = svgEl("text", { x: Math.min(x(mk.valor) + 6, W - 240), y: mk.y, class: "eixo" });
    tx.textContent = mk.rotulo;
    svg.append(tx);
  }
  wrap.append(svg);

  const kpis = $("virada-kpis");
  kpis.replaceChildren();
  const itens = [
    ["Virada do mês típico (folha/receita)", formatarPct(alvoMes),
      virada.multiplicadorMes ? `= ${formatarNumero(virada.multiplicadorMes, 1)} × sua alíquota de ${formatarPct(p.aliquotaCprbPct)}` : "sem virada com estes percentuais"],
    ["Virada do ano com 13º (folha/receita)", formatarPct(alvoAno),
      virada.multiplicadorAnoComDecimo ? `= ${formatarNumero(virada.multiplicadorAnoComDecimo, 1)} × sua alíquota — dezembro só pesa na folha integral` : "sem virada com estes percentuais"],
    ["Receita mensal de equilíbrio (na sua folha)", formatarMoeda(virada.receitaDeEquilibrioMensal),
      "acima dela, a parcela sobre a receita encarece a CPRB até empatar"],
    ["Folha mensal de equilíbrio (na sua receita)", formatarMoeda(virada.folhaDeEquilibrioMensal),
      "acima dela, optar passa a economizar no mês típico"],
    ["Alíquota efetiva sobre a receita em 2027", formatarPct(virada.aliquotaEfetivaReceitaPct, 2),
      `${formatarPct(p.fracaoCprbPct, 0)} de ${formatarPct(p.aliquotaCprbPct)} — é o que incide sobre cada R$ de receita`],
  ];
  for (const [rotulo, valor, detalhe] of itens) {
    const card = el("article", "kpi");
    card.append(el("p", "kpi-valor", valor), el("p", "kpi-rotulo", rotulo), el("p", "fonte", detalhe));
    kpis.append(card);
  }
  $("virada-formula").textContent =
    `Conta da virada do mês: ${formatarPct(p.fracaoCprbPct, 0)} × ${formatarPct(p.aliquotaCprbPct)} × receita + ${formatarPct(p.aliquotaFolhaOptantePct, 0)} × folha = ${formatarPct(p.aliquotaFolhaIntegralPct, 0)} × folha`
    + `  ⇒  folha/receita = ${formatarPct(p.fracaoCprbPct, 0)} × ${formatarPct(p.aliquotaCprbPct)} ÷ (${formatarPct(p.aliquotaFolhaIntegralPct, 0)} − ${formatarPct(p.aliquotaFolhaOptantePct, 0)}) = ${formatarPct(alvoMes)}.`
    + " No ano com 13º entram 13 folhas do lado integral e 12 do optante — por isso a virada anual é menor.";
}

function renderizarSensibilidade(p) {
  const mapa = $("mapa-sensibilidade");
  mapa.replaceChildren();
  mapa.append(el("div", "sens-cab", "folha ↓ · receita →"));
  for (const f of FATORES_SENSIBILIDADE) mapa.append(el("div", "sens-cab", `${formatarNumero(f * 100)}%`));
  const celulas = sensibilidade(p);
  const maior = Math.max(1, ...celulas.map((c) => Math.abs(c.economiaOptante)));
  for (const fatorFolha of FATORES_SENSIBILIDADE) {
    mapa.append(el("div", "sens-rotulo", `folha ${formatarNumero(fatorFolha * 100)}%`));
    for (const fatorReceita of FATORES_SENSIBILIDADE) {
      const c = celulas.find((x) => x.fatorFolha === fatorFolha && x.fatorReceita === fatorReceita);
      const intensidade = Math.abs(c.economiaOptante) / maior;
      const classe = c.economiaOptante === 0 ? "empate"
        : c.economiaOptante > 0 ? (intensidade > 0.45 ? "cprb-forte" : "cprb-fraca")
          : (intensidade > 0.45 ? "folha-forte" : "folha-fraca");
      const botao = el("button", `sens-celula ${classe}${fatorFolha === 1 && fatorReceita === 1 ? " seu-cenario" : ""}`,
        formatarMoeda(c.economiaOptante));
      botao.type = "button";
      botao.setAttribute("aria-label",
        `Folha ${formatarNumero(fatorFolha * 100)}% e receita ${formatarNumero(fatorReceita * 100)}% da base: economia de optar ${formatarMoeda(c.economiaOptante)}`);
      botao.addEventListener("click", () => {
        $("sensibilidade-detalhe").textContent =
          `Folha ${formatarNumero(fatorFolha * 100)}% (${formatarMoeda(p.folhaMensal * fatorFolha)}/mês) × receita ${formatarNumero(fatorReceita * 100)}% (${formatarMoeda(p.receitaMensal * fatorReceita)}/mês): `
          + (c.economiaOptante > 0
            ? `optar economiza ${formatarMoeda(c.economiaOptante)} no ano.`
            : c.economiaOptante < 0
              ? `ficar na folha economiza ${formatarMoeda(-c.economiaOptante)} no ano.`
              : "empate no ano.");
      });
      mapa.append(botao);
    }
  }
  $("sensibilidade-detalhe").textContent =
    "Célula com contorno = seu cenário (folha 100% × receita 100%). Verde: optar economiza; coral: folha integral economiza. Clique numa célula para detalhar.";

  const corpo = document.querySelector("#tabela-cenarios tbody");
  corpo.replaceChildren();
  for (const c of cenarios(p)) {
    const tr = el("tr", c.id === "base" ? "destaque" : null);
    const pilula = el("span", `pilula ${c.vencedor}`,
      c.vencedor === "cprb" ? "CPRB" : c.vencedor === "folha" ? "Folha" : "Empate");
    const tdVence = el("td");
    tdVence.append(pilula);
    tr.append(
      el("td", null, c.rotulo),
      el("td", "num", formatarMoeda(c.totalOptante)),
      el("td", "num", formatarMoeda(c.totalIntegral)),
      el("td", "num", formatarMoeda(c.economiaOptante)),
      tdVence,
    );
    corpo.append(tr);
  }
}

function renderizarChecklist() {
  const ul = $("checklist");
  ul.replaceChildren();
  for (const item of CHECKLIST_DECISAO) {
    const li = el("li", `frente-${item.frente}`);
    const label = el("label");
    const caixa = el("input");
    caixa.type = "checkbox";
    caixa.dataset.id = item.id;
    caixa.addEventListener("change", atualizarProgresso);
    label.append(caixa, el("span", null, item.titulo));
    li.append(label, el("p", "acao", item.acao));
    ul.append(li);
  }
  atualizarProgresso();
}
function atualizarProgresso() {
  const caixas = /** @type {HTMLInputElement[]} */ ([...document.querySelectorAll("#checklist input")]);
  const feitas = caixas.filter((c) => c.checked).length;
  $("checklist-progresso").textContent =
    `${feitas} de ${caixas.length} itens da decisão marcados nesta sessão (nada é enviado).`;
}

function renderizarFontes() {
  const wrap = $("fontes-lista");
  wrap.replaceChildren();
  const fontes = [CONTEXTO_REAL[0].fonte, CONTEXTO_REAL[1].fonte, CONTEXTO_REAL[3].fonte];
  for (const fonte of fontes) {
    const p = el("p");
    const a = el("a", null, fonte.nome);
    a.href = fonte.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    p.append(a, document.createTextNode(` — publicado ${fonte.publicadoEm}, conferido em ${fonte.verificadoEm}.`));
    wrap.append(p);
  }
}

function renderizarTudo(recalcularSensibilidade = true) {
  const { parametros: p, problemas } = lerParametros();
  const caixaProblemas = $("problemas");
  if (problemas.length) {
    caixaProblemas.textContent = `Erro de entrada — ajuste aplicado: ${problemas.join("; ")}. Corrija o campo para usar o seu valor.`;
    caixaProblemas.dataset.estado = "erro";
    caixaProblemas.setAttribute("role", "alert");
  } else if (p.receitaMensal === 0 && p.folhaMensal === 0) {
    caixaProblemas.textContent = "Nenhum valor informado ainda: informe receita e folha mensais para ver a conta dos dois regimes.";
    caixaProblemas.dataset.estado = "vazio";
    caixaProblemas.removeAttribute("role");
  } else {
    caixaProblemas.textContent = "";
    delete caixaProblemas.dataset.estado;
    caixaProblemas.removeAttribute("role");
  }
  const meses = serieAnual(p, mesesManuais);
  const resumo = resumoAnual(meses);
  const virada = pontoDeVirada(p);

  $("kpi-optante").textContent = formatarMoeda(resumo.totalOptante);
  $("kpi-optante-detalhe").textContent =
    `receita ${formatarMoeda(resumo.parcelaReceitaAnual)} + folha ${formatarMoeda(resumo.parcelaFolhaOptanteAnual)} · ${formatarPct(resumo.custoOptanteSobreReceitaPct, 2)} da receita`;
  $("kpi-integral").textContent = formatarMoeda(resumo.totalIntegral);
  $("kpi-integral-detalhe").textContent =
    `${formatarPct(p.aliquotaFolhaIntegralPct, 0)} sobre ${formatarMoeda(resumo.folhaAnual + resumo.folhaDecimoTerceiro)} de folha no ano${resumo.folhaDecimoTerceiro ? " (com 13º)" : ""} · ${formatarPct(resumo.custoIntegralSobreReceitaPct, 2)} da receita`;
  const economia = resumo.economiaOptante;
  $("kpi-economia").textContent = formatarMoeda(Math.abs(economia));
  $("kpi-economia-rotulo").textContent = economia > 0
    ? "economia de optar pela CPRB" : economia < 0 ? "economia de ficar na folha" : "empate no ano";
  $("kpi-economia-detalhe").textContent =
    `${formatarPct(Math.abs(resumo.economiaPctSobreIntegral ?? 0))} do custo integral · CPRB vence em ${resumo.mesesVenceCprb} de 12 meses`;
  $("kpi-razao").textContent = formatarPct(resumo.razaoFolhaReceitaPct);
  $("kpi-razao-detalhe").textContent =
    `virada do ano c/ 13º em ${formatarPct(virada.razaoFolhaReceitaAnoComDecimoPct)} · receita do ano ${formatarMoeda(resumo.receitaAnual)}`;

  const v = veredito(resumo, virada);
  const caixa = $("veredito");
  caixa.textContent = v.texto;
  caixa.className = `veredito ${v.nivel}`;

  preencherContexto();
  renderizarGrafico(meses);
  renderizarTabela(meses);
  renderizarVirada(p, resumo, virada);
  if (recalcularSensibilidade) renderizarSensibilidade(p);
  return { p, meses, resumo, virada };
}

function baixar(nome, conteudo, tipo) {
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  const a = el("a");
  a.href = url; a.download = nome; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function ligarEventos() {
  const sincronizar = (numeroId, rangeId) => {
    $(numeroId).addEventListener("input", () => {
      const v = Number($(numeroId).value);
      if (Number.isFinite(v)) $(rangeId).value = String(Math.min(Number($(rangeId).max), Math.max(Number($(rangeId).min), v)));
      renderizarTudo();
    });
    $(rangeId).addEventListener("input", () => {
      $(numeroId).value = $(rangeId).value;
      renderizarTudo();
    });
  };
  sincronizar("receita", "receita-range");
  sincronizar("folha", "folha-range");
  for (const id of ["aliquota", "fracao", "folha-optante", "folha-integral", "cresc-receita", "cresc-folha"]) {
    $(id).addEventListener("input", () => renderizarTudo());
  }
  $("decimo").addEventListener("change", () => renderizarTudo());

  const exemplos = $("aliquotas-exemplo");
  for (const aliquota of ALIQUOTAS_EXEMPLO) {
    const botao = el("button", aliquota === 4.5 ? "ativo" : null, `${formatarNumero(aliquota, 1)}%`);
    botao.type = "button";
    botao.title = "Exemplo ilustrativo — confirme a alíquota do seu enquadramento";
    botao.addEventListener("click", () => {
      $("aliquota").value = String(aliquota);
      exemplos.querySelectorAll("button").forEach((b) => b.classList.toggle("ativo", b === botao));
      renderizarTudo();
    });
    exemplos.append(botao);
  }

  $("importar-csv").addEventListener("change", async (e) => {
    const arquivo = /** @type {HTMLInputElement} */ (e.target).files?.[0];
    if (!arquivo) return;
    const { meses, rejeitadas, erro } = parseCsvMeses(await arquivo.text());
    if (erro || meses.length !== 12) {
      $("importacao-status").textContent =
        `Importação recusada: ${erro ?? "meses incompletos"} (${rejeitadas.length} linhas rejeitadas). Simulação anterior mantida.`;
      return;
    }
    mesesManuais = meses;
    renderizarTudo();
    $("importacao-status").textContent =
      `12 meses importados localmente; ${rejeitadas.length} linhas rejeitadas. A base + crescimento ficou suspensa até você voltar a ela.`;
  });
  $("restaurar-base").addEventListener("click", () => {
    mesesManuais = null;
    renderizarTudo();
    $("importacao-status").textContent = "Base + crescimento restaurados (exemplo rotulado até você trocar os números).";
  });
  $("exportar-csv").addEventListener("click", () => {
    const { p, meses } = renderizarTudo(false);
    baixar("cprb-ou-folha-2027-mes-a-mes.csv", gerarCsv(meses, p), "text/csv;charset=utf-8");
  });
  $("exportar-json").addEventListener("click", () => {
    const { p, meses, resumo, virada } = renderizarTudo(false);
    baixar("cprb-ou-folha-2027-simulacao.json", gerarJson(meses, p, resumo, virada), "application/json");
  });
}

renderizarChecklist();
renderizarFontes();
ligarEventos();
renderizarTudo();
document.querySelector('[data-estado="carregando"]')?.remove();
document.getElementById("conteudo")?.removeAttribute("aria-busy");
