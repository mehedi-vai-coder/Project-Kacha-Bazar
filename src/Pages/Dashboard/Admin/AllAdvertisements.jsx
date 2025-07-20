import React, { useEffect, useState } from "react";

import { toast } from "react-toastify";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";

const AllAdvertisements = () => {
    const axiosSecure = useAxiosSecure();
    const [ads, setAds] = useState([]);
    const [editingAd, setEditingAd] = useState(null);
    const [deletingAdId, setDeletingAdId] = useState(null);

    // Load all ads
    const fetchAds = async () => {
        try {
            const res = await axiosSecure.get("/advertisements");
            setAds(res.data);
        } catch {
            toast.error("❌ Failed to load ads");
        }
    };

    useEffect(() => {
        fetchAds();
    }, []);

    // Handle delete
    const handleDelete = async () => {
        try {
            const res = await axiosSecure.delete(`/advertisements/${deletingAdId}`);
            if (res.data.deletedCount > 0) {
                toast.success("🗑️ Advertisement deleted");
                setAds((prev) => prev.filter((ad) => ad._id !== deletingAdId));
                setDeletingAdId(null);
            }
        } catch {
            toast.error("❌ Delete failed");
        }
    };

    // Handle update submit
    const handleUpdate = async (e) => {
        e.preventDefault();
        const { _id, ...updatedAd } = editingAd;
        try {
            await axiosSecure.patch(`/advertisements/${_id}`, updatedAd);
            toast.success("✅ Advertisement updated");
            setEditingAd(null);
            fetchAds();
        } catch {
            toast.error("❌ Update failed");
        }
    };

    // Handle status change
    const handleStatusChange = async (id, newStatus) => {
        try {
            await axiosSecure.patch(`/advertisements/${id}`, { status: newStatus });
            toast.success("🔄 Status updated");
            fetchAds();
        } catch {
            toast.error("❌ Failed to update status");
        }
    };

    return (
        <div className="max-w-6xl mx-auto p-4">
            <h2 className="text-2xl font-bold mb-6">🛠️ All Advertisements (Admin)</h2>

            <div className="overflow-x-auto">
                <table className="table w-full">
                    <thead>
                        <tr className="bg-base-200 text-sm">
                            <th>Title</th>
                            <th>Description</th>
                            <th>Vendor</th>
                            <th>Status</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {ads.map((ad) => (
                            <tr key={ad._id}>
                                <td>{ad.title}</td>
                                <td>{ad.description}</td>
                                <td>{ad.vendorEmail}</td>
                                <td>
                                    <select
                                        value={ad.status}
                                        onChange={(e) => handleStatusChange(ad._id, e.target.value)}
                                        className="select select-bordered select-sm"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="approved">Approved</option>
                                        <option value="rejected">Rejected</option>
                                    </select>
                                </td>
                                <td className="flex gap-2 justify-center">
                                    <button
                                        onClick={() => setEditingAd(ad)}
                                        className="btn btn-sm btn-info text-white"
                                    >
                                        Update
                                    </button>
                                    <button
                                        onClick={() => setDeletingAdId(ad._id)}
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

            {/* Update Modal */}
            {editingAd && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
                    <div className="bg-white p-6 rounded-lg max-w-md w-full shadow-xl">
                        <h3 className="text-lg font-semibold mb-4">📝 Update Advertisement</h3>
                        <form onSubmit={handleUpdate} className="space-y-3">
                            <input
                                name="title"
                                value={editingAd.title}
                                onChange={(e) =>
                                    setEditingAd({ ...editingAd, title: e.target.value })
                                }
                                className="input input-bordered w-full"
                                required
                            />
                            <textarea
                                name="description"
                                value={editingAd.description}
                                onChange={(e) =>
                                    setEditingAd({ ...editingAd, description: e.target.value })
                                }
                                className="textarea textarea-bordered w-full"
                                required
                            />
                            <input
                                name="imageUrl"
                                value={editingAd.imageUrl}
                                onChange={(e) =>
                                    setEditingAd({ ...editingAd, imageUrl: e.target.value })
                                }
                                className="input input-bordered w-full"
                                required
                            />
                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    onClick={() => setEditingAd(null)}
                                    type="button"
                                    className="btn"
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deletingAdId && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
                    <div className="bg-white p-6 rounded-xl shadow-lg max-w-sm w-full space-y-4">
                        <h3 className="text-lg font-semibold">❗ Confirm Deletion</h3>
                        <p>Are you sure you want to delete this ad?</p>
                        <div className="flex justify-end gap-2">
                            <button onClick={() => setDeletingAdId(null)} className="btn">
                                Cancel
                            </button>
                            <button onClick={handleDelete} className="btn btn-error text-white">
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AllAdvertisements;
