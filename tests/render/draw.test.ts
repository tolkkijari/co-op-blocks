import { describe, expect, it } from 'vitest';
import { PLAYER_COLORS, SHAPE_COLORS } from '../../src/config';
import { drawGrid, drawLockedCells } from '../../src/render/drawBoard';
import { centeringOffset, drawHud, overlayText, statsText } from '../../src/render/drawHud';
import { drawActivePieces, drawPiece } from '../../src/render/drawPiece';
import { computeLayout } from '../../src/render/layout';
import { renderGame } from '../../src/render/renderGame';
import { shapeOffsets } from '../../src/core/shapes';
import { boardFromRows, piece, playingState } from '../helpers/fixtures';
import { FakeContext } from '../helpers/fakeContext';

const layout = computeLayout(4, 3, 10);

describe('drawBoard', () => {
  it('draws one block per locked cell in its shape color', () => {
    const ctx = new FakeContext();
    drawLockedCells(ctx, boardFromRows(['....', '.Z..', 'IIII']), layout);
    const fills = ctx.callsNamed('fillRect');
    expect(fills).toHaveLength(5);
    expect(fills[0].fillStyle).toBe(SHAPE_COLORS.Z);
  });

  it('draws a grid line for every column and row edge', () => {
    const ctx = new FakeContext();
    drawGrid(ctx, layout, 4, 3);
    expect(ctx.callsNamed('moveTo')).toHaveLength(5 + 4);
  });
});

describe('drawPiece', () => {
  it('fills and outlines each cell in the player color', () => {
    const ctx = new FakeContext();
    drawPiece(ctx, piece('T', 0, 0), layout, 1);
    expect(ctx.callsNamed('fillRect')).toHaveLength(4);
    const outlines = ctx.callsNamed('strokeRect');
    expect(outlines).toHaveLength(4);
    expect(outlines[0].strokeStyle).toBe(PLAYER_COLORS[1]);
  });

  it('draws only players that have a piece', () => {
    const ctx = new FakeContext();
    drawActivePieces(ctx, playingState(4, 3, piece('O', 0, 0)), layout);
    expect(ctx.callsNamed('fillRect')).toHaveLength(4);
  });
});

describe('drawHud', () => {
  it('formats score, lines and level', () => {
    const state = { ...playingState(4, 3, null), score: 1200, lines: 12, level: 2 };
    expect(statsText(state)).toBe('Score 1200    Lines 12    Level 2');
  });

  it('centers shapes in the next box', () => {
    expect(centeringOffset(shapeOffsets('O', 0), 4)).toEqual({ x: 1, y: 1 });
    expect(centeringOffset(shapeOffsets('I', 0), 4)).toEqual({ x: 0, y: 0.5 });
  });

  it('shows an overlay only when not playing', () => {
    const playing = playingState(4, 3, null);
    expect(overlayText(playing)).toBeNull();
    expect(overlayText({ ...playing, status: 'over' })?.[0]).toBe('Game Over');
    expect(overlayText({ ...playing, status: 'ready' })?.[1]).toBe('Press Enter to start');
  });

  it('writes the stats and both next labels', () => {
    const ctx = new FakeContext();
    drawHud(ctx, playingState(4, 3, null), layout);
    const texts = ctx.callsNamed('fillText').map((call) => call.args[0]);
    expect(texts).toContain('Score 0    Lines 0    Level 1');
    expect(texts).toContain('Left player next');
    expect(texts).toContain('Right player next');
  });

  it('shows the controls on the start screen but not while playing', () => {
    const playing = playingState(4, 3, null);
    const ready = new FakeContext();
    drawHud(ready, { ...playing, status: 'ready' }, layout);
    const readyTexts = ready.callsNamed('fillText').map((call) => call.args[0]);
    expect(readyTexts).toContain('Q   hard drop');
    expect(readyTexts).toContain('U   hard drop');

    const during = new FakeContext();
    drawHud(during, playing, layout);
    expect(during.callsNamed('fillText').map((call) => call.args[0])).not.toContain('Q   hard drop');
  });
});

describe('renderGame', () => {
  it('starts by clearing the whole canvas', () => {
    const ctx = new FakeContext();
    renderGame(ctx, playingState(4, 3, null), layout);
    expect(ctx.calls[0]).toMatchObject({ name: 'fillRect', args: [0, 0, layout.width, layout.height] });
  });
});
