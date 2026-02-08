import React, { useState, useEffect } from 'react';
import { Package, Search, Loader2, AlertCircle, ChevronRight, Clock } from 'lucide-react';
import axios from 'axios';
import { useAppContext } from '../../../context/useAppContext.js';

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9005";

export default function OrderHistory() {
    const { currentUser } = useAppContext();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            if (!currentUser?.id) return;
            try {
                setLoading(true);
                const token = localStorage.getItem("token");
                const response = await axios.get(`${BASE_URL}/api/orders/user/${currentUser.id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setOrders(response.data || []);
                setError(null);
            } catch (err) {
                console.error("Error fetching user orders:", err);
                setError("Failed to load your order history. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [currentUser]);

    const filteredOrders = orders.filter(order =>
        order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-96 gap-4">
                <Loader2 className="h-10 w-10 animate-spin text-gray-900" />
                <p className="text-slate-500 font-medium">Loading your orders...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <Package className="text-gray-900" size={28} />
                        My Order History
                    </h1>
                    <p className="text-slate-500 mt-1">Track and manage your recent purchases</p>
                </div>

                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by Order ID..."
                        className="pl-10 pr-4 py-2.5 w-full md:w-64 rounded-xl border border-slate-200 focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 outline-none transition-all bg-white text-sm"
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
                {filteredOrders.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/50 border-b border-slate-100">
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Order ID</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Date</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredOrders.map((order) => (
                                    <tr key={order._id} className="hover:bg-slate-50/30 transition-colors group cursor-pointer">
                                        <td className="px-6 py-4 font-mono text-sm text-slate-900">
                                            #{order._id.slice(-8).toUpperCase()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <Clock size={14} className="text-slate-400" />
                                                {new Date(order.createdAt).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                                                    order.status === 'Cancelled' ? 'bg-red-50 text-red-700 border border-red-100' :
                                                        'bg-amber-50 text-amber-700 border border-amber-100'
                                                }`}>
                                                {order.status.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 font-bold text-slate-900">
                                                Rs. {order.totalAmount}
                                                <ChevronRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="py-20 flex flex-col items-center justify-center text-slate-400">
                        <Package size={48} className="mb-4 opacity-20" />
                        <p className="font-medium text-lg text-slate-900">No orders found</p>
                        <p className="text-sm">You haven't placed any orders matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
