// Rotation with simple wall kicks. Rotation never pushes the other piece.

import type { Board, Piece, Point } from '../types';
import { canPlace } from './collision';
import { rotatePiece, translatePiece } from './piece';

/** Offsets tried in order until the rotated piece fits. */
export const WALL_KICKS: readonly Point[] = [
  { x: 0, y: 0 },
  { x: -1, y: 0 },
  { x: 1, y: 0 },
  { x: -2, y: 0 },
  { x: 2, y: 0 },
  { x: 0, y: -1 },
];

/** Returns the rotated (and possibly kicked) piece, or null if it cannot rotate. */
export function tryRotate(board: Board, piece: Piece, other: Piece | null): Piece | null {
  const rotated = rotatePiece(piece);
  for (const kick of WALL_KICKS) {
    const candidate = translatePiece(rotated, kick.x, kick.y);
    if (canPlace(board, candidate, other)) return candidate;
  }
  return null;
}
