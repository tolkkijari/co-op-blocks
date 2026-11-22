import { describe, expect, it, vi } from 'vitest';
import { ARR_MS, DAS_MS } from '../../src/config';
import {
  attachKeyboard,
  createKeyboardState,
  handleKeyDown,
  pollInput,
  pressKey,
  releaseKey,
  type KeyboardStore,
} from '../../src/input/keyboard';

const LEFT_P0 = { player: 0, action: 'left' };

describe('keyboard state', () => {
  it('queues a pressed key once and clears it after polling', () => {
    const pressed = pressKey(createKeyboardState(), 'KeyA');
    const first = pollInput(pressed, 0);
    expect(first.actions).toEqual([LEFT_P0]);
    expect(pollInput(first.state, 0).actions).toEqual([]);
  });

  it('repeats a held move after the delay, then at the repeat rate', () => {
    let state = pollInput(pressKey(createKeyboardState(), 'KeyA'), 0).state;
    const beforeDelay = pollInput(state, DAS_MS - 1);
    expect(beforeDelay.actions).toEqual([]);
    state = beforeDelay.state;

    const atDelay = pollInput(state, 1);
    expect(atDelay.actions).toEqual([LEFT_P0]);

    const nextRepeat = pollInput(atDelay.state, ARR_MS);
    expect(nextRepeat.actions).toEqual([LEFT_P0]);
  });

  it('stops repeating after release', () => {
    const held = pollInput(pressKey(createKeyboardState(), 'KeyA'), 0).state;
    const released = releaseKey(held, 'KeyA');
    expect(pollInput(released, DAS_MS * 3).actions).toEqual([]);
  });

  it('does not repeat rotation', () => {
    const state = pollInput(pressKey(createKeyboardState(), 'KeyW'), 0).state;
    expect(pollInput(state, 1000).actions).toEqual([]);
  });

  it('reports the start key once', () => {
    const pressed = pressKey(createKeyboardState(), 'Enter');
    const polled = pollInput(pressed, 0);
    expect(polled.start).toBe(true);
    expect(pollInput(polled.state, 0).start).toBe(false);
  });
});

describe('keyboard events', () => {
  function keyEvent(code: string, repeat = false) {
    return { code, repeat, preventDefault: vi.fn() };
  }

  it('prevents default for game keys and ignores browser auto-repeat', () => {
    const store: KeyboardStore = { state: createKeyboardState() };
    const event = keyEvent('KeyQ', true);
    handleKeyDown(store, event);
    expect(event.preventDefault).toHaveBeenCalled();
    expect(store.state.pending).toEqual([]);
  });

  it('leaves other keys alone', () => {
    const store: KeyboardStore = { state: createKeyboardState() };
    const event = keyEvent('F5');
    handleKeyDown(store, event);
    expect(event.preventDefault).not.toHaveBeenCalled();
  });

  it('attaches listeners to the target', () => {
    const listeners: Record<string, (event: unknown) => void> = {};
    const target = { addEventListener: (type: string, fn: (event: unknown) => void) => (listeners[type] = fn) };
    const store: KeyboardStore = { state: createKeyboardState() };
    attachKeyboard(target as unknown as EventTarget, store);

    listeners.keydown(keyEvent('KeyJ'));
    expect(store.state.pending).toEqual([{ player: 1, action: 'left' }]);
    listeners.blur({});
    expect(store.state.held).toEqual({});
  });
});
