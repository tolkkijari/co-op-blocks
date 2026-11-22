// Central tuning knobs. Change values here and rebuild to try them out.

import type { ShapeId } from './types';

// Board size in cells.
export const BOARD_COLS = 16;
export const BOARD_ROWS = 22;

// Rendering.
export const CELL_SIZE = 28;
export const PIECE_OUTLINE_WIDTH = 3;

// Gravity: interval = max(GRAVITY_MIN_MS, GRAVITY_BASE_MS * GRAVITY_FACTOR^(level - 1)).
export const GRAVITY_BASE_MS = 800;
export const GRAVITY_FACTOR = 0.85;
export const GRAVITY_MIN_MS = 60;

// Locking: how long a piece may rest on the board before it locks,
// and how many times moving it can restart that timer.
export const LOCK_DELAY_MS = 500;
export const MAX_LOCK_RESETS = 15;

// Key repeat while a key is held down.
export const DAS_MS = 150; // delay before sideways repeat starts
export const ARR_MS = 50; // sideways repeat interval
export const SOFT_DROP_REPEAT_MS = 50; // soft drop delay and interval

// Longest frame step the game loop simulates (avoids huge jumps after tab switches).
export const MAX_FRAME_MS = 100;

// Scoring and levels.
export const LINES_PER_LEVEL = 10;
export const LINE_CLEAR_POINTS: readonly number[] = [0, 100, 300, 500, 800];
export const SOFT_DROP_POINTS = 1;
export const HARD_DROP_POINTS_PER_ROW = 2;

// Colors.
export const SHAPE_COLORS: Readonly<Record<ShapeId, string>> = {
  I: '#4dd0e1',
  O: '#ffd54f',
  T: '#ba68c8',
  S: '#81c784',
  Z: '#e57373',
  J: '#7986cb',
  L: '#ffb74d',
};
export const PLAYER_COLORS: readonly [string, string] = ['#2979ff', '#ff6d00'];
export const PLAYER_NAMES: readonly [string, string] = ['Left player', 'Right player'];
export const BACKGROUND_COLOR = '#101018';
export const BOARD_COLOR = '#181824';
export const GRID_COLOR = '#262636';
export const TEXT_COLOR = '#eeeeee';
export const OVERLAY_COLOR = 'rgba(0, 0, 0, 0.65)';
export const FONT_FAMILY = 'system-ui, sans-serif';
