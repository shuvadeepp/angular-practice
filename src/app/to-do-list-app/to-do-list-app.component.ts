import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-to-do-list-app',
  imports: [FormsModule],
  templateUrl: './to-do-list-app.component.html',
  styleUrl: './to-do-list-app.component.css'
})
export class ToDoListAppComponent {

  task="";
  taskList:{id: number, task:String}[] = [];
  removedTasks: { id: number, task: String }[] = [];

 /*  handleInputs(event: Event){
    
    let inputvalue = (event.target as HTMLInputElement).value;
    console.log(inputvalue)
    
  } */

  handleAddTask(){
    this.taskList.push(
      {
        id: this.taskList.length+1,
        task: this.task
      }
    );
    this.task="";
    console.log(this.taskList[0]);
  }

  handleRemoveTask(taskIds: number){
    const removed = this.taskList.find((item)=>item.id==taskIds);
    // console.log("removed : ", removed);
    if(removed){
      this.removedTasks.push(removed)
      this.taskList = this.taskList.filter((item)=>item.id!=taskIds)
      // console.log("taskList : ", this.taskList);
    }
  }
  
  handleUndoTask(){

    if(this.removedTasks.length === 0) return;

    const lastRemove = this.removedTasks.pop();
    
    if(lastRemove){
      this.taskList.push(lastRemove);
      console.log("UNDO:", this.taskList);
    }

  }
}
