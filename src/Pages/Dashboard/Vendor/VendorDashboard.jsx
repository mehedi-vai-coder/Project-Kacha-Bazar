import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
    FaPlusCircle,
    FaThList,
    FaBullhorn,
    FaHome,
    FaChartLine,
} from 'react-icons/fa';
import { BiLogOut } from 'react-icons/bi';
import useAuth from '../../../Hooks/useAuth';
import { ToastContainer } from 'react-toastify';

const sidebarLinks = [
    { name: 'Home', path: '/', icon: <FaHome /> },
    { name: 'Add Product', path: 'addproduct', icon: <FaPlusCircle /> },
    { name: 'My Products', path: 'myproducts', icon: <FaThList /> },
    { name: 'Add Ads', path: 'addadds', icon: <FaBullhorn /> },
    { name: 'My Ads', path: 'myads', icon: <FaBullhorn /> },
];

const VendorDashboard = () => {
    const { user, userRole, logOut } = useAuth();

    const capitalizeRole = (role) =>
        role ? role.charAt(0).toUpperCase() + role.slice(1) : 'Vendor';

    return (
        <div className="flex min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-100">
            <ToastContainer position="top-right" autoClose={3000} />
            {/* Sidebar */}
            <aside className="w-16 md:w-64 bg-white border-r shadow-sm flex flex-col">
                <div className="hidden md:flex justify-center items-center p-4 border-b bg-indigo-100 text-indigo-700 font-bold text-lg">
                    {capitalizeRole(userRole)} Panel
                </div>

                <nav className="flex-1 px-2 py-4">
                    {sidebarLinks.map((link, idx) => (
                        <NavLink
                            key={idx}
                            to={link.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all duration-200 ${isActive
                                    ? 'bg-indigo-200 text-indigo-700 font-semibold shadow'
                                    : 'hover:bg-indigo-50 text-gray-700'
                                }`
                            }
                        >
                            <span className="text-lg">{link.icon}</span>
                            <span className="hidden md:inline">{link.name}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t bg-gray-50">
                    <button
                        onClick={logOut}
                        className="flex items-center gap-3 text-red-600 hover:bg-red-100 w-full px-3 py-2 rounded-lg transition text-sm"
                    >
                        <BiLogOut className="text-lg" />
                        <span className="hidden md:inline">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <header className="bg-white border-b px-4 md:px-8 py-4 flex justify-between items-center shadow-sm">
                    <h1 className="text-xl font-bold text-gray-800">
                        {capitalizeRole(userRole)} Dashboard
                    </h1>
                    <div className="text-sm text-gray-600">
                        Welcome,{' '}
                        <span className="font-semibold text-indigo-600">
                            {user?.displayName || 'Vendor'}
                        </span>
                    </div>
                </header>

                {/* Main Body */}
                <main className="flex-1 p-4 md:p-6 overflow-y-auto">
                    <Outlet />
                </main>

                {/* Footer */}
                <footer className="text-center text-xs text-gray-400 py-3 border-t bg-white">
                    &copy; 2025 Mehedi Hasan — All rights reserved.
                </footer>
            </div>
        </div>
    );
};

export default VendorDashboard;
