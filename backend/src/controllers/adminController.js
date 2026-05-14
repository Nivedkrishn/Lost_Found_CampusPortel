import User from '../models/User.js';
import LostItem from '../models/LostItem.js';
import FoundItem from '../models/FoundItem.js';
import ClaimRequest from '../models/ClaimRequest.js';
import Notification from '../models/Notification.js';

export const getDashboardStats = async (req, res, next) => {
  try {
    const [users, lostItems, foundItems, claims] = await Promise.all([
      User.countDocuments(),
      LostItem.countDocuments(),
      FoundItem.countDocuments(),
      ClaimRequest.countDocuments()
    ]);
    res.json({ users, lostItems, foundItems, claims });
  } catch (error) {
    next(error);
  }
};

export const banUser = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const user = await User.findByIdAndUpdate(userId, { role: 'banned' }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (error) {
    next(error);
  }
};

export const removeReport = async (req, res, next) => {
  try {
    const { itemId, type } = req.params;
    const Model = type === 'found' ? FoundItem : LostItem;
    const item = await Model.findByIdAndDelete(itemId);
    if (!item) return res.status(404).json({ message: 'Report not found' });
    res.json({ message: 'Report removed' });
  } catch (error) {
    next(error);
  }
};

export const getAllReports = async (req, res, next) => {
  try {
    const lostItems = await LostItem.find().populate('owner', 'name email');
    const foundItems = await FoundItem.find().populate('owner', 'name email');
    res.json({ lostItems, foundItems });
  } catch (error) {
    next(error);
  }
};
