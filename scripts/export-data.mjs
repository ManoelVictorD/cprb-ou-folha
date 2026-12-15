// export-data.mjs — gera data/ a partir de src/ (fonte única):
// exemplo mês a mês (CSV/JSON), contexto real e modelo de importação.
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  PADRAO_2027, gerarCsv, gerarJson, pontoDeVirada, resumoAnual,
  serieAnual, validarContexto, validarParametros,
} from "../src/analytics.mjs";
import { CONTEXTO_REAL } from "../src/data.mjs";

const problemas = validarContexto(CONTEXTO_REAL);
if (problemas.length) {
  console.error("Contexto real inválido:\n" + problemas.join("\n"));
  process.exit(1);
}
const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(join(raiz, "data"), { recursive: true });
const { parametros } = validarParametros(PADRAO_2027);
const meses = serieAnual(parametros);
writeFileSync(join(raiz, "data", "exemplo-meses.csv"), gerarCsv(meses, parametros), "utf8");
writeFileSync(
  join(raiz, "data", "exemplo-simulacao.json"),
  gerarJson(meses, parametros, resumoAnual(meses), pontoDeVirada(parametros)) + "\n",
  "utf8",
);
writeFileSync(join(raiz, "data", "contexto-real.json"), JSON.stringify(CONTEXTO_REAL, null, 2) + "\n", "utf8");
const modelo = ["mes;receita;folha",
  ...meses.map((m) => `${m.mes};${Math.round(m.receita)};${Math.round(m.folha)}`)].join("\n") + "\n";
writeFileSync(join(raiz, "data", "modelo-importacao.csv"), modelo, "utf8");
console.log("data/exemplo-meses.csv, data/exemplo-simulacao.json, data/contexto-real.json e data/modelo-importacao.csv gerados.");
