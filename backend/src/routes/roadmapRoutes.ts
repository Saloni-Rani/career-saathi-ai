
import { Router } from 'express';
import {
  getMyRoadmap,
  saveMyRoadmap,
} from '../controllers/roadmapController';
import authenticateToken from '../middleware/authMiddleware';

const router = Router();

router.get('/', authenticateToken, getMyRoadmap);
router.put('/', authenticateToken, saveMyRoadmap);

export default router;
