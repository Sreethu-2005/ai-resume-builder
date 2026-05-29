import express from 'express';
import {
  generateSummary,
  suggestSkills,
  generateExperienceDescription,
  generateProjectDescription,
  analyzeATS,
  generateCoverLetter,
  optimizeKeywords
} from '../controllers/aiController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All AI helper routes require authentication
router.use(protect);

router.post('/summary', generateSummary);
router.post('/skills', suggestSkills);
router.post('/experience', generateExperienceDescription);
router.post('/project', generateProjectDescription);
router.post('/ats-check', analyzeATS);
router.post('/cover-letter', generateCoverLetter);
router.post('/keyword-opt', optimizeKeywords);

export default router;
