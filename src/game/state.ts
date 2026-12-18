export type GamePhase = 'start' | 'playing' | 'game-over';

export interface GameState {
  phase: GamePhase;
}

export type GameEvent = 'START_INPUT' | 'COLLISION' | 'RETRY_INPUT';

export function createGameState(): GameState {
  return { phase: 'start' };
}

/**
 * Unrecognized events for the current phase are no-ops, e.g. a collision
 * while still on the start screen, or a retry while actively playing.
 */
export function reduceGameState(state: GameState, event: GameEvent): GameState {
  switch (state.phase) {
    case 'start':
      return event === 'START_INPUT' ? { phase: 'playing' } : state;
    case 'playing':
      return event === 'COLLISION' ? { phase: 'game-over' } : state;
    case 'game-over':
      return event === 'RETRY_INPUT' ? { phase: 'playing' } : state;
    default:
      return state;
  }
}
