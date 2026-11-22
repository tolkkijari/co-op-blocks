import { describe, expect, it } from 'vitest';
import { HARD_DROP_POINTS_PER_ROW, MAX_LOCK_RESETS, SOFT_DROP_POINTS } from '../../src/config';
import { applyAction, hardDrop, resetLockDelay, softDrop } from '../../src/game/actions';
import { updatePlayer } from '../../src/game/state';
import { piece, playingState } from '../helpers/fixtures';

describe('moving and rotating', () => {
  it('moves left and right', () => {
    const state = playingState(8, 10, piece('O', 3, 0));
    expect(applyAction(state, { player: 0, action: 'left' }).players[0].piece?.x).toBe(2);
    expect(applyAction(state, { player: 0, action: 'right' }).players[0].piece?.x).toBe(4);
  });

  it('pushes the other player sideways', () => {
    const state = playingState(8, 10, piece('O', 1, 0), piece('O', 3, 0));
    const moved = applyAction(state, { player: 0, action: 'right' });
    expect(moved.players[0].piece?.x).toBe(2);
    expect(moved.players[1].piece?.x).toBe(4);
  });

  it('rotates', () => {
    const state = playingState(8, 10, null, piece('T', 3, 3));
    expect(applyAction(state, { player: 1, action: 'rotate' }).players[1].piece?.rotation).toBe(1);
  });

  it('ignores actions when the game is not playing', () => {
    const state = { ...playingState(8, 10, piece('O', 3, 0)), status: 'ready' as const };
    expect(applyAction(state, { player: 0, action: 'left' })).toBe(state);
  });
});

describe('soft drop', () => {
  it('moves down, pushes the piece below and scores', () => {
    const result = softDrop(playingState(8, 10, piece('O', 2, 0), piece('O', 2, 2)), 0);
    expect(result.players[0].piece?.y).toBe(1);
    expect(result.players[1].piece?.y).toBe(3);
    expect(result.score).toBe(SOFT_DROP_POINTS);
  });
});

describe('hard drop', () => {
  it('drops to the floor and locks', () => {
    const result = hardDrop(playingState(8, 10, piece('O', 2, 0)), 0);
    expect(result.board[9][2]).toBe('O');
    expect(result.players[0].piece?.y).toBe(0);
    expect(result.score).toBe(8 * HARD_DROP_POINTS_PER_ROW);
  });

  it('pushes the other piece to the floor and rests on it without locking', () => {
    const result = hardDrop(playingState(8, 10, piece('O', 2, 0), piece('O', 2, 4)), 0);
    expect(result.players[1].piece?.y).toBe(8);
    expect(result.players[0].piece?.y).toBe(6);
    expect(result.board.flat().every((cell) => cell === null)).toBe(true);
  });
});

describe('resetLockDelay', () => {
  it('restarts a running lock delay and counts the reset', () => {
    const state = updatePlayer(playingState(8, 10, piece('O', 2, 8)), 0, { lockTimer: 300 });
    const reset = resetLockDelay(state, 0);
    expect(reset.players[0].lockTimer).toBe(0);
    expect(reset.players[0].lockResets).toBe(1);
  });

  it('does not count when no lock delay is running', () => {
    const state = playingState(8, 10, piece('O', 2, 0));
    expect(resetLockDelay(state, 0)).toBe(state);
  });

  it('stops resetting after the limit', () => {
    const state = updatePlayer(playingState(8, 10, piece('O', 2, 8)), 0, {
      lockTimer: 300,
      lockResets: MAX_LOCK_RESETS,
    });
    expect(resetLockDelay(state, 0).players[0].lockTimer).toBe(300);
  });
});
