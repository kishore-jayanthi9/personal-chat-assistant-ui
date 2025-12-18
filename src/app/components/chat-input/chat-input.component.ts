import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './chat-input.component.html',
  styleUrls: ['./chat-input.component.scss']
})
export class ChatInputComponent {
  input = '';
  @Output() sendMessage = new EventEmitter<string>();

  send() {
    if (!this.input.trim()) return;
    this.sendMessage.emit(this.input);
    this.input = '';
  }
}
