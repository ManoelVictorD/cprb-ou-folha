# ADR 0001 — Registro de decisões de arquitetura

Status: aceito (2026-12-18, elevação ESP-02).

## Contexto
Painel da reoneração 2027: simula mês a mês optar pela CPRB (40% da alíquota sobre a receita + 15% sobre a folha) ou ficar na folha integral (20%), com ponto de virada, sensibilidade folha × receita, cenários e o prazo de 19/02/2027. Alíquota, receita e folha editáveis; estimativa declarada com fonte e data, sem inventar alíquota setorial. Site estático, zero dependência de runtime. evolui com auditorias recorrentes de especialistas
(ESP-01–21). Decisão relevante sem registro vira retrabalho e regressão.

## Decisão
Toda decisão estrutural (fronteira de módulo, dependência, formato de
dado, controle de segurança, superfície pública) ganha um ADR numerado
nesta pasta, com contexto, decisão, alternativas e consequência.
Núcleo de regra de negócio fica puro e testável; borda (UI, rede, disco)
depende do núcleo, nunca o contrário (fitness conferida nos testes).

## Consequência
Histórico auditável; revisão de arquitetura compara código × ADR.
