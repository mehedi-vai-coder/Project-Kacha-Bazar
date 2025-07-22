import React, { useEffect, useState } from "react";
import useAuth from "../../../Hooks/useAuth";
import { FaBox, FaBullhorn, FaCheckCircle, FaClock } from "react-icons/fa";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";

const VendorDashboardHome = () => {
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    const [stats, setStats] = useState(null);

    useEffect(() => {
        if (!user?.email) return;

        const fetchStats = async () => {
            try {
                const [productRes, adRes] = await Promise.all([
                    axiosSecure.get(`/products?vendorEmail=${user.email}`),
                    axiosSecure.get(`/advertisements?vendorEmail=${user.email}`),
                ]);

                const products = productRes.data || [];
                const ads = adRes.data || [];

                const totalProducts = products.length;
                const approvedProducts = products.filter(p => p.status === "approved").length;
                const pendingProducts = products.filter(p => p.status === "pending").length;

                const totalAds = ads.length;
                const approvedAds = ads.filter(ad => ad.status === "approved").length;
                const pendingAds = ads.filter(ad => ad.status === "pending").length;

                setStats({
                    totalProducts,
                    approvedProducts,
                    pendingProducts,
                    totalAds,
                    approvedAds,
                    pendingAds,
                });
            } catch (err) {
                console.error("Vendor stats fetch failed", err);
            }
        };

        fetchStats();
    }, [user, axiosSecure]);

    if (!stats) return <p className="text-center mt-10">Loading dashboard...</p>;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 p-4">
            {/* Total Products */}
            <div className="bg-blue-100 p-5 rounded-lg shadow flex items-center gap-4">
                <FaBox className="text-3xl text-blue-600" />
                <div>
                    <p className="text-2xl font-bold">{stats.totalProducts}</p>
                    <p className="text-gray-700 text-sm">Total Products</p>
                </div>
            </div>

            {/* Approved Products */}
            <div className="bg-green-100 p-5 rounded-lg shadow flex items-center gap-4">
                <FaCheckCircle className="text-3xl text-green-600" />
                <div>
                    <p className="text-2xl font-bold">{stats.approvedProducts}</p>
                    <p className="text-gray-700 text-sm">Approved Products</p>
                </div>
            </div>

            {/* Pending Products */}
            <div className="bg-yellow-100 p-5 rounded-lg shadow flex items-center gap-4">
                <FaClock className="text-3xl text-yellow-600" />
                <div>
                    <p className="text-2xl font-bold">{stats.pendingProducts}</p>
                    <p className="text-gray-700 text-sm">Pending Products</p>
                </div>
            </div>

            {/* Total Ads */}
            <div className="bg-purple-100 p-5 rounded-lg shadow flex items-center gap-4">
                <FaBullhorn className="text-3xl text-purple-600" />
                <div>
                    <p className="text-2xl font-bold">{stats.totalAds}</p>
                    <p className="text-gray-700 text-sm">Total Ads</p>
                </div>
            </div>

            {/* Approved Ads */}
            <div className="bg-green-100 p-5 rounded-lg shadow flex items-center gap-4">
                <FaCheckCircle className="text-3xl text-green-600" />
                <div>
                    <p className="text-2xl font-bold">{stats.approvedAds}</p>
                    <p className="text-gray-700 text-sm">Approved Ads</p>
                </div>
            </div>

            {/* Pending Ads */}
            <div className="bg-yellow-100 p-5 rounded-lg shadow flex items-center gap-4">
                <FaClock className="text-3xl text-yellow-600" />
                <div>
                    <p className="text-2xl font-bold">{stats.pendingAds}</p>
                    <p className="text-gray-700 text-sm">Pending Ads</p>
                </div>
            </div>
        </div>
    );
};

export default VendorDashboardHome;
