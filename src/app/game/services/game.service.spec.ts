import { TestBed } from '@angular/core/testing';
import { GameService } from './game.service';
import { CellState, TOTAL_CELLS, WIN_SCORE } from '../models/game.models';

describe('GameService', () => {
  let service: GameService;

  beforeEach(() => {
    jasmine.clock().install();
    TestBed.configureTestingModule({});
    service = TestBed.inject(GameService);
  });

  afterEach(() => {
    jasmine.clock().uninstall();
  });

  describe('initial state', () => {
    it('should have all cells in default state', () => {
      expect(service.cells().length).toBe(TOTAL_CELLS);
      expect(service.cells().every(c => c.state === CellState.Default)).toBeTrue();
    });

    it('should have zero scores', () => {
      expect(service.playerScore()).toBe(0);
      expect(service.computerScore()).toBe(0);
    });

    it('should not be running', () => {
      expect(service.isRunning()).toBeFalse();
    });

    it('should not be game over', () => {
      expect(service.isGameOver()).toBeFalse();
    });

    it('should have no winner', () => {
      expect(service.winner()).toBeNull();
    });
  });

  describe('startGame', () => {
    it('should set isRunning to true', () => {
      service.startGame(1000);
      expect(service.isRunning()).toBeTrue();
    });

    it('should reset scores to zero', () => {
      service.startGame(1000);
      expect(service.playerScore()).toBe(0);
      expect(service.computerScore()).toBe(0);
    });

    it('should highlight one cell', () => {
      service.startGame(1000);
      const activeCells = service.cells().filter(c => c.state === CellState.Active);
      expect(activeCells.length).toBe(1);
    });

    it('should set activeCellId', () => {
      service.startGame(1000);
      expect(service.activeCellId()).not.toBeNull();
    });
  });

  describe('clickCell', () => {
    it('should score a point for the player when clicking the active cell', () => {
      service.startGame(5000);
      const activeCellId = service.activeCellId()!;

      service.clickCell(activeCellId);

      expect(service.playerScore()).toBe(1);
    });

    it('should turn the clicked active cell green', () => {
      service.startGame(5000);
      const activeCellId = service.activeCellId()!;

      service.clickCell(activeCellId);

      const cell = service.cells().find(c => c.id === activeCellId);
      expect(cell?.state).toBe(CellState.Success);
    });

    it('should activate a new cell after clicking', () => {
      service.startGame(5000);
      const firstActiveId = service.activeCellId()!;

      service.clickCell(firstActiveId);

      expect(service.activeCellId()).not.toBeNull();
      expect(service.activeCellId()).not.toBe(firstActiveId);
    });

    it('should ignore clicks on non-active cells', () => {
      service.startGame(5000);
      const activeCellId = service.activeCellId()!;
      const nonActiveId = activeCellId === 0 ? 1 : 0;

      service.clickCell(nonActiveId);

      expect(service.playerScore()).toBe(0);
    });

    it('should ignore clicks when game is not running', () => {
      service.clickCell(0);
      expect(service.playerScore()).toBe(0);
    });
  });

  describe('timer expiry', () => {
    it('should score a point for computer when time expires', () => {
      service.startGame(1000);
      const activeCellId = service.activeCellId()!;

      jasmine.clock().tick(1000);

      expect(service.computerScore()).toBe(1);
      const cell = service.cells().find(c => c.id === activeCellId);
      expect(cell?.state).toBe(CellState.Failed);
    });

    it('should activate a new cell after timer expiry', () => {
      service.startGame(1000);
      const firstActiveId = service.activeCellId()!;

      jasmine.clock().tick(1000);

      expect(service.activeCellId()).not.toBeNull();
      expect(service.activeCellId()).not.toBe(firstActiveId);
    });
  });

  describe('game end', () => {
    it('should end when player reaches WIN_SCORE', () => {
      service.startGame(5000);

      for (let i = 0; i < WIN_SCORE; i++) {
        const activeCellId = service.activeCellId()!;
        service.clickCell(activeCellId);
      }

      expect(service.isGameOver()).toBeTrue();
      expect(service.isRunning()).toBeFalse();
      expect(service.winner()).toBe('Player');
      expect(service.playerScore()).toBe(WIN_SCORE);
    });

    it('should end when computer reaches WIN_SCORE', () => {
      service.startGame(500);

      for (let i = 0; i < WIN_SCORE; i++) {
        jasmine.clock().tick(500);
      }

      expect(service.isGameOver()).toBeTrue();
      expect(service.isRunning()).toBeFalse();
      expect(service.winner()).toBe('Computer');
      expect(service.computerScore()).toBe(WIN_SCORE);
    });
  });

  describe('resetGame', () => {
    it('should reset all state after a game', () => {
      service.startGame(1000);
      service.clickCell(service.activeCellId()!);
      jasmine.clock().tick(1000);

      service.resetGame();

      expect(service.cells().every(c => c.state === CellState.Default)).toBeTrue();
      expect(service.playerScore()).toBe(0);
      expect(service.computerScore()).toBe(0);
      expect(service.isRunning()).toBeFalse();
      expect(service.activeCellId()).toBeNull();
      expect(service.isGameOver()).toBeFalse();
    });
  });
});
