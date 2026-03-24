import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <section class="card" style="max-width: 560px; margin: 2rem auto; padding: 2rem;">
      <h1 style="margin-top:0;">Secure Login</h1>
      <p style="color:var(--muted);">Sign in to access your research projects and protected artifacts.</p>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <label class="field">
          <span>Email</span>
          <input type="email" formControlName="email">
        </label>
        <label class="field">
          <span>Password</span>
          <input type="password" formControlName="password">
        </label>
        <p class="error" *ngIf="error">{{ error }}</p>
        <button class="btn btn-primary" [disabled]="form.invalid">Login</button>
      </form>
      <p style="margin-bottom:0;">No account yet? <a routerLink="/register" style="color:var(--accent-dark);">Create one</a></p>
    </section>
  `
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  error = '';
  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  submit(): void {
    if (this.form.invalid) {
      return;
    }

    this.error = '';
    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => this.router.navigate(['/']),
      error: (error) => {
        this.error = error.error?.message ?? 'Login failed';
      }
    });
  }
}
