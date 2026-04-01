# ShopNepal - Page Data Flow Documentation

## Overview
This document details the data flow for each page in the ShopNepal application, showing where data comes from and how it's displayed.

---

## 🏠 Dashboard Pages

### Customer Dashboard (`/customer/dashboard`)
```
┌─────────────────────────────────────────────────────┐
│ /customer/dashboard                                 │
├─────────────────────────────────────────────────────┤
│                                                     │
│ On Mount:                                           │
│ ├─ fetch /api/orders (customer's orders)           │
│ │  └─> Calculate: delivered count, total spent     │
│ └─ fetch /api/recommendations (personalized)       │
│    └─> Display in recommendations section          │
│                                                     │
│ Display Elements:                                   │
│ ├─ Welcome message (from localStorage user)        │
│ ├─ Metrics Cards:                                   │
│ │  ├─ Active Orders (from orders count)            │
│ │  ├─ Wishlist Items (generated)                   │
│ │  ├─ Delivered Orders (filtered orders)           │
│ │  └─ Total Spent (sum of order amounts)           │
│ ├─ Charts:                                          │
│ │  ├─ Views by Category (pie chart)                │
│ │  └─ Monthly Spending (line chart)                │
│ └─ Recommended Products (from API)                 │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Data Sources:**
- `/api/orders` → Customer's orders
- `/api/recommendations` → Recommended products
- `localStorage` → Current user info

**Calculations:**
```javascript
totalOrders = orders.length
deliveredOrders = orders.filter(o => o.status === 'delivered').length
totalSpent = orders.reduce((sum, o) => sum + o.totalAmount, 0)
```

---

### Vendor Dashboard (`/vendor/dashboard`)
```
┌─────────────────────────────────────────────────────┐
│ /vendor/dashboard                                   │
├─────────────────────────────────────────────────────┤
│                                                     │
│ On Mount:                                           │
│ ├─ fetch /api/products (vendor's products)         │
│ │  └─> Count total products                        │
│ └─ fetch /api/orders (vendor's orders)             │
│    └─> Calculate revenue and active orders         │
│                                                     │
│ Display Elements:                                   │
│ ├─ Welcome message (store name from user)          │
│ ├─ Metrics Cards:                                   │
│ │  ├─ Active Stores (generated: 1-2)              │
│ │  ├─ Total Products (from products count)         │
│ │  ├─ Active Orders (non-delivered orders)         │
│ │  └─ Total Revenue (sum of order amounts)         │
│ ├─ Charts:                                          │
│ │  ├─ Weekly Sales (line chart)                    │
│ │  └─ Product Inventory (bar chart)                │
│ └─ Management Sections (links)                     │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Data Sources:**
- `/api/products` → Vendor's products
- `/api/orders` → Vendor's orders
- `localStorage` → Vendor info

---

### Admin Dashboard (`/admin/dashboard`)
```
┌─────────────────────────────────────────────────────┐
│ /admin/dashboard                                    │
├─────────────────────────────────────────────────────┤
│                                                     │
│ On Mount:                                           │
│ └─ fetch /api/users/admin/stats (platform stats)   │
│    ├─ totalCustomers                               │
│    ├─ totalVendors                                 │
│    ├─ totalProducts                                │
│    ├─ totalOrders                                  │
│    ├─ totalRevenue                                 │
│    ├─ recentOrders (with customer details)         │
│    ├─ topProducts                                  │
│    └─ monthlySales (for chart)                     │
│                                                     │
│ Display Elements:                                   │
│ ├─ Metrics Cards (5 cards with stats)              │
│ ├─ Charts:                                          │
│ │  ├─ Monthly Revenue (line chart)                 │
│ │  └─ Top Products (data display)                  │
│ ├─ Management Links (3 cards)                      │
│ └─ Recent Orders Table                             │
│    ├─ Order ID                                     │
│    ├─ Customer Name                                │
│    ├─ Amount                                       │
│    ├─ Status Badge                                 │
│    └─ Date                                         │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Data Sources:**
- `/api/users/admin/stats` → All statistics

**Calculations in Backend:**
```javascript
totalCustomers = User.count({ role: 'customer' })
totalVendors = User.count({ role: 'vendor' })
totalProducts = Product.count({ active: true })
totalOrders = Order.count()
totalRevenue = Order.sum('totalAmount')
monthlySales = Order.aggregate(group by month)
topProducts = Product.find().sort({ purchases: -1 }).limit(5)
recentOrders = Order.find().sort({ createdAt: -1 }).limit(10)
```

---

## 📦 Product Pages

### Products Listing (`/customer/products`)
```
┌─────────────────────────────────────────────────────┐
│ /customer/products                                  │
├─────────────────────────────────────────────────────┤
│                                                     │
│ On Mount:                                           │
│ └─ fetch /api/products?category=X&page=Y&limit=12   │
│    └─> Display products grid                       │
│                                                     │
│ On Interaction:                                     │
│ ├─ Search term change → Filter locally             │
│ ├─ Category filter → Refetch with new params       │
│ └─ Page change → Refetch with new page number      │
│                                                     │
│ Display Elements:                                   │
│ ├─ Search bar (local filtering)                    │
│ ├─ Category dropdown (server-side filtering)       │
│ └─ Products Grid:                                   │
│    ├─ Image                                        │
│    ├─ Name                                         │
│    ├─ Price                                        │
│    └─ Actions (View, Add to Wishlist)              │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Data Sources:**
- `/api/products` → Products list with pagination

**Query Parameters:**
```
?category=Electronics&page=1&limit=12
```

---

### Product Detail (`/products/[id]`)
```
┌─────────────────────────────────────────────────────┐
│ /products/[id]                                      │
├─────────────────────────────────────────────────────┤
│                                                     │
│ On Mount:                                           │
│ └─ fetch /api/products/[id] (product details)      │
│    ├─ name, description, price, images             │
│    ├─ vendor details                               │
│    ├─ reviews                                      │
│    ├─ specifications                               │
│    └─ stock status                                 │
│                                                     │
│ On Add to Cart:                                     │
│ └─ POST /api/orders/cart                           │
│    ├─ productId, quantity                          │
│    └─ Update cart state                            │
│                                                     │
│ Display Elements:                                   │
│ ├─ Product Gallery                                 │
│ ├─ Product Info:                                    │
│ │  ├─ Name & brand                                 │
│ │  ├─ Rating & reviews                             │
│ │  ├─ Price (original & sale)                      │
│ │  └─ Specifications                               │
│ ├─ Quantity Selector                               │
│ ├─ Add to Cart Button                              │
│ ├─ Add to Wishlist Button                          │
│ └─ Customer Reviews Section                        │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Data Sources:**
- `/api/products/[id]` → Product details
- `localStorage` → User info for cart operations

---

## 🛒 Order & Cart Pages

### Shopping Cart (`/customer/cart`)
```
┌─────────────────────────────────────────────────────┐
│ /customer/cart                                      │
├─────────────────────────────────────────────────────┤
│                                                     │
│ On Mount:                                           │
│ └─ fetch /api/orders/cart (user's cart)            │
│    ├─ cart items with product details              │
│    └─ Display in table                             │
│                                                     │
│ On User Actions:                                    │
│ ├─ Remove Item → DELETE /api/orders/cart           │
│ ├─ Update Qty → PUT /api/orders/cart               │
│ └─ Checkout → POST /api/orders (create order)      │
│    └─> Redirect to /customer/history               │
│                                                     │
│ Display Elements:                                   │
│ ├─ Cart Empty State (if no items)                  │
│ ├─ Items Table:                                     │
│ │  ├─ Product Image                                │
│ │  ├─ Product Name                                 │
│ │  ├─ Unit Price                                   │
│ │  ├─ Quantity (editable)                          │
│ │  └─ Item Total                                   │
│ ├─ Cart Summary:                                    │
│ │  ├─ Subtotal                                     │
│ │  ├─ Shipping                                     │
│ │  ├─ Tax                                          │
│ │  └─ Total                                        │
│ └─ Checkout Button                                 │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Data Sources:**
- `/api/orders/cart` → Cart contents

**Calculations:**
```javascript
itemTotal = item.quantity * item.price
subtotal = items.sum(itemTotal)
total = subtotal + shipping + tax
```

---

### Order History (`/customer/history`)
```
┌─────────────────────────────────────────────────────┐
│ /customer/history                                   │
├─────────────────────────────────────────────────────┤
│                                                     │
│ On Mount:                                           │
│ └─ fetch /api/orders (customer's orders)           │
│    └─> Display in collapsible list                 │
│                                                     │
│ On Expand Order:                                    │
│ └─> Show detailed information:                      │
│    ├─ Items ordered                                │
│    ├─ Shipping address                             │
│    ├─ Payment status                               │
│    └─ Tracking number                              │
│                                                     │
│ Display Elements:                                   │
│ ├─ No Orders State (if empty)                      │
│ ├─ Orders List (collapsible):                       │
│ │  ├─ Order Header:                                 │
│ │  │  ├─ Order ID                                  │
│ │  │  ├─ Order Date                                │
│ │  │  ├─ Total Amount                              │
│ │  │  └─ Status Badge                              │
│ │  └─ Order Details (expanded):                     │
│ │     ├─ Items list                                │
│ │     ├─ Shipping address                          │
│ │     └─ Status info                               │
│ └─ View Full Details Button                        │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Data Sources:**
- `/api/orders` → Customer's orders with populated data

---

## 👥 Management Pages

### Admin Customers (`/admin/customers`)
```
┌─────────────────────────────────────────────────────┐
│ /admin/customers                                    │
├─────────────────────────────────────────────────────┤
│                                                     │
│ On Mount:                                           │
│ └─ fetch /api/users/customers (all customers)      │
│    └─> Display in table                            │
│                                                     │
│ On Search:                                          │
│ └─> Filter locally by name or email                │
│                                                     │
│ On Toggle Status:                                   │
│ └─ PUT /api/users/customers (update status)        │
│    └─> Refetch customers                           │
│                                                     │
│ Display:                                            │
│ ├─ Total customers count                           │
│ ├─ Search bar                                      │
│ └─ Customers Table:                                 │
│    ├─ Name                                         │
│    ├─ Email                                        │
│    ├─ Phone                                        │
│    ├─ Join Date                                    │
│    ├─ Active Status                                │
│    └─ Toggle Button                                │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Data Sources:**
- `/api/users/customers` → All customer accounts

---

### Vendor Products (`/vendor/products`)
```
┌─────────────────────────────────────────────────────┐
│ /vendor/products                                    │
├─────────────────────────────────────────────────────┤
│                                                     │
│ On Mount:                                           │
│ └─ fetch /api/products (vendor's products only)    │
│    └─> Display in table                            │
│                                                     │
│ On Search:                                          │
│ └─> Filter locally by name or SKU                  │
│                                                     │
│ On Add Product:                                     │
│ └─ POST /api/products (create new)                 │
│    └─> Refetch products                            │
│                                                     │
│ On Delete:                                          │
│ └─ DELETE /api/products/[id]                       │
│    └─> Refetch products                            │
│                                                     │
│ Display:                                            │
│ ├─ Search bar                                      │
│ ├─ Add Product Button                              │
│ └─ Products Table:                                  │
│    ├─ Name                                         │
│    ├─ Price                                        │
│    ├─ Stock                                        │
│    ├─ Category                                     │
│    ├─ Status                                       │
│    └─ Actions (Edit, Delete, View)                 │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Data Sources:**
- `/api/products` → Vendor's products (filtered by vendor_id)

---

## 📊 Analytics Pages

### Customer Analytics (`/customer/analytics`)
```
┌─────────────────────────────────────────────────────┐
│ /customer/analytics                                 │
├─────────────────────────────────────────────────────┤
│                                                     │
│ Data Sources:                                       │
│ ├─ Calculated from localStorage user purchases     │
│ ├─ Generated sample data for charts                │
│ └─ Static metrics based on seed data               │
│                                                     │
│ Display:                                            │
│ ├─ Metrics Cards (static):                          │
│ │  ├─ Total Orders: 27                             │
│ │  ├─ Total Spent: रु45,000                        │
│ │  ├─ Wishlist Items: 15                           │
│ │  └─ Avg Order Value: रु1,667                     │
│ ├─ Charts:                                          │
│ │  ├─ Monthly Spending Trend (line)                │
│ │  ├─ Order Status (bar)                           │
│ │  └─ Spending by Category (pie)                   │
│ └─ Shopping Summary Cards                          │
│    ├─ Last 30 Days Spending                        │
│    ├─ Delivered Orders Count                       │
│    └─ Favorites Count                              │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

### Vendor Analytics (`/vendor/analytics`)
```
┌─────────────────────────────────────────────────────┐
│ /vendor/analytics                                   │
├─────────────────────────────────────────────────────┤
│                                                     │
│ Data Sources:                                       │
│ ├─ Generated sample sales data                     │
│ └─ Static metrics based on seed data               │
│                                                     │
│ Display:                                            │
│ ├─ Metrics Cards:                                   │
│ │  ├─ Total Sales                                  │
│ │  ├─ Active Products                              │
│ │  ├─ Total Orders                                 │
│ │  └─ Avg Rating                                   │
│ ├─ Charts:                                          │
│ │  ├─ Weekly Sales (line)                          │
│ │  ├─ Product Inventory (bar)                      │
│ │  └─ Sales by Category (pie)                      │
│ └─ Top Products Table:                              │
│    ├─ Product Name                                 │
│    ├─ Sales Count                                  │
│    ├─ Revenue                                      │
│    ├─ Rating                                       │
│    └─ Stock Level                                  │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

### Admin Analytics (`/admin/analytics`)
```
┌─────────────────────────────────────────────────────┐
│ /admin/analytics                                    │
├─────────────────────────────────────────────────────┤
│                                                     │
│ Data Sources:                                       │
│ ├─ Generated platform metrics                      │
│ └─ Static analytics data                           │
│                                                     │
│ Display:                                            │
│ ├─ Top Metrics (4 cards)                            │
│ ├─ Charts:                                          │
│ │  ├─ Monthly Revenue (line)                       │
│ │  ├─ Monthly Orders (bar)                         │
│ │  └─ Sales by Category (pie)                      │
│ └─ Performance Metrics Table:                       │
│    ├─ Total Platform Users                         │
│    ├─ Active Vendors                               │
│    ├─ Total Products                               │
│    ├─ Payment Completion Rate                      │
│    ├─ Customer Satisfaction                        │
│    └─ Avg Delivery Time                            │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow Diagram

```
                    ┌─────────────────┐
                    │  MongoDB        │
                    │  Database       │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │  API Routes     │
                    │  (/api/*)       │
                    └────────┬────────┘
                             │
          ┌──────────┬───────┼────────┬──────────┐
          │          │       │        │          │
      ┌───▼──┐  ┌───▼──┐ ┌──▼───┐ ┌──▼───┐  ┌──▼────┐
      │Users │  │Orders│ │Product│ │Stats │  │Recom. │
      │API   │  │API   │ │API    │ │API   │  │API    │
      └──┬───┘  └──┬───┘ └───┬──┘ └──┬───┘  └───┬───┘
         │         │         │       │          │
         └────────┬┴────────┬┴──────┬┘          │
                  │         │       │           │
           ┌──────▼─────────▼───────▼──────┐   │
           │  React Components              │   │
           │  (Pages & Dashboards)          │   │
           └──────┬──────────────────┬──────┘   │
                  │                  │          │
          ┌───────▼┐          ┌──────▼────┐    │
          │ Display│          │  Charts   │    │
          │ Data   │          │ Metrics   │    │
          └────────┘          └───────────┘    │
                                               │
                          ┌────────────────────▼─┐
                          │   Display to User    │
                          │   (Browser)          │
                          └──────────────────────┘
```

---

## Summary Table

| Page | API Endpoint | Data Type | Cached? | Refresh |
|------|--------------|-----------|---------|---------|
| Customer Dashboard | /api/orders, /api/recommendations | User orders, Products | No | On mount |
| Vendor Dashboard | /api/products, /api/orders | Products, Orders | No | On mount |
| Admin Dashboard | /api/users/admin/stats | All stats | No | On mount |
| Products List | /api/products | Product list | No | Per page |
| Product Detail | /api/products/[id] | Single product | No | On mount |
| Cart | /api/orders/cart | Cart items | No | On change |
| Order History | /api/orders | User orders | No | On mount |
| Admin Customers | /api/users/customers | All customers | No | On mount |
| Vendor Products | /api/products | Vendor products | No | On mount |
| Analytics | Generated/Static | Charts data | Yes | Never |

This comprehensive data flow documentation helps understand where each piece of data comes from and how it's used throughout the application.
