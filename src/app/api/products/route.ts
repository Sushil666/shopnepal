import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/connection';
import { Product, User, Store } from '@/lib/models';
import { authMiddleware } from '@/lib/middleware/auth';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    let query: any = { active: true };

    if (category) {
      query.category = category;
    }

    const skip = (page - 1) * limit;

    const products = await Product.find(query)
      .populate('vendor', 'firstName lastName')
      .populate('store', 'name')
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments(query);

    return NextResponse.json(
      {
        products,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Fetch products error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const payload = await authMiddleware(request);

    if (!payload || payload.role !== 'vendor') {
      return NextResponse.json(
        { error: 'Unauthorized. Vendors only.' },
        { status: 403 }
      );
    }

    const body = await request.json();

    const {
      name,
      description,
      price,
      salePrice,
      category,
      subCategory,
      store,
      images,
      stock,
      sku,
      tags,
      specifications,
    } = body;

    if (!name || !description || !price || !category || !store) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const existingSKU = await Product.findOne({ sku });
    if (existingSKU && sku) {
      return NextResponse.json(
        { error: 'SKU already exists' },
        { status: 409 }
      );
    }

    const product = new Product({
      name,
      description,
      price,
      salePrice: salePrice || price,
      category,
      subCategory,
      vendor: payload.userId,
      store,
      images: images || [],
      stock: stock || 0,
      sku,
      tags: tags || [],
      specifications: new Map(Object.entries(specifications || {})),
      active: true,
    });

    await product.save();

    return NextResponse.json(
      { message: 'Product created successfully', product },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create product error:', error);
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
