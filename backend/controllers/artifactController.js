import { Artifact } from '../models/artifactModel.js';
import { Project } from '../models/projectModel.js';

export async function createArtifact(req, res) {
  const { title, description, projectId } = req.body;

  if (!title || !description || !projectId) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const project = await Project.findById(projectId);
  if (!project) {
    return res.status(404).json({ message: 'Project not found' });
  }

  if (project.ownerId.toString() !== req.session.userId) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const artifact = await Artifact.create({
    title,
    description,
    projectId,
    ownerId: req.session.userId
  });

  return res.status(201).json(artifact.toJSON());
}

export async function getArtifactsByProject(req, res) {
  const project = await Project.findById(req.params.projectId);

  if (!project) {
    return res.status(404).json({ message: 'Project not found' });
  }

  if (project.ownerId.toString() !== req.session.userId) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const artifacts = await Artifact.find({ projectId: req.params.projectId }).sort({ createdAt: -1 });
  return res.json(artifacts.map((artifact) => artifact.toJSON()));
}

export async function getArtifactById(req, res) {
  const artifact = await Artifact.findById(req.params.id);

  if (!artifact) {
    return res.status(404).json({ message: 'Artifact not found' });
  }

  if (artifact.ownerId.toString() !== req.session.userId) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  return res.json(artifact.toJSON());
}

export async function updateArtifact(req, res) {
  const { title, description } = req.body;

  if (title !== undefined) {
    req.artifact.title = title;
  }
  if (description !== undefined) {
    req.artifact.description = description;
  }

  await req.artifact.save();
  return res.json(req.artifact.toJSON());
}

export async function deleteArtifact(req, res) {
  await req.artifact.deleteOne();
  return res.json({ message: 'Artifact deleted successfully' });
}
