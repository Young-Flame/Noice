import React, { useState, useEffect } from 'react';
import { SquarePlus, ImageIcon, ArrowRight, Package, Users, ClipboardList, Settings, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9005";

export default function AdminDashboard() {
  const [stats, setStats] = useState([
    { label: 'Total Users', value: '0', icon: Users, color: 'text-gray-900', bg: 'bg-gray-100' },
    { label: 'Total Products', value: '0', icon: Package, color: 'text-gray-900', bg: 'bg-gray-100' },
    { label: 'Total Orders', value: '0', icon: ClipboardList, color: 'text-gray-900', bg: 'bg-gray-100' },
  ]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const formatLastUpdated = (date) => {
    return `Today at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })}`;
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");

        // Fetch stats from backend
        const response = await axios.get(`${BASE_URL}/api/admin/stats`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        const data = response.data;
        setStats([
          { label: 'Total Users', value: data.totalUsers || '0', icon: Users, color: 'text-gray-900', bg: 'bg-gray-100' },
          { label: 'Total Products', value: data.totalProducts || '0', icon: Package, color: 'text-gray-900', bg: 'bg-gray-100' },
          { label: 'Total Orders', value: data.totalOrders || '0', icon: ClipboardList, color: 'text-gray-900', bg: 'bg-gray-100' },
        ]);
        setLastUpdated(new Date());
      } catch (err) {
        console.error("Error fetching stats:", err);
        // Keep default values on error
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Admin Overview</h1>
        <div className="text-xs md:text-sm text-slate-500 font-medium bg-slate-100 px-3 py-1.5 rounded-full w-fit">
          Last updated: {formatLastUpdated(lastUpdated)}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-3 flex justify-center items-center py-10">
            <Loader2 className="animate-spin text-gray-900" size={48} />
          </div>
        ) : (
          stats.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.bg} ${stat.color} p-4 rounded-xl`}>
                {React.createElement(stat.icon, { size: 24 })}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Quick Actions */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Settings className="text-gray-900" /> Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to="/admin/add-product"
            className="group p-6 bg-gradient-to-br from-gray-800 to-gray-950 rounded-2xl text-white shadow-lg shadow-black/10 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                <SquarePlus size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">Add New Product</h3>
                <p className="text-gray-300 text-sm opacity-80">List a new item in the shop</p>
              </div>
            </div>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/admin/add-banner"
            className="group p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl text-white shadow-lg shadow-slate-200 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                <ImageIcon size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">Add New Banner</h3>
                <p className="text-slate-300 text-sm opacity-80">Update homepage promotions</p>
              </div>
            </div>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
