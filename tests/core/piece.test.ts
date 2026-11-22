import { describe, expect, it } from 'vitest';
import { createPiece, pieceCells, rotatePiece, translatePiece } from '../../src/core/piece';

describe('piece', () => {
  it('creates a piece in spawn rotation', () => {
    expect(createPiece('T', 3, 1)).toEqual({ shape: 'T', rotation: 0, x: 3, y: 1 });
  });

  it('computes absolute cells', () => {
    expect(pieceCells(createPiece('T', 2, 3))).toEqual([
      { x: 3, y: 3 },
      { x: 2, y: 4 },
      { x: 3, y: 4 },
      { x: 4, y: 4 },
    ]);
  });

  it('translates without changing the original', () => {
    const original = createPiece('O', 0, 0);
    expect(translatePiece(original, 2, 1)).toMatchObject({ x: 2, y: 1 });
    expect(original).toMatchObject({ x: 0, y: 0 });
  });

  it('rotates in both directions and wraps around', () => {
    const piece = createPiece('T', 0, 0);
    expect(rotatePiece(piece).rotation).toBe(1);
    expect(rotatePiece(piece, -1).rotation).toBe(3);
    expect(rotatePiece({ ...piece, rotation: 3 }).rotation).toBe(0);
  });
});
