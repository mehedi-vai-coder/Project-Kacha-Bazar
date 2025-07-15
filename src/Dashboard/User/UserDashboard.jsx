import React from 'react';
import { NavLink, Outlet } from 'react-router';
import { FaHome, FaBoxOpen, FaHistory, FaMapMarkerAlt, FaUserEdit, FaUserCheck, FaUserClock } from 'react-icons/fa';


const DashboardLayout = () => {
    return (
        <div className="drawer lg:drawer-open">
            <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col">

                {/* Navbar */}
                <div className="navbar bg-base-300 w-full lg:hidden">
                    <div className="flex-none lg:hidden">
                        <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                className="inline-block h-6 w-6 stroke-current"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                ></path>
                            </svg>
                        </label>
                    </div>
                    <div className="mx-2 flex-1 px-2">Dashboard</div>
                </div>
                {/* Page content here */}
                <Outlet></Outlet>
                {/* Page content here */}
            </div>
            <div className="drawer-side">
                <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
                <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
                    {/* Sidebar content here */}
                    {/* <ProFastLogo></ProFastLogo> */}
                    <h1 className='text-3xl font-black mb-10'>Dashboard</h1>
                    <li>
                        <NavLink to='/' className="flex items-center gap-2">
                            <FaHome /> Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to='pricetrends' className="flex items-center gap-2">
                            📊 View price trends

                        </NavLink>
                    </li>
                    <li>
                        <NavLink to='orderlist' className="flex items-center gap-2">
                            🛒 My Order List

                        </NavLink>
                    </li>
                    <li>
                        <NavLink to='watchlist' className="flex items-center gap-2">
                            🛠️ Manage watchlist


                        </NavLink>
                    </li>



                </ul>
            </div>
        </div>
    );
};

export default DashboardLayout;