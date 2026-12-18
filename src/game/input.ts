const FLAP_KEYS = new Set(['Space', 'ArrowUp']);

export interface InputHandlers {
  onFlap: () => void;
  onStart: () => void;
  onRetry: () => void;
}

export interface InputBinding {
  dispose: () => void;
}

export function bindInput(
  canvas: HTMLCanvasElement,
  startButton: HTMLButtonElement,
  retryButton: HTMLButtonElement,
  handlers: InputHandlers,
): InputBinding {
  const onKeyDown = (event: KeyboardEvent): void => {
    if (!FLAP_KEYS.has(event.code)) {
      return;
    }
    event.preventDefault();
    handlers.onFlap();
  };

  const onCanvasClick = (): void => handlers.onFlap();
  const onStartClick = (): void => handlers.onStart();
  const onRetryClick = (): void => handlers.onRetry();

  window.addEventListener('keydown', onKeyDown);
  canvas.addEventListener('click', onCanvasClick);
  startButton.addEventListener('click', onStartClick);
  retryButton.addEventListener('click', onRetryClick);

  return {
    dispose: () => {
      window.removeEventListener('keydown', onKeyDown);
      canvas.removeEventListener('click', onCanvasClick);
      startButton.removeEventListener('click', onStartClick);
      retryButton.removeEventListener('click', onRetryClick);
    },
  };
}
