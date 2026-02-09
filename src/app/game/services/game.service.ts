import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { Cell, CellState, createInitialCells, GameState, WIN_SCORE } from '../models/game.models';

@Injectable({ providedIn: 'root' })
export class GameService {
  private readonly destroyRef = inject(DestroyRef);
  private timerId: ReturnType<typeof setTimeout> | null = null;

  private readonly state = signal<GameState>({
    cells: createInitialCells(),
    playerScore: 0,
    computerScore: 0,
    isRunning: false,
    activeCellId: null,
    delayMs: 1000,
  });

  readonly cells = computed(() => this.state().cells);

  readonly playerScore = computed(() => this.state().playerScore);

  readonly computerScore = computed(() => this.state().computerScore);

  readonly isRunning = computed(() => this.state().isRunning);

  readonly activeCellId = computed(() => this.state().activeCellId);

  readonly isGameOver = computed(
    () => this.state().playerScore >= WIN_SCORE || this.state().computerScore >= WIN_SCORE,
  );

  readonly winner = computed<string | null>(() => {
    const s = this.state();
    if (s.playerScore >= WIN_SCORE) return 'Player';
    if (s.computerScore >= WIN_SCORE) return 'Computer';
    return null;
  });

  constructor() {
    this.destroyRef.onDestroy(() => this.clearTimer());
  }

  startGame(delayMs: number): void {
    this.updateState({
      cells: createInitialCells(),
      playerScore: 0,
      computerScore: 0,
      isRunning: true,
      activeCellId: null,
      delayMs,
    });

    this.activateNextCell();
  }

  clickCell(cellId: number): void {
    const s = this.state();
    if (!s.isRunning || s.activeCellId !== cellId) return;

    this.clearTimer();
    this.setCellState(cellId, CellState.Success);
    const newScore = s.playerScore + 1;
    this.updateState({ playerScore: newScore, activeCellId: null });

    if (newScore >= WIN_SCORE) {
      this.updateState({ isRunning: false });
    } else {
      this.activateNextCell();
    }
  }

  resetGame(): void {
    this.clearTimer();

    this.updateState({
      cells: createInitialCells(),
      playerScore: 0,
      computerScore: 0,
      isRunning: false,
      activeCellId: null,
    });
  }

  private activateNextCell(): void {
    const available = this.state().cells.filter((c) => c.state === CellState.Default);

    if (available.length === 0) {
      this.updateState({ isRunning: false });
      return;
    }

    const randomCell = available[Math.floor(Math.random() * available.length)];
    this.setCellState(randomCell.id, CellState.Active);
    this.updateState({ activeCellId: randomCell.id });
    this.startTimer();
  }

  private startTimer(): void {
    this.clearTimer();
    this.timerId = setTimeout(() => this.onTimerExpired(), this.state().delayMs);
  }

  private onTimerExpired(): void {
    const s = this.state();
    if (s.activeCellId === null) return;

    this.setCellState(s.activeCellId, CellState.Failed);
    const newScore = s.computerScore + 1;
    this.updateState({ computerScore: newScore, activeCellId: null });

    if (newScore >= WIN_SCORE) {
      this.updateState({ isRunning: false });
    } else {
      this.activateNextCell();
    }
  }

  private setCellState(cellId: number, newState: CellState): void {
    const cells = this.state().cells.map((c) => (c.id === cellId ? { ...c, state: newState } : c));
    this.updateState({ cells });
  }

  private updateState(partial: Partial<GameState>): void {
    this.state.update((current) => ({ ...current, ...partial }));
  }

  private clearTimer(): void {
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
}
