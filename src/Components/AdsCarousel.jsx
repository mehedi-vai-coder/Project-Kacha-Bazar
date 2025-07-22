import React, { useEffect, useState } from "react";
import useAxiosSecure from "../Hooks/UseAxiosSecure";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

const AdsCarousel = () => {
    const [ads, setAds] = useState([]);
    const axiosSecure = useAxiosSecure();

    useEffect(() => {
        const fetchAds = async () => {
            try {
                const res = await axiosSecure.get("/advertisements");
                const approvedAds = res.data.filter(ad => ad.status === "approved");
                setAds(approvedAds);
            } catch (error) {
                console.error("Error fetching ads:", error);
            }
        };

        fetchAds();
    }, [axiosSecure]);

    return (
        <div className="max-w-7xl mx-auto mt-8">
            <Carousel
                autoPlay
                infiniteLoop
                showThumbs={false}
                showStatus={false}
                showArrows
                interval={2000}
                stopOnHover
                className="rounded-xl shadow-md overflow-hidden"
            >
                {ads.map(ad => (
                    <div key={ad._id}>
                        <img
                            src={ad.imageUrl}
                            alt={ad.title}
                            className="h-[300px] object-cover w-full"
                        />
                    </div>
                ))}
            </Carousel>
        </div>
    );
};

export default AdsCarousel;
