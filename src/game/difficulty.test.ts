import { describe, expect, it } from 'vitest';
import { computeDifficulty } from './difficulty';
import { INITIAL_GAP_HEIGHT, INITIAL_SCROLL_SPEED, MAX_SCROLL_SPEED, MIN_GAP_HEIGHT } from './constants';

describe('difficulty scaling', () => {
  it('starts at the initial gap height and scroll speed when score is zero', () => {
    const settings = computeDifficulty(0);
    expect(settings.gapHeight).toBe(INITIAL_GAP_HEIGHT);
    expect(settings.scrollSpeed).toBe(INITIAL_SCROLL_SPEED);
  });

  it('narrows the gap and increases speed together as score rises', () => {
    const early = computeDifficulty(2);
    const later = computeDifficulty(10);
    expect(later.gapHeight).toBeLessThan(early.gapHeight);
    expect(later.scrollSpeed).toBeGreaterThan(early.scrollSpeed);
  });

  it('never narrows the gap below the configured minimum (edge case)', () => {
    const settings = computeDifficulty(10_000);
    expect(settings.gapHeight).toBe(MIN_GAP_HEIGHT);
  });

  it('never exceeds the configured maximum scroll speed (edge case)', () => {
    const settings = computeDifficulty(10_000);
    expect(settings.scrollSpeed).toBe(MAX_SCROLL_SPEED);
  });
});
