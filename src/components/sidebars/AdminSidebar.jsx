import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/useAppContext.js";
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  ClipboardList,
  Settings,
  LogOut,
  ChevronRight,
  ImageIcon,
  X
} from "lucide-react";

export default function AdminSidebar({ onClose }) {
  const { setIsAuthenticated, setCurrentUser } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsAuthenticated(false);
    setCurrentUser(null);
    navigate("/login");
  };

  // Navigation items configuration
  const menuItems = [
    { name: "Dashboard", path: "/admin", icon: <LayoutDashboard size={20} />, end: true },
    { name: "Products", path: "/admin/products", icon: <ShoppingBag size={20} />, end: false },
    { name: "Banners", path: "/admin/banners", icon: <ImageIcon size={20} />, end: false },
    { name: "Users", path: "/admin/users", icon: <Users size={20} />, end: false },
    { name: "Orders", path: "/admin/orders", icon: <ClipboardList size={20} />, end: false },
  ];

  return (
    <aside className="w-64 bg-amber-50 text-amber-950 h-screen flex flex-col shadow-xl sticky top-0 border-r border-amber-200">
      {/* Brand Section */}
      <div className="p-6 border-b border-amber-200 flex items-center justify-between">
        <h2 className="text-xl font-serif font-bold tracking-tight flex items-center gap-2 text-amber-900">
          <div className="w-8 h-8 bg-amber-800 rounded-md flex items-center justify-center shadow-sm">
            <div className="w-4 h-4 bg-amber-100 rounded-sm"></div>
          </div>
          Admin
        </h2>
        <button
          onClick={onClose}
          className="lg:hidden p-2 hover:bg-amber-100 rounded-lg transition-colors text-amber-700"
        >
          <X size={20} />
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 mt-6 px-3 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.end}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center justify-between py-3 px-4 rounded-lg transition-all duration-200 group ${isActive
                ? "bg-amber-800 text-amber-50 shadow-md font-semibold"
                : "text-amber-900 hover:bg-amber-100 hover:text-amber-950"
              }`
            }
          >
            <div className="flex items-center gap-3">
              {item.icon}
              <span className="text-sm font-medium">{item.name}</span>
            </div>
            <ChevronRight
              size={14}
              className={`transition-transform duration-200 group-hover:translate-x-1 opacity-50`}
            />
          </NavLink>
        ))}
      </nav>

      {/* Footer Section (Settings & Logout) */}
      <div className="p-4 border-t border-amber-200 space-y-1">
        <button className="w-full flex items-center gap-3 py-3 px-4 text-sm text-amber-800 hover:bg-amber-100 rounded-lg transition-all font-medium">
          <Settings size={20} />
          Settings
        </button>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 py-3 px-4 text-sm text-red-700 hover:bg-red-50 rounded-lg transition-all font-medium"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}