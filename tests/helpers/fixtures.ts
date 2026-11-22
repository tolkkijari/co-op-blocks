// Shared helpers for building test states.

import { createPiece } from '../../src/core/piece';
import { createGame, setPieces } from '../../src/game/state';
import type { Board, CellValue, GameState, Piece, Rng, ShapeId } from '../../src/types';

/** Deterministic "random" generator. */
export const zeroRng: Rng = () => 0;

/** Builds a board from strings: '.' is empty, any shape letter is a locked block. */
export function boardFromRows(rows: readonly string[]): Board {
  return rows.map((row) => [...row].map((char): CellValue => (char === '.' ? null : (char as ShapeId))));
}

export function piece(shape: ShapeId, x: number, y: number, rotation = 0): Piece {
  return { ...createPiece(shape, x, y), rotation };
}

/** A game in the playing state with the given pieces and an empty board. */
export function playingState(
  cols: number,
  rows: number,
  left: Piece | null,
  right: Piece | null = null,
): GameState {
  const game = { ...createGame(zeroRng, cols, rows), status: 'playing' as const };
  return setPieces(game, 0, left, right);
}

export function withBoard(state: GameState, board: Board): GameState {
  return { ...state, board };
}
