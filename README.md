# 📋 Task Manager — Full-Stack Application
 
A full-stack task management application built with JavaScript, Node.js, and Express. Designed with Object-Oriented Programming principles and fully covered by unit tests using Jest.
 
> 🚧 **Project in active development** — Core domain logic and test suite are complete. REST API and frontend UI are currently being implemented.
 
---
 
## ✨ Features
 
### ✅ Done
- [x] `Task` class with full lifecycle control (`pending` → `in-progress` → `completed`)
- [x] `TaskManager` class with add, remove, filter, and list operations
- [x] Unit tests with **Jest** covering all core methods — including state transition tests
- [x] OOP design with encapsulated state and clear responsibilities
### 🔨 In Progress
- [ ] REST API with Express (`GET`, `POST`, `PUT`, `DELETE`)
- [ ] Data persistence with JSON file storage
- [ ] Frontend UI with HTML/CSS and vanilla JavaScript
- [ ] Filter tasks by status on the client side
---
 
## 🧠 Object-Oriented Design
 
### `Task`
 
Represents a single task entity. Encapsulates its own state and exposes methods to transition it through its lifecycle.
 
```javascript
class Task {
  constructor(title, description) {
    this.id = Date.now();
    this.title = title;
    this.description = description;
    this.status = 'pending'; // 'pending' | 'in-progress' | 'completed'
    this.createdAt = new Date();
  }
 
  markAsComplete()    { this.status = 'completed'; }
  markAsInProgress()  { this.status = 'in-progress'; }
  markAsPending()     { this.status = 'pending'; }
 
  update(newTitle, newDescription) {
    if (newTitle) this.title = newTitle;
    if (newDescription) this.description = newDescription;
  }
}
```
 
### `TaskManager`
 
Acts as the application's domain layer. Manages a collection of `Task` instances and exposes operations to manipulate and query them.
 
```javascript
class TaskManager {
  constructor() {
    this.tasks = [];
  }
 
  addTask(title, description) { ... }   // creates and stores a new Task
  removeTask(id) { ... }                // removes task by id
  getAllTasks() { ... }                  // returns full task list
  filterByStatus(status) { ... }        // returns tasks matching the given status
}
```
 
---
 
## 🧪 Testing
 
Tests are written with **Jest** and cover the full business logic of both classes.
 
```bash
npm test
```
 
### 📝 What's tested
 
**`Task` class**
- Creates a task with correct default properties
- `markAsComplete()` updates status to `'completed'`
- `markAsInProgress()` updates status to `'in-progress'`
- `markAsPending()` transitions status from `'completed'` back to `'pending'`
- `update()` updates title and description correctly
**`TaskManager` class**
- Starts with an empty task list
- `addTask()` adds a task with the correct data
- `removeTask()` removes the correct task by id
- `getAllTasks()` returns all tasks in the list
- `filterByStatus()` returns only tasks matching the given status
---
 
## 🏗️ Architecture Overview
 
```
task-manager/
├── src/
│   ├── Task.js               # Task entity class
│   ├── TaskManager.js        # Business logic layer
│   ├── routes/
│   │   └── tasks.js          # REST API endpoints (in progress)
│   └── server.js             # Express app entry point (in progress)
├── tests/
│   ├── Task.test.js          # Unit tests for Task class
│   └── TaskManager.test.js   # Unit tests for TaskManager class
├── public/                   # Frontend UI (in progress)
└── package.json
```
 
---
 
## 🛠️ Tech Stack
 
| Layer | Technology |
|---|---|
| 💻 Language | JavaScript (ES6+) |
| ⚙️ Backend | Node.js + Express |
| 🎨 Frontend | HTML, CSS, Vanilla JS |
| 🧪 Testing | Jest |
| 💾 Data | JSON file storage |
 
---
 
## 🚀 Getting Started
 
### Prerequisites
 
- Node.js v18+
- npm
### Installation
 
```bash
git clone https://github.com/your-username/task-manager.git
cd task-manager
npm install
```
 
### Run the server
 
```bash
npm start
```
 
### Run tests
 
```bash
npm test
```
 
---
 
## 📡 API Endpoints *(in progress)*
 
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/tasks` | List all tasks |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task |
 
---
 
## 💡 Motivation
 
This project was built to practice full-stack JavaScript development with a focus on clean architecture, OOP principles, and test-driven thinking — skills directly applicable to both software development and QA engineering roles.
 
---
