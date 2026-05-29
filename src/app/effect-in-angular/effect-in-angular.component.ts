import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-effect-in-angular',
  imports: [],
  templateUrl: './effect-in-angular.component.html',
  styleUrl: './effect-in-angular.component.css'
})
export class EffectInAngularComponent {
  username = signal('shuvadeep')
  count=signal(0);
  displayheading=false;


  constructor(){
    effect(()=>{
      console.log(this.username());
        if(this.count() == 2){
            this.displayheading=true
            setTimeout(() => {
              this.displayheading=false;
            }, 2000);
        } else{
          this.displayheading=false;
        }
    })
  }


  togglevalue(){
    this.count.set(this.count()+1)
    this.displayheading=!this.displayheading;
  }
}
