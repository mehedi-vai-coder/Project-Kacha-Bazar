import React, { useEffect, useState } from "react";
import useAuth from "../../../Hooks/useAuth";
import { toast } from "react-toastify";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";

const Watchlist = () => {
    const { user, loading } = useAuth();
    const axiosSecure = useAxiosSecure();
    const [watchlist, setWatchlist] = useState([]);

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
        try {
            const res = await axiosSecure.delete(`/watchlist?productId=${productId}&userEmail=${user.email}`);
            if (res.data.deletedCount > 0) {
                toast.success("Removed from watchlist");
                setWatchlist((prev) => prev.filter((item) => item.productId !== productId));
            } else {
                toast.error("Failed to remove");
            }
        } catch (err) {
            toast.error("Something went wrong");
            console.error(err);
        }
    };

    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold mb-4">📌 My Watchlist</h2>
            {watchlist.length === 0 ? (
                <p>No products in your watchlist.</p>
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
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {watchlist.map((item) => (
                                <tr key={item.productId}>
                                    <td>
                                        <img src={item.image} alt={item.itemName} className="w-12 h-12 rounded" />
                                    </td>
                                    <td>{item.itemName}</td>
                                    <td>{item.marketName}</td>
                                    <td>৳{item.price}</td>
                                    <td>{item.date}</td>
                                    <td>
                                        <button
                                            onClick={() => handleDelete(item.productId)}
                                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                                        >
                                            Delete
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
