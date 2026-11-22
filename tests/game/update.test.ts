import { describe, expect, it } from 'vitest';
import { gravityInterval } from '../../src/core/scoring';
import { createGame, updatePlayer } from '../../src/game/state';
import { update } from '../../src/game/update';
import { piece, playingState, zeroRng } from '../helpers/fixtures';

describe('update', () => {
  it('does nothing before the game starts', () => {
    const game = createGame(zeroRng, 16, 22);
    expect(update(game, 1000, [{ player: 0, action: 'left' }])).toBe(game);
  });

  it('applies actions and then gravity', () => {
    const state = playingState(16, 22, piece('O', 3, 5), piece('O', 12, 5));
    const result = update(state, gravityInterval(1), [{ player: 0, action: 'left' }]);
    expect(result.players[0].piece).toMatchObject({ x: 2, y: 6 });
    expect(result.players[1].piece).toMatchObject({ x: 12, y: 6 });
  });

  it('spawns a waiting piece once the spawn point is free', () => {
    const blocked = updatePlayer(playingState(16, 22, null, piece('O', 3, 0)), 0, { next: 'T' });
    expect(update(blocked, 0, []).players[0].piece).toBeNull();

    const moved = update(blocked, 0, [
      { player: 1, action: 'hardDrop' },
    ]);
    expect(moved.players[0].piece?.shape).toBe('T');
  });
});
