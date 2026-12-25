import { test } from "node:test";
import assert from "node:assert/strict";
import {
  PADRAO_2027, cenarios, custoMes, diasAtePrazo, formatarMoeda, formatarPct,
  gerarCsv, gerarJson, pontoDeVirada, resumoAnual, sensibilidade, serieAnual,
  validarContexto, validarParametros, veredito, celulaCsv,
} from "../src/analytics.mjs";
import { CONTEXTO_REAL } from "../src/data.mjs";

const { parametros: P } = validarParametros(PADRAO_2027);
const perto = (a, b, tol = 0.01) => Math.abs(a - b) <= tol;

test("padrões 2027: 40% da alíquota + 15% folha contra 20%", () => {
  assert.equal(P.fracaoCprbPct, 40);
  assert.equal(P.aliquotaFolhaOptantePct, 15);
  assert.equal(P.aliquotaFolhaIntegralPct, 20);
});

test("custo do mês do exemplo: 1,8% da receita + 15% da folha", () => {
  const m = custoMes({ receita: 500000, folha: 150000 }, P);
  assert.ok(perto(m.parcelaReceita, 9000)); // 0,40 × 4,5% × 500 mil
  assert.ok(perto(m.parcelaFolhaOptante, 22500));
  assert.ok(perto(m.optante, 31500));
  assert.ok(perto(m.integral, 30000));
  assert.equal(m.vencedor, "folha"); // razão 30% < virada do mês 36%
});

test("folha pesada faz a CPRB vencer o mês", () => {
  const m = custoMes({ receita: 500000, folha: 250000 }, P);
  assert.ok(perto(m.optante, 9000 + 37500));
  assert.ok(perto(m.integral, 50000));
  assert.equal(m.vencedor, "cprb");
});

test("13º só pesa na folha integral", () => {
  const sem = custoMes({ receita: 500000, folha: 150000 }, P);
  const com = custoMes({ receita: 500000, folha: 150000, folhaDecimoTerceiro: 150000 }, P);
  assert.equal(com.optante, sem.optante);
  assert.ok(perto(com.integral - sem.integral, 30000));
});

test("série anual tem 12 meses com acumulado coerente", () => {
  const meses = serieAnual(P);
  assert.equal(meses.length, 12);
  assert.equal(meses[11].acumuladoDiferenca,
    Math.round((meses[11].acumuladoIntegral - meses[11].acumuladoOptante) * 100) / 100);
  assert.ok(meses[11].folhaDecimoTerceiro > 0);
  assert.equal(meses[0].folhaDecimoTerceiro, 0);
});

test("crescimento composto aplica mês a mês", () => {
  const meses = serieAnual({ ...P, crescimentoReceitaPctMes: 10, crescimentoFolhaPctMes: 0 });
  assert.ok(perto(meses[1].receita, P.receitaMensal * 1.1, 1));
  assert.ok(perto(meses[11].receita, P.receitaMensal * Math.pow(1.1, 11), 1));
});

test("meses manuais completos mandam na série", () => {
  const manuais = Array.from({ length: 12 }, () => ({ receita: 100000, folha: 60000 }));
  const meses = serieAnual(P, manuais);
  assert.ok(meses.every((m) => m.receita === 100000 && m.folha === 60000));
});

test("meses manuais incompletos são ignorados (volta à base)", () => {
  const meses = serieAnual(P, [{ receita: 1, folha: 1 }]);
  assert.equal(meses[0].receita, P.receitaMensal);
});

test("resumo anual soma e classifica o vencedor", () => {
  const resumo = resumoAnual(serieAnual(P));
  assert.equal(resumo.meses, 12);
  assert.ok(perto(resumo.totalOptante,
    resumo.parcelaReceitaAnual + resumo.parcelaFolhaOptanteAnual, 0.12));
  assert.equal(resumo.vencedor, resumo.economiaOptante > 0 ? "cprb" : "folha");
  assert.equal(resumo.mesesVenceCprb + resumo.mesesVenceFolha <= 12, true);
});

test("virada do mês é 8× a alíquota e a do ano com 13º é 6×", () => {
  const v = pontoDeVirada(P);
  assert.ok(perto(v.razaoFolhaReceitaMesPct, 36, 0.001));
  assert.ok(perto(v.razaoFolhaReceitaAnoComDecimoPct, 27, 0.001));
  assert.ok(perto(v.multiplicadorMes, 8, 0.001));
  assert.ok(perto(v.multiplicadorAnoComDecimo, 6, 0.001));
  assert.ok(perto(v.aliquotaEfetivaReceitaPct, 1.8, 0.001));
});

test("na razão exata da virada do mês há empate", () => {
  // folha/receita = 36% com alíquota 4,5%
  const m = custoMes({ receita: 500000, folha: 180000 }, P);
  assert.ok(perto(m.optante, m.integral));
  assert.equal(m.vencedor, "empate");
});

test("receita e folha de equilíbrio fecham a conta", () => {
  const v = pontoDeVirada(P);
  const naReceita = custoMes({ receita: v.receitaDeEquilibrioMensal, folha: P.folhaMensal }, P);
  assert.ok(perto(naReceita.optante, naReceita.integral, 1));
  const naFolha = custoMes({ receita: P.receitaMensal, folha: v.folhaDeEquilibrioMensal }, P);
  assert.ok(perto(naFolha.optante, naFolha.integral, 1));
});

test("alíquota menor abaixa a virada proporcionalmente", () => {
  const v = pontoDeVirada({ ...P, aliquotaCprbPct: 1.5 });
  assert.ok(perto(v.razaoFolhaReceitaMesPct, 12, 0.001));
  assert.ok(perto(v.razaoFolhaReceitaAnoComDecimoPct, 9, 0.001));
});

test("percentuais editáveis mudam a virada (lei futura)", () => {
  const v = pontoDeVirada({ ...P, fracaoCprbPct: 20, aliquotaFolhaOptantePct: 17.5 });
  // 0,20 × 4,5% / (20% − 17,5%) = 36%
  assert.ok(perto(v.razaoFolhaReceitaMesPct, 36, 0.001));
});

test("sensibilidade: 49 células, centro é a base, sinais coerentes", () => {
  const celulas = sensibilidade(P);
  assert.equal(celulas.length, 49);
  const centro = celulas.find((c) => c.fatorFolha === 1 && c.fatorReceita === 1);
  assert.ok(perto(centro.economiaOptante, resumoAnual(serieAnual(P)).economiaOptante, 0.02));
  const folhaPesada = celulas.find((c) => c.fatorFolha === 1.5 && c.fatorReceita === 0.6);
  const receitaPesada = celulas.find((c) => c.fatorFolha === 0.6 && c.fatorReceita === 1.5);
  assert.ok(folhaPesada.economiaOptante > receitaPesada.economiaOptante);
});

test("cenários nomeados cobrem queda, base, alta e folha", () => {
  const lista = cenarios(P);
  assert.equal(lista.length, 7);
  const base = lista.find((c) => c.id === "base");
  assert.ok(perto(base.economiaOptante, resumoAnual(serieAnual(P)).economiaOptante, 0.02));
  const queda = lista.find((c) => c.id === "receita-cai-20");
  const alta = lista.find((c) => c.id === "receita-sobe-25");
  assert.ok(queda.economiaOptante > alta.economiaOptante);
});

test("veredito fala a margem e a irretratabilidade", () => {
  const resumo = resumoAnual(serieAnual({ ...P, folhaMensal: 300000 }));
  const v = veredito(resumo, pontoDeVirada(P));
  assert.match(v.texto, /Optar pela CPRB economiza/);
  assert.match(v.texto, /não tem volta/);
  assert.equal(v.nivel, "folga");
});

test("veredito no fio da navalha quando a margem é pequena", () => {
  // razão anual perto da virada de 27%: folha 135 mil / receita 500 mil
  const p = { ...P, folhaMensal: 135000, crescimentoReceitaPctMes: 0, crescimentoFolhaPctMes: 0 };
  const v = veredito(resumoAnual(serieAnual(p)), pontoDeVirada(p));
  assert.ok(["fio", "empate"].includes(v.nivel));
});

test("validação não aceita alíquota absurda em silêncio", () => {
  const { parametros, problemas } = validarParametros({ aliquotaCprbPct: 99, receitaMensal: -5 });
  assert.equal(parametros.aliquotaCprbPct, PADRAO_2027.aliquotaCprbPct);
  assert.equal(problemas.length, 2);
});

test("validação aceita valores dentro da faixa", () => {
  const { parametros, problemas } = validarParametros({ aliquotaCprbPct: 2.5, folhaMensal: 80000 });
  assert.equal(parametros.aliquotaCprbPct, 2.5);
  assert.equal(parametros.folhaMensal, 80000);
  assert.equal(problemas.length, 0);
});

test("prazo da opção: dias até 19/02/2027", () => {
  assert.equal(diasAtePrazo(new Date("2027-02-19T12:00:00-03:00")), 1);
  assert.ok(diasAtePrazo(new Date("2026-12-15T12:00:00-03:00")) > 60);
  assert.ok(diasAtePrazo(new Date("2027-03-01T12:00:00-03:00")) < 0);
});

test("CSV exportado tem 12 meses, cabeçalho e premissas", () => {
  const csv = gerarCsv(serieAnual(P), P);
  const linhas = csv.trim().split("\n");
  assert.match(linhas[0], /^mes;receita_bruta;folha/);
  assert.equal(linhas.filter((l) => /\/2027"/.test(l)).length, 12);
  assert.match(csv, /aliquota_cprb_informada=4\.5%/);
});

test("JSON exportado declara a natureza de estimativa", () => {
  const meses = serieAnual(P);
  const json = JSON.parse(gerarJson(meses, P, resumoAnual(meses), pontoDeVirada(P)));
  assert.match(json.natureza, /estimativa/);
  assert.equal(json.prazoOpcao, "2027-02-19");
  assert.equal(json.meses.length, 12);
});

test("célula CSV neutraliza fórmula", () => {
  assert.equal(celulaCsv("=2+2"), "\"'=2+2\"");
  assert.equal(celulaCsv("@soma"), "\"'@soma\"");
  assert.equal(celulaCsv("jan/2027"), "\"jan/2027\"");
});

test("contexto real válido: fonte https e data em todo cartão", () => {
  assert.deepEqual(validarContexto(CONTEXTO_REAL), []);
  assert.ok(CONTEXTO_REAL.some((i) => i.exibicao.includes("19/02/2027")));
});

test("formatação pt-BR de moeda e percentual", () => {
  assert.match(formatarMoeda(1234567), /1\.234\.567/);
  assert.equal(formatarPct(27), "27,0%");
  assert.equal(formatarMoeda(NaN), "-");
});

test("receita zero: optante paga só a parcela da folha", () => {
  const m = custoMes({ receita: 0, folha: 100000 }, P);
  assert.ok(perto(m.optante, 15000));
  assert.equal(m.vencedor, "cprb");
});

test("folha zero: folha integral é zero e vence", () => {
  const m = custoMes({ receita: 500000, folha: 0 }, P);
  assert.equal(m.integral, 0);
  assert.equal(m.vencedor, "folha");
});

test("sem 13º, dezembro não tem folha extra", () => {
  const meses = serieAnual({ ...P, incluirDecimoTerceiro: false });
  assert.ok(meses.every((m) => m.folhaDecimoTerceiro === 0));
});
