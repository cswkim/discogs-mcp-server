import { describe, expect, it } from 'vitest';
import { parsePositiveInt } from '../src/config.js';

describe('parsePositiveInt', () => {
  it('returns the parsed value for a positive integer', () => {
    expect(parsePositiveInt('5000', 30000)).toBe(5000);
  });

  it('returns the fallback when the value is unset or empty', () => {
    expect(parsePositiveInt(undefined, 30000)).toBe(30000);
    expect(parsePositiveInt('', 30000)).toBe(30000);
  });

  it('returns the fallback for values that are not positive integers', () => {
    for (const value of ['abc', '0', '-5', '1.5', 'NaN', 'Infinity']) {
      expect(parsePositiveInt(value, 30000)).toBe(30000);
    }
  });
});
