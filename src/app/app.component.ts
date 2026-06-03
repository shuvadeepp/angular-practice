import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { ProfileComponent } from './profile/profile.component';
import { CounterAppComponent } from './counter-app/counter-app.component';
import { EventHandlingComponent } from './event-handling/event-handling.component';
import { SwitchStatementComponent } from './switch-statement/switch-statement.component';
import { ForLoopStatementComponent } from './for-loop-statement/for-loop-statement.component';
import { SignalLearningComponent } from './signal-learning/signal-learning.component';
import { EffectInAngularComponent } from './effect-in-angular/effect-in-angular.component';
import { LoopContextualComponent } from './loop-contextual/loop-contextual.component';
import { TwowayBindingComponent } from './twoway-binding/twoway-binding.component';
import { ToDoListAppComponent } from './to-do-list-app/to-do-list-app.component';
import { DynamicStyleComponent } from './dynamic-style/dynamic-style.component';
import { DirectiveComponent } from './directive/directive.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoginComponent, SignUpComponent, ProfileComponent, CounterAppComponent, EventHandlingComponent, SwitchStatementComponent, ForLoopStatementComponent, SignalLearningComponent, EffectInAngularComponent, LoopContextualComponent, TwowayBindingComponent, ToDoListAppComponent, DynamicStyleComponent, DirectiveComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  // title = 'Shuvadeep1';

  // handleClickEvent(){
  //   console.log("Function called!")
  //   this.otherFunc()
  // }

  // otherFunc(){
  //   console.log("other Func")
  // }

  name:String|number = "Shuvadeep";
  other:any=true;

  updateName(){
    // this.name="rita"
    this.name=20
    this.other="shuv"
  }

  // updateVar(){
  //   let x =130;
  // }

  calc(value_one:number, value_two:number){
    console.log(value_one + value_two)
  }
}
