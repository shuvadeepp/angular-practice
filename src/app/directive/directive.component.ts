import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core'; 

@Component({
  selector: 'app-directive',
  imports: [NgFor, NgIf],
  templateUrl: './directive.component.html',
  styleUrl: './directive.component.css'
})
export class DirectiveComponent {
  user = ['shuvadeep', 'rita'];

  txt=false;

}
