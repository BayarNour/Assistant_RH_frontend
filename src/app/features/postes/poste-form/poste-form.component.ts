import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { PosteService } from '../../../core/services/poste.service';
import { Poste } from '../../../core/models/poste';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-poste-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule
  ],
  templateUrl: './poste-form.component.html',
  styleUrls: ['./poste-form.component.scss']
})
export class PosteFormComponent implements OnInit {
  posteForm!: FormGroup;
  isEditMode: boolean = false;
  posteId?: number;
  isSubmitting: boolean = false;

  typesContrat = ['CDI', 'CDD', 'Stage', 'Alternance', 'Freelance', 'Interim'];

  constructor(
    private fb: FormBuilder,
    private posteService: PosteService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.posteId = +params['id'];
        this.loadPoste();
      }
    });
  }

  initForm(): void {
    this.posteForm = this.fb.group({
      titre: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(20)]],
      competencesRequises: ['', Validators.required],
      experienceRequise: ['', Validators.required],
      typeContrat: ['CDI', Validators.required],
      localisation: ['', Validators.required]
    });
  }

  loadPoste(): void {
    if (!this.posteId) return;

    this.posteService.getPosteById(this.posteId).subscribe({
      next: (poste) => {
        this.posteForm.patchValue(poste);
      },
      error: (error) => {
        console.error('Erreur chargement poste', error);
        this.toastr.error('Poste non trouvé');
        this.router.navigate(['/postes']);
      }
    });
  }

  onSubmit(): void {
    if (this.posteForm.invalid) {
      Object.keys(this.posteForm.controls).forEach(key => {
        this.posteForm.get(key)?.markAsTouched();
      });
      this.toastr.warning('Veuillez remplir tous les champs obligatoires');
      return;
    }

    this.isSubmitting = true;
    const posteData: Poste = this.posteForm.value;

    const request = this.isEditMode && this.posteId
      ? this.posteService.updatePoste(this.posteId, posteData)
      : this.posteService.createPoste(posteData);

    request.subscribe({
      next: (poste) => {
        this.toastr.success(
          this.isEditMode ? 'Poste mis à jour avec succès' : 'Poste créé avec succès'
        );
        this.router.navigate(['/postes', poste.id]);
      },
      error: (error) => {
        console.error('Erreur sauvegarde poste', error);
        this.toastr.error('Erreur lors de la sauvegarde');
        this.isSubmitting = false;
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/postes']);
  }

  getErrorMessage(fieldName: string): string {
    const field = this.posteForm.get(fieldName);
    if (field?.hasError('required')) {
      return 'Ce champ est obligatoire';
    }
    if (field?.hasError('minlength')) {
      const minLength = field.errors?.['minlength'].requiredLength;
      return `Minimum ${minLength} caractères requis`;
    }
    return '';
  }
}
