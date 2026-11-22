// Drawing the active pieces, outlined in their player's color.

import { PIECE_OUTLINE_WIDTH, PLAYER_COLORS, SHAPE_COLORS } from '../config';
import { pieceCells } from '../core/piece';
import { PLAYER_IDS } from '../game/state';
import type { GameState, Piece, PlayerId } from '../types';
import type { DrawContext } from './context';
import { drawCell } from './drawBoard';
import { cellRect, type Layout, type Rect } from './layout';

function drawOutline(ctx: DrawContext, rect: Rect, color: string): void {
  const inset = PIECE_OUTLINE_WIDTH / 2 + 1;
  ctx.strokeStyle = color;
  ctx.lineWidth = PIECE_OUTLINE_WIDTH;
  ctx.strokeRect(rect.x + inset, rect.y + inset, rect.width - 2 * inset, rect.height - 2 * inset);
}

export function drawPiece(ctx: DrawContext, piece: Piece, layout: Layout, player: PlayerId): void {
  for (const cell of pieceCells(piece)) {
    const rect = cellRect(layout, cell.x, cell.y);
    drawCell(ctx, rect, SHAPE_COLORS[piece.shape]);
    drawOutline(ctx, rect, PLAYER_COLORS[player]);
  }
}

export function drawActivePieces(ctx: DrawContext, state: GameState, layout: Layout): void {
  for (const id of PLAYER_IDS) {
    const piece = state.players[id].piece;
    if (piece !== null) drawPiece(ctx, piece, layout, id);
  }
}
