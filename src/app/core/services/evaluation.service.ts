import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Evaluation } from '../models/evaluation';

@Injectable({
  providedIn: 'root'
})
export class EvaluationService {
  private endpoint = '/api/evaluations';

  constructor(private apiService: ApiService) {}

  evaluerCandidat(candidatId: number, posteId: number): Observable<Evaluation> {
    return this.apiService.post<Evaluation>(
      `${this.endpoint}/evaluer?candidatId=${candidatId}&posteId=${posteId}`,
      {}
    );
  }

  getEvaluationsByCandidat(candidatId: number): Observable<Evaluation[]> {
    return this.apiService.get<Evaluation[]>(
      `${this.endpoint}/candidat/${candidatId}`
    );
  }

  getEvaluationsByPoste(posteId: number): Observable<Evaluation[]> {
    return this.apiService.get<Evaluation[]>(
      `${this.endpoint}/poste/${posteId}`
    );
  }
}