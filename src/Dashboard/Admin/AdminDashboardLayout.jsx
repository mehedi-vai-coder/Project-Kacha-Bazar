import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
    FaTachometerAlt,
    FaUsers,
    FaCheckCircle,
    FaBullhorn,
    FaChartPie
} from "react-icons/fa";

const AdminDashboardLayout = () => {
    return (
        <div className="flex min-h-screen">
            <ToastContainer />

            {/* Sidebar */}
            <aside className="w-16 md:w-64 bg-gray-800 text-white flex flex-col">
                <div className="px-4 py-4 hidden md:block border-b border-gray-700">
                    <h1 className="text-2xl font-bold text-indigo-300">Admin</h1>
                    <p className="text-xs text-gray-400">Dashboard Panel</p>
                </div>

                <nav className="flex-1 px-2 py-4 space-y-2 text-sm">
                    <NavLink
                        to=""
                        end
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg ${isActive
                                ? 'bg-indigo-500 text-white'
                                : 'hover:bg-gray-700 text-gray-300'}`
                        }
                    >
                        <FaTachometerAlt />
                        <span className="hidden md:inline">Dashboard</span>
                    </NavLink>

                    <NavLink
                        to="all-users"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg ${isActive
                                ? 'bg-indigo-500 text-white'
                                : 'hover:bg-gray-700 text-gray-300'}`
                        }
                    >
                        <FaUsers />
                        <span className="hidden md:inline">👥 All users</span>
                    </NavLink>

                    <NavLink
                        to="all-products"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg ${isActive
                                ? 'bg-indigo-500 text-white'
                                : 'hover:bg-gray-700 text-gray-300'}`
                        }
                    >
                        <FaCheckCircle />
                        <span className="hidden md:inline">📋 All product
                        </span>
                    </NavLink>

                    <NavLink
                        to="all-ads"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg ${isActive
                                ? 'bg-indigo-500 text-white'
                                : 'hover:bg-gray-700 text-gray-300'}`
                        }
                    >
                        <FaBullhorn />
                        <span className="hidden md:inline"> 📢 All  Advertisement
                        </span>
                    </NavLink>

                    <NavLink
                        to="all-orders"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg ${isActive
                                ? 'bg-indigo-500 text-white'
                                : 'hover:bg-gray-700 text-gray-300'}`
                        }
                    >
                        <FaChartPie />
                        <span className="hidden md:inline">🛒 All Order
                        </span>
                    </NavLink>
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <header className="bg-white border-b px-4 py-3 shadow-sm flex justify-between items-center">
                    <h2 className="text-lg md:text-xl font-semibold text-gray-700">Admin Dashboard</h2>
                    <button className="text-sm text-red-500 border px-3 py-1 rounded-md hover:bg-red-50">
                        Logout
                    </button>
                </header>

                {/* Content */}
                <main className="flex-1 bg-gray-50 p-4 md:p-6 overflow-y-auto">
                    <Outlet />
                </main>

                {/* Footer */}
                <footer className="text-center text-xs text-gray-400 py-2 border-t bg-white">
                    &copy; 2025 Admin Panel — All rights reserved.
                </footer>
            </div>
        </div>
    );
};

export default AdminDashboardLayout;
