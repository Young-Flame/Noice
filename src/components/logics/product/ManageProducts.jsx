import React, { useState, useEffect } from 'react';
import { ShoppingBag, Trash2, Search, Plus, Loader2, AlertCircle, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9005";

export default function ManageProducts() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isInitialLoad, setIsInitialLoad] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [deleteLoading, setDeleteLoading] = useState(null);

    const fetchProducts = async (query = "") => {
        try {
            setLoading(true);
            const url = query
                ? `${BASE_URL}/api/products?search=${encodeURIComponent(query)}`
                : `${BASE_URL}/api/products`;
            const response = await axios.get(url);
            setProducts(response.data);
            setError(null);
        } catch (err) {
            console.error("Error fetching products:", err);
            setError("Failed to load products. Please check your connection.");
        } finally {
            setLoading(false);
            setIsInitialLoad(false);
        }
    };

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchProducts(searchTerm);
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) return;

        try {
            setDeleteLoading(id);
            const token = localStorage.getItem("token");
            await axios.delete(`${BASE_URL}/api/products/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProducts(products.filter(p => (p.id || p._id) !== id));
        } catch (err) {
            alert(err.response?.data?.message || "Failed to delete product");
        } finally {
            setDeleteLoading(null);
        }
    };

    if (loading && isInitialLoad) {
        return (
            <div className="flex flex-col items-center justify-center h-96 gap-4">
                <Loader2 className="h-10 w-10 animate-spin text-gray-900" />
                <p className="text-slate-500 font-medium">Loading products...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <ShoppingBag className="text-gray-900" size={28} />
                        Product Management
                    </h1>
                    <p className="text-slate-500 mt-1">View, track, and manage your inventory</p>
                </div>

                <button
                    onClick={() => navigate('/admin/add-product')}
                    className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg active:scale-95"
                >
                    <Plus size={20} /> Add New Product
                </button>
            </div>

            {/* Actions Bar */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-4">
                <form onSubmit={(e) => e.preventDefault()} className="relative flex-1">
                    <button type="submit" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-gray-900 transition-colors">
                        <Search size={18} />
                    </button>
                    <input
                        type="text"
                        placeholder="Search by title or brand..."
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </form>
                <div className="flex items-center gap-2 text-sm text-slate-500 px-2 font-medium">
                    {searchTerm
                        ? `Found ${products.length} result${products.length === 1 ? '' : 's'}`
                        : `Total: ${products.length} Products`}
                </div>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-center gap-3 text-red-700">
                    <AlertCircle size={20} />
                    <p className="text-sm font-medium">{error}</p>
                </div>
            )}

            {/* Table View */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto scrollbar-hide">
                    <table className="w-full text-left border-collapse min-w-[700px]">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Product Info</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Category</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Price</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {products.length > 0 ? products.map((p) => (
                                <tr key={p._id || p.id} className="hover:bg-slate-50/30 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-slate-50 rounded-lg overflow-hidden border border-slate-100 flex items-center justify-center shrink-0">
                                                <img
                                                    src={p.image?.url || p.image}
                                                    alt={p.title}
                                                    className="w-full h-full object-contain p-1"
                                                />
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-900 line-clamp-1">{p.title}</div>
                                                <div className="text-xs text-slate-500">{p.brand} • {p.gender}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-[10px] font-bold uppercase">
                                            {typeof p.category === 'object' ? p.category.name : p.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-slate-900">Rs. {p.price}</div>
                                        {p.discount > 0 && <div className="text-[10px] text-emerald-600 font-bold">-{p.discount}% OFF</div>}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => handleDelete(p._id || p.id)}
                                            disabled={deleteLoading === (p._id || p.id)}
                                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                            title="Delete product"
                                        >
                                            {deleteLoading === (p._id || p.id) ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="4" className="px-6 py-20 text-center">
                                        <div className="flex flex-col items-center justify-center text-slate-400">
                                            <Package size={48} className="mb-4 opacity-20" />
                                            <p className="font-medium">
                                                {searchTerm
                                                    ? `No products found matching "${searchTerm}"`
                                                    : "No products available at the moment."}
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {!searchTerm && (
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl text-slate-500 text-xs">
                    <AlertCircle size={16} />
                    <p><strong>Pro Tip:</strong> Click "Add New Product" to expand your catalog. Deleted products cannot be recovered.</p>
                </div>
            )}
        </div>
    );
}
