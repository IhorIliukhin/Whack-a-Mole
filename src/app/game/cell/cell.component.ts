import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CellState } from '../models/game.models';

@Component({
  selector: 'app-cell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ``,
  styleUrl: './cell.component.css',
  host: {
    '[class]': '"cell cell--" + state()',
    '[class.cell--clickable]': 'state() === CellState.Active',
    '[attr.aria-label]': 'ariaLabel()',
    role: 'gridcell',
    '(click)': 'onCellClick()',
  },
})
export class CellComponent {
  readonly state = input.required<CellState>();
  readonly cellId = input.required<number>();
  readonly clicked = output<number>();

  protected readonly CellState = CellState;

  protected ariaLabel(): string {
    const id = this.cellId();
    const row = Math.floor(id / 10) + 1;
    const col = (id % 10) + 1;

    switch (this.state()) {
      case CellState.Default:
        return `Cell row ${row} column ${col}`;
      case CellState.Active:
        return `Active cell row ${row} column ${col} - click now!`;
      case CellState.Success:
        return `Cell row ${row} column ${col} - player scored`;
      case CellState.Failed:
        return `Cell row ${row} column ${col} - computer scored`;
    }
  }

  protected onCellClick(): void {
    if (this.state() === CellState.Active) {
      this.clicked.emit(this.cellId());
    }
  }
}
