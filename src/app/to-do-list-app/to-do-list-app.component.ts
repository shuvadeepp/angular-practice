import { Component, OnInit  } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-to-do-list-app',
  imports: [FormsModule],
  templateUrl: './to-do-list-app.component.html',
  styleUrl: './to-do-list-app.component.css'
})
export class ToDoListAppComponent implements OnInit {

  task="";
  errMessage = "";
  taskList:{id: number, task:String}[] = [];
  removedTasks: { id: number, task: String }[] = [];


  saveToLocalStorage() {
    localStorage.setItem("taskList", JSON.stringify(this.taskList));
    localStorage.setItem("removedTasks", JSON.stringify(this.removedTasks));
  }

  ngOnInit() {
    const savedTasks = localStorage.getItem("taskList");
    const savedRemoved = localStorage.getItem("removedTasks");

    if (savedTasks) {
      this.taskList = JSON.parse(savedTasks);
    }
    if (savedRemoved) {
      this.removedTasks = JSON.parse(savedRemoved);
    }
  }

 /*  handleInputs(event: Event){
    
    let inputvalue = (event.target as HTMLInputElement).value;
    console.log(inputvalue)
    
  } */

  handleAddTask(){
    if(this.task.trim() == ''){ 
      this.errMessage="Task cannot be empty!"; 
      return; 
    }

    this.errMessage = "";
    this.taskList.push(
      {
        id: this.taskList.length+1,
        task: this.task
      }
    );
    
    this.task="";
    this.saveToLocalStorage();
    console.log(this.taskList[0]);
  }

  handleRemoveTask(taskIds: number){
    const removed = this.taskList.find((item)=>item.id==taskIds);
    // console.log("removed : ", removed);
    if(removed){
      this.removedTasks.push(removed)
      this.taskList = this.taskList.filter((item)=>item.id!=taskIds)
      this.saveToLocalStorage();
      // console.log("taskList : ", this.taskList);
    }
  }
  
  handleUndoTask(){

    if(this.removedTasks.length === 0) return;

    const lastRemove = this.removedTasks.pop();
    
    if(lastRemove){
      this.taskList.push(lastRemove);
      this.saveToLocalStorage();
      // console.log("UNDO:", this.taskList);
    }

  }
}
