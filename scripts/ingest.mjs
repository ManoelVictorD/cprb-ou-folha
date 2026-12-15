// ingest.mjs — valida CSV dos 12 meses projetados (mes;receita;folha).
// Uso: node scripts/ingest.mjs caminho/meses.csv [saida.json]
import { readFileSync, writeFileSync } from "node:fs";
import { parseCsvMeses } from "../src/pipeline.mjs";

const [entrada, saida = "data/meses-importados.json"] = process.argv.slice(2);
if (!entrada) {
  console.error("Uso: node scripts/ingest.mjs caminho/meses.csv [saida.json]");
  process.exit(2);
}
const { meses, rejeitadas, erro } = parseCsvMeses(readFileSync(entrada, "utf8"));
if (erro || meses.length !== 12) {
  console.error(`Ingestão recusada: ${erro ?? "meses incompletos"}`);
  process.exit(1);
}
writeFileSync(saida, JSON.stringify(meses, null, 2) + "\n", "utf8");
console.log(`12 meses válidos gravados em ${saida}; ${rejeitadas.length} linhas rejeitadas.`);
for (const r of rejeitadas.slice(0, 20)) console.log(`  linha ${r.numero}: ${r.motivo}`);
