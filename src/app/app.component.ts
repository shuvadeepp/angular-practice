import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EventHandlingComponent } from './event-handling/event-handling.component';
import { IfElseStatementComponent } from './if-else-statement/if-else-statement.component';
import { ElseIfConditionComponent } from './else-if-condition/else-if-condition.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EventHandlingComponent, IfElseStatementComponent, ElseIfConditionComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'learning_';
}
