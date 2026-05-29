import express from 'express';
import {
  getResumes,
  getResumeById,
  createResume,
  updateResume,
  deleteResume,
  duplicateResume,
  getPublicResume,
  getResumeStats
} from '../controllers/resumeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public route first to avoid colliding with auth-protected routes
router.get('/public/:id', getPublicResume);

// Private routes protected by JWT auth
router.route('/')
  .get(protect, getResumes)
  .post(protect, createResume);

router.get('/stats', protect, getResumeStats);

router.route('/:id')
  .get(protect, getResumeById)
  .put(protect, updateResume)
  .delete(protect, deleteResume);

router.post('/:id/duplicate', protect, duplicateResume);

export default router;
