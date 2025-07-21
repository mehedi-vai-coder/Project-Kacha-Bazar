import React, { useState } from "react";
import { toast } from "react-toastify";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";
import useAuth from "../../../Hooks/useAuth";

const AddAdvertisement = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        imageUrl: "",
        status: "pending",
        vendor: user.email
    });

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            const res = await axiosSecure.post("/advertisements", formData);
            toast.success("✅ Advertisement submitted!", res);
            setFormData({
                title: "",
                description: "",
                imageUrl: "",
                status: "pending",
                vendor: user.email
            });
        } catch (error) {
            console.error("Ad Submit Error:", error);
            toast.error("❌ Failed to submit advertisement.");
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6 sm:p-8 bg-white rounded-2xl shadow space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-800">📢 Add New Advertisement</h2>
                <p className="text-gray-500 text-sm mt-1">Fill in the details below to post your advertisement.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block mb-1 text-sm text-gray-600">📝 Title</label>
                    <input
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Advertisement Title (e.g., Summer Sale 2025)"
                        className="input input-bordered w-full"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-1 text-sm text-gray-600">🗒️ Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Brief description of the advertisement"
                        className="textarea textarea-bordered w-full"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-1 text-sm text-gray-600">🖼️ Image URL</label>
                    <input
                        name="imageUrl"
                        value={formData.imageUrl}
                        onChange={handleChange}
                        placeholder="https://example.com/image.jpg"
                        className="input input-bordered w-full"
                        required
                    />
                    {formData.imageUrl && (
                        <img
                            src={formData.imageUrl}
                            alt="Ad Preview"
                            className="mt-3 rounded shadow max-h-48 object-contain w-full"
                        />
                    )}
                </div>

                <button
                    type="submit"
                    className="btn btn-primary w-full"
                >
                    🚀 Submit Advertisement
                </button>
            </form>
        </div>
    );
};

export default AddAdvertisement;
