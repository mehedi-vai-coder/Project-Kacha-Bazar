// UserLayout.jsx
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { FaChartBar, FaClipboardList, FaHome, FaHeart } from 'react-icons/fa';
import { BiLogOut } from 'react-icons/bi';

const sidebarLinks = [
    { name: 'Home', path: '/', icon: <FaHome /> },
    { name: 'Price Trends', path: 'pricetrends', icon: <FaChartBar /> },
    { name: 'My Orders', path: 'orderlist', icon: <FaClipboardList /> },
    { name: 'Watchlist', path: 'watchlist', icon: <FaHeart /> },
];

const UserLayout = () => {
    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <div className="w-16 md:w-64 bg-white border-r text-gray-800 flex flex-col transition-all duration-300">
                <div className="p-4 text-center font-bold text-xl hidden md:block border-b">
                    Dashboard
                </div>
                <nav className="flex-1 px-2 py-4">
                    {sidebarLinks.map((link, index) => (
                        <NavLink
                            key={index}
                            to={link.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 mb-2 rounded-lg transition-all ${isActive
                                    ? 'bg-indigo-100 text-indigo-600 font-semibold'
                                    : 'hover:bg-gray-100'
                                }`
                            }
                        >
                            <span className="text-lg">{link.icon}</span>
                            <span className="hidden md:inline">{link.name}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="px-4 py-4 border-t">
                    <button className="flex items-center gap-3 text-red-600 font-medium w-full hover:bg-red-50 px-3 py-2 rounded-lg transition">
                        <BiLogOut className="text-lg" />
                        <span className="hidden md:inline">Logout</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <header className="bg-white border-b px-4 md:px-8 py-4 flex justify-between items-center shadow-sm">
                    <h1 className="text-xl font-bold text-gray-700">User Dashboard</h1>
                    <div className="text-sm text-gray-600">Welcome, <span className="font-semibold text-indigo-500">User</span></div>
                </header>

                {/* Route Outlet */}
                <main className="flex-1 p-4 md:p-6 bg-gray-50 overflow-y-auto">
                    <Outlet />
                </main>

                {/* Optional Footer */}
                <footer className="text-center text-xs text-gray-400 py-3 border-t bg-white">
                    &copy; 2025 TST Mart — All rights reserved.
                </footer>
            </div>
        </div>
    );
};

export default UserLayout;
