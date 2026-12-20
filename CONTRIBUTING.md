# Contribuindo

1. Rode `npm ci --ignore-scripts`, `npm test`, `npm run lint` e
   `npm run typecheck` antes de abrir PR.
2. Conversa nova precisa de exatamente uma ação segura, retorno explicativo
   em linguagem simples e sinal apontado (ou conversa verdadeira declarada).
3. Nunca adicione campo para digitar código, coleta de dado ou marca de
   aplicativo de mensagens como se fosse oficial.
4. Mudança visual exige atualizar as baselines com revisão registrada em
   `docs/AUDITORIA-NASCIMENTO.md`.
5. Português do Brasil impecável, sem travessão nos textos do produto.

## Mensagens de commit

Conventional Commits em português: `feat:`, `fix:`, `docs:`,
`test:`, `refactor:`, `chore:` e `perf:`, com escopo quando ajudar,
por exemplo `fix(interface): foco visível no botão principal`.
Mudança que quebra compatibilidade marca `!` e explica no corpo.
Refatoração de comportamento existente nasce protegida por teste de
caracterização que fixa o comportamento atual antes da mudança.
