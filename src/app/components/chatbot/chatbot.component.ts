import { Component, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { ChatbotService, ChatMessage } from '../../services/chatbot.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.scss']
})
export class ChatbotComponent implements OnInit, OnDestroy, AfterViewChecked {
  @ViewChild('messagesContainer', { static: false }) messagesContainer!: ElementRef;
  
  messages: ChatMessage[] = [];
  currentMessage: string = '';
  isConnected: boolean = false;
  isMinimized: boolean = true;
  currentError: string | null = null;
  isInitialized: boolean = false;
  
  private messagesSubscription?: Subscription;
  private connectionSubscription?: Subscription;
  private errorSubscription?: Subscription;

  constructor(
    private chatbotService: ChatbotService,
    private elementRef: ElementRef
  ) {}

  ngOnInit(): void {
    console.log('ChatbotComponent initializing...');
    
    this.messagesSubscription = this.chatbotService.messages$.subscribe(
      messages => {
        console.log('Received messages:', messages);
        this.messages = messages;
        this.scrollToBottom();
      }
    );
    
    this.connectionSubscription = this.chatbotService.connectionStatus$.subscribe(
      status => {
        console.log('Connection status changed:', status);
        this.isConnected = status;
      }
    );

    this.errorSubscription = this.chatbotService.error$.subscribe(
      error => {
        console.log('Error status changed:', error);
        this.currentError = error;
      }
    );

    // Test server connection on initialization
    this.testConnection();
    this.isInitialized = true;
    
    // Auto-expand on first load to show the welcome message
    setTimeout(() => {
      if (this.messages.length > 0 && this.isMinimized) {
        this.isMinimized = false;
      }
    }, 1000);
  }

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  ngOnDestroy(): void {
    console.log('ChatbotComponent destroying...');
    
    if (this.messagesSubscription) {
      this.messagesSubscription.unsubscribe();
    }
    if (this.connectionSubscription) {
      this.connectionSubscription.unsubscribe();
    }
    if (this.errorSubscription) {
      this.errorSubscription.unsubscribe();
    }
  }

  private testConnection(): void {
    this.chatbotService.checkHealth().subscribe({
      next: (response) => {
        console.log('Health check successful:', response);
      },
      error: (error) => {
        console.error('Health check failed:', error);
      }
    });
  }

  private scrollToBottom(): void {
    try {
      if (this.messagesContainer && this.messagesContainer.nativeElement) {
        const element = this.messagesContainer.nativeElement;
        element.scrollTop = element.scrollHeight;
      }
    } catch (err) {
      console.error('Error scrolling to bottom:', err);
    }
  }

  sendMessage(): void {
    const message = this.currentMessage.trim();
    if (message) {
      console.log('Sending message:', message);
      this.chatbotService.sendMessage(message);
      this.currentMessage = '';
    }
  }

  sendSuggestion(suggestion: string): void {
    console.log('Sending suggestion:', suggestion);
    this.chatbotService.sendMessage(suggestion);
  }

  toggleMinimize(): void {
    this.isMinimized = !this.isMinimized;
    console.log('Chatbot minimized state:', this.isMinimized);
    
    if (!this.isMinimized) {
      // Scroll to bottom when expanding
      setTimeout(() => this.scrollToBottom(), 100);
    }
  }

  clearChat(): void {
    console.log('Clearing chat...');
    this.chatbotService.clearMessages();
  }

  retryConnection(): void {
    console.log('Retrying connection...');
    this.currentError = null;
    this.chatbotService.forceReconnect();
  }

  dismissError(): void {
    this.currentError = null;
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  // TrackBy function for message list performance
  trackByTimestamp(index: number, message: ChatMessage): string {
    return message.timestamp;
  }

  // Debug method to check component state
  getDebugInfo(): any {
    return {
      isInitialized: this.isInitialized,
      isConnected: this.isConnected,
      isMinimized: this.isMinimized,
      messageCount: this.messages.length,
      currentError: this.currentError,
      elementVisible: this.elementRef.nativeElement.offsetParent !== null
    };
  }
}