# Especialistas por disciplina: Comprovante Falso (ESP-01 a ESP-21)

Camada adicional aos auditores AUD-01 a AUD-09 e à auditoria mecânica.
Departamento sem superfície é N/A justificado, nunca pulado.

| ID | Departamento | Veredito | Referência, decisão e evidência |
| --- | --- | --- | --- |
| ESP-01 | Produto e requisitos | PASSA | Dor datada de dezembro de 2026; jogo que treina a decisão dentro da conversa, com treino para a equipe do caixa |
| ESP-02 | Arquitetura de software | PASSA | Motor puro sem DOM, storage isolado, UI com máquina de fases; decisões em docs/architecture.md |
| ESP-03 | UX, UI e design system | PASSA | Identidade de balcão e papel com tokens próprios; retorno explica o sinal onde o olho bate; baselines olhadas |
| ESP-04 | Front-end | PASSA | React 19 e TypeScript estrito; CSP sem rede; console zero; bundle com orçamento |
| ESP-05 | Back-end e API | N/A | Front estático local, sem servidor: superfície inexistente |
| ESP-06 | Dados e BI | N/A | Sem dataset nem dashboard; fonte do levantamento com frescor executável |
| ESP-07 | Mobile | PASSA | Responsivo nos 3 viewports, manifest e service worker versionado |
| ESP-08 | Desktop | N/A | Sem app desktop empacotado: superfície inexistente |
| ESP-09 | IoT e embarcados | N/A | Sem firmware ou hardware: superfície inexistente |
| ESP-10 | Cloud, DevOps e SRE | PASSA | Workflows com permissões mínimas, timeout e custo zero; Pages por workflow |
| ESP-11 | Segurança ofensiva | PASSA | Abuse cases do domínio: simulação rotulada, sem campo para dado de banco, storage hostil sanitizado |
| ESP-12 | Segurança defensiva e AppSec | PASSA | CSP restritiva, canário A49, secret scanning, push protection, gitleaks e TruffleHog |
| ESP-13 | Privacidade, LGPD e governança de IA | PASSA | Zero coleta e zero transmissão; recordes locais apagáveis; sem IA própria |
| ESP-14 | QA e testes em todas as camadas | PASSA | Unidade, fuzz, UI, teclado, cobertura, mutação, visual, axe, overflow e console zero |
| ESP-15 | Performance | PASSA | Orçamento de bytes medido + 15%; fontes só latinas; sem data URI |
| ESP-16 | Acessibilidade | PASSA | axe zero, teclado completo, foco visível, reduced-motion, linguagem simples |
| ESP-17 | Código limpo e higiene | PASSA | Lint e typecheck reais; grep de resíduo do modelo limpo no nascimento |
| ESP-18 | Documentação e DX | PASSA | README, design, matriz, threat model, incidente, adversário e changelog em pt-BR |
| ESP-19 | Release e supply chain | PASSA | Lockfile, cooldown, dependency review, Socket, Scorecard, SHA + actions.lock |
| ESP-20 | Observabilidade e incidente | PASSA | Uptime, ZAP, frescor e mutação agendados; plano de incidente em docs |
| ESP-21 | Dados, ML e IA | N/A | Sem modelo, ML ou IA própria: superfície inexistente |

## Práticas itemizadas ESP-08 a ESP-14 (baseline A127/A128, 2026-12-20)

Veredito prática a prática, aplicável onde a superfície existe e N/A
só por superfície inexistente, conferido ao vivo nesta passada.

- ESP-08 Desktop: N/A, sem aplicativo desktop empacotado: superfície inexistente.
- ESP-09 IoT/embarcado: N/A, sem firmware nem hardware: superfície inexistente.

- ESP-10 Cloud/DevOps/SRE: sem servidor próprio nem nuvem paga; IaC,
  multi-AZ, IAM, cofre de segredo de nuvem, drift e FinOps são N/A por
  superfície inexistente (custo zero, GitHub Pages e Actions). SLO e
  orçamento de erro em `docs/SLO.md`, rollback em `docs/ROLLBACK.md`,
  entrega progressiva com canary de tráfego é N/A sem tráfego próprio:
  a promoção é o merge com CI verde e o rollback é a release anterior.
  Game day de resiliência é N/A sem serviço operado; a resiliência
  provada é a recuperação pela release anterior.
- ESP-11 Segurança ofensiva: superfície mapeada e ameaças em
  `THREAT-MODEL.md` (leitura STRIDE por ativo e fronteira), classes
  IDOR, corrida e exfiltração tratadas conforme a superfície abaixo,
  red team do próprio produto registrado em `docs/TESTE-ADVERSARIO.md`
  quando existe e purple team como validação de detecção pelo canário
  A49 e pelos scanners bloqueantes do CI.
- ESP-12 AppSec: OWASP SAMM como referência de maturidade; SCA com
  ferramenta e gate nomeados no CI (Dependabot com cooldown, Socket,
  Trivy e auditoria do ecossistema), DAST ZAP com `fail_action: true` e
  `.zap/rules.tsv` só com header impossível no GitHub Pages, lockfile
  íntegro conferido na instalação do CI, assinatura de artefato pela
  atestação do workflow de release com SBOM. VEX é N/A sem advisory não
  aplicável aberto; havendo um, o VEX nasce com ele. Análise de
  alcançabilidade: CodeQL e Semgrep no código próprio; govulncheck é
  N/A sem Go. Revisão obrigatória de pull request é N/A sem time: o
  gate é o CI bloqueante com CODEOWNERS.
- ESP-14 QA: pirâmide declarada em `docs/MATRIZ-TESTES.md` (muita
  unidade, integração e adversarial no meio, E2E e visual no topo),
  flaky zero: quarentena só com dono e prazo escritos na matriz, nunca
  teste desligado em silêncio; dados de teste isolados, sintéticos e
  limpos após a rodada; teste exploratório por sessão com charter
  registrado na matriz quando a superfície de UI muda.
- ESP-11 (superfície deste repositório): sem conta nem servidor, IDOR é N/A; corrida e storage hostil sanitizados na leitura dos recordes; exfiltração bloqueada por CSP `connect-src 'none'`, sem campo para dado de banco.
- ESP-13 Privacidade/LGPD/governança de IA Aplicada: zero coleta e zero transmissão, recordes só no navegador e apagáveis na aba Recordes (retenção sob controle da pessoa), base legal como ausência de tratamento em `PRIVACY.md`, zero telemetria, sem IA própria nem decisão automatizada, Shadow AI N/A.

## Práticas itemizadas ESP-15 a ESP-21 (baseline A129/A130, 2026-12-20)

Veredito prática a prática, aplicável onde a superfície existe e N/A
só por superfície inexistente, conferido ao vivo nesta passada.

- ESP-15 Performance: aplicado. Orçamento medido no CI e
  `lighthouserc.json` com LCP até 2,5 s, CLS até 0,1, bloqueio até
  200 ms e teto de JavaScript e CSS do resumo de recursos.
  Core Web Vitals de campo medidos no aparelho por
  `observabilidade-ui.js`, com diagnóstico de INP por Long Animation
  Frames: quadro acima de 50 ms com bloqueio e script causador.
  RAIL, CSS crítico, preload, cache e perfil antes de otimizar
  declarados em `docs/PERFORMANCE.md`; teste de carga com p95 e p99 além do erro em `tests/carga.k6.js`. HTTP/2 ou superior é o
  do GitHub Pages onde a demonstração mora, sem servidor próprio
  para declarar; índice de banco e N+1 são N/A sem banco próprio.
- ESP-16 Acessibilidade: aplicado e verificado. Skip link com âncora
  real, landmarks, rótulos e regiões vivas nomeados, foco visível,
  alvo de toque de 44 por 44 px e linguagem simples. Critérios novos
  da WCAG 2.2 conferidos um a um: foco não obscurecido (2.4.11) sem
  elemento fixo cobrindo o foco e com margem de rolagem nos alvos,
  arrastar com alternativa de toque simples (2.5.7) sem gesto de
  arrastar obrigatório, alvo mínimo (2.5.8) acima do piso interno de
  44, ajuda consistente (3.2.6) no mesmo lugar em toda tela, entrada
  redundante evitada (3.3.7) sem pedir de novo o que já foi dado e
  autenticação acessível (3.3.8) sem teste de memória onde houver
  entrada. Axe executável e teclado conferidos no CI.
- ESP-17 Código limpo: aplicado. `.editorconfig` e `.gitattributes`
  presentes, lint, formato e typecheck reais reprovando no CI,
  cache e artefato gerado fora do versionamento, conventional
  commits declarados no `CONTRIBUTING.md`, refatoração protegida por
  teste de caracterização antes de mexer no comportamento. Knip executável no CI com entradas declaradas em `knip.json`, achado removido ou justificado um a um, com exceções declaradas para as fontes carregadas por url no CSS e para o axe-core lido de node_modules pelo gate visual.
- ESP-18 Documentação e DX: aplicado. README com o que é, por que,
  como usar e captura da interface; `CONTRIBUTING.md`,
  `CODE_OF_CONDUCT.md`, templates de issue e de pull request,
  `CHANGELOG.md` no formato Keep a Changelog e `SUPPORT.md`.
  Documentação nos quatro modos do Diátaxis declarada em
  `docs/DOCUMENTACAO.md`, exemplo executável como está escrito,
  link relativo quebrado zero conferido por ferramenta no CI e
  onboarding pelo caminho do README em minutos. Documentação
  versionada separada é N/A sem versão pública paralela: o documento
  acompanha a release.
- ESP-19 Release e supply chain: aplicado. Tag SemVer com release e
  notas por versão, SBOM anexado e atestação de proveniência do
  workflow de release. Canal estável e de prévia declarados em
  `docs/RELEASE.md`, com verificação da atestação por quem consome
  em `scripts/verificar-atestacao.sh`, identidade do assinante
  conferida e caminho offline com bundle registrado.
- ESP-20 Observabilidade: aplicado. Fronteira de erro acessível na
  interface por `observabilidade-ui.js`, sem vazar dado pessoal.
  Runbook em `docs/RUNBOOK.md` com sinais, recuperação, postmortem
  sem culpa, painel de operação e custo de observabilidade zero
  declarado. Alerta de uptime que fecha só na recuperação e alerta
  por taxa de queima do orçamento de erro em janelas múltiplas no
  runbook e em `docs/SLO.md`, com calculadora executável. Métricas
  RED em serviço e USE em recurso declaradas por superfície no
  runbook; tracing distribuído é N/A sem serviço próprio em rede e
  log estruturado vale onde há serviço, sem dado pessoal.
- ESP-21 Dados, ML e IA Aplicada: N/A justificado: sem modelo de ML ou IA e sem conjunto de dados publicado; conversas simuladas do jogo, sem dado real de pessoa. Veredito determinístico auditável dispensa cartão de modelo, e a avaliação humana amostral vale para mudança de regra, registrada no cartão de dados quando houver conjunto.

## 2026-12-22 frente G (ESP-19 release/supply chain + ESP-17 higiene)

- SECURITY.md: tabela de versões suportadas coerente com a versão real
  (1.0.0, tag v1.0.0), canal de reporte e prazo de resposta conferidos, política
  de release imutável registrada (tag nunca reescrita, correção em
  versão nova, SBOM + SHA256SUMS + atestação de proveniência).
- release.yml: removido o fallback com sobrescrita de artefato
  publicado; release existente faz o workflow falhar.
- ESP-17: gate Knip 6.57.0 ja existente no CI (npm run knip apos npm ci) conferido nesta passada, sem enfraquecer; baseline local sem node_modules so aponta binarios e config nao carregada, a prova do gate e o job de CI do HEAD final; excecoes ja nomeadas no knip.json: fontes @fontsource-variable e axe-core.

## ESP-20 Observabilidade e incidente: correção pós-re-auditoria de 2026-12-23

- Veredito ESP-20: PASSA nesta correção. A re-auditoria da passada de 2026-12-23 16:30 reprovou `docs/RUNBOOK.md` por similaridade de molde com runbooks de outros repositórios. O documento foi reescrito específico deste serviço: runbook reescrito a partir das rodadas do jogo de caixa, do teto de tamanho servido e da validade da fonte do golpe. Temas de subida, saúde, diagnóstico, rollback e escalação presentes, com comandos reais do repositório.

## Passada ESP-08 a ESP-14 de 2026-12-26 (baseline A179)

Como cada tipo de mudança é revisado aqui (ESP-12, SSDF PW.7):
conversa ou sinal de golpe novo pede leitura humana da conversa
inteira contra a fonte do alerta e teste no motor; mudança de
interface pede design-lint, axe e conferência visual; dependência
pede auditoria e leitura do que mudou. O CI já roda eslint, knip,
typecheck, cobertura vitest, Semgrep, CodeQL, gitleaks, Trivy,
scorecard, ZAP e o frescor da fonte. Triagem desta passada: o SLO
não dizia o que acontece quando o orçamento acaba, agora diz; o
PRIVACY.md afirmava não coletar dado sem o registro formal do
art. 37, agora o registro declara a ausência com o fluxo conferido;
faltava teste de transição da sequência de acertos, criado.

Vereditos: ESP-08 N/A, jogo web estático, sem desktop Electron.
ESP-09 N/A, sem firmware nem dispositivo. ESP-10 PASSA, consequência
do orçamento em docs/SLO.md. ESP-11 N/A, não há servidor próprio: a
página é estática no Pages e a CSP bloqueia conexão de rede, logo
não existe origem para refletir. ESP-12 PASSA, decisão acima.
ESP-13 PASSA, registro de ausência de tratamento no PRIVACY.md.
ESP-14 PASSA, teste de transição da partida com cobertura declarada.

## ESP-15 a ESP-21 (2026-12-28)

Matriz conferida no código e aplicada nesta passada. ESP-15 N/A:
a partida é texto, forma e cor; nenhum elemento de imagem de conteúdo pede srcset, e ícone de manifesto não é conteúdo. ESP-16 PASSA: cada aba do jogo (jogar, sinais, recordes e regras e fontes) agora atualiza o título da página ao abrir. ESP-17 PASSA:
registro do service worker justificado no lugar e arquivo ilegível do check-links declarado; armazenamento local já explicava a queda para memória. ESP-18 PASSA: .env.example novo com CHROME_PATH, CHROMIUM_EXECUTABLE e CI, registrando que BASE_URL e PROD são injetados pelo Vite e não se definem no ambiente. ESP-19 PASSA: A revisão de dependência do ci.yml é restrita a pull request, falha em severidade alta e usa ação fixada por SHA completo. ESP-20 PASSA: Critério próprio de chamado humano entrou no docs/SLO.md: urgência, ação possível e impacto visível precisam coexistir. ESP-21 N/A:
jogo de reconhecimento com gabarito fixo de sinais, sem modelo treinado nem inferência servida.

Resumo da matriz: ESP-15 N/A, ESP-16 PASSA, ESP-17 PASSA, ESP-18 PASSA, ESP-19 PASSA, ESP-20 PASSA, ESP-21 N/A.
