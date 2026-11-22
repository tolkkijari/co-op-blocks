// Draws one complete frame.

import { BACKGROUND_COLOR } from '../config';
import type { GameState } from '../types';
import type { DrawContext } from './context';
import { drawBoard } from './drawBoard';
import { drawHud } from './drawHud';
import { drawActivePieces } from './drawPiece';
import type { Layout } from './layout';

export function renderGame(ctx: DrawContext, state: GameState, layout: Layout): void {
  ctx.fillStyle = BACKGROUND_COLOR;
  ctx.fillRect(0, 0, layout.width, layout.height);
  drawBoard(ctx, state.board, layout);
  drawActivePieces(ctx, state, layout);
  drawHud(ctx, state, layout);
}
