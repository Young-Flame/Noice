import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, User, Phone, MapPin, Calendar, Eye, EyeOff, AlertCircle, CheckCircle2 } from "lucide-react";
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9005";

function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    age: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await axios.post(`${BASE_URL}/api/signup`, formData);
      const res = response.data;

      // Show Success Message
      setStatus({ type: "success", message: res.message || "Account created successfully!" });

      // Clear form
      setFormData({ name: "", phone: "", address: "", age: "", email: "", password: "" });

      // Redirect after 2 seconds
      setTimeout(() => navigate("/login"), 2000);

    } catch (err) {
      const message = err.response?.data?.message || "Registration failed. Please try again.";
      setStatus({ type: "error", message: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f1eb] flex items-center justify-center p-4 md:p-8">

      <div className="flex w-full max-w-5xl bg-white rounded-sm shadow-2xl overflow-hidden border border-[#d4c5b0]">

        {/* Left Side Visual (Dark Academia) */}
        <div className="hidden lg:block lg:w-1/2 relative bg-[#2c1810]">
          <img
            src="/ImagesOfShoes/jordan.jpg"
            alt="Signup Visual"
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#2c1810]/90 via-[#2c1810]/80 to-transparent backdrop-blur-[1px] flex flex-col items-center justify-center p-12 text-center">
            <div className="w-16 h-px bg-[#8b6f47] mb-6"></div>
            <h2 className="text-5xl font-serif font-bold text-[#f5f1eb] tracking-wide uppercase mb-4 leading-tight">
              Begin Your<br />Journey
            </h2>
            <p className="text-[#d4c5b0] text-lg font-light leading-relaxed max-w-sm">
              Join our distinguished community of connoisseurs and collectors.
            </p>
            <div className="w-16 h-px bg-[#8b6f47] mt-6"></div>
          </div>
        </div>

        {/* Right Side Form (Light Academia) */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 bg-[#faf8f5]">
          <div className="max-w-md mx-auto">
            {/* Header */}
            <div className="mb-8 pb-6 border-b border-[#d4c5b0]">
              <h2 className="text-4xl font-serif font-bold text-[#2c1810] mb-2 tracking-wide">
                Create Account
              </h2>
              <p className="text-sm text-[#6b5d4f] font-light">
                Enter your details to join our collection.
              </p>
            </div>

            {/* Status Messages */}
            {status.message && (
              <div className={`mb-6 p-4 rounded-sm flex items-center gap-3 text-sm border ${
                status.type === "success"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-red-50 text-red-700 border-red-200"
              }`}>
                {status.type === "success" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                <span className="font-light">{status.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-serif font-semibold uppercase tracking-[0.15em] text-[#2c1810] mb-2">
                    Full Name
                  </label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#a08968] group-focus-within:text-[#8b6f47] transition-colors" />
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-[#d4c5b0] rounded-sm pl-12 pr-4 py-3 text-sm text-[#2c1810] placeholder-[#a08968] focus:outline-none focus:ring-1 focus:ring-[#8b6f47] focus:border-[#8b6f47] transition-all font-light shadow-sm"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-serif font-semibold uppercase tracking-[0.15em] text-[#2c1810] mb-2">
                    Phone
                  </label>
                  <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#a08968] group-focus-within:text-[#8b6f47] transition-colors" />
                    <input
                      type="tel"
                      placeholder="+977 98XXXXXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-[#d4c5b0] rounded-sm pl-12 pr-4 py-3 text-sm text-[#2c1810] placeholder-[#a08968] focus:outline-none focus:ring-1 focus:ring-[#8b6f47] focus:border-[#8b6f47] transition-all font-light shadow-sm"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Address & Age */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-serif font-semibold uppercase tracking-[0.15em] text-[#2c1810] mb-2">
                    Address
                  </label>
                  <div className="relative group">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#a08968] group-focus-within:text-[#8b6f47] transition-colors" />
                    <input
                      type="text"
                      placeholder="City, Country"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-white border border-[#d4c5b0] rounded-sm pl-12 pr-4 py-3 text-sm text-[#2c1810] placeholder-[#a08968] focus:outline-none focus:ring-1 focus:ring-[#8b6f47] focus:border-[#8b6f47] transition-all font-light shadow-sm"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-serif font-semibold uppercase tracking-[0.15em] text-[#2c1810] mb-2">
                    Age
                  </label>
                  <div className="relative group">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#a08968] group-focus-within:text-[#8b6f47] transition-colors" />
                    <input
                      type="number"
                      placeholder="25"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className="w-full bg-white border border-[#d4c5b0] rounded-sm pl-12 pr-4 py-3 text-sm text-[#2c1810] placeholder-[#a08968] focus:outline-none focus:ring-1 focus:ring-[#8b6f47] focus:border-[#8b6f47] transition-all font-light shadow-sm"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-serif font-semibold uppercase tracking-[0.15em] text-[#2c1810] mb-2">
                  Email Address
                </label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#a08968] group-focus-within:text-[#8b6f47] transition-colors" />
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-[#d4c5b0] rounded-sm pl-12 pr-4 py-3 text-sm text-[#2c1810] placeholder-[#a08968] focus:outline-none focus:ring-1 focus:ring-[#8b6f47] focus:border-[#8b6f47] transition-all font-light shadow-sm"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-serif font-semibold uppercase tracking-[0.15em] text-[#2c1810] mb-2">
                  Password
                </label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#a08968] group-focus-within:text-[#8b6f47] transition-colors" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a secure password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full bg-white border border-[#d4c5b0] rounded-sm pl-12 pr-12 py-3 text-sm text-[#2c1810] placeholder-[#a08968] focus:outline-none focus:ring-1 focus:ring-[#8b6f47] focus:border-[#8b6f47] transition-all font-light shadow-sm"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a08968] hover:text-[#8b6f47] p-1 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full flex items-center justify-center py-4 rounded-sm font-serif font-semibold shadow-lg transition-all duration-300 uppercase tracking-widest text-sm mt-6
                  ${loading
                    ? "bg-[#a08968] cursor-not-allowed text-white"
                    : "bg-[#2c1810] text-white hover:bg-[#1a0f08] hover:shadow-xl active:scale-[0.98]"
                  }`}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating Account...
                  </>
                ) : (
                  "Create Account"
                )}
              </button>
            </form>

            {/* Footer Link */}
            <div className="text-center mt-10 pt-6 border-t border-[#d4c5b0]">
              <p className="text-sm text-[#6b5d4f] font-light">
                Already have an account?
                <Link 
                  to="/login" 
                  className="text-[#8b6f47] font-serif font-semibold ml-2 hover:text-[#2c1810] hover:underline transition-colors"
                >
                  Login Here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;