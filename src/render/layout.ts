// Where everything goes on the canvas, in pixels.

import { CELL_SIZE } from '../config';

export interface Rect {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface Layout {
  readonly cell: number;
  readonly width: number;
  readonly height: number;
  readonly hud: Rect;
  readonly board: Rect;
  /** Next-piece boxes: [left player, right player]. */
  readonly nextBoxes: readonly [Rect, Rect];
}

export const SIDE_PANEL_CELLS = 6;
export const HUD_CELLS = 2;
export const NEXT_BOX_CELLS = 4;

/** A next-piece box, leaving one cell above it for the label. */
function nextBoxRect(x: number, top: number, cell: number): Rect {
  const size = NEXT_BOX_CELLS * cell;
  return { x, y: top + cell, width: size, height: size };
}

export function computeLayout(cols: number, rows: number, cell = CELL_SIZE): Layout {
  const side = SIDE_PANEL_CELLS * cell;
  const hudHeight = HUD_CELLS * cell;
  const board: Rect = { x: side, y: hudHeight, width: cols * cell, height: rows * cell };
  const width = board.width + 2 * side;
  const boxInset = (side - NEXT_BOX_CELLS * cell) / 2;
  return {
    cell,
    width,
    height: hudHeight + board.height + cell,
    hud: { x: 0, y: 0, width, height: hudHeight },
    board,
    nextBoxes: [
      nextBoxRect(boxInset, hudHeight, cell),
      nextBoxRect(board.x + board.width + boxInset, hudHeight, cell),
    ],
  };
}

/** Pixel rectangle of board cell (col, row). */
export function cellRect(layout: Layout, col: number, row: number): Rect {
  return {
    x: layout.board.x + col * layout.cell,
    y: layout.board.y + row * layout.cell,
    width: layout.cell,
    height: layout.cell,
  };
}
