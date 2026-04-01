import mongoose from 'mongoose';

const storeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: String,
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    image: String,
    logo: String,
    banner: String,
    category: String,
    address: String,
    city: String,
    country: {
      type: String,
      default: 'Nepal',
    },
    phone: String,
    email: String,
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    active: {
      type: Boolean,
      default: true,
    },
    verified: {
      type: Boolean,
      default: false,
    },
    followers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    products: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
      },
    ],
    totalSales: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export const Store =
  mongoose.models.Store || mongoose.model('Store', storeSchema);
