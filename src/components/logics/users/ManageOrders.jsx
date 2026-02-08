import React, { useState, useEffect } from 'react';
import { ClipboardList, Search, Loader2, AlertCircle, User, Package, Eye } from 'lucide-react';
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9005";

export default function ManageOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isInitialLoad, setIsInitialLoad] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    const fetchAllOrders = async (query = "") => {
        try {
            setLoading(true);
            const token = localStorage.getItem("token");
            const url = query
                ? `${BASE_URL}/api/admin/orders?search=${encodeURIComponent(query)}`
                : `${BASE_URL}/api/admin/orders`;

            const response = await axios.get(url, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOrders(response.data || []);
            setError(null);
        } catch (err) {
            console.error("Error fetching all orders:", err);
            setError("Failed to load orders. Please check your admin privileges.");
        } finally {
            setLoading(false);
            setIsInitialLoad(false);
        }
    };

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchAllOrders(searchTerm);
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    if (loading && isInitialLoad) {
        return (
            <div className="flex flex-col items-center justify-center h-96 gap-4">
                <Loader2 className="h-10 w-10 animate-spin text-gray-900" />
                <p className="text-slate-500 font-medium">Loading orders database...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <ClipboardList className="text-gray-900" size={28} />
                        Order Management
                    </h1>
                    <p className="text-slate-500 mt-1">Monitor and process customer transactions</p>
                </div>

                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search orders or users..."
                        className="pl-10 pr-4 py-2.5 w-full md:w-80 rounded-xl border border-slate-200 focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 outline-none transition-all bg-white text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-center gap-3 text-red-700">
                    <AlertCircle size={20} />
                    <p className="text-sm font-medium">{error}</p>
                </div>
            )}

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto scrollbar-hide">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Order ID</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Customer</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Total</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {orders.length > 0 ? orders.map((order) => (
                                <tr key={order._id} className="hover:bg-slate-50/30 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="font-mono text-sm text-slate-900">
                                            #{order._id.slice(-8).toUpperCase()}
                                        </div>
                                        <div className="text-[10px] text-slate-400 font-medium">
                                            {new Date(order.createdAt).toLocaleString()}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                                                <User size={16} />
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-slate-900">{order.userId?.name || "Guest User"}</div>
                                                <div className="text-[11px] text-slate-500">{order.userId?.email || "No email"}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                                                order.status === 'Cancelled' ? 'bg-red-50 text-red-700 border border-red-100' :
                                                    'bg-amber-50 text-amber-700 border border-amber-100'
                                            }`}>
                                            {order.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-bold text-slate-900">Rs. {order.totalAmount}</div>
                                        <div className="text-[10px] text-slate-400">{order.items?.length || 0} items</div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 text-slate-400 hover:text-gray-900 hover:bg-slate-100 rounded-lg transition-all">
                                            <Eye size={18} />
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-20 text-center">
                                        <div className="flex flex-col items-center justify-center text-slate-400">
                                            <Package size={48} className="mb-4 opacity-20" />
                                            <p className="font-medium">No orders found</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
