// Automatic falling and the lock delay.

import { LOCK_DELAY_MS } from '../config';
import { isRestingOnBoard } from '../core/collision';
import { tryMoveWithoutPush } from '../core/push';
import { gravityInterval } from '../core/scoring';
import type { GameState, PlayerId } from '../types';
import { lockPlayerPiece } from './lock';
import { otherPlayer, updatePlayer } from './state';

/** One row down by gravity. Gravity never pushes: returns null if anything is below. */
function stepDown(state: GameState, id: PlayerId): GameState | null {
  const piece = state.players[id].piece;
  if (piece === null) return null;
  const result = tryMoveWithoutPush(state.board, piece, state.players[otherPlayer(id)].piece, 0, 1);
  return result.moved ? updatePlayer(state, id, { piece: result.mover }) : null;
}

/** Advances the gravity timer and drops the piece one row when it is due. */
export function advanceFall(state: GameState, id: PlayerId, dt: number): GameState {
  const interval = gravityInterval(state.level);
  const timer = state.players[id].gravityTimer + dt;
  if (timer < interval) return updatePlayer(state, id, { gravityTimer: timer });

  const dropped = stepDown(state, id);
  // When blocked, keep the timer "due" so the piece falls as soon as it is free.
  return dropped === null
    ? updatePlayer(state, id, { gravityTimer: interval })
    : updatePlayer(dropped, id, { gravityTimer: timer - interval });
}

/** Counts the lock delay while the piece rests on the board, and locks it when it runs out. */
export function advanceLock(state: GameState, id: PlayerId, dt: number): GameState {
  const player = state.players[id];
  if (player.piece === null) return state;
  if (!isRestingOnBoard(state.board, player.piece)) return updatePlayer(state, id, { lockTimer: 0 });

  const lockTimer = player.lockTimer + dt;
  return lockTimer >= LOCK_DELAY_MS ? lockPlayerPiece(state, id) : updatePlayer(state, id, { lockTimer });
}

export function applyGravity(state: GameState, id: PlayerId, dt: number): GameState {
  if (state.status !== 'playing' || state.players[id].piece === null) return state;
  return advanceLock(advanceFall(state, id, dt), id, dt);
}
