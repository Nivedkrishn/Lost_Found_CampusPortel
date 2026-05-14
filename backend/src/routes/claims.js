import express from 'express';
import { protect } from '../middlewares/authMiddleware.js';
import { createClaimRequest, respondToClaim, getClaims } from '../controllers/claimController.js';

const router = express.Router();
router.use(protect);
router.post('/', createClaimRequest);
router.patch('/:requestId/respond', respondToClaim);
router.get('/', getClaims);

export default router;
