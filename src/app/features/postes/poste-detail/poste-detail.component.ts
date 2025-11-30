import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { PosteService } from '../../../core/services/poste.service';
import { Poste } from '../../../core/models/poste';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-poste-detail',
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
  templateUrl: './poste-detail.component.html',
  styleUrls: ['./poste-detail.component.scss']
})
export class PosteDetailComponent implements OnInit {
  poste: Poste | null = null;
  isLoading: boolean = false;
  posteId!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private posteService: PosteService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.posteId = +params['id'];
      this.loadPoste();
    });
  }

  loadPoste(): void {
    this.isLoading = true;
    this.posteService.getPosteById(this.posteId).subscribe({
      next: (data) => {
        this.poste = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur chargement poste', error);
        this.toastr.error('Poste non trouvé');
        this.isLoading = false;
        this.router.navigate(['/postes']);
      }
    });
  }

  deletePoste(): void {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce poste ?')) {
      return;
    }

    this.posteService.deletePoste(this.posteId).subscribe({
      next: () => {
        this.toastr.success('Poste supprimé avec succès');
        this.router.navigate(['/postes']);
      },
      error: (error) => {
        console.error('Erreur suppression', error);
        this.toastr.error('Erreur lors de la suppression');
      }
    });
  }

  getCompetencesArray(): string[] {
    if (!this.poste?.competencesRequises) return [];
    return this.poste.competencesRequises.split(',').map(c => c.trim());
  }
}