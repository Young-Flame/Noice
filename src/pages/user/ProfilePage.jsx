import React, { useState } from 'react';
import { useAppContext } from "../../context/useAppContext";
import { User, Mail, Phone, MapPin, Edit3, Check } from 'lucide-react';

export default function ProfilePage() {
  const { currentUser } = useAppContext();
  // Fallback if currentUser is null (e.g. before data load or if not strictly protected)
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: '',
    address: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    // Logic to update user profile would go here
    console.log("Saving profile:", formData);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-[#f5f1eb] py-8 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="mb-8 pb-6 border-b border-[#d4c5b0]">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-12 h-px bg-[#8b6f47]"></span>
                <span className="text-[#8b6f47] font-serif text-xs uppercase tracking-[0.3em] font-semibold">
                  Account
                </span>
              </div>
              <h1 className="text-4xl font-serif font-bold text-[#2c1810] tracking-wide">
                My Profile
              </h1>
            </div>
            <button
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className={`flex items-center gap-2 px-6 py-3 rounded-sm font-serif font-semibold shadow-lg transition-all duration-300 uppercase tracking-widest text-sm ${
                isEditing
                  ? "bg-emerald-700 hover:bg-emerald-800 text-white border border-emerald-700"
                  : "bg-[#8b6f47] hover:bg-[#a0866b] text-white border border-[#8b6f47]"
              }`}
            >
              {isEditing ? (
                <>
                  <Check size={16} />
                  Save
                </>
              ) : (
                <>
                  <Edit3 size={16} />
                  Edit
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-sm shadow-xl border border-[#d4c5b0] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#d4c5b0]">
            
            {/* Left Side - Profile Card */}
            <div className="flex flex-col items-center justify-center p-10 bg-gradient-to-br from-[#faf8f5] to-white">
              {/* Profile Avatar */}
              <div className="relative mb-6">
                <div className="w-32 h-32 bg-gradient-to-br from-[#8b6f47] to-[#a0866b] rounded-sm flex items-center justify-center text-white text-5xl font-serif font-bold shadow-lg border-4 border-white">
                  {currentUser?.name?.charAt(0).toUpperCase() || "U"}
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#2c1810] rounded-full flex items-center justify-center border-4 border-white shadow-md">
                  <User size={18} className="text-[#f5f1eb]" />
                </div>
              </div>

              {/* User Info */}
              <h3 className="text-2xl font-serif font-bold text-[#2c1810] mb-2 tracking-wide">
                {currentUser?.name || "User Name"}
              </h3>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#f5f1eb] border border-[#d4c5b0] rounded-full mb-6">
                <span className="text-xs font-serif font-semibold text-[#8b6f47] uppercase tracking-widest">
                  {currentUser?.role || "Customer"}
                </span>
              </div>

              {/* Member Since */}
              <div className="w-full max-w-xs pt-6 border-t border-[#d4c5b0]">
                <p className="text-center text-sm font-light text-[#6b5d4f]">
                  Member since
                </p>
                <p className="text-center text-lg font-serif font-semibold text-[#2c1810] mt-1">
                  January 2024
                </p>
              </div>
            </div>

            {/* Right Side - Details Form */}
            <div className="p-10 space-y-6 bg-[#faf8f5]">
              {/* Full Name */}
              <div>
                <label className="flex items-center gap-2 text-xs font-serif font-semibold uppercase tracking-[0.15em] text-[#2c1810] mb-3">
                  <User size={14} className="text-[#8b6f47]" />
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white border border-[#d4c5b0] rounded-sm px-4 py-3 text-sm text-[#2c1810] focus:outline-none focus:ring-1 focus:ring-[#8b6f47] focus:border-[#8b6f47] transition-all font-light shadow-sm"
                  />
                ) : (
                  <p className="p-3 bg-white rounded-sm border border-[#d4c5b0] text-[#2c1810] font-light shadow-sm">
                    {formData.name || "N/A"}
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label className="flex items-center gap-2 text-xs font-serif font-semibold uppercase tracking-[0.15em] text-[#2c1810] mb-3">
                  <Mail size={14} className="text-[#8b6f47]" />
                  Email Address
                </label>
                <p className="p-3 bg-white/50 rounded-sm border border-[#d4c5b0] text-[#6b5d4f] cursor-not-allowed font-light shadow-sm">
                  {formData.email || "N/A"}
                </p>
                {isEditing && (
                  <span className="text-xs text-[#a08968] font-light italic mt-2 block">
                    Email address cannot be modified
                  </span>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label className="flex items-center gap-2 text-xs font-serif font-semibold uppercase tracking-[0.15em] text-[#2c1810] mb-3">
                  <Phone size={14} className="text-[#8b6f47]" />
                  Phone Number
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    placeholder="(123) 456-7890"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white border border-[#d4c5b0] rounded-sm px-4 py-3 text-sm text-[#2c1810] placeholder-[#a08968] focus:outline-none focus:ring-1 focus:ring-[#8b6f47] focus:border-[#8b6f47] transition-all font-light shadow-sm"
                  />
                ) : (
                  <p className="p-3 bg-white rounded-sm border border-[#d4c5b0] text-[#2c1810] font-light shadow-sm">
                    {formData.phone || "Not provided"}
                  </p>
                )}
              </div>

              {/* Address */}
              <div>
                <label className="flex items-center gap-2 text-xs font-serif font-semibold uppercase tracking-[0.15em] text-[#2c1810] mb-3">
                  <MapPin size={14} className="text-[#8b6f47]" />
                  Address
                </label>
                {isEditing ? (
                  <textarea
                    name="address"
                    rows="3"
                    placeholder="123 Main St, City, Country"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full bg-white border border-[#d4c5b0] rounded-sm px-4 py-3 text-sm text-[#2c1810] placeholder-[#a08968] focus:outline-none focus:ring-1 focus:ring-[#8b6f47] focus:border-[#8b6f47] transition-all font-light resize-none shadow-sm"
                  />
                ) : (
                  <p className="p-3 bg-white rounded-sm border border-[#d4c5b0] text-[#2c1810] font-light min-h-[5rem] shadow-sm">
                    {formData.address || "Not provided"}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info Card */}
        <div className="mt-6 bg-white rounded-sm shadow-lg border border-[#d4c5b0] p-6">
          <h3 className="text-lg font-serif font-semibold text-[#2c1810] mb-4 pb-3 border-b border-[#d4c5b0]">
            Account Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-[#faf8f5] rounded-sm border border-[#d4c5b0]">
              <p className="text-xs font-serif font-semibold uppercase tracking-wider text-[#8b6f47] mb-1">
                Total Orders
              </p>
              <p className="text-2xl font-serif font-bold text-[#2c1810]">0</p>
            </div>
            <div className="text-center p-4 bg-[#faf8f5] rounded-sm border border-[#d4c5b0]">
              <p className="text-xs font-serif font-semibold uppercase tracking-wider text-[#8b6f47] mb-1">
                Wishlist Items
              </p>
              <p className="text-2xl font-serif font-bold text-[#2c1810]">0</p>
            </div>
            <div className="text-center p-4 bg-[#faf8f5] rounded-sm border border-[#d4c5b0]">
              <p className="text-xs font-serif font-semibold uppercase tracking-wider text-[#8b6f47] mb-1">
                Saved Addresses
              </p>
              <p className="text-2xl font-serif font-bold text-[#2c1810]">1</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}