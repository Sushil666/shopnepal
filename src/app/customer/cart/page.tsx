'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/common/Navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, Plus, Minus, ShoppingCart } from 'lucide-react';
import { toast } from 'react-toastify';

export default function CartPage() {
  const router = useRouter();
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  useEffect(() => {
    if (!token) {
      router.push('/auth/login');
      return;
    }
    fetchCart();
  }, [token, router]);

  const fetchCart = async () => {
    try {
      const response = await fetch('/api/orders/cart', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setCart(data.cart);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId: string) => {
    try {
      await fetch('/api/orders/cart', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId }),
      });
      fetchCart();
    } catch (error) {
      console.error('Failed to remove from cart:', error);
    }
  };

  const handleCheckout = async () => {
    if (!cart || cart.items.length === 0) {
      toast.warning('Cart is empty');
      return;
    }

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: cart.items,
          shippingAddress: {
            firstName: 'John',
            lastName: 'Doe',
            email: 'john@example.com',
            phone: '+977-1-1234567',
            address: '123 Main Street',
            city: 'Kathmandu',
            country: 'Nepal',
            pincode: '44600',
          },
        }),
      });

      const data = await response.json();
      if (response.ok) {
        toast.success('Order placed successfully!');
        router.push('/customer/history');
      }
    } catch (error) {
      console.error('Failed to checkout:', error);
      toast.error('Failed to place order');
    }
  };

  if (loading) return <div className="text-center py-12">Loading cart...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Shopping Cart</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="md:col-span-2">
            {!cart || cart.items.length === 0 ? (
              <Card className="p-12 text-center">
                <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-600 mb-2">
                  Your cart is empty
                </h3>
                <p className="text-gray-600 mb-6">
                  Start shopping to add items to your cart
                </p>
                <Button
                  onClick={() => router.push('/customer/products')}
                  className="bg-red-600"
                >
                  Continue Shopping
                </Button>
              </Card>
            ) : (
              <div className="space-y-4">
                {cart.items.map((item: any) => (
                  <Card key={item.product._id} className="p-6 flex gap-6 hover:shadow-lg transition">
                    {item.product.images && item.product.images[0] && (
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-24 h-24 object-cover rounded"
                      />
                    )}

                    <div className="flex-1">
                      <h3 className="font-bold text-lg">{item.product.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">
                        Category: {item.product.category}
                      </p>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-3">
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 w-8 p-0"
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 w-8 p-0"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>

                        <div className="text-right">
                          <p className="font-bold text-red-600">
                            रु{(item.price * item.quantity).toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-600">
                            रु{item.price.toLocaleString()} each
                          </p>
                        </div>
                      </div>
                    </div>

                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8"
                      onClick={() => removeFromCart(item.product._id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Cart Summary */}
          {cart && cart.items.length > 0 && (
            <Card className="p-6 h-fit sticky top-8">
              <h3 className="font-bold text-lg mb-4">Order Summary</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-bold">
                    रु{cart.totalPrice?.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-bold">रु250</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-bold">रु{Math.round((cart.totalPrice || 0) * 0.13).toLocaleString()}</span>
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-red-600">
                    रु{Math.round((cart.totalPrice || 0) * 1.13 + 250).toLocaleString()}
                  </span>
                </div>
              </div>

              <Button
                onClick={handleCheckout}
                className="w-full bg-red-600 hover:bg-red-700 h-12"
              >
                Proceed to Checkout
              </Button>

              <Button
                variant="outline"
                className="w-full mt-2"
                onClick={() => router.push('/customer/products')}
              >
                Continue Shopping
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
