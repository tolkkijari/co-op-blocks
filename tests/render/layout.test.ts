import { describe, expect, it } from 'vitest';
import { cellRect, computeLayout, HUD_CELLS, SIDE_PANEL_CELLS } from '../../src/render/layout';

describe('layout', () => {
  const layout = computeLayout(16, 22, 10);

  it('places the board between two side panels below the HUD', () => {
    expect(layout.board).toEqual({ x: SIDE_PANEL_CELLS * 10, y: HUD_CELLS * 10, width: 160, height: 220 });
    expect(layout.width).toBe(160 + 2 * SIDE_PANEL_CELLS * 10);
  });

  it('puts next boxes on both sides of the board', () => {
    const [left, right] = layout.nextBoxes;
    expect(left.x + left.width).toBeLessThanOrEqual(layout.board.x);
    expect(right.x).toBeGreaterThanOrEqual(layout.board.x + layout.board.width);
  });

  it('converts board cells to pixels', () => {
    expect(cellRect(layout, 2, 3)).toEqual({ x: 60 + 20, y: 20 + 30, width: 10, height: 10 });
  });

  it('follows the board size', () => {
    expect(computeLayout(20, 24, 10).board.width).toBe(200);
  });
});
