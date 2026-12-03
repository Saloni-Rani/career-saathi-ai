
import express from 'express';

import {
  submitAssessment,
  getMyAssessment,
  getMyAssessmentHistory,
} from '../controllers/assessmentController';

import authenticateToken from '../middleware/authMiddleware';

const router = express.Router();

// Submit a new assessment
router.post('/', authenticateToken, submitAssessment);

// Get the latest assessment
router.get('/my-assessment', authenticateToken, getMyAssessment);

// Get all previous assessments
router.get('/history', authenticateToken, getMyAssessmentHistory);

export default router;
