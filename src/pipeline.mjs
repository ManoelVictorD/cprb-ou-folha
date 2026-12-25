// pipeline.mjs — ingestão defensiva do CSV de meses projetados.
// Formato (separador ; ou ,): mes;receita;folha
// mes: 1–12 ou jan–dez. receita/folha em R$, aceita "500000",
// "500000.50" e "500.000,50" (pt-BR). Precisa dos 12 meses, sem
// duplicata. Linha inválida é rejeitada e contada com motivo —
// nunca vira zero silencioso.
import { MESES } from "./analytics.mjs";

export const MAX_CARACTERES = 200_000;
export const MAX_LINHAS = 1_000;
const CABECALHO = ["mes", "receita", "folha"];

export function parseValorBr(texto) {
  let t = String(texto ?? "").trim().replace(/^R\$\s*/i, "").replace(/\s/g, "");
  if (!t) return null;
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replaceAll(".", "").replace(",", ".");
  else if (/^-?\d+,\d+$/.test(t)) t = t.replace(",", ".");
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const v = Number(t);
  return Number.isFinite(v) ? v : null;
}

function parseMes(texto) {
  const t = String(texto ?? "").trim().toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "");
  if (/^\d{1,2}$/.test(t)) {
    const n = Number(t);
    return n >= 1 && n <= 12 ? n - 1 : null;
  }
  const idx = MESES.indexOf(t.slice(0, 3));
  return idx >= 0 ? idx : null;
}

export function parseCsvMeses(texto) {
  if (typeof texto !== "string") return { meses: [], rejeitadas: [], erro: "conteúdo não é texto" };
  if (texto.length > MAX_CARACTERES) {
    return { meses: [], rejeitadas: [], erro: `arquivo acima do teto de ${MAX_CARACTERES} caracteres` };
  }
  const brutas = texto.replace(/^﻿/, "").split(/\r?\n/)
    .filter((l) => l.trim().length > 0 && !l.trim().startsWith("#"));
  if (brutas.length === 0) return { meses: [], rejeitadas: [], erro: "arquivo vazio" };
  if (brutas.length - 1 > MAX_LINHAS) {
    return { meses: [], rejeitadas: [], erro: `acima do teto de ${MAX_LINHAS} linhas` };
  }
  const separador = brutas[0].includes(";") ? ";" : ",";
  const cab = brutas[0].split(separador).map((c) => c.trim().toLowerCase());
  if (cab.join("|") !== CABECALHO.join("|")) {
    return { meses: [], rejeitadas: [], erro: `cabeçalho esperado: ${CABECALHO.join(separador)}` };
  }
  const porMes = new Map();
  const rejeitadas = [];
  brutas.slice(1).forEach((bruta, i) => {
    const numeroLinha = i + 2;
    const rejeita = (motivo) => rejeitadas.push({ numero: numeroLinha, motivo });
    const campos = bruta.split(separador).map((c) => c.trim().replace(/^"|"$/g, ""));
    if (campos.length !== CABECALHO.length) {
      return rejeita(`esperadas ${CABECALHO.length} colunas, vieram ${campos.length}`);
    }
    const [mesT, receitaT, folhaT] = campos;
    if (/[<>]/.test(bruta)) return rejeita("caracteres inválidos na linha");
    const indice = parseMes(mesT);
    if (indice === null) return rejeita(`mês inválido: ${mesT}`);
    const receita = parseValorBr(receitaT);
    if (receita === null || receita < 0 || receita > 1e12) return rejeita("receita fora da faixa 0 a 1e12");
    const folha = parseValorBr(folhaT);
    if (folha === null || folha < 0 || folha > 1e12) return rejeita("folha fora da faixa 0 a 1e12");
    if (porMes.has(indice)) return rejeita(`mês duplicado: ${MESES[indice]}`);
    porMes.set(indice, { receita, folha });
    return undefined;
  });
  if (porMes.size !== 12) {
    const faltam = MESES.filter((_, i) => !porMes.has(i));
    return {
      meses: [],
      rejeitadas,
      erro: `faltam meses: ${faltam.join(", ")} (a decisão é anual, precisa dos 12)`,
    };
  }
  const meses = MESES.map((_, i) => porMes.get(i));
  return { meses, rejeitadas, erro: null };
}
