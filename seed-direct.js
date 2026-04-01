const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI not found in .env.local');
  process.exit(1);
}

console.log('Connecting to MongoDB...');

mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    console.log('✓ Connected to MongoDB');

    // Define Schemas inline
    const UserSchema = new mongoose.Schema({
      email: { type: String, required: true, unique: true },
      password: { type: String, required: true },
      firstName: String,
      lastName: String,
      role: { type: String, enum: ['admin', 'vendor', 'customer'], default: 'customer' },
      phone: String,
      country: String,
      city: String,
      address: String,
      pincode: String,
      isActive: { type: Boolean, default: true },
      verified: { type: Boolean, default: false },
      vendorDetails: {
        storeName: String,
        storeDescription: String,
        businessRegistration: String,
        taxId: String,
        approved: Boolean,
      },
      createdAt: { type: Date, default: Date.now },
    });

    const ProductSchema = new mongoose.Schema({
      name: { type: String, required: true },
      description: String,
      price: { type: Number, required: true },
      salePrice: Number,
      category: String,
      stock: Number,
      sku: String,
      tags: [String],
      images: [String],
      vendor: mongoose.Schema.Types.ObjectId,
      store: mongoose.Schema.Types.ObjectId,
      active: Boolean,
      views: Number,
      purchases: Number,
      rating: Number,
      createdAt: { type: Date, default: Date.now },
    });

    const StoreSchema = new mongoose.Schema({
      name: String,
      description: String,
      vendor: mongoose.Schema.Types.ObjectId,
      category: String,
      city: String,
      country: String,
      phone: String,
      email: String,
      rating: Number,
      active: Boolean,
      verified: Boolean,
      followers: [mongoose.Schema.Types.ObjectId],
      products: [mongoose.Schema.Types.ObjectId],
      totalSales: Number,
      createdAt: { type: Date, default: Date.now },
    });

    const OrderSchema = new mongoose.Schema({
      orderNumber: String,
      customer: mongoose.Schema.Types.ObjectId,
      items: [
        {
          product: mongoose.Schema.Types.ObjectId,
          quantity: Number,
          price: Number,
          total: Number,
        },
      ],
      totalAmount: Number,
      currency: String,
      status: String,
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
      paymentStatus: String,
      createdAt: { type: Date, default: Date.now },
    });

    const ReviewSchema = new mongoose.Schema({
      product: mongoose.Schema.Types.ObjectId,
      customer: mongoose.Schema.Types.ObjectId,
      rating: Number,
      comment: String,
      verified: Boolean,
      createdAt: { type: Date, default: Date.now },
    });

    const UserPreferenceSchema = new mongoose.Schema({
      customer: mongoose.Schema.Types.ObjectId,
      preferredCategories: [String],
      wishlist: [mongoose.Schema.Types.ObjectId],
      productRatings: [
        {
          product: mongoose.Schema.Types.ObjectId,
          rating: Number,
        },
      ],
      viewedProducts: [mongoose.Schema.Types.ObjectId],
      createdAt: { type: Date, default: Date.now },
    });

    const User = mongoose.model('User', UserSchema);
    const Product = mongoose.model('Product', ProductSchema);
    const Store = mongoose.model('Store', StoreSchema);
    const Order = mongoose.model('Order', OrderSchema);
    const Review = mongoose.model('Review', ReviewSchema);
    const UserPreference = mongoose.model('UserPreference', UserPreferenceSchema);

    // Sample products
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
    ];

    console.log('\n🔄 Clearing existing data...');
    await User.deleteMany({});
    await Product.deleteMany({});
    await Store.deleteMany({});
    await Order.deleteMany({});
    await Review.deleteMany({});
    await UserPreference.deleteMany({});

    console.log('✓ Creating admin user...');
    const adminPassword = await bcrypt.hash('Admin@123', 10);
    const admin = await User.create({
      email: 'admin@shopnepal.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      phone: '+977-1-1234567',
      country: 'Nepal',
      city: 'Kathmandu',
      isActive: true,
      verified: true,
    });

    console.log('✓ Creating vendors...');
    const vendorPassword = await bcrypt.hash('Vendor@123', 10);
    const vendors = [];
    for (let i = 1; i <= 3; i++) {
      const vendor = await User.create({
        email: `vendor${i}@shopnepal.com`,
        password: vendorPassword,
        firstName: `Vendor${i}`,
        lastName: 'Nepal',
        role: 'vendor',
        phone: `+977-${i}-1234567`,
        country: 'Nepal',
        city: 'Kathmandu',
        isActive: true,
        verified: true,
        vendorDetails: {
          storeName: `Store ${i}`,
          storeDescription: `Premium store specializing in quality products`,
          businessRegistration: `REG00${i}`,
          taxId: `TAX00${i}`,
          approved: true,
        },
      });
      vendors.push(vendor);
    }

    console.log('✓ Creating stores...');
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

    console.log('✓ Creating products...');
    const createdProducts = [];
    for (let i = 0; i < SAMPLE_PRODUCTS.length; i++) {
      const vendor = vendors[i % vendors.length];
      const store = stores[i % stores.length];

      const product = await Product.create({
        ...SAMPLE_PRODUCTS[i],
        vendor: vendor._id,
        store: store._id,
        active: true,
        views: Math.floor(Math.random() * 100) + 10,
        purchases: Math.floor(Math.random() * 50) + 5,
        rating: Math.floor(Math.random() * 5) + 1,
      });

      createdProducts.push(product);
      store.products.push(product._id);
    }
    await Promise.all(stores.map((store) => store.save()));

    console.log('✓ Creating customers...');
    const customerPassword = await bcrypt.hash('Customer@123', 10);
    const customers = [];
    for (let i = 1; i <= 5; i++) {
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

      await UserPreference.create({
        customer: customer._id,
        preferredCategories: ['Electronics', 'Fashion & Apparel', 'Home & Kitchen'],
        wishlist: [],
        productRatings: [],
        viewedProducts: [],
      });

      customers.push(customer);
    }

    console.log('✓ Creating sample orders...');
    for (let i = 0; i < 10; i++) {
      const customer = customers[i % customers.length];
      const products = createdProducts.sort(() => Math.random() - 0.5).slice(0, 2);

      const items = products.map((product) => ({
        product: product._id,
        quantity: Math.floor(Math.random() * 3) + 1,
        price: product.salePrice || product.price,
        total: (product.salePrice || product.price) * (Math.floor(Math.random() * 3) + 1),
      }));

      const totalAmount = items.reduce((sum, item) => sum + item.total, 0);

      await Order.create({
        orderNumber: `ORD-${Date.now()}-${i}`,
        customer: customer._id,
        items,
        totalAmount,
        currency: 'NPR',
        status: ['pending', 'confirmed', 'shipped', 'delivered'][Math.floor(Math.random() * 4)],
        shippingAddress: {
          firstName: customer.firstName,
          lastName: customer.lastName,
          email: customer.email,
          phone: customer.phone,
          address: customer.address,
          city: customer.city,
          country: customer.country,
          pincode: '44600',
        },
        paymentStatus: ['pending', 'completed', 'failed'][Math.floor(Math.random() * 3)],
      });
    }

    console.log('\n✅ Database seeding completed successfully!\n');
    console.log('📋 Test Credentials:');
    console.log('Admin: admin@shopnepal.com / Admin@123');
    console.log('Vendor1: vendor1@shopnepal.com / Vendor@123');
    console.log('Vendor2: vendor2@shopnepal.com / Vendor@123');
    console.log('Vendor3: vendor3@shopnepal.com / Vendor@123');
    console.log('Customer1: customer1@shopnepal.com / Customer@123');
    console.log('Customer2: customer2@shopnepal.com / Customer@123');
    console.log('Customer3: customer3@shopnepal.com / Customer@123');
    console.log('Customer4: customer4@shopnepal.com / Customer@123');
    console.log('Customer5: customer5@shopnepal.com / Customer@123\n');
    console.log(`📊 Seeded: ${SAMPLE_PRODUCTS.length} products, 3 vendors, 5 customers, 10 orders`);

    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Error:', error.message);
    process.exit(1);
  });
