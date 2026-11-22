import { describe, expect, it } from 'vitest';
import { clearRows, findFullRows, isRowFull } from '../../src/core/lines';
import { boardFromRows } from '../helpers/fixtures';

describe('lines', () => {
  it('detects full rows', () => {
    expect(isRowFull(['I', 'O', 'T'])).toBe(true);
    expect(isRowFull(['I', null, 'T'])).toBe(false);
  });

  it('finds all full rows', () => {
    const board = boardFromRows(['...', 'III', '.T.', 'ZZZ']);
    expect(findFullRows(board)).toEqual([1, 3]);
  });

  it('clears rows and drops the rows above', () => {
    const board = boardFromRows(['.J.', 'III', '.T.', 'ZZZ']);
    expect(clearRows(board, [1, 3])).toEqual(boardFromRows(['...', '...', '.J.', '.T.']));
  });

  it('returns the same board when nothing is cleared', () => {
    const board = boardFromRows(['...', '.T.']);
    expect(clearRows(board, [])).toBe(board);
  });
});
