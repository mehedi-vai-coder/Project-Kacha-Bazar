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

    useEffect(() => {
        if (user?.email) {
            axiosSecure.get(`/products?vendorEmail=${user.email}`)
                .then(res => setMyProducts(res.data))
                .catch(() => toast.error("❌ Failed to fetch your products"));
        }
    }, [user, axiosSecure]);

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
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
            <h2 className="text-2xl font-bold mb-6 text-center sm:text-left">📦 My Submitted Products</h2>

            {myProducts.length === 0 ? (
                <p className="text-gray-500 text-center">No products found. Submit your products to see them here.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {myProducts.map(product => (
                        <div
                            key={product._id}
                            className="bg-white rounded-xl shadow p-4 flex flex-col justify-between hover:shadow-md transition"
                        >
                            <div>
                                <h3 className="text-lg font-semibold mb-1">{product.itemName}</h3>
                                <p className="text-sm text-gray-600 mb-1">৳ {product.pricePerUnit}</p>
                                <p className="text-sm text-gray-600 mb-1">{product.marketName}</p>
                                <p className="text-xs text-gray-500 mb-2">
                                    {new Date(product.date).toLocaleDateString()}
                                </p>
                                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium capitalize ${product.status === "approved"
                                    ? "bg-green-100 text-green-700"
                                    : product.status === "rejected"
                                        ? "bg-red-100 text-red-700"
                                        : "bg-yellow-100 text-yellow-700"
                                    }`}>
                                    {product.status}
                                </span>
                            </div>
                            <div className="flex justify-end gap-2 mt-4">
                                <button
                                    onClick={() => navigate(`/update-product/${product._id}`)}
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
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {deletingId && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl p-6 space-y-4 shadow-lg w-full max-w-sm">
                        <h3 className="text-lg font-semibold">❗ Confirm Deletion</h3>
                        <p className="text-sm text-gray-600">Are you sure you want to delete this product? This action cannot be undone.</p>
                        <div className="flex justify-end gap-2 pt-2">
                            <button
                                onClick={() => setDeletingId(null)}
                                className="btn btn-sm"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                className="btn btn-sm btn-error text-white"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyProducts;
