import React, { useEffect, useState } from "react";
import moment from "moment";
import { FaCheckCircle, FaTimesCircle, FaTrashAlt } from "react-icons/fa";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";
import Swal from "sweetalert2";

const AdminAllOrders = () => {
    const axiosSecure = useAxiosSecure();
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await axiosSecure.get("/all-orders");
            setOrders(res.data);
        } catch (err) {
            console.error("Failed to fetch all orders:", err);
        }
    };

    const handleDelete = async (id) => {
        const confirm = await Swal.fire({
            title: "Are you sure?",
            text: "You are about to delete an unpaid order!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
        });

        if (confirm.isConfirmed) {
            try {
                const res = await axiosSecure.delete(`/orders/${id}`);
                if (res.data.deletedCount > 0) {
                    Swal.fire("Deleted!", "The unpaid order has been deleted.", "success");
                    fetchOrders();
                }
            } catch (err) {
                console.error("Failed to delete order:", err);
                Swal.fire("Error!", "Something went wrong.", "error");
            }
        }
    };

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
            <h2 className="text-2xl font-bold mb-6 text-center sm:text-left">📦 All Orders (Admin)</h2>

            {orders.length === 0 ? (
                <p className="text-center text-gray-500">No orders found.</p>
            ) : (
                <>
                    {/* Mobile card layout */}
                    <div className="grid grid-cols-1 sm:hidden gap-4">
                        {orders.map((order) => (
                            <div key={order._id} className="bg-white rounded-lg shadow p-4 flex flex-col gap-2">
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold">{order.itemName}</span>
                                    {order.status === "paid" ? (
                                        <span className="badge badge-success flex items-center gap-1">
                                            <FaCheckCircle /> Paid
                                        </span>
                                    ) : (
                                        <span className="badge badge-error flex items-center gap-1">
                                            <FaTimesCircle /> Unpaid
                                        </span>
                                    )}
                                </div>
                                <p className="text-sm text-gray-600">Buyer: {order.userEmail}</p>
                                <p className="text-sm text-gray-600">Market: {order.marketName}</p>
                                <p className="text-sm text-gray-600">Vendor: {order.vendorName}</p>
                                <p className="text-sm text-gray-600">Price: ৳{order.price}</p>
                                <p className="text-sm text-gray-500">
                                    {moment(order.orderedAt).format("YYYY-MM-DD hh:mm A")}
                                </p>
                                {order.status === "unpaid" && (
                                    <button
                                        onClick={() => handleDelete(order._id)}
                                        className="btn btn-sm btn-error text-white mt-2 flex items-center gap-1 justify-center"
                                    >
                                        <FaTrashAlt /> Delete
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Table view for larger screens */}
                    <div className="hidden sm:block overflow-x-auto">
                        <table className="table w-full">
                            <thead>
                                <tr className="bg-base-200 text-sm">
                                    <th>🧾 Product</th>
                                    <th>👤 Buyer</th>
                                    <th>🏪 Market</th>
                                    <th>👨‍🌾 Vendor</th>
                                    <th>💰 Price</th>
                                    <th>📅 Ordered At</th>
                                    <th>✅ Status</th>
                                    <th>🗑️ Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order) => (
                                    <tr key={order._id} className="hover">
                                        <td>{order.itemName}</td>
                                        <td>{order.userEmail}</td>
                                        <td>{order.marketName}</td>
                                        <td>{order.vendorName}</td>
                                        <td>৳{order.price}</td>
                                        <td>{moment(order.orderedAt).format("YYYY-MM-DD hh:mm A")}</td>
                                        <td>
                                            {order.status === "paid" ? (
                                                <span className="badge badge-success flex items-center gap-1">
                                                    <FaCheckCircle /> Paid
                                                </span>
                                            ) : (
                                                <span className="badge badge-error flex items-center gap-1">
                                                    <FaTimesCircle /> Unpaid
                                                </span>
                                            )}
                                        </td>
                                        <td>
                                            {order.status === "unpaid" && (
                                                <button
                                                    onClick={() => handleDelete(order._id)}
                                                    className="btn btn-xs btn-error text-white flex items-center gap-1"
                                                >
                                                    <FaTrashAlt /> Delete
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
};

export default AdminAllOrders;
