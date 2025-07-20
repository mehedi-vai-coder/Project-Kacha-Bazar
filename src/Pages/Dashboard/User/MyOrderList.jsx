import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";
import useAuth from "../../../Hooks/useAuth";
import Swal from "sweetalert2";

const MyOrders = () => {
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [selectedOrderId, setSelectedOrderId] = useState(null);

    useEffect(() => {
        if (user?.email) {
            fetchOrders();
        }
    }, [user]);

    const fetchOrders = async () => {
        const res = await axiosSecure.get(`/orders?userEmail=${user.email}`);
        setOrders(res.data);
    };

    const handlePayment = async (id) => {
        try {
            const res = await axiosSecure.patch(`/orders/${id}/pay`);
            if (res.data.modifiedCount > 0) {
                toast.success("💳 Payment successful!");
                fetchOrders();
            }
        } catch {
            toast.error("❌ Payment failed");
        }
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
                                            onClick={() => handlePayment(order._id)}
                                        >
                                            Pay Now
                                        </button>
                                    )}
                                    <button
                                        className="btn btn-sm btn-error"
                                        onClick={() => handleCancel(order._id)}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            {/* Cancel Confirmation Modal */}
            {selectedOrderId && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg w-[90%] md:w-[400px] shadow-xl">
                        <h3 className="text-lg font-bold mb-4 text-red-600">Cancel Order?</h3>
                        <p className="mb-4 text-sm">Are you sure you want to cancel this order? This action cannot be undone.</p>
                        <div className="flex justify-end space-x-3">
                            <button
                                className="btn btn-sm btn-secondary"
                                onClick={() => setSelectedOrderId(null)}
                            >
                                Close
                            </button>
                            <button
                                className="btn btn-sm btn-error"
                                onClick={handleCancel}
                            >
                                Confirm Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyOrders;
