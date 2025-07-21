import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useAxiosSecure from "../Hooks/UseAxiosSecure";
import useAuth from "../Hooks/useAuth";
import { toast, ToastContainer } from "react-toastify";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import useUserRole from "../Hooks/useRole";

const ProductDetails = () => {
    const { id } = useParams();
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    const [product, setProduct] = useState(null);
    const [comment, setComment] = useState("");
    const [rating, setRating] = useState(5);
    const [chartData, setChartData] = useState([]);
    const [reviews, setReviews] = useState([]);
    const { role } = useUserRole();
    const [inWatchlist, setInWatchlist] = useState(false);


    useEffect(() => {
        axiosSecure.get(`/products/${id}`)
            .then(res => {
                setProduct(res.data);
                setChartData(res.data.prices || []);
            })
            .catch(() => toast.error("❌ Failed to load product"));

        // Load reviews
        axiosSecure.get(`/reviews?productId=${id}`)
            .then(res => setReviews(res.data))
            .catch(() => toast.error("❌ Failed to load reviews"));
    }, [id, axiosSecure]);

    useEffect(() => {
        if (user?.email) {
            axiosSecure.get(`/watchlist/check?productId=${id}&userEmail=${user.email}`)
                .then(res => setInWatchlist(res.data.exists))
                .catch(() => { });
        }
    }, [id, user, axiosSecure]);

    const handleBuyNow = async () => {
        if (!user) return toast.error("Please login first");
        if (!product) return;

        const latestPrice = product.prices?.[product.prices.length - 1]?.price || 0;

        const order = {
            productId: product._id,
            itemName: product.itemName,
            image: product.productImage,
            marketName: product.marketName,
            vendorEmail: product.vendorEmail,
            vendorName: product.vendorName,
            userEmail: user.email,
            price: latestPrice,
            status: "unpaid", // for now
            orderedAt: new Date()
        };

        try {
            const res = await axiosSecure.post("/orders", order);
            if (res.data.insertedId) {
                toast.success("✅ Order placed. Proceed to payment chekout your Orders");

                // You can navigate to My Orders page here if you want
            }
        } catch (err) {
            toast.error("❌ Failed to place order", err);
        }
    };

    const handleWatchlistToggle = async () => {
        if (!user) {
            return toast.error("Please login first");
        }

        if (!product) return;

        const latestPriceObj = product.prices?.[product.prices.length - 1] || {};

        const watchlistItem = {
            productId: product._id,
            itemName: product.itemName,
            image: product.productImage,
            marketName: product.marketName,
            vendorEmail: product.vendorEmail,
            vendorName: product.vendorName,
            userEmail: user.email,
            date: product.date,
            price: latestPriceObj.price || 0,
            addedAt: new Date()
        };

        try {
            if (inWatchlist) {
                // Remove from watchlist
                const res = await axiosSecure.delete(`/watchlist?productId=${product._id}&userEmail=${user.email}`);
                if (res.data.deletedCount > 0) {
                    toast.success("Removed from Watchlist");
                    setInWatchlist(false);
                }
            } else {
                // Add full product data to watchlist
                const res = await axiosSecure.post("/watchlist", watchlistItem);
                if (res.data.insertedId || res.data.inserted) {
                    toast.success("Added to Watchlist");
                    setInWatchlist(true);
                } else {
                    toast.error(res.data.message || "Already in Watchlist");
                }
            }
        } catch (error) {
            toast.error("Something went wrong");
            console.error(error);
        }
    };

    const handleReview = () => {
        if (!comment.trim()) {
            toast.error("💬 Comment cannot be empty");
            return;
        }

        const review = {
            productId: product._id,
            userName: user.displayName,
            userEmail: user.email,
            rating,
            comment,
            date: new Date()
        };

        axiosSecure.post("/reviews", review)
            .then(() => {
                toast.success("✅ Review submitted");
                setComment("");
                setRating(5);
                // Reload reviews
                return axiosSecure.get(`/reviews?productId=${id}`);
            })
            .then(res => setReviews(res.data))
            .catch(() => toast.error("❌ Failed to submit review"));
    }

    if (!product) return <div className="p-6">Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white shadow rounded-lg space-y-4">
            <ToastContainer></ToastContainer>
            <h1 className="text-2xl font-bold">{product.itemName}</h1>
            {product.productImage ? (
                <img
                    src={product.productImage}
                    alt={product.itemName}
                    className="w-full h-64 object-contain rounded"
                />
            ) : (
                <div className="w-full h-64 flex items-center justify-center bg-gray-100 rounded">
                    <span className="text-gray-400 text-sm">No Image Available</span>
                </div>
            )}

            <p><strong>🏪 Market:</strong> {product.marketName}</p>
            <p><strong>📅 Date:</strong> {new Date(product.date).toLocaleDateString()}</p>
            <p><strong>👨‍🌾 Vendor:</strong> {product.vendorName} ({product.vendorEmail})</p>

            <div className="border-t pt-4">
                <h3 className="text-lg font-semibold mb-2">🧾 Price History</h3>
                <ul className="text-sm list-disc pl-4">
                    {product.prices?.map((p, i) => (
                        <li key={i}>{p.date} — ৳{p.price}/kg</li>
                    ))}
                </ul>
            </div>

            {/* Add to Watchlist Button */}
            {role === "user" && (
                <button
                    onClick={handleWatchlistToggle}
                    className={`btn btn-sm ${inWatchlist ? "btn-warning" : "btn-outline btn-warning"}`}
                >
                    {inWatchlist ? "⭐ In Watchlist (Click to Remove)" : "⭐ Add to Watchlist"}
                </button>
            )}

            {/* Buy Button */}
            {role === "user" && <button
                className="btn btn-sm btn-primary ml-3"
                onClick={handleBuyNow}
            >
                🛒 Buy Now
            </button>}
            <div className="mt-6">
                <h3 className="text-lg font-bold">🗣️ Reviews & Comments</h3>
                {reviews.length === 0 ? (
                    <p className="text-gray-500 text-sm mt-2">No reviews yet.</p>
                ) : (
                    <ul className="space-y-3 mt-3">
                        {reviews.map((r, idx) => (
                            <li key={idx} className="bg-gray-50 border p-3 rounded shadow-sm">
                                <div className="flex justify-between items-center">
                                    <p className="font-medium">{r.userName} ({r.userEmail})</p>
                                    <span className="text-yellow-500 font-bold">⭐ {r.rating}</span>
                                </div>
                                <p className="text-sm text-gray-600 italic mt-1">"{r.comment}"</p>
                                <p className="text-xs text-gray-400 mt-1">
                                    🗓️ {new Date(r.date).toLocaleDateString()}
                                </p>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Reviews */}
            <div className="mt-6">
                <h3 className="text-lg font-bold">💬 Add Review</h3>
                <input
                    type="number"
                    max={5}
                    min={1}
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="input input-bordered w-24 mt-2 mr-2"
                    placeholder="Rating"
                />
                <input
                    type="text"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="input input-bordered w-full mt-2"
                    placeholder="Write your comment"
                />
                <button onClick={handleReview} className="btn btn-sm btn-success mt-2">
                    Post Review
                </button>
            </div>

            {/* Price Trend Chart */}
            <div className="mt-6">
                <h3 className="text-lg font-bold">📊 Price Trend</h3>
                <LineChart width={600} height={250} data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="price" stroke="#8884d8" strokeWidth={2} />
                </LineChart>
            </div>
        </div>
    );
};

export default ProductDetails;
