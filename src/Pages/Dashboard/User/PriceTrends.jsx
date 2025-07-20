import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import useAuth from "../../../Hooks/useAuth";
import useAxiosSecure from "../../../Hooks/UseAxiosSecure";

const PriceTrends = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const [trackedItems, setTrackedItems] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);

    useEffect(() => {
        if (user?.email) {
            axiosSecure.get(`/orders?email=${user.email}`).then((res) => {
                const items = res.data?.map((order) => ({
                    _id: order._id,
                    name: order.itemName,
                    market: order.marketName,
                    vendor: order.vendorName || "Unknown",
                    image: order.image,
                    priceHistory: order.priceHistory || [],
                }));
                setTrackedItems(items);
                if (items.length) setSelectedItem(items[0]); // default first
            });
        }
    }, [user, axiosSecure]);

    const handleSelect = (item) => setSelectedItem(item);

    const formattedData = selectedItem?.priceHistory?.map((entry) => ({
        date: new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        price: parseFloat(entry.price),
    })) || [];

    const getTrend = () => {
        if (formattedData.length < 2) return null;
        const oldPrice = formattedData[0]?.price;
        const newPrice = formattedData[formattedData.length - 1]?.price;
        const change = (((newPrice - oldPrice) / oldPrice) * 100).toFixed(1);
        return {
            percent: change,
            type: change > 0 ? "positive" : "negative",
        };
    };

    const trend = getTrend();

    return (
        <div className="p-6 bg-white rounded-xl shadow-md grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Left - Tracked Items */}
            <div className="md:col-span-1 border-r pr-4">
                <h2 className="text-lg font-semibold mb-3">Tracked Items</h2>
                <ul className="space-y-2">
                    {trackedItems.map((item) => (
                        <li
                            key={item._id}
                            onClick={() => handleSelect(item)}
                            className={`cursor-pointer px-3 py-2 rounded-lg flex items-center gap-2 ${selectedItem?._id === item._id ? "bg-orange-100 font-semibold" : "hover:bg-gray-100"
                                }`}
                        >
                            <img src={item.image} alt={item.name} className="w-6 h-6 rounded-full" />
                            {item.name}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Right - Price Chart */}
            <div className="md:col-span-3">
                {selectedItem ? (
                    <div>
                        <h2 className="text-2xl font-bold flex items-center gap-2 mb-2">
                            <img src={selectedItem.image} className="w-6 h-6 rounded-full" />
                            {selectedItem.name}
                        </h2>
                        <p className="text-sm text-gray-600 mb-1">{selectedItem.market}</p>
                        <p className="text-sm text-gray-600 mb-4">Vendor: {selectedItem.vendor}</p>

                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={formattedData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="date" />
                                <YAxis domain={['auto', 'auto']} />
                                <Tooltip formatter={(value) => [`৳${value}`, "Price"]} />
                                <Line type="monotone" dataKey="price" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>

                        {trend && (
                            <p className="mt-3 text-sm">
                                Trend:{" "}
                                <span className={trend.type === "positive" ? "text-green-600" : "text-red-500"}>
                                    {trend.percent > 0 ? "+" : ""}
                                    {trend.percent}% last {formattedData.length} days
                                </span>
                            </p>
                        )}
                    </div>
                ) : (
                    <p className="text-gray-500">Select an item to view price trends.</p>
                )}
            </div>
        </div>
    );
};

export default PriceTrends;
