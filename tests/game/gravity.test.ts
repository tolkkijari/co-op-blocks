import { describe, expect, it } from 'vitest';
import { LOCK_DELAY_MS } from '../../src/config';
import { gravityInterval } from '../../src/core/scoring';
import { applyGravity } from '../../src/game/gravity';
import { piece, playingState } from '../helpers/fixtures';

describe('applyGravity', () => {
  it('drops the piece one row when the interval has passed', () => {
    const state = playingState(16, 22, piece('T', 3, 0));
    expect(applyGravity(state, 0, gravityInterval(1)).players[0].piece?.y).toBe(1);
  });

  it('only accumulates time before the interval', () => {
    const state = applyGravity(playingState(16, 22, piece('T', 3, 0)), 0, 100);
    expect(state.players[0].piece?.y).toBe(0);
    expect(state.players[0].gravityTimer).toBe(100);
  });

  it('does not push or lock when resting on the other piece', () => {
    const state = playingState(8, 10, piece('O', 2, 6), piece('O', 2, 8));
    const result = applyGravity(state, 0, LOCK_DELAY_MS * 2);
    expect(result.players[0].piece?.y).toBe(6);
    expect(result.players[1].piece?.y).toBe(8);
    expect(result.board.flat().every((cell) => cell === null)).toBe(true);
  });

  it('locks only after the lock delay when resting on the floor', () => {
    const waiting = applyGravity(playingState(8, 10, piece('O', 2, 8)), 0, LOCK_DELAY_MS - 1);
    expect(waiting.players[0].piece?.y).toBe(8);
    expect(waiting.players[0].lockTimer).toBe(LOCK_DELAY_MS - 1);

    const locked = applyGravity(waiting, 0, 1);
    expect(locked.board[9][2]).toBe('O');
    expect(locked.players[0].piece?.y).toBe(0);
  });

  it('does nothing when the game is not playing', () => {
    const state = { ...playingState(8, 10, piece('O', 2, 0)), status: 'over' as const };
    expect(applyGravity(state, 0, 10_000)).toBe(state);
  });
});
