import { useEffect, useState } from "react";
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const AllProducts = () => {
    const [products, setProducts] = useState([]);
    const [selectedDate, setSelectedDate] = useState(null);
    const [sortOrder, setSortOrder] = useState("asc");

    const fetchProducts = async () => {
        const queryParams = {
            sort: sortOrder,
        };

        if (selectedDate) {
            const dateStr = selectedDate.toISOString().split("T")[0];
            queryParams.date = dateStr;
        }

        try {
            const res = await axios.get("http://localhost:5000/api/products", {
                params: queryParams,
            });
            setProducts(res.data);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [selectedDate, sortOrder]);

    return (
        <div className="flex flex-col lg:flex-row gap-6 p-4">

            {/* 🔍 Sidebar Filter & Sort */}
            <div className="lg:w-1/4 w-full bg-white p-4 rounded-xl shadow space-y-6 sticky top-6 h-fit">
                <h2 className="text-xl font-bold text-green-600">🧭 Filter & Sort</h2>

                {/* Date Picker */}
                <div>
                    <label className="block mb-1 text-gray-700 font-medium">📅 Filter by Date</label>
                    <DatePicker
                        selected={selectedDate}
                        onChange={(date) => setSelectedDate(date)}
                        className="w-full p-2 border rounded"
                        placeholderText="Select a Date"
                        dateFormat="yyyy-MM-dd"
                    />
                </div>

                {/* Price Sort */}
                <div>
                    <label className="block mb-1 text-gray-700 font-medium">💵 Sort by Price</label>
                    <div className="flex gap-2">
                        <button
                            className={`btn btn-sm ${sortOrder === "asc" ? "bg-green-500 text-white" : "bg-gray-100"}`}
                            onClick={() => setSortOrder("asc")}
                        >
                            Low → High
                        </button>
                        <button
                            className={`btn btn-sm ${sortOrder === "desc" ? "bg-green-500 text-white" : "bg-gray-100"}`}
                            onClick={() => setSortOrder("desc")}
                        >
                            High → Low
                        </button>
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div className="lg:w-3/4 w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.length > 0 ? (
                    products.map((item, i) => (
                        <div key={i} className="bg-white p-4 rounded-xl shadow space-y-2">
                            <img src={item.image} alt={item.name} className="w-full h-40 object-cover rounded" />
                            <h3 className="text-lg font-bold">{item.name}</h3>
                            <p>💵 ৳{item.price}</p>
                            <p>📅 {item.date}</p>
                            <p>🏪 {item.market}</p>
                            <p>👨‍🌾 {item.vendor}</p>
                            <button
                                className="btn btn-sm bg-green-600 text-white mt-2"
                                onClick={() => {
                                    const user = localStorage.getItem("access-token");
                                    if (!user) return window.location.href = "/login";
                                    window.location.href = `/product/${item._id}`;
                                }}
                            >
                                View Details
                            </button>
                        </div>
                    ))
                ) : (
                    <p className="col-span-full text-gray-500 text-center">No products found for this filter.</p>
                )}
            </div>
        </div>
    );
};

export default AllProducts;
