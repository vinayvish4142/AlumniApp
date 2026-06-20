import { Component } from '@angular/core';
import { MaterialModule } from '../../material/material.module';

@Component({
  selector: 'message-board',
  imports: [MaterialModule],
  templateUrl: './message-board.component.html',
  styleUrl: './message-board.component.css'
})
export class MessageBoardComponent {

}
