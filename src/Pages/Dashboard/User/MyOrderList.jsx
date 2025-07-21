import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";
import useAuth from "../../../Hooks/useAuth";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const MyOrders = () => {
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        if (user?.email) {
            fetchOrders();
        }
    }, [user]);

    const fetchOrders = async () => {
        const res = await axiosSecure.get(`/orders?userEmail=${user.email}`);
        setOrders(res.data);
    };

    const handleCancel = (orderId) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, cancel it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    const res = await axiosSecure.delete(`/orders/${orderId}`);
                    if (res.data.deletedCount > 0) {
                        Swal.fire("Cancelled!", "Your order has been cancelled.", "success");
                        fetchOrders();
                    }
                } catch {
                    Swal.fire("Failed!", "Something went wrong.", "error");
                }
            }
        });
    };

    const handlePayment = (order) => {
        Swal.fire({
            title: 'Confirm Your Payment',
            html: `
            <div style="text-align:left">
                <p><b>Item:</b> ${order.itemName}</p>
                <p><b>Market:</b> ${order.marketName}</p>
                <p><b>Price:</b> ৳${order.price}</p>
                <p><b>Status:</b> ${order.status}</p>
            </div>
        `,
            icon: 'info',
            showCancelButton: true,
            confirmButtonText: 'Proceed to Pay',
            cancelButtonText: 'Cancel',
            confirmButtonColor: '#22c55e',
            cancelButtonColor: '#ef4444',
            backdrop: true,
        }).then((result) => {
            if (result.isConfirmed) {
                navigate(`/user/payment/${order._id}`);
            }
        });
    };

    return (
        <div className="p-6">
            <h2 className="text-xl font-bold mb-4">🧾 My Orders</h2>

            {orders.length === 0 ? (
                <p>No orders yet.</p>
            ) : (
                <ul className="space-y-4">
                    {orders.map(order => (
                        <li key={order._id} className="border rounded p-4 shadow-sm bg-white">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold">{order.itemName}</h3>
                                    <p>📍 {order.marketName}</p>
                                    <p>💰 ৳{order.price}</p>
                                    <p>🕒 {new Date(order.orderedAt).toLocaleString()}</p>
                                    <p>Status:
                                        <span className={`font-semibold ml-1 ${order.status === "paid" ? "text-green-500" : "text-red-500"}`}>
                                            {order.status}
                                        </span>
                                    </p>
                                </div>
                                <div className="space-x-2">
                                    {order.status !== "paid" && (
                                        <button
                                            className="btn btn-sm btn-success"
                                            onClick={() => handlePayment(order)}
                                        >
                                            Pay Now
                                        </button>
                                    )}
                                    {order.status !== "paid" && (
                                        <button
                                            className="btn btn-sm btn-error"
                                            onClick={() => handleCancel(order._id)}
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default MyOrders;
