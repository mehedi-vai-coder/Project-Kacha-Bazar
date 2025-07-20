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
            console.log("Submitted Advertisement:", res.data);
            toast.success("✅ Advertisement submitted!");
            setFormData({ title: "", description: "", imageUrl: "", status: "pending" });
        } catch (error) {
            console.log("Ad Submit Error:", error);
            toast.error("❌ Failed to submit ad");
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-4">
            <h2 className="text-2xl font-bold mb-6">📢 Add New Advertisement</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Advertisement Title"
                    className="input input-bordered w-full"
                    required
                />
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Short Description"
                    className="textarea textarea-bordered w-full"
                    required
                />
                <input
                    name="imageUrl"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    placeholder="Image URL"
                    className="input input-bordered w-full"
                    required
                />
                <button type="submit" className="btn btn-primary w-full">
                    Submit Advertisement
                </button>
            </form>
        </div>
    );
};

export default AddAdvertisement;
