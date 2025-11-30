// ============================================
// src/app/features/evaluations/evaluation-detail/evaluation-detail.component.ts
// ============================================
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDividerModule } from '@angular/material/divider';
import { EvaluationService } from '../../../core/services/evaluation.service';
import { Evaluation } from '../../../core/models/evaluation';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { ToastrService } from 'ngx-toastr';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-evaluation-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatDividerModule,
    LoaderComponent
  ],
  templateUrl: './evaluation-detail.component.html',
  styleUrls: ['./evaluation-detail.component.scss']
})
export class EvaluationDetailComponent implements OnInit {
  evaluation: Evaluation | null = null;
  isLoading: boolean = false;
  evaluationId!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.evaluationId = +params['id'];
      this.loadEvaluation();
    });
  }

  loadEvaluation(): void {
    this.isLoading = true;
    
    // Appel direct à l'API
    this.http.get<Evaluation>(`${environment.apiUrl}/api/evaluations/${this.evaluationId}`)
      .subscribe({
        next: (data) => {
          this.evaluation = data;
          this.isLoading = false;
          console.log('Évaluation chargée:', this.evaluation);
        },
        error: (error) => {
          console.error('Erreur chargement évaluation', error);
          this.toastr.error('Évaluation non trouvée');
          this.isLoading = false;
          this.router.navigate(['/evaluations']);
        }
      });
  }

  getScoreColor(): string {
    if (!this.evaluation) return 'primary';
    if (this.evaluation.scoreCorrespondance >= 80) return 'accent';
    if (this.evaluation.scoreCorrespondance >= 60) return 'warn';
    return 'warn';
  }

  getScoreClass(): string {
    if (!this.evaluation) return '';
    if (this.evaluation.scoreCorrespondance >= 80) return 'score-high';
    if (this.evaluation.scoreCorrespondance >= 60) return 'score-medium';
    return 'score-low';
  }
}