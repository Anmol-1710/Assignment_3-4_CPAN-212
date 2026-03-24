export interface User {
  id: string;
  username: string;
  email: string;
}

export interface SessionInfo {
  userId: string;
  createdAt: string;
}

export interface Project {
  projectId: string;
  title: string;
  description: string;
  researchField: string;
  ownerId: string;
  creationDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface Artifact {
  artifactId: string;
  title: string;
  description: string;
  projectId: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}
