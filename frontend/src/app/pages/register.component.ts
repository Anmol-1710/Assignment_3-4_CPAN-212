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
      <h1 style="margin-top:0;">Create ResearchHub Account</h1>
      <p style="color:var(--muted);">Register with unique credentials to enable secure session-based access.</p>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <label class="field">
          <span>Username</span>
          <input type="text" formControlName="username">
        </label>
        <label class="field">
          <span>Email</span>
          <input type="email" formControlName="email">
        </label>
        <label class="field">
          <span>Password</span>
          <input type="password" formControlName="password">
        </label>
        <p class="error" *ngIf="error">{{ error }}</p>
        <button class="btn btn-primary" [disabled]="form.invalid">Register</button>
      </form>
      <p style="margin-bottom:0;">Already registered? <a routerLink="/login" style="color:var(--accent-dark);">Go to login</a></p>
    </section>
  `
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  error = '';
  readonly form = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });

  submit(): void {
    if (this.form.invalid) {
      return;
    }

    this.error = '';
    this.auth.register(this.form.getRawValue()).subscribe({
      next: () => this.router.navigate(['/login']),
      error: (error) => {
        this.error = error.error?.message ?? 'Registration failed';
      }
    });
  }
}
