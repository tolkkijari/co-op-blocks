// Keyboard state: turns key presses and held keys into a list of actions per frame.

import { ARR_MS, DAS_MS, SOFT_DROP_REPEAT_MS } from '../config';
import type { Action, PlayerAction } from '../types';
import { bindingForKey, isHandledKey, isRepeatable, START_KEY } from './keymap';

export interface HeldKey {
  readonly binding: PlayerAction;
  readonly elapsed: number;
  readonly nextRepeatAt: number;
}

export interface KeyboardState {
  readonly held: Readonly<Record<string, HeldKey>>;
  readonly pending: readonly PlayerAction[];
  readonly startRequested: boolean;
}

export interface PolledInput {
  readonly state: KeyboardState;
  readonly actions: PlayerAction[];
  readonly start: boolean;
}

export function createKeyboardState(): KeyboardState {
  return { held: {}, pending: [], startRequested: false };
}

export function repeatDelay(action: Action): number {
  return action === 'softDrop' ? SOFT_DROP_REPEAT_MS : DAS_MS;
}

export function repeatInterval(action: Action): number {
  return action === 'softDrop' ? SOFT_DROP_REPEAT_MS : ARR_MS;
}

/** A new key press: queue its action once and start tracking it if it repeats. */
export function pressKey(state: KeyboardState, code: string): KeyboardState {
  if (code === START_KEY) return { ...state, startRequested: true };
  const binding = bindingForKey(code);
  if (binding === undefined || state.held[code] !== undefined) return state;

  const pending = [...state.pending, binding];
  if (!isRepeatable(binding.action)) return { ...state, pending };
  const heldKey: HeldKey = { binding, elapsed: 0, nextRepeatAt: repeatDelay(binding.action) };
  return { ...state, pending, held: { ...state.held, [code]: heldKey } };
}

export function releaseKey(state: KeyboardState, code: string): KeyboardState {
  if (state.held[code] === undefined) return state;
  const held = { ...state.held };
  delete held[code];
  return { ...state, held };
}

export function releaseAllKeys(state: KeyboardState): KeyboardState {
  return { ...state, held: {} };
}

/** Advances a held key's timer and counts how many repeats became due. */
export function advanceHeldKey(key: HeldKey, dt: number): { key: HeldKey; repeats: number } {
  const elapsed = key.elapsed + dt;
  let nextRepeatAt = key.nextRepeatAt;
  let repeats = 0;
  while (elapsed >= nextRepeatAt) {
    repeats++;
    nextRepeatAt += repeatInterval(key.binding.action);
  }
  return { key: { ...key, elapsed, nextRepeatAt }, repeats };
}

/** Collects everything that happened since the last frame and clears the queue. */
export function pollInput(state: KeyboardState, dt: number): PolledInput {
  const actions = [...state.pending];
  const held: Record<string, HeldKey> = {};
  for (const [code, key] of Object.entries(state.held)) {
    const advanced = advanceHeldKey(key, dt);
    held[code] = advanced.key;
    for (let i = 0; i < advanced.repeats; i++) actions.push(key.binding);
  }
  return { state: { held, pending: [], startRequested: false }, actions, start: state.startRequested };
}

export interface KeyboardStore {
  state: KeyboardState;
}

interface KeyEventLike {
  readonly code: string;
  readonly repeat: boolean;
  preventDefault(): void;
}

export function handleKeyDown(store: KeyboardStore, event: KeyEventLike): void {
  if (!isHandledKey(event.code)) return;
  event.preventDefault();
  if (event.repeat) return; // the browser's own auto-repeat; we do our own
  store.state = pressKey(store.state, event.code);
}

export function handleKeyUp(store: KeyboardStore, event: KeyEventLike): void {
  if (!isHandledKey(event.code)) return;
  event.preventDefault();
  store.state = releaseKey(store.state, event.code);
}

/** Wires browser keyboard events into the store. */
export function attachKeyboard(target: EventTarget, store: KeyboardStore): void {
  target.addEventListener('keydown', (event) => handleKeyDown(store, event as KeyboardEvent));
  target.addEventListener('keyup', (event) => handleKeyUp(store, event as KeyboardEvent));
  target.addEventListener('blur', () => {
    store.state = releaseAllKeys(store.state);
  });
}
