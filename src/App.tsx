import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FONTE,
  RITUAL,
  NIVEIS,
  SINAIS,
  montarPartida,
  pontuar,
  resumir,
  type Modo,
  type Nivel,
  type Opcao,
  type Resposta,
  type Rodada,
} from './lib/engine';
import { carregarRecordes, limparRecordes, salvarRecorde, type Recorde } from './lib/storage';

type Aba = 'jogar' | 'sinais' | 'recordes' | 'regras';
type Fase = 'inicio' | 'carregando' | 'jogando' | 'retorno' | 'pausa' | 'fim';

// Estado carregando (A95/F75): skeleton da conversa chegando, com a
// mesma geometria do aparelho e das opções para não deslocar o layout.
const TEMPO_CARREGANDO_MS = 450;

function movimentoReduzido(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function ConversaCarregando() {
  return (
    <div className="carregando" role="status" aria-live="polite" aria-busy="true">
      <p className="carregando-texto">
        <span className="spinner" aria-hidden="true" />
        Chegando conversa no caixa...
      </p>
      <div className="aparelho aparelho-skeleton" aria-hidden="true">
        <div className="skeleton skeleton-topo" />
        <div className="mensagens">
          <div className="skeleton skeleton-balao" />
          <div className="skeleton skeleton-balao curto" />
          <div className="skeleton skeleton-balao medio" />
        </div>
      </div>
      <div className="skeleton skeleton-pergunta" aria-hidden="true" />
      <div className="opcoes" aria-hidden="true">
        <div className="skeleton skeleton-opcao" />
        <div className="skeleton skeleton-opcao" />
        <div className="skeleton skeleton-opcao" />
      </div>
    </div>
  );
}

const ABAS: { id: Aba; rotulo: string }[] = [
  { id: 'jogar', rotulo: 'Jogar' },
  { id: 'sinais', rotulo: 'Sinais para revisar' },
  { id: 'recordes', rotulo: 'Recordes' },
  { id: 'regras', rotulo: 'Regras e fontes' },
];

function CarimboCaixa() {
  return (
    <svg className="caixa" viewBox="0 0 132 104" role="img" aria-label="Comprovante de papel com carimbo de conferência do extrato">
      <rect x="26" y="8" width="72" height="88" rx="4" fill="#fffdf4" stroke="#7c4a21" strokeWidth="3" />
      <path d="M26 88 l9 8 9-8 9 8 9-8 9 8 9-8 9 8 9-8" fill="none" stroke="#7c4a21" strokeWidth="3" />
      <rect x="38" y="22" width="48" height="8" rx="4" fill="#14532d" />
      <rect x="38" y="38" width="48" height="6" rx="3" fill="#d8c9a3" />
      <rect x="38" y="50" width="34" height="6" rx="3" fill="#d8c9a3" />
      <g transform="rotate(-12 84 74)">
        <rect x="52" y="60" width="64" height="28" rx="6" fill="none" stroke="#c2410c" strokeWidth="4" />
        <text x="84" y="79" textAnchor="middle" fontSize="13" fontWeight="800" fill="#c2410c">EXTRATO</text>
      </g>
    </svg>
  );
}

export default function App() {
  const [aba, setAba] = useState<Aba>('jogar');
  useEffect(() => {
    document.title = {
      jogar: 'Jogar: Comprovante Falso, confira o extrato e não a imagem do Pix',
      sinais: 'Sinais para revisar: Comprovante Falso',
      recordes: 'Recordes: Comprovante Falso',
      regras: 'Regras e fontes: Comprovante Falso',
    }[aba];
  }, [aba]);
  const [fase, setFase] = useState<Fase>('inicio');
  const [modo, setModo] = useState<Modo>('partida');
  const [nivel, setNivel] = useState<Nivel>(NIVEIS[0]);
  const [rodadas, setRodadas] = useState<Rodada[]>([]);
  const [indice, setIndice] = useState(0);
  const [respostas, setRespostas] = useState<Resposta[]>([]);
  const [escolhida, setEscolhida] = useState<Opcao | null>(null);
  const [dicaAberta, setDicaAberta] = useState(false);
  const [recordes, setRecordes] = useState<Recorde[]>(() => carregarRecordes());
  const partidasRef = useRef(0);
  const carregandoRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Quem prefere movimento reduzido entra direto na conversa, sem
  // espera nem animação; os demais veem o skeleton por um instante,
  // como mensagem chegando, sem deslocar o layout.
  const entrarNaConversa = useCallback(() => {
    if (carregandoRef.current) clearTimeout(carregandoRef.current);
    if (movimentoReduzido()) {
      setFase('jogando');
      return;
    }
    setFase('carregando');
    carregandoRef.current = setTimeout(() => setFase('jogando'), TEMPO_CARREGANDO_MS);
  }, []);

  useEffect(
    () => () => {
      if (carregandoRef.current) clearTimeout(carregandoRef.current);
    },
    [],
  );

  const rodada = rodadas[indice];
  const sequencia = useMemo(() => {
    let total = 0;
    for (let i = respostas.length - 1; i >= 0 && respostas[i].acertou; i--) total++;
    return total;
  }, [respostas]);
  const pontos = respostas.reduce((soma, r) => soma + r.pontos, 0);
  const resumo = useMemo(() => resumir(respostas), [respostas]);

  const comecar = useCallback(
    (nivelEscolhido: Nivel, modoEscolhido: Modo) => {
      // Primeira partida com seed fixa: baseline visual e console
      // determinísticos. As seguintes variam pelo relógio.
      partidasRef.current += 1;
      const seed =
        partidasRef.current === 1
          ? 20261220 + nivelEscolhido.id * 7919
          : (Date.now() % 2147483647) + nivelEscolhido.id * 7919 + partidasRef.current;
      setNivel(nivelEscolhido);
      setModo(modoEscolhido);
      setRodadas(montarPartida(nivelEscolhido, seed));
      setIndice(0);
      setRespostas([]);
      setEscolhida(null);
      setDicaAberta(false);
      entrarNaConversa();
    },
    [entrarNaConversa],
  );

  const responder = useCallback(
    (opcao: Opcao) => {
      if (fase !== 'jogando' || !rodada) return;
      const pontosRodada = modo === 'treino' ? 0 : pontuar(opcao.segura, sequencia);
      setEscolhida(opcao);
      setRespostas((antes) => [
        ...antes,
        { conversaId: rodada.conversa.id, sinal: rodada.conversa.sinal, acertou: opcao.segura, pontos: pontosRodada },
      ]);
      setFase('retorno');
    },
    [fase, rodada, modo, sequencia],
  );

  const avancar = useCallback(() => {
    setEscolhida(null);
    setDicaAberta(false);
    if (indice + 1 >= rodadas.length) {
      if (modo === 'partida' && respostas.length > 0) {
        const final = resumir(respostas);
        setRecordes(
          salvarRecorde({
            pontos: final.pontos,
            acertos: final.acertos,
            total: final.total,
            nivel: nivel.id,
            modo: nivel.nome,
            data: new Date().toISOString().slice(0, 10),
          }),
        );
      }
      setFase('fim');
    } else {
      setIndice(indice + 1);
      entrarNaConversa();
    }
  }, [indice, rodadas.length, modo, respostas, nivel, entrarNaConversa]);

  useEffect(() => {
    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === 'p' || evento.key === 'P') {
        if (fase === 'jogando') setFase('pausa');
        else if (fase === 'pausa') setFase('jogando');
        return;
      }
      if (fase !== 'jogando' || !rodada) return;
      const numero = Number(evento.key);
      if (numero >= 1 && numero <= rodada.opcoes.length) responder(rodada.opcoes[numero - 1]);
    }
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  }, [fase, rodada, responder]);

  const sinalAtual = rodada?.conversa.sinal ? SINAIS.find((s) => s.id === rodada.conversa.sinal) : undefined;

  return (
    <div className="pagina">
      <header className="topo">
        <CarimboCaixa />
        <div>
          <p className="selo">Jogo de caixa em linguagem simples</p>
          <h1>Comprovante Falso</h1>
          <p className="subtitulo">
            O cliente mandou a imagem do comprovante Pix e quer levar a mercadoria? Treine aqui,
            no caixa da loja, a conferir o extrato e não a imagem.
          </p>
          <p className="aviso-simulacao">
            Simulação para treino: não é aplicativo de mensagens nem de banco, não pede dado real
            e não coleta dado nenhum. Tudo fica no seu aparelho.
          </p>
        </div>
      </header>

      <nav className="abas" role="tablist" aria-label="Seções do jogo">
        {ABAS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={aba === item.id}
            className={aba === item.id ? 'aba ativa' : 'aba'}
            onClick={() => setAba(item.id)}
          >
            {item.rotulo}
          </button>
        ))}
      </nav>

      <main>
        {aba === 'jogar' && (
          <section aria-label="Jogo">
            {fase === 'inicio' && (
              <div className="cartao">
                <h2>Escolha como quer treinar</h2>
                <div className="modos" role="group" aria-label="Modo de jogo">
                  <button
                    type="button"
                    className={modo === 'partida' ? 'modo ativo' : 'modo'}
                    aria-pressed={modo === 'partida'}
                    onClick={() => setModo('partida')}
                  >
                    <span className="modo-nome">Partida com placar</span>
                    <span className="modo-texto">Pontos, sequência de acertos e recorde no aparelho.</span>
                  </button>
                  <button
                    type="button"
                    className={modo === 'treino' ? 'modo ativo' : 'modo'}
                    aria-pressed={modo === 'treino'}
                    onClick={() => setModo('treino')}
                  >
                    <span className="modo-nome">Treino para a equipe</span>
                    <span className="modo-texto">Sem placar e sem pressa, com dica em cada conversa. Bom para treinar quem fica no caixa.</span>
                  </button>
                </div>
                <h3>Escolha o nível</h3>
                <div className="niveis">
                  {NIVEIS.map((item) => (
                    <button key={item.id} type="button" className="nivel" onClick={() => comecar(item, modo)}>
                      <span className="nivel-meta">Nível {item.id} · {item.conversas} conversas</span>
                      <span className="nivel-nome">{item.nome}</span>
                      <span className="nivel-texto">{item.descricao}</span>
                    </button>
                  ))}
                </div>
                <p className="teclas">Teclado: 1, 2 e 3 escolhem a ação. P pausa e continua.</p>
              </div>
            )}

            {(fase === 'carregando' || fase === 'jogando' || fase === 'retorno' || fase === 'pausa') && rodada && (
              <div className="cartao">
                <div className="placar" aria-label="Placar">
                  <span>Conversa {indice + 1} de {rodadas.length}</span>
                  <span>{modo === 'treino' ? 'Treino para a equipe' : `${pontos} pontos`}</span>
                  <span>Sequência: {sequencia}</span>
                  <button type="button" className="botao-claro" disabled={fase === 'carregando'} onClick={() => setFase(fase === 'pausa' ? 'jogando' : 'pausa')}>
                    {fase === 'pausa' ? 'Continuar' : 'Pausar'}
                  </button>
                </div>
                <div className="progresso" role="progressbar" aria-valuemin={0} aria-valuemax={rodadas.length} aria-valuenow={indice} aria-label="Progresso da partida">
                  <span style={{ width: `${(indice / rodadas.length) * 100}%` }} />
                </div>

                {fase === 'carregando' ? (
                  <ConversaCarregando />
                ) : fase === 'pausa' ? (
                  <div className="pausa">
                    <h2>Pausado</h2>
                    <p>Respire. Golpista adora pressa; no caixa, quem manda no tempo é você.</p>
                    <button type="button" className="botao-principal" onClick={() => setFase('jogando')}>
                      Voltar para a conversa
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="aparelho" aria-label="Conversa simulada com comprovante e extrato">
                      <div className="aparelho-topo">
                        <span className="avatar" aria-hidden="true">{rodada.conversa.iniciais}</span>
                        <span className="remetente">
                          <strong>{rodada.conversa.remetente}</strong>
                          <small>{rodada.conversa.detalheRemetente}</small>
                        </span>
                        <span className="etiqueta-simulacao">simulação</span>
                      </div>
                      <div className="mensagens">
                        {rodada.conversa.mensagens.map((mensagem) => (
                          <p key={mensagem} className="balao">{mensagem}</p>
                        ))}
                        <div className="comprovante" aria-label="Comprovante mandado pelo cliente, simulado">
                          <p className="comprovante-titulo">Comprovante mandado pelo cliente</p>
                          <p className="comprovante-valor">{rodada.conversa.comprovante.valor}</p>
                          <dl>
                            <div><dt>Recebedor</dt><dd>{rodada.conversa.comprovante.recebedor}</dd></div>
                            <div><dt>Quando</dt><dd>{rodada.conversa.comprovante.horario}</dd></div>
                            <div><dt>ID da transação</dt><dd className="id-transacao">{rodada.conversa.comprovante.idTransacao}</dd></div>
                          </dl>
                          <p className="comprovante-obs">{rodada.conversa.comprovante.observacao}</p>
                        </div>
                      </div>
                      <div className="extrato" aria-label="Extrato da loja, simulado">
                        <p className="extrato-titulo">Seu extrato, conferido por você</p>
                        <p>{rodada.conversa.extrato}</p>
                      </div>
                    </div>

                    {fase === 'jogando' && (
                      <>
                        <h2 className="pergunta">Libera ou segura a entrega?</h2>
                        {modo === 'treino' && !dicaAberta && (
                          <button type="button" className="botao-claro" onClick={() => setDicaAberta(true)}>
                            Ver uma dica
                          </button>
                        )}
                        {modo === 'treino' && dicaAberta && (
                          <p className="dica">
                            Dica: compare o comprovante com o extrato da loja. {sinalAtual ? `O sinal escondido aqui é: ${sinalAtual.nome.toLowerCase()}.` : 'Nem todo pagamento é golpe: se o valor está no extrato, a entrega libera.'}
                          </p>
                        )}
                        <div className="opcoes">
                          {rodada.opcoes.map((opcao, posicao) => (
                            <button
                              key={opcao.id}
                              type="button"
                              className="opcao"
                              onClick={() => responder(opcao)}
                            >
                              <span className="opcao-numero" aria-hidden="true">{posicao + 1}</span>{` ${opcao.texto}`}
                            </button>
                          ))}
                        </div>
                      </>
                    )}

                    {fase === 'retorno' && escolhida && (
                      <div className={escolhida.segura ? 'retorno certo' : 'retorno errado'} role="status" aria-live="polite">
                        <h2>{escolhida.segura ? 'Decisão certa no caixa.' : 'Essa decisão custaria a mercadoria.'}</h2>
                        <p>{escolhida.retorno}</p>
                        {sinalAtual ? (
                          <p>
                            <strong>Sinal desta conversa: {sinalAtual.nome}.</strong> {sinalAtual.explicacao}{' '}
                            <strong>Conduta:</strong> {sinalAtual.conduta}
                          </p>
                        ) : (
                          <p>
                            <strong>Este pagamento era de verdade:</strong> valor, nome e horário
                            conferidos no extrato da loja.
                          </p>
                        )}
                        <button type="button" className="botao-principal" onClick={avancar}>
                          {indice + 1 >= rodadas.length ? 'Ver a revisão final' : 'Próxima conversa'}
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {fase === 'fim' && (
              <div className="cartao">
                <p className="selo">Revisão final</p>
                <h2>{resumo.titulo}</h2>
                <p className="resultado">
                  Você acertou {resumo.acertos} de {resumo.total} conversas
                  {modo === 'partida' ? ` e fez ${resumo.pontos} pontos (nota ${resumo.nota}).` : ' no treino para a equipe.'}
                </p>
                {resumo.sinaisFalhados.length > 0 ? (
                  <>
                    <h3>Sinais para revisar com calma</h3>
                    <ul className="lista-sinais">
                      {resumo.sinaisFalhados.map((sinal) => (
                        <li key={sinal.id}>
                          <strong>{sinal.nome}.</strong> {sinal.explicacao} <em>{sinal.conduta}</em>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p>Você reconheceu todos os sinais desta partida. Ensine quem fica no caixa agora.</p>
                )}
                <h3>Regra para guardar</h3>
                <p className="regra-ouro">{FONTE.regra}</p>
                <h3>O ritual do caixa, toda vez</h3>
                <ol className="ritual">
                  {RITUAL.map((passo) => (
                    <li key={passo}>{passo}</li>
                  ))}
                </ol>
                <div className="acoes-fim">
                  <button type="button" className="botao-principal" onClick={() => comecar(nivel, modo)}>
                    Jogar de novo
                  </button>
                  <button type="button" className="botao-claro" onClick={() => setFase('inicio')}>
                    Escolher outro nível
                  </button>
                  <button type="button" className="botao-claro" onClick={() => setAba('sinais')}>
                    Revisar todos os sinais
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {aba === 'sinais' && (
          <section className="cartao" aria-label="Sinais para revisar">
            <h2>Os 7 sinais do comprovante falso</h2>
            <p>Leia com a equipe do caixa. Um sinal só já basta para segurar a entrega e conferir o extrato.</p>
            <div className="grade-sinais">
              {SINAIS.map((sinal, posicao) => (
                <article key={sinal.id} className="sinal-cartao">
                  <p className="sinal-numero">Sinal {posicao + 1}</p>
                  <h3>{sinal.nome}</h3>
                  <p>{sinal.explicacao}</p>
                  <p><strong>O que fazer:</strong> {sinal.conduta}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {aba === 'recordes' && (
          <section className="cartao" aria-label="Recordes">
            <h2>Recordes neste aparelho</h2>
            {recordes.length === 0 ? (
              <p className="vazio">Nenhuma partida com placar ainda. Jogue uma partida e o recorde aparece aqui, só neste aparelho.</p>
            ) : (
              <table className="tabela">
                <thead>
                  <tr><th>Pontos</th><th>Acertos</th><th>Nível</th><th>Data</th></tr>
                </thead>
                <tbody>
                  {recordes.map((recorde, posicao) => (
                    <tr key={`${recorde.data}-${posicao}`}>
                      <td>{recorde.pontos}</td>
                      <td>{recorde.acertos} de {recorde.total}</td>
                      <td>{recorde.modo}</td>
                      <td>{recorde.data}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {recordes.length > 0 && (
              <button
                type="button"
                className="botao-claro"
                onClick={() => {
                  limparRecordes();
                  setRecordes([]);
                }}
              >
                Apagar recordes
              </button>
            )}
          </section>
        )}

        {aba === 'regras' && (
          <section className="cartao" aria-label="Regras e fontes">
            <h2>Regras e fontes</h2>
            <h3>Como funciona</h3>
            <p>
              Cada rodada mostra uma conversa simulada de cliente mandando comprovante Pix, o
              comprovante e o extrato da loja lado a lado. Você decide liberar ou segurar a
              entrega e recebe a explicação do sinal na hora. Pagamentos de verdade também
              aparecem, para você não travar cliente bom sem motivo.
            </p>
            <h3>O golpe treinado</h3>
            <p>
              {FONTE.nome}, com levantamento em {FONTE.data}. O cliente manda a imagem de um
              comprovante feito em aplicativo falsificador, faz pressa e leva a mercadoria sem
              pagar. A imagem pode parecer perfeita: quem prova pagamento é o extrato.
            </p>
            <h3>Se acontecer de verdade</h3>
            <ol>
              <li>Segure a entrega e confira o extrato da conta da loja por conta própria.</li>
              <li>Sem o valor no extrato, não entregue, mesmo com pressa ou ameaça de cancelar.</li>
              <li>Se já entregou, guarde a conversa, o comprovante falso e registre boletim de ocorrência.</li>
              <li>Treine toda a equipe do caixa com o ritual: só libera com o valor no extrato.</li>
            </ol>
            <h3>Privacidade</h3>
            <p>
              Sem conta, sem cadastro e sem campo para digitar dado de banco. Recordes ficam só
              no seu aparelho e podem ser apagados na aba Recordes.
            </p>
          </section>
        )}
      </main>

      <footer className="rodape">
        <p>Comprovante Falso · jogo de caixa gratuito e local · {FONTE.regra}</p>
      </footer>
    </div>
  );
}
