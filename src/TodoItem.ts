
export class TodoItem{

    constructor(public id:number, public task:string, public completed:boolean=false)
	{


    }	
    
    printdetails():void{

       console.log(` The ${this.task} with ${this.id} is in the status of ${(this.completed? "completed":"pending")}`);
    }		
	
	
	
}


