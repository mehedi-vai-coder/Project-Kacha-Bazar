// PriceTrend.jsx
import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";
import useAuth from "../../../Hooks/useAuth";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const PriceTrend = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const [priceData, setPriceData] = useState([]);

    useEffect(() => {
        const fetchUserOrders = async () => {
            const res = await axiosSecure.get(`/orders?userEmail=${user.email}`);
            const paidOrders = res.data.filter(o => o.status === "paid");

            // Map data for the chart
            const formatted = paidOrders.map(order => ({
                date: new Date(order.orderedAt).toLocaleDateString(),
                price: parseFloat(order.price),
                item: order.itemName
            }));

            setPriceData(formatted);
        };

        if (user?.email) fetchUserOrders();
    }, [user]);

    return (
        <div className="p-6 bg-white rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-4">📈 Price Trend of Your Paid Orders</h2>

            {priceData.length === 0 ? (
                <p className="text-gray-500">No paid orders to show chart.</p>
            ) : (
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={priceData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis dataKey="price" />
                        <Tooltip formatter={(val) => `৳${val}`} labelClassName="font-bold" />
                        <Line type="monotone" dataKey="price" stroke="#22c55e" strokeWidth={2} dot />
                    </LineChart>
                </ResponsiveContainer>
            )}
        </div>
    );
};

export default PriceTrend;
