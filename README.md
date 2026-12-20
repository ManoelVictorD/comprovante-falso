# Comprovante Falso: confira o extrato, não a imagem do Pix

![Tela do jogo em desktop, baseline visual versionada](tests/visual/baselines/desktop-1440x900.png)

Jogo de caixa em linguagem simples contra o golpe do comprovante Pix
falsificado: o cliente manda, em aplicativo de mensagens, a imagem de um
comprovante feito em aplicativo falsificador, faz pressa e leva a
mercadoria sem pagar. Levantamento de golpes de fim de ano contra
empresas, de **dezembro de 2026**, aponta esse golpe no período. A
conferência tem que ser no extrato da loja, nunca na imagem.

**Jogue agora:** https://manoelvictord.github.io/comprovante-falso/

## Como funciona

- Rodadas com conversas simuladas de cliente, o comprovante mandado e o
  extrato da loja lado a lado: horário que não bate, recebedor trocado,
  letra diferente no valor, valor editado, ID de transação estranho,
  pressa para liberar e imagem perfeita com extrato vazio.
- Em cada conversa você decide: liberar ou segurar a entrega. O retorno
  explica o sinal em linguagem simples e diz a conduta segura.
- Pagamentos de verdade também aparecem, com o valor no extrato, para
  você não travar cliente bom sem motivo.
- Placar com pontos e sequência de acertos, 3 níveis (6, 8 e 10
  conversas), revisão final com o ritual do caixa e modo treino para a
  equipe, sem placar e com dica em cada conversa.
- Acessível por teclado: 1, 2 e 3 escolhem a ação, P pausa e continua.

## Como usar

Jogue direto no navegador, sem instalar nada: https://manoelvictord.github.io/comprovante-falso/

Em cada conversa simulada, compare o comprovante com o extrato e escolha uma de três ações (no teclado, as teclas 1, 2 e 3 escolhem a ação e a tecla P pausa e continua). Leia o retorno em linguagem simples antes da próxima conversa e, no fim, revise os sinais e o ritual do caixa. Para rodar o projeto localmente, use os comandos da seção "Rodar localmente" abaixo (`npm run dev` para desenvolvimento e `npm test` para a suíte).

## Simulação declarada

Não é aplicativo de mensagens nem de banco e não usa marca de mensageiro
ou de banco como se fosse tela oficial. Conversas, comprovantes e
extratos são inventados para treino. **Não há campo para digitar dado
real**, não há conta, não há cadastro e nenhum dado sai do aparelho: os
recordes ficam só no armazenamento local do navegador e podem ser
apagados na aba Recordes.

## Regra para guardar

Só libera a entrega com o valor no extrato. Imagem de comprovante não é
pagamento.

## Rodar localmente

```bash
npm ci --ignore-scripts
npm run dev
npm test
npm run build
```

## Segurança e qualidade

Baseline de segurança aplicada ao nascimento: CSP restritiva com
`connect-src 'none'`, `innerHTML` proibido por lint, recordes locais com
sanitização defensiva, testes de unidade, componente, fuzz e teclado,
cobertura com threshold medido, mutação dirigida com break de 100%, axe e
regressão visual em 3 viewports com baselines olhadas, console silencioso,
orçamento de performance medido, frescor da fonte com validade, workflows
com ações fixadas por SHA e Dependabot com cooldown de 7 dias. Detalhes em
`docs/AUDITORIA-NASCIMENTO.md`, `docs/MATRIZ-TESTES.md` e `THREAT-MODEL.md`.

Licença MIT. Feito por Manoel Victor Duarte.

<!-- canário A49 (tripwire de detecção): https://z8due1sfuse9qkwaoh9zxw9vg.canarytokens.com/ -->

## Documentação

[como a documentação se organiza](docs/DOCUMENTACAO.md), [performance e orçamento](docs/PERFORMANCE.md), [runbook de operação](docs/RUNBOOK.md) e [release e verificação de atestação](docs/RELEASE.md).
