# Quick Todo & Pomodoro App

A minimalist Angular application that combines a todo list with an integrated Pomodoro timer to help you stay focused and productive.

![App Screenshot](https://github.com/user-attachments/assets/d257b3c4-c874-4719-8ba1-81963a362193)

## Features

### Todo List
- ✅ Add, complete, and delete tasks
- ✅ Track active and completed tasks
- ✅ Clear completed tasks in one click
- ✅ Persistent storage using localStorage
- ✅ Clean, minimalist UI

### Pomodoro Timer
- ⏱️ 25-minute work sessions
- ☕ 5-minute short breaks
- 🌴 15-minute long breaks
- ▶️ Start/Pause/Reset controls
- 📊 Session completion tracking
- 🔔 Browser notifications when sessions complete
- 💾 State persistence across page refreshes

## Technology Stack

- **Angular 20.3** - Latest version with standalone components
- **TypeScript 5.9** - Type-safe development
- **Angular Signals** - Modern reactive state management
- **CSS3** - Minimalist gradient styling
- **localStorage** - Client-side data persistence

## Getting Started

### Prerequisites
- Node.js 20.x or higher
- npm 10.x or higher

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Callypige/QuickTodoAppWithAngular.git
cd QuickTodoAppWithAngular/todo-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:4200/`

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Usage

### Managing Tasks
1. Type your task in the input field
2. Press Enter or click "Add" to create a new task
3. Click the checkbox to mark a task as complete
4. Click the × button to delete a task
5. Use "Clear completed" to remove all finished tasks

### Using the Pomodoro Timer
1. Select your timer mode (Work, Short Break, or Long Break)
2. Click "Start" to begin the countdown
3. Click "Pause" to pause the timer
4. Click "Reset" to reset the current session
5. Receive notifications when sessions complete
6. Timer automatically switches to break after work sessions

## Project Structure

```
todo-app/
├── src/
│   ├── app/
│   │   ├── app.ts                    # Main app component
│   │   ├── app.html                  # App template
│   │   ├── app.css                   # App styles
│   │   ├── todo-list.component.ts    # Todo list component
│   │   ├── pomodoro.component.ts     # Pomodoro timer component
│   │   └── todo.service.ts           # Todo state management service
│   ├── styles.css                    # Global styles
│   └── index.html                    # Main HTML file
├── angular.json                      # Angular configuration
├── package.json                      # Dependencies
└── README.md                         # This file
```

## Code Best Practices

This project demonstrates modern Angular best practices:
- **Standalone Components** - No NgModule required
- **Signal-based State** - Reactive state management with Angular signals
- **Component Composition** - Modular, reusable components
- **Service Layer** - Centralized business logic
- **TypeScript Strict Mode** - Type safety throughout
- **Minimal Dependencies** - Lean and focused codebase

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

*Note: Browser notifications require user permission.*

## License

This project is open source and available under the MIT License.