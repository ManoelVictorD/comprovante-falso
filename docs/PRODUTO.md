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

## Árvore de oportunidade e solução (OST, baseline A131)

Resultado ligado à North Star já registrada acima, rodadas de treino
concluídas com a decisão certa e o sinal explicado: aumentar a fração
de rodadas em que a pessoa confere o extrato antes de decidir, inclusive
nas conversas de pagamento verdadeiro, sem bloquear cliente bom.

Oportunidades, da dor documentada:

- A imagem do comprovante parece perfeita e a pressa do cliente empurra
  a liberação antes de qualquer conferência.
- Quem atende no balcão ou entrega ao motoboy decide sob pressão, sem
  ritual treinado para ganhar tempo.
- Treino que só mostra golpe ensina bloqueio indiscriminado e passa a
  travar pagamento verdadeiro.
- Explicar o sinal depois do erro raramente acontece na loja real; o
  aprendizado fica no prejuízo.

Soluções comparadas:

| Solução | Veredito | Motivo |
|---|---|---|
| Jogo de caixa com conversa simulada, comprovante e extrato lado a lado, decisão de liberar ou segurar e retorno que explica o sinal (adotada) | Adotada | Treina a decisão no contexto em que ela acontece, com pagamento verdadeiro no meio |
| Cartilha com lista de sinais de comprovante falso | Descartada como produto principal | Lista lida fora da pressão não vira reflexo na hora da entrega |
| Verificador automático de imagem de comprovante | Descartada | Promete prova onde não há: imagem boa não é pagamento, e o ritual certo é olhar o extrato |
| Modo treino para a equipe com dica em cada conversa, sem placar | Adotada como complemento, evolução seguinte é pacote de conversas novas por tipo de loja | Dono treina funcionário sem transformar aprendizado em competição; conversa nova só com sinal novo documentado |

Teste de suposição da próxima evolução: antes de produzir pacote novo
de conversas, testar se o ritual fica depois do jogo. Hipótese declarada
antes de medir: pelo menos 7 de 10 participantes, numa conversa nova
não vista no treino, dizem que só liberam com o valor no extrato antes
de olhar a imagem. Abaixo disso, a evolução prioritária vira reforçar a
revisão final do ritual, não aumentar o número de rodadas.

## Classificação de Kano (baseline A158)

Origem declarada: hipótese fundamentada no uso documentado no README e
na dor registrada acima, sem amostra de lojistas e sem nenhum
coeficiente de satisfação ou de insatisfação inventado. Coeficiente só
entra quando o par de perguntas funcional e disfuncional for aplicado a
amostra real.

| Funcionalidade | Classe | Justificativa |
|---|---|---|
| Comprovante e extrato lado a lado na mesma tela da decisão | Obrigatória | Sem comparação direta, o treino não ensina a conferência que resolve o golpe |
| Retorno que explica o sinal e a conduta segura após decidir | Obrigatória | Acertar sem entender não transfere para a conversa seguinte |
| Pagamentos verdadeiros misturados às rodadas | Obrigatória | Sem eles, o jogo ensina bloquear todo mundo e quebra a métrica de guarda |
| Simulação declarada, sem marca de mensageiro ou banco como oficial | Obrigatória | Treino que imita tela oficial vira material de golpe reaproveitável |
| Níveis com mais conversas e sinais variados | Desempenho | Quanto maior a variedade de sinais, mais perto do golpe real fica o treino |
| Placar com pontos e sequência de acertos | Desempenho | Sustenta a vontade de terminar as rodadas sem trocar aprendizado por pressa |
| Modo treino para a equipe, sem placar e com dica | Atrativa | Dono capacita funcionário novo sem expor quem errou |
| Revisão final com o ritual do caixa | Atrativa | Fecha o jogo com a frase que precisa ficar na cabeça na loja |
| Recordes guardados só no aparelho, apagáveis | Indiferente para a maioria | Motiva alguns, mas ninguém treina pelo recorde |
| Campo para colar comprovante real e receber veredito | Reversa | Pediria dado real de cliente, criaria prova falsa sobre imagem e destruiria o ritual do extrato |

Regra de lançamento: funcionalidade obrigatória incompleta reprova o
lançamento. Indiferente ou reversa não entra sem justificativa
registrada neste documento.
