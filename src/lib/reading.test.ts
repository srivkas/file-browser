import { describe, expect, it } from 'vitest';
import { readingMinutes } from './reading';

describe('readingMinutes', () => {
  it('gives 0 for 0 words', () => {
    expect(readingMinutes(0)).toBe(0);
  });

  it('rounds up a partial minute', () => {
    expect(readingMinutes(1)).toBe(1);
    expect(readingMinutes(201)).toBe(2);
  });

  it('gives exact minutes at multiples of 200', () => {
    expect(readingMinutes(200)).toBe(1);
    expect(readingMinutes(400)).toBe(2);
  });
});
