import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";

const AdminAllProducts = () => {
    const axiosSecure = useAxiosSecure();
    const [allProducts, setAllProducts] = useState([]);
    const [deletingId, setDeletingId] = useState(null);
    const [editingProduct, setEditingProduct] = useState(null);
    const [updatedProduct, setUpdatedProduct] = useState({});

    useEffect(() => {
        axiosSecure.get("/products")
            .then(res => setAllProducts(res.data))
            .catch(() => toast.error("❌ Failed to fetch all products"));
    }, [axiosSecure]);

    const handleStatusUpdate = async (id, status) => {
        try {
            const res = await axiosSecure.patch(`/products/${id}`, { status });
            if (res.data.modifiedCount > 0) {
                toast.success(`✅ Product ${status}`);
                setAllProducts(prev => prev.map(p => p._id === id ? { ...p, status } : p));
            }
        } catch {
            toast.error("❌ Failed to update status");
        }
    };

    const handleDelete = async () => {
        try {
            const res = await axiosSecure.delete(`/products/${deletingId}`);
            if (res.data.deletedCount > 0) {
                toast.success("✅ Product deleted");
                setAllProducts(prev => prev.filter(p => p._id !== deletingId));
                setDeletingId(null);
            }
        } catch {
            toast.error("❌ Failed to delete product");
        }
    };

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
            <h2 className="text-2xl font-bold mb-6 text-center sm:text-left">🛒 All Vendor Products</h2>

            {/* Cards on small screens */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 sm:hidden">
                {allProducts.map(product => (
                    <div key={product._id} className="bg-white rounded-lg shadow p-4 flex flex-col justify-between hover:shadow-md transition">
                        <div>
                            <h3 className="font-semibold text-lg">{product.itemName}</h3>
                            <p className="text-sm text-gray-600">৳{product.pricePerUnit}</p>
                            <p className="text-sm text-gray-600">{product.marketName}</p>
                            <p className="text-xs text-gray-500 mb-2">{new Date(product.date).toLocaleDateString()}</p>
                            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium capitalize ${product.status === "approved"
                                ? "bg-green-100 text-green-700"
                                : product.status === "rejected"
                                    ? "bg-red-100 text-red-700"
                                    : "bg-yellow-100 text-yellow-700"
                                }`}>
                                {product.status}
                            </span>
                            <p className="text-xs text-gray-500 mt-1">{product.vendorName} ({product.vendorEmail})</p>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-4">
                            {product.status !== "approved" && (
                                <button
                                    onClick={() => handleStatusUpdate(product._id, "approved")}
                                    className="btn btn-xs btn-success"
                                >Approve</button>
                            )}
                            {product.status !== "rejected" && (
                                <button
                                    onClick={() => handleStatusUpdate(product._id, "rejected")}
                                    className="btn btn-xs btn-warning"
                                >Reject</button>
                            )}
                            <button
                                onClick={() => {
                                    setEditingProduct(product);
                                    setUpdatedProduct(product);
                                }}
                                className="btn btn-xs btn-info text-white"
                            >Update</button>
                            <button
                                onClick={() => setDeletingId(product._id)}
                                className="btn btn-xs btn-error text-white"
                            >Delete</button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Table for medium+ screens */}
            <div className="hidden sm:block overflow-x-auto">
                <table className="table w-full">
                    <thead>
                        <tr className="bg-base-200 text-sm">
                            <th>Item</th>
                            <th>Price</th>
                            <th>Market</th>
                            <th>Vendor</th>
                            <th>Status</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allProducts.map(product => (
                            <tr key={product._id}>
                                <td>{product.itemName}</td>
                                <td>৳{product.pricePerUnit}</td>
                                <td>{product.marketName}</td>
                                <td className="text-xs">{product.vendorName}<br />({product.vendorEmail})</td>
                                <td>
                                    <span className={`badge badge-sm capitalize ${product.status === "approved" ? "badge-success" :
                                        product.status === "rejected" ? "badge-error" :
                                            "badge-warning"
                                        }`}>{product.status}</span>
                                </td>
                                <td className="flex flex-wrap gap-1 justify-center">
                                    {product.status !== "approved" && (
                                        <button
                                            onClick={() => handleStatusUpdate(product._id, "approved")}
                                            className="btn btn-xs btn-success"
                                        >Approve</button>
                                    )}
                                    {product.status !== "rejected" && (
                                        <button
                                            onClick={() => handleStatusUpdate(product._id, "rejected")}
                                            className="btn btn-xs btn-warning"
                                        >Reject</button>
                                    )}
                                    <button
                                        onClick={() => {
                                            setEditingProduct(product);
                                            setUpdatedProduct(product);
                                        }}
                                        className="btn btn-xs btn-info text-white"
                                    >Update</button>
                                    <button
                                        onClick={() => setDeletingId(product._id)}
                                        className="btn btn-xs btn-error text-white"
                                    >Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Delete Modal */}
            {deletingId && (
                <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl p-6 space-y-4 shadow-xl max-w-sm w-full">
                        <h3 className="text-lg font-semibold text-red-600">❗ Confirm Deletion</h3>
                        <p>Are you sure you want to delete this product?</p>
                        <div className="flex justify-end gap-2">
                            <button onClick={() => setDeletingId(null)} className="btn btn-sm">Cancel</button>
                            <button onClick={handleDelete} className="btn btn-sm btn-error text-white">Delete</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Update Modal */}
            {editingProduct && (
                <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl space-y-4">
                        <h2 className="text-lg font-bold text-indigo-600">✏️ Update Product</h2>
                        <input
                            type="text"
                            value={updatedProduct.itemName}
                            onChange={(e) => setUpdatedProduct({ ...updatedProduct, itemName: e.target.value })}
                            className="input input-bordered w-full"
                            placeholder="Item Name"
                        />
                        <input
                            type="number"
                            value={updatedProduct.pricePerUnit}
                            onChange={(e) => setUpdatedProduct({ ...updatedProduct, pricePerUnit: Number(e.target.value) })}
                            className="input input-bordered w-full"
                            placeholder="Price per Unit"
                        />
                        <input
                            type="text"
                            value={updatedProduct.marketName}
                            onChange={(e) => setUpdatedProduct({ ...updatedProduct, marketName: e.target.value })}
                            className="input input-bordered w-full"
                            placeholder="Market Name"
                        />
                        <input
                            type="date"
                            value={new Date(updatedProduct.date).toISOString().split("T")[0]}
                            onChange={(e) => setUpdatedProduct({ ...updatedProduct, date: new Date(e.target.value) })}
                            className="input input-bordered w-full"
                        />
                        <div className="flex justify-end gap-2 pt-2">
                            <button onClick={() => setEditingProduct(null)} className="btn btn-sm">Cancel</button>
                            <button
                                onClick={async () => {
                                    try {
                                        const { _id, ...rest } = updatedProduct;
                                        const updated = { ...rest, date: new Date(rest.date).toISOString() };
                                        const res = await axiosSecure.patch(`/products/${editingProduct._id}`, updated);
                                        if (res.data.acknowledged) {
                                            toast.success("✅ Product updated successfully");
                                            setAllProducts(prev => prev.map(p => p._id === editingProduct._id ? { ...p, ...updated } : p));
                                            setEditingProduct(null);
                                        } else {
                                            toast.error("❌ No change was made.");
                                        }
                                    } catch (err) {
                                        toast.error("❌ Update failed", err);
                                    }
                                }}
                                className="btn btn-sm btn-primary"
                            >Save Changes</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminAllProducts;
