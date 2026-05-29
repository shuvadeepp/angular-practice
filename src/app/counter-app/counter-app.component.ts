import { Component } from '@angular/core';

@Component({
  selector: 'app-counter-app',
  imports: [],
  templateUrl: './counter-app.component.html',
  styleUrl: './counter-app.component.css'
})
export class CounterAppComponent {
  count=0;
  /* handleIncriment(): void {
    if(this.count < 10){
      this.count = this.count + 1;
    }
  }

  handleDecriment(): void {
    if(this.count > 0){
      this.count = this.count - 1;
    }
  }

  handleReset(){
    this.count = 0;
  } */

  handleComponent(val:String){
    if(val == 'incriment'){
      if(this.count < 10){
        this.count = this.count + 1;
      }
    } else if(val == 'decriment'){
      if(this.count > 0){
        this.count = this.count - 1;
      }
    } else if(val == 'reset'){
      this.count = 0;
    }
  }
}
