# Flappy Bird @ New York

A Flappy-Bird-style proof of concept set against a paper-cutout New York City skyline. Personal/POC project — client-side only, no backend, no audio, no persistence beyond the current browser session.

## Stack

Vanilla TypeScript + HTML5 Canvas, built with Vite. No UI framework.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL. Flap with `Space`, `ArrowUp`, or a click/tap on the canvas.

## Scripts

- `npm run dev` — local dev server with hot reload
- `npm run build` — type-check and production build to `dist/`
- `npm test` — run the unit test suite (Vitest)
- `npm run typecheck` — TypeScript check with no emit
- `npm run lint` — ESLint over the project

## Gameplay

- Flap to keep the bird airborne against gravity; dodge gaps between stylized skyscraper silhouettes and elevated subway trestles.
- Score increments once per obstacle cleared. As score rises, the gap narrows and the scroll speed increases.
- A collision with an obstacle, the ground, or the ceiling ends the run; retry restarts immediately at the initial difficulty with the score reset (best score is kept for the session).
