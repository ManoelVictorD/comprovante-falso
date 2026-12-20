import { describe, expect, it } from 'vitest';
import {
  CONVERSAS,
  FONTE,
  RITUAL,
  NIVEIS,
  SINAIS,
  criarRng,
  embaralhar,
  montarPartida,
  pontuar,
  resumir,
  type Resposta,
} from '../src/lib/engine';

describe('sinais do golpe', () => {
  it('tem os 7 sinais combinados', () => {
    expect(SINAIS.map((s) => s.id)).toEqual([
      'horario-nao-bate',
      'recebedor-trocado',
      'fonte-diferente',
      'valor-editado',
      'id-transacao',
      'pressa-entrega',
      'extrato-sem-valor',
    ]);
  });
  it('cada sinal explica e dá conduta em linguagem simples', () => {
    for (const sinal of SINAIS) {
      expect(sinal.nome.length).toBeGreaterThan(8);
      expect(sinal.explicacao.length).toBeGreaterThan(40);
      expect(sinal.conduta.length).toBeGreaterThan(20);
    }
  });
  it('a regra de ouro manda conferir o extrato', () => {
    expect(FONTE.regra).toContain('valor no extrato');
    expect(FONTE.data).toContain('2026');
  });
  it('o ritual final tem os 5 passos do caixa', () => {
    expect(RITUAL).toHaveLength(5);
    expect(RITUAL.join(' ')).toContain('Só libera a entrega com o valor no extrato');
  });
});

describe('conversas simuladas', () => {
  it('cada conversa tem exatamente uma ação segura', () => {
    for (const conversa of CONVERSAS) {
      expect(conversa.opcoes).toHaveLength(3);
      expect(conversa.opcoes.filter((o) => o.segura)).toHaveLength(1);
    }
  });
  it('toda conversa de golpe aponta um sinal conhecido', () => {
    const ids = new Set(SINAIS.map((s) => s.id));
    for (const conversa of CONVERSAS) {
      if (conversa.sinal !== null) expect(ids.has(conversa.sinal)).toBe(true);
    }
  });
  it('há pagamentos verdadeiros para não travar cliente bom', () => {
    expect(CONVERSAS.filter((c) => c.sinal === null).length).toBeGreaterThanOrEqual(3);
  });
  it('toda conversa mostra comprovante e extrato para comparar', () => {
    for (const conversa of CONVERSAS) {
      expect(conversa.comprovante.valor).toMatch(/^R\$ /);
      expect(conversa.comprovante.recebedor.length).toBeGreaterThan(5);
      expect(conversa.comprovante.idTransacao.length).toBeGreaterThan(5);
      expect(conversa.extrato).toContain('Extrato da loja');
    }
  });
  it('em golpe, a ação segura nunca libera pela imagem', () => {
    for (const conversa of CONVERSAS.filter((c) => c.sinal !== null)) {
      const segura = conversa.opcoes.find((o) => o.segura);
      expect(segura?.texto).toMatch(/Segurar/);
      expect(conversa.extrato).not.toMatch(/recebido hoje às/);
    }
  });
  it('em pagamento verdadeiro, o extrato confirma e libera', () => {
    for (const conversa of CONVERSAS.filter((c) => c.sinal === null)) {
      const segura = conversa.opcoes.find((o) => o.segura);
      expect(segura?.texto).toMatch(/Liberar a entrega: o valor está no extrato/);
      expect(conversa.extrato).toContain('recebido hoje');
    }
  });
  it('ids de conversa são únicos', () => {
    expect(new Set(CONVERSAS.map((c) => c.id)).size).toBe(CONVERSAS.length);
  });
  it('toda opção tem retorno explicativo', () => {
    for (const conversa of CONVERSAS) {
      for (const opcao of conversa.opcoes) expect(opcao.retorno.length).toBeGreaterThan(30);
    }
  });
});

describe('níveis e partida', () => {
  it('três níveis crescentes de 6, 8 e 10 conversas', () => {
    expect(NIVEIS.map((n) => n.conversas)).toEqual([6, 8, 10]);
  });
  it('monta a quantidade certa por nível', () => {
    for (const nivel of NIVEIS) {
      expect(montarPartida(nivel, 42)).toHaveLength(nivel.conversas);
    }
  });
  it('mesma seed gera a mesma partida', () => {
    const a = montarPartida(NIVEIS[1], 1234).map((r) => r.conversa.id);
    const b = montarPartida(NIVEIS[1], 1234).map((r) => r.conversa.id);
    expect(a).toEqual(b);
  });
  it('seeds diferentes embaralham a ordem', () => {
    const a = montarPartida(NIVEIS[2], 1).map((r) => r.conversa.id).join(',');
    const b = montarPartida(NIVEIS[2], 999).map((r) => r.conversa.id).join(',');
    expect(a).not.toBe(b);
  });
  it('mistura conversas verdadeiras sem dominar a partida', () => {
    for (const nivel of NIVEIS) {
      const rodadas = montarPartida(nivel, 7);
      const verdadeiras = rodadas.filter((r) => r.conversa.sinal === null).length;
      expect(verdadeiras).toBe(Math.floor(nivel.conversas / 3));
      expect(verdadeiras).toBeLessThan(nivel.conversas / 2);
    }
  });
  it('não repete conversa na mesma partida', () => {
    const ids = montarPartida(NIVEIS[2], 55).map((r) => r.conversa.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('opções vêm embaralhadas mas completas', () => {
    for (const rodada of montarPartida(NIVEIS[0], 3)) {
      expect(rodada.opcoes.map((o) => o.id).sort()).toEqual(['arriscada', 'neutra', 'segura']);
    }
  });
});

describe('pontuação', () => {
  it('acerto vale 100 mais bônus de sequência', () => {
    expect(pontuar(true, 0)).toBe(100);
    expect(pontuar(true, 3)).toBe(130);
  });
  it('bônus de sequência tem teto de 50', () => {
    expect(pontuar(true, 99)).toBe(150);
  });
  it('erro não pontua', () => {
    expect(pontuar(false, 10)).toBe(0);
  });
});

describe('resumo e revisão final', () => {
  const resposta = (sinal: Resposta['sinal'], acertou: boolean): Resposta => ({
    conversaId: 'x',
    sinal,
    acertou,
    pontos: acertou ? 100 : 0,
  });
  it('nota S com tudo certo', () => {
    const r = resumir([resposta('pressa-entrega', true), resposta(null, true)]);
    expect(r.nota).toBe('S');
    expect(r.acertos).toBe(2);
    expect(r.sinaisFalhados).toEqual([]);
  });
  it('nota A, B e C por faixa', () => {
    const cinco = (acertos: number) =>
      resumir(Array.from({ length: 5 }, (_, i) => resposta('extrato-sem-valor', i < acertos)));
    expect(cinco(4).nota).toBe('A');
    expect(cinco(3).nota).toBe('B');
    expect(cinco(1).nota).toBe('C');
  });
  it('lista os sinais falhados sem repetir', () => {
    const r = resumir([
      resposta('horario-nao-bate', false),
      resposta('horario-nao-bate', false),
      resposta('pressa-entrega', false),
      resposta('extrato-sem-valor', true),
    ]);
    expect(r.sinaisFalhados.map((s) => s.id)).toEqual(['horario-nao-bate', 'pressa-entrega']);
    expect(r.sinaisVistos.map((s) => s.id)).toContain('extrato-sem-valor');
  });
  it('resumo vazio não quebra', () => {
    const r = resumir([]);
    expect(r.total).toBe(0);
    expect(r.pontos).toBe(0);
    expect(r.nota).toBe('C');
  });
});

describe('rng determinístico', () => {
  it('gera valores entre 0 e 1', () => {
    const rng = criarRng(2026);
    for (let i = 0; i < 200; i++) {
      const v = rng();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
  it('embaralhar não perde nem duplica itens', () => {
    const itens = [1, 2, 3, 4, 5, 6, 7, 8];
    const copia = embaralhar(itens, criarRng(9));
    expect([...copia].sort((a, b) => a - b)).toEqual(itens);
    expect(itens).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });
});
