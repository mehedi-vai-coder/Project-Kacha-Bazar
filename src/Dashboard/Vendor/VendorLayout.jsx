// DashboardLayout.jsx
import React from 'react';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { NavLink, Outlet } from 'react-router-dom';
import {
    FaHome,
    FaPlusSquare,
    FaListAlt,
    FaBullhorn,
    FaChartBar
} from 'react-icons/fa';

const DashboardLayout = () => {
    return (
        <div className="flex min-h-screen">
            <ToastContainer />
            {/* Sidebar */}
            <div className="w-16 md:w-64 bg-white border-r border-gray-200 flex flex-col">
                <div className="hidden md:block px-6 py-3 border-b">
                    <h1 className="text-2xl font-bold text-indigo-600">Dashboard</h1>
                </div>
                <nav className="flex-1 px-2 py-4 space-y-1 text-sm">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg font-medium ${isActive
                                ? 'bg-indigo-100 text-indigo-600'
                                : 'hover:bg-gray-100 text-gray-700'
                            }`
                        }
                    >
                        <FaHome /> <span className="hidden md:inline">Home</span>
                    </NavLink>

                    <NavLink
                        to="addproduct"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg font-medium ${isActive
                                ? 'bg-indigo-100 text-indigo-600'
                                : 'hover:bg-gray-100 text-gray-700'
                            }`
                        }
                    >
                        <FaPlusSquare /> <span className="hidden md:inline">Add Product</span>
                    </NavLink>

                    <NavLink
                        to="myproducts"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg font-medium ${isActive
                                ? 'bg-indigo-100 text-indigo-600'
                                : 'hover:bg-gray-100 text-gray-700'
                            }`
                        }
                    >
                        <FaListAlt /> <span className="hidden md:inline">My Products</span>
                    </NavLink>

                    <NavLink
                        to="addadvertisement"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg font-medium ${isActive
                                ? 'bg-indigo-100 text-indigo-600'
                                : 'hover:bg-gray-100 text-gray-700'
                            }`
                        }
                    >
                        <FaBullhorn /> <span className="hidden md:inline">Add Advertisement</span>
                    </NavLink>

                    <NavLink
                        to="myadvertisement"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg font-medium ${isActive
                                ? 'bg-indigo-100 text-indigo-600'
                                : 'hover:bg-gray-100 text-gray-700'
                            }`
                        }
                    >
                        <FaChartBar /> <span className="hidden md:inline">My Advertisements</span>
                    </NavLink>
                </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <div className="bg-white border-b px-4 md:px-6 py-3 shadow-sm flex justify-between items-center">
                    <h2 className="text-lg md:text-xl font-semibold text-gray-700">Vendor Dashboard</h2>
                    <button className="text-sm text-red-500 border px-3 py-1 rounded-md hover:bg-red-50">Logout</button>
                </div>

                {/* Outlet for routes */}
                <main className="flex-1 p-4 md:p-6 bg-gray-50 overflow-y-auto">
                    <Outlet />
                </main>

                {/* Optional Footer */}
                <footer className="text-center text-xs text-gray-400 py-2 border-t bg-white">
                    &copy; 2025 Mehedi Hasan — All rights reserved.
                </footer>
            </div>
        </div>
    );
};

export default DashboardLayout;
