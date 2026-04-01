'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/common/Navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Store, Search, CheckCircle, XCircle } from 'lucide-react';

export default function VendorsPage() {
  const router = useRouter();
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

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

    fetchVendors();
  }, [router]);

  const fetchVendors = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/users/vendors', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setVendors(data.vendors || []);
    } catch (error) {
      console.error('Failed to fetch vendors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveVendor = async (userId: string, approved: boolean) => {
    try {
      const token = localStorage.getItem('token');
      await fetch('/api/users/vendors', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ userId, approved: !approved }),
      });
      fetchVendors();
    } catch (error) {
      console.error('Failed to update vendor:', error);
    }
  };

  const filteredVendors = vendors.filter(
    (v: any) =>
      v.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.vendorDetails?.storeName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="text-center py-12">Loading vendors...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Manage Vendors</h1>
          <div className="flex items-center gap-2">
            <Store className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold">{vendors.length}</span>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search by name, email, or store..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Vendors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVendors.map((vendor: any) => (
            <Card key={vendor._id} className="p-6 hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg">
                    {vendor.vendorDetails?.storeName || vendor.firstName}
                  </h3>
                  <p className="text-sm text-gray-600">{vendor.email}</p>
                </div>
                <div
                  className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                    vendor.vendorDetails?.approved
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {vendor.vendorDetails?.approved ? (
                    <>
                      <CheckCircle className="w-3 h-3" />
                      Approved
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3 h-3" />
                      Pending
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Owner:</span>
                  <span className="font-bold">
                    {vendor.firstName} {vendor.lastName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Phone:</span>
                  <span className="font-bold">{vendor.phone || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax ID:</span>
                  <span className="font-bold">
                    {vendor.vendorDetails?.taxId || 'N/A'}
                  </span>
                </div>
              </div>

              <Button
                onClick={() =>
                  handleApproveVendor(
                    vendor._id,
                    vendor.vendorDetails?.approved || false
                  )
                }
                className={`w-full ${
                  vendor.vendorDetails?.approved
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-green-600 hover:bg-green-700'
                }`}
              >
                {vendor.vendorDetails?.approved ? 'Revoke Approval' : 'Approve Vendor'}
              </Button>
            </Card>
          ))}
        </div>

        {filteredVendors.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-gray-600">No vendors found</p>
          </Card>
        )}
      </div>
    </div>
  );
}
