import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { CandidatService } from '../../../core/services/candidat.service';
import { Candidat } from '../../../core/models/candidat';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-candidat-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
    LoaderComponent
  ],
  templateUrl: './candidat-list.component.html',
  styleUrls: ['./candidat-list.component.scss']
})
export class CandidatListComponent implements OnInit {
  candidats: Candidat[] = [];
  filteredCandidats: Candidat[] = [];
  searchTerm: string = '';
  isLoading: boolean = false;

  constructor(
    private candidatService: CandidatService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadCandidats();
  }

  loadCandidats(): void {
    this.isLoading = true;
    this.candidatService.getAllCandidats().subscribe({
      next: (data) => {
        this.candidats = data;
        this.filteredCandidats = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur chargement candidats', error);
        this.toastr.error('Erreur lors du chargement des candidats');
        this.isLoading = false;
      }
    });
  }

  searchCandidats(): void {
    if (!this.searchTerm.trim()) {
      this.filteredCandidats = this.candidats;
      return;
    }

    const term = this.searchTerm.toLowerCase();
    this.filteredCandidats = this.candidats.filter(c =>
      c.nom.toLowerCase().includes(term) ||
      c.prenom.toLowerCase().includes(term) ||
      c.email.toLowerCase().includes(term) ||
      c.competences.toLowerCase().includes(term) ||
      c.posteRecherche.toLowerCase().includes(term)
    );
  }

  deleteCandidat(id: number): void {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce candidat ?')) {
      return;
    }

    this.candidatService.deleteCandidat(id).subscribe({
      next: () => {
        this.toastr.success('Candidat supprimé avec succès');
        this.loadCandidats();
      },
      error: (error) => {
        console.error('Erreur suppression', error);
        this.toastr.error('Erreur lors de la suppression');
      }
    });
  }

  getCompetencesArray(competences: string): string[] {
    return competences.split(',').map(c => c.trim()).slice(0, 5);
  }
}
