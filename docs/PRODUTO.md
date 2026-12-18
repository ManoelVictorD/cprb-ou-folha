# Produto — CPRB ou Folha 2027

Painel da reoneração 2027: simula mês a mês optar pela CPRB (40% da alíquota sobre a receita + 15% sobre a folha) ou ficar na folha integral (20%), com ponto de virada, sensibilidade folha × receita, cenários e o prazo de 19/02/2027. Alíquota, receita e folha editáveis; estimativa declarada com fonte e data, sem inventar alíquota setorial. Site estático, zero dependência de runtime.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.
