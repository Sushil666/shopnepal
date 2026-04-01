import mongoose from 'mongoose';

const userPreferenceSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    preferredCategories: [String],
    preferredPriceRange: {
      min: Number,
      max: Number,
    },
    wishlist: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
      },
    ],
    // For collaborative filtering
    productRatings: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
        },
        rating: Number,
      },
    ],
    viewedProducts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
      },
    ],
  },
  { timestamps: true }
);

export const UserPreference =
  mongoose.models.UserPreference ||
  mongoose.model('UserPreference', userPreferenceSchema);
