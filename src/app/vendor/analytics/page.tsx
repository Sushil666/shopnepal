'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/common/Navbar';
import { Card } from '@/components/ui/card';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend } from 'chart.js';
import { Line, Bar, Pie } from 'react-chartjs-2';
import { TrendingUp, Package, ShoppingCart, Star } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend);

export default function VendorAnalyticsPage() {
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
    if (parsedUser.role !== 'vendor') {
      router.push(`/${parsedUser.role}/dashboard`);
      return;
    }

    setUser(parsedUser);
    setLoading(false);
  }, [router]);

  if (!user || loading) return null;

  // Sample analytics data for vendor
  const salesData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Weekly Sales (NPR)',
        data: [45000, 62000, 58000, 75000],
        borderColor: '#FF6B6B',
        backgroundColor: 'rgba(255, 107, 107, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const productsData = {
    labels: ['In Stock', 'Low Stock', 'Out of Stock'],
    datasets: [
      {
        label: 'Product Status',
        data: [42, 15, 3],
        backgroundColor: ['#4ECDC4', '#FFB84D', '#FF6B6B'],
      },
    ],
  };

  const categoryData = {
    labels: ['Electronics', 'Fashion', 'Home'],
    datasets: [
      {
        label: 'Sales by Category',
        data: [120, 85, 45],
        backgroundColor: [
          '#FF6B6B',
          '#4ECDC4',
          '#45B7D1',
        ],
      },
    ],
  };

  const metrics = [
    { label: 'Total Sales', value: '28,50,000', change: '+25%', icon: <TrendingUp className="w-8 h-8" />, color: 'bg-green-600' },
    { label: 'Active Products', value: '42', change: '+8', icon: <Package className="w-8 h-8" />, color: 'bg-blue-600' },
    { label: 'Total Orders', value: '285', change: '+32%', icon: <ShoppingCart className="w-8 h-8" />, color: 'bg-yellow-600' },
    { label: 'Avg Rating', value: '4.6/5', change: '+0.3', icon: <Star className="w-8 h-8" />, color: 'bg-purple-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Vendor Analytics</h1>

        {/* Top Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, idx) => (
            <Card key={idx} className={`${metric.color} p-6 text-white`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm opacity-80">{metric.label}</p>
                  <p className="text-3xl font-bold mt-2">रु{metric.value}</p>
                </div>
                <div className="opacity-20">{metric.icon}</div>
              </div>
              <p className="text-xs text-white font-bold">{metric.change} from last month</p>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Weekly Sales</h3>
            <Line data={salesData} options={{ responsive: true, maintainAspectRatio: true }} />
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Product Inventory</h3>
            <Bar data={productsData} options={{ responsive: true, maintainAspectRatio: true }} />
          </Card>
        </div>

        {/* Category Sales */}
        <Card className="p-6 mb-8">
          <h3 className="text-lg font-bold mb-4">Sales by Category</h3>
          <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            <Pie data={categoryData} options={{ responsive: true, maintainAspectRatio: true }} />
          </div>
        </Card>

        {/* Top Products Table */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">Top Performing Products</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 font-bold">Product Name</th>
                  <th className="text-right py-3 font-bold">Sales</th>
                  <th className="text-right py-3 font-bold">Revenue</th>
                  <th className="text-right py-3 font-bold">Rating</th>
                  <th className="text-right py-3 font-bold">Stock</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 font-bold">Wireless Headphones Pro</td>
                  <td className="text-right">245</td>
                  <td className="text-right font-bold">रु12,25,000</td>
                  <td className="text-right">⭐ 4.8</td>
                  <td className="text-right"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">45</span></td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 font-bold">Winter Jacket Premium</td>
                  <td className="text-right">128</td>
                  <td className="text-right font-bold">रु3,84,000</td>
                  <td className="text-right">⭐ 4.6</td>
                  <td className="text-right"><span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold">8</span></td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 font-bold">Kitchen Knife Set</td>
                  <td className="text-right">95</td>
                  <td className="text-right font-bold">रु2,28,000</td>
                  <td className="text-right">⭐ 4.7</td>
                  <td className="text-right"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">22</span></td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 font-bold">Yoga Mat Eco</td>
                  <td className="text-right">82</td>
                  <td className="text-right font-bold">रु1,55,800</td>
                  <td className="text-right">⭐ 4.5</td>
                  <td className="text-right"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">35</span></td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3 font-bold">Face Cream Organic</td>
                  <td className="text-right">156</td>
                  <td className="text-right font-bold">रु2,34,000</td>
                  <td className="text-right">⭐ 4.4</td>
                  <td className="text-right"><span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">58</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
