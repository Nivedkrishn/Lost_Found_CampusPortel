import express from 'express';
import { getItems, createLostItem, createFoundItem, getItemDetails, verifyItem } from '../controllers/itemController.js';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';

const router = express.Router();
router.get('/', getItems);
router.get('/:type/:id', getItemDetails);
router.post('/lost', protect, createLostItem);
router.post('/found', protect, createFoundItem);
router.patch('/verify/:id', protect, adminOnly, verifyItem);

export default router;
