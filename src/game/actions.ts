// Player actions: move, rotate, soft drop and hard drop.

import { HARD_DROP_POINTS_PER_ROW, MAX_LOCK_RESETS, SOFT_DROP_POINTS } from '../config';
import { isRestingOnBoard } from '../core/collision';
import { tryMoveWithPush } from '../core/push';
import { tryRotate } from '../core/rotation';
import type { Action, GameState, PlayerAction, PlayerId } from '../types';
import { lockPlayerPiece } from './lock';
import { addScore, otherPlayer, setPieces, updatePlayer } from './state';

/** A successful move restarts a running lock delay, a limited number of times. */
export function resetLockDelay(state: GameState, id: PlayerId): GameState {
  const player = state.players[id];
  if (player.lockTimer === 0 || player.lockResets >= MAX_LOCK_RESETS) return state;
  return updatePlayer(state, id, { lockTimer: 0, lockResets: player.lockResets + 1 });
}

/** Moves player `id`'s piece, pushing the other piece if needed. Null if the move is blocked. */
export function tryMovePlayer(state: GameState, id: PlayerId, dx: number, dy: number): GameState | null {
  const own = state.players[id].piece;
  if (own === null) return null;
  const result = tryMoveWithPush(state.board, own, state.players[otherPlayer(id)].piece, dx, dy);
  if (!result.moved) return null;
  return resetLockDelay(setPieces(state, id, result.mover, result.other), id);
}

export function rotatePlayer(state: GameState, id: PlayerId): GameState {
  const own = state.players[id].piece;
  if (own === null) return state;
  const rotated = tryRotate(state.board, own, state.players[otherPlayer(id)].piece);
  return rotated === null ? state : resetLockDelay(updatePlayer(state, id, { piece: rotated }), id);
}

export function softDrop(state: GameState, id: PlayerId): GameState {
  const moved = tryMovePlayer(state, id, 0, 1);
  if (moved === null) return state;
  return addScore(updatePlayer(moved, id, { gravityTimer: 0 }), SOFT_DROP_POINTS);
}

function dropAsFarAsPossible(state: GameState, id: PlayerId): { state: GameState; rows: number } {
  let current = state;
  let rows = 0;
  for (let next = tryMovePlayer(current, id, 0, 1); next !== null; next = tryMovePlayer(current, id, 0, 1)) {
    current = next;
    rows++;
  }
  return { state: current, rows };
}

/** Drops as far as possible. Locks only if the board stopped the piece, not the other piece. */
export function hardDrop(state: GameState, id: PlayerId): GameState {
  const dropped = dropAsFarAsPossible(state, id);
  const scored = addScore(dropped.state, dropped.rows * HARD_DROP_POINTS_PER_ROW);
  const piece = scored.players[id].piece;
  return piece !== null && isRestingOnBoard(scored.board, piece) ? lockPlayerPiece(scored, id) : scored;
}

const ACTION_HANDLERS: Readonly<Record<Action, (state: GameState, id: PlayerId) => GameState>> = {
  left: (state, id) => tryMovePlayer(state, id, -1, 0) ?? state,
  right: (state, id) => tryMovePlayer(state, id, 1, 0) ?? state,
  rotate: rotatePlayer,
  softDrop,
  hardDrop,
};

export function applyAction(state: GameState, input: PlayerAction): GameState {
  if (state.status !== 'playing' || state.players[input.player].piece === null) return state;
  return ACTION_HANDLERS[input.action](state, input.player);
}
