import {LowSync} from 'lowdb';
import {JSONFileSync} from 'lowdb/node';
import {TodoItem} from './TodoItem.js'
import {TodoCollection} from "./TodoCollection.js"

type todoschema={
   tasks:{id:number,task:string,completed:boolean   }[]
};

export class LowDBTodo extends TodoCollection{
      private database:	LowSync<todoschema>;
	  constructor(public username:string,public todoItems:TodoItem[]=[])
	  {
		  
		  super(username, []);
		  const adaptor=new JSONFileSync<todoschema>('todos.json');
		  this.database=new LowSync(adaptor);
		  
		  this.database.read();
		  
		  if(this.database.data === null)
		  {
            this.database.data={tasks:todoItems}
			this.database.write();
			todoItems.forEach(item=>this.itemMap.set(item.id,item));
			  
		  }
		  else
		  {
		     const{tasks}=this.database.data;
             tasks.forEach(item=>

                 this.itemMap.set(item.id,new TodoItem(item.id,item.task,item.completed)));			 
			  
		  }
		  
	  }
	  addTodo(task:string):number
	  {
        const result=super.addTodo(task);
         this.storetasks()
		 return result;
	  }
	  
	  markComplete(id:number,completed:boolean)
	  {
	    super.markComplete(id,completed);	   
		 this.storetasks()  
	  }
	  
	  removeCompleted()
	  {
		super.removeCompleted();
        this.storetasks()		
		  
	  }
	  
	  private storetasks()
	  {
	    this.database.data.tasks=[... this.itemMap.values()];
        this.database.write();		
		  
	  }
	
	
	
	
}

