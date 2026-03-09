import {TodoItem} from "./TodoItem.js"

type noOfItems={
	total:number;
    incomplete:number;	
}
export class TodoCollection{
	
       private nextId:number=1;
	   protected itemMap:Map<number,TodoItem>=new Map<number,TodoItem>();
	   
	   constructor(public username:string,public todoItems:TodoItem[]=[])
	   {
		  todoItems.forEach(item=>this.itemMap.set(item.id,item));
	   }
		   
		addTodo(task: string): number|undefined {
				while (this.getTodoById(this.nextId)) {
				this.nextId++;
				
			}
			this.todoItems.push(new TodoItem(this.nextId, task));
			this.itemMap.set(this.nextId,new TodoItem(this.nextId, task));
			return this.nextId;
		}
		getTodoById(id: number) : TodoItem {
		//return this.todoItems.find(item => item.id === id);
		return this.itemMap.get(id);
		}
		markComplete(id: number, completed: boolean) {
			const todoItem = this.getTodoById(id);
			if (todoItem) {
			todoItem.completed = completed;
			
		}
		   let todoitem=this.itemMap.get(id);
		   todoItem.completed=completed;
	    }
		printtodoswithCompletestatus(){
         this.todoItems.forEach(u=>{
			 
			 if(u.completed)
			 {
				 console.log(u);
			 }
			 
		 });
		}
		 
		 printtodoMap()
		 {
			 
			 this.itemMap.forEach((value:TodoItem,key,M)=>{
				 
				 
					 console.log(`map.get(${key})=${value.task}`);  //closure 
				 		
	       });
		 }
		 
		 removeItems(id:number)
		 {
		    this.itemMap.delete(id);	 
			 
		 }
		 
		 removeCompleted()
		 {
		    this.itemMap.forEach(i=>{
                if(i.completed)
				{
					this.itemMap.delete(i.id);
				}
 
			});	
            			
		 }
		 countingtheitems():noOfItems{
			 
            return {
			   total:this.todoItems.length,
                incomplete:[...this.itemMap.values()].filter(u=>!u.completed).length		   
			}
		
		 }
		 
	    getTodoItems(includeComplete: boolean): TodoItem[] {
				return [...this.itemMap.values()]
				.filter(item => includeComplete || !item.completed);
		}
		 
		 
}
	