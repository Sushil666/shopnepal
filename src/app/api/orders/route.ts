import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/connection';
import { Order, Cart, Product, User, Store } from '@/lib/models';
import { authMiddleware } from '@/lib/middleware/auth';

function generateOrderNumber() {
  return 'ORD-' + Date.now();
}

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const payload = await authMiddleware(request);

    if (!payload) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    let query: any = {};

    if (payload.role === 'customer') {
      query.customer = payload.userId;
    } else if (payload.role === 'vendor') {
      query.vendor = payload.userId;
    } else if (payload.role !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    const orders = await Order.find(query)
      .populate('customer', 'firstName lastName email')
      .populate('items.product', 'name price images')
      .populate('vendor', 'firstName lastName');

    return NextResponse.json({ orders }, { status: 200 });
  } catch (error) {
    console.error('Fetch orders error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const payload = await authMiddleware(request);

    if (!payload || payload.role !== 'customer') {
      return NextResponse.json(
        { error: 'Unauthorized. Customers only.' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { items, shippingAddress } = body;

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'Cart is empty' },
        { status: 400 }
      );
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return NextResponse.json(
          { error: `Product ${item.product} not found` },
          { status: 404 }
        );
      }

      if (product.stock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.name}` },
          { status: 400 }
        );
      }

      const itemTotal = (product.salePrice || product.price) * item.quantity;
      totalAmount += itemTotal;

      orderItems.push({
        product: item.product,
        quantity: item.quantity,
        price: product.salePrice || product.price,
        total: itemTotal,
      });

      // Reduce stock
      await Product.findByIdAndUpdate(
        item.product,
        { $inc: { stock: -item.quantity, purchases: 1 } }
      );
    }

    const order = new Order({
      orderNumber: generateOrderNumber(),
      customer: payload.userId,
      items: orderItems,
      totalAmount,
      currency: 'NPR',
      shippingAddress,
      status: 'pending',
      paymentStatus: 'pending',
    });

    await order.save();

    // Clear cart
    await Cart.findOneAndDelete({ customer: payload.userId });

    return NextResponse.json(
      { message: 'Order created successfully', order },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create order error:', error);
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    );
  }
}
