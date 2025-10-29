import { Injectable, signal, computed } from '@angular/core';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos = signal<Todo[]>([]);
  private nextId = signal(1);

  // Computed values
  allTodos = computed(() => this.todos());
  activeTodos = computed(() => this.todos().filter(t => !t.completed));
  completedTodos = computed(() => this.todos().filter(t => t.completed));
  activeCount = computed(() => this.activeTodos().length);

  constructor() {
    // Load todos from localStorage
    this.loadFromStorage();
  }

  addTodo(text: string): void {
    if (text.trim()) {
      const newTodo: Todo = {
        id: this.nextId(),
        text: text.trim(),
        completed: false,
        createdAt: new Date()
      };
      this.todos.update(todos => [...todos, newTodo]);
      this.nextId.update(id => id + 1);
      this.saveToStorage();
    }
  }

  toggleTodo(id: number): void {
    this.todos.update(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
    this.saveToStorage();
  }

  deleteTodo(id: number): void {
    this.todos.update(todos => todos.filter(todo => todo.id !== id));
    this.saveToStorage();
  }

  clearCompleted(): void {
    this.todos.update(todos => todos.filter(todo => !todo.completed));
    this.saveToStorage();
  }

  private saveToStorage(): void {
    localStorage.setItem('todos', JSON.stringify(this.todos()));
    localStorage.setItem('nextId', this.nextId().toString());
  }

  private loadFromStorage(): void {
    const stored = localStorage.getItem('todos');
    const storedId = localStorage.getItem('nextId');
    
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        this.todos.set(parsed.map((t: any) => ({
          ...t,
          createdAt: new Date(t.createdAt)
        })));
      } catch (e) {
        console.error('Error loading todos:', e);
      }
    }
    
    if (storedId) {
      this.nextId.set(parseInt(storedId, 10));
    }
  }
}
