// Tetromino definitions and their four rotation states.

import type { Point, ShapeId } from '../types';

type Matrix = readonly (readonly boolean[])[];

/** Spawn orientation of each shape, drawn inside its square bounding box. */
const SHAPE_PATTERNS: Readonly<Record<ShapeId, readonly string[]>> = {
  I: ['....', '####', '....', '....'],
  O: ['##', '##'],
  T: ['.#.', '###', '...'],
  S: ['.##', '##.', '...'],
  Z: ['##.', '.##', '...'],
  J: ['#..', '###', '...'],
  L: ['..#', '###', '...'],
};

export const SHAPE_IDS: readonly ShapeId[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

export function parsePattern(rows: readonly string[]): Matrix {
  return rows.map((row) => [...row].map((char) => char === '#'));
}

/** Rotates a square matrix 90° clockwise. */
export function rotateMatrixClockwise(matrix: Matrix): Matrix {
  const size = matrix.length;
  return matrix.map((_, y) => matrix.map((__, x) => matrix[size - 1 - x][y]));
}

export function matrixToOffsets(matrix: Matrix): Point[] {
  const offsets: Point[] = [];
  matrix.forEach((row, y) =>
    row.forEach((filled, x) => {
      if (filled) offsets.push({ x, y });
    }),
  );
  return offsets;
}

function buildRotations(pattern: readonly string[]): Point[][] {
  const rotations: Point[][] = [];
  let matrix = parsePattern(pattern);
  for (let i = 0; i < 4; i++) {
    rotations.push(matrixToOffsets(matrix));
    matrix = rotateMatrixClockwise(matrix);
  }
  return rotations;
}

const SHAPE_ROTATIONS: Readonly<Record<ShapeId, Point[][]>> = {
  I: buildRotations(SHAPE_PATTERNS.I),
  O: buildRotations(SHAPE_PATTERNS.O),
  T: buildRotations(SHAPE_PATTERNS.T),
  S: buildRotations(SHAPE_PATTERNS.S),
  Z: buildRotations(SHAPE_PATTERNS.Z),
  J: buildRotations(SHAPE_PATTERNS.J),
  L: buildRotations(SHAPE_PATTERNS.L),
};

/** Normalises any integer rotation to 0..3. */
export function normalizeRotation(rotation: number): number {
  return ((rotation % 4) + 4) % 4;
}

/** Cell offsets of a shape in the given rotation, relative to its box corner. */
export function shapeOffsets(shape: ShapeId, rotation: number): readonly Point[] {
  return SHAPE_ROTATIONS[shape][normalizeRotation(rotation)];
}

/** Width (and height) of the shape's square bounding box. */
export function shapeSize(shape: ShapeId): number {
  return SHAPE_PATTERNS[shape].length;
}
