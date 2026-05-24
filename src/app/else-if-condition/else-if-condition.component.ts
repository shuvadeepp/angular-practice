import { Component } from '@angular/core';

@Component({
  selector: 'app-else-if-condition',
  imports: [],
  templateUrl: './else-if-condition.component.html',
  styleUrl: './else-if-condition.component.css'
})
export class ElseIfConditionComponent {
  switch=1;
  colorSwitch(val:number){
    // this.switch=true;
    // alert(val)
    this.switch=val;
  }

  handleInput(event: Event){
    
      this.switch= parseInt((event.target as HTMLInputElement).value);
 
    
  }
}
