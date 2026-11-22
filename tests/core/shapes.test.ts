import { describe, expect, it } from 'vitest';
import {
  normalizeRotation,
  parsePattern,
  rotateMatrixClockwise,
  SHAPE_IDS,
  shapeOffsets,
  shapeSize,
} from '../../src/core/shapes';

describe('shapes', () => {
  it('every shape has four cells in every rotation', () => {
    for (const shape of SHAPE_IDS) {
      for (let rotation = 0; rotation < 4; rotation++) {
        expect(shapeOffsets(shape, rotation)).toHaveLength(4);
      }
    }
  });

  it('rotating a matrix four times returns the original', () => {
    const original = parsePattern(['.#.', '###', '...']);
    let matrix = original;
    for (let i = 0; i < 4; i++) matrix = rotateMatrixClockwise(matrix);
    expect(matrix).toEqual(original);
  });

  it('rotates T clockwise to point right', () => {
    expect(shapeOffsets('T', 1)).toEqual([
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 1, y: 2 },
    ]);
  });

  it('O looks the same in every rotation', () => {
    expect(shapeOffsets('O', 1)).toEqual(shapeOffsets('O', 0));
    expect(shapeOffsets('O', 3)).toEqual(shapeOffsets('O', 0));
  });

  it('normalizes rotations into 0..3', () => {
    expect(normalizeRotation(4)).toBe(0);
    expect(normalizeRotation(-1)).toBe(3);
    expect(normalizeRotation(6)).toBe(2);
  });

  it('reports bounding box sizes', () => {
    expect(shapeSize('I')).toBe(4);
    expect(shapeSize('O')).toBe(2);
    expect(shapeSize('T')).toBe(3);
  });
});
