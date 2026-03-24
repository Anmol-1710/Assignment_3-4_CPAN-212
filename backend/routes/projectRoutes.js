import { Router } from 'express';
import {
  createProject,
  deleteProject,
  getProjectById,
  getProjects,
  updateProject
} from '../controllers/projectController.js';
import { requireAuth } from '../middleware/authenticationMiddleware.js';
import { requireProjectOwner } from '../middleware/authorizationMiddleware.js';

const router = Router();

router.use(requireAuth);
router.post('/', createProject);
router.get('/', getProjects);
router.get('/:id', getProjectById);
router.put('/:id', requireProjectOwner, updateProject);
router.delete('/:id', requireProjectOwner, deleteProject);

export default router;
