import { describe, expect, it } from 'vitest';
import {
  createObstacle,
  markPassedObstacles,
  moveObstacles,
  nextObstacleKind,
  removeOffscreenObstacles,
} from './obstacles';

describe('obstacle kind alternation', () => {
  it('spawns a building as the very first obstacle', () => {
    expect(nextObstacleKind(null)).toBe('building');
  });

  it('alternates between buildings and trestles on every subsequent spawn', () => {
    expect(nextObstacleKind('building')).toBe('trestle');
    expect(nextObstacleKind('trestle')).toBe('building');
  });
});

describe('createObstacle', () => {
  it('places the gap within the playable area using the injected random source', () => {
    const obstacle = createObstacle(1, 500, 'building', 180, () => 0.5);
    expect(obstacle).toMatchObject({ id: 1, kind: 'building', x: 500, gapHeight: 180, passed: false });
    expect(obstacle.gapTop).toBeGreaterThan(0);
  });

  it('stays within bounds at the extremes of the random source (edge case)', () => {
    const atMin = createObstacle(2, 500, 'trestle', 180, () => 0);
    const atMax = createObstacle(3, 500, 'trestle', 180, () => 1);
    expect(atMin.gapTop).toBeGreaterThanOrEqual(0);
    expect(atMax.gapTop).toBeGreaterThan(atMin.gapTop);
  });
});

describe('moveObstacles / removeOffscreenObstacles', () => {
  it('shifts every obstacle left by the scroll distance', () => {
    const obstacles = [createObstacle(1, 300, 'building', 180, () => 0.5)];
    const moved = moveObstacles(obstacles, 50);
    expect(moved[0].x).toBe(250);
  });

  it('drops obstacles that have fully scrolled off the left edge (edge case)', () => {
    const obstacles = [
      createObstacle(1, -100, 'building', 180, () => 0.5),
      createObstacle(2, 50, 'trestle', 180, () => 0.5),
    ];
    const remaining = removeOffscreenObstacles(obstacles);
    expect(remaining.map((o) => o.id)).toEqual([2]);
  });
});

describe('markPassedObstacles', () => {
  it('marks an obstacle passed once it scrolls behind the bird', () => {
    const obstacles = [createObstacle(1, 50, 'building', 180, () => 0.5)];
    const { obstacles: updated, newlyPassedCount } = markPassedObstacles(obstacles, 140);
    expect(updated[0].passed).toBe(true);
    expect(newlyPassedCount).toBe(1);
  });

  it('does not re-count an obstacle that was already marked passed (edge case)', () => {
    const obstacles = [{ id: 1, kind: 'building' as const, x: 10, gapTop: 100, gapHeight: 180, passed: true }];
    const { newlyPassedCount } = markPassedObstacles(obstacles, 140);
    expect(newlyPassedCount).toBe(0);
  });
});
