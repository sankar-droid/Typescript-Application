
import {TodoItem} from "./TodoItem.js"
import {TodoCollection} from "./TodoCollection.js"
import{LowDBTodo} from "./LowDBTodo.js"
import inquirer from "inquirer";
let todos:TodoItem[]=[
new TodoItem(1,"Wake up at 6 am"),new TodoItem(2,"Do exercise"), new TodoItem(3,"Have shower")];

//let todocollection=new TodoCollection("Sankar", todos);
let todocollection:TodoCollection=new LowDBTodo("Sankar",todos);

let nextid=todocollection.addTodo("Have breakfast");
let Lasttodoitem=todocollection.getTodoById(nextid);
todocollection.markComplete(nextid,true);
Lasttodoitem.printdetails();
todocollection.printtodoswithCompletestatus();
todocollection.printtodoMap();
//todocollection.removeCompleted();
//todocollection.printtodoMap();
console.log(todocollection.countingtheitems());
/*
let showCompleted=true;
enum Commands {
Add="Add task",
Toggle="show/hide",
Quit = "Quit",
Completed="completed"
}
function DisplayTodoLists(){
console.log(`${todocollection.username} list: `+`${todocollection.countingtheitems().incomplete} items to do`);	
}

function promptComplete(){
   console.clear();
   const answer=inquirer.prompt({
	   type:"checkbox",
       name:"markcomplete",
       choices:todocollection.getTodoItems(showCompleted).map(item =>
({name: item.task, value: item.id, checked: item.completed}))         
	   
   }).then(answers => {
let completedTasks = answers["markcomplete"];
todocollection.getTodoItems(true).forEach(item =>
todocollection.markComplete(item.id,
completedTasks.include(item.id)));
promptUser();
});
	
}
function promptAdd(){
 console.clear();
 const answer=inquirer.prompt({
	type:"input",
    name:"Task",
    message:"Enter new task"	
	 
 }).then(answer=>{
	 if(answer["Task"]!=="")
	 {
		 todocollection.addTodo(answer["Task"]);
	 }	 
	 promptUser();
 });
 
	
}
function promptUser(): void {
console.clear();
DisplayTodoLists();
inquirer.prompt({
type: "list",
name: "command",
message: "Choose option",
choices: Object.values(Commands),
//badProperty: true
}).then(answers => {
switch (answers["command"]) {
case Commands.Toggle:
showCompleted = !showCompleted;
promptUser();
break;
case Commands.Add:
promptAdd();
break;
case Commands.Completed:
if (todocollection.countingtheitems().incomplete > 0) {
promptComplete();
} 
break;

}});
}

promptUser();
*/
/*
const answers = await inquirer.prompt([
  {
    type: 'input',
    name: 'first_name',
    message: "What's your first name",
  },
  {
    type: 'input',
    name: 'last_name',
    message: "What's your last name",
    default() {
      return 'Doe';
    },
  },
  {
    type: 'input',
    name: 'fav_color',
    message: "What's your favorite color",
    transformer(color: string, { isFinal }: { isFinal: boolean }) {
      if (isFinal) {
        return color + '!';
      }

      return color;
    },
  },
  {
    type: 'input',
    name: 'phone',
    message: "What's your phone number",
    validate(value: string) {
      const pass = value.match(
        /^([01])?[\s.-]?\(?(\d{3})\)?[\s.-]?(\d{3})[\s.-]?(\d{4})\s?((?:#|ext\.?\s?|x\.?\s?)(?:\d+)?)?$/i,
      );
      if (pass) {
        return true;
      }

      return 'Please enter a valid phone number';
    },
  },
]);

console.log(JSON.stringify(answers, null, '  '));



function promptCheckbox(){
	
	const answers=inquirer.prompt({
		
		type:"checkbox",
       name:"markcomplete",
       choices:todocollection.getTodoItems(showCompleted).map(item=>item.task.trim())        
}).then(answers=>{
console.log(Array.isArray(answers["markcomplete"]));
      todocollection.getTodoItems(true).forEach(item=>{	
	    todocollection.markComplete(item.id,answers["markcomplete"].includes(item.task.trim()))
})});

  
	
}
*/


//2 softwares  Backend NodeJs, pipeline .NET 
//virtualclinic - React frontend
//cloud- gcp
//DB - Postgres, MSSQL, Athena ehr
//Lodus software - Nest.js 