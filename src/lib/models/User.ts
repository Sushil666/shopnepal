import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['customer', 'vendor', 'admin'],
      default: 'customer',
    },
    phone: String,
    address: String,
    city: String,
    country: {
      type: String,
      default: 'Nepal',
    },
    pincode: String,
    profileImage: String,
    isActive: {
      type: Boolean,
      default: true,
    },
    verified: {
      type: Boolean,
      default: false,
    },
    vendorDetails: {
      storeName: String,
      storeDescription: String,
      storeImage: String,
      businessRegistration: String,
      taxId: String,
      approved: {
        type: Boolean,
        default: false,
      },
    },
  },
  { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model('User', userSchema);
