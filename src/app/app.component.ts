import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatMessageComponent } from './components/chat-message/chat-message.component';
import { ChatInputComponent } from './components/chat-input/chat-input.component';
import { ChatService } from './services/chat.service';
import { Message } from './models/message.models';
import { HttpClientModule } from '@angular/common/http';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule, ChatMessageComponent, ChatInputComponent],
  providers: [ChatService],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  messages: Message[] = [];
  isLoading = false;
  sessionId = uuidv4();

  constructor(private chatService: ChatService) {}

  handleSend(input: string) {
    this.messages.push({ role: 'user', content: input });
    this.isLoading = true;

    this.chatService.sendMessage(this.sessionId, input)
      .subscribe(res => {
        this.messages.push({ role: 'assistant', content: res.reply });
        this.isLoading = false;
      });
  }
}
