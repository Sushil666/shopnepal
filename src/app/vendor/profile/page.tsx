'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/common/Navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Store, Mail, Phone, MapPin, Save, Building2, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';

export default function VendorProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (!savedUser) {
      router.push('/auth/login');
      return;
    }

    const parsedUser = JSON.parse(savedUser);
    if (parsedUser.role !== 'vendor') {
      router.push(`/${parsedUser.role}/profile`);
      return;
    }

    setUser(parsedUser);
    setFormData(parsedUser);
    setLoading(false);
  }, [router]);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleVendorChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({
      ...prev,
      vendorDetails: {
        ...prev.vendorDetails,
        [name]: value,
      },
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const token = localStorage.getItem('token');
      const response = await fetch('/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('user', JSON.stringify(data.user));
        setUser(data.user);
        toast.success('Profile updated successfully!');
      }
    } catch (error) {
      console.error('Failed to update profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
    try {
      setIsDeleting(true);
      const token = localStorage.getItem('token');
      const response = await fetch('/api/users/delete-account', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        toast.success('Account deleted successfully');
        router.push('/auth/login');
      } else {
        const data = await response.json();
        toast.error(data.error || 'Failed to delete account');
      }
    } catch (error) {
      console.error('Delete account error:', error);
      toast.error('Failed to delete account');
    } finally {
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  if (loading) return <div className="text-center py-12">Loading profile...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Vendor Profile</h1>

        <div className="space-y-6">
          {/* Personal Information */}
          <Card className="p-8">
            <div className="mb-6 pb-6 border-b">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Store className="w-6 h-6" />
                Personal Information
              </h2>
            </div>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2">First Name</label>
                  <Input
                    name="firstName"
                    value={formData.firstName || ''}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Last Name</label>
                  <Input
                    name="lastName"
                    value={formData.lastName || ''}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email (Read-only)
                </label>
                <Input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="bg-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Phone
                </label>
                <Input
                  name="phone"
                  placeholder="+977-..."
                  value={formData.phone || ''}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Address
                </label>
                <Input
                  name="address"
                  value={formData.address || ''}
                  onChange={handleChange}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2">City</label>
                  <Input
                    name="city"
                    value={formData.city || ''}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Postal Code</label>
                  <Input
                    name="pincode"
                    value={formData.pincode || ''}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </form>
          </Card>

          {/* Business Information */}
          <Card className="p-8">
            <div className="mb-6 pb-6 border-b">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Building2 className="w-6 h-6" />
                Business Information
              </h2>
            </div>

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2">Store Name</label>
                <Input
                  name="storeName"
                  value={formData.vendorDetails?.storeName || ''}
                  onChange={handleVendorChange}
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Store Description</label>
                <Input
                  name="storeDescription"
                  value={formData.vendorDetails?.storeDescription || ''}
                  onChange={handleVendorChange}
                  placeholder="Describe your store..."
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2">Business Registration</label>
                  <Input
                    name="businessRegistration"
                    value={formData.vendorDetails?.businessRegistration || ''}
                    onChange={handleVendorChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Tax ID</label>
                  <Input
                    name="taxId"
                    value={formData.vendorDetails?.taxId || ''}
                    onChange={handleVendorChange}
                  />
                </div>
              </div>

              {formData.vendorDetails?.approved && (
                <div className="p-4 bg-green-50 border border-green-200 rounded">
                  <p className="text-green-700 font-bold">✓ Your account is verified</p>
                </div>
              )}

              <Button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="w-full bg-red-600 hover:bg-red-700 h-12"
              >
                <Save className="w-4 h-4 mr-2" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </form>
          </Card>

          {/* Delete Account Section */}
          <Card className="p-8 border-red-200 bg-red-50">
            <div className="mb-6 pb-6 border-b border-red-200">
              <h2 className="text-2xl font-bold flex items-center gap-2 text-red-700">
                <Trash2 className="w-6 h-6" />
                Danger Zone
              </h2>
            </div>

            <p className="text-sm text-red-600 mb-6">
              Deleting your account is permanent and cannot be undone. All your products and store data will be removed.
            </p>

            {!showDeleteConfirm ? (
              <Button
                type="button"
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full bg-red-600 hover:bg-red-700 h-12"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Account
              </Button>
            ) : (
              <div className="space-y-4">
                <p className="text-sm font-bold text-red-700">
                  Are you sure? This action cannot be undone.
                </p>
                <div className="flex gap-4">
                  <Button
                    type="button"
                    onClick={handleDeleteAccount}
                    disabled={isDeleting}
                    className="flex-1 bg-red-600 hover:bg-red-700 h-10"
                  >
                    {isDeleting ? 'Deleting...' : 'Yes, Delete Permanently'}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowDeleteConfirm(false)}
                    disabled={isDeleting}
                    className="flex-1 bg-gray-400 hover:bg-gray-500 h-10"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
