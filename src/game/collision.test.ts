import { describe, expect, it } from 'vitest';
import { hasCollided, isCollidingWithCeiling, isCollidingWithGround, isCollidingWithObstacle } from './collision';
import { BIRD_X } from './constants';
import type { Obstacle } from './obstacles';

const buildingObstacle: Obstacle = { id: 1, kind: 'building', x: BIRD_X - 10, gapTop: 250, gapHeight: 180, passed: false };

describe('obstacle collision', () => {
  it('registers no collision when the bird is within the gap', () => {
    expect(isCollidingWithObstacle({ y: 300, velocityY: 0 }, buildingObstacle)).toBe(false);
  });

  it('registers a collision when the bird is above the gap', () => {
    expect(isCollidingWithObstacle({ y: 100, velocityY: 0 }, buildingObstacle)).toBe(true);
  });

  it('registers no collision when the bird has not reached the obstacle horizontally (edge case)', () => {
    const farObstacle: Obstacle = { ...buildingObstacle, x: 400 };
    expect(isCollidingWithObstacle({ y: 100, velocityY: 0 }, farObstacle)).toBe(false);
  });
});

describe('boundary collision', () => {
  it('registers a collision at the ground', () => {
    expect(isCollidingWithGround({ y: 10_000, velocityY: 0 })).toBe(true);
  });

  it('registers a collision at the ceiling (edge case)', () => {
    expect(isCollidingWithCeiling({ y: -50, velocityY: 0 })).toBe(true);
  });

  it('registers no boundary collision mid-air', () => {
    expect(isCollidingWithGround({ y: 300, velocityY: 0 })).toBe(false);
    expect(isCollidingWithCeiling({ y: 300, velocityY: 0 })).toBe(false);
  });
});

describe('hasCollided', () => {
  it('combines ground, ceiling, and obstacle checks', () => {
    expect(hasCollided({ y: 300, velocityY: 0 }, [buildingObstacle])).toBe(false);
    expect(hasCollided({ y: 100, velocityY: 0 }, [buildingObstacle])).toBe(true);
  });
});
