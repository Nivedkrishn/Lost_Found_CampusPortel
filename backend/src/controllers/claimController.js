import ClaimRequest from '../models/ClaimRequest.js';
import LostItem from '../models/LostItem.js';
import FoundItem from '../models/FoundItem.js';
import Notification from '../models/Notification.js';

export const createClaimRequest = async (req, res, next) => {
  try {
    const { lostItemId, foundItemId, verificationAnswers } = req.body;
    const lostItem = await LostItem.findById(lostItemId);
    const foundItem = await FoundItem.findById(foundItemId);
    if (!lostItem || !foundItem) return res.status(404).json({ message: 'Item not found' });
    const request = await ClaimRequest.create({
      lostItem: lostItemId,
      foundItem: foundItemId,
      requester: req.user.id,
      owner: lostItem.owner,
      verificationAnswers: verificationAnswers || []
    });
    await Notification.create({ recipient: lostItem.owner, type: 'claim', title: 'Match request received', message: `Claim request sent for ${lostItem.title}` });
    res.status(201).json({ request });
  } catch (error) {
    next(error);
  }
};

export const respondToClaim = async (req, res, next) => {
  try {
    const { requestId } = req.params;
    const { status } = req.body;
    const request = await ClaimRequest.findById(requestId).populate('lostItem foundItem requester owner');
    if (!request) return res.status(404).json({ message: 'Claim request not found' });
    if (request.owner.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    request.status = status;
    await request.save();
    await Notification.create({ recipient: request.requester, type: 'claim', title: `Claim ${status}`, message: `Your claim request has been ${status}.` });
    if (status === 'approved') {
      await LostItem.findByIdAndUpdate(request.lostItem._id, { status: 'matched' });
      await FoundItem.findByIdAndUpdate(request.foundItem._id, { status: 'claimed' });
    }
    res.json({ request });
  } catch (error) {
    next(error);
  }
};

export const getClaims = async (req, res, next) => {
  try {
    const queries = { $or: [{ requester: req.user.id }, { owner: req.user.id }] };
    const requests = await ClaimRequest.find(queries).populate('lostItem foundItem requester owner');
    res.json({ requests });
  } catch (error) {
    next(error);
  }
};
