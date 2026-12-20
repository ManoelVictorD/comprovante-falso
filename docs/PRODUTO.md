# Produto: Comprovante Falso

Dor real: nos golpes de fim de ano contra empresas (levantamento de
dezembro de 2026), o cliente manda em aplicativo de mensagens a imagem
de um comprovante Pix feito em aplicativo falsificador e leva a
mercadoria sem pagar. Quem paga é o dono da loja que vende por mensagem
e o funcionário que entrega no balcão ou para o motoboy.

Produto: jogo de caixa em linguagem simples. Rodadas com conversas
simuladas, o comprovante mandado e o extrato da loja lado a lado
(horário que não bate, recebedor trocado, letra diferente no valor,
valor editado, ID de transação estranho, pressa para liberar, imagem
perfeita com extrato vazio), decisão de liberar ou segurar a entrega,
feedback que explica o sinal, placar, níveis, revisão final com o
ritual do caixa e modo treino para a equipe. Acessível por teclado, sem
coletar dado e sem pedir dado real em nenhum campo. Simulação
declarada, sem marca de mensageiro ou de banco como se fosse oficial.

Diferencial: treina a decisão dentro da conversa, com comprovante e
extrato comparáveis na mesma tela, incluindo pagamentos verdadeiros
para não ensinar bloqueio indiscriminado, e termina com o ritual que
resolve o golpe: só libera a entrega com o valor no extrato.

## Produto, persona e métricas (ESP-01)

Jobs-to-be-done (JTBD): Quando chega a imagem de um comprovante Pix, quero treinar a conferência contra o extrato dentro da conversa simulada, para só liberar com o valor no extrato.

Métrica North Star: Rodadas de treino concluídas com a decisão certa e o sinal explicado.

Métrica de guarda: Pagamento verdadeiro não é bloqueado por treino: o ritual confere o extrato, não a imagem.

Critério de aceite: fluxo principal funciona como documentado, com estados de erro claros, acessível por teclado com foco visível e movimento reduzido, e regressão coberta por teste automatizado no CI.
