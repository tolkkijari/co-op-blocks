// Which physical key does what. Uses KeyboardEvent.code, so it ignores keyboard layout.

import type { Action, PlayerAction } from '../types';

export const START_KEY = 'Enter';

export const KEY_BINDINGS: Readonly<Record<string, PlayerAction>> = {
  KeyA: { player: 0, action: 'left' },
  KeyD: { player: 0, action: 'right' },
  KeyW: { player: 0, action: 'rotate' },
  KeyS: { player: 0, action: 'softDrop' },
  KeyQ: { player: 0, action: 'hardDrop' },
  KeyJ: { player: 1, action: 'left' },
  KeyL: { player: 1, action: 'right' },
  KeyI: { player: 1, action: 'rotate' },
  KeyK: { player: 1, action: 'softDrop' },
  KeyU: { player: 1, action: 'hardDrop' },
};

export function bindingForKey(code: string): PlayerAction | undefined {
  return KEY_BINDINGS[code];
}

export function isHandledKey(code: string): boolean {
  return code === START_KEY || bindingForKey(code) !== undefined;
}

/** Actions that repeat while their key is held down. */
export function isRepeatable(action: Action): boolean {
  return action === 'left' || action === 'right' || action === 'softDrop';
}
