import { describe, expect, it } from 'vitest';
import { addScore, createGame, otherPlayer, setPieces, updatePlayer } from '../../src/game/state';
import { piece, zeroRng } from '../helpers/fixtures';

describe('game state', () => {
  it('creates a ready game with empty board and next pieces', () => {
    const game = createGame(zeroRng, 10, 12);
    expect(game.status).toBe('ready');
    expect(game.board).toHaveLength(12);
    expect(game.board[0]).toHaveLength(10);
    expect(game.players[0].piece).toBeNull();
    expect(game.players[1].next).toBeDefined();
    expect(game.score).toBe(0);
    expect(game.level).toBe(1);
  });

  it('knows the other player', () => {
    expect(otherPlayer(0)).toBe(1);
    expect(otherPlayer(1)).toBe(0);
  });

  it('updates one player without touching the other', () => {
    const game = createGame(zeroRng, 10, 12);
    const updated = updatePlayer(game, 1, { lockTimer: 42 });
    expect(updated.players[1].lockTimer).toBe(42);
    expect(updated.players[0]).toBe(game.players[0]);
    expect(game.players[1].lockTimer).toBe(0);
  });

  it('sets both pieces from the point of view of one player', () => {
    const own = piece('O', 0, 0);
    const other = piece('T', 4, 0);
    const updated = setPieces(createGame(zeroRng, 10, 12), 1, own, other);
    expect(updated.players[1].piece).toBe(own);
    expect(updated.players[0].piece).toBe(other);
  });

  it('adds score', () => {
    expect(addScore(createGame(zeroRng, 10, 12), 30).score).toBe(30);
  });
});
