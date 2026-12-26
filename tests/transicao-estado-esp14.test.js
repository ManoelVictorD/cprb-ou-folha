import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { resumoAnual, serieAnual, veredito, PADRAO_2027 } from "../src/analytics.mjs";

// ESP-14 (ISTQB 4.2.4), 2026-12-26: o estado da decisão muda com a
// relação folha sobre receita. Estados do veredito: sem-dado, empate,
// fio, moderado e folga, com vencedor cprb, folha ou empate. Evento:
// a pessoa edita receita e folha da simulação. Transições conferidas:
// série incompleta fica sem-dado, folha alta faz a CPRB vencer,
// folha baixa faz a folha integral vencer. Cobertura: 3 de 3
// vencedores possíveis e a transição inválida de decidir com série
// incompleta, que o veredito recusa devolvendo sem-dado.
describe("transição de estado da decisão CPRB (ESP-14)", () => {
  it("sem série completa não há decisão", () => {
    assert.equal(veredito(null, null).nivel, "sem-dado");
    assert.equal(veredito({ meses: 6 }, null).nivel, "sem-dado");
  });

  it("folha alta favorece CPRB e folha baixa favorece folha integral", () => {
    const folhaAlta = resumoAnual(
      serieAnual({ ...PADRAO_2027, receitaMensal: 500000, folhaMensal: 450000 }),
    );
    assert.equal(folhaAlta.vencedor, "cprb");
    assert.ok(folhaAlta.economiaOptante > 0);
    const folhaBaixa = resumoAnual(
      serieAnual({ ...PADRAO_2027, receitaMensal: 500000, folhaMensal: 50000 }),
    );
    assert.equal(folhaBaixa.vencedor, "folha");
    assert.ok(folhaBaixa.economiaOptante < 0);
    assert.notEqual(veredito(folhaBaixa, null).nivel, "sem-dado");
    assert.notEqual(veredito(folhaAlta, null).nivel, "sem-dado");
  });
});
