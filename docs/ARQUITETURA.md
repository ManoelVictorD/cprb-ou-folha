# Arquitetura — CPRB ou Folha 2027

## C4 nível 1 — contexto
Painel da reoneração 2027: simula mês a mês optar pela CPRB (40% da alíquota sobre a receita + 15% sobre a folha) ou ficar na folha integral (20%), com ponto de virada, sensibilidade folha × receita, cenários e o prazo de 19/02/2027. Alíquota, receita e folha editáveis; estimativa declarada com fonte e data, sem inventar alíquota setorial. Site estático, zero dependência de runtime. atende a persona de `docs/PRODUTO.md`. Fronteiras:
usuário/navegador ou cliente da API de um lado; este repositório do
outro; serviços externos só os declarados no README, nenhum implícito.

## C4 nível 2 — contêineres
- Interface/serviço deste repositório (código-fonte na raiz/`src/`).
- Testes automatizados no CI como contêiner de verificação.
- Release fechada (tag SemVer → SBOM + atestação) como entrega.

## Regras (fitness)
Núcleo de regra puro e testável; borda (UI/rede/disco) depende do
núcleo. Timeout e erro genérico em toda chamada externa; idempotência
onde há escrita repetível. Decisões novas viram ADR em `docs/adr/`.
