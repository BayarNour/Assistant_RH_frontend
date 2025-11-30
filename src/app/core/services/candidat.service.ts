import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Candidat } from '../models/candidat';

@Injectable({
  providedIn: 'root'
})
export class CandidatService {
  private endpoint = '/api/candidats';

  constructor(private apiService: ApiService) {}

  getAllCandidats(): Observable<Candidat[]> {
    return this.apiService.get<Candidat[]>(this.endpoint);
  }

  getCandidatById(id: number): Observable<Candidat> {
    return this.apiService.get<Candidat>(`${this.endpoint}/${id}`);
  }

  createCandidat(candidat: Candidat): Observable<Candidat> {
    return this.apiService.post<Candidat>(this.endpoint, candidat);
  }

  updateCandidat(id: number, candidat: Candidat): Observable<Candidat> {
    return this.apiService.put<Candidat>(`${this.endpoint}/${id}`, candidat);
  }

  deleteCandidat(id: number): Observable<void> {
    return this.apiService.delete<void>(`${this.endpoint}/${id}`);
  }

  uploadCV(file: File): Observable<Candidat> {
    return this.apiService.uploadFile<Candidat>(`${this.endpoint}/upload-cv`, file);
  }

  searchByCompetence(competence: string): Observable<Candidat[]> {
    return this.apiService.get<Candidat[]>(
      `${this.endpoint}/search/competence?competence=${competence}`
    );
  }

  searchByPoste(poste: string): Observable<Candidat[]> {
    return this.apiService.get<Candidat[]>(
      `${this.endpoint}/search/poste?poste=${poste}`
    );
  }
}