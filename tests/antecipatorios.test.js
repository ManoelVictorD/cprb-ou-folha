// Testes antecipatórios (A109): metamórfico, golden e combinatorial
// sobre a conta CPRB × folha — relações para qualquer entrada.
import assert from "node:assert/strict";
import test from "node:test";
import { custoMes, PADRAO_2027, serieAnual, resumoAnual, FATORES_SENSIBILIDADE } from "../src/analytics.mjs";

const p = { ...PADRAO_2027, receitaMensal: 500000, folhaMensal: 150000, aliquotaCprbPct: 4.5 };

test("metamórfico: dobrar a receita dobra a parcela receita do optante", () => {
  const a = custoMes({ receita: 500000, folha: 150000 }, p);
  const b = custoMes({ receita: 1000000, folha: 150000 }, p);
  assert.equal(b.parcelaReceita, a.parcelaReceita * 2);
  assert.equal(b.parcelaFolhaOptante, a.parcelaFolhaOptante);
});

test("metamórfico: folha maior (receita fixa) nunca piora a economia de optar", () => {
  const eco = (folha) => custoMes({ receita: 500000, folha }, p).diferenca;
  assert.ok(eco(300000) >= eco(150000));
  assert.ok(eco(150000) >= eco(50000));
});

test("golden: mês fixo de 2027 (40% da alíquota + 15% folha × 20% folha)", () => {
  const c = custoMes({ receita: 500000, folha: 150000 }, p);
  assert.equal(c.parcelaReceita, 9000);
  assert.equal(c.parcelaFolhaOptante, 22500);
  assert.equal(c.optante, 31500);
  assert.equal(c.integral, 30000);
  assert.equal(c.vencedor, "folha");
});

test("combinatorial: fatores de sensibilidade geram anos válidos e monotônicos em receita", () => {
  let anterior = -Infinity;
  for (const f of FATORES_SENSIBILIDADE) {
    const r = resumoAnual(serieAnual({ ...p, receitaMensal: p.receitaMensal * f }));
    assert.ok(Number.isFinite(r.totalOptante) && r.totalOptante >= 0);
    assert.ok(r.receitaAnual >= anterior);
    anterior = r.receitaAnual;
  }
});
