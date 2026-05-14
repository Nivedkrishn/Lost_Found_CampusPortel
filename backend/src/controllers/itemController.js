import cloudinary from '../config/cloudinary.js';
import LostItem from '../models/LostItem.js';
import FoundItem from '../models/FoundItem.js';
import Notification from '../models/Notification.js';

const uploadToCloudinary = async (image) => {
  const result = await cloudinary.uploader.upload(image, { folder: 'campus-portal/items', quality: 'auto' });
  return result.secure_url;
};

export const getItems = async (req, res, next) => {
  try {
    const { type = 'lost', category, keyword, location, status, sort } = req.query;
    const Model = type === 'found' ? FoundItem : LostItem;
    const query = {};
    if (category) query.category = category;
    if (location) query.location = new RegExp(location, 'i');
    if (status) query.status = status;
    if (keyword) {
      query.$or = [
        { title: new RegExp(keyword, 'i') },
        { description: new RegExp(keyword, 'i') },
        { category: new RegExp(keyword, 'i') },
        { tags: new RegExp(keyword, 'i') }
      ];
    }
    const sortOrder = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };
    const items = await Model.find(query).populate('owner', 'name email profileImage').sort(sortOrder);
    res.json({ items });
  } catch (error) {
    next(error);
  }
};

export const createLostItem = async (req, res, next) => {
  try {
    const payload = { ...req.body, owner: req.user.id };
    if (!payload.image) return res.status(400).json({ message: 'Image is required' });
    payload.image = await uploadToCloudinary(payload.image);
    const lostItem = await LostItem.create(payload);
    res.status(201).json({ lostItem });
  } catch (error) {
    next(error);
  }
};

export const createFoundItem = async (req, res, next) => {
  try {
    const payload = { ...req.body, owner: req.user.id };
    if (!payload.image) return res.status(400).json({ message: 'Image is required' });
    payload.image = await uploadToCloudinary(payload.image);
    const foundItem = await FoundItem.create(payload);
    res.status(201).json({ foundItem });
  } catch (error) {
    next(error);
  }
};

export const getItemDetails = async (req, res, next) => {
  try {
    const { id, type = 'lost' } = req.params;
    const Model = type === 'found' ? FoundItem : LostItem;
    const item = await Model.findById(id).populate('owner', 'name email profileImage');
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ item });
  } catch (error) {
    next(error);
  }
};

export const verifyItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await LostItem.findByIdAndUpdate(id, { isVerified: true }, { new: true });
    if (!item) return res.status(404).json({ message: 'Lost item not found' });
    await Notification.create({ recipient: item.owner, title: 'Report Verified', message: `Your lost item "${item.title}" has been verified.` });
    res.json({ item });
  } catch (error) {
    next(error);
  }
};
