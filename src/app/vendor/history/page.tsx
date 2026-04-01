'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/common/Navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package, ChevronDown, Eye } from 'lucide-react';

export default function VendorOrderHistoryPage() {
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/auth/login');
      return;
    }
    fetchOrders();
  }, [router]);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/orders', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setOrders(data.orders || []);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-700';
      case 'shipped':
        return 'bg-blue-100 text-blue-700';
      case 'confirmed':
        return 'bg-purple-100 text-purple-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) return <div className="text-center py-12">Loading orders...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Sales History</h1>

        {orders.length === 0 ? (
          <Card className="p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-600 mb-2">No orders yet</h3>
            <p className="text-gray-600 mb-6">You haven't received any orders</p>
            <Button
              onClick={() => router.push('/vendor/dashboard')}
              className="bg-red-600"
            >
              Back to Dashboard
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {orders.map((order: any) => (
              <Card
                key={order._id}
                className="overflow-hidden hover:shadow-lg transition"
              >
                {/* Order Header */}
                <div
                  className="p-6 bg-gray-50 cursor-pointer flex justify-between items-center"
                  onClick={() =>
                    setExpandedOrder(
                      expandedOrder === order._id ? null : order._id
                    )
                  }
                >
                  <div>
                    <h3 className="font-bold text-lg">{order.orderNumber}</h3>
                    <p className="text-sm text-gray-600">
                      Customer: {order.customer?.firstName} {order.customer?.lastName}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-bold text-red-600">
                        रु{order.totalAmount?.toLocaleString()}
                      </p>
                      <span className={`text-xs px-3 py-1 rounded-full font-bold ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 transition ${
                        expandedOrder === order._id ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </div>

                {/* Order Details */}
                {expandedOrder === order._id && (
                  <div className="p-6 border-t">
                    {/* Items */}
                    <div className="mb-6">
                      <h4 className="font-bold mb-4">Items Ordered</h4>
                      <div className="space-y-3">
                        {order.items?.map((item: any, idx: number) => (
                          <div
                            key={idx}
                            className="flex justify-between items-center p-3 bg-gray-50 rounded"
                          >
                            <div>
                              <p className="font-bold text-sm">
                                {item.product?.name || 'Product'}
                              </p>
                              <p className="text-xs text-gray-600">
                                Qty: {item.quantity}
                              </p>
                            </div>
                            <p className="font-bold">
                              रु{(item.total || 0).toLocaleString()}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Customer Info */}
                    <div className="mb-6">
                      <h4 className="font-bold mb-3">Customer Information</h4>
                      <div className="text-sm text-gray-600 bg-blue-50 p-4 rounded">
                        <p className="font-bold text-gray-800">
                          {order.customer?.firstName} {order.customer?.lastName}
                        </p>
                        <p>{order.customer?.email}</p>
                        {order.shippingAddress && (
                          <>
                            <p className="mt-2">{order.shippingAddress?.phone}</p>
                            <p className="mt-2">{order.shippingAddress?.address}</p>
                            <p>
                              {order.shippingAddress?.city},{' '}
                              {order.shippingAddress?.country}
                            </p>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Order Status Info */}
                    <div className="mb-6">
                      <h4 className="font-bold mb-3">Order Status</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Status:</span>
                          <span className="font-bold">{order.status}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Payment Status:</span>
                          <span className="font-bold text-green-600">
                            {order.paymentStatus || 'completed'}
                          </span>
                        </div>
                        {order.trackingNumber && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Tracking:</span>
                            <span className="font-bold">{order.trackingNumber}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <Button className="w-full" variant="outline">
                      <Eye className="w-4 h-4 mr-2" />
                      View Full Details
                    </Button>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
