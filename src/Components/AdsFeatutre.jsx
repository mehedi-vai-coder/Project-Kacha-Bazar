import React, { useEffect, useState } from "react";
import useAxiosSecure from "../Hooks/UseAxiosSecure";

const AdsFeature = () => {
    const [ads, setAds] = useState([]);
    const axiosSecure = useAxiosSecure();

    useEffect(() => {
        const fetchApprovedAds = async () => {
            try {
                const res = await axiosSecure.get("/advertisements");
                const approvedAds = res.data.filter(ad => ad.status === "approved");
                setAds(approvedAds);
            } catch (error) {
                console.error("Failed to fetch ads:", error);
            }
        };

        fetchApprovedAds();
    }, [axiosSecure]);

    if (!ads.length) {
        return null; // no ads, no UI
    }

    return (
        <div className="my-10 max-w-7xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-primary">🔥 Featured Advertisements</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {ads.map(ad => (
                    <div key={ad._id} className="bg-white rounded-xl shadow-md overflow-hidden transition hover:shadow-lg">
                        <img src={ad.imageUrl} alt={ad.title} className="w-full h-48 object-cover" />
                        <div className="p-4">
                            <h3 className="font-semibold text-lg">{ad.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">{ad.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdsFeature;
