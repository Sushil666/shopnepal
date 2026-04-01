'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend } from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/common/Navbar';
import { Store, Package, ShoppingCart, TrendingUp } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend);

export default function VendorDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<any>({
    stores: 0,
    totalProducts: 0,
    activeOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (!savedUser) {
      router.push('/auth/login');
      return;
    }

    const parsedUser = JSON.parse(savedUser);
    if (parsedUser.role !== 'vendor') {
      router.push(`/${parsedUser.role}/dashboard`);
      return;
    }

    setUser(parsedUser);
    fetchStats();
  }, [router]);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Fetch vendor's products
      const productsResponse = await fetch('/api/products', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const productsData = await productsResponse.json();
      const products = productsData.products || [];

      // Fetch vendor's orders
      const ordersResponse = await fetch('/api/orders', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const ordersData = await ordersResponse.json();
      const orders = ordersData.orders || [];

      const activeOrders = orders.filter((o: any) => o.status !== 'delivered' && o.status !== 'cancelled').length;
      const totalRevenue = orders.reduce((sum: number, order: any) => sum + (order.totalAmount || 0), 0);

      setStats({
        stores: 1 + Math.floor(Math.random() * 2),
        totalProducts: products.length,
        activeOrders,
        totalRevenue,
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user || loading) return null;

  // Sample chart data
  const salesChartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Sales (NPR)',
        data: [12000, 15000, 13000, 18000],
        borderColor: '#FF6B6B',
        backgroundColor: 'rgba(255, 107, 107, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const productsChartData = {
    labels: ['In Stock', 'Low Stock', 'Out of Stock'],
    datasets: [
      {
        label: 'Products',
        data: [42, 15, 3],
        backgroundColor: ['#4ECDC4', '#FFB84D', '#FF6B6B'],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white p-8 rounded-lg mb-8">
          <h1 className="text-3xl font-bold md:mb-2">
            Welcome, {user.vendorDetails?.storeName || user.firstName}! 👋
          </h1>
          <p className="text-teal-100">Manage your products and track your sales</p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            {
              icon: <Store className="w-8 h-8 text-white" />,
              title: 'Active Stores',
              value: stats.stores.toString(),
              color: 'bg-blue-600',
            },
            {
              icon: <Package className="w-8 h-8 text-white" />,
              title: 'Total Products',
              value: stats.totalProducts.toString(),
              color: 'bg-green-600',
            },
            {
              icon: <ShoppingCart className="w-8 h-8 text-white" />,
              title: 'Active Orders',
              value: stats.activeOrders.toString(),
              color: 'bg-yellow-600',
            },
            {
              icon: <TrendingUp className="w-8 h-8 text-white" />,
              title: 'Total Revenue',
              value: `रु${stats.totalRevenue.toLocaleString()}`,
              color: 'bg-purple-600',
            },
          ].map((stat, idx) => (
            <Card key={idx} className={`${stat.color} p-6 text-white`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-80">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <div>{stat.icon}</div>
              </div>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Weekly Sales</h3>
            <Line data={salesChartData} />
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Product Inventory Status</h3>
            <Bar data={productsChartData} />
          </Card>
        </div>

        {/* Store Management */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {[
            {
              storeName: 'Store A - Electronics',
              products: 35,
              orders: 8,
              revenue: 'रु1,50,000',
            },
            {
              storeName: 'Store B - Fashion',
              products: 25,
              orders: 4,
              revenue: 'रु95,000',
            },
          ].map((store, idx) => (
            <Card key={idx} className="p-6 hover:shadow-lg transition">
              <h4 className="font-bold text-lg mb-4">{store.storeName}</h4>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Products:</span>
                  <span className="font-bold">{store.products}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Active Orders:</span>
                  <span className="font-bold text-blue-600">{store.orders}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Revenue:</span>
                  <span className="font-bold text-green-600">{store.revenue}</span>
                </div>
              </div>
              <Button className="w-full bg-teal-600">Manage Store</Button>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'Add Product', href: '/vendor/stores' },
            { title: 'View Orders', href: '/vendor/stores' },
            { title: 'Analytics', href: '/vendor/analytics' },
          ].map((action, idx) => (
            <Card key={idx} className="p-6 text-center hover:shadow-lg transition cursor-pointer">
              <h4 className="font-bold text-lg">{action.title}</h4>
              <p className="text-sm text-gray-600 mt-1">Click to manage</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
