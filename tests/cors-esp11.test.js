import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// ESP-11 (OWASP WSTG-CLNT-07), 2026-12-26: scripts/serve.mjs serve o
// painel da reoneração em 127.0.0.1 para o console-check e não emite
// cabeçalho CORS nenhum. Sem Access-Control-Allow-Origin, o navegador
// bloqueia a leitura cruzada por padrão: origem estranha, nula ou
// parecida com loopback nunca é refletida e nunca há credencial.
const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const porta = 43182;
let processo;

before(async () => {
  processo = spawn(process.execPath, ["scripts/serve.mjs", String(porta)], {
    cwd: raiz,
    stdio: "ignore",
  });
  for (let tentativa = 0; tentativa < 50; tentativa += 1) {
    try {
      const resposta = await fetch(`http://127.0.0.1:${porta}/index.html`);
      if (resposta.ok) return;
    } catch {
      // servidor ainda subindo
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("servidor local não subiu para o teste de CORS");
});

after(() => {
  processo?.kill();
});

test("origem estranha, nula e parecida nunca são refletidas", async () => {
  const origens = [
    "https://site-estranho.example",
    "null",
    "http://127.0.0.1.evil.example",
    "http://localhost.evil.example",
  ];
  for (const origem of origens) {
    const resposta = await fetch(`http://127.0.0.1:${porta}/index.html`, {
      headers: { Origin: origem },
    });
    assert.equal(resposta.headers.get("access-control-allow-origin"), null);
    assert.equal(
      resposta.headers.get("access-control-allow-credentials"),
      null,
    );
  }
});

test("preflight de origem estranha também não libera nada", async () => {
  const resposta = await fetch(`http://127.0.0.1:${porta}/index.html`, {
    method: "OPTIONS",
    headers: {
      Origin: "https://site-estranho.example",
      "Access-Control-Request-Method": "GET",
    },
  });
  assert.equal(resposta.headers.get("access-control-allow-origin"), null);
  assert.equal(resposta.headers.get("access-control-allow-credentials"), null);
});
