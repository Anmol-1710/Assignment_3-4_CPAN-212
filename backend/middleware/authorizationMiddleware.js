import { Artifact } from '../models/artifactModel.js';
import { Project } from '../models/projectModel.js';

export async function requireProjectOwner(req, res, next) {
  const project = await Project.findById(req.params.id);

  if (!project) {
    return res.status(404).json({ message: 'Project not found' });
  }

  if (project.ownerId.toString() !== req.session.userId) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  req.project = project;
  return next();
}

export async function requireArtifactOwner(req, res, next) {
  const artifact = await Artifact.findById(req.params.id);

  if (!artifact) {
    return res.status(404).json({ message: 'Artifact not found' });
  }

  if (artifact.ownerId.toString() !== req.session.userId) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  req.artifact = artifact;
  return next();
}
