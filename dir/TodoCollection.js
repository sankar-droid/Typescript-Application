import { TodoItem } from "./TodoItem.js";
export class TodoCollection {
    username;
    todoItems;
    nextId = 1;
    itemMap = new Map();
    constructor(username, todoItems = []) {
        this.username = username;
        this.todoItems = todoItems;
        todoItems.forEach(item => this.itemMap.set(item.id, item));
    }
    addTodo(task) {
        while (this.getTodoById(this.nextId)) {
            this.nextId++;
        }
        this.todoItems.push(new TodoItem(this.nextId, task));
        this.itemMap.set(this.nextId, new TodoItem(this.nextId, task));
        return this.nextId;
    }
    getTodoById(id) {
        //return this.todoItems.find(item => item.id === id);
        return this.itemMap.get(id);
    }
    markComplete(id, completed) {
        const todoItem = this.getTodoById(id);
        if (todoItem) {
            todoItem.completed = completed;
        }
        let todoitem = this.itemMap.get(id);
        todoItem.completed = completed;
    }
    printtodoswithCompletestatus() {
        this.todoItems.forEach(u => {
            if (u.completed) {
                console.log(u);
            }
        });
    }
    printtodoMap() {
        this.itemMap.forEach((value, key, M) => {
            console.log(`map.get(${key})=${value.task}`); //closure 
        });
    }
    removeItems(id) {
        this.itemMap.delete(id);
    }
    removeCompleted() {
        this.itemMap.forEach(i => {
            if (i.completed) {
                this.itemMap.delete(i.id);
            }
        });
    }
    countingtheitems() {
        return {
            total: this.todoItems.length,
            incomplete: [...this.itemMap.values()].filter(u => !u.completed).length
        };
    }
    getTodoItems(includeComplete) {
        return [...this.itemMap.values()]
            .filter(item => includeComplete || !item.completed);
    }
}
