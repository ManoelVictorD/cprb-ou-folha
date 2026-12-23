# Produto: CPRB ou Folha 2027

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

## Árvore de oportunidade e solução (OST, A131)

North Star registrada nesta seção: decisões de opção pela CPRB em 2027 tomadas com simulação mês a mês, ponto de virada e margem de segurança registrados antes de 19/02/2027. É definição registrada a partir da dor e das funcionalidades reais deste repositório, sem telemetria afirmada e sem número de uso inventado.

Resultado buscado, ligado à North Star: A PME escolhe o regime de 2027 pela conta projetada, e não pela intuição, sabendo quanto a premissa pode errar antes de a escolha virar prejuízo.

Oportunidades, a partir da dor real:

1. A opção é irretratável no ano e se manifesta no pagamento de janeiro, então erro de premissa se repete em doze competências.
2. A conta mistura receita, folha, alíquota setorial, crescimento e o 13º fora da parcela do optante, o que a planilha apressada costuma esquecer.
3. Muita empresa não sabe a que distância está do ponto de virada entre folha e receita.

Soluções comparadas:

| Solução | Veredito | Motivo |
|---|---|---|
| Painel com simulação mês a mês dos dois regimes, ponto de virada, sensibilidade e checklist do prazo (adotada) | Adotada | Mostra total anual, virada e margem no mesmo lugar, com regra e estimativa rotuladas. |
| Calculadora de um mês típico multiplicado por doze | Descartada | Ignora dezembro com 13º e crescimento, justamente onde os regimes se separam. |
| Tabela fixa de alíquotas setoriais embutida como verdade oficial | Descartada | Alíquota depende do enquadramento; embutir sem fonte por setor inventaria precisão. |
| Importação automática da folha e da receita do sistema contábil | Adiada | Exige integração por fornecedor e dado sensível; CSV local cobre a decisão sem esse custo. |

Teste de suposição: Suposição: o mapa de sensibilidade muda a confiança da decisão mais que o total anual isolado. Teste: apresentar o painel a gestores e contadores com um cenário perto da virada e pedir a decisão e a margem que aceitam. Limiar declarado como hipótese: pelo menos 7 em 10 mencionam a margem ou o cenário adverso ao justificar. Abaixo disso, a sensibilidade ganha destaque maior que o total.

## Classificação de Kano (A158)

Origem declarada: hipótese registrada a partir do README e das funcionalidades reais do repositório, sem amostra de clientes e sem coeficiente de satisfação ou de insatisfação inventado. Coeficiente só entra quando houver o par de perguntas funcional e disfuncional aplicado a amostra real. Regra: funcionalidade Obrigatória incompleta reprova o lançamento; Indiferente ou Reversa não entram sem justificativa registrada.

| Funcionalidade | Classe de Kano | Justificativa |
|---|---|---|
| Cronograma 2027 e prazo de 19/02/2027 com fonte e data | Obrigatória | Prazo errado ou regra sem fonte invalida a decisão irretratável. |
| Simulação mês a mês dos dois regimes com 13º tratado corretamente | Obrigatória | É a conta central; erro em dezembro distorce o ano inteiro. |
| Declaração do que fica fora do modelo | Obrigatória | Sem o limite explícito, o gestor toma estimativa parcial como apuração completa. |
| Ponto de virada folha sobre receita com fórmula escrita | Unidimensional | Quanto mais claro o limiar, mais fácil julgar a margem de segurança. |
| Mapa de sensibilidade folha por receita e cenários nomeados | Unidimensional | Mostra robustez da escolha proporcionalmente à variação das premissas. |
| Exportação CSV e JSON para levar ao contador | Atrativa | Transforma a simulação em conversa produtiva sem redigitar números. |
| Percentuais editáveis se a lei mudar | Atrativa | Evita esperar atualização do painel em mudança normativa. |
| Gráfico decorativo de evolução histórica da desoneração | Indiferente | Contexto bonito que não muda a conta de 2027. |
| Recomendação automática de optar ou não optar | Reversa | Decisão irretratável não pode ser delegada a um botão sem a projeção e o contador. |
