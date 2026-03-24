import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../models';
import { ProjectService } from '../services/project.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="card" style="padding:1.5rem;">
      <div style="display:flex; justify-content:space-between; gap:1rem; align-items:center; flex-wrap:wrap;">
        <div>
          <h1 style="margin:0;">Project List</h1>
          <p style="margin:0.4rem 0 0; color:var(--muted);">View and manage all projects owned by the authenticated user.</p>
        </div>
        <a routerLink="/projects/new" class="btn btn-primary">New Project</a>
      </div>

      <div class="grid two-col" style="margin-top:1.25rem;" *ngIf="projects.length; else empty">
        <article class="card" style="padding:1rem;" *ngFor="let project of projects">
          <p style="margin:0; color:var(--accent-dark);">{{ project.researchField }}</p>
          <h3>{{ project.title }}</h3>
          <p>{{ project.description }}</p>
          <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
            <a class="btn btn-secondary" [routerLink]="['/projects', project.projectId]">Open</a>
            <a class="btn btn-secondary" [routerLink]="['/projects', project.projectId, 'edit']">Edit</a>
          </div>
        </article>
      </div>

      <ng-template #empty>
        <p style="margin-top:1.25rem; color:var(--muted);">No projects available yet.</p>
      </ng-template>
    </section>
  `
})
export class ProjectListComponent {
  private readonly projectService = inject(ProjectService);
  projects: Project[] = [];

  constructor() {
    this.projectService.getProjects().subscribe((projects) => {
      this.projects = projects;
    });
  }
}
