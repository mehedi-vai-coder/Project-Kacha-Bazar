import React, { useEffect, useState } from "react";
import useAuth from "../../../Hooks/useAuth";
import { toast } from "react-toastify";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const Watchlist = () => {
    const { user, loading } = useAuth();
    const axiosSecure = useAxiosSecure();
    const [watchlist, setWatchlist] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && user?.email) {
            axiosSecure
                .get(`/watchlist-all?userEmail=${user.email}`)
                .then((res) => setWatchlist(res.data))
                .catch((err) => {
                    toast.error("Failed to load watchlist.");
                    console.error(err);
                });
        }
    }, [user, loading, axiosSecure]);

    const handleDelete = async (productId) => {
        const confirm = await Swal.fire({
            title: "Are you sure?",
            text: "You want to remove this item from your watchlist?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, remove it!",
        });

        if (confirm.isConfirmed) {
            try {
                const res = await axiosSecure.delete(
                    `/watchlist?productId=${productId}&userEmail=${user.email}`
                );
                if (res.data.deletedCount > 0) {
                    toast.success("Removed from watchlist");
                    setWatchlist((prev) =>
                        prev.filter((item) => item.productId !== productId)
                    );
                } else {
                    toast.error("Failed to remove from watchlist");
                }
            } catch (err) {
                toast.error("Something went wrong");
                console.error(err);
            }
        }
    };

    return (
        <div className="p-4 md:p-6 max-w-6xl mx-auto">
            <h2 className="text-xl md:text-2xl font-semibold mb-4 text-gray-800">
                📌 My Watchlist
            </h2>

            {watchlist.length === 0 ? (
                <div className="text-gray-500 text-center py-10">
                    No products in your watchlist.
                </div>
            ) : (
                <div className="hidden md:block overflow-x-auto rounded-lg shadow-sm border bg-white">
                    <table className="min-w-full divide-y divide-gray-200 text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-2 text-left font-medium text-gray-600">Image</th>
                                <th className="px-4 py-2 text-left font-medium text-gray-600">Name</th>
                                <th className="px-4 py-2 text-left font-medium text-gray-600">Market</th>
                                <th className="px-4 py-2 text-left font-medium text-gray-600">Price</th>
                                <th className="px-4 py-2 text-left font-medium text-gray-600">Date</th>
                                <th className="px-4 py-2 text-center font-medium text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {watchlist.map((item) => (
                                <tr key={item.productId}>
                                    <td className="px-4 py-3">
                                        <img
                                            src={item.image}
                                            alt={item.itemName}
                                            className="w-14 h-14 object-cover rounded-md"
                                        />
                                    </td>
                                    <td className="px-4 py-3">{item.itemName}</td>
                                    <td className="px-4 py-3">{item.marketName}</td>
                                    <td className="px-4 py-3">৳{item.price}</td>
                                    <td className="px-4 py-3">{item.date}</td>
                                    <td className="px-4 py-3 flex gap-2 justify-center">
                                        <button
                                            onClick={() => navigate("/products")}
                                            className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded transition"
                                        >
                                            ➕ Add More
                                        </button>
                                        <button
                                            onClick={() => handleDelete(item.productId)}
                                            className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded transition"
                                        >
                                            ❌ Remove
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Mobile Cards */}
            {watchlist.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden mt-4">
                    {watchlist.map((item) => (
                        <div
                            key={item.productId}
                            className="bg-white rounded-lg shadow border p-4 flex flex-col"
                        >
                            <div className="flex items-center gap-4 mb-3">
                                <img
                                    src={item.image}
                                    alt={item.itemName}
                                    className="w-16 h-16 rounded object-cover"
                                />
                                <div>
                                    <p className="font-semibold text-gray-800">{item.itemName}</p>
                                    <p className="text-sm text-gray-500">{item.marketName}</p>
                                    <p className="text-sm text-gray-600">৳{item.price}</p>
                                    <p className="text-xs text-gray-400">{item.date}</p>
                                </div>
                            </div>
                            <div className="flex gap-2 mt-auto">
                                <button
                                    onClick={() => navigate("/products")}
                                    className="flex-1 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm transition"
                                >
                                    ➕ Add More
                                </button>
                                <button
                                    onClick={() => handleDelete(item.productId)}
                                    className="flex-1 px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded text-sm transition"
                                >
                                    ❌ Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Watchlist;
