const Task = require("./Task");

class TaskManager {
  constructor() {
    this.tasks = [];
  }
 
  addTask (title, description) {
    const newTask = new Task(title, description);
    this.tasks.push(newTask);
    return newTask;
  }

  removeTask (id) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  getAllTasks () {
    return this.tasks;
  }

  filterByStatus (status) {
    return this.tasks.filter(task => task.status === status);
  }
}

module.exports = TaskManager;
