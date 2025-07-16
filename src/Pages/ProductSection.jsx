import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import useAuth from "../Hooks/useAuth";
import useAxiosSecure from "../Hooks/UseAxiosSecure";

const ProductSection = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();
    const [approvedProducts, setApprovedProducts] = useState([]);

    useEffect(() => {
        axiosSecure.get("/approved-products")
            .then(res => {
                // const today = new Date().toISOString().split("T")[0];
                const filtered = res.data
                    .filter(p => p.status === "approved")
                    .sort((a, b) => new Date(b.date) - new Date(a.date))
                    .slice(0, 6); // limit to 6

                setApprovedProducts(filtered);
            });
    }, [axiosSecure]);

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold mb-6">🛒 Market Highlights</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {approvedProducts.map((product, index) => (
                    <motion.div
                        key={product._id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-all"
                    >
                        {/* Image */}
                        <div className="h-40 flex justify-center items-center overflow-hidden rounded mb-3 bg-gray-50">
                            <img src={product.productImage} alt={product.itemName} className="object-contain h-full" />
                        </div>

                        {/* Info */}
                        <h3 className="text-sm font-bold text-indigo-600">{product.marketName}</h3>
                        <p className="text-xs text-gray-500 mb-2">
                            📅 {new Date(product.date).toLocaleDateString()}
                        </p>

                        {/* Item List */}
                        <div className="text-sm mb-2">
                            <p className="font-medium">
                                🧅 {product.itemName} — <span className="text-green-600 font-semibold">৳{product.pricePerUnit}/kg</span>
                            </p>
                        </div>

                        {/* Description (optional) */}
                        {product.itemDescription && (
                            <p className="text-xs text-gray-500 mb-2">{product.itemDescription}</p>
                        )}

                        {/* View Button */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                                user
                                    ? navigate(`/details/${product._id}`)
                                    : navigate("/login")
                            }
                            className="btn btn-outline btn-primary btn-sm w-full"
                        >
                            🔍 View Details
                        </motion.button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default ProductSection;
