'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ShopNepalLogo } from '@/components/common/Logo';
import { isValidEmail } from '@/lib/utils/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer');
  const [isLogin, setIsLogin] = useState(true);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!isValidEmail(email)) {
        setError('Invalid email address');
        return;
      }

      if (password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }

      let endpoint = '/auth/login';
      let body: any = { email, password };

      if (!isLogin) {
        if (!firstName || !lastName) {
          setError('First name and last name are required');
          return;
        }
        endpoint = '/auth/register';
        body = { email, password, firstName, lastName, role };
      }

      const response = await fetch(`/api${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'An error occurred');
        return;
      }

      // Save token and user
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // Redirect based on role
      const dashboardUrlMap: Record<string, string> = {
        admin: '/admin/dashboard',
        vendor: '/vendor/dashboard',
        customer: '/customer/dashboard',
      };
      const dashboardUrl = dashboardUrlMap[data.user.role] || '/customer/dashboard';

      router.push(dashboardUrl);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const loadTestUser = (testRole: string) => {
    const testUsers: any = {
      admin: { email: 'admin@shopnepal.com', password: 'Admin@123' },
      vendor: { email: 'vendor1@shopnepal.com', password: 'Vendor@123' },
      customer: { email: 'customer1@shopnepal.com', password: 'Customer@123' },
    };
    const user = testUsers[testRole];
    if (user) {
      setEmail(user.email);
      setPassword(user.password);
      setRole(testRole);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-teal-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-8">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <ShopNepalLogo className="w-16 h-16" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">ShopNepal</h1>
          <p className="text-gray-600 text-sm mt-1">Your Gateway to Quality Products</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required={!isLogin}
                />
                <Input
                  placeholder="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required={!isLogin}
                />
              </div>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="customer">Customer</SelectItem>
                  <SelectItem value="vendor">Vendor</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </>
          )}

          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700"
            disabled={loading}
          >
            {loading ? 'Processing...' : isLogin ? 'Login' : 'Register'}
          </Button>
        </form>

        {/* Toggle Login/Register */}
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="text-red-600 font-semibold ml-2 hover:underline"
            >
              {isLogin ? 'Register' : 'Login'}
            </button>
          </p>
        </div>

        {/* Test Credentials */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-600 mb-3">Test Credentials:</p>
          <div className="space-y-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full text-xs"
              onClick={() => loadTestUser('admin')}
            >
              Admin: admin@shopnepal.com
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full text-xs"
              onClick={() => loadTestUser('vendor')}
            >
              Vendor: vendor1@shopnepal.com
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full text-xs"
              onClick={() => loadTestUser('customer')}
            >
              Customer: customer1@shopnepal.com
            </Button>
            <p className="text-xs text-gray-500 text-center">
              Password: Use Admin@123, Vendor@123, or Customer@123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
