# Auditoria de nascimento: Comprovante Falso (20/12/2026)

Nascimento completo conferido item a item antes da publicação, com
evidência executável. N/A só por superfície inexistente.

- Produto: dor datada (levantamento de golpes de fim de ano, dezembro de 2026),
  simulação declarada, sem marca de mensageiro ou de banco, sem campo
  para dado real, sem coleta.
- Interface: identidade própria de balcão e papel (fundo #f4efe2, verde
  #14532d, carimbo #c2410c, recibo #eab308), tokens em `src/index.css` e `docs/DESIGN.md`.
- Testes: 59 testes verdes (unidade, componente, fuzz, teclado, bootstrap).
- Cobertura medida: 98,78 linhas, 97,93 statements, 94,90 branches e 96,87
  funções; threshold travado logo abaixo do medido em `vitest.config.ts`.
- Mutação dirigida: 7 mutantes, break de 100% (`npm run mutation`).
- Visual: baselines desktop 1440x900, tablet 768x1024 e celular 390x844
  geradas e olhadas; sem sobreposição, corte ou overflow; axe zero
  critical/serious; diff de regressão 0,000% na reconferência local.
- Console silencioso jogando o nível 1 e navegando pelas 4 abas.
- Performance: dist medido em 341.094 bytes; orçamento de 392.258 bytes
  (medido + 15%) em `scripts/perf-budget.json`.
- Frescor: fonte do levantamento com validade de 180 dias e workflow semanal.
- Segurança: CSP restritiva, `innerHTML` proibido por lint, storage
  sanitizado, gitleaks estendendo a config padrão, ações por SHA com
  actions.lock, Dependabot com cooldown de 7 dias, CODEOWNERS presente.
- Documentos: README, SECURITY, THREAT-MODEL com A57 a A64 tratados,
  INCIDENT-RESPONSE, MATRIZ-TESTES, DESIGN, PRODUTO, arquitetura, ADR,
  AUDITORIA-ESPECIALIZADA (AUD-01 a AUD-09), ESPECIALISTAS (ESP-01 a
  ESP-21), ARSENAL-2026-12-20 e CHANGELOG.
- Resíduo do modelo estrutural: grep limpo de nome, tema, paleta e fontes
  do projeto usado como base estrutural.
