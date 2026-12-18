import { BIRD_X, CANVAS_HEIGHT, OBSTACLE_SPACING, OBSTACLE_WIDTH } from './constants';
import { createBird, flap, updateBird, type BirdState } from './bird';
import { computeDifficulty } from './difficulty';
import { hasCollided } from './collision';
import {
  createObstacle,
  markPassedObstacles,
  moveObstacles,
  nextObstacleKind,
  removeOffscreenObstacles,
  type Obstacle,
  type ObstacleKind,
} from './obstacles';
import { createScore, incrementScore, resetCurrentScore, type ScoreState } from './score';
import { createGameState, reduceGameState, type GameState } from './state';
import { render } from './renderer';

const MAX_DELTA_SECONDS = 0.05;

export interface LoopDom {
  scoreDisplay: HTMLElement;
  bestScoreDisplay: HTMLElement;
  finalScoreDisplay: HTMLElement;
  startOverlay: HTMLElement;
  gameOverOverlay: HTMLElement;
}

export class GameLoop {
  private readonly ctx: CanvasRenderingContext2D;
  private readonly dom: LoopDom;

  private bird: BirdState = createBird(CANVAS_HEIGHT / 2);
  private obstacles: Obstacle[] = [];
  private score: ScoreState = createScore();
  private state: GameState = createGameState();
  private lastObstacleKind: ObstacleKind | null = null;
  private distanceSinceLastSpawn = 0;
  private lastTimestamp: number | null = null;
  private nextObstacleId = 0;
  private rafHandle: number | null = null;

  constructor(ctx: CanvasRenderingContext2D, dom: LoopDom) {
    this.ctx = ctx;
    this.dom = dom;
  }

  start(): void {
    this.syncDom();
    this.rafHandle = requestAnimationFrame(this.tick);
  }

  stop(): void {
    if (this.rafHandle !== null) {
      cancelAnimationFrame(this.rafHandle);
      this.rafHandle = null;
    }
  }

  handleFlap = (): void => {
    if (this.state.phase === 'playing') {
      this.bird = flap(this.bird);
    }
  };

  handleStartInput = (): void => {
    if (this.state.phase !== 'start') {
      return;
    }
    this.state = reduceGameState(this.state, 'START_INPUT');
    this.resetRun();
    this.syncDom();
  };

  handleRetryInput = (): void => {
    if (this.state.phase !== 'game-over') {
      return;
    }
    this.state = reduceGameState(this.state, 'RETRY_INPUT');
    this.resetRun();
    this.syncDom();
  };

  private resetRun(): void {
    this.bird = createBird(CANVAS_HEIGHT / 2);
    this.obstacles = [];
    this.score = resetCurrentScore(this.score);
    this.lastObstacleKind = null;
    this.distanceSinceLastSpawn = OBSTACLE_SPACING;
  }

  private spawnObstacleIfDue(scrollSpeed: number, gapHeight: number, deltaSeconds: number): void {
    this.distanceSinceLastSpawn += scrollSpeed * deltaSeconds;
    if (this.distanceSinceLastSpawn < OBSTACLE_SPACING) {
      return;
    }
    this.distanceSinceLastSpawn = 0;
    const kind = nextObstacleKind(this.lastObstacleKind);
    this.lastObstacleKind = kind;
    this.obstacles.push(createObstacle(this.nextObstacleId++, CANVAS_HEIGHT + OBSTACLE_WIDTH, kind, gapHeight));
  }

  private advance(deltaSeconds: number): void {
    const { gapHeight, scrollSpeed } = computeDifficulty(this.score.current);

    this.bird = updateBird(this.bird, deltaSeconds);
    this.obstacles = moveObstacles(this.obstacles, scrollSpeed * deltaSeconds);
    this.obstacles = removeOffscreenObstacles(this.obstacles);
    this.spawnObstacleIfDue(scrollSpeed, gapHeight, deltaSeconds);

    const { obstacles, newlyPassedCount } = markPassedObstacles(this.obstacles, BIRD_X);
    this.obstacles = obstacles;
    if (newlyPassedCount > 0) {
      this.score = incrementScore(this.score, newlyPassedCount);
    }

    if (hasCollided(this.bird, this.obstacles)) {
      this.state = reduceGameState(this.state, 'COLLISION');
    }
  }

  private syncDom(): void {
    this.dom.scoreDisplay.textContent = String(this.score.current);
    this.dom.bestScoreDisplay.textContent = String(this.score.best);
    this.dom.finalScoreDisplay.textContent = `Score: ${this.score.current}`;
    this.dom.startOverlay.classList.toggle('overlay--hidden', this.state.phase !== 'start');
    this.dom.gameOverOverlay.classList.toggle('overlay--hidden', this.state.phase !== 'game-over');
  }

  private tick = (timestamp: number): void => {
    const previousTimestamp = this.lastTimestamp ?? timestamp;
    const deltaSeconds = Math.min((timestamp - previousTimestamp) / 1000, MAX_DELTA_SECONDS);
    this.lastTimestamp = timestamp;

    const wasPlaying = this.state.phase === 'playing';
    if (this.state.phase === 'playing') {
      this.advance(deltaSeconds);
    }
    if (wasPlaying && this.state.phase === 'game-over') {
      this.syncDom();
    } else if (this.state.phase === 'playing') {
      this.dom.scoreDisplay.textContent = String(this.score.current);
      this.dom.bestScoreDisplay.textContent = String(this.score.best);
    }

    render(this.ctx, this.bird, this.obstacles);
    this.rafHandle = requestAnimationFrame(this.tick);
  };
}
