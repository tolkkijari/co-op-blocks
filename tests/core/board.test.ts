import { describe, expect, it } from 'vitest';
import { boardCols, boardRows, createBoard, isFilled, isInside, lockPiece } from '../../src/core/board';
import { boardFromRows, piece } from '../helpers/fixtures';

describe('board', () => {
  it('creates an empty board of the requested size', () => {
    const board = createBoard(5, 3);
    expect(boardCols(board)).toBe(5);
    expect(boardRows(board)).toBe(3);
    expect(board.flat().every((cell) => cell === null)).toBe(true);
  });

  it('knows which points are inside', () => {
    const board = createBoard(5, 3);
    expect(isInside(board, { x: 0, y: 0 })).toBe(true);
    expect(isInside(board, { x: 4, y: 2 })).toBe(true);
    expect(isInside(board, { x: 5, y: 0 })).toBe(false);
    expect(isInside(board, { x: 0, y: 3 })).toBe(false);
    expect(isInside(board, { x: -1, y: 0 })).toBe(false);
  });

  it('reports filled cells', () => {
    const board = boardFromRows(['...', '.Z.']);
    expect(isFilled(board, { x: 1, y: 1 })).toBe(true);
    expect(isFilled(board, { x: 0, y: 1 })).toBe(false);
    expect(isFilled(board, { x: 9, y: 9 })).toBe(false);
  });

  it('locks a piece into a new board', () => {
    const board = createBoard(4, 4);
    const locked = lockPiece(board, piece('O', 1, 2));
    expect(locked).toEqual(boardFromRows(['....', '....', '.OO.', '.OO.']));
    expect(board).toEqual(createBoard(4, 4));
  });
});
