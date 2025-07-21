import React, { useEffect, useState } from "react";
import { FaClipboardList, FaHeart, FaMoneyBillWave } from "react-icons/fa";
import useAuth from "../../../Hooks/useAuth";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";
import { toast } from "react-toastify";

const UserDashboardHome = () => {
    const { user, loading } = useAuth();

    const axiosSecure = useAxiosSecure();

    const [orderCount, setOrderCount] = useState(0);
    const [watchlistCount, setWatchlistCount] = useState(0);
    const [totalPaid, setTotalPaid] = useState(0);

    useEffect(() => {
        if (!loading && user?.email) {
            axiosSecure
                .get(`/watchlist-all?userEmail=${user.email}`)
                .then((res) => setWatchlistCount(res.data?.length || 0))
                .catch((err) => {
                    toast.error("Failed to load watchlist.");
                    console.error(err);
                });

            axiosSecure.get(`/payments?email=${user.email}`).then((res) => {
                const total = res.data?.reduce((sum, item) => sum + item.amount, 0);
                setTotalPaid(total);
            });

            axiosSecure.get(`/orders?userEmail=${user.email}`)
                .then((res) => {
                    setOrderCount(res.data?.length || 0);
                });
        };



    }, [user, loading, axiosSecure]);




    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Orders */}
            <div className="bg-white shadow rounded-2xl p-5 flex items-center gap-4">
                <FaClipboardList className="text-3xl text-indigo-600" />
                <div>
                    <p className="text-gray-500 text-sm">My Orders</p>
                    <p className="text-xl font-semibold">{orderCount}</p>
                </div>
            </div>

            {/* Watchlist */}
            <div className="bg-white shadow rounded-2xl p-5 flex items-center gap-4">
                <FaHeart className="text-3xl text-pink-500" />
                <div>
                    <p className="text-gray-500 text-sm">Watchlist</p>
                    <p className="text-xl font-semibold">{watchlistCount}</p>
                </div>
            </div>

            {/* Total Payment */}
            <div className="bg-white shadow rounded-2xl p-5 flex items-center gap-4">
                <FaMoneyBillWave className="text-3xl text-green-500" />
                <div>
                    <p className="text-gray-500 text-sm">Total Paid</p>
                    <p className="text-xl font-semibold">৳ {totalPaid.toFixed(2)}</p>
                </div>
            </div>
        </div>
    );
};

export default UserDashboardHome;
