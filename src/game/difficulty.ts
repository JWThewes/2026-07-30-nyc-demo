import {
  GAP_SHRINK_PER_POINT,
  INITIAL_GAP_HEIGHT,
  INITIAL_SCROLL_SPEED,
  MAX_SCROLL_SPEED,
  MIN_GAP_HEIGHT,
  SPEED_GAIN_PER_POINT,
} from './constants';

export interface DifficultySettings {
  gapHeight: number;
  scrollSpeed: number;
}

/**
 * Both the obstacle gap and the scroll speed scale together with score,
 * per the round-2 answer in requirements-analysis-questions.
 */
export function computeDifficulty(score: number): DifficultySettings {
  const gapHeight = Math.max(MIN_GAP_HEIGHT, INITIAL_GAP_HEIGHT - score * GAP_SHRINK_PER_POINT);
  const scrollSpeed = Math.min(MAX_SCROLL_SPEED, INITIAL_SCROLL_SPEED + score * SPEED_GAIN_PER_POINT);
  return { gapHeight, scrollSpeed };
}
