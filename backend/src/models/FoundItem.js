import mongoose from 'mongoose';

const foundItemSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  image: { type: String, required: true },
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true },
  notes: { type: String, trim: true },
  location: { type: String, required: true, trim: true },
  dateFound: { type: Date, required: true },
  contact: String,
  status: { type: String, enum: ['available', 'claimed', 'returned'], default: 'available' },
  tags: [String],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('FoundItem', foundItemSchema);
