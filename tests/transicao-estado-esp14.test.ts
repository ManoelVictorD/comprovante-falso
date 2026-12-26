import { describe, expect, it } from 'vitest';
import { NIVEIS, montarPartida, pontuar, resumir } from '../src/lib/engine';
import type { Resposta } from '../src/lib/engine';

// ESP-14 (ISTQB 4.2.4), 2026-12-26: a partida é uma máquina de
// estados simples. Estados da sequência de acertos: zerada, em
// sequência curta e em sequência longa com bônus no teto. Eventos:
// acertar e errar. Transições válidas: zerada para curta ao acertar,
// curta para longa ao seguir acertando, qualquer estado para zerada
// ao errar. Cobertura: 3 de 3 transições válidas e a transição
// inválida de ganhar bônus depois de errar, que pontuar recusa
// devolvendo zero mesmo com sequência anterior alta. O resumo fecha
// a partida: em andamento vira nota final conforme a taxa de acerto.
describe('transição de estado da partida (ESP-14)', () => {
  it('sequência sobe com acertos, trava no teto e zera no erro', () => {
    expect(pontuar(true, 0)).toBe(100);
    expect(pontuar(true, 1)).toBe(110);
    expect(pontuar(true, 5)).toBe(150);
    expect(pontuar(true, 9)).toBe(150);
    expect(pontuar(false, 9)).toBe(0);
    expect(pontuar(true, 0)).toBe(100);
  });

  it('partida montada tem o tamanho do nível e opções em cada rodada', () => {
    const nivel = NIVEIS[0];
    const partida = montarPartida(nivel, 42);
    expect(partida).toHaveLength(nivel.conversas);
    for (const rodada of partida) {
      expect(rodada.opcoes.length).toBeGreaterThan(1);
    }
  });

  it('resumo muda de nota conforme o estado final das respostas', () => {
    const certa: Resposta = {
      conversaId: 'a',
      sinal: null,
      acertou: true,
      pontos: 100,
    };
    const errada: Resposta = {
      conversaId: 'b',
      sinal: null,
      acertou: false,
      pontos: 0,
    };
    expect(resumir([]).nota).toBe('C');
    expect(resumir([certa, certa]).nota).toBe('S');
    expect(resumir([certa, certa, errada]).nota).toBe('B');
    expect(resumir([certa, errada]).nota).toBe('C');
    expect(resumir([errada, errada]).nota).toBe('C');
  });
});
