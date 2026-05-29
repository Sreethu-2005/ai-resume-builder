import express from 'express';
import { getAdminStats, getUsers, deleteUser } from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// Admin routes require both authentication and role verification
router.use(protect);
router.use(adminOnly);

router.get('/stats', getAdminStats);
router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);

export default router;
