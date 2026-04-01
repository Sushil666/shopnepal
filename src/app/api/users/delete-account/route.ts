import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/connection';
import { User } from '@/lib/models/User';
import { verifyToken } from '@/lib/auth/jwt';

export async function DELETE(request: NextRequest) {
  try {
    await connectDB();

    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);

    if (!decoded || !decoded.userId) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    const user = await User.findById(decoded.userId);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Prevent admin from deleting account
    if (user.role === 'admin') {
      return NextResponse.json(
        { error: 'Admin accounts cannot be deleted' },
        { status: 403 }
      );
    }

    // Delete related data for customers
    if (user.role === 'customer') {
      // Delete user preferences
      const UserPreference = require('@/lib/models/UserPreference').UserPreference;
      await UserPreference.deleteMany({ customer: user._id });

      // Delete shopping carts
      const Cart = require('@/lib/models/Cart').Cart;
      await Cart.deleteMany({ customer: user._id });

      // Delete orders associated with the customer
      const Order = require('@/lib/models/Order').Order;
      await Order.deleteMany({ customer: user._id });

      // Delete browsing history
      const BrowsingHistory = require('@/lib/models/BrowsingHistory').BrowsingHistory;
      await BrowsingHistory.deleteMany({ customer: user._id });
    }

    // Delete related data for vendors
    if (user.role === 'vendor') {
      // Delete vendor's store
      const Store = require('@/lib/models/Store').Store;
      await Store.deleteMany({ owner: user._id });

      // Delete vendor's products
      const Product = require('@/lib/models/Product').Product;
      await Product.deleteMany({ vendor: user._id });

      // Delete vendor's orders
      const Order = require('@/lib/models/Order').Order;
      await Order.deleteMany({ vendor: user._id });
    }

    // Delete the user account
    await User.findByIdAndDelete(user._id);

    return NextResponse.json(
      { message: 'Account deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Delete account error:', error);
    return NextResponse.json(
      { error: 'Failed to delete account' },
      { status: 500 }
    );
  }
}
