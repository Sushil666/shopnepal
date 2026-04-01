// Marketplace configuration
export const MARKETPLACE_CONFIG = {
  name: 'ShopNepal',
  tagline: 'Your Gateway to Quality Products',
  country: 'Nepal',
  currency: 'NPR',
  phoneCountryCode: '+977',
  email: 'support@shopnepal.com',
  primaryColor: '#FF6B6B',
  secondaryColor: '#4ECDC4',
};

export const PRODUCT_CATEGORIES = [
  'Electronics',
  'Fashion & Apparel',
  'Home & Kitchen',
  'Beauty & Personal Care',
  'Sports & Outdoors',
  'Books & Media',
  'Toys & Games',
  'Food & Beverages',
  'Automotive',
  'Furniture',
];

export const USER_ROLES = [
  { value: 'customer', label: 'Customer' },
  { value: 'vendor', label: 'Vendor' },
  { value: 'admin', label: 'Admin' },
];

export const ORDER_STATUSES = [
  { value: 'pending', label: 'Pending', color: 'bg-yellow-100' },
  { value: 'confirmed', label: 'Confirmed', color: 'bg-blue-100' },
  { value: 'shipped', label: 'Shipped', color: 'bg-purple-100' },
  { value: 'delivered', label: 'Delivered', color: 'bg-green-100' },
  { value: 'cancelled', label: 'Cancelled', color: 'bg-red-100' },
];

export const PAYMENT_STATUSES = [
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
  { value: 'failed', label: 'Failed' },
];
