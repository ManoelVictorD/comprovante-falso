# SLO

- Disponibilidade da página: monitorada pelo workflow de uptime.
- Console silencioso e gate visual verdes no CI a cada push.
- Orçamento de performance: dist até 403.549 bytes (medido + 15%).
- Frescor da fonte do alerta: revisão em até 180 dias, cobrada semanalmente.

## Alerta por taxa de queima

Objetivo de disponibilidade da demonstração: 99% das verificações
horárias no mês, orçamento de erro de 1%. Queima de 6 ou mais em
janela longa de 24 h com janela curta de 1 h é incidente; 3 ou mais
em 72 h com 6 h é correção priorizada; 1 ou mais em 30 dias com 72 h
revisa o orçamento. Cálculo executável em `scripts/taxa-de-queima.mjs` e regra completa
em `docs/RUNBOOK.md`.

## Consequência quando o orçamento acaba (ESP-10, 2026-12-26)

A página do jogo é estática no GitHub Pages, então o SLO que importa
é o caixa conseguir abrir e treinar: 99% das verificações horárias
do workflow de uptime em 30 dias, com o orçamento de 1% já declarado
acima. Se o mês fechar fora do orçamento, congela qualquer conversa
nova, nível novo ou redesenho: só entra correção urgente nomeada
pelo mantenedor (jogo que não abre, resposta certa marcada errada) e
correção de segurança, até sete dias seguidos de verificação verde.
Quem decide congelar e descongelar é o mantenedor, registrando a
decisão neste arquivo. Sinal de golpe desatualizado além do frescor
de 180 dias também consome o orçamento, porque treinar com sinal
velho é o defeito que este jogo existe para evitar.

## Quando chamar uma pessoa (ESP-20, 2026-12-28)

O chamado humano exige urgência, ação possível e impacto visível ao
mesmo tempo. Urgência aqui é o jogo ensinando o sinal errado a quem
está no caixa hoje; ação possível é corrigir a rodada, o gabarito ou
retirar a página; impacto visível é a partida responder o contrário
do extrato ou a página fora do ar em horário de uso. Página lenta,
recorde local perdido ou conferência visual falhando geram issue
para a rotina, sem chamar ninguém, porque nenhum dos três elementos
está completo.
