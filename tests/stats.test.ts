import { describe, expect, it } from 'vitest';
import { calculatePlayerStats, createDefaultMatch, getFavoriteActions } from '../src/store';
import type { ActionEntry, Fundamental, Player, Quality } from '../src/types';

const players: Player[] = [
  { id: 'p1', name: 'Anna', number: 7, role: 'Schiacciatore' },
  { id: 'p2', name: 'Bea', number: 1, role: 'Libero' },
];
let n = 0;
const action = (fundamental: Fundamental, quality: Quality, playerId = 'p1'): ActionEntry =>
  ({ id: String(n++), playerId, playerName: '', playerNumber: 0, fundamental, quality, timestamp: 0, set: 1 });

describe('calculatePlayerStats', () => {
  it('computes efficiency and positivity for each fundamental', () => {
    const [anna] = calculatePlayerStats([action('ATT', '++'), action('ATT', '++'), action('ATT', '+'), action('ATT', '-')], players);
    expect(anna.fundamentals.ATT).toEqual({ pp: 2, p: 1, m: 1, eq: 0, total: 4, efficiency: 25, positivity: 75 });
  });

  it('keeps players separate and never divides by zero', () => {
    const [anna, bea] = calculatePlayerStats([action('RIC', '+', 'p2')], players);
    expect(anna.totals.total).toBe(0);
    expect(anna.fundamentals.BAT.efficiency).toBe(0);
    expect(bea.totals).toEqual({ pp: 0, p: 1, m: 0, eq: 0, total: 1 });
  });
});

describe('getFavoriteActions', () => {
  it('sorts by frequency and respects the limit', () => {
    const list = [action('BAT', '='), action('ATT', '++'), action('ATT', '++'), action('MUR', '+')];
    const top = getFavoriteActions(list, 2);
    expect(top).toHaveLength(2);
    expect(top[0]).toEqual({ fundamental: 'ATT', quality: '++', count: 2 });
  });
});

it('a new match starts from the first set at 0-0', () => {
  expect(createDefaultMatch()).toMatchObject({ currentSet: 1, started: false, scores: [{ home: 0, away: 0 }] });
});
