import React, { useState, useEffect } from 'react';
import { Users, Trash2, Mail, Shield, Search, Loader2, AlertCircle, Phone, MapPin } from 'lucide-react';
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9005";

export default function ManageUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isInitialLoad, setIsInitialLoad] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [deleteLoading, setDeleteLoading] = useState(null);

    const fetchUsers = async (query = "") => {
        try {
            setLoading(true);
            const token = localStorage.getItem("token");
            const url = query
                ? `${BASE_URL}/api/users?search=${encodeURIComponent(query)}`
                : `${BASE_URL}/api/users`;
            const response = await axios.get(url, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsers(response.data);
            setError(null);
        } catch (err) {
            console.error("Error fetching users:", err);
            setError("Failed to load users. Please make sure you have admin permissions.");
        } finally {
            setLoading(false);
            setIsInitialLoad(false);
        }
    };

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchUsers(searchTerm);
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user? This action cannot be undone.")) return;

        try {
            setDeleteLoading(id);
            const token = localStorage.getItem("token");
            await axios.delete(`${BASE_URL}/api/users/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsers(users.filter(u => u._id !== id));
        } catch (err) {
            alert(err.response?.data?.message || "Failed to delete user");
        } finally {
            setDeleteLoading(null);
        }
    };

    if (loading && isInitialLoad) {
        return (
            <div className="flex flex-col items-center justify-center h-96 gap-4">
                <Loader2 className="h-10 w-10 animate-spin text-gray-900" />
                <p className="text-slate-500 font-medium">Loading user database...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <Users className="text-gray-900" size={28} />
                        User Management
                    </h1>
                    <p className="text-slate-500 mt-1">View and manage all registered accounts across SoleCrafts.</p>
                </div>

                <form onSubmit={(e) => e.preventDefault()} className="relative">
                    <button type="submit" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-gray-900 transition-colors">
                        <Search size={18} />
                    </button>
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2.5 w-full md:w-80 rounded-xl border border-slate-200 focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 outline-none transition-all bg-white"
                    />
                </form>
            </div>

            <div className="flex items-center justify-between px-2">
                <div className="text-sm font-medium text-slate-500">
                    {searchTerm
                        ? `Found ${users.length} matching account${users.length === 1 ? '' : 's'}`
                        : `Total: ${users.length} Users`}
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
                    <table className="w-full text-left min-w-[600px]">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">User</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Contact</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Role</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Address</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {users.length > 0 ? users.map((user) => (
                                <tr key={user._id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-full bg-gray-100 text-gray-700 flex items-center justify-center font-bold text-sm">
                                                {user.name?.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-slate-900">{user.name}</p>
                                                <p className="text-xs text-slate-500">Joined {new Date(user.createdAt).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <Mail size={14} className="text-slate-400" />
                                                {user.email}
                                            </div>
                                            {user.phone && (
                                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                                    <Phone size={14} className="text-slate-400" />
                                                    {user.phone}
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${user.role === 'admin'
                                            ? 'bg-purple-50 text-purple-700 border border-purple-100'
                                            : 'bg-blue-50 text-blue-700 border border-blue-100'
                                            }`}>
                                            <Shield size={12} />
                                            {user.role?.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-sm text-slate-600 max-w-[150px] truncate">
                                            <MapPin size={14} className="text-slate-400 flex-shrink-0" />
                                            {user.address || 'Not set'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => handleDelete(user._id)}
                                            disabled={deleteLoading === user._id || user.role === 'admin'}
                                            className="p-2 text-slate-400 hover:text-red-600 transition-colors disabled:opacity-30 disabled:hover:text-slate-400"
                                            title={user.role === 'admin' ? "Cannot delete admin users" : "Delete user"}
                                        >
                                            {deleteLoading === user._id ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-slate-500">
                                        <div className="flex flex-col items-center gap-2">
                                            <Users size={32} className="opacity-20" />
                                            <p className="font-medium">
                                                {searchTerm
                                                    ? `No users found matching "${searchTerm}"`
                                                    : "No users in database."}
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl">
                <p className="text-xs text-gray-700 font-medium flex items-center gap-2">
                    <Shield size={14} /> SECURITY NOTE: As an admin, you can see all user profile data but passwords are always encrypted and hidden.
                </p>
            </div>
        </div>
    );
}
