import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
    FaChartBar,
    FaClipboardList,
    FaHome,
    FaHeart,
    FaHistory,
    FaBars
} from 'react-icons/fa';
import { BiLogOut } from 'react-icons/bi';
import useAuth from '../../../Hooks/useAuth';

const sidebarLinks = [
    { name: 'Home', path: '/', icon: <FaHome /> },
    { name: 'Price Trends', path: 'trends', icon: <FaChartBar /> },
    { name: 'My Orders', path: 'orders', icon: <FaClipboardList /> },
    { name: 'Watchlist', path: 'watchlist', icon: <FaHeart /> },
    { name: 'Payment History', path: 'payment-history', icon: <FaHistory /> },
];

const UserDashboard = () => {
    const { user, userRole, logOut } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const capitalizeRole = (role) =>
        role ? role.charAt(0).toUpperCase() + role.slice(1) : 'User';

    return (
        <div className="min-h-screen flex bg-gray-50">
            {/* Sidebar */}
            <div
                className={`fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
                    }`}
            >
                <div className="flex justify-between items-center px-4 py-3 border-b bg-indigo-600 text-white font-semibold">
                    <span>{capitalizeRole(userRole)} Panel</span>
                    <button
                        className="md:hidden"
                        onClick={() => setSidebarOpen(false)}
                    >
                        ✕
                    </button>
                </div>
                <nav className="flex flex-col p-4 space-y-2">
                    {sidebarLinks.map((link, idx) => (
                        <NavLink
                            key={idx}
                            to={link.path}
                            onClick={() => setSidebarOpen(false)}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-2 rounded-md transition ${isActive
                                    ? 'bg-indigo-100 text-indigo-700 font-semibold'
                                    : 'text-gray-700 hover:bg-gray-100'
                                }`
                            }
                        >
                            <span className="text-lg">{link.icon}</span>
                            <span>{link.name}</span>
                        </NavLink>
                    ))}
                </nav>
                <div className="mt-auto p-4 border-t">
                    <button
                        onClick={logOut}
                        className="flex items-center gap-3 text-red-600 hover:bg-red-100 w-full px-3 py-2 rounded-md transition"
                    >
                        <BiLogOut className="text-lg" />
                        <span>Logout</span>
                    </button>
                </div>
            </div>

            {/* Main content */}
            <div className="flex flex-col flex-1 md:ml-64 min-h-screen">
                {/* Header */}
                <header className="bg-white shadow-sm px-4 md:px-8 py-4 flex items-center justify-between border-b">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="md:hidden text-indigo-600"
                        >
                            <FaBars size={22} />
                        </button>
                        <h1 className="text-lg md:text-xl font-semibold text-gray-800">
                            {capitalizeRole(userRole)} Dashboard
                        </h1>
                    </div>
                    <div className="text-sm text-gray-600">
                        Welcome,{' '}
                        <span className="font-medium text-indigo-600">
                            {user?.displayName || 'User'}
                        </span>
                    </div>
                </header>

                {/* Body */}
                <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
                    <Outlet />
                </main>

                {/* Footer */}
                <footer className="bg-white border-t py-3 text-center text-xs text-gray-400">
                    &copy; 2025 Mehedi Hasan — All rights reserved.
                </footer>
            </div>
        </div>
    );
};

export default UserDashboard;
