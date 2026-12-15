import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCsvMeses, parseValorBr } from "../src/pipeline.mjs";

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const csvValido = (sep = ";") => ["mes" + sep + "receita" + sep + "folha",
  ...MESES.map((m, i) => [m, 500000 + i * 1000, 150000].join(sep))].join("\n");

test("CSV válido com ; devolve os 12 meses em ordem", () => {
  const { meses, rejeitadas, erro } = parseCsvMeses(csvValido());
  assert.equal(erro, null);
  assert.equal(meses.length, 12);
  assert.equal(rejeitadas.length, 0);
  assert.equal(meses[0].receita, 500000);
  assert.equal(meses[11].receita, 511000);
});

test("CSV válido com , e meses numéricos", () => {
  const texto = ["mes,receita,folha",
    ...MESES.map((_, i) => `${i + 1},400000,120000`)].join("\n");
  const { meses, erro } = parseCsvMeses(texto);
  assert.equal(erro, null);
  assert.equal(meses.length, 12);
});

test("valores pt-BR com milhar e centavos", () => {
  assert.equal(parseValorBr("500.000,50"), 500000.5);
  assert.equal(parseValorBr("R$ 1.234,56"), 1234.56);
  assert.equal(parseValorBr("500000.50"), 500000.5);
  assert.equal(parseValorBr("abc"), null);
  assert.equal(parseValorBr(""), null);
  assert.equal(parseValorBr("1e6"), null);
});

test("mês faltando recusa a importação inteira e nomeia o mês", () => {
  const linhas = csvValido().split("\n").slice(0, 12); // sem dezembro
  const { meses, erro } = parseCsvMeses(linhas.join("\n"));
  assert.equal(meses.length, 0);
  assert.match(erro, /dez/);
});

test("mês duplicado é rejeitado e contado", () => {
  const { erro, rejeitadas } = parseCsvMeses(csvValido() + "\njan;1;1");
  assert.equal(rejeitadas.length, 1);
  assert.match(rejeitadas[0].motivo, /duplicado/);
  assert.equal(erro, null); // os 12 válidos continuam completos
});

test("cabeçalho errado é recusado com o esperado", () => {
  const { erro } = parseCsvMeses("a;b;c\njan;1;1");
  assert.match(erro, /cabeçalho esperado: mes;receita;folha/);
});

test("valor negativo ou gigante é rejeitado", () => {
  const texto = csvValido().replace("jan;500000;150000", "jan;-5;150000");
  const { erro, rejeitadas } = parseCsvMeses(texto);
  assert.equal(rejeitadas.length, 1);
  assert.match(erro, /jan/);
});

test("HTML na linha é rejeitado", () => {
  const texto = csvValido().replace("fev;501000;150000", "fev;<script>1</script>;150000");
  const { rejeitadas } = parseCsvMeses(texto);
  assert.equal(rejeitadas.length, 1);
});

test("arquivo vazio, não-texto e gigante são recusados", () => {
  assert.match(parseCsvMeses("").erro, /vazio/);
  assert.match(parseCsvMeses(null).erro, /não é texto/);
  assert.match(parseCsvMeses("x".repeat(200001)).erro, /teto/);
});

test("comentários # e BOM são tolerados", () => {
  const { meses, erro } = parseCsvMeses("﻿# projeção 2027\n" + csvValido());
  assert.equal(erro, null);
  assert.equal(meses.length, 12);
});
