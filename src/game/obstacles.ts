import { CANVAS_HEIGHT, GROUND_HEIGHT, OBSTACLE_WIDTH } from './constants';

export type ObstacleKind = 'building' | 'trestle';

export interface Obstacle {
  id: number;
  kind: ObstacleKind;
  x: number;
  gapTop: number;
  gapHeight: number;
  passed: boolean;
}

/** Injected so obstacle placement stays deterministic and testable. */
export type RandomSource = () => number;

const MIN_GAP_MARGIN = 40;

export function createObstacle(
  id: number,
  x: number,
  kind: ObstacleKind,
  gapHeight: number,
  random: RandomSource = Math.random,
): Obstacle {
  const playableHeight = CANVAS_HEIGHT - GROUND_HEIGHT;
  const maxGapTop = playableHeight - gapHeight - MIN_GAP_MARGIN;
  const minGapTop = MIN_GAP_MARGIN;
  const gapTop = minGapTop + random() * Math.max(0, maxGapTop - minGapTop);
  return { id, kind, x, gapTop, gapHeight, passed: false };
}

/** Buildings and subway trestles alternate so both obstacle types appear every session. */
export function nextObstacleKind(previousKind: ObstacleKind | null): ObstacleKind {
  if (previousKind === null) {
    return 'building';
  }
  return previousKind === 'building' ? 'trestle' : 'building';
}

export function moveObstacles(obstacles: Obstacle[], deltaX: number): Obstacle[] {
  return obstacles.map((obstacle) => ({ ...obstacle, x: obstacle.x - deltaX }));
}

export function removeOffscreenObstacles(obstacles: Obstacle[]): Obstacle[] {
  return obstacles.filter((obstacle) => obstacle.x + OBSTACLE_WIDTH > 0);
}

export function markPassedObstacles(obstacles: Obstacle[], birdX: number): {
  obstacles: Obstacle[];
  newlyPassedCount: number;
} {
  let newlyPassedCount = 0;
  const updated = obstacles.map((obstacle) => {
    if (!obstacle.passed && obstacle.x + OBSTACLE_WIDTH < birdX) {
      newlyPassedCount += 1;
      return { ...obstacle, passed: true };
    }
    return obstacle;
  });
  return { obstacles: updated, newlyPassedCount };
}
