import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Artifact } from '../models';

@Injectable({ providedIn: 'root' })
export class ArtifactService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/api/artifacts';

  getArtifacts(projectId: string): Observable<Artifact[]> {
    return this.http.get<Artifact[]>(`${this.apiUrl}/${projectId}`);
  }

  getArtifact(id: string): Observable<Artifact> {
    return this.http.get<Artifact>(`${this.apiUrl}/item/${id}`);
  }

  createArtifact(payload: Partial<Artifact>): Observable<Artifact> {
    return this.http.post<Artifact>(this.apiUrl, payload);
  }

  updateArtifact(id: string, payload: Partial<Artifact>): Observable<Artifact> {
    return this.http.put<Artifact>(`${this.apiUrl}/${id}`, payload);
  }

  deleteArtifact(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
