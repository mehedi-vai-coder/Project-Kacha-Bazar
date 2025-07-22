import React, { useEffect, useState } from "react";
import { FaUsers, FaBoxOpen, FaClipboardList, FaBullhorn, FaClock } from "react-icons/fa";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";

const AdminDashboardHome = () => {
    const axiosSecure = useAxiosSecure();
    const [stats, setStats] = useState({
        users: 0,
        products: 0,
        orders: 0,
        approvedAds: 0,
        pendingAds: 0,
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [userRes, productRes, orderRes, adsRes] = await Promise.all([
                    axiosSecure.get("/users"),
                    axiosSecure.get("/products"),
                    axiosSecure.get("/all-orders"),
                    axiosSecure.get("/advertisements"),
                ]);

                const approvedAds = adsRes.data.filter(ad => ad.status === "approved").length;
                const pendingAds = adsRes.data.filter(ad => ad.status === "pending").length;

                setStats({
                    users: userRes.data.length,
                    products: productRes.data.length,
                    orders: orderRes.data.length,
                    approvedAds,
                    pendingAds,
                });
            } catch (err) {
                console.error("Failed to load dashboard stats:", err);
            }
        };

        fetchStats();
    }, [axiosSecure]);

    const cardClass = "bg-white shadow-md rounded-xl p-6 flex items-center gap-4 hover:shadow-xl transition";

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-6">📊 Admin Dashboard Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className={cardClass}>
                    <FaUsers className="text-3xl text-blue-500" />
                    <div>
                        <p className="text-lg font-semibold">{stats.users}</p>
                        <p className="text-sm text-gray-500">Total Users</p>
                    </div>
                </div>
                <div className={cardClass}>
                    <FaBoxOpen className="text-3xl text-green-500" />
                    <div>
                        <p className="text-lg font-semibold">{stats.products}</p>
                        <p className="text-sm text-gray-500">Total Products</p>
                    </div>
                </div>
                <div className={cardClass}>
                    <FaClipboardList className="text-3xl text-purple-500" />
                    <div>
                        <p className="text-lg font-semibold">{stats.orders}</p>
                        <p className="text-sm text-gray-500">Total Orders</p>
                    </div>
                </div>
                <div className={cardClass}>
                    <FaBullhorn className="text-3xl text-orange-500" />
                    <div>
                        <p className="text-lg font-semibold">{stats.approvedAds}</p>
                        <p className="text-sm text-gray-500">Approved Ads</p>
                    </div>
                </div>
                <div className={cardClass}>
                    <FaClock className="text-3xl text-red-500" />
                    <div>
                        <p className="text-lg font-semibold">{stats.pendingAds}</p>
                        <p className="text-sm text-gray-500">Pending Ads</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboardHome;
