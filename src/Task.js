class Task {
  constructor (title, description) {
    this.id = Date.now();
    this.title = title;
    this.description = description;
    this.status = "pending";
    this.createdAt = new Date();
  }

  // Mark as Completed
  markAsComplete () {
    this.status = "completed";
  }

  // Mark as In Progress
  markAsInProgress () {
    this.status = "in-progress";
  }

  // Mark as Pending
  markAsPending () {
    this.status = "pending";
  }

  // Update Title and/or Description
  update (newTitle, newDescription) {
    if (newTitle) this.title = newTitle;
    if (newDescription) this.description = newDescription;
  }
}

module.exports = Task;

