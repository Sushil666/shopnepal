# Quick Start Guide - ShopNepal

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Set Up Environment Variables
Create `.env.local` file in the project root:
```env
MONGODB_URI=mongodb://localhost:27017/shopnepal
```

**For MongoDB Atlas Cloud:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/shopnepal?retryWrites=true&w=majority
```

### Step 3: Start Development Server
```bash
npm run dev
```

Server will start at `http://localhost:3000`

### Step 4: Seed Database (Optional but Recommended)
In a new terminal:
```bash
npm run seed
```

This creates test data with sample users, products, and orders.

---

## 📱 Test Accounts

### Admin Dashboard
```
Email: admin@shopnepal.com
Password: Admin@123
Route: http://localhost:3000/admin/dashboard
```

### Vendor Dashboard
```
Email: vendor1@shopnepal.com
Password: Vendor@123
Route: http://localhost:3000/vendor/dashboard

Email: vendor2@shopnepal.com
Password: Vendor@123

Email: vendor3@shopnepal.com
Password: Vendor@123
```

### Customer Dashboard
```
Email: customer1@shopnepal.com
Password: Customer@123
Route: http://localhost:3000/customer/dashboard

Email: customer2@shopnepal.com
Password: Customer@123

Email: customer3@shopnepal.com
Password: Customer@123

Email: customer4@shopnepal.com
Password: Customer@123

Email: customer5@shopnepal.com
Password: Customer@123
```

---

## 🧪 Quick Testing

### Test Customer Flow
1. Login as `customer1@shopnepal.com` / `Customer@123`
2. Goto `/customer/products`
3. Add product to cart
4. View cart at `/customer/cart`
5. Checkout
6. View order at `/customer/history`
7. Check analytics at `/customer/analytics`

### Test Vendor Flow
1. Login as `vendor1@shopnepal.com` / `Vendor@123`
2. Check dashboard at `/vendor/dashboard`
3. View products at `/vendor/products`
4. View sales history at `/vendor/history`
5. Check analytics at `/vendor/analytics`

### Test Admin Flow
1. Login as `admin@shopnepal.com` / `Admin@123`
2. Check dashboard at `/admin/dashboard`
3. Manage customers at `/admin/customers`
4. Manage vendors at `/admin/vendors`
5. Manage products at `/admin/products`
6. View orders at `/admin/orders`
7. Check analytics at `/admin/analytics`

---

## 📊 All Available Routes

### Customer Routes
- `/customer/dashboard` - Main dashboard
- `/customer/products` - Browse products
- `/customer/cart` - Shopping cart
- `/customer/history` - Order history
- `/customer/profile` - Profile management
- `/customer/analytics` - Shopping analytics

### Vendor Routes
- `/vendor/dashboard` - Main dashboard
- `/vendor/products` - Manage products
- `/vendor/stores` - Manage stores
- `/vendor/history` - Sales history
- `/vendor/profile` - Profile management
- `/vendor/analytics` - Sales analytics

### Admin Routes
- `/admin/dashboard` - Main dashboard
- `/admin/customers` - Customer management
- `/admin/vendors` - Vendor management
- `/admin/products` - Product management
- `/admin/orders` - Order management
- `/admin/profile` - Profile management
- `/admin/analytics` - Platform analytics

### Public Routes
- `/auth/login` - Login page
- `/auth/register` - Registration page
- `/products/[id]` - Product detail page

---

## 🔧 Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Seed database with test data
npm run seed

# Direct seed script
node scripts/seed.js
```

---

## 💾 Database Information

### Collections Created by Seed
- `users` - All user accounts (admin, vendors, customers)
- `products` - All product listings
- `orders` - Customer orders
- `stores` - Vendor stores
- `user_preferences` - Customer preferences and wishlists
- `browsing_histories` - Customer browsing history
- `reviews` - Product reviews
- `carts` - Shopping carts

### Sample Data Created
- **1 Admin** account
- **3 Vendor** accounts
- **5 Customer** accounts
- **30+ Products** across categories:
  - Electronics
  - Fashion & Apparel
  - Home & Kitchen
  - Beauty & Personal Care
  - Sports & Outdoors
  - Books & Media
  - Toys & Games
- **10 Sample Orders**

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution:**
1. Make sure MongoDB is running: `mongod` (for local)
2. Check connection string in `.env.local`
3. For MongoDB Atlas, verify network access is allowed

### Port 3000 Already in Use
```
Command failed: npm run dev
Port 3000 is already in use
```

**Solution:**
```bash
# Kill process on port 3000
npm run dev -- -p 3001  # Use different port
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run dev
```

### Missing Environment Variables
```
Error: Please define the MONGODB_URI environment variable
```

**Solution:**
- Create `.env.local` file
- Add `MONGODB_URI=...` entry
- Restart development server

---

## 📖 Documentation

- **Testing Guide:** See `TESTING_GUIDE.md`
- **Implementation Details:** See `IMPLEMENTATION_SUMMARY.md`
- **README:** See `README.md`

---

## 🎯 Key Features

✅ Multi-role marketplace (Customer, Vendor, Admin)
✅ Real-time dashboards with dynamic data
✅ Shopping cart and order management
✅ Vendor store and product management
✅ Admin platform management
✅ Advanced analytics and charts
✅ Role-based access control
✅ Responsive design
✅ Toast notifications

---

## 📞 Support

For detailed testing instructions, see `TESTING_GUIDE.md`
For implementation details, see `IMPLEMENTATION_SUMMARY.md`

---

**Ready to get started?**
```bash
npm install && npm run dev
```

Visit `http://localhost:3000` and login with any test account above! 🚀
