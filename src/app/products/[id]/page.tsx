'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Navbar } from '@/components/common/Navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, ShoppingCart, Star, Truck, Shield, RotateCw } from 'lucide-react';
import { toast } from 'react-toastify';

export default function ProductDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [product, setProduct] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    fetchProduct();
  }, [params.id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${params.id}`);
      const data = await response.json();
      if (data.product) {
        setProduct(data.product);
      } else {
        toast.error('Product not found');
        router.push('/customer/products');
      }
    } catch (error) {
      toast.error('Failed to load product');
      console.error('Fetch product error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    try {
      if (!user) {
        toast.error('Please login to add items to cart');
        router.push('/auth/login');
        return;
      }

      if (user.role !== 'customer') {
        toast.error('Only customers can purchase products');
        return;
      }

      setIsAddingToCart(true);
      const token = localStorage.getItem('token');
      const response = await fetch('/api/orders/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: product._id,
          quantity,
        }),
      });

      if (response.ok) {
        toast.success(`Added ${quantity} item(s) to cart`);
        setQuantity(1);
      } else {
        const error = await response.json();
        toast.error(error.error || 'Failed to add to cart');
      }
    } catch (error) {
      toast.error('Error adding to cart');
      console.error('Add to cart error:', error);
    } finally {
      setIsAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-6xl mx-auto px-4 py-12 text-center">
          <p className="text-gray-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-6xl mx-auto px-4 py-12 text-center">
          <p className="text-gray-600">Product not found</p>
        </div>
      </div>
    );
  }

  const discount = product.salePrice ? Math.round(((product.price - product.salePrice) / product.price) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600">
          <span onClick={() => router.push('/customer/products')} className="hover:text-red-600 cursor-pointer">
            Products
          </span>
          <span className="mx-2">/</span>
          <span>{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Product Image */}
          <Card className="p-6 md:sticky md:top-20 h-fit">
            <img
              src={product.images?.[0] || 'https://via.placeholder.com/400'}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg"
            />
            {discount > 0 && (
              <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg font-bold text-center">
                {discount}% OFF
              </div>
            )}
          </Card>

          {/* Product Details */}
          <div>
            {/* Header */}
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <p className="text-gray-600 mb-4">{product.description}</p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">({product.rating} stars)</span>
              <span className="text-sm text-gray-600">• {product.purchases || 0} purchases</span>
            </div>

            {/* Vendor Info */}
            <Card className="p-4 mb-6 bg-gradient-to-r from-blue-50 to-blue-100">
              <p className="text-sm text-gray-600">Sold by</p>
              <p className="font-bold text-lg">
                {product.vendor?.firstName} {product.vendor?.lastName}
              </p>
              {product.store?.name && <p className="text-sm text-gray-600">{product.store.name}</p>}
            </Card>

            {/* Price Section */}
            <Card className="p-6 mb-6 border-2 border-red-200 bg-red-50">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl font-bold text-red-600">रु{(product.salePrice || product.price).toLocaleString()}</span>
                {product.salePrice && <span className="text-xl text-gray-500 line-through">रु{product.price.toLocaleString()}</span>}
              </div>
              {product.stock > 0 ? (
                <span className="text-sm text-green-600 font-bold">✓ In stock ({product.stock} available)</span>
              ) : (
                <span className="text-sm text-red-600 font-bold">Out of stock</span>
              )}
            </Card>

            {/* Quantity Selector */}
            {product.stock > 0 && user?.role === 'customer' && (
              <Card className="p-4 mb-6">
                <label className="block text-sm font-bold mb-3">Quantity</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.min(product.stock, Math.max(1, parseInt(e.target.value) || 1)))}
                    className="w-16 text-center border rounded px-2 py-2"
                    min="1"
                    max={product.stock}
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-3 py-2 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>
              </Card>
            )}

            {/* Action Buttons */}
            {user?.role === 'customer' ? (
              <div className="flex gap-4 mb-6">
                <Button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0 || isAddingToCart}
                  className="flex-1 bg-red-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-red-700"
                >
                  <ShoppingCart className="w-5 h-5 mr-2 inline" />
                  {isAddingToCart ? 'Adding...' : 'Add to Cart'}
                </Button>
                <Button className="px-6 py-3 border rounded-lg hover:bg-gray-100">
                  <Heart className="w-5 h-5 text-red-600" />
                </Button>
              </div>
            ) : user ? (
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-6 text-center">
                <p className="text-yellow-800 font-bold">
                  {user.role === 'admin' ? '👨‍💼 Admin cannot purchase products' : '🏪 Vendors cannot purchase products'}
                </p>
                <p className="text-yellow-700 text-sm mt-1">
                  {user.role === 'admin' ? 'Go to Admin Dashboard to manage the platform' : 'Go to Vendor Dashboard to manage your products'}
                </p>
              </div>
            ) : (
              <Button
                onClick={() => router.push('/auth/login')}
                className="w-full bg-red-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-red-700"
              >
                Login to Buy
              </Button>
            )}

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t">
              <div className="text-center">
                <Truck className="w-6 h-6 mx-auto mb-2 text-red-600" />
                <p className="text-sm font-bold">Free Delivery</p>
                <p className="text-xs text-gray-600">On orders over रु500</p>
              </div>
              <div className="text-center">
                <Shield className="w-6 h-6 mx-auto mb-2 text-red-600" />
                <p className="text-sm font-bold">Secure Payment</p>
                <p className="text-xs text-gray-600">SSL encrypted</p>
              </div>
              <div className="text-center">
                <RotateCw className="w-6 h-6 mx-auto mb-2 text-red-600" />
                <p className="text-sm font-bold">Easy Returns</p>
                <p className="text-xs text-gray-600">7-day returns</p>
              </div>
            </div>

            {/* Additional Info */}
            <Card className="p-6 mt-8">
              <h3 className="font-bold mb-3">Product Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">SKU:</span>
                  <span className="font-bold">{product.sku}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-bold">{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Views:</span>
                  <span className="font-bold">{product.views || 0}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
