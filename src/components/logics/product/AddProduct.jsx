import React, { useState } from 'react';
import { Package, Trash2, Plus, ArrowLeft, Loader2, CheckCircle2, AlertCircle, Upload, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9005";

export default function AddProduct() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: "", message: "" });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        brand: '',
        gender: '',
        price: '',
        description: '',
        category: '',
        stock: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Check if file is an image
            if (!file.type.startsWith('image/')) {
                setStatus({ type: "error", message: "Please select a valid image file" });
                return;
            }

            // Check file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                setStatus({ type: "error", message: "Image size should be less than 5MB" });
                return;
            }

            setImageFile(file);

            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);

            setStatus({ type: "", message: "" });
        }
    };

    const removeImage = () => {
        setImageFile(null);
        setImagePreview(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!imageFile) {
            setStatus({ type: "error", message: "Please upload a product image" });
            return;
        }

        setLoading(true);
        setStatus({ type: "", message: "" });

        try {
            const token = localStorage.getItem("token");

            // Create FormData to send file and other data
            const data = new FormData();
            data.append('title', formData.title);
            data.append('brand', formData.brand);
            if (formData.category === 'Fashion' || formData.category === 'Footwear') {
                data.append('gender', formData.gender);
            }
            data.append('price', formData.price);
            data.append('description', formData.description);
            data.append('category', formData.category);

            // Format stock as array for backend
            // Note: size must be a Number per the backend model (sizeStockSchema)
            const stockArray = [{ size: 0, quantity: parseInt(formData.stock) || 0 }];
            data.append('stock', JSON.stringify(stockArray));

            data.append('image', imageFile);

            await axios.post(`${BASE_URL}/api/products`, data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });

            setStatus({ type: "success", message: "Product added successfully!" });
            setTimeout(() => navigate('/admin/products'), 2000);
        } catch (err) {
            console.error("❌ Error adding product:", err);
            const errorMessage = err.response?.data?.error || err.response?.data?.message || err.message || "Unknown error occurred";
            const errorStatus = err.response?.status ? ` (Status: ${err.response.status})` : "";

            setStatus({
                type: "error",
                message: `Failed to add product: ${errorMessage}${errorStatus}`
            });

            if (err.response) {
                console.error("Detailed Backend Error:", err.response.data);
            }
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
                <h1 className="text-2xl font-bold text-slate-900">Add New Product</h1>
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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700">Product Title</label>
                            <input
                                required
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g. Jordan 1 Retro"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 outline-none transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700">Brand</label>
                            <input
                                required
                                type="text"
                                name="brand"
                                value={formData.brand}
                                onChange={handleChange}
                                placeholder="e.g. Nike, Adidas, Apple"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 outline-none transition-all"
                            />
                        </div>

                        {(formData.category === 'Fashion' || formData.category === 'Footwear') && (
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700">Gender</label>
                                <select
                                    required
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 outline-none transition-all appearance-none bg-white"
                                >
                                    <option value="">Select Gender</option>
                                    <option value="Men">Men</option>
                                    <option value="Women">Women</option>
                                    <option value="Unisex">Unisex</option>
                                </select>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700">Category</label>
                            <select
                                required
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 outline-none transition-all appearance-none bg-white"
                            >
                                <option value="">Select Category</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Fashion">Fashion & Apparel</option>
                                <option value="Footwear">Footwear</option>
                                <option value="Home & Kitchen">Home & Kitchen</option>
                                <option value="Beauty & Health">Beauty & Health</option>
                                <option value="Sports & Fitness">Sports & Fitness</option>
                                <option value="Books & Stationery">Books & Stationery</option>
                                <option value="Toys & Games">Toys & Games</option>
                                <option value="Accessories">Accessories</option>
                                <option value="Automotive">Automotive</option>
                                <option value="Baby Products">Baby Products</option>
                                <option value="Groceries">Groceries</option>
                                <option value="Furniture">Furniture</option>
                                <option value="Jewelry">Jewelry</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700">Price (Rs.)</label>
                            <input
                                required
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="0.00"
                                step="0.01"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 outline-none transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700">Stock Quantity</label>
                            <input
                                required
                                type="number"
                                name="stock"
                                value={formData.stock}
                                onChange={handleChange}
                                placeholder="e.g. 50"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 outline-none transition-all"
                            />
                        </div>
                    </div>

                    {/* Image Upload Section */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Product Image</label>

                        {!imagePreview ? (
                            <div className="relative">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="hidden"
                                    id="image-upload"
                                />
                                <label
                                    htmlFor="image-upload"
                                    className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-slate-300 rounded-xl hover:border-gray-900 transition-all cursor-pointer bg-slate-50 hover:bg-slate-100"
                                >
                                    <Upload className="text-slate-400 mb-3" size={48} />
                                    <p className="text-slate-600 font-semibold mb-1">Click to upload product image</p>
                                    <p className="text-slate-400 text-sm">PNG, JPG, or WEBP (max 5MB)</p>
                                </label>
                            </div>
                        ) : (
                            <div className="relative">
                                <img
                                    src={imagePreview}
                                    alt="Product preview"
                                    className="w-full h-64 object-contain rounded-xl border border-slate-200 bg-slate-50"
                                />
                                <button
                                    type="button"
                                    onClick={removeImage}
                                    className="absolute top-3 right-3 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all shadow-lg"
                                >
                                    <X size={18} />
                                </button>
                                <div className="mt-2 text-sm text-slate-600">
                                    <span className="font-semibold">{imageFile.name}</span> ({(imageFile.size / 1024).toFixed(2)} KB)
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Description</label>
                        <textarea
                            required
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            placeholder="Describe your product in detail..."
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 outline-none transition-all resize-none"
                        ></textarea>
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
                        {loading ? "Adding Product..." : "Add Product"}
                    </button>
                </div>
            </form>
        </div>
    );
}
