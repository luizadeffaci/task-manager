const express = require ("express");

const app = express();

const TaskManager = require("./TaskManager");
const manager = new TaskManager();
app.use(express.json());

app.get("/api/tasks", (req, res) => {
  const tasks = manager.getAllTasks();
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const { title , description } = req.body;
  const newTask = manager.addTask(title, description);
  res.status(201).json(newTask);
});

app.delete("/api/tasks/:id", (req, res) => {
  const id = req.params.id;
  manager.removeTask(id);
  res.status(200).json({ message: "Task removed!" });
})

app.listen(3000, () => {
 console.log("server running: http://localhost:3000");
});