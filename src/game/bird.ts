import { FLAP_VELOCITY, GRAVITY, MAX_FALL_VELOCITY } from './constants';

export interface BirdState {
  y: number;
  velocityY: number;
}

export function createBird(initialY: number): BirdState {
  return { y: initialY, velocityY: 0 };
}

export function flap(bird: BirdState): BirdState {
  return { ...bird, velocityY: FLAP_VELOCITY };
}

export function updateBird(bird: BirdState, deltaSeconds: number): BirdState {
  const nextVelocity = Math.min(bird.velocityY + GRAVITY * deltaSeconds, MAX_FALL_VELOCITY);
  const nextY = bird.y + nextVelocity * deltaSeconds;
  return { y: nextY, velocityY: nextVelocity };
}
