export const CellState = {
  Default: 'default',
  Active: 'active',
  Success: 'success',
  Failed: 'failed',
} as const;

export type CellState = (typeof CellState)[keyof typeof CellState];

export interface Cell {
  readonly id: number;
  readonly state: CellState;
}

export interface GameState {
  readonly cells: Cell[];
  readonly playerScore: number;
  readonly computerScore: number;
  readonly isRunning: boolean;
  readonly activeCellId: number | null;
  readonly delayMs: number;
}

export const GRID_SIZE = 10;
export const TOTAL_CELLS = GRID_SIZE * GRID_SIZE;
export const WIN_SCORE = 10;
export const MIN_DELAY_MS = 500;
export const MAX_DELAY_MS = 5000;

export function createInitialCells(): Cell[] {
  return Array.from({ length: TOTAL_CELLS }, (_, i) => ({
    id: i,
    state: CellState.Default,
  }));
}
