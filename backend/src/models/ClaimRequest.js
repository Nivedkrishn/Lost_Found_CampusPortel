import mongoose from 'mongoose';

const claimRequestSchema = new mongoose.Schema({
  lostItem: { type: mongoose.Schema.Types.ObjectId, ref: 'LostItem', required: true },
  foundItem: { type: mongoose.Schema.Types.ObjectId, ref: 'FoundItem', required: true },
  requester: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  verificationAnswers: [{ question: String, answer: String }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('ClaimRequest', claimRequestSchema);
