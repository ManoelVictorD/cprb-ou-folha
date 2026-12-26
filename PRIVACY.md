# Privacidade — CPRB ou Folha 2027

- **Telemetria de terceiros: nenhuma.** Sem analytics, pixel ou fonte
  externa rastreável na demonstração.
- **Dado local fica local.** O que a interface guarda no navegador
  (localStorage/IndexedDB, quando usa) serve só ao funcionamento no
  próprio dispositivo, com expiração e caminho de apagar/exportar na
  própria interface quando há dado do usuário.
- **Minimização:** só o campo necessário à tarefa; nada de CPF, senha
  ou dado sensível em log, URL ou armazenamento em claro.
- **Base legal e finalidade:** execução da tarefa pedida pelo usuário;
  nenhum compartilhamento com terceiros além do serviço que o próprio
  usuário configurar explicitamente.
- **Direitos:** apagar os dados locais do navegador encerra o
  tratamento local; dúvidas pelo canal do SECURITY.md.

## Registro das operações de tratamento (art. 37 da LGPD, 2026-12-26)

Registro de ausência de tratamento de dado pessoal, com o fluxo
conferido no código em 2026-12-26. O painel é uma página estática:
receita, folha e crescimento que a pessoa digita, e o CSV de meses
que ela importa, são calculados só no navegador para montar a série
de 2027, o ponto de virada e o veredito. Não há conta, cadastro,
campo de nome ou documento, nem envio para servidor. Os valores da
empresa são dado financeiro dela, tratados localmente a pedido
dela, sem compartilhamento e sem retenção além do navegador, que
ela limpa quando quiser. Finalidade e base legal de dado pessoal
não se aplicam porque nenhum dado pessoal é coletado. Se um dia
houver conta ou salvamento em servidor, este registro é reescrito
antes da publicação.
