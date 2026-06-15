const Task = require("../src/Task");

describe ("Task class", () => {
  test ("should create a task with the correct default properties", () => {
    const task = new Task("Read my emails", "Read and reply to new emails");

    expect (task.title).toBe("Read my emails");
    expect (task.description).toBe("Read and reply to new emails");
    expect (task.status).toBe("pending");
    expect (typeof task.id).toBe("number");
    expect (task.createdAt).toBeInstanceOf(Date);

  });
});


describe ("markAsComplete", () => {
  test ("should mark the task as completed", () => {
    const task = new Task("Open DigitalApp", 
      "Work on open requests from the DigitalApp");
    task.markAsComplete();

    expect(task.status).toBe("completed");

  })
})


describe ("markAsInProgress", () => {
  test("should mark the task as in progress", () => {
    const task = new Task("Teams meeting", 
      "Create a Teams meeting request");
    task.markAsInProgress();

    expect(task.status).toBe("in-progress");
  })
})


describe ("markAsPending", () => {
  test ("should mark the task as pending", () => {
    const task = new Task("New Page", 
      "Create a new page for a new product"); 
    task.markAsComplete();
    task.markAsPending();

    expect(task.status).toBe("pending");
  })
}) 


describe ("update", () => {
  test ("should update the title and descriptions with the new ones", () => {
    const task = new Task("New brand review",
      "Review with the brand the new pages");
    task.update("Updated Title", "Updated Description");
    
    expect(task.title).toBe("Updated Title");
    expect(task.description).toBe("Updated Description");
  })
})



