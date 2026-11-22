import { describe, expect, it } from 'vitest';
import { createBoard } from '../../src/core/board';
import { tryMoveWithoutPush, tryMoveWithPush } from '../../src/core/push';
import { piece } from '../helpers/fixtures';

describe('tryMoveWithPush', () => {
  const board = createBoard(8, 6);

  it('moves freely when nothing is in the way', () => {
    const other = piece('O', 6, 0);
    const result = tryMoveWithPush(board, piece('O', 1, 2), other, 1, 0);
    expect(result).toEqual({ moved: true, mover: piece('O', 2, 2), other });
  });

  it('pushes the other piece sideways', () => {
    const result = tryMoveWithPush(board, piece('O', 1, 2), piece('O', 3, 2), 1, 0);
    expect(result.moved).toBe(true);
    expect(result.mover.x).toBe(2);
    expect(result.other?.x).toBe(4);
  });

  it('fails when the pushed piece is against a wall', () => {
    const mover = piece('O', 4, 2);
    const other = piece('O', 6, 2);
    expect(tryMoveWithPush(board, mover, other, 1, 0)).toEqual({ moved: false, mover, other });
  });

  it('pushes the other piece down', () => {
    const result = tryMoveWithPush(board, piece('O', 2, 0), piece('O', 2, 2), 0, 1);
    expect(result.mover.y).toBe(1);
    expect(result.other?.y).toBe(3);
  });

  it('cannot push the other piece through the floor', () => {
    const result = tryMoveWithPush(board, piece('O', 2, 2), piece('O', 2, 4), 0, 1);
    expect(result.moved).toBe(false);
  });

  it('fails against a wall', () => {
    expect(tryMoveWithPush(board, piece('O', 0, 0), null, -1, 0).moved).toBe(false);
  });
});

describe('tryMoveWithoutPush', () => {
  const board = createBoard(8, 6);

  it('moves when free', () => {
    expect(tryMoveWithoutPush(board, piece('O', 2, 0), null, 0, 1).mover.y).toBe(1);
  });

  it('never pushes: blocked by the other piece', () => {
    const other = piece('O', 2, 2);
    const result = tryMoveWithoutPush(board, piece('O', 2, 0), other, 0, 1);
    expect(result).toEqual({ moved: false, mover: piece('O', 2, 0), other });
  });
});
