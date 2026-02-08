import React, { useState } from "react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import axios from 'axios';
import { useAppContext } from "../../context/useAppContext";

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9005";

function LoginPage() {
  // State Management
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAppContext();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(`${BASE_URL}/api/login`, formData);
      const res = response.data;

      if (!res.user || !res.token) {
        throw new Error("Invalid response from server");
      }

      // Map user data from response
      const userData = {
        id: res.user.id,
        name: res.user.name,
        email: res.user.email,
        role: res.user.role,
      };

      // Update Global State via context
      login(userData, res.token);

      // Role-based redirection
      if (userData.role === "admin" || userData.role === "seller") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error("Login error:", err);
      // Construct a detailed error message for debugging
      let errorMessage = "Login failed.";
      if (err.response) {
        // Server responded with a status code outside the 2xx range
        errorMessage = `Authentication failed. Please check your credentials.`;
      } else if (err.request) {
        // Request was made but no response was received
        errorMessage = "Network Error: Unable to connect to server.";
      } else {
        // Something happened in setting up the request that triggered an Error
        errorMessage = `Error: ${err.message}`;
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f1eb] flex items-center justify-center p-4 md:p-8">
      {/* Main Card Container */}
      <div className="flex w-full max-w-5xl bg-white rounded-sm shadow-2xl overflow-hidden border border-[#d4c5b0]">

        {/* Left Side - Visual (Hidden on Mobile) */}
        <div className="hidden md:block md:w-1/2 relative bg-[#2c1810]">
          <img
            src="/ImagesOfShoes/jordan.jpg"
            alt="Login Visual"
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          {/* Brand Overlay with Dark Academia Touch */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#2c1810]/90 via-[#2c1810]/80 to-transparent backdrop-blur-[1px] flex flex-col items-center justify-center p-12 text-center">
            <div className="w-16 h-px bg-[#8b6f47] mb-6"></div>
            <h2 className="text-5xl font-serif font-bold text-[#f5f1eb] tracking-wide uppercase mb-4 leading-tight">
              Step Into<br />Distinction
            </h2>
            <p className="text-[#d4c5b0] text-lg font-light leading-relaxed max-w-sm">
              Where timeless elegance meets contemporary refinement.
            </p>
            <div className="w-16 h-px bg-[#8b6f47] mt-6"></div>
          </div>
        </div>

        {/* Right Side - Form (Light Academia) */}
        <div className="w-full md:w-1/2 p-8 sm:p-12 bg-[#faf8f5]">
          <div className="max-w-md mx-auto">
            {/* Header */}
            <div className="mb-8 pb-6 border-b border-[#d4c5b0]">
              <h2 className="text-4xl font-serif font-bold text-[#2c1810] mb-2 tracking-wide">
                Welcome Back
              </h2>
              <p className="text-sm text-[#6b5d4f] font-light">
                Please enter your credentials to continue.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email Input */}
              <div>
                <label className="block text-xs font-serif font-semibold uppercase tracking-[0.15em] text-[#2c1810] mb-3">
                  Email Address
                </label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#a08968] group-focus-within:text-[#8b6f47] transition-colors" />
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-[#d4c5b0] rounded-sm pl-12 pr-4 py-3.5 text-sm text-[#2c1810] placeholder-[#a08968] focus:outline-none focus:ring-1 focus:ring-[#8b6f47] focus:border-[#8b6f47] transition-all font-light shadow-sm"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-xs font-serif font-semibold uppercase tracking-[0.15em] text-[#2c1810]">
                    Password
                  </label>
                  <button 
                    type="button" 
                    className="text-xs text-[#8b6f47] hover:text-[#2c1810] font-light hover:underline transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#a08968] group-focus-within:text-[#8b6f47] transition-colors" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full bg-white border border-[#d4c5b0] rounded-sm pl-12 pr-12 py-3.5 text-sm text-[#2c1810] placeholder-[#a08968] focus:outline-none focus:ring-1 focus:ring-[#8b6f47] focus:border-[#8b6f47] transition-all font-light shadow-sm"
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

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 text-red-700 text-xs p-4 rounded-sm border border-red-200 font-light">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full flex items-center justify-center py-4 rounded-sm font-serif font-semibold shadow-lg transition-all duration-300 uppercase tracking-widest text-sm mt-8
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
                    Authenticating...
                  </>
                ) : (
                  "Login"
                )}
              </button>
            </form>

            {/* Footer Link */}
            <div className="text-center mt-10 pt-6 border-t border-[#d4c5b0]">
              <p className="text-sm text-[#6b5d4f] font-light">
                Don't have an account?
                <Link 
                  to="/signup" 
                  className="text-[#8b6f47] font-serif font-semibold ml-2 hover:text-[#2c1810] hover:underline transition-colors"
                >
                  Create Account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;