# Reaction Grid Game

A reaction-time mini-game built with **Angular 21**

**[Live Demo](#)** <!-- replace with deployed URL -->

## How to Play

1. Set the delay (500–5000 ms) — this is how long you have to react
2. Click **Start**
3. A random blue cell turns yellow — click it before time runs out!
4. Green = you scored, Red = computer scored
5. First to 10 wins

## Quick Start

```bash
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200)

## Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm start`     | Dev server at localhost:4200 |
| `npm run build` | Production build to `dist/`  |
| `npm test`      | Unit tests (Karma + Jasmine) |
| `npm run lint`  | ESLint                       |

## Architecture

```
src/app/game/
├── models/
│   └── game.models.ts        # CellState enum, Cell/GameState interfaces, constants
├── services/
│   └── game.service.ts       # All state (single signal) + game logic
│   └── game.service.spec.ts  # Unit tests for game logic
├── cell/                     # Dumb component — single grid cell
├── grid/                     # Dumb component — 10×10 CSS Grid
├── scoreboard/               # Dumb component — Player vs Computer score
├── result-modal/             # Dumb component — win/lose overlay
└── game.component.*          # Smart component — orchestrates everything
```

## Tech Stack

- Angular 21
- TypeScript strict mode — no `zone.js` dependency
- CSS custom properties + CSS Grid
- Karma + Jasmine for testing (`jasmine.clock()` for timer tests — no Zone.js needed)
