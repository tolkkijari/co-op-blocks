// Moving a piece, optionally pushing the other player's piece out of the way.

import type { Board, Piece } from '../types';
import { canPlace, collidesWithBoard, piecesOverlap } from './collision';
import { translatePiece } from './piece';

export interface MoveResult {
  readonly moved: boolean;
  readonly mover: Piece;
  readonly other: Piece | null;
}

function failedMove(mover: Piece, other: Piece | null): MoveResult {
  return { moved: false, mover, other };
}

/**
 * Moves `mover` by (dx, dy). If it bumps into `other`, `other` is pushed the
 * same way. The move fails if either piece would hit the board.
 */
export function tryMoveWithPush(
  board: Board,
  mover: Piece,
  other: Piece | null,
  dx: number,
  dy: number,
): MoveResult {
  const moved = translatePiece(mover, dx, dy);
  if (collidesWithBoard(board, moved)) return failedMove(mover, other);
  if (other === null || !piecesOverlap(moved, other)) return { moved: true, mover: moved, other };

  const pushed = translatePiece(other, dx, dy);
  if (collidesWithBoard(board, pushed)) return failedMove(mover, other);
  return { moved: true, mover: moved, other: pushed };
}

/** Moves `mover` by (dx, dy) only if nothing is in the way; never pushes. */
export function tryMoveWithoutPush(
  board: Board,
  mover: Piece,
  other: Piece | null,
  dx: number,
  dy: number,
): MoveResult {
  const moved = translatePiece(mover, dx, dy);
  return canPlace(board, moved, other) ? { moved: true, mover: moved, other } : failedMove(mover, other);
}
