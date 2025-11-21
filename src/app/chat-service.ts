import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private hubConnection!: signalR.HubConnection;

  // Start the SignalR connection
  public startConnection(): void {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl('http://localhost:5137/chat') // backend hub URL
      .withAutomaticReconnect()
      .build();

    this.hubConnection
      .start()
      .then(() => console.log('SignalR connection started'))
      .catch(err => console.error('Error while starting connection: ' + err));
  }

  // Listen for incoming messages
  public addMessageListener(callback: (user: string, message: string) => void): void {
    this.hubConnection.on('ReceiveMessage', (user: string, message: string) => {
      callback(user, message);
    });
  }

  // Listen for chat history when user connects
  public addHistoryListener(callback: (messages: any[]) => void): void {
    this.hubConnection.on('LoadChatHistory', (messages: any[]) => {
      callback(messages);
    });
  }

  // Send a message to the hub
  public sendMessage(user: string, message: string): void {
    this.hubConnection.invoke('SendMessage', user, message)
      .catch(err => console.error(err));
  }
}
