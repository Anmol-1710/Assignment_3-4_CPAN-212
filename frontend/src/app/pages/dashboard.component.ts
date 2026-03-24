import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../services/project.service';
import { AuthService } from '../services/auth.service';
import { Project } from '../models';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="grid" style="gap:1.25rem;">
      <div class="card" style="padding: 1.5rem;">
        <h1 style="margin-top:0;">Research Dashboard</h1>
        <p style="margin:0; color:var(--muted);">
          Welcome back, {{ (auth.currentUser$ | async)?.username }}. Manage your protected research projects below.
        </p>
      </div>

      <div class="card" style="padding: 1.5rem;">
        <div style="display:flex; justify-content:space-between; gap:1rem; align-items:center; flex-wrap:wrap;">
          <h2 style="margin:0;">Your Projects</h2>
          <a routerLink="/projects/new" class="btn btn-primary">Create Project</a>
        </div>

        <div class="grid two-col" style="margin-top:1rem;" *ngIf="projects.length; else empty">
          <article class="card" style="padding: 1rem;" *ngFor="let project of projects">
            <p style="margin:0; color:var(--accent-dark);">{{ project.researchField }}</p>
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
              <a class="btn btn-secondary" [routerLink]="['/projects', project.projectId]">Open</a>
              <a class="btn btn-secondary" [routerLink]="['/projects', project.projectId, 'edit']">Edit</a>
              <button class="btn btn-secondary" (click)="deleteProject(project.projectId)">Delete</button>
            </div>
          </article>
        </div>

        <ng-template #empty>
          <p style="margin-top:1rem; color:var(--muted);">No projects yet. Create your first secure research workspace.</p>
        </ng-template>
      </div>
    </section>
  `
})
export class DashboardComponent {
  readonly auth = inject(AuthService);
  private readonly projectService = inject(ProjectService);
  projects: Project[] = [];

  constructor() {
    this.loadProjects();
  }

  loadProjects(): void {
    this.projectService.getProjects().subscribe((projects) => {
      this.projects = projects;
    });
  }

  deleteProject(projectId: string): void {
    this.projectService.deleteProject(projectId).subscribe(() => {
      this.projects = this.projects.filter((project) => project.projectId !== projectId);
    });
  }
}
