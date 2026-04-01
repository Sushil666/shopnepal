export type UserRole = 'customer' | 'vendor' | 'admin';

export interface IUser {
  _id?: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  phone?: string;
  address?: string;
  city?: string;
  country: string;
  pincode?: string;
  profileImage?: string;
  isActive: boolean;
  verified: boolean;
  vendorDetails?: {
    storeName: string;
    storeDescription: string;
    storeImage: string;
    businessRegistration: string;
    taxId: string;
    approved: boolean;
  };
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IProduct {
  _id?: string;
  name: string;
  description: string;
  price: number;
  salePrice?: number;
  currency: string;
  category: string;
  subCategory?: string;
  vendor: string;
  store: string;
  images: string[];
  stock: number;
  sku: string;
  rating: number;
  reviews: string[];
  tags: string[];
  specifications?: Map<string, string>;
  active: boolean;
  views: number;
  purchases: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IStore {
  _id?: string;
  name: string;
  description?: string;
  vendor: string;
  image?: string;
  logo?: string;
  banner?: string;
  category?: string;
  address?: string;
  city?: string;
  country: string;
  phone?: string;
  email?: string;
  rating: number;
  active: boolean;
  verified: boolean;
  followers: string[];
  products: string[];
  totalSales: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IOrder {
  _id?: string;
  orderNumber: string;
  customer: string;
  items: {
    product: string;
    quantity: number;
    price: number;
    total: number;
  }[];
  totalAmount: number;
  currency: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
    pincode: string;
  };
  trackingNumber?: string;
  vendor?: string;
  notes?: string;
  paymentStatus: 'pending' | 'completed' | 'failed';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IReview {
  _id?: string;
  product: string;
  customer: string;
  rating: number;
  title?: string;
  comment?: string;
  verified: boolean;
  helpful: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ICart {
  _id?: string;
  customer: string;
  items: {
    product: string;
    quantity: number;
    price: number;
    addedAt: Date;
  }[];
  totalItems: number;
  totalPrice: number;
  createdAt?: Date;
  updatedAt?: Date;
}
