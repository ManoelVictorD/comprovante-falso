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
