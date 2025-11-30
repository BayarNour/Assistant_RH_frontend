import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { CandidatListComponent } from './features/candidats/candidat-list/candidat-list.component';
import { CandidatDetailComponent } from './features/candidats/candidat-detail/candidat-detail.component';
import { CandidatFormComponent } from './features/candidats/candidat-form/candidat-form.component';
import { CvUploadComponent } from './features/candidats/cv-upload/cv-upload.component';
import { PosteListComponent } from './features/postes/poste-list/poste-list.component';
import { PosteFormComponent } from './features/postes/poste-form/poste-form.component';
import { PosteDetailComponent } from './features/postes/poste-detail/poste-detail.component';
import { EvaluationListComponent } from './features/evaluations/evaluation-list/evaluation-list.component';
import { EvaluationDetailComponent } from './features/evaluations/evaluation-detail/evaluation-detail.component';
import { EvaluationCreateComponent } from './features/evaluations/evaluation-create/evaluation-create.component';
import { ChatInterfaceComponent } from './features/agent/chat-interface/chat-interface.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  
  // Routes Candidats - ATTENTION À L'ORDRE !
  { path: 'candidats', component: CandidatListComponent },
  { path: 'candidats/new', component: CandidatFormComponent },
  { path: 'candidats/upload-cv', component: CvUploadComponent }, // ✅ AVANT :id
  { path: 'candidats/:id', component: CandidatDetailComponent }, // ✅ APRÈS les routes statiques
  { path: 'candidats/:id/edit', component: CandidatFormComponent },
  
  // Routes Postes - Même logique
  { path: 'postes', component: PosteListComponent },
  { path: 'postes/new', component: PosteFormComponent },
  { path: 'postes/:id', component: PosteDetailComponent },
  { path: 'postes/:id/edit', component: PosteFormComponent },
  
  // Routes Evaluations
  { path: 'evaluations', component: EvaluationListComponent },
  { path: 'evaluations/new', component: EvaluationCreateComponent },
  { path: 'evaluations/:id', component: EvaluationDetailComponent },
  
  // Route Agent/Chat
  { path: 'agent', component: ChatInterfaceComponent },
  
  // Redirection pour routes non trouvées
  { path: '**', redirectTo: '/dashboard' }
];