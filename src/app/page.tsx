"use client";

import { Navbar } from "@/components/common/Navbar";
import { ShopNepalLogo } from "@/components/common/Logo";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Zap, Shield, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="flex justify-center mb-6">
          <ShopNepalLogo className="w-20 h-20" />
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
          ShopNepal - Your Gateway to Quality Products
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Discover the best products from trusted vendors across Nepal. Shop
          with confidence using NPR currency.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/customer/products">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              Browse Products <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
          <Link href="/auth/login">
            <Button size="lg" variant="outline">
              Get Started
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Why Choose ShopNepal?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-12 h-12 text-red-600" />,
                title: "Fast & Reliable",
                description:
                  "Quick shipping across Nepal with reliable tracking",
              },
              {
                icon: <Shield className="w-12 h-12 text-teal-600" />,
                title: "Secure Shopping",
                description:
                  "Safe transactions and verified vendors for your peace of mind",
              },
              {
                icon: <TrendingUp className="w-12 h-12 text-blue-600" />,
                title: "Best Prices",
                description:
                  "Competitive prices and exclusive deals in NPR currency",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-gray-50 p-8 rounded-lg shadow-md hover:shadow-lg transition"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role-Based CTA Section */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12">Join ShopNepal Today</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "For Customers",
                description: "Discover products, shop, and get recommendations",
                action: "Shop Now",
                href: "/customer/products",
              },
              {
                title: "For Vendors",
                description: "Sell your products and grow your business",
                action: "Become a Vendor",
                href: "/auth/login",
              },
              {
                title: "Platform Updates",
                description: "Admin panel to manage the entire marketplace",
                action: "Admin Area",
                href: "/auth/login",
              },
            ].map((role, idx) => (
              <div
                key={idx}
                className="bg-white bg-opacity-10 p-8 rounded-lg backdrop-blur"
              >
                <h3 className="text-2xl font-bold mb-3">{role.title}</h3>
                <p className="mb-6 text-black">{role.description}</p>
                <Link href={role.href}>
                  <Button variant="secondary" className="w-full">
                    {role.action}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "10K+", label: "Products" },
              { number: "5K+", label: "Vendors" },
              { number: "50K+", label: "Happy Customers" },
              { number: "100%", label: "Satisfaction" },
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-4xl font-bold text-red-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>
            &copy; 2026 ShopNepal. All rights reserved. Based in Nepal.
            Currency: NPR
          </p>
        </div>
      </footer>
    </div>
  );
}
