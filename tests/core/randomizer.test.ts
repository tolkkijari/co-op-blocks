import { describe, expect, it } from 'vitest';
import { createBag, drawFromBag, shuffle } from '../../src/core/randomizer';
import { SHAPE_IDS } from '../../src/core/shapes';
import type { ShapeId } from '../../src/types';

describe('randomizer', () => {
  it('shuffle keeps every item and does not mutate the input', () => {
    const items = [1, 2, 3, 4, 5];
    const shuffled = shuffle(items, Math.random);
    expect([...shuffled].sort()).toEqual(items);
    expect(items).toEqual([1, 2, 3, 4, 5]);
  });

  it('a bag contains each shape once', () => {
    expect([...createBag(Math.random)].sort()).toEqual([...SHAPE_IDS].sort());
  });

  it('refills an empty bag before drawing', () => {
    const { shape, bag } = drawFromBag([], () => 0);
    expect(SHAPE_IDS).toContain(shape);
    expect(bag).toHaveLength(6);
  });

  it('seven draws give seven different shapes', () => {
    let bag: readonly ShapeId[] = [];
    const drawn: ShapeId[] = [];
    for (let i = 0; i < 7; i++) {
      const result = drawFromBag(bag, Math.random);
      drawn.push(result.shape);
      bag = result.bag;
    }
    expect(new Set(drawn).size).toBe(7);
  });
});
