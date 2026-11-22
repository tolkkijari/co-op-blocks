import { describe, expect, it } from 'vitest';
import { addClearedLines, liftUntilFree, lockPlayerPiece } from '../../src/game/lock';
import { boardFromRows, piece, playingState, withBoard } from '../helpers/fixtures';

const EMPTY_8 = '........';

describe('lockPlayerPiece', () => {
  it('writes the piece into the board and spawns a new one', () => {
    const locked = lockPlayerPiece(playingState(8, 6, piece('O', 0, 4)), 0);
    expect(locked.board[5][0]).toBe('O');
    expect(locked.board[4][1]).toBe('O');
    expect(locked.players[0].piece?.y).toBe(0);
  });

  it('clears full rows and scores them', () => {
    const board = boardFromRows([EMPTY_8, EMPTY_8, EMPTY_8, EMPTY_8, EMPTY_8, '..ZZZZZZ']);
    const locked = lockPlayerPiece(withBoard(playingState(8, 6, piece('O', 0, 4)), board), 0);
    expect(locked.lines).toBe(1);
    expect(locked.score).toBe(100);
    expect(locked.board[5]).toEqual(['O', 'O', null, null, null, null, null, null]);
  });

  it('lifts the other piece out of blocks that dropped onto it', () => {
    // An overhang at row 2 drops to row 3 when row 5 clears, into the right player's piece.
    const board = boardFromRows([EMPTY_8, EMPTY_8, '.....SS.', EMPTY_8, EMPTY_8, '..ZZZZZZ']);
    const state = withBoard(playingState(8, 6, piece('O', 0, 4), piece('O', 5, 3)), board);
    const locked = lockPlayerPiece(state, 0);
    expect(locked.status).toBe('playing');
    expect(locked.players[1].piece?.y).toBe(1);
  });
});

describe('addClearedLines', () => {
  it('uses the level before the clear for points, then levels up', () => {
    const state = { ...playingState(8, 6, null), lines: 9 };
    const result = addClearedLines(state, 1);
    expect(result.lines).toBe(10);
    expect(result.level).toBe(2);
    expect(result.score).toBe(100);
  });

  it('changes nothing when no lines were cleared', () => {
    const state = playingState(8, 6, null);
    expect(addClearedLines(state, 0)).toBe(state);
  });
});

describe('liftUntilFree', () => {
  it('returns the piece unchanged when it is free', () => {
    const board = boardFromRows(['....', '....', '....', '....']);
    expect(liftUntilFree(board, piece('O', 0, 2))).toEqual(piece('O', 0, 2));
  });

  it('moves the piece up past blocks', () => {
    const board = boardFromRows(['....', '....', '....', 'Z...']);
    expect(liftUntilFree(board, piece('O', 0, 2))).toEqual(piece('O', 0, 1));
  });

  it('gives up when there is no room above', () => {
    const board = boardFromRows(['Z...', 'Z...', 'Z...', 'Z...']);
    expect(liftUntilFree(board, piece('O', 0, 2))).toBeNull();
  });
});
