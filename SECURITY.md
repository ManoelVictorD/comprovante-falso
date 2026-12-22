# Segurança

Comprovante Falso é um jogo estático 100% local: sem servidor, sem conta,
sem coleta de dados e sem nenhum campo para digitar dado de banco.

## Reportar vulnerabilidade

Use o relato privado de vulnerabilidades do GitHub (aba Security deste
repositório) ou o contato em `public/.well-known/security.txt`. Não abra
issue pública com detalhe explorável antes da correção.

## Práticas aplicadas

- CSP via meta com `default-src 'self'` e `connect-src 'none'`; proteção
  contra framing por script clássico no head.
- `innerHTML` proibido por lint; texto entra por JSX, que escapa por padrão.
- Recordes locais sanitizados na leitura: dado corrompido nunca quebra o jogo.
- Dependências com lockfile, Dependabot com cooldown de 7 dias, dependency
  review, CodeQL, Semgrep, gitleaks com config que estende a padrão,
  TruffleHog, Trivy, zizmor, SBOM e ações fixadas por SHA com actions.lock.
- Secret scanning e push protection habilitados no repositório.

## Versões suportadas

| Versão | Suporte de segurança |
|---|---|
| 1.0.x (atual: 1.0.0, tag v1.0.0) | Sim, correções de segurança |
| anteriores a 1.0 | Não |

## Release imutável

Reporte pelo canal acima; primeira resposta em até 7 dias corridos.

- Tag publicada nunca é movida, reescrita ou reutilizada. Correção sai
  sempre em versão nova, com incremento de patch no SemVer.
- Artefato de release nunca é substituído: o workflow de release falha
  se a release da tag já existir, sem sobrescrever arquivo publicado.
- Cada release publica SBOM SPDX, arquivo `SHA256SUMS` com o checksum
  SHA-256 dos artefatos e atestação de proveniência do build. Confira o
  checksum antes de usar qualquer artefato baixado.
