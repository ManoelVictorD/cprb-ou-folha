import { test } from "node:test";
import assert from "node:assert/strict";
import {
  custoMes, pontoDeVirada, resumoAnual, serieAnual, validarParametros,
} from "../src/analytics.mjs";
import { parseCsvMeses } from "../src/pipeline.mjs";

// Fuzz determinístico (semente fixa): entradas hostis nunca quebram
// nem produzem NaN/Infinity silencioso na conta.
function rng(semente) {
  let s = semente >>> 0;
  return () => {
    s = Math.imul(s ^ (s >>> 15), 2246822507);
    s = Math.imul(s ^ (s >>> 13), 3266489909);
    s ^= s >>> 16;
    return (s >>> 0) / 4294967296;
  };
}

test("fuzz de parâmetros: série sempre finita e completa", () => {
  const rand = rng(20271215);
  for (let i = 0; i < 500; i += 1) {
    const entrada = {
      aliquotaCprbPct: (rand() - 0.2) * 30,
      fracaoCprbPct: (rand() - 0.2) * 140,
      aliquotaFolhaOptantePct: (rand() - 0.2) * 50,
      aliquotaFolhaIntegralPct: (rand() - 0.2) * 50,
      receitaMensal: (rand() - 0.1) * 1e9,
      folhaMensal: (rand() - 0.1) * 1e9,
      crescimentoReceitaPctMes: (rand() - 0.5) * 120,
      crescimentoFolhaPctMes: (rand() - 0.5) * 120,
      incluirDecimoTerceiro: rand() > 0.5,
    };
    const { parametros } = validarParametros(entrada);
    const meses = serieAnual(parametros);
    assert.equal(meses.length, 12);
    for (const m of meses) {
      for (const campo of ["receita", "folha", "optante", "integral", "diferenca"]) {
        assert.ok(Number.isFinite(m[campo]), `${campo} não finito na iteração ${i}`);
        assert.ok(m[campo] >= 0 || campo === "diferenca");
      }
    }
    const resumo = resumoAnual(meses);
    assert.ok(Number.isFinite(resumo.totalOptante));
    assert.ok(Number.isFinite(resumo.totalIntegral));
    const virada = pontoDeVirada(parametros);
    for (const v of Object.values(virada)) {
      assert.ok(v === null || Number.isFinite(v));
    }
  }
});

test("fuzz de custoMes com lixo: nunca NaN", () => {
  const rand = rng(42);
  const { parametros } = validarParametros({});
  const lixos = [NaN, Infinity, -Infinity, -1, "500", null, undefined, {}, []];
  for (let i = 0; i < 200; i += 1) {
    const m = custoMes({
      receita: lixos[Math.floor(rand() * lixos.length)],
      folha: lixos[Math.floor(rand() * lixos.length)],
      folhaDecimoTerceiro: lixos[Math.floor(rand() * lixos.length)],
    }, parametros);
    assert.ok(Number.isFinite(m.optante) && Number.isFinite(m.integral));
    assert.ok(["cprb", "folha", "empate"].includes(m.vencedor));
  }
});

test("fuzz de CSV: parser nunca lança e nunca aceita mês inválido", () => {
  const rand = rng(7);
  const pedacos = ["mes;receita;folha", "jan", "dez", "13", "500.000,50", "-1",
    "<b>", ";;", "", "1e9", "R$ 10", "fev;100;50", "\n", "mar;abc;def"];
  for (let i = 0; i < 300; i += 1) {
    const texto = Array.from({ length: 1 + Math.floor(rand() * 16) },
      () => pedacos[Math.floor(rand() * pedacos.length)]).join("\n");
    const resultado = parseCsvMeses(texto);
    assert.ok(Array.isArray(resultado.meses));
    assert.ok(Array.isArray(resultado.rejeitadas));
    if (!resultado.erro) {
      assert.equal(resultado.meses.length, 12);
      for (const m of resultado.meses) {
        assert.ok(Number.isFinite(m.receita) && m.receita >= 0);
        assert.ok(Number.isFinite(m.folha) && m.folha >= 0);
      }
    }
  }
});
