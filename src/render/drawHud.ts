// Score line, next-piece boxes and the start / game over overlay with the controls help.

import { FONT_FAMILY, OVERLAY_COLOR, PLAYER_COLORS, PLAYER_NAMES, SHAPE_COLORS, TEXT_COLOR } from '../config';
import { shapeOffsets } from '../core/shapes';
import { PLAYER_IDS } from '../game/state';
import type { GameState, PlayerId, Point, ShapeId } from '../types';
import type { DrawContext } from './context';
import { drawCell } from './drawBoard';
import { controlLines } from './helpText';
import { NEXT_BOX_CELLS, type Layout, type Rect } from './layout';

export const GAME_TITLE = 'Co-op Blocks';

interface TextStyle {
  readonly size: number;
  readonly color?: string;
  readonly align?: CanvasTextAlign;
}

function drawText(ctx: DrawContext, text: string, x: number, y: number, style: TextStyle): void {
  ctx.fillStyle = style.color ?? TEXT_COLOR;
  ctx.font = `${style.size}px ${FONT_FAMILY}`;
  ctx.textAlign = style.align ?? 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function statsText(state: GameState): string {
  return `Score ${state.score}    Lines ${state.lines}    Level ${state.level}`;
}

export function drawStats(ctx: DrawContext, state: GameState, layout: Layout): void {
  const { x, y, width, height } = layout.hud;
  drawText(ctx, statsText(state), x + width / 2, y + height / 2, { size: layout.cell * 0.7 });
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
  drawText(ctx, `${PLAYER_NAMES[player]} next`, box.x + box.width / 2, box.y - cell / 2, { size: cell * 0.5 });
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
  drawText(ctx, title, x + width / 2, y + height / 2 - 3 * layout.cell, { size: layout.cell * 1.2 });
  drawText(ctx, subtitle, x + width / 2, y + height / 2 - 1.5 * layout.cell, { size: layout.cell * 0.6 });
}

/** Each player's controls in their own column (left / right half of the board). */
export function drawControlsHelp(ctx: DrawContext, layout: Layout): void {
  const { x, y, width, height } = layout.board;
  const top = y + height / 2 + layout.cell / 2;
  const lineHeight = layout.cell * 0.8;
  for (const id of PLAYER_IDS) {
    const left = x + (width / 2) * id + layout.cell;
    const heading = { size: layout.cell * 0.6, color: PLAYER_COLORS[id], align: 'left' as const };
    drawText(ctx, PLAYER_NAMES[id], left, top, heading);
    controlLines(id).forEach((line, index) =>
      drawText(ctx, line, left, top + (index + 1.2) * lineHeight, { size: layout.cell * 0.5, align: 'left' }),
    );
  }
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
  if (overlay === null) return;
  drawOverlay(ctx, layout, overlay[0], overlay[1]);
  drawControlsHelp(ctx, layout);
}
