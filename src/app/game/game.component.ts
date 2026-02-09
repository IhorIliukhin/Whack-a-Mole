import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';

import { MAX_DELAY_MS, MIN_DELAY_MS } from './models/game.models';
import { GridComponent } from './grid/grid.component';
import { ScoreboardComponent } from './scoreboard/scoreboard.component';
import { ResultModalComponent } from './result-modal/result-modal.component';
import { GameService } from './services/game.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-game',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    GridComponent,
    ScoreboardComponent,
    ResultModalComponent,
    AsyncPipe,
  ],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css',
})
export class GameComponent {
  protected readonly game = inject(GameService);

  MIN_DELAY_MS = MIN_DELAY_MS;
  MAX_DELAY_MS = MAX_DELAY_MS;
  protected readonly delayControl = new FormControl<number>(1000, {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.min(MIN_DELAY_MS),
      Validators.max(MAX_DELAY_MS),
      integerValidator,
    ],
  });
  delayControlStatusChanges$ = this.delayControl.statusChanges;
  isRunning = computed(() => (this.game.isRunning() ? 'Running...' : 'Start'));
}

function integerValidator(control: AbstractControl): ValidationErrors | null {
  return Number.isInteger(control.value) ? null : { integer: true };
}
