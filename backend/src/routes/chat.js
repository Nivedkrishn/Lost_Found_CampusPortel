import express from 'express';
import { protect } from '../middlewares/authMiddleware.js';
import { getChats, openChat, sendMessage } from '../controllers/chatController.js';

const router = express.Router();
router.use(protect);
router.get('/', getChats);
router.post('/open/:participantId', openChat);
router.post('/:chatId/message', sendMessage);

export default router;
