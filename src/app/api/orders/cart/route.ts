import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/connection';
import { Cart } from '@/lib/models/Cart';
import { Product } from '@/lib/models/Product';
import { authMiddleware } from '@/lib/middleware/auth';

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

    let cart = await Cart.findOne({ customer: payload.userId }).populate(
      'items.product'
    );

    if (!cart) {
      cart = new Cart({
        customer: payload.userId,
        items: [],
        totalItems: 0,
        totalPrice: 0,
      });
      await cart.save();
    }

    return NextResponse.json({ cart }, { status: 200 });
  } catch (error) {
    console.error('Fetch cart error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch cart' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const payload = await authMiddleware(request);

    if (!payload) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { productId, quantity } = body;

    if (!productId || !quantity) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const product = await Product.findById(productId);
    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    let cart = await Cart.findOne({ customer: payload.userId });

    if (!cart) {
      cart = new Cart({
        customer: payload.userId,
        items: [],
        totalItems: 0,
        totalPrice: 0,
      });
    }

    const existingItem = cart.items.find(
      (item: any) => item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        product: productId,
        quantity,
        price: product.salePrice || product.price,
        addedAt: new Date(),
      });
    }

    // Recalculate totals
    cart.totalItems = cart.items.reduce((sum: number, item: any) => sum + item.quantity, 0);
    cart.totalPrice = cart.items.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity,
      0
    );

    await cart.save();

    return NextResponse.json(
      { message: 'Item added to cart', cart },
      { status: 200 }
    );
  } catch (error) {
    console.error('Add to cart error:', error);
    return NextResponse.json(
      { error: 'Failed to add to cart' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await connectDB();
    const payload = await authMiddleware(request);

    if (!payload) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { productId } = body;

    const cart = await Cart.findOne({ customer: payload.userId });

    if (!cart) {
      return NextResponse.json(
        { error: 'Cart not found' },
        { status: 404 }
      );
    }

    cart.items = cart.items.filter(
      (item: any) => item.product.toString() !== productId
    );

    // Recalculate totals
    cart.totalItems = cart.items.reduce((sum: number, item: any) => sum + item.quantity, 0);
    cart.totalPrice = cart.items.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity,
      0
    );

    await cart.save();

    return NextResponse.json(
      { message: 'Item removed from cart', cart },
      { status: 200 }
    );
  } catch (error) {
    console.error('Remove from cart error:', error);
    return NextResponse.json(
      { error: 'Failed to remove from cart' },
      { status: 500 }
    );
  }
}
