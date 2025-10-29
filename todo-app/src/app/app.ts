import { Component } from '@angular/core';
import { TodoListComponent } from './todo-list.component';
import { PomodoroComponent } from './pomodoro.component';

@Component({
  selector: 'app-root',
  imports: [TodoListComponent, PomodoroComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
