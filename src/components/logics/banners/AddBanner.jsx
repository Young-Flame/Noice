import React, { useState } from 'react';
import { ImageIcon, ExternalLink, Plus, ArrowLeft, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9005";

export default function AddBanner() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: "", message: "" });

    const [formData, setFormData] = useState({
        title: '',
        link: '',
        active: true
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: "", message: "" });

        try {
            if (!imageFile) {
                setStatus({ type: "error", message: "Please select an image file." });
                setLoading(false);
                return;
            }

            const token = localStorage.getItem("token");
            const data = new FormData();
            data.append('title', formData.title);
            data.append('link', formData.link);
            data.append('isActive', formData.active);
            data.append('image', imageFile);

            await axios.post(`${BASE_URL}/api/banners`, data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });

            setStatus({ type: "success", message: "Banner added successfully!" });
            setTimeout(() => navigate('/admin'), 2000);
        } catch (err) {
            console.error("Error adding banner:", err);
            setStatus({
                type: "error",
                message: err.response?.data?.message || "Failed to add banner. Please try again."
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-600 hover:text-gray-900 transition-colors font-medium"
                >
                    <ArrowLeft size={20} /> Back
                </button>
                <h1 className="text-2xl font-bold text-slate-900">Add New Banner</h1>
            </div>

            {status.message && (
                <div className={`p-4 rounded-xl flex items-center gap-3 text-sm border ${status.type === "success"
                    ? "bg-green-50 text-green-700 border-green-100"
                    : "bg-red-50 text-red-700 border-red-100"
                    }`}>
                    {status.type === "success" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                    {status.message}
                </div>
            )}

            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-8 space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Banner Title</label>
                        <input
                            required
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g. Summer Sale 2024"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 outline-none transition-all"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Banner Image</label>
                        <div className="relative">
                            <input
                                required
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file) {
                                        setImageFile(file);
                                        setImagePreview(URL.createObjectURL(file));
                                    }
                                }}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all bg-white"
                            />
                        </div>
                        {imagePreview && (
                            <div className="mt-4 rounded-xl overflow-hidden border border-slate-200 aspect-[16/6] bg-slate-100">
                                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Action Link (Optional)</label>
                        <div className="relative">
                            <ExternalLink className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input
                                type="text"
                                name="link"
                                value={formData.link}
                                onChange={handleChange}
                                placeholder="e.g. /products/sale"
                                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="active"
                            name="active"
                            checked={formData.active}
                            onChange={handleChange}
                            className="w-5 h-5 rounded border-slate-300 text-gray-900 focus:ring-gray-900"
                        />
                        <label htmlFor="active" className="text-sm font-semibold text-slate-700">Set as active banner</label>
                    </div>

                    <div className="mt-8 p-4 bg-slate-50 rounded-xl border border-slate-100 italic text-slate-500 text-xs">
                        <p><strong>Preview Tip:</strong> Use high-resolution landscape images (16:9 ratio) for the best look on the homepage.</p>
                    </div>
                </div>

                <div className="bg-slate-50 p-8 border-t border-slate-100 flex justify-end gap-4">
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="px-6 py-3 rounded-xl border border-slate-200 font-bold hover:bg-white transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center gap-2 px-8 py-3 rounded-xl bg-gray-900 text-white font-bold hover:bg-gray-800 transition-all shadow-lg active:scale-95 disabled:bg-slate-400"
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <Plus size={20} />}
                        {loading ? "Adding Banner..." : "Add Banner"}
                    </button>
                </div>
            </form>
        </div>
    );
}
