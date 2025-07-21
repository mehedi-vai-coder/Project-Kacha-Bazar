import React, { useEffect, useState } from "react";
import moment from "moment";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";

const AdminAllOrders = () => {
    const axiosSecure = useAxiosSecure();
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await axiosSecure.get("/all-orders"); // Update route if needed
            setOrders(res.data);
        } catch (err) {
            console.error("Failed to fetch all orders:", err);
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">📦 All Orders (Admin)</h2>

            {orders.length === 0 ? (
                <p>No orders found.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table w-full">
                        <thead>
                            <tr className="bg-base-200">
                                <th>🧾 Product</th>
                                <th>👤 Buyer</th>
                                <th>🏪 Market</th>
                                <th>👨‍🌾 Vendor</th>
                                <th>💰 Price</th>
                                <th>📅 Ordered At</th>
                                <th>✅ Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => (
                                <tr key={order._id}>
                                    <td>{order.itemName}</td>
                                    <td>{order.userEmail}</td>
                                    <td>{order.marketName}</td>
                                    <td>{order.vendorName}</td>
                                    <td>৳{order.price}</td>
                                    <td>{moment(order.orderedAt).format("YYYY-MM-DD hh:mm A")}</td>
                                    <td>
                                        {order.status === "paid" ? (
                                            <span className="text-green-600 font-bold flex items-center gap-1">
                                                <FaCheckCircle /> Paid
                                            </span>
                                        ) : (
                                            <span className="text-red-500 font-bold flex items-center gap-1">
                                                <FaTimesCircle /> Unpaid
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminAllOrders;
