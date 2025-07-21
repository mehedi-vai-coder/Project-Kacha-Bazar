// UpdateProduct.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { toast } from "react-toastify";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";


const UpdateProduct = () => {
    const { id } = useParams();
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();
    const [formData, setFormData] = useState(null);

    useEffect(() => {
        axiosSecure.get(`/products/${id}`)
            .then(res => {
                const { _id, ...rest } = res.data; // 🧽 remove _id
                setFormData(rest); // ✅ Only keep editable fields
            })
            .catch(() => toast.error("❌ Failed to load product"));
    }, [axiosSecure, id]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axiosSecure.patch(`/products/${id}`, formData);
            toast.success("✅ Product updated successfully");
            navigate("/vendor/myproducts");
        } catch {
            toast.error("❌ Failed to update product");
        }
    };

    if (!formData) return <div className="text-center py-10">Loading...</div>;

    return (
        <div className="max-w-3xl mx-auto p-4 mt-20">
            <h2 className="text-2xl font-bold mb-6">✏️ Update Product</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    name="itemName"
                    value={formData.itemName}
                    onChange={handleChange}
                    placeholder="Item Name"
                    className="input input-bordered w-full"
                    required
                />
                <input
                    name="pricePerUnit"
                    value={formData.pricePerUnit}
                    onChange={handleChange}
                    placeholder="Price per Unit"
                    className="input input-bordered w-full"
                    required
                />
                <input
                    name="marketName"
                    value={formData.marketName}
                    onChange={handleChange}
                    placeholder="Market Name"
                    className="input input-bordered w-full"
                    required
                />
                <textarea
                    name="marketDescription"
                    value={formData.marketDescription}
                    onChange={handleChange}
                    placeholder="Market Description"
                    className="textarea textarea-bordered w-full"
                ></textarea>
                <input
                    type="date"
                    name="date"
                    value={formData.date?.split("T")[0] || ""}
                    onChange={handleChange}
                    className="input input-bordered w-full"
                    required
                />
                <input
                    name="productImage"
                    value={formData.productImage}
                    onChange={handleChange}
                    placeholder="Product Image URL"
                    className="input input-bordered w-full"
                />
                <textarea
                    name="itemDescription"
                    value={formData.itemDescription}
                    onChange={handleChange}
                    placeholder="Item Description"
                    className="textarea textarea-bordered w-full"
                ></textarea>

                <button type="submit" className="btn btn-primary w-full">Update Product</button>
            </form>
        </div>
    );
};

export default UpdateProduct;
