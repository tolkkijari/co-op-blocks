import { describe, expect, it } from 'vitest';
import { createBoard } from '../../src/core/board';
import { canPlace, collidesWithBoard, isRestingOnBoard, piecesOverlap } from '../../src/core/collision';
import { boardFromRows, piece } from '../helpers/fixtures';

describe('collision', () => {
  const board = createBoard(6, 6);

  it('detects walls and the floor', () => {
    expect(collidesWithBoard(board, piece('O', 0, 0))).toBe(false);
    expect(collidesWithBoard(board, piece('O', -1, 0))).toBe(true);
    expect(collidesWithBoard(board, piece('O', 5, 0))).toBe(true);
    expect(collidesWithBoard(board, piece('O', 0, 5))).toBe(true);
  });

  it('detects locked blocks', () => {
    const filled = boardFromRows(['....', '....', '..Z.', '....']);
    expect(collidesWithBoard(filled, piece('O', 1, 1))).toBe(true);
    expect(collidesWithBoard(filled, piece('O', 0, 0))).toBe(false);
  });

  it('detects overlapping pieces', () => {
    expect(piecesOverlap(piece('O', 0, 0), piece('O', 1, 1))).toBe(true);
    expect(piecesOverlap(piece('O', 0, 0), piece('O', 2, 0))).toBe(false);
  });

  it('checks both board and the other piece when placing', () => {
    expect(canPlace(board, piece('O', 0, 0), null)).toBe(true);
    expect(canPlace(board, piece('O', 0, 0), piece('O', 1, 0))).toBe(false);
    expect(canPlace(board, piece('O', 0, 0), piece('O', 2, 0))).toBe(true);
  });

  it('knows when a piece rests on the board', () => {
    expect(isRestingOnBoard(board, piece('O', 0, 4))).toBe(true);
    expect(isRestingOnBoard(board, piece('O', 0, 3))).toBe(false);
  });
});
