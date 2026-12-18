import { describe, expect, it } from 'vitest';
import { createBird, flap, updateBird } from './bird';
import { FLAP_VELOCITY, MAX_FALL_VELOCITY } from './constants';

describe('bird physics', () => {
  it('starts at the given height with zero velocity', () => {
    const bird = createBird(300);
    expect(bird).toEqual({ y: 300, velocityY: 0 });
  });

  it('gains an upward impulse on flap regardless of prior velocity', () => {
    const fallingBird = { y: 300, velocityY: 250 };
    const flapped = flap(fallingBird);
    expect(flapped.velocityY).toBe(FLAP_VELOCITY);
    expect(flapped.y).toBe(fallingBird.y);
  });

  it('falls under gravity when no input is given', () => {
    const bird = createBird(300);
    const next = updateBird(bird, 0.1);
    expect(next.velocityY).toBeGreaterThan(0);
    expect(next.y).toBeGreaterThan(bird.y);
  });

  it('clamps fall velocity so the bird never exceeds terminal velocity (edge case)', () => {
    const fastFallingBird = { y: 300, velocityY: MAX_FALL_VELOCITY };
    const next = updateBird(fastFallingBird, 1);
    expect(next.velocityY).toBe(MAX_FALL_VELOCITY);
  });

  it('rises when updated immediately after a flap (edge case)', () => {
    const bird = flap(createBird(300));
    const next = updateBird(bird, 0.01);
    expect(next.y).toBeLessThan(300);
  });
});
