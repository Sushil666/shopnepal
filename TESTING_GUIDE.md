# ShopNepal - Complete Testing & Data Guide

## Overview
This document provides comprehensive instructions for testing all pages with dynamic data and verifying that all functionality works correctly.

## Prerequisites
- Node.js and npm installed
- MongoDB instance running (local or cloud)
- Environment variables configured (.env.local)

## Environment Setup

### 1. Configure Environment Variables
Create or update `.env.local` file in the project root:

```env
MONGODB_URI=mongodb://localhost:27017/shopnepal
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/shopnepal
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Database Seeding

### Run the Seed Script
```bash
npm run seed
```

This will:
- Create 1 admin account
- Create 3 vendor accounts with stores
- Create 5 customer accounts
- Create 30+ sample products across all categories
- Create 10 sample orders

### Test Credentials

**Admin Account:**
- Email: `admin@shopnepal.com`
- Password: `Admin@123`

**Vendor Accounts:**
- Email: `vendor1@shopnepal.com` | Password: `Vendor@123`
- Email: `vendor2@shopnepal.com` | Password: `Vendor@123`
- Email: `vendor3@shopnepal.com` | Password: `Vendor@123`

**Customer Accounts:**
- Email: `customer1@shopnepal.com` | Password: `Customer@123`
- Email: `customer2@shopnepal.com` | Password: `Customer@123`
- Email: `customer3@shopnepal.com` | Password: `Customer@123`
- Email: `customer4@shopnepal.com` | Password: `Customer@123`
- Email: `customer5@shopnepal.com` | Password: `Customer@123`

## Page Testing Checklist

### 1. Authentication Pages
- [ ] `/auth/login` - Login page with all three roles
- [ ] `/auth/register` - Registration page

**Test Cases:**
- Login as each role (admin, vendor, customer)
- Try invalid credentials
- Register new account
- Verify role-based redirects

### 2. Customer Pages

#### Dashboard (`/customer/dashboard`)
- [ ] Displays dynamic user stats from orders
- [ ] Shows total orders count
- [ ] Shows delivered orders count
- [ ] Shows total spent amount
- [ ] Shows wishlist items
- [ ] Displays recommended products
- [ ] Charts displaying spending trends

**Test:**
```
1. Login as customer1@shopnepal.com
2. Verify all stats are populated with real data
3. Check that recommendations are displayed
4. Verify charts render correctly
```

#### Products Page (`/customer/products`)
- [ ] Products list fetched from database
- [ ] Search functionality works
- [ ] Category filter works
- [ ] Pagination works
- [ ] Product images display
- [ ] Prices display correctly

**Test:**
```
1. Browse products
2. Search for "wireless" or "jacket"
3. Filter by category
4. Verify pagination
```

#### Cart Page (`/customer/cart`)
- [ ] Add products to cart
- [ ] Update quantities
- [ ] Remove from cart
- [ ] Total price calculation
- [ ] Checkout process

**Test:**
```
1. Add multiple products to cart
2. Update quantities
3. Remove an item
4. Verify total calculates correctly
5. Complete checkout
```

#### Order History (`/customer/history`)
- [ ] Lists all customer orders
- [ ] Shows order details
- [ ] Displays order status
- [ ] Shows items in order
- [ ] Shows shipping address

**Test:**
```
1. After placing an order, navigate to history
2. Verify order appears in list
3. Click to expand and verify details
4. Check status badge colors are correct
```

#### Profile Page (`/customer/profile`)
- [ ] Displays user information
- [ ] Can edit profile fields
- [ ] Shows account creation date
- [ ] Can save changes

**Test:**
```
1. Update phone number or address
2. Click Save
3. Verify changes persist (refresh page)
```

#### Analytics Page (`/customer/analytics`)
- [ ] Displays spending trends chart
- [ ] Shows category breakdown
- [ ] Displays order status pie chart
- [ ] Shows shopping summary metrics
- [ ] Displays purchase habits

**Test:**
```
1. Verify all charts display correctly
2. Check spending data matches orders
3. Verify metrics calculations
```

### 3. Vendor Pages

#### Dashboard (`/vendor/dashboard`)
- [ ] Shows vendor stats (stores, products, orders, revenue)
- [ ] Fetches real data from database
- [ ] Charts display correctly
- [ ] All metrics are dynamic

**Test:**
```
1. Login as vendor1@shopnepal.com
2. Verify all stats are populated
3. Check charts render
4. Logout and login as vendor2, verify different data
```

#### Products Page (`/vendor/products`)
- [ ] Lists vendor's products only
- [ ] Search functionality
- [ ] Can add new product (with button)
- [ ] Edit functionality available
- [ ] Delete functionality available

**Test:**
```
1. Browse products
2. Search for specific product
3. Verify only vendor's products show
```

#### Orders/History Page (`/vendor/history`)
- [ ] Lists all orders for vendor's products
- [ ] Shows customer information
- [ ] Shows order details
- [ ] Shows total amounts

**Test:**
```
1. Navigate to history
2. Verify orders from customers display
3. Click to expand order details
4. Check all information displays correctly
```

#### Stores Page (`/vendor/stores`)
- [ ] Lists vendor's stores
- [ ] Shows store statistics
- [ ] Displays ratings and followers
- [ ] Shows total sales

**Test:**
```
1. Check stores list displays
2. Verify store metrics show
```

#### Profile Page (`/vendor/profile`)
- [ ] Displays personal information
- [ ] Shows business details
- [ ] Can edit all fields
- [ ] Shows verification status

**Test:**
```
1. Update store name or description
2. Save changes
3. Verify persistence
```

#### Analytics Page (`/vendor/analytics`)
- [ ] Shows sales metrics
- [ ] Displays weekly sales chart
- [ ] Shows inventory status
- [ ] Lists top products with sales data
- [ ] Shows category breakdown

**Test:**
```
1. Verify all metrics display
2. Check charts render correctly
3. Verify top products table data
```

### 4. Admin Pages

#### Dashboard (`/admin/dashboard`)
- [ ] Shows platform-wide stats
- [ ] Fetches real data from database
- [ ] Displays customer, vendor, product counts
- [ ] Shows recent orders
- [ ] Shows top products
- [ ] Monthly revenue chart

**Test:**
```
1. Login as admin@shopnepal.com
2. Verify all stats are actual database values
3. Check recent orders display correctly
4. Verify charts render
```

#### Customers Page (`/admin/customers`)
- [ ] Lists all customers
- [ ] Search functionality
- [ ] Toggle customer active status
- [ ] Shows customer details

**Test:**
```
1. Search for customer
2. View customer details
3. Try toggling active status
```

#### Vendors Page (`/admin/vendors`)
- [ ] Lists all vendors
- [ ] Shows vendor store information
- [ ] Can approve/reject vendors
- [ ] Search functionality

**Test:**
```
1. View all vendors
2. Check store details display
3. Approve/reject vendor (if controls present)
```

#### Products Page (`/admin/products`)
- [ ] Lists all products
- [ ] Search by name or SKU
- [ ] Can view, edit, delete
- [ ] Shows status indicators

**Test:**
```
1. Search for product
2. Try delete action
3. Verify product is removed
```

#### Orders Page (`/admin/orders`)
- [ ] Lists all orders
- [ ] Filter by status
- [ ] Search by order number
- [ ] Shows detailed order info

**Test:**
```
1. View all orders
2. Filter by status (pending, shipped, etc.)
3. Search for specific order
```

#### Profile Page (`/admin/profile`)
- [ ] Displays admin information
- [ ] Can edit profile
- [ ] Shows admin status

**Test:**
```
1. Update profile information
2. Save and verify
```

#### Analytics Page (`/admin/analytics`)
- [ ] Shows platform metrics
- [ ] Revenue trends chart
- [ ] Monthly orders chart
- [ ] Category sales pie chart
- [ ] Performance metrics table

**Test:**
```
1. Verify all charts display
2. Check metrics accuracy
3. Review performance table
```

### 5. Product Detail Page (`/products/[id]`)
- [ ] Loads product details correctly
- [ ] Shows images
- [ ] Displays price and sale price
- [ ] Shows quantity selector
- [ ] Add to cart button works
- [ ] Add to wishlist available

**Test:**
```
1. Navigate to product detail
2. Increase/decrease quantity
3. Add to cart
4. Verify cart updated
```

## Data Validation Tests

### 1. Data Consistency
```
- Verify product counts in admin match products page
- Verify order totals calculate correctly
- Verify customer counts match reality
```

### 2. Real-time Updates
```
- Add product to cart → verify count updates
- Place order → verify appears in order history
- Update profile → verify displays immediately
```

### 3. Role-Based Access Control
```
- Customer cannot access /vendor/* routes
- Vendor cannot access /admin/* routes
- Admin can only see their own data (or all data)
```

### 4. Error Handling
```
- Try accessing non-existent product
- Try invalid operations (cart without auth)
- Check error messages are helpful
```

## Performance Checks

- [ ] Pages load in < 2 seconds
- [ ] Charts render smoothly
- [ ] Search results appear quickly
- [ ] No console errors
- [ ] Responsive on mobile

## Troubleshooting

### Database Connection Issues
```bash
# Check MongoDB is running
# For local MongoDB:
mongod

# Test connection in Node.js:
node -e "require('mongoose').connect('mongodb://localhost:27017/shopnepal')"
```

### API Errors
```bash
# Check browser console (F12)
# Look for 401 errors - re-login required
# Look for 500 errors - check server logs
```

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

## Summary of Fixes Applied

✅ **Customer Dashboard** - Added dynamic data fetching for stats
✅ **Vendor Dashboard** - Added dynamic stats from database
✅ **Admin Dashboard** - Already had dynamic data fetching
✅ **Vendor History Page** - Created with order data
✅ **Vendor Profile Page** - Created with profile management
✅ **Admin Profile Page** - Created with admin profile
✅ **Vendor Analytics Page** - Created with sales analytics
✅ **Customer Analytics Page** - Created with shopping analytics
✅ **Admin Analytics Page** - Created with platform analytics
✅ **All Pages** - Dynamic data integration and error handling

## Next Steps

1. Run seed script to populate data
2. Test each page following the checklist above
3. Verify all API calls return expected data
4. Check responsive design on mobile
5. Test cross-browser compatibility
6. Performance testing and optimization
