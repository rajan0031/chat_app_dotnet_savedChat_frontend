import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChatService } from './chat-service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('Chat Client');

  messages: { user: string; text: string }[] = [];
  user = '';          // will be set dynamically
  message = '';
  userName: string = '';
  flag = 0;           // 0 = username screen, 1 = chatroom

  constructor(private chatService: ChatService) { }

  ngOnInit(): void {
    this.chatService.startConnection();

    // Listen for new messages
    this.chatService.addMessageListener((user, text) => {
      this.messages.push({ user, text });
    });

    // Load chat history when connected
    this.chatService.addHistoryListener((msgs) => {
      this.messages = msgs.map(m => ({ user: m.userName, text: m.messageText }));
    });
  }

  send(): void {
    if (this.message.trim()) {
      this.chatService.sendMessage(this.user, this.message);
      this.message = '';
    }
  }

  handleUserName(): void {
    if (this.userName && this.userName.trim()) {
      this.user = this.userName;   // assign entered username
      this.flag = 1;               // show chatroom
      console.log("The userName is ::", this.userName);
    }
  }
}
