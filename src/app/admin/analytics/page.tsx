'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/common/Navbar';
import { Card } from '@/components/ui/card';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend } from 'chart.js';
import { Line, Bar, Pie } from 'react-chartjs-2';
import { TrendingUp, TrendingDown, Users, ShoppingCart } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend);

export default function AdminAnalyticsPage() {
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
    if (parsedUser.role !== 'admin') {
      router.push(`/${parsedUser.role}/dashboard`);
      return;
    }

    setUser(parsedUser);
    setLoading(false);
  }, [router]);

  if (!user || loading) return null;

  // Sample analytics data
  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Revenue (NPR)',
        data: [120000, 150000, 180000, 160000, 200000, 220000, 240000, 280000, 260000, 300000, 320000, 350000],
        borderColor: '#FF6B6B',
        backgroundColor: 'rgba(255, 107, 107, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const ordersData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Total Orders',
        data: [45, 60, 75, 80, 95, 110, 120, 140, 130, 155, 170, 180],
        backgroundColor: '#4ECDC4',
      },
    ],
  };

  const categoryData = {
    labels: ['Electronics', 'Fashion', 'Home', 'Beauty', 'Sports', 'Books'],
    datasets: [
      {
        label: 'Sales by Category',
        data: [320, 280, 200, 150, 120, 80],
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

  const topMetrics = [
    { label: 'Total Orders', value: '2,850', change: '+12%', icon: <ShoppingCart className="w-8 h-8" />, color: 'bg-blue-600' },
    { label: 'Total Revenue', value: 'रु28,50,000', change: '+18%', icon: <TrendingUp className="w-8 h-8" />, color: 'bg-green-600' },
    { label: 'Active Customers', value: '1,245', change: '+8%', icon: <Users className="w-8 h-8" />, color: 'bg-purple-600' },
    { label: 'Avg Order Value', value: 'रु 10,000', change: '+5%', icon: <TrendingUp className="w-8 h-8" />, color: 'bg-orange-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Analytics Dashboard</h1>

        {/* Top Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {topMetrics.map((metric, idx) => (
            <Card key={idx} className={`${metric.color} p-6 text-white`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm opacity-80">{metric.label}</p>
                  <p className="text-3xl font-bold mt-2">{metric.value}</p>
                </div>
                <div className="opacity-20">{metric.icon}</div>
              </div>
              <p className="text-xs text-green-200 font-bold">{metric.change} from last month</p>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Monthly Revenue Trend</h3>
            <Line data={revenueData} options={{ responsive: true, maintainAspectRatio: true }} />
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Monthly Orders</h3>
            <Bar data={ordersData} options={{ responsive: true, maintainAspectRatio: true }} />
          </Card>
        </div>

        {/* Category Performance */}
        <Card className="p-6 mb-8">
          <h3 className="text-lg font-bold mb-4">Sales by Category</h3>
          <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            <Pie data={categoryData} options={{ responsive: true, maintainAspectRatio: true }} />
          </div>
        </Card>

        {/* Detailed Metrics Table */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">Performance Metrics</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 font-bold">Metric</th>
                  <th className="text-right py-3 font-bold">Value</th>
                  <th className="text-right py-3 font-bold">Change</th>
                  <th className="text-right py-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3">Total Platform Users</td>
                  <td className="text-right font-bold">4,250</td>
                  <td className="text-right text-green-600 font-bold">+15%</td>
                  <td className="text-right"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Excellent</span></td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3">Active Vendors</td>
                  <td className="text-right font-bold">128</td>
                  <td className="text-right text-green-600 font-bold">+8%</td>
                  <td className="text-right"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Good</span></td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3">Total Products</td>
                  <td className="text-right font-bold">3,420</td>
                  <td className="text-right text-blue-600 font-bold">+22%</td>
                  <td className="text-right"><span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">Growing</span></td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3">Payment Completion Rate</td>
                  <td className="text-right font-bold">96.5%</td>
                  <td className="text-right text-green-600 font-bold">+2%</td>
                  <td className="text-right"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Excellent</span></td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3">Customer Satisfaction</td>
                  <td className="text-right font-bold">4.6/5.0</td>
                  <td className="text-right text-green-600 font-bold">+0.3</td>
                  <td className="text-right"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Excellent</span></td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3">Average Delivery Time</td>
                  <td className="text-right font-bold">3.2 days</td>
                  <td className="text-right text-green-600 font-bold">-0.5 days</td>
                  <td className="text-right"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Improved</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
