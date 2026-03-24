import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { Artifact, Project } from '../models';
import { ArtifactService } from '../services/artifact.service';
import { ProjectService } from '../services/project.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="grid" style="gap:1.25rem;" *ngIf="project">
      <article class="card" style="padding:1.5rem;">
        <p style="margin:0; color:var(--accent-dark);">{{ project.researchField }}</p>
        <h1>{{ project.title }}</h1>
        <p>{{ project.description }}</p>
        <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
          <a class="btn btn-secondary" [routerLink]="['/projects', project.projectId, 'edit']">Edit Project</a>
          <a class="btn btn-primary" [routerLink]="['/projects', project.projectId, 'artifacts', 'new']">Add Artifact</a>
        </div>
      </article>

      <article class="card" style="padding:1.5rem;">
        <h2 style="margin-top:0;">Artifacts</h2>
        <div class="grid" style="margin-top:1rem;" *ngIf="artifacts.length; else noArtifacts">
          <div class="card" style="padding:1rem;" *ngFor="let artifact of artifacts">
            <h3 style="margin-top:0;">{{ artifact.title }}</h3>
            <p>{{ artifact.description }}</p>
            <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
              <a class="btn btn-secondary" [routerLink]="['/artifacts', artifact.artifactId, 'edit']">Edit</a>
              <button class="btn btn-secondary" (click)="deleteArtifact(artifact.artifactId)">Delete</button>
            </div>
          </div>
        </div>
        <ng-template #noArtifacts>
          <p style="color:var(--muted); margin-top:1rem;">No artifacts yet for this project.</p>
        </ng-template>
      </article>
    </section>
  `
})
export class ProjectDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly projectService = inject(ProjectService);
  private readonly artifactService = inject(ArtifactService);

  project: Project | null = null;
  artifacts: Artifact[] = [];

  constructor() {
    const projectId = this.route.snapshot.paramMap.get('id');
    if (!projectId) {
      this.router.navigate(['/']);
      return;
    }

    this.projectService.getProject(projectId).subscribe((project) => {
      this.project = project;
    });

    this.artifactService.getArtifacts(projectId).subscribe((artifacts) => {
      this.artifacts = artifacts;
    });
  }

  deleteArtifact(id: string): void {
    this.artifactService.deleteArtifact(id).subscribe(() => {
      this.artifacts = this.artifacts.filter((artifact) => artifact.artifactId !== id);
    });
  }
}
