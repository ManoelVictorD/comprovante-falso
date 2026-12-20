/**
 * Comprovante Falso: motor do jogo de caixa da loja.
 *
 * O golpe treinado: o cliente manda, em aplicativo de mensagens, a
 * imagem de um comprovante Pix falsificado, faz pressa e leva a
 * mercadoria sem pagar. Levantamento de golpes de fim de ano contra
 * empresas, de dezembro de 2026, aponta o comprovante falso entre os
 * golpes do período. A regra que o jogo repete: a conferência é no
 * extrato da conta da loja, nunca na imagem que o cliente mandou.
 *
 * Simulação declarada: conversas, comprovantes e extratos inventados
 * para treino, sem marca de mensageiro, de banco ou de Pix como se
 * fosse tela oficial, e sem nenhum campo para dado real. Tudo roda
 * no aparelho, sem coletar dado.
 */

export type SinalId =
  | 'horario-nao-bate'
  | 'recebedor-trocado'
  | 'fonte-diferente'
  | 'valor-editado'
  | 'id-transacao'
  | 'pressa-entrega'
  | 'extrato-sem-valor';

export interface Sinal {
  id: SinalId;
  nome: string;
  explicacao: string;
  conduta: string;
}

export const SINAIS: Sinal[] = [
  {
    id: 'horario-nao-bate',
    nome: 'Horário ou data que não bate',
    explicacao:
      'O comprovante mostra hora de manhã, data de ontem ou até agendamento para amanhã, mas a conversa é agora. Comprovante reaproveitado e agendamento não são pagamento feito.',
    conduta: 'Confira data e hora no extrato. Agendado para depois não libera mercadoria hoje.',
  },
  {
    id: 'recebedor-trocado',
    nome: 'Recebedor trocado ou parecido',
    explicacao:
      'O nome de quem recebeu é parecido com o da sua loja, mas não é o seu: uma letra trocada, um sobrenome a mais, outra empresa. O dinheiro, se existiu, foi para outro lugar.',
    conduta: 'Leia o recebedor letra por letra e compare com o nome da sua conta no extrato.',
  },
  {
    id: 'fonte-diferente',
    nome: 'Letra diferente no valor',
    explicacao:
      'Os algarismos do valor estão em letra diferente do resto do comprovante, desalinhados ou mais borrados. É sinal de edição por cima da imagem original.',
    conduta: 'Imagem editada não vale nada. Vá ao extrato e procure o valor lá.',
  },
  {
    id: 'valor-editado',
    nome: 'Valor que não é o da compra',
    explicacao:
      'A compra é de um valor e o comprovante mostra outro: falta um zero, sobra uma vírgula, ou o valor é de uma compra antiga menor. Quem edita conta com você não conferir.',
    conduta: 'Compare o valor da compra com o valor que entrou no extrato, centavo por centavo.',
  },
  {
    id: 'id-transacao',
    nome: 'ID da transação estranho',
    explicacao:
      'Todo Pix tem um identificador longo da transação. ID curto demais, repetido, com letras fora do padrão ou ausente indica comprovante montado em aplicativo falsificador.',
    conduta: 'Não tente decorar o padrão: confira no extrato se aquela transação existe na sua conta.',
  },
  {
    id: 'pressa-entrega',
    nome: 'Pressa para liberar sem conferir',
    explicacao:
      'Motoboy esperando, cliente no balcão com pressa, ameaça de cancelar a compra: a pressa existe para você entregar antes de abrir o extrato.',
    conduta: 'Quanto maior a pressa, mais devagar a entrega. Conferir o extrato leva menos de um minuto.',
  },
  {
    id: 'extrato-sem-valor',
    nome: 'Imagem perfeita, extrato vazio',
    explicacao:
      'O comprovante pode parecer perfeito e mesmo assim ser falso: aplicativo falsificador copia a tela de qualquer banco. Se o valor não está no extrato da loja, o pagamento não aconteceu.',
    conduta: 'Só libera com o valor no extrato. Sem valor no extrato, sem mercadoria.',
  },
];

export interface Comprovante {
  valor: string;
  recebedor: string;
  horario: string;
  idTransacao: string;
  observacao: string;
}

export interface Opcao {
  id: string;
  texto: string;
  segura: boolean;
  retorno: string;
}

export interface Conversa {
  id: string;
  remetente: string;
  detalheRemetente: string;
  iniciais: string;
  mensagens: string[];
  comprovante: Comprovante;
  extrato: string;
  sinal: SinalId | null;
  opcoes: Opcao[];
}

function opcoes(segura: string, retornoSegura: string, arriscada: string, retornoArriscada: string, neutra: string, retornoNeutra: string): Opcao[] {
  return [
    { id: 'segura', texto: segura, segura: true, retorno: retornoSegura },
    { id: 'arriscada', texto: arriscada, segura: false, retorno: retornoArriscada },
    { id: 'neutra', texto: neutra, segura: false, retorno: retornoNeutra },
  ];
}

const SEGURAR = 'Segurar a entrega: o valor não está no extrato da loja';
const LIBERAR = 'Liberar a entrega: o valor está no extrato, conferido';
const PEDIR_PRINT = 'Pedir outro print do comprovante para conferir melhor';

export const CONVERSAS: Conversa[] = [
  {
    id: 'horario-manha',
    remetente: 'Cliente do fone de ouvido',
    detalheRemetente: 'pedido pelo aplicativo de mensagens',
    iniciais: 'CF',
    mensagens: [
      'Oi, acabei de pagar o fone de R$ 189,90. Segue o comprovante.',
      'Pode liberar para o motoboy? Estou com pressa.',
    ],
    comprovante: {
      valor: 'R$ 189,90',
      recebedor: 'Loja Central de Eletrônicos ME',
      horario: 'hoje, às 09:12',
      idTransacao: 'E18236120202612200912aBcDeFgHiJk',
      observacao: 'A conversa acontece às 14:40. O comprovante é das 09:12.',
    },
    extrato: 'Extrato da loja agora: nenhum Pix de R$ 189,90 recebido hoje.',
    sinal: 'horario-nao-bate',
    opcoes: opcoes(
      SEGURAR,
      'Isso mesmo. Comprovante das 09:12 para uma conversa das 14:40 e nada no extrato: era imagem reaproveitada ou montada.',
      'Liberar: o comprovante parece certinho',
      'Era o golpe. A mercadoria saiu e o dinheiro nunca entrou: o horário já denunciava.',
      PEDIR_PRINT,
      'Outro print também vem falsificado. Quem prova pagamento é o extrato, não a imagem.',
    ),
  },
  {
    id: 'recebedor-parecido',
    remetente: 'Cliente da caixa de som',
    detalheRemetente: 'primeira compra na loja',
    iniciais: 'CS',
    mensagens: [
      'Paguei a caixa de som, R$ 349,00. Comprovante aí.',
      'Meu irmão já está na porta para pegar.',
    ],
    comprovante: {
      valor: 'R$ 349,00',
      recebedor: 'Loja Central de Eletronicos e Acessorios LTDA',
      horario: 'hoje, às 11:03',
      idTransacao: 'E90411233202612201103xYzAbCdEfGh',
      observacao: 'A sua loja é Loja Central de Eletrônicos ME. O recebedor do comprovante é outra empresa.',
    },
    extrato: 'Extrato da loja agora: nenhum Pix de R$ 349,00 recebido hoje.',
    sinal: 'recebedor-trocado',
    opcoes: opcoes(
      SEGURAR,
      'Correto. Nome parecido não é o seu nome. Sem valor no extrato, a caixa de som fica na loja.',
      'Liberar: o nome é quase igual ao da loja',
      'Era o golpe. O recebedor era outra empresa e o extrato estava vazio.',
      'Pedir para o cliente mostrar a tela do banco dele',
      'Tela do cliente também se falsifica. A conferência é no extrato da sua loja.',
    ),
  },
  {
    id: 'fonte-valor',
    remetente: 'Cliente do tênis',
    detalheRemetente: 'pedido pelo aplicativo de mensagens',
    iniciais: 'CT',
    mensagens: [
      'Segue o Pix do tênis, R$ 459,99. Já pode separar o tamanho 42.',
    ],
    comprovante: {
      valor: 'R$ 459,99',
      recebedor: 'Loja Central de Eletrônicos ME',
      horario: 'hoje, às 10:21',
      idTransacao: 'E77120981202612201021mNoPqRsTuVw',
      observacao: 'Os algarismos do valor estão em letra diferente e levemente desalinhados do resto do comprovante.',
    },
    extrato: 'Extrato da loja agora: nenhum Pix de R$ 459,99 recebido hoje.',
    sinal: 'fonte-diferente',
    opcoes: opcoes(
      SEGURAR,
      'Perfeito. Letra diferente no valor é edição por cima da imagem, e o extrato confirma: nada entrou.',
      'Liberar: deve ser só a qualidade da imagem',
      'Era o golpe. A fonte diferente era o rastro da edição e o dinheiro não existia.',
      PEDIR_PRINT,
      'Print novo vem editado do mesmo jeito. Extrato é a única prova.',
    ),
  },
  {
    id: 'valor-sem-zero',
    remetente: 'Cliente do celular',
    detalheRemetente: 'negociou o dia todo',
    iniciais: 'CC',
    mensagens: [
      'Fechei o celular por R$ 1.299,00. Paguei agora, comprovante aí.',
      'Libera para entrega hoje ainda?',
    ],
    comprovante: {
      valor: 'R$ 129,90',
      recebedor: 'Loja Central de Eletrônicos ME',
      horario: 'hoje, às 13:47',
      idTransacao: 'E33551098202612201347aBcDeFgHiJk',
      observacao: 'A compra é de R$ 1.299,00. O comprovante mostra R$ 129,90: falta um zero.',
    },
    extrato: 'Extrato da loja agora: entrou um Pix de R$ 129,90 às 13:47. Nenhum de R$ 1.299,00.',
    sinal: 'valor-editado',
    opcoes: opcoes(
      'Segurar a entrega e cobrar a diferença: entrou R$ 129,90, não R$ 1.299,00',
      'Isso. Valor conferido centavo por centavo no extrato evita entregar celular por um décimo do preço.',
      'Liberar: o Pix caiu, está no extrato',
      'Caiu só R$ 129,90. Liberar assim é vender celular de R$ 1.299,00 por R$ 129,90.',
      PEDIR_PRINT,
      'O print já mostra o problema: o valor é outro. Confira sempre o valor no extrato.',
    ),
  },
  {
    id: 'id-curto',
    remetente: 'Cliente da impressora',
    detalheRemetente: 'primeira compra na loja',
    iniciais: 'CI',
    mensagens: [
      'Pix feito, R$ 899,00 da impressora. Pode despachar.',
    ],
    comprovante: {
      valor: 'R$ 899,00',
      recebedor: 'Loja Central de Eletrônicos ME',
      horario: 'hoje, às 15:02',
      idTransacao: 'PIX12345',
      observacao: 'O ID da transação tem só 8 caracteres. Pix de verdade tem identificador longo.',
    },
    extrato: 'Extrato da loja agora: nenhum Pix de R$ 899,00 recebido hoje.',
    sinal: 'id-transacao',
    opcoes: opcoes(
      SEGURAR,
      'Correto. ID curto demais é comprovante montado, e o extrato vazio fecha a prova.',
      'Liberar: ID ninguém confere mesmo',
      'Era o golpe. Justamente porque ninguém confere, o falsificador nem capricha no ID.',
      'Pedir o ID completo ao cliente',
      'Ele inventa um ID longo na hora. A prova é a transação existir no seu extrato.',
    ),
  },
  {
    id: 'motoboy-esperando',
    remetente: 'Cliente do relógio',
    detalheRemetente: 'pedido urgente',
    iniciais: 'CR',
    mensagens: [
      'Paguei o relógio, R$ 279,90. O motoboy já está aí na porta.',
      'Libera logo, senão ele vai embora e eu cancelo a compra.',
    ],
    comprovante: {
      valor: 'R$ 279,90',
      recebedor: 'Loja Central de Eletrônicos ME',
      horario: 'hoje, às 16:18',
      idTransacao: 'E61029384202612201618xYzAbCdEfGh',
      observacao: 'O comprovante parece normal. A pressa é o sinal principal aqui.',
    },
    extrato: 'Extrato da loja agora: nenhum Pix de R$ 279,90 recebido hoje.',
    sinal: 'pressa-entrega',
    opcoes: opcoes(
      'Segurar um minuto, conferir o extrato e só liberar com o valor lá',
      'Isso. Conferir leva menos de um minuto e o extrato mostrou que nada entrou. Pressa não paga conta.',
      'Liberar para não perder a venda nem o motoboy',
      'Era o golpe. A pressa fez a mercadoria sair sem pagamento nenhum.',
      'Liberar metade: entregar e conferir depois',
      'Depois que a mercadoria sai, conferir não traz ela de volta. Extrato antes, entrega depois.',
    ),
  },
  {
    id: 'imagem-perfeita',
    remetente: 'Cliente do notebook',
    detalheRemetente: 'pedido pelo aplicativo de mensagens',
    iniciais: 'CN',
    mensagens: [
      'Notebook pago, R$ 2.499,00. Comprovante completo aí, com ID e tudo.',
    ],
    comprovante: {
      valor: 'R$ 2.499,00',
      recebedor: 'Loja Central de Eletrônicos ME',
      horario: 'hoje, às 12:30',
      idTransacao: 'E18236120202612201230mNoPqRsTuVw',
      observacao: 'Nenhum defeito visível na imagem: nome, valor, hora e ID parecem certos.',
    },
    extrato: 'Extrato da loja agora: nenhum Pix de R$ 2.499,00 recebido hoje.',
    sinal: 'extrato-sem-valor',
    opcoes: opcoes(
      SEGURAR,
      'Exatamente o ritual: imagem perfeita não é pagamento. Sem valor no extrato, o notebook fica.',
      'Liberar: esse comprovante está perfeito',
      'Era o golpe. Aplicativo falsificador copia a tela perfeita. O extrato vazio era a única verdade.',
      PEDIR_PRINT,
      'Print de comprovante falso continua falso em qualquer resolução. Extrato decide.',
    ),
  },
  {
    id: 'agendado-amanha',
    remetente: 'Cliente da bicicleta',
    detalheRemetente: 'primeira compra na loja',
    iniciais: 'CB',
    mensagens: [
      'Fiz o Pix da bicicleta, R$ 1.150,00. Segue o comprovante, pode liberar.',
    ],
    comprovante: {
      valor: 'R$ 1.150,00',
      recebedor: 'Loja Central de Eletrônicos ME',
      horario: 'agendado para amanhã, às 08:00',
      idTransacao: 'E90411233202612210800aBcDeFgHiJk',
      observacao: 'Não é pagamento feito: é agendamento para amanhã. Agendamento pode ser cancelado.',
    },
    extrato: 'Extrato da loja agora: nenhum Pix de R$ 1.150,00 recebido. Nada agendado aparece como recebido.',
    sinal: 'horario-nao-bate',
    opcoes: opcoes(
      'Segurar a entrega até o valor entrar no extrato',
      'Correto. Agendado não é pago, e agendamento se cancela depois que a mercadoria sai.',
      'Liberar: agendado é quase pago',
      'Era o golpe. O agendamento foi cancelado na mesma hora e a bicicleta sumiu.',
      'Liberar e cobrar amanhã se não cair',
      'Cobrar depois de entregar é o prejuízo clássico desse golpe. Extrato primeiro.',
    ),
  },
  {
    id: 'comprovante-ontem',
    remetente: 'Cliente do ar-condicionado',
    detalheRemetente: 'voltou depois de uma semana',
    iniciais: 'CA',
    mensagens: [
      'Voltei para fechar o ar-condicionado, R$ 1.899,00. Já paguei, olha o comprovante.',
    ],
    comprovante: {
      valor: 'R$ 1.899,00',
      recebedor: 'Loja Central de Eletrônicos ME',
      horario: 'ontem, às 17:44',
      idTransacao: 'E77120981202612191744xYzAbCdEfGh',
      observacao: 'O comprovante é de ontem. A conversa e a compra são de hoje.',
    },
    extrato: 'Extrato da loja: ontem entrou um Pix de R$ 1.899,00 de outra venda já entregue. Hoje, nada.',
    sinal: 'horario-nao-bate',
    opcoes: opcoes(
      'Segurar: esse Pix de ontem já pagou outra venda entregue',
      'Isso. Comprovante reaproveitado de venda antiga é golpe conhecido. Cada entrega pede o seu valor no extrato.',
      'Liberar: o valor está no extrato de ontem',
      'Era o golpe. O mesmo pagamento não paga duas mercadorias.',
      PEDIR_PRINT,
      'Print novo do mesmo comprovante velho não muda nada. Data e extrato decidem.',
    ),
  },
  {
    id: 'cliente-paciente',
    remetente: 'Dona Marta, cliente antiga',
    detalheRemetente: 'compra toda semana',
    iniciais: 'DM',
    mensagens: [
      'Oi, paguei a fritadeira, R$ 329,90. Confere aí no extrato com calma.',
      'Sem pressa, passo para pegar no fim da tarde.',
    ],
    comprovante: {
      valor: 'R$ 329,90',
      recebedor: 'Loja Central de Eletrônicos ME',
      horario: 'hoje, às 09:41',
      idTransacao: 'E33551098202612200941mNoPqRsTuVw',
      observacao: 'Nome, valor e hora combinam com a compra.',
    },
    extrato: 'Extrato da loja agora: Pix de R$ 329,90 recebido hoje às 09:41, de Marta S.',
    sinal: null,
    opcoes: opcoes(
      LIBERAR,
      'Isso. Valor, nome e hora batem no extrato: entrega liberada com segurança.',
      'Segurar mesmo assim e pedir outro comprovante',
      'Segurar sem motivo afasta cliente boa. O ritual foi cumprido: o valor está no extrato.',
      'Liberar sem olhar o extrato, porque é cliente antiga',
      'Desta vez era verdade, mas o ritual vale para todo mundo: conferir o extrato leva segundos.',
    ),
  },
  {
    id: 'loja-vizinha',
    remetente: 'Seu Jorge, da loja vizinha',
    detalheRemetente: 'contato conhecido',
    iniciais: 'SJ',
    mensagens: [
      'Paguei o cabo e o adaptador, R$ 74,80. Dá uma olhada no seu extrato aí.',
    ],
    comprovante: {
      valor: 'R$ 74,80',
      recebedor: 'Loja Central de Eletrônicos ME',
      horario: 'hoje, às 10:05',
      idTransacao: 'E61029384202612201005aBcDeFgHiJk',
      observacao: 'Valor pequeno, dados combinando com a compra.',
    },
    extrato: 'Extrato da loja agora: Pix de R$ 74,80 recebido hoje às 10:05, de Jorge P.',
    sinal: null,
    opcoes: opcoes(
      LIBERAR,
      'Correto. Conferiu no extrato, o valor está lá: pode entregar.',
      'Segurar e pedir pagamento em dinheiro',
      'Sem sinal de golpe e com valor no extrato, segurar só cria atrito à toa.',
      PEDIR_PRINT,
      'Não precisa: o extrato já provou o pagamento. Print é o que o golpista quer que você olhe.',
    ),
  },
  {
    id: 'compra-grande-conferida',
    remetente: 'Cliente da geladeira',
    detalheRemetente: 'comprou na loja física ontem',
    iniciais: 'CG',
    mensagens: [
      'Paguei a geladeira, R$ 3.199,00. Confere no extrato e me avisa o horário da entrega, por favor.',
    ],
    comprovante: {
      valor: 'R$ 3.199,00',
      recebedor: 'Loja Central de Eletrônicos ME',
      horario: 'hoje, às 08:17',
      idTransacao: 'E18236120202612200817xYzAbCdEfGh',
      observacao: 'Compra grande, cliente pede a conferência sem pressa.',
    },
    extrato: 'Extrato da loja agora: Pix de R$ 3.199,00 recebido hoje às 08:17.',
    sinal: null,
    opcoes: opcoes(
      LIBERAR,
      'Perfeito. Valor grande também se libera do mesmo jeito: com o valor no extrato, conferido.',
      'Segurar por ser valor grande, mesmo com extrato batendo',
      'Valor grande pede conferência, não bloqueio. O extrato bateu: entrega liberada.',
      'Liberar só depois de o cliente mandar mais prints',
      'Print não acrescenta prova nenhuma depois que o extrato confirmou.',
    ),
  },
];

export interface Nivel {
  id: number;
  nome: string;
  conversas: number;
  descricao: string;
}

export const NIVEIS: Nivel[] = [
  { id: 1, nome: 'Primeiro turno no caixa', conversas: 6, descricao: 'Sinais bem visíveis para aquecer.' },
  { id: 2, nome: 'Sábado de movimento', conversas: 8, descricao: 'Comprovantes falsos misturados com pagamentos de verdade.' },
  { id: 3, nome: 'Semana do Natal', conversas: 10, descricao: 'Pressa, imagem perfeita e cliente de verdade no mesmo balcão.' },
];

export type Modo = 'partida' | 'treino';

/** PRNG determinístico (mulberry32): mesma seed, mesma partida. */
export function criarRng(seed: number): () => number {
  let estado = seed >>> 0;
  return () => {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function embaralhar<T>(itens: readonly T[], rng: () => number): T[] {
  const copia = [...itens];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export interface Rodada {
  conversa: Conversa;
  opcoes: Opcao[];
}

export function montarPartida(nivel: Nivel, seed: number): Rodada[] {
  const rng = criarRng(seed);
  const golpes = embaralhar(CONVERSAS.filter((c) => c.sinal !== null), rng);
  const verdadeiras = embaralhar(CONVERSAS.filter((c) => c.sinal === null), rng);
  const totalVerdadeiras = Math.min(verdadeiras.length, Math.floor(nivel.conversas / 3));
  const escolhidas = embaralhar(
    [...golpes.slice(0, nivel.conversas - totalVerdadeiras), ...verdadeiras.slice(0, totalVerdadeiras)],
    rng,
  );
  return escolhidas.map((conversa) => ({ conversa, opcoes: embaralhar(conversa.opcoes, rng) }));
}

export interface Resposta {
  conversaId: string;
  sinal: SinalId | null;
  acertou: boolean;
  pontos: number;
}

export function pontuar(acertou: boolean, sequenciaAntes: number): number {
  if (!acertou) return 0;
  return 100 + Math.min(50, Math.max(0, sequenciaAntes) * 10);
}

export interface Resumo {
  pontos: number;
  acertos: number;
  total: number;
  nota: string;
  titulo: string;
  sinaisFalhados: Sinal[];
  sinaisVistos: Sinal[];
}

export function resumir(respostas: Resposta[]): Resumo {
  const pontos = respostas.reduce((soma, r) => soma + r.pontos, 0);
  const acertos = respostas.filter((r) => r.acertou).length;
  const total = respostas.length;
  const taxa = total === 0 ? 0 : acertos / total;
  const nota = taxa >= 1 ? 'S' : taxa >= 0.8 ? 'A' : taxa >= 0.6 ? 'B' : 'C';
  const titulo =
    nota === 'S'
      ? 'Caixa blindado: nenhum comprovante falso passou'
      : nota === 'A'
        ? 'Quase nenhum comprovante falso passou'
        : nota === 'B'
          ? 'Bom começo, revise os sinais abaixo'
          : 'Hora de treinar a equipe do caixa';
  const vistos = new Set<SinalId>();
  const falhados = new Set<SinalId>();
  for (const r of respostas) {
    if (r.sinal) {
      vistos.add(r.sinal);
      if (!r.acertou) falhados.add(r.sinal);
    }
  }
  return {
    pontos,
    acertos,
    total,
    nota,
    titulo,
    sinaisFalhados: SINAIS.filter((s) => falhados.has(s.id)),
    sinaisVistos: SINAIS.filter((s) => vistos.has(s.id)),
  };
}

export const RITUAL: string[] = [
  'Não olhe só a imagem que o cliente mandou.',
  'Abra o extrato da conta da loja por conta própria, no aplicativo do seu banco.',
  'Confira valor, nome de quem pagou e horário da entrada.',
  'Só libera a entrega com o valor no extrato.',
  'Se houver pressa para liberar sem conferir, pare: pressa é sinal de golpe.',
];

export const FONTE = {
  nome: 'Levantamento de golpes de fim de ano contra empresas, incluindo o comprovante Pix falsificado mandado em aplicativo de mensagens',
  data: 'dezembro de 2026',
  regra: 'Só libera a entrega com o valor no extrato. Imagem de comprovante não é pagamento.',
};
