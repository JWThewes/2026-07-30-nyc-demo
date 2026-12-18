import { describe, expect, it } from 'vitest';
import { createGameState, reduceGameState } from './state';

describe('game state machine', () => {
  it('starts on the start screen', () => {
    expect(createGameState()).toEqual({ phase: 'start' });
  });

  it('moves from start to playing on start input', () => {
    const state = reduceGameState(createGameState(), 'START_INPUT');
    expect(state.phase).toBe('playing');
  });

  it('moves from playing to game-over on collision', () => {
    const playing = reduceGameState(createGameState(), 'START_INPUT');
    const gameOver = reduceGameState(playing, 'COLLISION');
    expect(gameOver.phase).toBe('game-over');
  });

  it('moves from game-over back to playing on retry input', () => {
    const playing = reduceGameState(createGameState(), 'START_INPUT');
    const gameOver = reduceGameState(playing, 'COLLISION');
    const retried = reduceGameState(gameOver, 'RETRY_INPUT');
    expect(retried.phase).toBe('playing');
  });

  it('ignores a collision event while still on the start screen (edge case)', () => {
    const state = reduceGameState(createGameState(), 'COLLISION');
    expect(state.phase).toBe('start');
  });

  it('ignores a retry event while actively playing (edge case)', () => {
    const playing = reduceGameState(createGameState(), 'START_INPUT');
    const unchanged = reduceGameState(playing, 'RETRY_INPUT');
    expect(unchanged.phase).toBe('playing');
  });
});
