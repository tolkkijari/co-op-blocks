// Shared data types. All game data is plain, immutable-by-convention objects.

export type ShapeId = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L';

/** 0 = left player (WASD), 1 = right player (IJKL). */
export type PlayerId = 0 | 1;

export interface Point {
  readonly x: number;
  readonly y: number;
}

/** An active (falling) piece. x/y is the top-left corner of its shape box. */
export interface Piece {
  readonly shape: ShapeId;
  readonly rotation: number;
  readonly x: number;
  readonly y: number;
}

/** A board cell is empty (null) or holds the shape that was locked there. */
export type CellValue = ShapeId | null;

/** Locked cells indexed as board[row][col]; row 0 is the top. */
export type Board = readonly (readonly CellValue[])[];

/** Random number generator returning values in [0, 1), like Math.random. */
export type Rng = () => number;

export type Action = 'left' | 'right' | 'rotate' | 'softDrop' | 'hardDrop';

export interface PlayerAction {
  readonly player: PlayerId;
  readonly action: Action;
}

export interface PlayerState {
  readonly piece: Piece | null;
  readonly next: ShapeId;
  readonly bag: readonly ShapeId[];
  readonly gravityTimer: number;
  readonly lockTimer: number;
  readonly lockResets: number;
}

export type GameStatus = 'ready' | 'playing' | 'over';

export interface GameState {
  readonly board: Board;
  readonly players: readonly [PlayerState, PlayerState];
  readonly score: number;
  readonly lines: number;
  readonly level: number;
  readonly status: GameStatus;
  readonly rng: Rng;
}
