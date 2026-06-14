class Task {
  constructor (title, description) {
    this.id = Date.now ();
    this.title = title;
    this.description = description;
    this.completed = false;
    this.createdAt = new Date ();
  }

  // Mark as Completed
  markedAsComplete () {
    this.completed = true;
  }

  // Mark as Pending
  markedAsPending () {
    this.completed = false;
  }

  // Update Title and/or Description
  update (newTitle, newDescription) {
    if (newTitle) this.title = newTitle;
    if (newDescription) this.description = newDescription;
  }
}

module.exports = Task;

