import Chat from '../models/Chat.js';
import Notification from '../models/Notification.js';

export const getChats = async (req, res, next) => {
  try {
    const chats = await Chat.find({ participants: req.user.id }).populate('participants', 'name email profileImage').sort({ lastMessageAt: -1 });
    res.json({ chats });
  } catch (error) {
    next(error);
  }
};

export const openChat = async (req, res, next) => {
  try {
    const { participantId } = req.params;
    let chat = await Chat.findOne({ participants: { $all: [req.user.id, participantId] } });
    if (!chat) {
      chat = await Chat.create({ participants: [req.user.id, participantId] });
    }
    res.json({ chat });
  } catch (error) {
    next(error);
  }
};

export const sendMessage = async (req, res, next) => {
  try {
    const { chatId } = req.params;
    const { text } = req.body;
    const chat = await Chat.findById(chatId);
    if (!chat) return res.status(404).json({ message: 'Chat not found' });
    const message = { sender: req.user.id, text };
    chat.messages.push(message);
    chat.lastMessageAt = new Date();
    await chat.save();
    const receiverId = chat.participants.find((id) => id.toString() !== req.user.id);
    if (receiverId) {
      await Notification.create({ recipient: receiverId, type: 'chat', title: 'New message', message: text || 'You have a new message' });
    }
    res.json({ chat });
  } catch (error) {
    next(error);
  }
};
