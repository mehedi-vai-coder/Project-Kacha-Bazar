import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import useAuth from "../Hooks/useAuth";
import useAxiosSecure from "../Hooks/UseAxiosSecure";

const AllProducts = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();

    const [products, setProducts] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [sortOrder, setSortOrder] = useState("");
    const [dateFilter, setDateFilter] = useState("");

    useEffect(() => {
        axiosSecure.get("/products").then(res => {
            const approvedProducts = res.data.filter(p => p.status === "approved");
            setProducts(approvedProducts);
            setFiltered(approvedProducts);
        });
    }, [axiosSecure]);

    useEffect(() => {
        let sorted = [...products];
        if (sortOrder === "low-high") {
            sorted.sort((a, b) => a.pricePerUnit - b.pricePerUnit);
        } else if (sortOrder === "high-low") {
            sorted.sort((a, b) => b.pricePerUnit - a.pricePerUnit);
        }
        setFiltered(sorted);
    }, [sortOrder, products]);

    useEffect(() => {
        if (dateFilter) {
            const filteredByDate = products.filter(
                p => new Date(p.date).toISOString().split("T")[0] === dateFilter
            );
            setFiltered(filteredByDate);
        } else {
            setFiltered(products);
        }
    }, [dateFilter, products]);

    return (
        <div className="max-w-7xl mx-auto px-4 py-6 pt-20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h1 className="text-2xl font-bold">📦 All Market Products</h1>
                <div className="flex flex-wrap gap-3">
                    {/* Sort By Dropdown */}
                    <select
                        onChange={(e) => setSortOrder(e.target.value)}
                        className="border border-gray-300 bg-white text-gray-700 text-sm rounded-xl px-4 py-2 shadow-sm hover:shadow-md transition duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                        <option value="">Sort By</option>
                        <option value="low-high">Price: Low to High</option>
                        <option value="high-low">Price: High to Low</option>
                    </select>

                    {/* Date Filter */}
                    <input
                        type="date"
                        value={dateFilter}
                        onChange={(e) => setDateFilter(e.target.value)}
                        className="border border-gray-300 bg-white text-gray-700 text-sm rounded-xl px-4 py-2 shadow-sm hover:shadow-md transition duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filtered.map((product, index) => (
                    <motion.div
                        key={product._id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border rounded-xl bg-white p-4 shadow hover:shadow-md transition-all duration-200 group"
                    >
                        <div className="w-full h-40 flex justify-center items-center overflow-hidden rounded-lg mb-3">
                            <img src={product.productImage} alt={product.itemName} className="object-contain h-full" />
                        </div>

                        <p className="text-xs text-gray-500 mb-1">Vegetables</p>
                        <h2 className="text-base font-semibold text-gray-800 mb-1">{product.itemName}</h2>

                        <div className="flex items-center gap-2 text-primary text-lg font-bold mb-2">
                            ৳{product.pricePerUnit}
                            <span className="line-through text-gray-400 text-sm">
                                ৳{product.pricePerUnit + 5}
                            </span>
                        </div>

                        <div className="text-xs text-gray-500 mb-1">
                            📅 {new Date(product.date).toLocaleDateString()}
                        </div>

                        <div className="text-xs text-gray-500 mb-2">
                            🏪 {product.marketName} <br />
                            👨‍🌾 {product.vendorName}
                        </div>

                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            whileHover={{ scale: 1.03 }}
                            onClick={() => user ? navigate(`/details/${product._id}`) : navigate("/login")}
                            className="btn btn-outline btn-primary btn-sm w-full group-hover:shadow"
                        >
                            🔍 View Details
                        </motion.button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default AllProducts;
