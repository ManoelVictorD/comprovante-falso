# Auditoria especializada: Comprovante Falso

Nove auditores dedicados, nas disciplinas da baseline vigente. O veredito de
cada linha vale somente com a evidência concreta registrada nela; N/A só é
usado quando a superfície auditada não existe neste projeto, com o motivo
explícito na própria linha.

## Histórico (nascimento, 20/12/2026, disciplinas anteriores)

Registro preservado do nascimento, com o mapeamento de disciplinas usado
naquela ocasião. A tabela vigente é a da seção seguinte.

| Auditor | Escopo | Veredito | Evidência |
| --- | --- | --- | --- |
| AUD-01 Segurança de aplicação | CSP, XSS, framing, storage | PASSA | CSP `connect-src 'none'`; `innerHTML` proibido por lint; sanitização testada; frame-buster; CodeQL e Semgrep no CI |
| AUD-02 Supply chain | Dependências, Actions, segredos | PASSA | Lockfile, cooldown de 7 dias, dependency review, Socket, Scorecard, gitleaks, TruffleHog, SHA + actions.lock, zizmor |
| AUD-03 Testes e cobertura | Unidade, fuzz, UI, teclado, mutação | PASSA | 59 testes; cobertura medida com threshold; mutação break de 100% |
| AUD-04 Design e QA visual | Identidade, viewports, estados | PASSA | Tokens de balcão e papel próprios; baselines dos 3 viewports olhadas; estados completos |
| AUD-05 Acessibilidade | axe, teclado, foco, contraste | PASSA | axe zero critical/serious; teclas 1, 2, 3 e P; foco visível; reduced-motion |
| AUD-06 Backend, API e dados | Servidor, banco, dados locais, frescor | PASSA | Sem servidor, API ou banco; recordes locais e frescor verificados com testes adversários |
| AUD-07 Privacidade (LGPD) | Coleta, transmissão, retenção | PASSA | Zero coleta; `connect-src 'none'`; recordes locais apagáveis |
| AUD-08 Performance e operação | Orçamento, console, uptime, frescor | PASSA | Budget medido + 15%; console silencioso; uptime e ZAP agendados |
| AUD-09 Cético | O que pode estar errado e ninguém viu | PASSA com observações | Ver refutações abaixo |

### Refutações céticas do nascimento

- A conversa pode ser confundida com aplicativo real? Mitigado por selo de
  simulação no topo e dentro do aparelho, sem marca de mensageiro e sem
  campo para dado de banco. O realismo da conversa é o ponto do treino.
- O jogo ensina a bloquear demais? Conversas verdadeiras entram em toda
  partida e segurar entrega com valor no extrato é explicado como erro.
- A dica do treino entrega a resposta? Entrega o nome do sinal de propósito:
  o modo é para jogar junto e aprender, sem placar.
- Baseline visual pode mascarar quebra? Tolerância de 1% justificada por
  antialiasing entre navegadores; baselines olhadas no nascimento e diff
  local de 0,000%.
- A fonte do levantamento envelhece? Frescor de 180 dias com workflow semanal.

## Tabela vigente (disciplinas da baseline, auditoria recorrente 20/12/2026)

| Auditor | Veredito | Evidência |
| --- | --- | --- |
| AUD-01 design/personalidade | PASSA | Identidade própria de balcão de loja e papel de comprovante registrada em `docs/DESIGN.md`: kraft `#f4efe2`, verde caixa `#14532d`, carimbo `#c2410c`, recibo `#eab308`, tipografia Fraunces + Archivo; sem paleta Armadaine e sem arquétipo repetido de outro projeto |
| AUD-02 layout visual | PASSA | Baselines `tests/visual/baselines/desktop-1440x900.png`, `tests/visual/baselines/tablet-768x1024.png` e `tests/visual/baselines/celular-390x844.png` olhadas nos três viewports, zero sobreposição, corte ou overflow; gate executável em `scripts/visual-check.mjs` |
| AUD-03 UX/navegação | PASSA | Quatro abas nomeadas (Jogar, Sinais, Recordes, Regras) e fases início, carregando, jogando, retorno, pausa e fim, com modos partida e treino, implementados em `src/App.tsx`; estados nomeados, sem tela morta |
| AUD-04 acessibilidade/performance | PASSA | axe com zero violações critical/serious nos três viewports, teclas 1, 2, 3 e P, foco visível e respeito a reduced-motion; orçamento de performance medido em 341.094 de 392.258 bytes em `scripts/perf-budget.json` |
| AUD-05 front-end/console | PASSA | React 19 com TypeScript estrito, motor de jogo puro em `src/lib/engine.ts`, `innerHTML` proibido por lint, console silencioso verificado por `scripts/console-check.mjs` e 59 testes |
| AUD-06 back-end/API/dados/segurança | N/A | Superfície inexistente: jogo 100% local, sem servidor, API ou banco de dados, CSP com `connect-src 'none'`, sem fetch, XHR ou WebSocket; recordes ficam locais e sanitizados |
| AUD-07 full-stack/integração/contratos | N/A | Superfície inexistente: não há camada de servidor nem integração entre front e back para contratar, pois o jogo roda 100% local com CSP `connect-src 'none'`, sem fetch, XHR ou WebSocket; recordes locais sanitizados |
| AUD-08 arsenal/referências | PASSA | `docs/ARSENAL-2026-12-20.md` registra referência, decisão e evidência de cada prática aplicada: gate visual, mutação com break de 100%, seed determinística, cooldown de dependências e GitHub Actions fixadas por SHA |
| AUD-09 cético independente | PASSA | Refutações registradas e respondidas no histórico acima: confusão com aplicativo real mitigada pelo selo de simulação, bloqueio excessivo refutado pelas conversas verdadeiras em toda partida, dica do treino intencional sem placar, baseline visual com tolerância de 1% justificada e diff local de 0,000%, envelhecimento da fonte controlado por frescor de 180 dias com workflow semanal |
