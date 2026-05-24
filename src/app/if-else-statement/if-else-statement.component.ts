import { Component } from '@angular/core';

@Component({
  selector: 'app-if-else-statement',
  imports: [],
  templateUrl: './if-else-statement.component.html',
  styleUrl: './if-else-statement.component.css'
})
export class IfElseStatementComponent {
  display=false;


  toggleFeature(){
    this.display=!this.display;
  }
}
