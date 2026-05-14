import express from 'express';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';
import { getDashboardStats, banUser, removeReport, getAllReports } from '../controllers/adminController.js';

const router = express.Router();
router.use(protect, adminOnly);
router.get('/stats', getDashboardStats);
router.patch('/ban/:userId', banUser);
router.delete('/report/:type/:itemId', removeReport);
router.get('/reports', getAllReports);

export default router;
