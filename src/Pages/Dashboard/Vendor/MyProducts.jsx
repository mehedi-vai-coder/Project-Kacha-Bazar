import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import useAuth from "../../../Hooks/useAuth";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";


const MyProducts = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();
    const [myProducts, setMyProducts] = useState([]);
    const [deletingId, setDeletingId] = useState(null);

    // Fetch vendor-specific products
    useEffect(() => {
        if (user?.email) {
            axiosSecure.get(`/products?vendorEmail=${user.email}`)
                .then(res => setMyProducts(res.data))
                .catch(() => toast.error("Failed to fetch your products"));
        }
    }, [user, axiosSecure]);

    // Delete product
    const handleDelete = async () => {
        try {
            const res = await axiosSecure.delete(`/products/${deletingId}`);
            if (res.data?.deletedCount > 0) {
                toast.success("✅ Product deleted successfully");
                setMyProducts(prev => prev.filter(p => p._id !== deletingId));
                setDeletingId(null);
            }
        } catch {
            toast.error("❌ Failed to delete product");
        }
    };

    return (
        <div className="max-w-6xl mx-auto p-4">
            <h2 className="text-2xl font-bold mb-6">📦 My Submitted Products</h2>

            <div className="overflow-x-auto">
                <table className="table w-full">
                    <thead>
                        <tr className="bg-base-200 text-sm">
                            <th>Item</th>
                            <th>Price (৳)</th>
                            <th>Market</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {myProducts.map(product => (
                            <tr key={product._id} className="hover">
                                <td>{product.itemName}</td>
                                <td>{product.pricePerUnit}</td>
                                <td>{product.marketName}</td>
                                <td>{new Date(product.date).toLocaleDateString()}</td>
                                <td>
                                    <span className={`badge badge-sm capitalize ${product.status === "approved" ? "badge-success" :
                                        product.status === "rejected" ? "badge-error" :
                                            "badge-warning"
                                        }`}>
                                        {product.status}
                                    </span>
                                </td>
                                <td className="flex gap-2 justify-center">
                                    <button
                                        onClick={() => navigate(`/vendor/update-product/${product._id}`)}
                                        className="btn btn-sm btn-info text-white"
                                    >
                                        Update
                                    </button>
                                    <button
                                        onClick={() => setDeletingId(product._id)}
                                        className="btn btn-sm btn-error text-white"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Delete Confirmation Modal */}
            {deletingId && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
                    <div className="bg-white rounded-xl p-6 space-y-4 shadow-lg max-w-sm w-full">
                        <h3 className="text-lg font-semibold">❗ Confirm Deletion</h3>
                        <p>Are you sure you want to delete this product?</p>
                        <div className="flex justify-end gap-2">
                            <button onClick={() => setDeletingId(null)} className="btn btn-sm">Cancel</button>
                            <button onClick={handleDelete} className="btn btn-sm btn-error text-white">Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyProducts;
