import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { PosteService } from '../../../core/services/poste.service';
import { Poste } from '../../../core/models/poste';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-poste-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    LoaderComponent
  ],
  templateUrl: './poste-list.component.html',
  styleUrls: ['./poste-list.component.scss']
})
export class PosteListComponent implements OnInit {
  postes: Poste[] = [];
  isLoading: boolean = false;

  constructor(
    private posteService: PosteService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadPostes();
  }

  loadPostes(): void {
    this.isLoading = true;
    this.posteService.getAllPostes().subscribe({
      next: (data) => {
        this.postes = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur chargement postes', error);
        this.toastr.error('Erreur lors du chargement des postes');
        this.isLoading = false;
      }
    });
  }

  deletePoste(id: number): void {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce poste ?')) {
      return;
    }

    this.posteService.deletePoste(id).subscribe({
      next: () => {
        this.toastr.success('Poste supprimé avec succès');
        this.loadPostes();
      },
      error: (error) => {
        console.error('Erreur suppression', error);
        this.toastr.error('Erreur lors de la suppression');
      }
    });
  }

  getCompetencesArray(competences: string): string[] {
    if (!competences) return [];
    return competences.split(',').map(c => c.trim()).slice(0, 5);
  }
}