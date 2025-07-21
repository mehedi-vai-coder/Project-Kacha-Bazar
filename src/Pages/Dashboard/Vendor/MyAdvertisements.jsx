import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";
import useAuth from "../../../Hooks/useAuth";

const MyAdvertisements = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const [ads, setAds] = useState([]);
    const [editingAd, setEditingAd] = useState(null);
    const [deletingAdId, setDeletingAdId] = useState(null);

    useEffect(() => {
        if (user?.email) {
            axiosSecure.get(`/advertisements?vendor=${user.email}`)
                .then(res => setAds(res.data))
                .catch(() => toast.error("❌ Failed to fetch advertisements"));
        }
    }, [axiosSecure, user]);

    const handleDelete = async () => {
        try {
            const res = await axiosSecure.delete(`/advertisements/${deletingAdId}`);
            if (res.data.deletedCount > 0) {
                toast.success("✅ Advertisement deleted");
                setAds(prev => prev.filter(ad => ad._id !== deletingAdId));
                setDeletingAdId(null);
            }
        } catch {
            toast.error("❌ Delete failed");
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        const { _id, ...updatedAd } = editingAd;
        try {
            await axiosSecure.patch(`/advertisements/${_id}`, updatedAd);
            toast.success("✅ Advertisement updated");
            setEditingAd(null);
            const res = await axiosSecure.get(`/advertisements?vendor=${user.email}`);
            setAds(res.data);
        } catch {
            toast.error("❌ Update failed");
        }
    };

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
            <h2 className="text-2xl font-bold mb-6 text-center sm:text-left">📢 My Advertisements</h2>

            {ads.length === 0 ? (
                <p className="text-gray-500 text-center">No advertisements found. Start adding now!</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {ads.map(ad => (
                        <div key={ad._id} className="bg-white rounded-xl shadow p-4 flex flex-col justify-between">
                            <div>
                                <h3 className="text-lg font-semibold mb-2">{ad.title}</h3>
                                <p className="text-gray-600 mb-2 text-sm">{ad.description}</p>
                                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${ad.status === "approved" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                                    {ad.status}
                                </span>
                            </div>
                            <div className="flex justify-end gap-2 mt-4">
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
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Update Modal */}
            {editingAd && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center overflow-auto p-4">
                    <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative">
                        <button
                            onClick={() => setEditingAd(null)}
                            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
                        >
                            &times;
                        </button>
                        <h3 className="text-lg font-semibold mb-4">📝 Update Advertisement</h3>
                        <form onSubmit={handleUpdate} className="space-y-4">
                            <div>
                                <label className="block mb-1 text-sm">Title</label>
                                <input
                                    type="text"
                                    value={editingAd.title}
                                    onChange={(e) => setEditingAd({ ...editingAd, title: e.target.value })}
                                    className="input input-bordered w-full"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block mb-1 text-sm">Description</label>
                                <textarea
                                    value={editingAd.description}
                                    onChange={(e) => setEditingAd({ ...editingAd, description: e.target.value })}
                                    className="textarea textarea-bordered w-full"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block mb-1 text-sm">Image URL</label>
                                <input
                                    type="text"
                                    value={editingAd.imageUrl}
                                    onChange={(e) => setEditingAd({ ...editingAd, imageUrl: e.target.value })}
                                    className="input input-bordered w-full"
                                    required
                                />
                                {editingAd.imageUrl && (
                                    <img
                                        src={editingAd.imageUrl}
                                        alt="Preview"
                                        className="mt-2 w-full rounded shadow max-h-48 object-contain"
                                    />
                                )}
                            </div>
                            <div className="flex justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() => setEditingAd(null)}
                                    className="btn"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                >
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Modal */}
            {deletingAdId && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-lg w-full max-w-sm p-6">
                        <h3 className="text-lg font-semibold mb-4">❗ Confirm Deletion</h3>
                        <p className="text-sm text-gray-600 mb-6">Are you sure you want to delete this advertisement? This action cannot be undone.</p>
                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => setDeletingAdId(null)}
                                className="btn"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                className="btn btn-error text-white"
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

export default MyAdvertisements;
