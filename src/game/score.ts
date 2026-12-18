export interface ScoreState {
  current: number;
  best: number;
}

export function createScore(): ScoreState {
  return { current: 0, best: 0 };
}

export function incrementScore(score: ScoreState, amount = 1): ScoreState {
  const current = score.current + amount;
  return { current, best: Math.max(score.best, current) };
}

/** Best score is retained for the browser session; only the current run resets. */
export function resetCurrentScore(score: ScoreState): ScoreState {
  return { current: 0, best: score.best };
}
