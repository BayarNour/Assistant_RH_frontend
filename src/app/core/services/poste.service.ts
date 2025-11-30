import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Poste } from '../models/poste';

@Injectable({
  providedIn: 'root'
})
export class PosteService {
  private endpoint = '/api/postes';

  constructor(private apiService: ApiService) {}

  getAllPostes(): Observable<Poste[]> {
    return this.apiService.get<Poste[]>(this.endpoint);
  }

  getPosteById(id: number): Observable<Poste> {
    return this.apiService.get<Poste>(`${this.endpoint}/${id}`);
  }

  createPoste(poste: Poste): Observable<Poste> {
    return this.apiService.post<Poste>(this.endpoint, poste);
  }

  updatePoste(id: number, poste: Poste): Observable<Poste> {
    return this.apiService.put<Poste>(`${this.endpoint}/${id}`, poste);
  }

  deletePoste(id: number): Observable<void> {
    return this.apiService.delete<void>(`${this.endpoint}/${id}`);
  }
}
