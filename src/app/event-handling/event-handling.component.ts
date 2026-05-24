import { Component } from '@angular/core';

@Component({
  selector: 'app-event-handling',
  imports: [],
  templateUrl: './event-handling.component.html',
  styleUrl: './event-handling.component.css'
})
export class EventHandlingComponent {
  handleEvent(event: Event){
    console.log("function called!", (event.target as HTMLInputElement).value)
  }
  name = '';
  tempName = '';
  email = '';

  getName(event: Event){
    this.tempName = (event.target as HTMLInputElement).value;
      
  }


  handleSubmit(){
    this.name=this.tempName;
    console.log("Submitted Name:", this.name);
  }

  getEmail(val: string){
    console.log(val);
    this.email=val;
  }

  setEmail(){
    this.email='default@gmail.com';
  }
}
