import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  output,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-result-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './result-modal.component.html',
  styleUrl: './result-modal.component.css',
  host: {
    'role': 'dialog',
    'aria-modal': 'true',
    'aria-labelledby': 'modal-title',
    '(keydown.escape)': 'close.emit()',
    '(click)': 'close.emit()',
  },
})
export class ResultModalComponent {
  readonly winner = input.required<string>();
  readonly playerScore = input.required<number>();
  readonly computerScore = input.required<number>();
  readonly playAgain = output<void>();
  readonly close = output<void>();

  private readonly playAgainBtn = viewChild<ElementRef<HTMLButtonElement>>('playAgainBtn');

  constructor() {
    afterNextRender(() => {
      this.playAgainBtn()?.nativeElement.focus();
    });
  }
}
