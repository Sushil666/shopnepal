import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/db/connection';
import { User } from '@/lib/models/User';
import { UserPreference } from '@/lib/models/UserPreference';
import { generateToken } from '@/lib/auth/jwt';
import { IUser } from '@/types';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();

    const { email, password, firstName, lastName, role } = body;

    if (!email || !password || !firstName || !lastName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 409 }
      );
    }

    // Enforce single admin rule
    const requestedRole = role || 'customer';
    if (requestedRole === 'admin') {
      const existingAdmin = await User.findOne({ role: 'admin' });
      if (existingAdmin) {
        return NextResponse.json(
          { error: 'An admin account already exists. Only one admin is allowed.' },
          { status: 400 }
        );
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      role: requestedRole,
      country: 'Nepal',
      isActive: true,
      verified: requestedRole === 'admin' ? true : false,
    });

    await newUser.save();

    // Create user preference for customers
    if (newUser.role === 'customer') {
      const preference = new (require('@/lib/models/UserPreference').UserPreference)({
        customer: newUser._id,
        preferredCategories: [],
        wishlist: [],
        productRatings: [],
        viewedProducts: [],
      });
      await preference.save();
    }

    // Create store for vendors
    if (newUser.role === 'vendor') {
      const Store = require('@/lib/models/Store').Store;
      const store = new Store({
        owner: newUser._id,
        storeName: `${firstName} ${lastName}'s Store`,
        description: '',
        isActive: true,
      });
      await store.save();
    }

    const token = generateToken({
      userId: newUser._id.toString(),
      email: newUser.email,
      role: newUser.role,
    });

    return NextResponse.json(
      {
        message: 'User registered successfully',
        user: {
          _id: newUser._id,
          email: newUser.email,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          role: newUser.role,
        },
        token,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json(
      { error: 'Registration failed' },
      { status: 500 }
    );
  }
}
