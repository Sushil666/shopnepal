'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/common/Navbar';
import { Card } from '@/components/ui/card';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend } from 'chart.js';
import { Line, Bar, Pie } from 'react-chartjs-2';
import { TrendingUp, ShoppingCart, Heart, Target } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend);

export default function CustomerAnalyticsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (!savedUser) {
      router.push('/auth/login');
      return;
    }

    const parsedUser = JSON.parse(savedUser);
    if (parsedUser.role !== 'customer') {
      router.push(`/${parsedUser.role}/dashboard`);
      return;
    }

    setUser(parsedUser);
    setLoading(false);
  }, [router]);

  if (!user || loading) return null;

  // Sample analytics data for customer
  const spendingData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Monthly Spending (NPR)',
        data: [5000, 8000, 6500, 9000, 7500, 10000],
        borderColor: '#FF6B6B',
        backgroundColor: 'rgba(255, 107, 107, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const categoryData = {
    labels: ['Electronics', 'Fashion', 'Home', 'Beauty', 'Sports', 'Books'],
    datasets: [
      {
        label: 'Spending by Category',
        data: [32, 28, 20, 15, 12, 8],
        backgroundColor: [
          '#FF6B6B',
          '#4ECDC4',
          '#45B7D1',
          '#FFA07A',
          '#98D8C8',
          '#F7DC6F',
        ],
      },
    ],
  };

  const ordersData = {
    labels: ['Pending', 'Delivered', 'Cancelled'],
    datasets: [
      {
        label: 'Order Status',
        data: [2, 24, 1],
        backgroundColor: ['#FFB84D', '#4ECDC4', '#FF6B6B'],
      },
    ],
  };

  const metrics = [
    { label: 'Total Orders', value: '27', change: '+15%', icon: <ShoppingCart className="w-8 h-8" />, color: 'bg-blue-600' },
    { label: 'Total Spent', value: '45,000', change: '+20%', icon: <TrendingUp className="w-8 h-8" />, color: 'bg-green-600' },
    { label: 'Wishlist Items', value: '15', change: '+3', icon: <Heart className="w-8 h-8" />, color: 'bg-red-600' },
    { label: 'Avg Order Value', value: '1,667', change: '+5%', icon: <Target className="w-8 h-8" />, color: 'bg-purple-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Shopping Analytics</h1>

        {/* Top Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, idx) => (
            <Card key={idx} className={`${metric.color} p-6 text-white`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm opacity-80">{metric.label}</p>
                  <p className="text-3xl font-bold mt-2">{metric.value}</p>
                </div>
                <div className="opacity-20">{metric.icon}</div>
              </div>
              <p className="text-xs text-white font-bold">{metric.change}</p>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Monthly Spending Trend</h3>
            <Line data={spendingData} options={{ responsive: true, maintainAspectRatio: true }} />
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Order Status</h3>
            <Bar data={ordersData} options={{ responsive: true, maintainAspectRatio: true }} />
          </Card>
        </div>

        {/* Category Spending */}
        <Card className="p-6 mb-8">
          <h3 className="text-lg font-bold mb-4">Spending by Category</h3>
          <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            <Pie data={categoryData} options={{ responsive: true, maintainAspectRatio: true }} />
          </div>
        </Card>

        {/* Recent Orders Summary */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">Shopping Summary</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-4 bg-blue-50 rounded">
              <p className="text-sm text-gray-600">Last 30 Days</p>
              <p className="text-2xl font-bold text-blue-600">रु45,000</p>
              <p className="text-xs text-gray-600 mt-2">7 orders placed</p>
            </div>
            <div className="p-4 bg-green-50 rounded">
              <p className="text-sm text-gray-600">Delivered Orders</p>
              <p className="text-2xl font-bold text-green-600">24</p>
              <p className="text-xs text-gray-600 mt-2">Average delivery: 3.2 days</p>
            </div>
            <div className="p-4 bg-purple-50 rounded">
              <p className="text-sm text-gray-600">Favorites</p>
              <p className="text-2xl font-bold text-purple-600">15</p>
              <p className="text-xs text-gray-600 mt-2">Items in wishlist</p>
            </div>
          </div>

          {/* Purchase Habits */}
          <div className="mt-8 pt-8 border-t">
            <h4 className="font-bold mb-4">Your Shopping Habits</h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Preferred Category</span>
                <span className="font-bold">Electronics (47%)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Most Active Shopping Time</span>
                <span className="font-bold">Evenings (6 PM - 10 PM)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Average Purchase Value</span>
                <span className="font-bold">रु2,100</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Loyalty Score</span>
                <span className="font-bold text-yellow-600">⭐⭐⭐⭐⭐ Gold Member</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
