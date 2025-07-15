import React from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../Hooks/useAuth";

const MyOrderList = () => {
    const navigate = useNavigate();
    const { products, getCartCount, cartItems } = useAuth();
    console.log()
    return (
        <div className="overflow-x-auto mt-10">
            <h2 className="text-2xl font-bold mb-4">📦 My Order List</h2>

            <table className="table w-full border border-gray-200">
                <thead className="bg-gray-100 text-gray-700">
                    <tr>
                        <th>Product Name</th>
                        <th>Market Name</th>
                        <th>Price</th>
                        <th>Date</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((item, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                            <td>{item.productName}</td>
                            <td>{item.marketName}</td>
                            <td>৳{item.price}</td>
                            <td>{new Date(item.date).toLocaleDateString()}</td>
                            <td>
                                <button
                                    className="btn btn-sm btn-outline text-blue-500"
                                    onClick={() => navigate(`/product/${item.id}`)}
                                >
                                    🔍 View Details
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default MyOrderList;
