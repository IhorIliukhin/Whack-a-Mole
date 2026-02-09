import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { Cell } from '../models/game.models';
import { CellComponent } from '../cell/cell.component';

@Component({
  selector: 'app-grid',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CellComponent],
  host: {
    role: 'grid',
    'aria-label': 'Game grid',
  },
  template: `
    @for (cell of cells(); track cell.id) {
      <app-cell [state]="cell.state" [cellId]="cell.id" (clicked)="cellClicked.emit($event)" />
    }
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(10, var(--cell-size));
      grid-template-rows: repeat(10, var(--cell-size));
      gap: var(--cell-gap);
      padding: 0.75rem;
      background: var(--color-surface);
      border-radius: var(--radius-lg);
      border: 1px solid var(--color-border);
    }
  `,
})
export class GridComponent {
  readonly cells = input.required<Cell[]>();
  readonly cellClicked = output<number>();
}
