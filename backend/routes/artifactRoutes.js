import { Router } from 'express';
import {
  createArtifact,
  deleteArtifact,
  getArtifactById,
  getArtifactsByProject,
  updateArtifact
} from '../controllers/artifactController.js';
import { requireAuth } from '../middleware/authenticationMiddleware.js';
import { requireArtifactOwner } from '../middleware/authorizationMiddleware.js';

const router = Router();

router.use(requireAuth);
router.post('/', createArtifact);
router.get('/item/:id', getArtifactById);
router.get('/:projectId', getArtifactsByProject);
router.put('/:id', requireArtifactOwner, updateArtifact);
router.delete('/:id', requireArtifactOwner, deleteArtifact);

export default router;
