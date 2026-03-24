import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { DashboardComponent } from './pages/dashboard.component';
import { LoginComponent } from './pages/login.component';
import { RegisterComponent } from './pages/register.component';
import { ProjectFormComponent } from './pages/project-form.component';
import { ProjectDetailsComponent } from './pages/project-details.component';
import { ArtifactFormComponent } from './pages/artifact-form.component';
import { ProjectListComponent } from './pages/project-list.component';

export const appRoutes: Routes = [
  { path: '', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'projects', component: ProjectListComponent, canActivate: [authGuard] },
  { path: 'projects/new', component: ProjectFormComponent, canActivate: [authGuard] },
  { path: 'projects/:id/edit', component: ProjectFormComponent, canActivate: [authGuard] },
  { path: 'projects/:id', component: ProjectDetailsComponent, canActivate: [authGuard] },
  { path: 'projects/:projectId/artifacts/new', component: ArtifactFormComponent, canActivate: [authGuard] },
  { path: 'artifacts/:id/edit', component: ArtifactFormComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
