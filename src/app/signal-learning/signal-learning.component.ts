import { Component, effect, Signal, signal, WritableSignal, computed } from '@angular/core';

@Component({
  selector: 'app-signal-learning',
  imports: [],
  templateUrl: './signal-learning.component.html',
  styleUrl: './signal-learning.component.css'
})
export class SignalLearningComponent {
  /* count=signal(0); 
  x:number=20;

  constructor(){
    effect(()=>{
      // console.log(this.x);
      console.log(this.count());
      
    })
  }

  handleUpdateValue(value:string){
    // this.x=30;
    if(value == 'inc'){
      if(this.count() < 5){
        this.count.set(this.count()+1);
      }
      
    } else {
      if(this.count() > 0){
        this.count.set(this.count()-1);
      } 

    }   
  }*/

  data: WritableSignal<Number | String> = signal(10);

  // count: Signal<Number> = computed(()=>200) 

  updateSignal(){
    this.data.set("Hello");
    // this.count.set(20)
  }


}
