import { Component } from '@angular/core';

@Component({
  selector: 'app-twoway-binding',
  imports: [],
  templateUrl: './twoway-binding.component.html',
  styleUrl: './twoway-binding.component.css'
})
export class TwowayBindingComponent {
  name='shuvadeep';
  change_name(event: Event){
    const val = (event.target as HTMLInputElement).value;
    console.log(val)
    this.name=val
  }
}
