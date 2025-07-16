import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../Hooks/UseAxiosSecure";
import useAuth from "../../Hooks/useAuth";
import { motion } from "framer-motion";

const StatCard = ({ title, count, color }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className={`bg-white p-5 rounded-xl shadow-md border-l-4 border-${color}-500`}
    >
        <h3 className="text-sm text-gray-500 mb-1">{title}</h3>
        <p className={`text-3xl font-bold text-${color}-600`}>{count}</p>
    </motion.div>
);

const VendorDashboardHome = () => {
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    const [stats, setStats] = useState({
        totalProducts: 0,
        approved: 0,
        pending: 0,
        totalAds: 0,
        pendingAds: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [prodRes, adRes] = await Promise.all([
                    axiosSecure.get(`/products?vendorEmail=${user.email}`),
                    axiosSecure.get(`/advertisements?vendorEmail=${user.email}`)
                ]);

                const products = prodRes.data;
                const ads = adRes.data;

                setStats({
                    totalProducts: products.length,
                    approved: products.filter(p => p.status === "approved").length,
                    pending: products.filter(p => p.status === "pending").length,
                    totalAds: ads.length,
                    pendingAds: ads.filter(ad => ad.status === "pending").length
                });
            } catch (err) {
                console.log(err)
                console.error("❌ Failed to load dashboard stats");
            }
        };

        fetchStats();
    }, [axiosSecure, user]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <StatCard title="Total Products" count={stats.totalProducts} color="indigo" />
            <StatCard title="Approved Products" count={stats.approved} color="green" />
            <StatCard title="Pending Products" count={stats.pending} color="orange" />
            <StatCard title="Total Ads" count={stats.totalAds} color="blue" />
            <StatCard title="Pending Ads" count={stats.pendingAds} color="red" />
        </div>
    );
};

export default VendorDashboardHome;
