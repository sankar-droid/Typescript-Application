export class TodoItem {
    id;
    task;
    completed;
    constructor(id, task, completed = false) {
        this.id = id;
        this.task = task;
        this.completed = completed;
    }
    printdetails() {
        console.log(` The ${this.task} with ${this.id} is in the status of ${(this.completed ? "completed" : "pending")}`);
    }
}
