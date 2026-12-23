# Operação do Comprovante Falso

Jogo de treino para quem trabalha no caixa: a rodada apresenta a
imagem de um comprovante Pix mandada por mensagem, com pressa e
história convincente, e a pessoa decide se libera a mercadoria. A
lição do jogo é conferir o extrato, nunca a imagem. Não há servidor
nem conta: o progresso fica no aparelho, em `src/lib/storage.ts`, e a
lógica das rodadas vive em `src/lib/engine.ts`.

## Antes de publicar qualquer rodada nova

1. Escreva o caso no motor (`src/lib/engine.ts`) com os sinais que o
   jogador pode conferir: nome, valor, horário, banco e o que o
   extrato mostraria.
2. Rode `npm run typecheck` e `npm test`; rodada sem teste do caminho
   certo e do caminho do golpe não sobe.
3. `npm run build` gera o pacote; `npm run preview` mostra o jogo como
   o lojista vai ver, no celular primeiro.
4. O tamanho servido tem teto medido em `docs/SLO.md` (dist até
   403.549 bytes). Estourar o orçamento de performance reprova no CI
   pelo `npm run perf-budget`, porque caixa com internet ruim também
   precisa abrir o treino.

## Saúde do jogo no ar

`uptime.yml` confere a página publicada e o console silencioso é
cobrado a cada push por `npm run console-check`. Saúde de conteúdo:
o alerta sobre o golpe tem fonte com validade de revisão de até 180
dias, vigiada semanalmente por `scripts/check-frescor.mjs`. Se o
golpe mudar de cara, por exemplo comprovante gerado por IA com QR
verdadeiro de outro valor, a rodada antiga vira desinformação e o
frescor é quem avisa.

## Falhas que já têm cara conhecida

- Rodada trava sem avançar: reproduza com as mesmas escolhas, olhe o
  estado em `src/lib/engine.ts` e o console. Estado salvo antigo em
  `src/lib/storage.ts` pode não casar com rodada nova; a correção é
  migrar ou descartar o progresso com aviso, nunca travar o jogador.
- Imagem do comprovante ilegível no celular: é defeito de treino, não
  de estética. Confira a baseline visual em `tests/visual/baselines/`
  e o `npm run visual-check` antes de trocar a arte.
- Jogador relata que o jogo ensinou errado: trate como incidente de
  conteúdo. Reproduza a rodada, corrija o sinal ensinado e registre
  no CHANGELOG o período em que a lição errada ficou no ar.
- Página fora do ar: última execução de `pages.yml` primeiro, código
  depois.

## Desfazer uma publicação

Rollback pela release anterior, no caminho de `docs/ROLLBACK.md`,
mantendo o progresso salvo no aparelho de quem já treinou. Tag
publicada não se reescreve; a rodada corrigida sai em versão nova com
a explicação do que mudou.

## Para quem escalar

O mantenedor do repositório responde pelo jogo. Escala na hora, por
issue de alerta, relato de lição errada que possa fazer um lojista
liberar mercadoria sem pagamento, e qualquer página clonada usando o
nome do treino para pedir dado bancário. Segurança segue o canal
privado de `SECURITY.md`. Sugestão de rodada nova entra como issue
com a história do golpe e a fonte, sem dado real de vítima.
