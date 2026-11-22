// The grid of locked cells.

import type { Board, CellValue, Piece, Point } from '../types';
import { pieceCells } from './piece';

export function createEmptyRow(cols: number): CellValue[] {
  return new Array<CellValue>(cols).fill(null);
}

export function createBoard(cols: number, rows: number): Board {
  return Array.from({ length: rows }, () => createEmptyRow(cols));
}

export function boardCols(board: Board): number {
  return board[0]?.length ?? 0;
}

export function boardRows(board: Board): number {
  return board.length;
}

export function isInside(board: Board, point: Point): boolean {
  return point.x >= 0 && point.x < boardCols(board) && point.y >= 0 && point.y < boardRows(board);
}

/** True when the cell holds a locked block. Cells outside the board are not "filled". */
export function isFilled(board: Board, point: Point): boolean {
  return isInside(board, point) && board[point.y][point.x] !== null;
}

/** Returns a new board with the piece's cells written in. */
export function lockPiece(board: Board, piece: Piece): Board {
  const rows = board.map((row) => [...row]);
  for (const cell of pieceCells(piece)) {
    if (isInside(board, cell)) rows[cell.y][cell.x] = piece.shape;
  }
  return rows;
}
