import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { CandidatService } from '../../../core/services/candidat.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-cv-upload',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule
  ],
  templateUrl: './cv-upload.component.html',
  styleUrls: ['./cv-upload.component.scss']
})
export class CvUploadComponent {
  selectedFile: File | null = null;
  isUploading: boolean = false;
  isDragOver: boolean = false;

  constructor(
    private candidatService: CandidatService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      this.validateFile();
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;

    if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
      this.selectedFile = event.dataTransfer.files[0];
      this.validateFile();
    }
  }

  validateFile(): void {
    if (!this.selectedFile) return;

    if (!this.selectedFile.name.toLowerCase().endsWith('.pdf')) {
      this.toastr.error('Seuls les fichiers PDF sont acceptés');
      this.selectedFile = null;
      return;
    }

    if (this.selectedFile.size > 10 * 1024 * 1024) {
      this.toastr.error('Le fichier ne doit pas dépasser 10MB');
      this.selectedFile = null;
      return;
    }
  }

  uploadCV(): void {
    if (!this.selectedFile) {
      this.toastr.warning('Veuillez sélectionner un fichier');
      return;
    }

    this.isUploading = true;
    this.candidatService.uploadCV(this.selectedFile).subscribe({
      next: (candidat) => {
        this.toastr.success('CV analysé avec succès !');
        this.isUploading = false;
        this.router.navigate(['/candidats', candidat.id]);
      },
      error: (error) => {
        console.error('Erreur upload CV', error);
        this.toastr.error('Erreur lors de l\'upload du CV');
        this.isUploading = false;
      }
    });
  }

  removeFile(): void {
    this.selectedFile = null;
  }
}