// Entry point: sets up the canvas and keyboard and runs the game loop.

import { BOARD_COLS, BOARD_ROWS, MAX_FRAME_MS } from './config';
import { startGame } from './game/spawn';
import { createGame } from './game/state';
import { update } from './game/update';
import { attachKeyboard, createKeyboardState, pollInput, type KeyboardStore } from './input/keyboard';
import { computeLayout, type Layout } from './render/layout';
import { renderGame } from './render/renderGame';
import type { GameState } from './types';

interface App {
  readonly ctx: CanvasRenderingContext2D;
  readonly layout: Layout;
  readonly keyboard: KeyboardStore;
  game: GameState;
  lastTime: number | null;
}

function setupCanvas(layout: Layout): CanvasRenderingContext2D {
  const canvas = document.getElementById('game');
  if (!(canvas instanceof HTMLCanvasElement)) throw new Error('Canvas element #game not found');
  canvas.width = layout.width;
  canvas.height = layout.height;
  const ctx = canvas.getContext('2d');
  if (ctx === null) throw new Error('2D canvas context is not available');
  return ctx;
}

function newGame(): GameState {
  return createGame(Math.random, BOARD_COLS, BOARD_ROWS);
}

function step(app: App, dt: number): void {
  const input = pollInput(app.keyboard.state, dt);
  app.keyboard.state = input.state;
  if (input.start && app.game.status !== 'playing') app.game = startGame(newGame());
  app.game = update(app.game, dt, input.actions);
}

function frame(app: App, time: number): void {
  const dt = app.lastTime === null ? 0 : Math.min(time - app.lastTime, MAX_FRAME_MS);
  app.lastTime = time;
  step(app, dt);
  renderGame(app.ctx, app.game, app.layout);
  requestAnimationFrame((next) => frame(app, next));
}

function main(): void {
  const layout = computeLayout(BOARD_COLS, BOARD_ROWS);
  const keyboard: KeyboardStore = { state: createKeyboardState() };
  attachKeyboard(window, keyboard);
  const app: App = { ctx: setupCanvas(layout), layout, keyboard, game: newGame(), lastTime: null };
  requestAnimationFrame((time) => frame(app, time));
}

main();
