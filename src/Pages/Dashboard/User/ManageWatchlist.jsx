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
                .then((res) => {
                    setWatchlist(res.data);
                })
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
        <div className="p-4">
            <h2 className="text-xl font-semibold mb-4">📌 My Watchlist</h2>

            {watchlist.length === 0 ? (
                <div className="text-gray-500">No products in your watchlist.</div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table w-full border">
                        <thead className="bg-gray-100">
                            <tr>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Market</th>
                                <th>Price</th>
                                <th>Date</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {watchlist.map((item) => (
                                <tr key={item.productId}>
                                    <td>
                                        <img
                                            src={item.image}
                                            alt={item.itemName}
                                            className="w-12 h-12 rounded"
                                        />
                                    </td>
                                    <td>{item.itemName}</td>
                                    <td>{item.marketName}</td>
                                    <td>৳{item.price}</td>
                                    <td>{item.date}</td>
                                    <td className="flex flex-col md:flex-row gap-2 justify-center">
                                        <button
                                            onClick={() => navigate("/products")}
                                            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                                        >
                                            ➕ Add More
                                        </button>
                                        <button
                                            onClick={() => handleDelete(item.productId)}
                                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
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
        </div>
    );
};

export default Watchlist;
