import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import AdminSidebar from '../components/sidebars/AdminSidebar';

export default function AdminLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-[#f5f1eb]">
            {/* Sidebar Overlay for Mobile */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-[#2c1810]/60 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar Container */}
            <div className={`
                fixed inset-y-0 left-0 z-50 transform lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <AdminSidebar onClose={() => setIsSidebarOpen(false)} />
            </div>

            {/* Main Application Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Mobile Header */}
                <header className="lg:hidden h-16 bg-[#2c1810] text-[#f5f1eb] flex items-center justify-between px-4 sticky top-0 z-30 shadow-lg border-b border-[#3d342c]">
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="p-2 hover:bg-white/10 rounded-sm transition-colors"
                        aria-label="Open menu"
                    >
                        <Menu size={24} />
                    </button>
                    <h2 className="font-serif font-bold tracking-wide uppercase text-sm">
                        Admin Panel
                    </h2>
                    <div className="w-10"></div> {/* Spacer for symmetry */}
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 md:p-6 lg:p-10 overflow-x-hidden">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}