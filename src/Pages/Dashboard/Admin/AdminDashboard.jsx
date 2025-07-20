import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
    FaTachometerAlt,
    FaUsers,
    FaCheckCircle,
    FaBullhorn,
    FaChartPie
} from "react-icons/fa";

const AdminDashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        // ✅ You can add Firebase signOut() or your custom logout logic here
        // Example (if using Firebase):
        // signOut(auth).then(() => navigate("/login"));

        console.log("Logging out...");
        navigate("/login");
    };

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
                        to="/"
                        end
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg ${isActive
                                ? "bg-indigo-500 text-white"
                                : "hover:bg-gray-700 text-gray-300"
                            }`
                        }
                    >
                        <FaTachometerAlt />
                        <span className="hidden md:inline">Home</span>
                    </NavLink>

                    <NavLink
                        to="allusers"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg ${isActive
                                ? "bg-indigo-500 text-white"
                                : "hover:bg-gray-700 text-gray-300"
                            }`
                        }
                    >
                        <FaUsers />
                        <span className="hidden md:inline">All Users</span>
                    </NavLink>

                    <NavLink
                        to="allproducts"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg ${isActive
                                ? "bg-indigo-500 text-white"
                                : "hover:bg-gray-700 text-gray-300"
                            }`
                        }
                    >
                        <FaCheckCircle />
                        <span className="hidden md:inline">All Products</span>
                    </NavLink>

                    <NavLink
                        to="alladvertisements"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg ${isActive
                                ? "bg-indigo-500 text-white"
                                : "hover:bg-gray-700 text-gray-300"
                            }`
                        }
                    >
                        <FaBullhorn />
                        <span className="hidden md:inline">All Advertisements</span>
                    </NavLink>

                    <NavLink
                        to="all-orders"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg ${isActive
                                ? "bg-indigo-500 text-white"
                                : "hover:bg-gray-700 text-gray-300"
                            }`
                        }
                    >
                        <FaChartPie />
                        <span className="hidden md:inline">All Orders</span>
                    </NavLink>
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <header className="bg-white border-b px-4 py-3 shadow-sm flex justify-between items-center">
                    <h2 className="text-lg md:text-xl font-semibold text-gray-700">
                        Admin Dashboard
                    </h2>
                    <button
                        onClick={handleLogout}
                        className="text-sm text-red-500 border px-3 py-1 rounded-md hover:bg-red-50"
                    >
                        Logout
                    </button>
                </header>

                {/* Main Content */}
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

export default AdminDashboard;
