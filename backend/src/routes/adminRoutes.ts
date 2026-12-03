
import express from 'express';
import { getAdminDashboard } from '../controllers/adminController';
import authenticateToken, {
  requireAdmin,
} from '../middleware/authMiddleware';

const router = express.Router();

// Only authenticated administrators can access dashboard data
router.get(
  '/dashboard',
  authenticateToken,
  requireAdmin,
  getAdminDashboard
);

export default router;
