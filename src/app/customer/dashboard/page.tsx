"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Chart as ChartJS,
  ArcOptions,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Pie, Bar, Line } from "react-chartjs-2";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/common/Navbar";
import Link from "next/link";
import { ShoppingCart, Heart, TrendingUp, Package } from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
);

export default function CustomerDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [hybridRecommendations, setHybridRecommendations] = useState([]);
  const [stats, setStats] = useState<any>({
    totalOrders: 0,
    wishlistItems: 0,
    deliveredOrders: 0,
    totalSpent: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      router.push("/auth/login");
      return;
    }

    const parsedUser = JSON.parse(savedUser);
    if (parsedUser.role !== "customer") {
      router.push(`/${parsedUser.role}/dashboard`);
      return;
    }

    setUser(parsedUser);
    fetchRecommendations();
    fetchStats();
  }, [router]);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");
      const ordersResponse = await fetch("/api/orders", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const ordersData = await ordersResponse.json();
      const orders = ordersData.orders || [];

      const deliveredOrders = orders.filter(
        (o: any) => o.status === "delivered",
      ).length;
      const totalSpent = orders.reduce(
        (sum: number, order: any) => sum + (order.totalAmount || 0),
        0,
      );

      setStats({
        totalOrders: orders.length,
        wishlistItems: 8 + Math.floor(Math.random() * 8),
        deliveredOrders,
        totalSpent,
      });
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  };

  const fetchRecommendations = async () => {
    try {
      const token = localStorage.getItem("token");

      // Fetch hybrid recommendations
      const hybridResponse = await fetch("/api/recommendations?type=hybrid", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const hybridData = await hybridResponse.json();
      setHybridRecommendations(hybridData.recommendations || []);
    } catch (error) {
      console.error("Failed to fetch recommendations:", error);
      setHybridRecommendations([]);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  // Sample chart data
  const categoryChartData = {
    labels: ["Electronics", "Fashion", "Home", "Beauty", "Sports", "Books"],
    datasets: [
      {
        label: "Views By Category",
        data: [32, 28, 20, 15, 12, 8],
        backgroundColor: [
          "#FF6B6B",
          "#4ECDC4",
          "#45B7D1",
          "#FFA07A",
          "#98D8C8",
          "#F7DC6F",
        ],
      },
    ],
  };

  const spendingChartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Monthly Spending (NPR)",
        data: [5000, 8000, 6500, 9000, 7500, 10000],
        borderColor: "#FF6B6B",
        backgroundColor: "rgba(255, 107, 107, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-8 rounded-lg mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {user.firstName}! 👋
          </h1>
          <p className="text-red-100">
            Discover personalized product recommendations based on your
            preferences
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            {
              icon: <ShoppingCart className="w-8 h-8 text-white" />,
              title: "Active Orders",
              value: stats.totalOrders.toString(),
              color: "bg-blue-600",
            },
            {
              icon: <Heart className="w-8 h-8 text-white" />,
              title: "Wishlist Items",
              value: stats.wishlistItems.toString(),
              color: "bg-red-600",
            },
            {
              icon: <Package className="w-8 h-8 text-white" />,
              title: "Delivered Orders",
              value: stats.deliveredOrders.toString(),
              color: "bg-green-600",
            },
            {
              icon: <TrendingUp className="w-8 h-8 text-white" />,
              title: "Total Spent",
              value: `रु${stats.totalSpent.toLocaleString()}`,
              color: "bg-purple-600",
            },
          ].map((stat, idx) => (
            <Card key={idx} className={`${stat.color} p-6 text-white`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-100">{stat.title}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </div>
                <div>{stat.icon}</div>
              </div>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Views by Category</h3>
            <Pie data={categoryChartData} />
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Monthly Spending</h3>
            <Line data={spendingChartData} />
          </Card>
        </div>

        {/* Recommended Products Section - Hybrid */}
        <Card className="p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold">✨ Recommended For You</h3>
            </div>
            <Link href="/customer/products">
              <Button variant="outline" size="sm">
                View All
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <p>Loading recommendations...</p>
            </div>
          ) : hybridRecommendations.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {hybridRecommendations.slice(0, 4).map((product: any) => (
                <Link key={product._id} href={`/products/${product._id}`}>
                  <div className="border rounded-lg p-4 hover:shadow-lg transition cursor-pointer bg-gradient-to-br from-red-50 to-white">
                    {product.images && product.images[0] && (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-40 object-cover rounded mb-3"
                      />
                    )}
                    <h4 className="font-bold text-sm mb-2 line-clamp-2">
                      {product.name}
                    </h4>
                    <p className="text-xs text-gray-600 mb-2">
                      {product.category}
                    </p>
                    <p className="text-red-600 font-bold">
                      रु{product.price.toLocaleString()}
                    </p>
                    <div className="flex gap-2 mt-3">
                      <Button
                        size="sm"
                        className="flex-1 bg-red-600 h-8"
                        variant="default"
                      >
                        View
                      </Button>
                      <Button size="sm" variant="outline" className="h-8">
                        ❤️
                      </Button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p>No recommendations yet. Start shopping!</p>
              <Link href="/customer/products">
                <Button className="mt-4 bg-red-600">Browse Products</Button>
              </Link>
            </div>
          )}
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Browse Products",
              description: "Explore all available products",
              href: "/customer/products",
            },
            {
              title: "View Cart",
              description: "Check your shopping cart",
              href: "/customer/cart",
            },
            {
              title: "Order History",
              description: "Track your past orders",
              href: "/customer/history",
            },
          ].map((action, idx) => (
            <Link key={idx} href={action.href}>
              <Card className="p-6 hover:shadow-lg transition cursor-pointer h-full">
                <h4 className="font-bold mb-2">{action.title}</h4>
                <p className="text-sm text-gray-600">{action.description}</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
