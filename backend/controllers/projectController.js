import { Project } from '../models/projectModel.js';
import { Artifact } from '../models/artifactModel.js';

export async function createProject(req, res) {
  const { title, description, researchField } = req.body;

  if (!title || !description || !researchField) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const project = await Project.create({
    title,
    description,
    researchField,
    ownerId: req.session.userId
  });

  return res.status(201).json(project.toJSON());
}

export async function getProjects(req, res) {
  const projects = await Project.find({ ownerId: req.session.userId }).sort({ createdAt: -1 });
  return res.json(projects.map((project) => project.toJSON()));
}

export async function getProjectById(req, res) {
  const project = await Project.findById(req.params.id);

  if (!project) {
    return res.status(404).json({ message: 'Project not found' });
  }

  if (project.ownerId.toString() !== req.session.userId) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  return res.json(project.toJSON());
}

export async function updateProject(req, res) {
  const { title, description, researchField } = req.body;

  if (title !== undefined) {
    req.project.title = title;
  }
  if (description !== undefined) {
    req.project.description = description;
  }
  if (researchField !== undefined) {
    req.project.researchField = researchField;
  }

  await req.project.save();
  return res.json(req.project.toJSON());
}

export async function deleteProject(req, res) {
  await Artifact.deleteMany({ projectId: req.project._id });
  await req.project.deleteOne();
  return res.json({ message: 'Project deleted successfully' });
}
