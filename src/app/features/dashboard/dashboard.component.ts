import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { CandidatService } from '../../core/services/candidat.service';
import { PosteService } from '../../core/services/poste.service';
import { EvaluationService } from '../../core/services/evaluation.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  stats = {
    candidats: 0,
    postes: 0,
    evaluations: 0
  };

  quickActions = [
    {
      title: 'Upload CV',
      icon: 'upload_file',
      route: '/candidats/upload-cv',
      color: 'primary',
      description: 'Importer et analyser un nouveau CV'
    },
   
    
    {
      title: 'Évaluer',
      icon: 'assessment',
      route: '/evaluations/new',
      color: 'warn',
      description: 'Évaluer un candidat pour un poste'
    },
    {
      title: 'Chat IA',
      icon: 'smart_toy',
      route: '/agent',
      color: 'primary',
      description: 'Discuter avec l\'assistant IA'
    }
  ];

  constructor(
    private candidatService: CandidatService,
    private posteService: PosteService
  ) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.candidatService.getAllCandidats().subscribe({
      next: (candidats) => {
        this.stats.candidats = candidats.length;
      }
    });

    this.posteService.getAllPostes().subscribe({
      next: (postes) => {
        this.stats.postes = postes.length;
      }
    });
  }
}