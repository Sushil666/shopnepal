'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShopNepalLogo } from '@/components/common/Logo';
import { Button } from '@/components/ui/button';
import { Menu, X, LogOut } from 'lucide-react';
import { useEffect } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    router.push('/auth/login');
  };

  const getNavLinks = () => {
    if (!user) {
      return [];
    }

    const commonLinks = [
      { href: '/', label: 'Home' },
    ];

    switch (user.role) {
      case 'customer':
        return [
          ...commonLinks,
          { href: '/customer/products', label: 'Products' },
          { href: '/customer/dashboard', label: 'Dashboard' },
          { href: '/customer/cart', label: 'Cart' },
          { href: '/customer/history', label: 'Orders' },
        ];
      case 'vendor':
        return [
          ...commonLinks,
          { href: '/vendor/dashboard', label: 'Dashboard' },
          { href: '/vendor/stores', label: 'My Stores' },
          { href: '/vendor/products', label: 'Products' },
        ];
      case 'admin':
        return [
          ...commonLinks,
          { href: '/admin/dashboard', label: 'Dashboard' },
          { href: '/admin/customers', label: 'Customers' },
          { href: '/admin/vendors', label: 'Vendors' },
          { href: '/admin/products', label: 'Products' },
          { href: '/admin/orders', label: 'Orders' },
        ];
      default:
        return commonLinks;
    }
  };

  const navLinks = getNavLinks();

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <ShopNepalLogo className="w-8 h-8" />
            <span className="text-xl font-bold text-red-600">ShopNepal</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-600 hover:text-red-600 transition"
              >
                {link.label}
              </Link>
            ))}

            {user ? (
              <>
                <Link href={`/${user.role}/profile`} className="text-gray-600 hover:text-red-600 transition">
                  Profile
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="text-red-600 hover:text-red-700"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button variant="outline">Login</Button>
                </Link>
                <Link href="/auth/login">
                  <Button className="bg-red-600 hover:bg-red-700">Register</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-600 hover:text-red-600 block py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {user ? (
              <>
                <Link
                  href={`/${user.role}/profile`}
                  className="text-gray-600 hover:text-red-600 block py-2"
                  onClick={() => setIsOpen(false)}
                >
                  Profile
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="text-red-600 w-full justify-start hover:text-red-700"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth/login" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" className="w-full">Login</Button>
                </Link>
                <Link href="/auth/login" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-red-600 hover:bg-red-700">Register</Button>
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
