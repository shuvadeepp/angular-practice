import { Component } from '@angular/core';

@Component({
  selector: 'app-switch-statement',
  imports: [],
  templateUrl: './switch-statement.component.html',
  styleUrl: './switch-statement.component.css'
})
export class SwitchStatementComponent {
  color: string = 'red';
  searchVal: string = '';
  
  onSelectColor(event: any){
    // console.log("event :::", event.target.value)
    this.color=event.target.value;
    // console.log("this.color :::", this.color)
  }

  handleTypeColor(event: any){
    this.searchVal=event.target.value;
    // console.log("this.searchVal :::", this.searchVal)
  }

  handleSearch(){
    let arrColor: any = { '1': 'red', '2': 'green', '3': 'yellow' };
   
    // this.color=arrColor[this.searchVal] || '';
    this.color=this.searchVal || '';
    // console.log("colorrr :::", this.color)
  }
}
