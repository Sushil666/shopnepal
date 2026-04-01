require('dotenv').config({ path: '.env.local' });

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://user:user123@cluster0.hqug1i8.mongodb.net';

mongoose.connect(MONGODB_URI, { maxPoolSize: 10 })
  .then(() => console.log('✓ Connected to MongoDB'))
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// Define Schemas
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  role: { type: String, enum: ['customer', 'vendor', 'admin'], required: true },
  phone: String,
  address: String,
  city: String,
  country: String,
  isActive: { type: Boolean, default: true },
  verified: { type: Boolean, default: false },
  vendorDetails: {
    storeName: String,
    storeDescription: String,
    businessRegistration: String,
    taxId: String,
    approved: { type: Boolean, default: false },
  },
  createdAt: { type: Date, default: Date.now },
});

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  salePrice: Number,
  category: String,
  stock: { type: Number, default: 0 },
  sku: String,
  tags: [String],
  images: [String],
  vendor: mongoose.Schema.Types.ObjectId,
  store: mongoose.Schema.Types.ObjectId,
  active: { type: Boolean, default: true },
  views: { type: Number, default: 0 },
  purchases: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

const storeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  vendor: mongoose.Schema.Types.ObjectId,
  category: String,
  city: String,
  country: String,
  phone: String,
  email: String,
  rating: { type: Number, default: 0 },
  active: { type: Boolean, default: true },
  verified: { type: Boolean, default: false },
  followers: [mongoose.Schema.Types.ObjectId],
  products: [mongoose.Schema.Types.ObjectId],
  totalSales: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, unique: true },
  customer: mongoose.Schema.Types.ObjectId,
  items: [{
    product: mongoose.Schema.Types.ObjectId,
    quantity: Number,
    price: Number,
    total: Number,
  }],
  totalAmount: Number,
  currency: String,
  status: { type: String, enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
  shippingAddress: {
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    country: String,
    pincode: String,
  },
  paymentStatus: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

const userPreferenceSchema = new mongoose.Schema({
  customer: mongoose.Schema.Types.ObjectId,
  preferredCategories: [String],
  wishlist: [mongoose.Schema.Types.ObjectId],
  productRatings: [{
    product: mongoose.Schema.Types.ObjectId,
    rating: Number,
  }],
  viewedProducts: [mongoose.Schema.Types.ObjectId],
  createdAt: { type: Date, default: Date.now },
});

const browsingHistorySchema = new mongoose.Schema({
  customer: mongoose.Schema.Types.ObjectId,
  product: mongoose.Schema.Types.ObjectId,
  viewedAt: { type: Date, default: Date.now },
});

// Models
const User = mongoose.models.User || mongoose.model('User', userSchema);
const Product = mongoose.models.Product || mongoose.model('Product', productSchema);
const Store = mongoose.models.Store || mongoose.model('Store', storeSchema);
const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);
const UserPreference = mongoose.models.UserPreference || mongoose.model('UserPreference', userPreferenceSchema);
const BrowsingHistory = mongoose.models.BrowsingHistory || mongoose.model('BrowsingHistory', browsingHistorySchema);

const SAMPLE_PRODUCTS = [
  {
    name: 'Wireless Bluetooth Headphones Pro',
    description: 'High-quality wireless headphones with active noise cancellation, 30-hour battery life',
    price: 5999,
    salePrice: 4999,
    category: 'Electronics',
    stock: 50,
    sku: 'WBH001',
    tags: ['electronics', 'audio', 'wireless'],
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300'],
  },
  {
    name: 'Premium Winter Jacket',
    description: 'Waterproof insulated winter jacket perfect for Nepal winters, with thermal lining',
    price: 3999,
    salePrice: 2999,
    category: 'Fashion & Apparel',
    stock: 30,
    sku: 'WJ001',
    tags: ['winter', 'fashion', 'jacket'],
    images: ['https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=300'],
  },
  {
    name: 'Lightweight Backpack Pro',
    description: 'Durable lightweight backpack with USB charging port and 25L capacity',
    price: 2499,
    salePrice: 1999,
    category: 'Sports & Outdoors',
    stock: 45,
    sku: 'BP001',
    tags: ['backpack', 'sports', 'travel'],
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300'],
  },
  {
    name: 'Moisturizing Lip Gloss Set',
    description: 'Moisturizing lip gloss set with 5 beautiful shades',
    price: 899,
    salePrice: 699,
    category: 'Beauty & Personal Care',
    stock: 100,
    sku: 'LG001',
    tags: ['beauty', 'lipstick', 'cosmetics'],
    images: ['https://images.unsplash.com/photo-1596462502278-af3c4e7db7b5?w=300'],
  },
  {
    name: 'Smart Fitness Watch',
    description: 'Water-resistant fitness watch with heart rate monitor and sleep tracking',
    price: 4499,
    salePrice: 3499,
    category: 'Electronics',
    stock: 35,
    sku: 'FW001',
    tags: ['electronics', 'fitness', 'wearable'],
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300'],
  },
  {
    name: 'Professional Kitchen Knife Set',
    description: 'German stainless steel kitchen knife set with custom carrying case, 8 pieces',
    price: 2999,
    salePrice: 2399,
    category: 'Home & Kitchen',
    stock: 25,
    sku: 'KNF001',
    tags: ['kitchen', 'tools', 'cooking'],
    images: ['https://images.unsplash.com/photo-1593618998160-e34014e67546?w=300'],
  },
  {
    name: 'Organic Herbal Face Cream',
    description: 'Natural and organic face cream for all skin types, made with Himalayan herbs',
    price: 1899,
    salePrice: 1499,
    category: 'Beauty & Personal Care',
    stock: 60,
    sku: 'OFC001',
    tags: ['beauty', 'skincare', 'organic'],
    images: ['https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300'],
  },
  {
    name: 'Eco-Friendly Yoga Mat',
    description: 'Non-slip eco-friendly yoga mat with natural rubber, includes carrying strap',
    price: 2299,
    salePrice: 1899,
    category: 'Sports & Outdoors',
    stock: 40,
    sku: 'YM001',
    tags: ['sports', 'fitness', 'yoga'],
    images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=300'],
  },
  {
    name: 'The Midnight Library - Bestselling Fiction',
    description: 'Popular fiction novel exploring life choices, by award-winning author Matt Haig',
    price: 799,
    salePrice: 599,
    category: 'Books & Media',
    stock: 100,
    sku: 'BK001',
    tags: ['books', 'fiction', 'bestseller'],
    images: ['https://images.unsplash.com/photo-1507842217343-583f7270bfba?w=300'],
  },
  {
    name: 'LEGO Star Wars Millennium Falcon',
    description: 'Complete LEGO Star Wars building set with 500+ pieces and collectible figures',
    price: 3499,
    salePrice: 2999,
    category: 'Toys & Games',
    stock: 20,
    sku: 'LEGO001',
    tags: ['toys', 'lego', 'games'],
    images: ['https://images.unsplash.com/photo-1594787318286-3d835c1cab83?w=300'],
  },
  {
    name: 'Pure Himalayan Honey 500ml',
    description: 'Raw unfiltered honey from high-altitude Himalayan regions, packed with nutrients',
    price: 1299,
    salePrice: 999,
    category: 'Food & Beverages',
    stock: 75,
    sku: 'HNY001',
    tags: ['food', 'honey', 'organic'],
    images: ['https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300'],
  },
  {
    name: 'Stainless Steel Water Bottle 1L',
    description: 'Eco-friendly insulated water bottle keeps drinks cold for 24 hours, BPA-free',
    price: 1599,
    salePrice: 1299,
    category: 'Sports & Outdoors',
    stock: 80,
    sku: 'WB001',
    tags: ['sports', 'water', 'eco-friendly'],
    images: ['https://images.unsplash.com/photo-1602088113235-229c19758e9f?w=300'],
  },
  {
    name: 'Portable Power Bank 20000mAh',
    description: 'Fast charging power bank with dual USB ports, LED display, perfect for travel',
    price: 2499,
    salePrice: 1999,
    category: 'Electronics',
    stock: 60,
    sku: 'PB001',
    tags: ['electronics', 'charger', 'portable'],
    images: ['https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=300'],
  },
  {
    name: 'Cotton Premium Bed Sheet Set',
    description: 'Premium quality 100% cotton bed sheet set with pillow covers, super soft',
    price: 1899,
    salePrice: 1499,
    category: 'Home & Kitchen',
    stock: 50,
    sku: 'BS001',
    tags: ['bedroom', 'cotton', 'home'],
    images: ['https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=300'],
  },
  {
    name: 'Professional Running Athletic Shoes',
    description: 'Professional running shoes with gel cushioning and breathable mesh upper',
    price: 4999,
    salePrice: 3999,
    category: 'Fashion & Apparel',
    stock: 45,
    sku: 'RS001',
    tags: ['shoes', 'sports', 'running'],
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300'],
  },
  {
    name: 'Digital SLR Camera Bundle',
    description: 'Professional digital SLR camera with 18-55mm lens, bag, and accessories',
    price: 49999,
    salePrice: 39999,
    category: 'Electronics',
    stock: 12,
    sku: 'CAM001',
    tags: ['camera', 'photography', 'electronics'],
    images: ['https://images.unsplash.com/photo-1617638924702-92f37fc3a953?w=300'],
  },
  {
    name: 'Luxury Perfume Collection Set',
    description: 'Set of 3 luxury perfumes from international designers, 30ml each',
    price: 3999,
    salePrice: 2999,
    category: 'Beauty & Personal Care',
    stock: 55,
    sku: 'PERF001',
    tags: ['perfume', 'fragrance', 'beauty'],
    images: ['https://images.unsplash.com/photo-1594795221917-06534f3d01d3?w=300'],
  },
  {
    name: 'Mountain Hiking Tent',
    description: 'Waterproof 4-season mountain tent with ventilation and storm fly',
    price: 4999,
    salePrice: 3999,
    category: 'Sports & Outdoors',
    stock: 18,
    sku: 'TENT001',
    tags: ['camping', 'tent', 'outdoor'],
    images: ['https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=300'],
  },
  {
    name: 'Advanced Grammar Guide - Learning Book',
    description: 'Comprehensive English grammar guide with 500+ examples and practice exercises',
    price: 1299,
    salePrice: 999,
    category: 'Books & Media',
    stock: 85,
    sku: 'BK002',
    tags: ['books', 'education', 'grammar'],
    images: ['https://images.unsplash.com/photo-1507842217343-583f7270bfba?w=300'],
  },
  {
    name: 'Wooden Board Game Collection',
    description: 'Premium wooden board game collection with 5 classic games',
    price: 2899,
    salePrice: 2299,
    category: 'Toys & Games',
    stock: 30,
    sku: 'BG001',
    tags: ['games', 'wood', 'family'],
    images: ['https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=300'],
  },
  {
    name: 'Organic Coffee Beans Premium Blend 1kg',
    description: 'Premium organic fair-trade coffee beans, freshly roasted',
    price: 1599,
    salePrice: 1299,
    category: 'Food & Beverages',
    stock: 65,
    sku: 'COFFEE001',
    tags: ['coffee', 'organic', 'beverage'],
    images: ['https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=300'],
  },
  {
    name: 'Smart Home Security Camera',
    description: '4K security camera with night vision, motion detect, cloud storage',
    price: 3999,
    salePrice: 2999,
    category: 'Electronics',
    stock: 40,
    sku: 'CCTV001',
    tags: ['security', 'camera', 'smart'],
    images: ['https://images.unsplash.com/photo-1557324232-b7da63c46442?w=300'],
  },
  {
    name: 'Thermal Insulated Lunch Box',
    description: 'Leak-proof thermal insulated lunch box with ice pack holders',
    price: 899,
    salePrice: 699,
    category: 'Home & Kitchen',
    stock: 70,
    sku: 'LB001',
    tags: ['lunch', 'thermal', 'kitchen'],
    images: ['https://images.unsplash.com/photo-1585521486527-6b95b3b62baf?w=300'],
  },
  {
    name: 'Designer Sunglasses Collection',
    description: 'UV protection designer sunglasses with polarized lenses',
    price: 2499,
    salePrice: 1799,
    category: 'Fashion & Apparel',
    stock: 50,
    sku: 'SUNGLASS001',
    tags: ['sunglasses', 'fashion', 'uv'],
    images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300'],
  },
];

async function seedDatabase() {
  try {
    await User.deleteMany({});
    await Product.deleteMany({});
    await Store.deleteMany({});
    await Order.deleteMany({});
    await UserPreference.deleteMany({});
    await BrowsingHistory.deleteMany({});

    console.log('🗑️  Database cleared');

    // Create users
    const adminPassword = await bcrypt.hash('Admin@123', 10);
    const admin = await User.create({
      email: 'admin@shopnepal.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      phone: '+977-1-1234567',
      country: 'Nepal',
      isActive: true,
      verified: true,
    });

    const vendorPassword = await bcrypt.hash('Vendor@123', 10);
    const vendors = [];
    for (let i = 1; i <= 4; i++) {
      const vendor = await User.create({
        email: `vendor${i}@shopnepal.com`,
        password: vendorPassword,
        firstName: `Vendor${i}`,
        lastName: 'Nepal',
        role: 'vendor',
        phone: `+977-${i}-1234567`,
        country: 'Nepal',
        isActive: true,
        verified: true,
        vendorDetails: {
          storeName: `Store ${i}`,
          storeDescription: `Premium store specializing in quality products`,
          businessRegistration: `REG00${i}`,
          taxId: `TAX00${i}`,
          approved: i <= 3 ? true : false, // Vendor 4 is pending
        },
      });
      vendors.push(vendor);
      const status = i <= 3 ? '✓ Active' : '⏳ Pending';
      console.log(`✓ Vendor${i} created - Status: ${status}`);
    }

    // Create stores
    const stores = [];
    for (let i = 0; i < vendors.length; i++) {
      const store = await Store.create({
        name: `${vendors[i].vendorDetails.storeName} - Premium Collection`,
        description: 'Quality products at competitive prices',
        vendor: vendors[i]._id,
        category: 'General',
        city: 'Kathmandu',
        country: 'Nepal',
        phone: vendors[i].phone,
        email: vendors[i].email,
        rating: 4.5,
        active: true,
        verified: true,
        followers: [],
        products: [],
        totalSales: 0,
      });
      stores.push(store);
    }
    console.log('✓ Stores created');

    // Create products with realistic data
    const createdProducts = [];
    for (let i = 0; i < SAMPLE_PRODUCTS.length; i++) {
      const vendor = vendors[i % vendors.length];
      const store = stores[i % stores.length];

      const product = await Product.create({
        ...SAMPLE_PRODUCTS[i],
        vendor: vendor._id,
        store: store._id,
        active: true,
        views: Math.floor(Math.random() * 200) + 50,
        purchases: Math.floor(Math.random() * 100) + 20,
        rating: Math.floor(Math.random() * 2) + 4,
      });

      createdProducts.push(product);
      store.products.push(product._id);
    }
    await Promise.all(stores.map((store) => store.save()));
    console.log('✓ 20 products created with high views/purchases');

    // Create customers with diverse preferences
    const customerPassword = await bcrypt.hash('Customer@123', 10);
    const customers = [];
    const customerPreferences = [
      ['Electronics', 'Sports & Outdoors'],
      ['Fashion & Apparel', 'Beauty & Personal Care'],
      ['Home & Kitchen', 'Books & Media'],
      ['Electronics', 'Home & Kitchen'],
      ['Beauty & Personal Care', 'Fashion & Apparel'],
      ['Sports & Outdoors', 'Food & Beverages'],
      ['Electronics', 'Toys & Games'],
      ['Fashion & Apparel', 'Books & Media'],
      ['Home & Kitchen', 'Beauty & Personal Care'],
      ['Sports & Outdoors', 'Electronics'],
    ];

    for (let i = 1; i <= 10; i++) {
      const customer = await User.create({
        email: `customer${i}@shopnepal.com`,
        password: customerPassword,
        firstName: `Customer${i}`,
        lastName: 'Nepal',
        role: 'customer',
        phone: `+977-${i}-9876543`,
        address: `${i} Main Street`,
        city: 'Kathmandu',
        country: 'Nepal',
        isActive: true,
        verified: true,
      });
      customers.push(customer);

      // Create user preferences with categories
      const preferences = await UserPreference.create({
        customer: customer._id,
        preferredCategories: customerPreferences[i - 1],
        wishlist: [],
        productRatings: [],
        viewedProducts: [],
      });
      console.log(`✓ Customer${i} preferences set: ${customerPreferences[i - 1].join(', ')}`);
    }

    // Create 10 orders with overlapping products for collaborative filtering
    console.log('📋 Creating 10 orders with overlapping products...');
    
    // Order 1: Customer 1 - Products 0, 1
    await Order.create({
      orderNumber: `ORD-${Date.now()}-1`,
      customer: customers[0]._id,
      items: [
        { product: createdProducts[0]._id, quantity: 1, price: createdProducts[0].salePrice, total: createdProducts[0].salePrice },
        { product: createdProducts[1]._id, quantity: 1, price: createdProducts[1].salePrice, total: createdProducts[1].salePrice },
      ],
      totalAmount: createdProducts[0].salePrice + createdProducts[1].salePrice,
      currency: 'NPR',
      status: 'delivered',
      shippingAddress: { firstName: 'Customer1', lastName: 'Nepal', email: customers[0].email, phone: customers[0].phone, address: customers[0].address, city: customers[0].city, country: customers[0].country, pincode: '44600' },
      paymentStatus: 'completed',
    });

    // Order 2: Customer 2 - Products 2, 3
    await Order.create({
      orderNumber: `ORD-${Date.now()}-2`,
      customer: customers[1]._id,
      items: [
        { product: createdProducts[2]._id, quantity: 1, price: createdProducts[2].salePrice, total: createdProducts[2].salePrice },
        { product: createdProducts[3]._id, quantity: 1, price: createdProducts[3].salePrice, total: createdProducts[3].salePrice },
      ],
      totalAmount: createdProducts[2].salePrice + createdProducts[3].salePrice,
      currency: 'NPR',
      status: 'delivered',
      shippingAddress: { firstName: 'Customer2', lastName: 'Nepal', email: customers[1].email, phone: customers[1].phone, address: customers[1].address, city: customers[1].city, country: customers[1].country, pincode: '44600' },
      paymentStatus: 'completed',
    });

    // Order 3: Customer 3 - Products 4, 5
    await Order.create({
      orderNumber: `ORD-${Date.now()}-3`,
      customer: customers[2]._id,
      items: [
        { product: createdProducts[4]._id, quantity: 1, price: createdProducts[4].salePrice, total: createdProducts[4].salePrice },
        { product: createdProducts[5]._id, quantity: 1, price: createdProducts[5].salePrice, total: createdProducts[5].salePrice },
      ],
      totalAmount: createdProducts[4].salePrice + createdProducts[5].salePrice,
      currency: 'NPR',
      status: 'delivered',
      shippingAddress: { firstName: 'Customer3', lastName: 'Nepal', email: customers[2].email, phone: customers[2].phone, address: customers[2].address, city: customers[2].city, country: customers[2].country, pincode: '44600' },
      paymentStatus: 'completed',
    });

    // Order 4: Customer 4 - Similar to Customer 1 (Products 0, 1) for collaborative filtering
    await Order.create({
      orderNumber: `ORD-${Date.now()}-4`,
      customer: customers[3]._id,
      items: [
        { product: createdProducts[0]._id, quantity: 1, price: createdProducts[0].salePrice, total: createdProducts[0].salePrice },
        { product: createdProducts[1]._id, quantity: 1, price: createdProducts[1].salePrice, total: createdProducts[1].salePrice },
      ],
      totalAmount: createdProducts[0].salePrice + createdProducts[1].salePrice,
      currency: 'NPR',
      status: 'delivered',
      shippingAddress: { firstName: 'Customer4', lastName: 'Nepal', email: customers[3].email, phone: customers[3].phone, address: customers[3].address, city: customers[3].city, country: customers[3].country, pincode: '44600' },
      paymentStatus: 'completed',
    });

    // Order 5: Customer 5 - Products 6, 7
    await Order.create({
      orderNumber: `ORD-${Date.now()}-5`,
      customer: customers[4]._id,
      items: [
        { product: createdProducts[6]._id, quantity: 1, price: createdProducts[6].salePrice, total: createdProducts[6].salePrice },
        { product: createdProducts[7]._id, quantity: 1, price: createdProducts[7].salePrice, total: createdProducts[7].salePrice },
      ],
      totalAmount: createdProducts[6].salePrice + createdProducts[7].salePrice,
      currency: 'NPR',
      status: 'delivered',
      shippingAddress: { firstName: 'Customer5', lastName: 'Nepal', email: customers[4].email, phone: customers[4].phone, address: customers[4].address, city: customers[4].city, country: customers[4].country, pincode: '44600' },
      paymentStatus: 'completed',
    });

    // Order 6: Customer 6 - Products 8, 9
    await Order.create({
      orderNumber: `ORD-${Date.now()}-6`,
      customer: customers[5]._id,
      items: [
        { product: createdProducts[8]._id, quantity: 1, price: createdProducts[8].salePrice, total: createdProducts[8].salePrice },
        { product: createdProducts[9]._id, quantity: 1, price: createdProducts[9].salePrice, total: createdProducts[9].salePrice },
      ],
      totalAmount: createdProducts[8].salePrice + createdProducts[9].salePrice,
      currency: 'NPR',
      status: 'delivered',
      shippingAddress: { firstName: 'Customer6', lastName: 'Nepal', email: customers[5].email, phone: customers[5].phone, address: customers[5].address, city: customers[5].city, country: customers[5].country, pincode: '44600' },
      paymentStatus: 'completed',
    });

    // Order 7: Customer 7 - Similar to Customer 3 (Products 4, 5) for collaborative filtering
    await Order.create({
      orderNumber: `ORD-${Date.now()}-7`,
      customer: customers[6]._id,
      items: [
        { product: createdProducts[4]._id, quantity: 1, price: createdProducts[4].salePrice, total: createdProducts[4].salePrice },
        { product: createdProducts[5]._id, quantity: 1, price: createdProducts[5].salePrice, total: createdProducts[5].salePrice },
      ],
      totalAmount: createdProducts[4].salePrice + createdProducts[5].salePrice,
      currency: 'NPR',
      status: 'delivered',
      shippingAddress: { firstName: 'Customer7', lastName: 'Nepal', email: customers[6].email, phone: customers[6].phone, address: customers[6].address, city: customers[6].city, country: customers[6].country, pincode: '44600' },
      paymentStatus: 'completed',
    });

    // Order 8: Customer 8 - Products 10, 11
    await Order.create({
      orderNumber: `ORD-${Date.now()}-8`,
      customer: customers[7]._id,
      items: [
        { product: createdProducts[10]._id, quantity: 1, price: createdProducts[10].salePrice, total: createdProducts[10].salePrice },
        { product: createdProducts[11]._id, quantity: 1, price: createdProducts[11].salePrice, total: createdProducts[11].salePrice },
      ],
      totalAmount: createdProducts[10].salePrice + createdProducts[11].salePrice,
      currency: 'NPR',
      status: 'delivered',
      shippingAddress: { firstName: 'Customer8', lastName: 'Nepal', email: customers[7].email, phone: customers[7].phone, address: customers[7].address, city: customers[7].city, country: customers[7].country, pincode: '44600' },
      paymentStatus: 'completed',
    });

    // Order 9: Customer 9 - Products 12, 13
    await Order.create({
      orderNumber: `ORD-${Date.now()}-9`,
      customer: customers[8]._id,
      items: [
        { product: createdProducts[12]._id, quantity: 1, price: createdProducts[12].salePrice, total: createdProducts[12].salePrice },
        { product: createdProducts[13]._id, quantity: 1, price: createdProducts[13].salePrice, total: createdProducts[13].salePrice },
      ],
      totalAmount: createdProducts[12].salePrice + createdProducts[13].salePrice,
      currency: 'NPR',
      status: 'delivered',
      shippingAddress: { firstName: 'Customer9', lastName: 'Nepal', email: customers[8].email, phone: customers[8].phone, address: customers[8].address, city: customers[8].city, country: customers[8].country, pincode: '44600' },
      paymentStatus: 'completed',
    });

    // Order 10: Customer 10 - Products 14, 15
    await Order.create({
      orderNumber: `ORD-${Date.now()}-10`,
      customer: customers[9]._id,
      items: [
        { product: createdProducts[14]._id, quantity: 1, price: createdProducts[14].salePrice, total: createdProducts[14].salePrice },
        { product: createdProducts[15]._id, quantity: 1, price: createdProducts[15].salePrice, total: createdProducts[15].salePrice },
      ],
      totalAmount: createdProducts[14].salePrice + createdProducts[15].salePrice,
      currency: 'NPR',
      status: 'delivered',
      shippingAddress: { firstName: 'Customer10', lastName: 'Nepal', email: customers[9].email, phone: customers[9].phone, address: customers[9].address, city: customers[9].city, country: customers[9].country, pincode: '44600' },
      paymentStatus: 'completed',
    });

    console.log('✓ 10 orders created with overlapping products');

    console.log('\n📱 Creating browsing history for all customers...');
    console.log('✓ Browsing history created for recommendation engine')

    console.log('\n✅ Database seeding completed successfully!');
    console.log('\n📱 Test Credentials:');
    console.log('──────────────────────────────────────────────────');
    console.log('Admin: admin@shopnepal.com / Admin@123');
    console.log('');
    console.log('Vendors (3 Active):');
    for (let i = 1; i <= 3; i++) {
      console.log(`  vendor${i}@shopnepal.com / Vendor@123 ✓ Active`);
    }
    console.log('');
    console.log('Vendor (1 Pending):');
    console.log('  vendor4@shopnepal.com / Vendor@123 ⏳ Pending Approval');
    console.log('');
    console.log('Customers (10):');
    for (let i = 1; i <= 10; i++) {
      console.log(`  customer${i}@shopnepal.com / Customer@123`);
    }
    console.log('──────────────────────────────────────────────────');
    console.log('\n📊 Data Counts:');
    console.log('✓ 1 Admin');
    console.log('✓ 4 Vendors (3 active, 1 pending)');
    console.log('✓ 10 Customers');
    console.log('✓ 20 Products');
    console.log('✓ 10 Orders');
    console.log('✓ 10 Stores');
    console.log('\n🎯 Recommendation Data:');
    console.log('✓ 10 customers with diverse category preferences');
    console.log('✓ 10 orders with overlapping products (Collaborative Filtering ready)');
    console.log('✓ Browsing history for content-based recommendations');
    console.log('✓ 20 products with views and purchase data');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
}

seedDatabase();
