// Score line, next-piece boxes and the start / game over overlay.

import { FONT_FAMILY, OVERLAY_COLOR, PLAYER_COLORS, PLAYER_NAMES, SHAPE_COLORS, TEXT_COLOR } from '../config';
import { shapeOffsets } from '../core/shapes';
import { PLAYER_IDS } from '../game/state';
import type { GameState, PlayerId, Point, ShapeId } from '../types';
import type { DrawContext } from './context';
import { drawCell } from './drawBoard';
import { NEXT_BOX_CELLS, type Layout, type Rect } from './layout';

export const GAME_TITLE = 'Co-op Blocks';

function drawText(ctx: DrawContext, text: string, x: number, y: number, size: number): void {
  ctx.fillStyle = TEXT_COLOR;
  ctx.font = `${size}px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function statsText(state: GameState): string {
  return `Score ${state.score}    Lines ${state.lines}    Level ${state.level}`;
}

export function drawStats(ctx: DrawContext, state: GameState, layout: Layout): void {
  const { x, y, width, height } = layout.hud;
  drawText(ctx, statsText(state), x + width / 2, y + height / 2, layout.cell * 0.7);
}

/** Offset in cells that centers the given cells inside a square box of `boxCells`. */
export function centeringOffset(cells: readonly Point[], boxCells: number): Point {
  const xs = cells.map((cell) => cell.x);
  const ys = cells.map((cell) => cell.y);
  const width = Math.max(...xs) - Math.min(...xs) + 1;
  const height = Math.max(...ys) - Math.min(...ys) + 1;
  return { x: (boxCells - width) / 2 - Math.min(...xs), y: (boxCells - height) / 2 - Math.min(...ys) };
}

export function drawNextBox(ctx: DrawContext, shape: ShapeId, box: Rect, cell: number, player: PlayerId): void {
  drawText(ctx, `${PLAYER_NAMES[player]} next`, box.x + box.width / 2, box.y - cell / 2, cell * 0.5);
  ctx.strokeStyle = PLAYER_COLORS[player];
  ctx.lineWidth = 2;
  ctx.strokeRect(box.x, box.y, box.width, box.height);

  const offsets = shapeOffsets(shape, 0);
  const shift = centeringOffset(offsets, NEXT_BOX_CELLS);
  for (const offset of offsets) {
    const rect = { x: box.x + (offset.x + shift.x) * cell, y: box.y + (offset.y + shift.y) * cell };
    drawCell(ctx, { ...rect, width: cell, height: cell }, SHAPE_COLORS[shape]);
  }
}

export function drawOverlay(ctx: DrawContext, layout: Layout, title: string, subtitle: string): void {
  const { x, y, width, height } = layout.board;
  ctx.fillStyle = OVERLAY_COLOR;
  ctx.fillRect(x, y, width, height);
  drawText(ctx, title, x + width / 2, y + height / 2 - layout.cell, layout.cell * 1.2);
  drawText(ctx, subtitle, x + width / 2, y + height / 2 + layout.cell, layout.cell * 0.6);
}

/** Title and subtitle shown over the board, or null while playing. */
export function overlayText(state: GameState): [string, string] | null {
  if (state.status === 'ready') return [GAME_TITLE, 'Press Enter to start'];
  if (state.status === 'over') return ['Game Over', 'Press Enter to play again'];
  return null;
}

export function drawHud(ctx: DrawContext, state: GameState, layout: Layout): void {
  drawStats(ctx, state, layout);
  for (const id of PLAYER_IDS) {
    drawNextBox(ctx, state.players[id].next, layout.nextBoxes[id], layout.cell, id);
  }
  const overlay = overlayText(state);
  if (overlay !== null) drawOverlay(ctx, layout, overlay[0], overlay[1]);
}
