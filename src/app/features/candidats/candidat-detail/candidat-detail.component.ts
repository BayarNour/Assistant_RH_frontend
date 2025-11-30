import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { CandidatService } from '../../../core/services/candidat.service';
import { Candidat } from '../../../core/models/candidat';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-candidat-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDividerModule,
    LoaderComponent
  ],
  templateUrl: './candidat-detail.component.html',
  styleUrls: ['./candidat-detail.component.scss']
})
export class CandidatDetailComponent implements OnInit {
  candidat: Candidat | null = null;
  isLoading: boolean = false;
  candidatId!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private candidatService: CandidatService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.candidatId = +params['id'];
      this.loadCandidat();
    });
  }

  loadCandidat(): void {
    this.isLoading = true;
    this.candidatService.getCandidatById(this.candidatId).subscribe({
      next: (data) => {
        this.candidat = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur chargement candidat', error);
        this.toastr.error('Candidat non trouvé');
        this.isLoading = false;
        this.router.navigate(['/candidats']);
      }
    });
  }

  deleteCandidat(): void {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce candidat ?')) {
      return;
    }

    this.candidatService.deleteCandidat(this.candidatId).subscribe({
      next: () => {
        this.toastr.success('Candidat supprimé avec succès');
        this.router.navigate(['/candidats']);
      },
      error: (error) => {
        console.error('Erreur suppression', error);
        this.toastr.error('Erreur lors de la suppression');
      }
    });
  }

  getCompetencesArray(): string[] {
    if (!this.candidat?.competences) return [];
    return this.candidat.competences.split(',').map(c => c.trim());
  }
}
