import { describe, expect, it } from 'vitest';
import { controlLines, keyLabel, keysFor } from '../../src/render/helpText';

describe('help text', () => {
  it('turns key codes into readable labels', () => {
    expect(keyLabel('KeyA')).toBe('A');
    expect(keyLabel('Enter')).toBe('Enter');
  });

  it('finds the keys bound to an action', () => {
    expect(keysFor(0, 'hardDrop')).toEqual(['Q']);
    expect(keysFor(1, 'rotate')).toEqual(['I']);
  });

  it('lists the left player controls', () => {
    expect(controlLines(0)).toEqual([
      'A   move left',
      'D   move right',
      'W   rotate',
      'S   soft drop',
      'Q   hard drop',
    ]);
  });

  it('lists the right player controls', () => {
    expect(controlLines(1)).toEqual([
      'J   move left',
      'L   move right',
      'I   rotate',
      'K   soft drop',
      'U   hard drop',
    ]);
  });
});
