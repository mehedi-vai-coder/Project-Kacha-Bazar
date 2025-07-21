import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";
import useAuth from "../../../Hooks/useAuth";

const AddProduct = () => {
    const { user } = useAuth();
    const [vendorEmail] = useState(user.email);
    const [vendorName] = useState(user.displayName);
    const [marketName, setMarketName] = useState("");
    const [marketDescription, setMarketDescription] = useState("");
    const [date, setDate] = useState(new Date());
    const [itemName, setItemName] = useState("");
    const [status, setStatus] = useState("pending");
    const [productImage, setProductImage] = useState("");
    const [pricePerUnit, setPricePerUnit] = useState("");
    const [itemDescription, setItemDescription] = useState("");
    const [priceHistory, setPriceHistory] = useState([]);
    const [newPrice, setNewPrice] = useState("");
    const axiosSecure = useAxiosSecure();

    const handleAddPrice = () => {
        if (!newPrice) return;
        const today = new Date().toISOString().split("T")[0];
        setPriceHistory([...priceHistory, { date: today, price: parseFloat(newPrice) }]);
        setNewPrice("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const productData = {
            vendorEmail,
            vendorName,
            marketName,
            marketDescription,
            date: date.toISOString(),
            itemName,
            status,
            productImage,
            pricePerUnit: parseFloat(pricePerUnit),
            prices: priceHistory,
            itemDescription,
        };

        try {
            const res = await axiosSecure.post("/products", productData);
            if (res.data.insertedId) {
                Swal.fire({
                    icon: "success",
                    title: "Product Added!",
                    text: "Your product has been successfully submitted.",
                    confirmButtonColor: "#6366F1",
                });
                setMarketName("");
                setMarketDescription("");
                setItemName("");
                setStatus("pending");
                setProductImage("");
                setPricePerUnit("");
                setItemDescription("");
                setPriceHistory([]);
                setDate(new Date());
            }
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Something went wrong while adding product!",
                confirmButtonColor: "#EF4444",
            });
            console.error("Error:", error);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-3xl mx-auto p-6 sm:p-8 bg-white rounded-2xl shadow space-y-6"
        >
            <h2 className="text-2xl font-bold text-gray-800 mb-2">🛒 Add New Product</h2>
            <p className="text-gray-500 text-sm">Fill in the details to add a product to the marketplace.</p>

            {/* Vendor Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="block mb-1 text-sm text-gray-600">📧 Vendor Email</label>
                    <input
                        type="email"
                        value={vendorEmail}
                        readOnly
                        className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
                    />
                </div>
                <div>
                    <label className="block mb-1 text-sm text-gray-600">🧑 Vendor Name</label>
                    <input
                        type="text"
                        value={vendorName}
                        readOnly
                        className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
                    />
                </div>
            </div>

            {/* Market Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="block mb-1 text-sm text-gray-600">🏪 Market Name</label>
                    <input
                        type="text"
                        value={marketName}
                        onChange={e => setMarketName(e.target.value)}
                        required
                        placeholder="e.g., Karwan Bazar"
                        className="input input-bordered w-full"
                    />
                </div>
                <div>
                    <label className="block mb-1 text-sm text-gray-600">📅 Market Date</label>
                    <DatePicker
                        selected={date}
                        onChange={date => setDate(date)}
                        className="input input-bordered w-full"
                    />
                </div>
            </div>

            <div>
                <label className="block mb-1 text-sm text-gray-600">📝 Market Description</label>
                <textarea
                    value={marketDescription}
                    onChange={e => setMarketDescription(e.target.value)}
                    required
                    placeholder="Brief about the market event..."
                    className="textarea textarea-bordered w-full"
                />
            </div>

            {/* Product Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="block mb-1 text-sm text-gray-600">🥦 Item Name</label>
                    <input
                        type="text"
                        value={itemName}
                        onChange={e => setItemName(e.target.value)}
                        required
                        placeholder="e.g., Fresh Tomatoes"
                        className="input input-bordered w-full"
                    />
                </div>
                <div>
                    <label className="block mb-1 text-sm text-gray-600">📄 Status</label>
                    <select
                        value={status}
                        onChange={e => setStatus(e.target.value)}
                        className="select select-bordered w-full"
                    >
                        <option value="pending">Pending</option>
                        <option value="published">Published</option>
                    </select>
                </div>
            </div>

            {/* Image + Price */}
            <div>
                <label className="block mb-1 text-sm text-gray-600">🖼️ Product Image URL</label>
                <input
                    type="text"
                    value={productImage}
                    onChange={e => setProductImage(e.target.value)}
                    required
                    placeholder="https://..."
                    className="input input-bordered w-full"
                />
            </div>
            <div>
                <label className="block mb-1 text-sm text-gray-600">💵 Price per Unit (৳)</label>
                <input
                    type="number"
                    value={pricePerUnit}
                    onChange={e => setPricePerUnit(e.target.value)}
                    required
                    placeholder="e.g., 120"
                    className="input input-bordered w-full"
                />
            </div>

            {/* Price History */}
            <div>
                <label className="block mb-1 text-sm text-gray-600">📈 Add Price History</label>
                <div className="flex gap-2">
                    <input
                        type="number"
                        placeholder="৳ Price"
                        value={newPrice}
                        onChange={e => setNewPrice(e.target.value)}
                        className="input input-bordered flex-1"
                    />
                    <button
                        type="button"
                        onClick={handleAddPrice}
                        className="btn btn-outline btn-primary"
                    >
                        Add
                    </button>
                </div>
                {priceHistory.length > 0 && (
                    <ul className="mt-2 text-sm text-gray-600 list-disc list-inside">
                        {priceHistory.map((p, idx) => (
                            <li key={idx}>{p.date}: ৳{p.price}</li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Item Description */}
            <div>
                <label className="block mb-1 text-sm text-gray-600">📝 Item Description (optional)</label>
                <textarea
                    value={itemDescription}
                    onChange={e => setItemDescription(e.target.value)}
                    placeholder="Additional details about the product..."
                    className="textarea textarea-bordered w-full"
                />
            </div>

            {/* Submit */}
            <button type="submit" className="btn btn-primary w-full">
                Submit Product
            </button>
        </form>
    );
};

export default AddProduct;
