// Collision checks against the board and between the two active pieces.

import type { Board, Piece } from '../types';
import { isFilled, isInside } from './board';
import { pieceCells, translatePiece } from './piece';

/** True when any cell is outside the board or on a locked block. */
export function collidesWithBoard(board: Board, piece: Piece): boolean {
  return pieceCells(piece).some((cell) => !isInside(board, cell) || isFilled(board, cell));
}

export function piecesOverlap(a: Piece, b: Piece): boolean {
  const cellsOfB = pieceCells(b);
  return pieceCells(a).some((cell) => cellsOfB.some((other) => other.x === cell.x && other.y === cell.y));
}

/** True when the piece fits on the board without touching the other piece. */
export function canPlace(board: Board, piece: Piece, other: Piece | null): boolean {
  if (collidesWithBoard(board, piece)) return false;
  return other === null || !piecesOverlap(piece, other);
}

/** True when the floor or locked blocks (not the other piece) stop the piece falling. */
export function isRestingOnBoard(board: Board, piece: Piece): boolean {
  return collidesWithBoard(board, translatePiece(piece, 0, 1));
}
