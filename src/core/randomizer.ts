// "7-bag" randomizer: every run of seven pieces contains each shape once.

import type { Rng, ShapeId } from '../types';
import { SHAPE_IDS } from './shapes';

/** Fisher–Yates shuffle into a new array. */
export function shuffle<T>(items: readonly T[], rng: Rng): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function createBag(rng: Rng): ShapeId[] {
  return shuffle(SHAPE_IDS, rng);
}

/** Takes the next shape from the bag, refilling it first if it is empty. */
export function drawFromBag(bag: readonly ShapeId[], rng: Rng): { shape: ShapeId; bag: ShapeId[] } {
  const queue = bag.length > 0 ? bag : createBag(rng);
  return { shape: queue[0], bag: queue.slice(1) };
}
