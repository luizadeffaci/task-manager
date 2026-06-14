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

  getCompletedTasks () {
    return this.tasks.filter(task => task.completed === true);
  }

  getPendingTasks () {
    return this.tasks.filter(task => task.completed === false);
  }
}

module.exports = TaskManager;
