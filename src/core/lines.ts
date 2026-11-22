// Detecting and removing completed rows.

import type { Board, CellValue } from '../types';
import { boardCols, createEmptyRow } from './board';

export function isRowFull(row: readonly CellValue[]): boolean {
  return row.every((cell) => cell !== null);
}

/** Indexes of all full rows, top to bottom. */
export function findFullRows(board: Board): number[] {
  return board.flatMap((row, index) => (isRowFull(row) ? [index] : []));
}

/** Removes the given rows; rows above them drop down and empty rows fill the top. */
export function clearRows(board: Board, rowIndexes: readonly number[]): Board {
  if (rowIndexes.length === 0) return board;
  const kept = board.filter((_, index) => !rowIndexes.includes(index));
  const fresh = rowIndexes.map(() => createEmptyRow(boardCols(board)));
  return [...fresh, ...kept];
}
