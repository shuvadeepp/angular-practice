import { Component } from '@angular/core';

@Component({
  selector: 'app-event-handling',
  imports: [],
  templateUrl: './event-handling.component.html',
  styleUrl: './event-handling.component.css'
})
export class EventHandlingComponent {

  handleClickEvent(event: any){
    console.log("What is Type! :::", event.type);
    console.log("What is Target! ::: ", event.target);
  }
}
