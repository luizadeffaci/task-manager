const TaskManager = require("../src/TaskManager");

describe ("TaskManager class", () => {
  test ("should start with an empty tasks array", () => {
   const manager = new TaskManager();

   expect(manager.tasks).toEqual([]);
  })
})


describe ("addTask", () => {
  test("should add new tasks with the correct data", () => {
    const manager = new TaskManager ();
    manager.addTask("Title", "Description");

    expect (manager.tasks.length).toBe(1);
    expect(manager.tasks[0].title).toBe("Title");
    expect(manager.tasks[0].description).toBe("Description");
  })
})


describe ("removeTask", () => {
  test("should remove the task from the array", () => {
    const manager = new TaskManager();
    const task = manager.addTask("Teams Meeting", "Create a Teams Meeting request");
    manager.removeTask(task.id);

    expect(manager.tasks.length).toBe(0);
  })
})


describe("getAllTasks", () => {
  test("should return all the tasks from the array", () => {
    const manager = new TaskManager();
    manager.addTask("Read emails", "Open my inbox and read all my emails");
    manager.addTask("New page", "Create a new page for a new product");

    const allTasks = manager.getAllTasks();

    expect(allTasks.length).toBe(2);
    expect(allTasks[0].title).toBe("Read emails");
    expect(allTasks[0].description).toBe("Open my inbox and read all my emails");
    expect(allTasks[1].title).toBe("New page");
    expect(allTasks[1].description).toBe("Create a new page for a new product");
  })
})


describe("filterByStatus", () => {
  test("should return only tasks matching the given status", () => {
    const manager = new TaskManager();
    
    const task1 = manager.addTask("Read emails", "open my inbox and read all my emails");
    const task2 = manager.addTask("New page", "Create a new page for a new product");
    const task3 = manager.addTask("Team Meeting", "Create a Teams Meeting request");

    task3.markAsComplete ();

    const completedTasks = manager.filterByStatus("completed");
    const pendingTasks = manager.filterByStatus("pending");
    const inProgressTask = manager.filterByStatus("in-progress");

    expect(completedTasks.length).toBe(1);
    expect(completedTasks[0].title).toBe("Team Meeting");
    expect(pendingTasks.length).toBe(2);
  })
})


