// Drawing the board background, grid lines and locked blocks.

import { BOARD_COLOR, GRID_COLOR, SHAPE_COLORS } from '../config';
import { boardCols, boardRows } from '../core/board';
import type { Board } from '../types';
import type { DrawContext } from './context';
import { cellRect, type Layout, type Rect } from './layout';

/** One block, with a one-pixel gap so neighbouring blocks stay distinguishable. */
export function drawCell(ctx: DrawContext, rect: Rect, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(rect.x + 1, rect.y + 1, rect.width - 2, rect.height - 2);
}

export function drawGrid(ctx: DrawContext, layout: Layout, cols: number, rows: number): void {
  const { x, y, width, height } = layout.board;
  ctx.strokeStyle = GRID_COLOR;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let col = 0; col <= cols; col++) {
    ctx.moveTo(x + col * layout.cell, y);
    ctx.lineTo(x + col * layout.cell, y + height);
  }
  for (let row = 0; row <= rows; row++) {
    ctx.moveTo(x, y + row * layout.cell);
    ctx.lineTo(x + width, y + row * layout.cell);
  }
  ctx.stroke();
}

export function drawLockedCells(ctx: DrawContext, board: Board, layout: Layout): void {
  board.forEach((row, y) =>
    row.forEach((cell, x) => {
      if (cell !== null) drawCell(ctx, cellRect(layout, x, y), SHAPE_COLORS[cell]);
    }),
  );
}

export function drawBoard(ctx: DrawContext, board: Board, layout: Layout): void {
  const { x, y, width, height } = layout.board;
  ctx.fillStyle = BOARD_COLOR;
  ctx.fillRect(x, y, width, height);
  drawGrid(ctx, layout, boardCols(board), boardRows(board));
  drawLockedCells(ctx, board, layout);
}
