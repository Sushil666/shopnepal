'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/common/Navbar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Star, MapPin, Phone, Mail } from 'lucide-react';
import { toast } from 'react-toastify';

interface Store {
  _id: string;
  name: string;
  description: string;
  city: string;
  country: string;
  phone: string;
  email: string;
  rating: number;
  active: boolean;
  verified: boolean;
  followers: Array<any>;
  products: Array<any>;
  totalSales: number;
}

export default function VendorStoresPage() {
  const router = useRouter();
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');

    if (!token || !user) {
      router.push('/auth/login');
      return;
    }

    const parsedUser = JSON.parse(user);
    if (parsedUser.role !== 'vendor') {
      router.push('/');
      return;
    }

    fetchStores();
  }, [router]);

  const fetchStores = async () => {
    try {
      // For now, we'll create mock stores for the vendor
      // In a production app, you'd fetch from an API
      const stores = [
        {
          _id: '1',
          name: 'Premium Collection Store',
          description: 'High-quality products at competitive prices',
          city: 'Kathmandu',
          country: 'Nepal',
          phone: '+977-1-1234567',
          email: 'store@example.com',
          rating: 4.5,
          active: true,
          verified: true,
          followers: [],
          products: [],
          totalSales: 150000,
        },
      ];
      setStores(stores);
    } catch (error) {
      console.error('Error fetching stores:', error);
      toast.error('Failed to load stores');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
            <p className="mt-4 text-gray-600">Loading stores...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Stores</h1>
            <p className="text-gray-600 mt-2">Manage your store listings</p>
          </div>
        </div>

        {/* Stores Grid */}
        {stores.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-gray-600">You don't have any stores yet.</p>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {stores.map((store) => (
              <Card
                key={store._id}
                className="p-6 hover:shadow-lg transition flex flex-col"
              >
                {/* Store Header */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900">{store.name}</h2>
                    <p className="text-gray-600 mt-2">{store.description}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 px-3 py-2 rounded-lg">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-bold text-gray-900">{store.rating}</span>
                  </div>
                </div>

                {/* Store Status */}
                <div className="flex gap-2 mb-4">
                  {store.active && (
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      ✓ Active
                    </span>
                  )}
                  {store.verified && (
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      ✓ Verified
                    </span>
                  )}
                </div>

                {/* Store Info */}
                <div className="space-y-3 mb-6 text-sm text-gray-600">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-red-600" />
                    <span>
                      {store.city}, {store.country}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-red-600" />
                    <span>{store.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-red-600" />
                    <span>{store.email}</span>
                  </div>
                </div>

                {/* Store Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <p className="text-xs text-gray-600">Followers</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {store.followers?.length || 0}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-600">Products</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {store.products?.length || 0}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-600">Total Sales</p>
                    <p className="text-2xl font-bold text-gray-900">
                      रु{(store.totalSales / 1000).toFixed(0)}K
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-auto">
                  <Button
                    onClick={() => toast.info('Edit functionality coming soon')}
                    variant="outline"
                    className="flex-1"
                  >
                    Edit Store
                  </Button>
                  <Button
                    onClick={() => router.push('/vendor/products')}
                    className="flex-1 bg-red-600 hover:bg-red-700"
                  >
                    Manage Products
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
