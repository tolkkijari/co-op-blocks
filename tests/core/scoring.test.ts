import { describe, expect, it } from 'vitest';
import { GRAVITY_BASE_MS, GRAVITY_MIN_MS } from '../../src/config';
import { gravityInterval, levelForLines, pointsForLines } from '../../src/core/scoring';

describe('scoring', () => {
  it('awards points by lines cleared and level', () => {
    expect(pointsForLines(0, 3)).toBe(0);
    expect(pointsForLines(1, 1)).toBe(100);
    expect(pointsForLines(4, 2)).toBe(1600);
  });

  it('raises the level every ten lines', () => {
    expect(levelForLines(0)).toBe(1);
    expect(levelForLines(9)).toBe(1);
    expect(levelForLines(10)).toBe(2);
    expect(levelForLines(25)).toBe(3);
  });

  it('gets faster with level but never below the minimum', () => {
    expect(gravityInterval(1)).toBe(GRAVITY_BASE_MS);
    expect(gravityInterval(2)).toBeLessThan(gravityInterval(1));
    expect(gravityInterval(100)).toBe(GRAVITY_MIN_MS);
  });
});
