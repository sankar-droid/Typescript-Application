import { TodoItem } from "./TodoItem.js";
type noOfItems = {
    total: number;
    incomplete: number;
};
export declare class TodoCollection {
    username: string;
    todoItems: TodoItem[];
    private nextId;
    private itemMap;
    constructor(username: string, todoItems?: TodoItem[]);
    addTodo(task: string): number;
    getTodoById(id: number): TodoItem;
    markComplete(id: number, completed: boolean): void;
    printtodoswithCompletestatus(): void;
    printtodoMap(): void;
    removeItems(id: number): void;
    removeCompleted(): void;
    countingtheitems(): noOfItems;
}
export {};
