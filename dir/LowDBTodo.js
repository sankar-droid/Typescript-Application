import { LowSync } from 'lowdb';
import { JSONFileSync } from 'lowdb/node';
import { TodoItem } from './TodoItem.js';
import { TodoCollection } from "./TodoCollection.js";
export class LowDBTodo extends TodoCollection {
    username;
    todoItems;
    database;
    constructor(username, todoItems = []) {
        super(username, []);
        this.username = username;
        this.todoItems = todoItems;
        const adaptor = new JSONFileSync('todos.json');
        this.database = new LowSync(adaptor);
        this.database.read();
        if (this.database.data === null) {
            this.database.data = { tasks: todoItems };
            this.database.write();
            todoItems.forEach(item => this.itemMap.set(item.id, item));
        }
        else {
            const { tasks } = this.database.data;
            tasks.forEach(item => this.itemMap.set(item.id, new TodoItem(item.id, item.task, item.completed)));
        }
    }
    addTodo(task) {
        const result = super.addTodo(task);
        this.storetasks();
        return result;
    }
    markComplete(id, completed) {
        super.markComplete(id, completed);
        this.storetasks();
    }
    removeCompleted() {
        super.removeCompleted();
        this.storetasks();
    }
    storetasks() {
        this.database.data.tasks = [...this.itemMap.values()];
        this.database.write();
    }
}
