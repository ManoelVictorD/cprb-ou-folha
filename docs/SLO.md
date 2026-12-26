# SLO e recuperação — CPRB ou Folha 2027

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Orçamento de erro e consequência (ESP-10, 2026-12-26)

A decisão que este painel sustenta vale para 2027 inteiro e não tem
volta depois do pagamento de janeiro, então o SLO junta página no
ar e regra vigente: 99% das verificações horárias de uptime em 30
dias e alíquota, cronograma e prazo da opção dentro da fonte datada.
Orçamento: 1% das verificações da janela. Estourado, param cenário
novo, mapa novo e redesenho: só entra correção urgente nomeada pelo
mantenedor (ponto de virada errado, prazo da opção vencido exibido
como aberto) e correção de segurança, até sete dias seguidos
verdes. Quem declara e libera é o mantenedor, registrando aqui.
Veredito com vencedor trocado não consome orçamento: é incidente,
porque a empresa opta pelo regime mais caro o ano inteiro.
