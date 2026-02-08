import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/useAppContext.js";
import {
  LayoutGrid,
  UserCircle,
  Package,
  Heart,
  LogOut,
  ChevronRight,
  ShieldCheck
} from "lucide-react";

export default function UserSidebar() {
  const { setIsAuthenticated, setCurrentUser, currentUser } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsAuthenticated(false);
    setCurrentUser(null);
    navigate("/login");
  };

  const menuItems = [
    { name: "Dashboard", path: "/user", icon: <LayoutGrid size={20} />, end: true },
    { name: "Profile", path: "/user/profile", icon: <UserCircle size={20} />, end: false },
    { name: "Orders", path: "/user/orders", icon: <Package size={20} />, end: false },
    { name: "Wishlist", path: "/user/wishlist", icon: <Heart size={20} />, end: false },
  ];

  return (
    <aside className="w-72 bg-[#faf8f5] border-r border-[#d4c5b0] h-screen flex flex-col shadow-lg">
      {/* Profile Summary Section */}
      <div className="p-8 border-b border-[#d4c5b0] flex flex-col items-center bg-white">
        <div className="w-24 h-24 bg-[#2c1810] rounded-sm flex items-center justify-center mb-4 text-[#f5f1eb] shadow-md border border-[#3d342c]">
          {currentUser?.name ? (
            <span className="text-3xl font-serif font-bold">
              {currentUser.name.charAt(0).toUpperCase()}
            </span>
          ) : (
            <UserCircle size={48} strokeWidth={1.5} />
          )}
        </div>
        <h2 className="text-xl font-serif font-bold text-[#2c1810] leading-tight text-center">
          {currentUser?.name || "User Panel"}
        </h2>
        <span className="text-xs font-serif text-[#8b6f47] uppercase tracking-[0.2em] mt-2">
          Member Account
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-8 px-6 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center justify-between py-3.5 px-5 rounded-sm transition-all duration-300 group border ${
                isActive
                  ? "bg-[#2c1810] text-white border-[#2c1810] shadow-md"
                  : "text-[#6b5d4f] bg-white border-[#d4c5b0] hover:bg-[#f5f1eb] hover:text-[#2c1810] hover:border-[#8b6f47]"
              }`
            }
          >
            <div className="flex items-center gap-4">
              <span className="transition-colors duration-300">
                {item.icon}
              </span>
              <span className="text-sm font-serif font-semibold tracking-wide">{item.name}</span>
            </div>
            <ChevronRight
              size={16}
              className="transition-all duration-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
            />
          </NavLink>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="p-6 mt-auto border-t border-[#d4c5b0] bg-white">
        <div className="bg-[#faf8f5] rounded-sm p-5 mb-4 border border-[#d4c5b0]">
          <div className="flex items-center gap-2 text-[#2c1810] mb-2">
            <ShieldCheck size={18} className="text-[#8b6f47]" strokeWidth={1.5} />
            <span className="text-xs font-serif font-bold uppercase tracking-wider">
              Secure & Private
            </span>
          </div>
          <p className="text-[11px] text-[#6b5d4f] font-light leading-relaxed">
            Your information is protected with enterprise-grade encryption.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 py-3.5 px-5 text-sm font-serif font-semibold text-red-600 hover:text-white bg-white hover:bg-red-600 border border-red-200 hover:border-red-600 rounded-sm transition-all duration-300 shadow-sm hover:shadow-md"
        >
          <LogOut size={18} strokeWidth={2} />
          Logout
        </button>
      </div>
    </aside>
  );
}