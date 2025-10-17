import React from "react";
import { Link } from "react-router-dom";
import { HiArrowNarrowRight, HiArrowRight } from "react-icons/hi";
import { assets } from "../assets/assets";

const MainBanner = () => {
    return (
        <div className="relative w-full pt-15 ">
            {/* Background images */}
            <img
                // "https://i.ibb.co/qFs5wpSL/main-banner-bg.png"
                src={assets.main_banner_bg}
                alt="banner"
                className="w-full hidden md:block object-cover"
            />
            <img
                // "https://i.ibb.co/Rk7VX0NM/main-banner-bg-sm.png"
                src={assets.main_banner_bg_sm}
                alt="banner"
                className="w-full md:hidden object-cover"
            />

            {/* Content overlay */}
            <div className="absolute inset-0 flex flex-col items-center md:items-start justify-end md:justify-center pb-24 md:pb-0 px-6 md:pl-20 lg:pl-32 text-primary drop-shadow-lg">
                <h1
                    className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-center md:text-left max-w-[18rem] md:max-w-[20rem] lg:max-w-[26rem] leading-tight mb-4
          animate-fadeInUp"
                    style={{ animationDuration: "1s", animationFillMode: "forwards" }}
                >
                    দাম জানুন, বাজার বাঁচান — এক ক্লিকে কাঁচাবাজার লাইভ!
                </h1>

                <p
                    className="text-sm md:text-base max-w-[20rem] md:max-w-[24rem] lg:max-w-[28rem] mb-6
          animate-fadeInUp"
                    style={{ animationDelay: "0.3s", animationDuration: "1s", animationFillMode: "forwards" }}
                >
                    আপনার এলাকার প্রতিদিনের সবজি, মাছ, মাংসসহ নিত্যপণ্যের দাম এখন ঘরে বসেই!
                    <br /> Live বাজার আপডেট, প্রাইস কম্পারিজন, আর অর্ডার করার সুবিধা — সব এক
                    প্ল্যাটফর্মে।
                </p>

                <div
                    className="flex items-center gap-4 font-semibold"
                    style={{ animationDelay: "0.6s", animationDuration: "1s", animationFillMode: "forwards" }}
                >
                    <Link
                        to="/products"
                        className="group flex items-center gap-2 px-8 md:px-10 py-3 bg-primary hover:bg-primary-dull transition rounded text-white cursor-pointer"
                    >
                        Shop Now
                        {/* White arrow icon for small screens */}
                        <HiArrowNarrowRight
                            className="md:hidden w-5 h-5 transition-transform group-focus:translate-x-1"
                            aria-hidden="true"
                        />
                    </Link>

                    <Link
                        to="/products"
                        className="group hidden md:flex items-center gap-2 px-10 py-3 cursor-pointer text-black bg-white rounded hover:bg-gray-100 transition"
                    >
                        Explore Deals
                        {/* Black arrow icon for medium and above screens */}
                        <HiArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                </div>
            </div>

            {/* Animation styles */}
            <style>
                {`
          @keyframes fadeInUp {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fadeInUp {
            animation-name: fadeInUp;
          }
        `}
            </style>
        </div>
    );
};

export default MainBanner;
