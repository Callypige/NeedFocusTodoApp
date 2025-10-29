import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.service';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="todo-container">
      <h2>Tasks</h2>
      
      <div class="todo-input-group">
        <input
          type="text"
          [(ngModel)]="newTodoText"
          (keyup.enter)="addTodo()"
          placeholder="What needs to be done?"
          class="todo-input"
        />
        <button (click)="addTodo()" class="btn btn-add">Add</button>
      </div>

      <div class="todo-stats">
        <span>{{ todoService.activeCount() }} active task{{ todoService.activeCount() !== 1 ? 's' : '' }}</span>
        @if (todoService.completedTodos().length > 0) {
          <button (click)="todoService.clearCompleted()" class="btn-link">
            Clear completed
          </button>
        }
      </div>

      <ul class="todo-list">
        @for (todo of todoService.allTodos(); track todo.id) {
          <li class="todo-item" [class.completed]="todo.completed">
            <input
              type="checkbox"
              [checked]="todo.completed"
              (change)="todoService.toggleTodo(todo.id)"
              class="todo-checkbox"
            />
            <span class="todo-text">{{ todo.text }}</span>
            <button (click)="todoService.deleteTodo(todo.id)" class="btn-delete">×</button>
          </li>
        } @empty {
          <li class="empty-state">No tasks yet. Add one above!</li>
        }
      </ul>
    </div>
  `,
  styles: [`
    .todo-container {
      padding: 1rem;
    }

    h2 {
      margin: 0 0 1rem 0;
      font-size: 1.5rem;
      font-weight: 600;
    }

    .todo-input-group {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    .todo-input {
      flex: 1;
      padding: 0.75rem;
      border: 2px solid #e0e0e0;
      border-radius: 4px;
      font-size: 1rem;
      transition: border-color 0.2s;
    }

    .todo-input:focus {
      outline: none;
      border-color: #4a90e2;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 500;
      transition: all 0.2s;
    }

    .btn-add {
      background-color: #4a90e2;
      color: white;
    }

    .btn-add:hover {
      background-color: #357abd;
    }

    .todo-stats {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      font-size: 0.875rem;
      color: #666;
    }

    .btn-link {
      background: none;
      border: none;
      color: #e74c3c;
      cursor: pointer;
      font-size: 0.875rem;
      text-decoration: underline;
      padding: 0;
    }

    .btn-link:hover {
      color: #c0392b;
    }

    .todo-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .todo-item {
      display: flex;
      align-items: center;
      padding: 1rem;
      border: 1px solid #e0e0e0;
      border-radius: 4px;
      margin-bottom: 0.5rem;
      background: white;
      transition: all 0.2s;
    }

    .todo-item:hover {
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .todo-item.completed {
      opacity: 0.6;
    }

    .todo-checkbox {
      width: 1.25rem;
      height: 1.25rem;
      cursor: pointer;
      margin-right: 1rem;
    }

    .todo-text {
      flex: 1;
      font-size: 1rem;
    }

    .todo-item.completed .todo-text {
      text-decoration: line-through;
      color: #999;
    }

    .btn-delete {
      background: none;
      border: none;
      color: #e74c3c;
      font-size: 1.5rem;
      cursor: pointer;
      padding: 0;
      width: 2rem;
      height: 2rem;
      border-radius: 50%;
      transition: all 0.2s;
    }

    .btn-delete:hover {
      background-color: #ffe0e0;
    }

    .empty-state {
      text-align: center;
      padding: 2rem;
      color: #999;
      font-style: italic;
    }
  `]
})
export class TodoListComponent {
  newTodoText = signal('');

  constructor(public todoService: TodoService) {}

  addTodo(): void {
    const text = this.newTodoText();
    if (text.trim()) {
      this.todoService.addTodo(text);
      this.newTodoText.set('');
    }
  }
}
