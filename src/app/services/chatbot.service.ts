import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject, BehaviorSubject, timer } from 'rxjs';
import { io, Socket } from 'socket.io-client';

export interface ChatMessage {
  text: string;
  timestamp: string;
  suggestions?: string[];
  ecoTip?: string;
  isUser?: boolean;
}

export interface ChatResponse {
  response: string;
  suggestions?: string[];
  ecoTip?: string;
  timestamp: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChatbotService {
  private socket!: Socket;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectInterval = 3000;

  private readonly serverUrl = 'http://localhost:3000';
  
  private messagesSubject = new BehaviorSubject<ChatMessage[]>([]);
  public messages$ = this.messagesSubject.asObservable();
  
  private connectionStatusSubject = new BehaviorSubject<boolean>(false);
  public connectionStatus$ = this.connectionStatusSubject.asObservable();

  private errorSubject = new BehaviorSubject<string | null>(null);
  public error$ = this.errorSubject.asObservable();

  constructor(private http: HttpClient) {
    this.initializeSocket();
    this.addWelcomeMessage();
  }

  private addWelcomeMessage(): void {
    const welcomeMessage: ChatMessage = {
      text: "Hello! I'm GIA, your eco-friendly assistant. I'm here to help you make sustainable choices and learn about environmental conservation. How can I help you today?",
      timestamp: new Date().toISOString(),
      isUser: false,
      ecoTip: "Did you know? Small daily actions like using reusable bags can prevent hundreds of plastic bags from ending up in landfills each year!",
      suggestions: [
        "How can I reduce my carbon footprint?",
        "What are some eco-friendly products I should consider?",
        "Tell me about renewable energy options"
      ]
    };
    
    this.messagesSubject.next([welcomeMessage]);
  }

  private initializeSocket(): void {
    try {
      this.socket = io(this.serverUrl, {
        timeout: 5000,
        autoConnect: true,
        reconnection: true,
        reconnectionAttempts: this.maxReconnectAttempts,
        reconnectionDelay: this.reconnectInterval
      });

      this.socket.on('connect', () => {
        console.log('Connected to chatbot server');
        this.connectionStatusSubject.next(true);
        this.errorSubject.next(null);
        this.reconnectAttempts = 0;
      });

      this.socket.on('disconnect', (reason) => {
        console.log('Disconnected from chatbot server:', reason);
        this.connectionStatusSubject.next(false);
        this.handleDisconnection(reason);
      });

      this.socket.on('connect_error', (error) => {
        console.error('Connection error:', error);
        this.connectionStatusSubject.next(false);
        this.errorSubject.next('Unable to connect to chat server. Please check your internet connection.');
        this.handleConnectionError();
      });

      this.socket.on('bot-message', (message: ChatMessage) => {
        const currentMessages = this.messagesSubject.value;
        this.messagesSubject.next([...currentMessages, { ...message, isUser: false }]);
      });

      this.socket.on('error', (error) => {
        console.error('Socket error:', error);
        this.errorSubject.next('Chat service error. Please try again.');
      });

    } catch (error) {
      console.error('Failed to initialize socket:', error);
      this.connectionStatusSubject.next(false);
      this.errorSubject.next('Failed to initialize chat service.');
    }
  }

  private handleDisconnection(reason: string): void {
    if (reason === 'io server disconnect') {
      // Server disconnected, try to reconnect
      this.attemptReconnection();
    }
  }

  private handleConnectionError(): void {
    this.attemptReconnection();
  }

  private attemptReconnection(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
      
      timer(this.reconnectInterval).subscribe(() => {
        if (!this.socket.connected) {
          this.socket.connect();
        }
      });
    } else {
      this.errorSubject.next('Unable to connect to chat server after multiple attempts. Please refresh the page.');
    }
  }

  sendMessage(message: string, sessionId?: string): void {
    if (!message.trim()) {
      return;
    }

    // Add user message to the chat
    const userMessage: ChatMessage = {
      text: message,
      timestamp: new Date().toISOString(),
      isUser: true
    };
    
    const currentMessages = this.messagesSubject.value;
    this.messagesSubject.next([...currentMessages, userMessage]);

    // Try socket first, fallback to HTTP if not connected
    if (this.socket && this.socket.connected) {
      this.socket.emit('user-message', { message, sessionId });
    } else {
      // Fallback to HTTP API
      this.sendMessageHttp(message, sessionId).subscribe({
        next: (response) => {
          const botMessage: ChatMessage = {
            text: response.response,
            timestamp: response.timestamp,
            isUser: false,
            suggestions: response.suggestions,
            ecoTip: response.ecoTip
          };
          
          const updatedMessages = this.messagesSubject.value;
          this.messagesSubject.next([...updatedMessages, botMessage]);
        },
        error: (error) => {
          console.error('HTTP message failed:', error);
          this.addErrorMessage('Sorry, I couldn\'t process your message right now. Please try again.');
        }
      });
    }
  }

  private addErrorMessage(errorText: string): void {
    const errorMessage: ChatMessage = {
      text: errorText,
      timestamp: new Date().toISOString(),
      isUser: false
    };
    
    const currentMessages = this.messagesSubject.value;
    this.messagesSubject.next([...currentMessages, errorMessage]);
  }

  // Alternative HTTP method for sending messages
  sendMessageHttp(message: string, sessionId?: string): Observable<ChatResponse> {
    return this.http.post<ChatResponse>(`${this.serverUrl}/api/chat`, {
      message,
      sessionId
    });
  }

  // Check server health
  checkHealth(): Observable<any> {
    return this.http.get(`${this.serverUrl}/api/health`);
  }

  // Clear chat history
  clearMessages(): void {
    this.messagesSubject.next([]);
    this.addWelcomeMessage();
  }

  // Get current messages
  getCurrentMessages(): ChatMessage[] {
    return this.messagesSubject.value;
  }

  // Force reconnection
  forceReconnect(): void {
    if (this.socket) {
      this.reconnectAttempts = 0;
      this.socket.disconnect();
      this.socket.connect();
    }
  }

  // Disconnect socket when service is destroyed
  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
    }
  }
}