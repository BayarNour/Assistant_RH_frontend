import { Component, OnInit, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AgentService } from '../../../core/services/agent.service';
import { ChatMessage } from '../../../core/models/chat-message';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-chat-interface',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './chat-interface.component.html',
  styleUrls: ['./chat-interface.component.scss']
})
export class ChatInterfaceComponent implements OnInit, AfterViewChecked {
  @ViewChild('messagesContainer') messagesContainer!: ElementRef;
  
  messages: ChatMessage[] = [];
  currentMessage: string = '';
  isTyping: boolean = false;
  private shouldScroll: boolean = false;

  quickQuestions = [
    'Liste tous les candidats',
    'Trouve les candidats qui connaissent Java',
    'Quelles compétences sont les plus recherchées ?',
    'Combien de postes sont ouverts ?'
  ];

  constructor(
    private agentService: AgentService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.addWelcomeMessage();
  }

  ngAfterViewChecked(): void {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }

  addWelcomeMessage(): void {
    const welcomeMessage: ChatMessage = {
      id: this.generateId(),
      message: 'Bonjour ! 👋 Je suis votre assistant RH intelligent. Je peux vous aider à gérer les candidats, analyser les CV, et évaluer les correspondances avec les postes. Comment puis-je vous aider aujourd\'hui ?',
      isUser: false,
      timestamp: new Date()
    };
    this.messages.push(welcomeMessage);
  }

  sendMessage(): void {
    if (!this.currentMessage.trim() || this.isTyping) return;

    const userMessage: ChatMessage = {
      id: this.generateId(),
      message: this.currentMessage,
      isUser: true,
      timestamp: new Date()
    };

    this.messages.push(userMessage);
    this.shouldScroll = true;

    const messageToSend = this.currentMessage;
    this.currentMessage = '';
    this.isTyping = true;

    this.agentService.chat({ message: messageToSend }).subscribe({
      next: (response) => {
        const botMessage: ChatMessage = {
          id: this.generateId(),
          message: response.response,
          isUser: false,
          timestamp: new Date(),
          toolUsed: response.toolUsed
        };
        this.messages.push(botMessage);
        this.isTyping = false;
        this.shouldScroll = true;
      },
      error: (error) => {
        console.error('Erreur chat', error);
        this.toastr.error('Erreur lors de la communication avec l\'agent');
        const errorMessage: ChatMessage = {
          id: this.generateId(),
          message: 'Désolé, une erreur s\'est produite. Veuillez réessayer.',
          isUser: false,
          timestamp: new Date()
        };
        this.messages.push(errorMessage);
        this.isTyping = false;
        this.shouldScroll = true;
      }
    });
  }

  useQuickQuestion(question: string): void {
    this.currentMessage = question;
    this.sendMessage();
  }

  clearChat(): void {
    this.messages = [];
    this.addWelcomeMessage();
  }

  private scrollToBottom(): void {
    try {
      this.messagesContainer.nativeElement.scrollTop = 
        this.messagesContainer.nativeElement.scrollHeight;
    } catch (err) {
      console.error('Scroll error', err);
    }
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }
}