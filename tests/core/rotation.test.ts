import { describe, expect, it } from 'vitest';
import { createBoard } from '../../src/core/board';
import { piecesOverlap } from '../../src/core/collision';
import { tryRotate } from '../../src/core/rotation';
import { piece } from '../helpers/fixtures';

describe('tryRotate', () => {
  it('rotates in open space without moving', () => {
    expect(tryRotate(createBoard(8, 8), piece('T', 2, 2), null)).toEqual(piece('T', 2, 2, 1));
  });

  it('kicks away from a wall', () => {
    // Vertical I in the right edge; rotating to horizontal needs a kick to the left.
    expect(tryRotate(createBoard(8, 8), piece('I', 5, 2, 1), null)).toEqual(piece('I', 4, 2, 2));
  });

  it('returns null when no kick fits', () => {
    expect(tryRotate(createBoard(4, 2), piece('I', 0, 0), null)).toBeNull();
  });

  it('kicks around the other piece instead of pushing it', () => {
    const other = piece('O', 2, 4);
    const rotated = tryRotate(createBoard(8, 8), piece('T', 1, 2), other);
    expect(rotated).toEqual(piece('T', 0, 2, 1));
    expect(rotated && piecesOverlap(rotated, other)).toBe(false);
  });
});
