import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet],
  template: `
    <div class="shell">
      <header class="container" style="padding: 1rem 0 0;">
        <nav class="card" style="padding: 1rem 1.2rem; display:flex; justify-content:space-between; align-items:center; gap:1rem;">
          <a routerLink="/" style="font-size: 1.4rem; font-weight: 700;">ResearchHub</a>
          <div style="display:flex; gap:0.75rem; align-items:center; flex-wrap:wrap;">
            <a *ngIf="!(auth.currentUser$ | async)" routerLink="/login">Login</a>
            <a *ngIf="!(auth.currentUser$ | async)" routerLink="/register">Register</a>
            <a *ngIf="auth.currentUser$ | async" routerLink="/">Dashboard</a>
            <a *ngIf="auth.currentUser$ | async" routerLink="/projects">Projects</a>
            <a *ngIf="auth.currentUser$ | async" routerLink="/projects/new">New Project</a>
            <button *ngIf="auth.currentUser$ | async" class="btn btn-secondary" (click)="logout()">Logout</button>
          </div>
        </nav>
      </header>
      <main class="container" style="padding: 1.5rem 0 2rem;">
        <router-outlet />
      </main>
    </div>
  `
})
export class AppComponent {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  constructor() {
    this.auth.loadProfile().subscribe();
  }

  logout(): void {
    this.auth.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
}
