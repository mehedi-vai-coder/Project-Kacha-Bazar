import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Swal from "sweetalert2"; // 🧠 SweetAlert2 import
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";
import useAuth from "../../../Hooks/useAuth";


const AddProduct = () => {
    const { user } = useAuth();
    // console.log(user)
    const [vendorEmail] = useState(user.email);
    const [vendorName] = useState(user.
        displayName
    );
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
                // optional: clear form after success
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
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded space-y-4">
            <h2 className="text-xl font-semibold">🛒 Add Product</h2>

            {/* ...rest same as your code: vendor info, inputs, etc. */}
            {/* Vendor Info */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block">📧 Vendor Email</label>
                    <input type="email" value={vendorEmail} readOnly className="input input-bordered w-full" />
                </div>
                <div>
                    <label className="block">🧑 Vendor Name</label>
                    <input type="text" value={vendorName} readOnly className="input input-bordered w-full" />
                </div>
            </div>

            {/* Market Info */}
            <div>
                <label className="block">🏪 Market Name</label>
                <input type="text" value={marketName} onChange={e => setMarketName(e.target.value)} required className="input input-bordered w-full" />
            </div>
            <div>
                <label className="block">📅 Date</label>
                <DatePicker selected={date} onChange={date => setDate(date)} className="input input-bordered w-full" />
            </div>
            <div>
                <label className="block">📝 Market Description</label>
                <textarea value={marketDescription} onChange={e => setMarketDescription(e.target.value)} required className="textarea textarea-bordered w-full" />
            </div>

            {/* Product Info */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block">🥦 Item Name</label>
                    <input type="text" value={itemName} onChange={e => setItemName(e.target.value)} required className="input input-bordered w-full" />
                </div>
                <div>
                    <label className="block">📄 Status</label>
                    <select value={status} onChange={e => setStatus(e.target.value)} className="select select-bordered w-full">
                        <option value="pending">Pending</option>
                        <option value="published">Published</option>
                    </select>
                </div>
            </div>

            {/* Image + Price */}
            <div>
                <label className="block">🖼️ Product Image (URL)</label>
                <input type="text" value={productImage} onChange={e => setProductImage(e.target.value)} required className="input input-bordered w-full" />
            </div>
            <div>
                <label className="block">💵 Price per Unit (৳)</label>
                <input type="number" value={pricePerUnit} onChange={e => setPricePerUnit(e.target.value)} required className="input input-bordered w-full" />
            </div>

            {/* Price History Add */}
            <div>
                <label className="block">📅 Add Price Entry (History)</label>
                <div className="flex gap-2">
                    <input type="number" placeholder="৳ Price" value={newPrice} onChange={e => setNewPrice(e.target.value)} className="input input-bordered w-full" />
                    <button type="button" onClick={handleAddPrice} className="btn btn-outline btn-primary">Add</button>
                </div>
                <ul className="mt-2 text-sm text-gray-600 list-disc list-inside">
                    {priceHistory.map((p, index) => (
                        <li key={index}>{p.date}: ৳{p.price}</li>
                    ))}
                </ul>
            </div>

            {/* Item Description */}
            <div>
                <label className="block">📝 Item Description (optional)</label>
                <textarea value={itemDescription} onChange={e => setItemDescription(e.target.value)} className="textarea textarea-bordered w-full" />
            </div>

            {/* Submit Button */}
            <button type="submit" className="btn btn-primary w-full">Submit Product</button>
        </form>
    );
};

export default AddProduct;
