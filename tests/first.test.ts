import { beforeEach, describe, expect, it } from 'vitest';
import { claimFirst, firstOfDay, saveDay } from '../src/storage';

// localStorage de mentira (os testes rodam no Node)
const mem = new Map<string, string>();
(globalThis as any).localStorage = {
  getItem: (k: string) => mem.get(k) ?? null,
  setItem: (k: string, v: string) => void mem.set(k, v),
};

describe('só a primeira partida do dia entra no ranking', () => {
  beforeEach(() => mem.clear());

  it('a primeira que termina fica marcada; as outras não', () => {
    expect(firstOfDay(10)).toBeNull();
    expect(claimFirst(10, 'dia-10')).toBe(true);
    expect(claimFirst(10, 'inf-abc')).toBe(false);
    expect(claimFirst(10, 'dia-10')).toBe(true);
    expect(firstOfDay(10)).toBe('dia-10');
  });

  it('cada dia tem a sua primeira', () => {
    claimFirst(10, 'dia-10');
    expect(claimFirst(11, 'inf-x')).toBe(true);
    expect(firstOfDay(11)).toBe('inf-x');
  });

  it('quem já tinha terminado o desafio antes da mudança não ganha outra chance', () => {
    saveDay({ day: 12, picks: [], done: true });
    expect(claimFirst(12, 'inf-y')).toBe(false);
    expect(firstOfDay(12)).toBe('dia-12');
  });
});
