import { BIRD_RADIUS, BIRD_X, CANVAS_HEIGHT, GROUND_HEIGHT, OBSTACLE_WIDTH } from './constants';
import type { Obstacle } from './obstacles';
import type { BirdState } from './bird';

export function isCollidingWithObstacle(bird: BirdState, obstacle: Obstacle): boolean {
  const birdLeft = BIRD_X - BIRD_RADIUS;
  const birdRight = BIRD_X + BIRD_RADIUS;
  const obstacleLeft = obstacle.x;
  const obstacleRight = obstacle.x + OBSTACLE_WIDTH;

  const horizontallyOverlapping = birdRight > obstacleLeft && birdLeft < obstacleRight;
  if (!horizontallyOverlapping) {
    return false;
  }

  const birdTop = bird.y - BIRD_RADIUS;
  const birdBottom = bird.y + BIRD_RADIUS;
  const gapBottom = obstacle.gapTop + obstacle.gapHeight;

  return birdTop < obstacle.gapTop || birdBottom > gapBottom;
}

export function isCollidingWithGround(bird: BirdState): boolean {
  return bird.y + BIRD_RADIUS >= CANVAS_HEIGHT - GROUND_HEIGHT;
}

export function isCollidingWithCeiling(bird: BirdState): boolean {
  return bird.y - BIRD_RADIUS <= 0;
}

export function hasCollided(bird: BirdState, obstacles: Obstacle[]): boolean {
  if (isCollidingWithGround(bird) || isCollidingWithCeiling(bird)) {
    return true;
  }
  return obstacles.some((obstacle) => isCollidingWithObstacle(bird, obstacle));
}
