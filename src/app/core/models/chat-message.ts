export interface ChatMessage {
  id?: string;
  message: string;
  response?: string;
  isUser: boolean;
  timestamp: Date;
  toolUsed?: string;
}

export interface ChatRequest {
  message: string;
  candidatId?: number;
  posteId?: number;
}

export interface ChatResponse {
  response: string;
  toolUsed?: string;
}