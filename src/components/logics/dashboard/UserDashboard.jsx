import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  ShoppingCart,
  User,
  Settings,
  CreditCard,
  ArrowRight,
  Package,
  Loader2,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import axios from 'axios';
import { useAppContext } from '../../../context/useAppContext';

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9005";

export default function UserDashboard() {
  const navigate = useNavigate();
  const { currentUser, wishlist, cart } = useAppContext();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [orderData, setOrderData] = useState([]);
  const [userStats, setUserStats] = useState({
    totalOrders: 0,
    wishlistCount: 0,
    cartCount: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      if (!currentUser?.id) return;

      try {
        setLoading(true);
        const token = localStorage.getItem("token");
        const config = {
          headers: { Authorization: `Bearer ${token}` }
        };

        // Fetching user's orders from the backend
        const response = await axios.get(`${BASE_URL}/api/orders/user/${currentUser.id}`, config);

        // Assuming the response returns an array of orders
        const orders = response.data || [];
        setOrderData(orders);

        // Update stats based on real data
        setUserStats({
          totalOrders: orders.length,
          wishlistCount: wishlist?.length || 0,
          cartCount: cart?.length || 0
        });

      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError("Could not load your recent activity. Please try again later.");

        // Fallback for demonstration if endpoint isn't ready or fails
        // In a real environment, you might want to show an error state instead
        setOrderData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currentUser, wishlist, cart]);

  const stats = [
    { label: 'Total Orders', value: userStats.totalOrders, icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Wishlist Items', value: userStats.wishlistCount, icon: Heart, color: 'text-pink-600', bg: 'bg-pink-50' },
    { label: 'Cart Items', value: userStats.cartCount, icon: ShoppingCart, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-gray-900" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
      {/* Welcome Header */}
      <header className="relative overflow-hidden rounded-2xl bg-gray-900 p-8 text-white shadow-xl">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold md:text-4xl">
            Welcome back, {currentUser?.name?.split(' ')[0] || 'User'}! 👋
          </h1>
          <p className="mt-2 text-gray-300 opacity-90">
            {error ? "We're having trouble reaching the server." : "Here's what's happening with your account today."}
          </p>
        </div>
        <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
      </header>

      {error && (
        <div className="flex items-center gap-3 rounded-xl bg-red-50 p-4 text-red-700 border border-red-100">
          <AlertCircle size={20} />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <h3 className="mt-1 text-3xl font-bold text-slate-900">{stat.value}</h3>
              </div>
              <div className={`${stat.bg} ${stat.color} p-4 rounded-xl`}>
                {React.createElement(stat.icon, { size: 24 })}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Recent Orders Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Package className="text-gray-900" size={24} /> Recent Orders
            </h2>
            <button className="text-sm font-medium text-gray-600 hover:underline">View All</button>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            {orderData.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/50">
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Order ID</th>
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Date</th>
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orderData.slice(0, 5).map((order) => (
                      <tr key={order._id} className="transition hover:bg-slate-50/50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          #{order._id ? order._id.slice(-6).toUpperCase() : 'N/A'}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {new Date(order.createdAt || order.date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700' :
                            order.status === 'Shipped' ? 'bg-blue-50 text-blue-700' :
                              'bg-amber-50 text-amber-700'
                            }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-slate-900">
                          Rs. {order.totalAmount || order.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
                <ShoppingBag className="h-12 w-12 text-slate-200 mb-4" />
                <h3 className="text-lg font-medium text-slate-900">No orders yet</h3>
                <p className="text-slate-500 mt-1 max-w-xs">When you place an order, it will appear here.</p>
                <button className="mt-6 text-gray-900 font-semibold hover:underline">Start Shopping</button>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions / Profile Summary */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <CreditCard className="text-gray-900" size={24} /> Payment & Billing
          </h2>
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center">
                <CreditCard size={20} className="text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Primary Method</p>
                <p className="text-xs text-slate-500">Not set yet</p>
              </div>
            </div>
            <button className="w-full rounded-xl border border-slate-200 py-2.5 text-sm font-medium transition hover:bg-slate-50">
              Manage Payment Methods
            </button>
          </div>

          <div className="rounded-2xl bg-slate-900 p-6 text-white shadow-xl">
            <h3 className="font-bold">Need Help?</h3>
            <p className="mt-1 text-sm text-slate-400">Our support team is available 24/7 to assist you with any issues.</p>
            <button
              onClick={() => navigate('/contact')}
              className="mt-4 w-full rounded-xl bg-gray-900 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
