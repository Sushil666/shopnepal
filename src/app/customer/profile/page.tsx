'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/common/Navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { User, Mail, Phone, MapPin, Save, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';

export default function ProfilePage() {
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
    if (parsedUser.role !== 'customer') {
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

  if (loading) return <div className="text-center py-12">Loading profile...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">My Profile</h1>

        <Card className="p-8">
          <div className="mb-8 pb-6 border-b">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold">
                  {user?.firstName} {user?.lastName}
                </h3>
                <p className="text-sm text-gray-600">{user?.role}</p>
              </div>
            </div>
          </div>

          {/* Form */}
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
                Email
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

            <div>
              <label className="block text-sm font-bold mb-2">Country</label>
              <Input
                name="country"
                value={formData.country || 'Nepal'}
                disabled
                className="bg-gray-100"
              />
            </div>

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

          {/* Delete Account Section */}
          <div className="mt-8 pt-8 border-t border-red-200 bg-red-50 p-6 rounded">
            <h3 className="font-bold text-red-700 mb-4">Danger Zone</h3>
            <p className="text-sm text-red-600 mb-4">
              Deleting your account is permanent and cannot be undone. All your data will be removed.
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
          </div>

          {/* Additional Info */}
          <div className="mt-8 pt-8 border-t bg-blue-50 p-6 rounded">
            <h3 className="font-bold mb-4">Account Information</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Member Since</span>
                <span className="font-bold">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Account Status</span>
                <span className="font-bold text-green-600">
                  {user?.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Email Verified</span>
                <span className="font-bold text-green-600">
                  {user?.verified ? 'Yes' : 'No'}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
