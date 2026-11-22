// One simulation step: player actions, waiting spawns, then gravity.

import type { GameState, PlayerAction } from '../types';
import { applyAction } from './actions';
import { applyGravity } from './gravity';
import { spawnMissingPieces } from './spawn';
import { PLAYER_IDS } from './state';

export function update(state: GameState, dt: number, actions: readonly PlayerAction[]): GameState {
  if (state.status !== 'playing') return state;
  const acted = actions.reduce((current, action) => applyAction(current, action), state);
  const spawned = spawnMissingPieces(acted);
  return PLAYER_IDS.reduce((current, id) => applyGravity(current, id, dt), spawned);
}
