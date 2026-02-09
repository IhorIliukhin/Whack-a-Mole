import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-scoreboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="scoreboard" aria-live="polite">
      <div class="scoreboard__player">
        <span class="scoreboard__label">Player</span>

        <span class="scoreboard__value scoreboard__value--player">
          {{ playerScore() }}
        </span>
      </div>

      <span class="scoreboard__separator">:</span>

      <div class="scoreboard__player">
        <span class="scoreboard__label">Computer</span>

        <span class="scoreboard__value scoreboard__value--computer">{{ computerScore() }}</span>
      </div>
    </div>
  `,
  styles: `
    .scoreboard {
      display: flex;
      align-items: center;
      gap: 1.25rem;
      font-size: clamp(1.1rem, 3vw, 1.5rem);
      font-weight: 700;
    }

    .scoreboard__player {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.125rem;
    }

    .scoreboard__label {
      font-size: 0.7rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--color-text-muted);
    }

    .scoreboard__value {
      font-variant-numeric: tabular-nums;
      min-width: 2ch;
      text-align: center;
    }

    .scoreboard__value--player {
      color: var(--color-player);
    }

    .scoreboard__value--computer {
      color: var(--color-computer);
    }

    .scoreboard__separator {
      color: var(--color-text-muted);
      font-size: 1.5rem;
    }
  `,
})
export class ScoreboardComponent {
  readonly playerScore = input.required<number>();
  readonly computerScore = input.required<number>();
}
