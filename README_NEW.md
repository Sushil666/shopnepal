# ShopNepal - Multi-Role E-Commerce Marketplace

A comprehensive full-stack e-commerce platform built with Next.js 16, React 19, MongoDB, and TypeScript. ShopNepal supports three distinct user roles: Customers, Vendors, and Admins, each with their own dashboards, functionality, and analytics.

## ✨ Features

### 🎯 Multi-Role System
- **Customers**: Browse products, manage cart, place orders, track orders, view analytics
- **Vendors**: Manage products & stores, view sales, track customer orders, access sales analytics
- **Admins**: Manage platform, view statistics, manage users, platform-wide analytics

### 📊 Real-Time Dashboards
- Dynamic stat calculations from live database
- Real-time analytics with charts and metrics
- Personalized recommendations engine
- Role-specific analytics and insights

### 🛒 Complete E-Commerce Features
- Product browsing with search and filters
- Shopping cart management
- Order placement and tracking
- Order history with detailed views
- Wishlist functionality
- Product reviews and ratings

### 📈 Advanced Analytics
- Customer shopping analytics
- Vendor sales trends
- Admin platform metrics
- Performance dashboards
- Category breakdowns

### 🔐 Security & Access Control
- JWT-based authentication
- Role-based access control (RBAC)
- Password hashing with bcryptjs
- Protected API endpoints
- Middleware authentication

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd project

# 2. Install dependencies
npm install

# 3. Create .env.local file
echo "MONGODB_URI=mongodb://localhost:27017/shopnepal" > .env.local

# 4. Start development server
npm run dev

# 5. Seed database with test data (in another terminal)
npm run seed
```

Visit [http://localhost:3000](http://localhost:3000)

## 📱 Test Credentials

### Admin Account
```
Email: admin@shopnepal.com
Password: Admin@123
Dashboard: /admin/dashboard
```

### Vendor Accounts
```
Email: vendor1@shopnepal.com | Password: Vendor@123
Email: vendor2@shopnepal.com | Password: Vendor@123
Email: vendor3@shopnepal.com | Password: Vendor@123
Dashboard: /vendor/dashboard
```

### Customer Accounts
```
Email: customer1@shopnepal.com | Password: Customer@123
Email: customer2@shopnepal.com | Password: Customer@123
Email: customer3@shopnepal.com | Password: Customer@123
Email: customer4@shopnepal.com | Password: Customer@123
Email: customer5@shopnepal.com | Password: Customer@123
Dashboard: /customer/dashboard
```

## 📚 Documentation

- **[QUICK_START.md](./QUICK_START.md)** - 5-minute setup guide
- **[TESTING_GUIDE.md](./TESTING_GUIDE.md)** - Comprehensive testing instructions
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Detailed architecture overview
- **[DATA_FLOW.md](./DATA_FLOW.md)** - Page data flow diagrams
- **[COMPLETION_CHECKLIST.md](./COMPLETION_CHECKLIST.md)** - Project status

## 🏗️ Technology Stack

### Frontend
- **React 19** - UI library
- **Next.js 16** - Framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Shadcn UI** - Component library
- **Lucide React** - Icons
- **Chart.js** - Charting
- **React-Toastify** - Notifications

### Backend
- **Next.js API Routes** - Backend framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📂 Project Structure

```
src/
├── app/
│   ├── api/              # API routes
│   ├── admin/            # Admin pages (7 pages)
│   ├── customer/         # Customer pages (6 pages)
│   ├── vendor/           # Vendor pages (6 pages)
│   ├── products/         # Product detail page
│   └── auth/             # Authentication pages
├── components/
│   ├── common/           # Shared components
│   └── ui/               # UI components
├── lib/
│   ├── db/               # Database connection
│   ├── middleware/       # Authentication middleware
│   ├── models/           # MongoDB models
│   └── utils/            # Utility functions
└── types/                # TypeScript types
```

## 🎯 Page Structure (21 Total Pages)

### Customer Pages (6)
- Dashboard - Real-time stats and recommendations
- Products - Browse with search/filters
- Cart - Shopping cart management
- Order History - Track orders
- Profile - Account management
- Analytics - Shopping analytics

### Vendor Pages (6)
- Dashboard - Sales overview
- Products - Manage inventory
- Orders/History - Customer orders
- Stores - Store management
- Profile - Business profile
- Analytics - Sales analytics

### Admin Pages (7)
- Dashboard - Platform overview
- Customers - User management
- Vendors - Vendor approval
- Products - Product management
- Orders - Order management
- Profile - Admin account
- Analytics - Platform analytics

### Public Pages (2)
- Product Detail - Full product info
- Auth (Login/Register) - Authentication

## 🔄 Available API Endpoints

```
GET /api/products                    # Get all products
POST /api/products                   # Create product (vendor)
GET /api/products/[id]               # Get product detail
DELETE /api/products/[id]            # Delete product (vendor/admin)

GET /api/orders                      # Get user's orders
POST /api/orders                     # Create order
GET /api/orders/cart                 # Get cart
POST /api/orders/cart                # Add to cart
DELETE /api/orders/cart              # Remove from cart

GET /api/recommendations             # Get personalized recommendations

GET /api/users/admin/stats           # Get platform stats
GET /api/users/customers             # Get all customers
GET /api/users/vendors               # Get all vendors
GET /api/users/profile               # Get user profile
PUT /api/users/profile               # Update profile

POST /api/auth/register              # Register
POST /api/auth/login                 # Login
```

## 🧪 Testing

### Run Tests
```bash
npm run seed        # Populate with test data
npm run dev         # Start development server
npm run lint        # Run linter
npm run build       # Build for production
```

### Manual Testing
Follow the comprehensive testing guide in [TESTING_GUIDE.md](./TESTING_GUIDE.md)

## 📊 Database Models

- **User** - Customer, Vendor, Admin accounts
- **Product** - Product listings
- **Order** - Customer orders
- **Cart** - Shopping carts
- **Store** - Vendor stores
- **Review** - Product reviews
- **UserPreference** - Customer preferences
- **BrowsingHistory** - Customer browsing history

## 🔐 Security Features

- JWT token authentication
- Password hashing with bcrypt
- Role-based access control
- Protected API endpoints
- Input validation
- Error handling

## 🚀 Deployment

### Production Build
```bash
npm run build
npm start
```

### Environment Variables (Production)
```env
MONGODB_URI=mongodb+srv://...  # MongoDB Atlas URI
NODE_ENV=production
```

## 📈 Performance

- Optimized database queries
- Pagination on listing pages
- Image optimization
- CSS-in-JS optimization
- API response caching

## 🤝 Contributing

Contributions are welcomed! Please follow the code style and add tests for new features.

## 📝 Recent Updates

### February 22, 2026
- ✅ Fixed all dashboard pages with dynamic data
- ✅ Created missing profile and analytics pages
- ✅ Integrated real-time data fetching
- ✅ Added comprehensive documentation
- ✅ Completed all 21 pages with live data
- ✅ Implemented error handling and notifications
- ✅ Ready for testing and deployment

See [COMPLETION_CHECKLIST.md](./COMPLETION_CHECKLIST.md) for full details.

## 📞 Support

For detailed information:
- Setup help: See [QUICK_START.md](./QUICK_START.md)
- Testing: See [TESTING_GUIDE.md](./TESTING_GUIDE.md)
- Architecture: See [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)
- Data flow: See [DATA_FLOW.md](./DATA_FLOW.md)

## 📄 License

This project is proprietary. All rights reserved.

---

**Status:** Production Ready ✅ | **Last Updated:** February 22, 2026
