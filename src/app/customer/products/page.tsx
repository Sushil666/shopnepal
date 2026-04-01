'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/common/Navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Heart, ShoppingCart, Star, ExternalLink } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '@/config/constants';
import { toast } from 'react-toastify';

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    fetchProducts();
  }, [category, page]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      if (category) queryParams.append('category', category);
      queryParams.append('page', page.toString());
      queryParams.append('limit', '12');

      const response = await fetch(`/api/products?${queryParams.toString()}`);
      const data = await response.json();
      setProducts(data.products || []);
      setTotal(data.pagination?.total || 0);
    } catch (error) {
      toast.error('Failed to fetch products');
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = searchTerm
    ? products.filter(
        (p: any) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : products;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Browse Products</h1>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <Input
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />

          <Select value={category} onValueChange={(val) => {
            setCategory(val === 'all' ? '' : val);
            setPage(1);
          }}>
            <SelectTrigger className="md:w-40">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {PRODUCT_CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p>Loading products...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <>
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
              {filteredProducts.map((product: any) => (
                <Link key={product._id} href={`/products/${product._id}`}>
                  <Card className="hover:shadow-lg transition overflow-hidden cursor-pointer h-full">
                    {product.images && product.images[0] && (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-48 object-cover hover:opacity-90 transition"
                      />
                    )}

                    <div className="p-4">
                      <h3 className="font-bold text-sm mb-2 line-clamp-2">
                        {product.name}
                      </h3>

                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm">{product.rating || 4}</span>
                        </div>
                        <span className="text-xs text-gray-500">
                          {product.purchases || 0} sales
                        </span>
                      </div>

                      <div className="mb-3">
                        <div className="flex items-baseline gap-2">
                          <span className="text-lg font-bold text-red-600">
                            रु{(product.salePrice || product.price)?.toLocaleString()}
                          </span>
                          {product.salePrice && product.salePrice < product.price && (
                            <span className="text-xs line-through text-gray-500">
                              रु{product.price?.toLocaleString()}
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-gray-500">
                          {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="flex-1 bg-red-600 h-8 text-xs"
                          disabled={product.stock === 0}
                        >
                          <ExternalLink className="w-3 h-3 mr-1" />
                          View Details
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 px-2"
                        >
                          <Heart className="w-4 h-4" />
                        </Button>
                      </div>

                      <p className="text-xs text-gray-600 mt-3">
                        by {product.store?.name || 'Store'}
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-4">
              <Button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                Previous
              </Button>
              <span className="text-sm">
                Page {page} of {Math.ceil(total / 12)}
              </span>
              <Button
                onClick={() => setPage(p => p + 1)}
                disabled={page >= Math.ceil(total / 12)}
              >
                Next
              </Button>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">No products found. Try different filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
