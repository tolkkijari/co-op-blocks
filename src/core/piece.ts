// Creating and transforming active pieces. All functions return new objects.

import type { Piece, Point, ShapeId } from '../types';
import { normalizeRotation, shapeOffsets } from './shapes';

export function createPiece(shape: ShapeId, x: number, y: number): Piece {
  return { shape, rotation: 0, x, y };
}

/** Absolute board coordinates of the cells the piece covers. */
export function pieceCells(piece: Piece): Point[] {
  return shapeOffsets(piece.shape, piece.rotation).map((offset) => ({
    x: piece.x + offset.x,
    y: piece.y + offset.y,
  }));
}

export function translatePiece(piece: Piece, dx: number, dy: number): Piece {
  return { ...piece, x: piece.x + dx, y: piece.y + dy };
}

/** Rotates clockwise (direction 1) or counter-clockwise (direction -1). */
export function rotatePiece(piece: Piece, direction: 1 | -1 = 1): Piece {
  return { ...piece, rotation: normalizeRotation(piece.rotation + direction) };
}
