import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { EvaluationService } from '../../../core/services/evaluation.service';
import { CandidatService } from '../../../core/services/candidat.service';
import { PosteService } from '../../../core/services/poste.service';
import { Evaluation } from '../../../core/models/evaluation';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-evaluation-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    LoaderComponent
  ],
  templateUrl: './evaluation-list.component.html',
  styleUrls: ['./evaluation-list.component.scss']
})
export class EvaluationListComponent implements OnInit {
  evaluations: Evaluation[] = [];
  isLoading: boolean = false;

  constructor(
    private candidatService: CandidatService,
    private posteService: PosteService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadEvaluations();
  }

  loadEvaluations(): void {
    this.isLoading = true;
    // Pour l'instant, on affiche un message
    // L'endpoint getAllEvaluations n'existe pas encore
    setTimeout(() => {
      this.isLoading = false;
      this.toastr.info('Aucune évaluation disponible pour le moment');
    }, 1000);
  }

  getScoreColor(score: number): string {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'danger';
  }

  getScoreClass(score: number): string {
    if (score >= 80) return 'score-high';
    if (score >= 60) return 'score-medium';
    return 'score-low';
  }
}
