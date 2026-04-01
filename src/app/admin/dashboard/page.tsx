"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Line, Pie } from "react-chartjs-2";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/common/Navbar";
import { Users, Store, Package, ShoppingCart, TrendingUp } from "lucide-react";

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

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      router.push("/auth/login");
      return;
    }

    const parsedUser = JSON.parse(savedUser);
    if (parsedUser.role !== "admin") {
      router.push(`/${parsedUser.role}/dashboard`);
      return;
    }

    setUser(parsedUser);
    fetchStats();
  }, [router]);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("/api/users/admin/stats", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!user || loading) return null;

  const statsCData = stats?.stats || {};
  const revenueChartData = {
    labels: stats?.monthlySales?.map((m: any) => m._id) || [],
    datasets: [
      {
        label: "Monthly Revenue (NPR)",
        data: stats?.monthlySales?.map((m: any) => m.sales) || [],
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
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-8 rounded-lg mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-purple-100">
            Manage your entire marketplace platform
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-5 gap-4 mb-8">
          {[
            {
              icon: <Users className="w-8 h-8 text-white" />,
              title: "Total Customers",
              value: statsCData.totalCustomers || "0",
              color: "bg-blue-600",
            },
            {
              icon: <Store className="w-8 h-8 text-white" />,
              title: "Active Vendors",
              value: statsCData.totalVendors || "0",
              color: "bg-green-600",
            },
            {
              icon: <Package className="w-8 h-8 text-white" />,
              title: "Total Products",
              value: statsCData.totalProducts || "0",
              color: "bg-yellow-600",
            },
            {
              icon: <ShoppingCart className="w-8 h-8 text-white" />,
              title: "Total Orders",
              value: statsCData.totalOrders || "0",
              color: "bg-red-600",
            },
            {
              icon: <TrendingUp className="w-8 h-8 text-white" />,
              title: "Total Revenue",
              value: `रु${(statsCData.totalRevenue || 0).toLocaleString()}`,
              color: "bg-purple-600",
            },
          ].map((stat, idx) => (
            <Card key={idx} className={`${stat.color} p-4 text-white`}>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-blue-100">{stat.title}</p>
                  <p className="text-xl font-bold text-white">{stat.value}</p>
                </div>
                <div>{stat.icon}</div>
              </div>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Monthly Revenue</h3>
            <Line data={revenueChartData} />
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Top Products</h3>
            {stats?.topProducts && stats.topProducts.length > 0 ? (
              <div className="space-y-3">
                {stats.topProducts.map((product: any, idx: number) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center pb-3 border-b"
                  >
                    <span className="text-sm">{product.name}</span>
                    <span className="font-bold text-red-600">
                      {product.purchases} sales
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No data available</p>
            )}
          </Card>
        </div>

        {/* Management Sections */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {[
            {
              title: "Manage Customers",
              description: "View and manage customer accounts",
              icon: <Users className="w-12 h-12 text-blue-600" />,
              href: "/admin/customers",
            },
            {
              title: "Manage Vendors",
              description: "Approve and manage vendor accounts",
              icon: <Store className="w-12 h-12 text-green-600" />,
              href: "/admin/vendors",
            },
            {
              title: "Manage Products",
              description: "Review and manage all products",
              icon: <Package className="w-12 h-12 text-yellow-600" />,
              href: "/admin/products",
            },
          ].map((section, idx) => (
            <Card
              key={idx}
              className="p-6 hover:shadow-lg transition"
              role="link"
              tabIndex={0}
              onClick={() => router.push(section.href)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  router.push(section.href);
                }
              }}
            >
              <div className="mb-4">{section.icon}</div>
              <h4 className="font-bold text-lg mb-2">{section.title}</h4>
              <p className="text-sm text-gray-600 mb-4">
                {section.description}
              </p>
              <Button
                className="w-full bg-purple-600"
                onClick={(e) => {
                  e.stopPropagation();
                  router.push(section.href);
                }}
              >
                Go to Section
              </Button>
            </Card>
          ))}
        </div>

        {/* Recent Orders */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">Recent Orders</h3>
          {stats?.recentOrders && stats.recentOrders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Order ID</th>
                    <th className="text-left py-2">Customer</th>
                    <th className="text-left py-2">Amount</th>
                    <th className="text-left py-2">Status</th>
                    <th className="text-left py-2">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders
                    .slice(0, 5)
                    .map((order: any, idx: number) => (
                      <tr key={idx} className="border-b hover:bg-gray-50">
                        <td className="py-3 text-red-600 font-bold">
                          {order.orderNumber}
                        </td>
                        <td className="py-3">
                          {order.customer?.firstName} {order.customer?.lastName}
                        </td>
                        <td className="py-3">
                          रु{order.totalAmount.toLocaleString()}
                        </td>
                        <td className="py-3">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold text-white ${
                              order.status === "delivered"
                                ? "bg-green-600"
                                : order.status === "shipped"
                                  ? "bg-blue-600"
                                  : "bg-yellow-600"
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 text-gray-600">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500">No recent orders</p>
          )}
        </Card>
      </div>
    </div>
  );
}
