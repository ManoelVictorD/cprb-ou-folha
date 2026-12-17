// Estados da UI (A95) — guarda; exercício real no qa-visual (CI).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const app = readFileSync(new URL("../src/app.mjs", import.meta.url), "utf8");
const qa = JSON.parse(readFileSync(new URL("../scripts/qa-visual.json", import.meta.url), "utf8"));
test("carregando: skeleton removido após renderizar", () => {
  assert.ok(html.includes('data-estado="carregando"'));
  assert.ok(app.includes('querySelector(\'[data-estado="carregando"]\')?.remove()'));
  assert.ok(qa.estados.bloquear.length > 0);
});
test("vazio: nenhum valor informado com próxima ação", () => {
  assert.ok(app.includes('caixaProblemas.dataset.estado = "vazio"'));
  assert.ok(qa.estados.vazio.esperarTexto.includes("Nenhum valor"));
});
test("erro: entrada fora da faixa com recuperação", () => {
  assert.ok(app.includes('caixaProblemas.dataset.estado = "erro"'));
  assert.ok(qa.estados.erro.esperarTexto.includes("Erro de entrada"));
});
