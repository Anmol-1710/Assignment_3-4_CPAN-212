import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ArtifactService } from '../services/artifact.service';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="card" style="max-width: 720px; margin: 0 auto; padding: 2rem;">
      <h1 style="margin-top:0;">{{ isEdit ? 'Edit Artifact' : 'Create Artifact' }}</h1>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <label class="field">
          <span>Title</span>
          <input type="text" formControlName="title">
        </label>
        <label class="field">
          <span>Description</span>
          <textarea rows="6" formControlName="description"></textarea>
        </label>
        <p class="error" *ngIf="error">{{ error }}</p>
        <button class="btn btn-primary" [disabled]="form.invalid">{{ isEdit ? 'Save Artifact' : 'Create Artifact' }}</button>
      </form>
    </section>
  `
})
export class ArtifactFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly artifactService = inject(ArtifactService);

  readonly artifactId = this.route.snapshot.paramMap.get('id');
  readonly projectId = this.route.snapshot.paramMap.get('projectId');
  readonly isEdit = !!this.artifactId;
  error = '';
  readonly form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    description: ['', Validators.required]
  });

  constructor() {
    if (this.artifactId) {
      this.artifactService.getArtifact(this.artifactId).subscribe((artifact) => {
        this.form.patchValue({
          title: artifact.title,
          description: artifact.description
        });
      });
    }
  }

  submit(): void {
    if (this.form.invalid) {
      return;
    }

    const request = this.artifactId
      ? this.artifactService.updateArtifact(this.artifactId, this.form.getRawValue())
      : this.artifactService.createArtifact({
          ...this.form.getRawValue(),
          projectId: this.projectId ?? undefined
        });

    request.subscribe({
      next: (artifact) => this.router.navigate(['/projects', artifact.projectId]),
      error: (error) => {
        this.error = error.error?.message ?? 'Unable to save artifact';
      }
    });
  }
}
