// In-game controls help, built from the key bindings so it never goes out of date.

import { KEY_BINDINGS } from '../input/keymap';
import type { Action, PlayerId } from '../types';

const ACTION_ORDER: readonly Action[] = ['left', 'right', 'rotate', 'softDrop', 'hardDrop'];

const ACTION_LABELS: Readonly<Record<Action, string>> = {
  left: 'move left',
  right: 'move right',
  rotate: 'rotate',
  softDrop: 'soft drop',
  hardDrop: 'hard drop',
};

/** "KeyA" → "A"; other codes are shown as they are. */
export function keyLabel(code: string): string {
  return code.startsWith('Key') ? code.slice(3) : code;
}

export function keysFor(player: PlayerId, action: Action): string[] {
  return Object.entries(KEY_BINDINGS)
    .filter(([, binding]) => binding.player === player && binding.action === action)
    .map(([code]) => keyLabel(code));
}

/** One line per action, e.g. "A   move left". */
export function controlLines(player: PlayerId): string[] {
  return ACTION_ORDER.map((action) => `${keysFor(player, action).join(' / ')}   ${ACTION_LABELS[action]}`);
}
