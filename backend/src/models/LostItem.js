import mongoose from 'mongoose';

const lostItemSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  image: { type: String, required: true },
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  location: { type: String, required: true, trim: true },
  dateLost: { type: Date, required: true },
  status: { type: String, enum: ['open', 'matched', 'closed'], default: 'open' },
  reward: { type: String, default: 'No reward' },
  color: String,
  brand: String,
  tags: [String],
  contact: String,
  isVerified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('LostItem', lostItemSchema);
