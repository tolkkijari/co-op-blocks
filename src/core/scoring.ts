// Score, level and falling speed rules.

import {
  GRAVITY_BASE_MS,
  GRAVITY_FACTOR,
  GRAVITY_MIN_MS,
  LINE_CLEAR_POINTS,
  LINES_PER_LEVEL,
} from '../config';

export function pointsForLines(clearedLines: number, level: number): number {
  const index = Math.min(clearedLines, LINE_CLEAR_POINTS.length - 1);
  return LINE_CLEAR_POINTS[index] * level;
}

export function levelForLines(totalLines: number): number {
  return Math.floor(totalLines / LINES_PER_LEVEL) + 1;
}

/** Milliseconds between automatic one-row drops at the given level. */
export function gravityInterval(level: number): number {
  return Math.max(GRAVITY_MIN_MS, GRAVITY_BASE_MS * GRAVITY_FACTOR ** (level - 1));
}
