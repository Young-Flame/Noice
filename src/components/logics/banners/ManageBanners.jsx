import React, { useState, useEffect } from 'react';
import { ImageIcon, Trash2, Power, PowerOff, Loader2, AlertCircle, Plus, ArrowLeft, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9005";

export default function ManageBanners() {
    const navigate = useNavigate();
    const [banners, setBanners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isInitialLoad, setIsInitialLoad] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [actionLoading, setActionLoading] = useState(null);

    const fetchBanners = async (query = "") => {
        try {
            setLoading(true);
            const token = localStorage.getItem("token");
            const url = query
                ? `${BASE_URL}/api/banners?all=true&search=${encodeURIComponent(query)}`
                : `${BASE_URL}/api/banners?all=true`;
            const response = await axios.get(url, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setBanners(response.data);
            setError(null);
        } catch (err) {
            console.error("Error fetching banners:", err);
            setError("Failed to load banners. Please make sure you have admin permissions.");
        } finally {
            setLoading(false);
            setIsInitialLoad(false);
        }
    };

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchBanners(searchTerm);
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    const toggleStatus = async (banner) => {
        try {
            setActionLoading(banner._id);
            const token = localStorage.getItem("token");
            const newStatus = !banner.isActive;

            const response = await axios.put(`${BASE_URL}/api/banners/${banner._id}`,
                { isActive: newStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setBanners(banners.map(b => b._id === banner._id ? response.data : b));
        } catch (err) {
            alert(err.response?.data?.message || "Failed to update banner status");
        } finally {
            setActionLoading(null);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this banner?")) return;

        try {
            setActionLoading(id);
            const token = localStorage.getItem("token");
            await axios.delete(`${BASE_URL}/api/banners/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setBanners(banners.filter(b => b._id !== id));
        } catch (err) {
            alert(err.response?.data?.message || "Failed to delete banner");
        } finally {
            setActionLoading(null);
        }
    };

    if (loading && isInitialLoad) {
        return (
            <div className="flex flex-col items-center justify-center h-96 gap-4">
                <Loader2 className="h-10 w-10 animate-spin text-gray-900" />
                <p className="text-slate-500 font-medium">Loading banners...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <ImageIcon className="text-gray-900" size={28} />
                        Banner Management
                    </h1>
                    <p className="text-slate-500 mt-1">Control your homepage promotions and advertisements.</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 flex-1 md:flex-none">
                    <form onSubmit={(e) => e.preventDefault()} className="relative flex-1">
                        <button type="submit" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-gray-900 transition-colors">
                            <Search size={18} />
                        </button>
                        <input
                            type="text"
                            placeholder="Search banners..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 w-full md:w-64 rounded-xl border border-slate-200 focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 outline-none transition-all"
                        />
                    </form>
                    <button
                        onClick={() => navigate('/admin/add-banner')}
                        className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg active:scale-95 whitespace-nowrap"
                    >
                        <Plus size={20} /> Add New Banner
                    </button>
                </div>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-center gap-3 text-red-700">
                    <AlertCircle size={20} />
                    <p className="text-sm font-medium">{error}</p>
                </div>
            )}

            <div className="flex items-center justify-between px-2">
                <div className="text-sm font-medium text-slate-500">
                    {searchTerm
                        ? `Found ${banners.length} matching banner${banners.length === 1 ? '' : 's'}`
                        : `Total: ${banners.length} Banners`}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
                {banners.length > 0 ? banners.map((banner) => (
                    <div key={banner._id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col group">
                        <div className="relative aspect-[16/6] bg-slate-100 overflow-hidden">
                            <img
                                src={banner.image?.url}
                                alt={banner.title}
                                className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${!banner.isActive ? 'grayscale opacity-60' : ''}`}
                            />
                            {!banner.isActive && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
                                    <span className="px-3 py-1 bg-white/90 rounded-full text-xs font-bold text-slate-900 shadow-xl">INACTIVE</span>
                                </div>
                            )}
                        </div>

                        <div className="p-6 flex-1 flex flex-col">
                            <div className="flex items-start justify-between gap-4 mb-4">
                                <h3 className="font-bold text-slate-900 leading-tight">{banner.title}</h3>
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={() => toggleStatus(banner)}
                                        disabled={actionLoading === banner._id}
                                        className={`p-2 rounded-lg transition-all ${banner.isActive
                                            ? 'text-emerald-600 hover:bg-emerald-50'
                                            : 'text-slate-400 hover:bg-slate-50'
                                            }`}
                                        title={banner.isActive ? "Deactivate banner" : "Activate banner"}
                                    >
                                        {actionLoading === banner._id ? <Loader2 size={18} className="animate-spin" /> : banner.isActive ? <Power size={18} /> : <PowerOff size={18} />}
                                    </button>
                                    <button
                                        onClick={() => handleDelete(banner._id)}
                                        disabled={actionLoading === banner._id}
                                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                        title="Delete banner"
                                    >
                                        {actionLoading === banner._id ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                                    </button>
                                </div>
                            </div>

                            <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between text-xs text-slate-500">
                                <span>Added {new Date(banner.createdAt).toLocaleDateString()}</span>
                                <span className={`font-bold ${banner.isActive ? 'text-emerald-600' : 'text-slate-400'}`}>
                                    {banner.isActive ? 'ACTIVE' : 'HIDDEN'}
                                </span>
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="col-span-2 py-20 bg-white rounded-2xl border border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
                        <ImageIcon size={48} className="mb-4 opacity-20" />
                        <p className="font-medium text-center">
                            {searchTerm
                                ? `No banners found matching "${searchTerm}"`
                                : "No banners found."}
                        </p>
                        {!searchTerm && (
                            <button onClick={() => navigate('/admin/add-banner')} className="mt-4 text-gray-900 font-bold hover:underline">
                                Add your first banner
                            </button>
                        )}
                    </div>
                )}
            </div>

            {!searchTerm && (
                <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl text-amber-800 text-xs flex gap-3">
                    <AlertCircle size={16} className="shrink-0 mt-0.5" />
                    <p><strong>Note:</strong> Active banners are shown on the homepage slider in order of creation (newest first). It is recommended to keep no more than 5 banners active at a time for optimal performance.</p>
                </div>
            )}
        </div>
    );
}
