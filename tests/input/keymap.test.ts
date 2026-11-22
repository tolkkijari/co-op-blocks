import { describe, expect, it } from 'vitest';
import { bindingForKey, isHandledKey, isRepeatable } from '../../src/input/keymap';

describe('keymap', () => {
  it('maps WASD + Q to the left player', () => {
    expect(bindingForKey('KeyA')).toEqual({ player: 0, action: 'left' });
    expect(bindingForKey('KeyD')).toEqual({ player: 0, action: 'right' });
    expect(bindingForKey('KeyW')).toEqual({ player: 0, action: 'rotate' });
    expect(bindingForKey('KeyS')).toEqual({ player: 0, action: 'softDrop' });
    expect(bindingForKey('KeyQ')).toEqual({ player: 0, action: 'hardDrop' });
  });

  it('maps IJKL + U to the right player', () => {
    expect(bindingForKey('KeyJ')).toEqual({ player: 1, action: 'left' });
    expect(bindingForKey('KeyL')).toEqual({ player: 1, action: 'right' });
    expect(bindingForKey('KeyI')).toEqual({ player: 1, action: 'rotate' });
    expect(bindingForKey('KeyK')).toEqual({ player: 1, action: 'softDrop' });
    expect(bindingForKey('KeyU')).toEqual({ player: 1, action: 'hardDrop' });
  });

  it('ignores unbound keys but handles Enter', () => {
    expect(bindingForKey('KeyZ')).toBeUndefined();
    expect(isHandledKey('KeyZ')).toBe(false);
    expect(isHandledKey('Enter')).toBe(true);
  });

  it('repeats only moves and soft drop', () => {
    expect(isRepeatable('left')).toBe(true);
    expect(isRepeatable('softDrop')).toBe(true);
    expect(isRepeatable('rotate')).toBe(false);
    expect(isRepeatable('hardDrop')).toBe(false);
  });
});
