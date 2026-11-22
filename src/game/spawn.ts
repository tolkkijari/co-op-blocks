// Bringing new pieces into play.

import { boardCols } from '../core/board';
import { collidesWithBoard, piecesOverlap } from '../core/collision';
import { createPiece } from '../core/piece';
import { drawFromBag } from '../core/randomizer';
import { shapeSize } from '../core/shapes';
import type { GameState, PlayerId, ShapeId } from '../types';
import { otherPlayer, PLAYER_IDS, setPlayer } from './state';

/** Left player spawns around the first quarter of the board, right player around the third. */
export function spawnColumn(id: PlayerId, cols: number, shape: ShapeId): number {
  const center = id === 0 ? Math.floor(cols / 4) : Math.floor((cols * 3) / 4);
  return center - Math.floor(shapeSize(shape) / 2);
}

/**
 * Gives player `id` their next piece if they have none. Waits while the other
 * player's piece is in the way; ends the game if locked blocks are in the way.
 */
export function spawnPiece(state: GameState, id: PlayerId): GameState {
  const player = state.players[id];
  if (state.status === 'over' || player.piece !== null) return state;

  const piece = createPiece(player.next, spawnColumn(id, boardCols(state.board), player.next), 0);
  if (collidesWithBoard(state.board, piece)) return { ...state, status: 'over' };

  const otherPiece = state.players[otherPlayer(id)].piece;
  if (otherPiece !== null && piecesOverlap(piece, otherPiece)) return state;

  const { shape, bag } = drawFromBag(player.bag, state.rng);
  return setPlayer(state, id, { piece, next: shape, bag, gravityTimer: 0, lockTimer: 0, lockResets: 0 });
}

export function spawnMissingPieces(state: GameState): GameState {
  return PLAYER_IDS.reduce((current, id) => spawnPiece(current, id), state);
}

export function startGame(state: GameState): GameState {
  return spawnMissingPieces({ ...state, status: 'playing' });
}
