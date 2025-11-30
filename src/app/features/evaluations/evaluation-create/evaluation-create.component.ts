import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { EvaluationService } from '../../../core/services/evaluation.service';
import { CandidatService } from '../../../core/services/candidat.service';
import { PosteService } from '../../../core/services/poste.service';
import { Candidat } from '../../../core/models/candidat';
import { Poste } from '../../../core/models/poste';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-evaluation-create',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule
  ],
  templateUrl: './evaluation-create.component.html',
  styleUrls: ['./evaluation-create.component.scss']
})
export class EvaluationCreateComponent implements OnInit {
  evaluationForm!: FormGroup;
  candidats: Candidat[] = [];
  postes: Poste[] = [];
  isEvaluating: boolean = false;
  isLoadingData: boolean = false;

  constructor(
    private fb: FormBuilder,
    private evaluationService: EvaluationService,
    private candidatService: CandidatService,
    private posteService: PosteService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadData();
    
    // Pré-remplir si des query params sont fournis
    this.route.queryParams.subscribe(params => {
      if (params['candidatId']) {
        this.evaluationForm.patchValue({ candidatId: +params['candidatId'] });
      }
      if (params['posteId']) {
        this.evaluationForm.patchValue({ posteId: +params['posteId'] });
      }
    });
  }

  initForm(): void {
    this.evaluationForm = this.fb.group({
      candidatId: ['', Validators.required],
      posteId: ['', Validators.required]
    });
  }

  loadData(): void {
    this.isLoadingData = true;

    Promise.all([
      this.candidatService.getAllCandidats().toPromise(),
      this.posteService.getAllPostes().toPromise()
    ]).then(([candidats, postes]) => {
      this.candidats = candidats || [];
      this.postes = postes || [];
      this.isLoadingData = false;

      if (this.candidats.length === 0) {
        this.toastr.warning('Aucun candidat disponible. Veuillez d\'abord ajouter des candidats.');
      }
      if (this.postes.length === 0) {
        this.toastr.warning('Aucun poste disponible. Veuillez d\'abord créer des postes.');
      }
    }).catch(error => {
      console.error('Erreur chargement données', error);
      this.toastr.error('Erreur lors du chargement des données');
      this.isLoadingData = false;
    });
  }

  onSubmit(): void {
    if (this.evaluationForm.invalid) {
      this.toastr.warning('Veuillez sélectionner un candidat et un poste');
      return;
    }

    const candidatId = this.evaluationForm.value.candidatId;
    const posteId = this.evaluationForm.value.posteId;

    this.isEvaluating = true;
    this.toastr.info('Évaluation en cours... Cela peut prendre quelques secondes.');

    this.evaluationService.evaluerCandidat(candidatId, posteId).subscribe({
      next: (evaluation) => {
        this.toastr.success('Évaluation terminée avec succès !');
        this.router.navigate(['/evaluations', evaluation.id]);
      },
      error: (error) => {
        console.error('Erreur évaluation', error);
        this.toastr.error('Erreur lors de l\'évaluation');
        this.isEvaluating = false;
      }
    });
  }

  getSelectedCandidat(): Candidat | undefined {
    const id = this.evaluationForm.value.candidatId;
    return this.candidats.find(c => c.id === id);
  }

  getSelectedPoste(): Poste | undefined {
    const id = this.evaluationForm.value.posteId;
    return this.postes.find(p => p.id === id);
  }

  onCancel(): void {
    this.router.navigate(['/evaluations']);
  }
}