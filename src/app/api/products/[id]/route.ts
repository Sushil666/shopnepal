import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/connection';
import { Product } from '@/lib/models/Product';
import { authMiddleware } from '@/lib/middleware/auth';
import { BrowsingHistory } from '@/lib/models/BrowsingHistory';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const payload = await authMiddleware(request);
    const { id } = await params;

    const product = await Product.findByIdAndUpdate(
      id,
      { $inc: { views: 1 } },
      { new: true }
    )
      .populate('vendor', 'firstName lastName profileImage')
      .populate('store', 'name');

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    // Log browsing history
    if (payload?.userId) {
      const history = new BrowsingHistory({
        customer: payload.userId,
        product: id,
        viewedAt: new Date(),
      });
      await history.save();
    }

    return NextResponse.json({ product }, { status: 200 });
  } catch (error) {
    console.error('Fetch product error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const payload = await authMiddleware(request);
    const { id } = await params;

    if (!payload || payload.role !== 'vendor') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const product = await Product.findById(id);

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    if (product.vendor.toString() !== payload.userId) {
      return NextResponse.json(
        { error: 'Unauthorized. Not product owner.' },
        { status: 403 }
      );
    }

    const updated = await Product.findByIdAndUpdate(
      id,
      body,
      { new: true }
    );

    return NextResponse.json(
      { message: 'Product updated', product: updated },
      { status: 200 }
    );
  } catch (error) {
    console.error('Update product error:', error);
    return NextResponse.json(
      { error: 'Failed to update product' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const payload = await authMiddleware(request);
    const { id } = await params;

    if (!payload) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const product = await Product.findById(id);

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    if (product.vendor.toString() !== payload.userId && payload.role !== 'admin') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    await Product.findByIdAndDelete(id);

    return NextResponse.json(
      { message: 'Product deleted' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Delete product error:', error);
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    );
  }
}
