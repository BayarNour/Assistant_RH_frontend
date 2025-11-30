import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ChatRequest, ChatResponse } from '../models/chat-message';

@Injectable({
  providedIn: 'root'
})
export class AgentService {
  private endpoint = '/api/agent';

  constructor(private apiService: ApiService) {}

  chat(request: ChatRequest): Observable<ChatResponse> {
    return this.apiService.post<ChatResponse>(`${this.endpoint}/chat`, request);
  }

  checkHealth(): Observable<string> {
    return this.apiService.get<string>(`${this.endpoint}/health`);
  }
}
