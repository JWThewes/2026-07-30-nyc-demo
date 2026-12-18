import { describe, expect, it } from 'vitest';
import { createScore, incrementScore, resetCurrentScore } from './score';

describe('score tracking', () => {
  it('starts at zero for both current and best', () => {
    expect(createScore()).toEqual({ current: 0, best: 0 });
  });

  it('increments the current score and raises the best score to match', () => {
    const score = incrementScore(createScore());
    expect(score).toEqual({ current: 1, best: 1 });
  });

  it('keeps the best score when the current score resets for a retry', () => {
    const afterTwoPoints = incrementScore(incrementScore(createScore()));
    const resetForRetry = resetCurrentScore(afterTwoPoints);
    expect(resetForRetry).toEqual({ current: 0, best: 2 });
  });

  it('does not lower the best score when a later run scores less (edge case)', () => {
    const bestOfThree = incrementScore(incrementScore(incrementScore(createScore())));
    const retried = resetCurrentScore(bestOfThree);
    const scoredOneOnRetry = incrementScore(retried);
    expect(scoredOneOnRetry).toEqual({ current: 1, best: 3 });
  });
});
