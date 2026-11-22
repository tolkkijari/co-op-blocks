// Locking a piece into the board, clearing lines and scoring.

import { lockPiece } from '../core/board';
import { collidesWithBoard } from '../core/collision';
import { clearRows, findFullRows } from '../core/lines';
import { translatePiece } from '../core/piece';
import { levelForLines, pointsForLines } from '../core/scoring';
import type { Board, GameState, Piece, PlayerId } from '../types';
import { spawnPiece } from './spawn';
import { otherPlayer, updatePlayer } from './state';

/** How far a displaced piece may be lifted before the game gives up. */
const MAX_LIFT_ROWS = 4;

export function addClearedLines(state: GameState, count: number): GameState {
  if (count === 0) return state;
  const lines = state.lines + count;
  return {
    ...state,
    lines,
    level: levelForLines(lines),
    score: state.score + pointsForLines(count, state.level),
  };
}

/** Moves the piece up until it no longer overlaps locked blocks; null if impossible. */
export function liftUntilFree(board: Board, piece: Piece): Piece | null {
  let current = piece;
  for (let lifted = 0; lifted <= MAX_LIFT_ROWS; lifted++) {
    if (!collidesWithBoard(board, current)) return current;
    current = translatePiece(current, 0, -1);
  }
  return null;
}

/** After rows shift down, the other active piece may be inside blocks: lift it out. */
function resolveDisplacedPiece(state: GameState, id: PlayerId): GameState {
  const piece = state.players[id].piece;
  if (piece === null) return state;
  const lifted = liftUntilFree(state.board, piece);
  return lifted === null ? { ...state, status: 'over' } : updatePlayer(state, id, { piece: lifted });
}

/** Locks player `id`'s piece, clears full rows, scores them and spawns the next piece. */
export function lockPlayerPiece(state: GameState, id: PlayerId): GameState {
  const piece = state.players[id].piece;
  if (piece === null) return state;

  const lockedBoard = lockPiece(state.board, piece);
  const fullRows = findFullRows(lockedBoard);
  const cleared = { ...updatePlayer(state, id, { piece: null }), board: clearRows(lockedBoard, fullRows) };
  const scored = addClearedLines(cleared, fullRows.length);
  const resolved = fullRows.length > 0 ? resolveDisplacedPiece(scored, otherPlayer(id)) : scored;
  return spawnPiece(resolved, id);
}
