import{test}from"node:test";import assert from"node:assert/strict";
import{readFileSync,readdirSync}from"node:fs";import{join,dirname}from"node:path";import{fileURLToPath}from"node:url";
const raiz=join(dirname(fileURLToPath(import.meta.url)),"..");
const ler=p=>readFileSync(join(raiz,p),"utf8");
test("CSP estrita via meta, sem frame-ancestors (A7/A39)",()=>{const h=ler("index.html");assert.match(h,/Content-Security-Policy/);assert.match(h,/script-src 'self'/);assert.match(h,/connect-src 'none'/);const csp=h.match(/Content-Security-Policy" content="([^"]+)"/)?.[1]??"";assert.ok(!csp.includes("frame-ancestors"));});
test("sem script/estilo inline nem unsafe",()=>{const h=ler("index.html");assert.ok(!/<script(?![^>]*src=)/.test(h));assert.ok(!/\sstyle=/.test(h));assert.ok(!h.includes("unsafe-inline"));assert.ok(!h.includes("unsafe-eval"));});
test("app sem innerHTML/eval/document.write, com textContent",()=>{const a=ler("src/app.mjs");assert.ok(!a.includes(".innerHTML"));assert.ok(!/\beval\s*\(/.test(a));assert.ok(!a.includes("document.write"));assert.ok(a.includes("textContent"));});
test("nenhuma URL http:// no código (A6)",()=>{for(const p of["index.html","styles.css","src/app.mjs","src/data.mjs","src/analytics.mjs","src/pipeline.mjs"]){const achados=ler(p).match(/http:\/\/(?!127\.0\.0\.1|localhost|www\.w3\.org)/g)??[];assert.equal(achados.length,0,p);}});
test("sem CDN/fonte externa/fetch",()=>{const h=ler("index.html");assert.ok(!/src="https?:/.test(h));const a=ler("src/app.mjs");assert.ok(!a.includes("fetch("));assert.ok(!a.includes("XMLHttpRequest"));});
test("links externos noopener",()=>{assert.match(ler("src/app.mjs"),/rel = "noopener noreferrer"|rel="noopener noreferrer"/);});
test("rótulo de exemplo em tela, README e dados",()=>{assert.match(ler("src/data.mjs"),/EXEMPLO/);assert.match(ler("README.md"),/exemplo/i);assert.match(ler("data/exemplo-meses.csv"),/estimativa/);});
test("gitleaks com [extend] useDefault (A51)",()=>{assert.match(ler(".gitleaks.toml"),/\[extend\][\s\S]*useDefault = true/);assert.match(ler(".github/workflows/ci.yml"),/A51/);});
test("toda Action fixada por SHA de 40 hex (A17)",()=>{
  for(const f of readdirSync(join(raiz,".github/workflows")).filter(f=>f.endsWith(".yml"))){
    for(const m of ler(`.github/workflows/${f}`).matchAll(/^\s*-?\s*uses:\s*([^\s#]+)/gm))
      assert.match(m[1],/@[0-9a-f]{40}$/,`${f}: ${m[1]}`);
  }});
test("actions.lock presente com entrada p/ cada workflow",()=>{const lock=ler(".github/workflows/actions.lock");for(const f of readdirSync(join(raiz,".github/workflows")).filter(f=>f.endsWith(".yml")))assert.ok(lock.includes(`'.github/workflows/${f}'`),f);});
test("security.txt aponta p/ reporte privado (A50)",()=>{assert.match(ler(".well-known/security.txt"),/cprb-ou-folha\/security\/advisories/);});
test("MIT e sem segredo óbvio",()=>{assert.match(ler("LICENSE"),/MIT License/);for(const p of["src/app.mjs","src/data.mjs","index.html"])assert.ok(!/(ghp_|github_pat_|AKIA|-----BEGIN)/.test(ler(p)),p);});
test("canary A49 registrada ou ressalva explícita",()=>{const r=ler("README.md")+ler("THREAT-MODEL.md");assert.ok(/canary/i.test(r));});
