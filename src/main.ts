import './style.css';
import { bindInput } from './game/input';
import { GameLoop } from './game/loop';

function requireElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Required element #${id} was not found in the document`);
  }
  return element as T;
}

function bootstrap(): void {
  const canvas = requireElement<HTMLCanvasElement>('game-canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D canvas rendering context is not available in this browser');
  }

  const loop = new GameLoop(ctx, {
    scoreDisplay: requireElement('score-display'),
    bestScoreDisplay: requireElement('best-score-display'),
    finalScoreDisplay: requireElement('final-score-display'),
    startOverlay: requireElement('start-overlay'),
    gameOverOverlay: requireElement('game-over-overlay'),
  });

  bindInput(
    canvas,
    requireElement<HTMLButtonElement>('start-button'),
    requireElement<HTMLButtonElement>('retry-button'),
    {
      onFlap: loop.handleFlap,
      onStart: loop.handleStartInput,
      onRetry: loop.handleRetryInput,
    },
  );

  loop.start();
}

bootstrap();
