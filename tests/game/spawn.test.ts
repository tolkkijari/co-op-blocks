import { describe, expect, it } from 'vitest';
import { spawnColumn, spawnPiece, startGame } from '../../src/game/spawn';
import { createGame, updatePlayer } from '../../src/game/state';
import { boardFromRows, piece, playingState, withBoard, zeroRng } from '../helpers/fixtures';

describe('spawn', () => {
  it('places the players in opposite halves', () => {
    expect(spawnColumn(0, 16, 'T')).toBe(3);
    expect(spawnColumn(1, 16, 'T')).toBe(11);
    expect(spawnColumn(0, 16, 'I')).toBe(2);
  });

  it('starting a game spawns both pieces', () => {
    const game = startGame(createGame(zeroRng, 16, 22));
    expect(game.status).toBe('playing');
    expect(game.players[0].piece).not.toBeNull();
    expect(game.players[1].piece).not.toBeNull();
  });

  it('takes the next shape and draws a new next shape', () => {
    const state = updatePlayer(playingState(16, 22, null), 0, { next: 'L' });
    const spawned = spawnPiece(state, 0);
    expect(spawned.players[0].piece?.shape).toBe('L');
    expect(spawned.players[0].bag.length).toBe(state.players[0].bag.length - 1);
  });

  it('waits while the other piece blocks the spawn point', () => {
    const state = updatePlayer(playingState(16, 22, null, piece('O', 3, 0)), 0, { next: 'T' });
    const result = spawnPiece(state, 0);
    expect(result.players[0].piece).toBeNull();
    expect(result.status).toBe('playing');
  });

  it('ends the game when locked blocks fill the spawn point', () => {
    const rows = Array.from({ length: 22 }, (_, row) => (row === 1 ? '....Z...........' : '................'));
    const state = updatePlayer(withBoard(playingState(16, 22, null), boardFromRows(rows)), 0, { next: 'T' });
    expect(spawnPiece(state, 0).status).toBe('over');
  });

  it('does nothing when the player already has a piece', () => {
    const state = playingState(16, 22, piece('O', 0, 10));
    expect(spawnPiece(state, 0)).toBe(state);
  });
});
