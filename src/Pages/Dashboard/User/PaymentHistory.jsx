import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";
import useAuth from "../../../Hooks/useAuth";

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

    return (
        <div className="p-6">
            <h2 className="text-xl font-bold mb-4">💳 My Payment History</h2>

            {payments.length === 0 ? (
                <p>No payment records found.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                        <thead>
                            <tr className="bg-base-200">
                                <th>#</th>
                                <th>Item</th>
                                <th>Market</th>
                                <th>Amount (৳)</th>
                                <th>Transaction ID</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {payments.map((payment, index) => (
                                <tr key={payment._id}>
                                    <td>{index + 1}</td>
                                    <td>{payment.itemName}</td>
                                    <td>{payment.marketName}</td>
                                    <td>৳{payment.amount}</td>
                                    <td className="text-sm text-blue-600">{payment.transactionId}</td>
                                    <td>{new Date(payment.paidAt).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default PaymentHistory;
