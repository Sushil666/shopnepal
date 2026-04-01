import mongoose from 'mongoose';

const browsingHistorySchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    viewDuration: Number, // in seconds
    viewedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export const BrowsingHistory =
  mongoose.models.BrowsingHistory ||
  mongoose.model('BrowsingHistory', browsingHistorySchema);
