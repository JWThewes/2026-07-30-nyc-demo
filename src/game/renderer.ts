import { BIRD_RADIUS, BIRD_X, CANVAS_HEIGHT, CANVAS_WIDTH, GROUND_HEIGHT, OBSTACLE_WIDTH } from './constants';
import type { BirdState } from './bird';
import type { Obstacle } from './obstacles';

const SKY_COLOR = '#f5c66b';
const SKYLINE_COLOR = '#5b4a7a';
const PARK_COLOR = '#5f9469';
const GROUND_COLOR = '#3d3550';
const BUILDING_COLOR = '#caa24a';
const TRESTLE_COLOR = '#9c4f3d';
const BIRD_COLOR = '#f4f1e6';
const BIRD_BEAK_COLOR = '#e08a2c';

/** Paper-cutout silhouettes; proportioned for recognizability, not realism. */
function drawSkylineSilhouette(ctx: CanvasRenderingContext2D): void {
  ctx.fillStyle = SKYLINE_COLOR;

  // Empire State Building — stepped tower with a spire.
  ctx.beginPath();
  ctx.moveTo(40, 420);
  ctx.lineTo(40, 260);
  ctx.lineTo(60, 260);
  ctx.lineTo(60, 220);
  ctx.lineTo(75, 220);
  ctx.lineTo(75, 180);
  ctx.lineTo(82, 140);
  ctx.lineTo(89, 180);
  ctx.lineTo(89, 220);
  ctx.lineTo(104, 220);
  ctx.lineTo(104, 260);
  ctx.lineTo(124, 260);
  ctx.lineTo(124, 420);
  ctx.closePath();
  ctx.fill();

  // One World Trade Center — tapered spire silhouette.
  ctx.beginPath();
  ctx.moveTo(170, 420);
  ctx.lineTo(180, 160);
  ctx.lineTo(195, 110);
  ctx.lineTo(210, 160);
  ctx.lineTo(220, 420);
  ctx.closePath();
  ctx.fill();

  // Chrysler Building — crown with triangular setbacks.
  ctx.beginPath();
  ctx.moveTo(300, 420);
  ctx.lineTo(300, 260);
  ctx.lineTo(312, 260);
  ctx.lineTo(312, 230);
  ctx.lineTo(324, 230);
  ctx.lineTo(324, 200);
  ctx.lineTo(332, 150);
  ctx.lineTo(340, 200);
  ctx.lineTo(340, 230);
  ctx.lineTo(352, 230);
  ctx.lineTo(352, 260);
  ctx.lineTo(364, 260);
  ctx.lineTo(364, 420);
  ctx.closePath();
  ctx.fill();

  // Filler skyline blocks between the three landmarks.
  ctx.fillRect(130, 320, 36, 100);
  ctx.fillRect(228, 300, 40, 120);
  ctx.fillRect(372, 340, 60, 80);
}

function drawCentralPark(ctx: CanvasRenderingContext2D): void {
  ctx.fillStyle = PARK_COLOR;
  ctx.beginPath();
  ctx.ellipse(410, 440, 90, 36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(455, 460, 50, 24, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawBackground(ctx: CanvasRenderingContext2D): void {
  ctx.fillStyle = SKY_COLOR;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  drawSkylineSilhouette(ctx);
  drawCentralPark(ctx);
  ctx.fillStyle = GROUND_COLOR;
  ctx.fillRect(0, CANVAS_HEIGHT - GROUND_HEIGHT, CANVAS_WIDTH, GROUND_HEIGHT);
}

function drawBuildingObstacle(ctx: CanvasRenderingContext2D, obstacle: Obstacle): void {
  ctx.fillStyle = BUILDING_COLOR;
  ctx.fillRect(obstacle.x, 0, OBSTACLE_WIDTH, obstacle.gapTop);
  const bottomY = obstacle.gapTop + obstacle.gapHeight;
  ctx.fillRect(obstacle.x, bottomY, OBSTACLE_WIDTH, CANVAS_HEIGHT - bottomY);
}

function drawTrestleObstacle(ctx: CanvasRenderingContext2D, obstacle: Obstacle): void {
  ctx.fillStyle = TRESTLE_COLOR;
  const beamHeight = 10;
  ctx.fillRect(obstacle.x, obstacle.gapTop - beamHeight, OBSTACLE_WIDTH, beamHeight);
  const bottomY = obstacle.gapTop + obstacle.gapHeight;
  ctx.fillRect(obstacle.x, bottomY, OBSTACLE_WIDTH, beamHeight);

  const legWidth = 10;
  ctx.fillRect(obstacle.x + 6, 0, legWidth, obstacle.gapTop - beamHeight);
  ctx.fillRect(obstacle.x + OBSTACLE_WIDTH - 16, 0, legWidth, obstacle.gapTop - beamHeight);
  ctx.fillRect(obstacle.x + 6, bottomY + beamHeight, legWidth, CANVAS_HEIGHT - (bottomY + beamHeight));
  ctx.fillRect(obstacle.x + OBSTACLE_WIDTH - 16, bottomY + beamHeight, legWidth, CANVAS_HEIGHT - (bottomY + beamHeight));
}

function drawObstacles(ctx: CanvasRenderingContext2D, obstacles: Obstacle[]): void {
  for (const obstacle of obstacles) {
    if (obstacle.kind === 'building') {
      drawBuildingObstacle(ctx, obstacle);
    } else {
      drawTrestleObstacle(ctx, obstacle);
    }
  }
}

function drawBird(ctx: CanvasRenderingContext2D, bird: BirdState): void {
  ctx.fillStyle = BIRD_COLOR;
  ctx.beginPath();
  ctx.ellipse(BIRD_X, bird.y, BIRD_RADIUS, BIRD_RADIUS * 0.85, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = BIRD_BEAK_COLOR;
  ctx.beginPath();
  ctx.moveTo(BIRD_X + BIRD_RADIUS - 2, bird.y);
  ctx.lineTo(BIRD_X + BIRD_RADIUS + 8, bird.y - 4);
  ctx.lineTo(BIRD_X + BIRD_RADIUS + 8, bird.y + 4);
  ctx.closePath();
  ctx.fill();
}

export function render(ctx: CanvasRenderingContext2D, bird: BirdState, obstacles: Obstacle[]): void {
  drawBackground(ctx);
  drawObstacles(ctx, obstacles);
  drawBird(ctx, bird);
}
