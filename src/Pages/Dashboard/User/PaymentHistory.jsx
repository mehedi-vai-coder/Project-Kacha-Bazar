import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";
import useAuth from "../../../Hooks/useAuth";
import Swal from "sweetalert2";

const PaymentHistory = () => {
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    const [payments, setPayments] = useState([]);

    useEffect(() => {
        if (user?.email) {
            axiosSecure
                .get(`/payments?email=${user.email}`)
                .then(res => setPayments(res.data))
                .catch(err => console.error("Failed to load payments", err));
        }
    }, [user, axiosSecure]);

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "This payment history will be permanently removed!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!"
        });

        if (result.isConfirmed) {
            try {
                const res = await axiosSecure.delete(`/payments/${id}`);
                if (res.data.deletedCount > 0) {
                    Swal.fire("Deleted!", "Payment record has been removed.", "success");
                    setPayments(payments.filter(p => p._id !== id));
                } else {
                    Swal.fire("Failed!", "Could not delete record.", "error");
                }
            } catch (error) {
                console.error("Delete error:", error);
                Swal.fire("Error!", "Something went wrong.", "error");
            }
        }
    };

    return (
        <div className="p-4 md:p-6 max-w-6xl mx-auto">
            <h2 className="text-xl md:text-2xl font-semibold mb-4 text-gray-800">
                💳 My Payment History
            </h2>

            {payments.length === 0 ? (
                <p className="text-gray-500 text-center py-10">No payment records found.</p>
            ) : (
                <>
                    {/* Table View (Desktop) */}
                    <div className="hidden md:block overflow-x-auto rounded-lg shadow border bg-white">
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2 text-left font-medium text-gray-600">#</th>
                                    <th className="px-4 py-2 text-left font-medium text-gray-600">Item</th>
                                    <th className="px-4 py-2 text-left font-medium text-gray-600">Market</th>
                                    <th className="px-4 py-2 text-left font-medium text-gray-600">৳ Amount</th>
                                    <th className="px-4 py-2 text-left font-medium text-gray-600">Txn ID</th>
                                    <th className="px-4 py-2 text-left font-medium text-gray-600">Date</th>
                                    <th className="px-4 py-2 text-center font-medium text-gray-600">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {payments.map((payment, index) => (
                                    <tr key={payment._id}>
                                        <td className="px-4 py-3">{index + 1}</td>
                                        <td className="px-4 py-3">{payment.itemName}</td>
                                        <td className="px-4 py-3">{payment.marketName}</td>
                                        <td className="px-4 py-3">৳{payment.amount}</td>
                                        <td className="px-4 py-3 text-blue-600 break-all">{payment.transactionId}</td>
                                        <td className="px-4 py-3">{new Date(payment.paidAt).toLocaleString()}</td>
                                        <td className="px-4 py-3 text-center">
                                            <button
                                                onClick={() => handleDelete(payment._id)}
                                                className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-xs transition"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Card View (Mobile) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden mt-4">
                        {payments.map((payment) => (
                            <div key={payment._id} className="bg-white rounded-lg shadow border p-4 flex flex-col">
                                <div className="mb-2">
                                    <p className="font-semibold text-gray-800">{payment.itemName}</p>
                                    <p className="text-sm text-gray-500">{payment.marketName}</p>
                                </div>
                                <p className="text-sm text-gray-600">৳{payment.amount}</p>
                                <p className="text-xs text-blue-600 break-all mt-1">{payment.transactionId}</p>
                                <p className="text-xs text-gray-400 mt-1">{new Date(payment.paidAt).toLocaleString()}</p>
                                <button
                                    onClick={() => handleDelete(payment._id)}
                                    className="mt-3 px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded text-sm transition"
                                >
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default PaymentHistory;
