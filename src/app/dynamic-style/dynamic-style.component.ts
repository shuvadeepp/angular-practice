import { Component } from '@angular/core';

@Component({
  selector: 'app-dynamic-style',
  imports: [],
  templateUrl: './dynamic-style.component.html',
  styleUrl: './dynamic-style.component.css'
})
export class DynamicStyleComponent {
  bgColor: string='green'
  txtColor='white'

  handleTxtColor(){
    this.bgColor = this.bgColor === 'green' ? 'red' : 'green'; 
  }
}
