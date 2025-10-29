import { Component, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';

enum PomodoroState {
  WORK = 'work',
  SHORT_BREAK = 'short-break',
  LONG_BREAK = 'long-break'
}

@Component({
  selector: 'app-pomodoro',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pomodoro-container">
      <h2>Pomodoro Timer</h2>

      <div class="state-selector">
        <button
          (click)="setState(PomodoroState.WORK)"
          [class.active]="state() === PomodoroState.WORK"
          class="state-btn"
        >
          Work
        </button>
        <button
          (click)="setState(PomodoroState.SHORT_BREAK)"
          [class.active]="state() === PomodoroState.SHORT_BREAK"
          class="state-btn"
        >
          Short Break
        </button>
        <button
          (click)="setState(PomodoroState.LONG_BREAK)"
          [class.active]="state() === PomodoroState.LONG_BREAK"
          class="state-btn"
        >
          Long Break
        </button>
      </div>

      <div class="timer-display" [class.work]="state() === PomodoroState.WORK">
        <div class="time">{{ formatTime() }}</div>
        <div class="state-label">{{ getStateLabel() }}</div>
      </div>

      <div class="timer-controls">
        @if (!isRunning()) {
          <button (click)="start()" class="btn btn-start">Start</button>
        } @else {
          <button (click)="pause()" class="btn btn-pause">Pause</button>
        }
        <button (click)="reset()" class="btn btn-reset">Reset</button>
      </div>

      <div class="pomodoro-stats">
        <div class="stat">
          <span class="stat-label">Sessions completed</span>
          <span class="stat-value">{{ completedSessions() }}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Breaks completed</span>
          <span class="stat-value">{{ completedBreaks() }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .pomodoro-container {
      padding: 1rem;
    }

    h2 {
      margin: 0 0 1rem 0;
      font-size: 1.5rem;
      font-weight: 600;
    }

    .state-selector {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 2rem;
    }

    .state-btn {
      flex: 1;
      padding: 0.5rem;
      border: 2px solid #e0e0e0;
      background: white;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.875rem;
      transition: all 0.2s;
    }

    .state-btn:hover {
      border-color: #4a90e2;
    }

    .state-btn.active {
      background-color: #4a90e2;
      color: white;
      border-color: #4a90e2;
    }

    .timer-display {
      text-align: center;
      padding: 3rem 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 8px;
      margin-bottom: 1.5rem;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }

    .timer-display.work {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    }

    .time {
      font-size: 4rem;
      font-weight: 700;
      color: white;
      margin-bottom: 0.5rem;
      font-variant-numeric: tabular-nums;
    }

    .state-label {
      font-size: 1rem;
      color: rgba(255, 255, 255, 0.9);
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .timer-controls {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 2rem;
    }

    .btn {
      flex: 1;
      padding: 1rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
      transition: all 0.2s;
    }

    .btn-start {
      background-color: #27ae60;
      color: white;
    }

    .btn-start:hover {
      background-color: #229954;
    }

    .btn-pause {
      background-color: #f39c12;
      color: white;
    }

    .btn-pause:hover {
      background-color: #d68910;
    }

    .btn-reset {
      background-color: #e74c3c;
      color: white;
    }

    .btn-reset:hover {
      background-color: #c0392b;
    }

    .pomodoro-stats {
      background: #f8f9fa;
      padding: 1rem;
      border-radius: 4px;
    }

    .stat {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .stat-label {
      font-size: 0.875rem;
      color: #666;
    }

    .stat-value {
      font-size: 1.5rem;
      font-weight: 700;
      color: #4a90e2;
    }
  `]
})
export class PomodoroComponent {
  PomodoroState = PomodoroState;

  state = signal<PomodoroState>(PomodoroState.WORK);
  timeLeft = signal(25 * 60);
  isRunning = signal(false);
  completedSessions = signal(0);
  completedBreaks = signal(0); // ✨ Nouveau signal ajouté

  private intervalId: any = null;

  private readonly WORK_DURATION = 25 * 60;
  private readonly SHORT_BREAK_DURATION = 5 * 60;
  private readonly LONG_BREAK_DURATION = 15 * 60;

  constructor() {
    this.loadFromStorage();

    effect(() => {
      if (!this.isRunning() && this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
    });
  }

  setState(newState: PomodoroState): void {
    this.state.set(newState);
    this.reset();
  }

  start(): void {
    this.isRunning.set(true);

    this.intervalId = setInterval(() => {
      const current = this.timeLeft();
      if (current > 0) {
        this.timeLeft.set(current - 1);
        this.saveToStorage();
      } else {
        this.complete();
      }
    }, 1000);
  }

  pause(): void {
    this.isRunning.set(false);
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.saveToStorage();
  }

  reset(): void {
    this.pause();
    this.timeLeft.set(this.getDuration());
    this.saveToStorage();
  }

  complete(): void {
    this.pause();

    if (this.state() === PomodoroState.WORK) {
      this.completedSessions.update(count => count + 1);

      this.notify('Work session completed! Time for a break.');

      const count = this.completedSessions();
      if (count % 4 === 0) {
        this.setState(PomodoroState.LONG_BREAK);
      } else {
        this.setState(PomodoroState.SHORT_BREAK);
      }
    } else {
      // ✨ Compteur de pauses incrémenté ici
      this.completedBreaks.update(count => count + 1);

      this.notify('Break is over! Ready to work?');
      this.setState(PomodoroState.WORK);
    }

    this.saveToStorage();
  }
  // Format the time left into a string
  formatTime(): string {
    const minutes = Math.floor(this.timeLeft() / 60);
    const seconds = this.timeLeft() % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  // Get the label for the current state
  getStateLabel(): string {
    switch (this.state()) {
      case PomodoroState.WORK:
        return 'Focus Time';
      case PomodoroState.SHORT_BREAK:
        return 'Short Break';
      case PomodoroState.LONG_BREAK:
        return 'Long Break';
      default:
        return '';
    }
  }

  // Get the duration for the current state
  private getDuration(): number {
    switch (this.state()) {
      case PomodoroState.WORK:
        return this.WORK_DURATION;
      case PomodoroState.SHORT_BREAK:
        return this.SHORT_BREAK_DURATION;
      case PomodoroState.LONG_BREAK:
        return this.LONG_BREAK_DURATION;
      default:
        return this.WORK_DURATION;
    }
  }

  // Notify the user when a session or break is complete
  private notify(message: string): void {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Pomodoro Timer', { body: message });
    } else if ('Notification' in window && Notification.permission !== 'denied') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          new Notification('Pomodoro Timer', { body: message });
        }
      });
    }

    alert(message);
  }

  // Save the current state to localStorage
  private saveToStorage(): void {
    localStorage.setItem('pomodoro', JSON.stringify({
      state: this.state(),
      timeLeft: this.timeLeft(),
      completedSessions: this.completedSessions(),
      completedBreaks: this.completedBreaks() // ✨ Save of the break counter
    }));
  }

  // Load the state from localStorage
  private loadFromStorage(): void {
    const stored = localStorage.getItem('pomodoro');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        this.state.set(data.state || PomodoroState.WORK);
        this.timeLeft.set(data.timeLeft || this.getDuration());
        this.completedSessions.set(data.completedSessions || 0);
        this.completedBreaks.set(data.completedBreaks || 0); // ✨ Chargement of the break counter
      } catch (e) {
        console.error('Error loading pomodoro state:', e);
      }
    }
  }
}
