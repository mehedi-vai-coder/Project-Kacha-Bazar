import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import logo from "../assets/logo.png"


const Footer = () => {
    return (
        <footer className="bg-white border-t text-gray-700 ">
            <div className=" mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 lg:gap-20  lg:ml-70 ">
                {/* Logo + Description */}
                <div >
                    <div className="flex items-center gap-2 mb-3">
                        <img src={logo} alt="Logo" className="h-8 w-8" />
                        <h1 className="font-bold text-xl">Local Market</h1>
                    </div>
                    <p className="text-sm text-justify">
                        কাঁচাবাজার - বাংলাদেশের প্রথম ডিজিটাল বাজারদর ট্র্যাকার। প্রতিদিনের টাটকা পণ্যের সঠিক মূল্য, ভরসাযোগ্য ভেন্ডর, আর স্মার্ট অর্ডার সুবিধা এখন এক ক্লিকেই। বাজার করুন সহজে, বাঁচান সময় ও টাকা।
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="font-semibold text-md mb-2">Quick Links</h3>
                    <ul className="space-y-1 text-sm">
                        <li><a href="/">Home</a></li>
                        <li><a href="/">Best Sellers</a></li>
                        <li><a href="/">Offers & Deals</a></li>
                        <li><a href="/">Contact Us</a></li>
                        <li><a href="/">FAQs</a></li>
                    </ul>
                </div>

                {/* Need Help */}
                <div>
                    <h3 className="font-semibold text-md mb-2">Need help?</h3>
                    <ul className="space-y-1 text-sm">
                        <li><a href="/">Delivery Information</a></li>
                        <li><a href="/">Return & Refund Policy</a></li>
                        <li><a href="/">Payment Methods</a></li>
                        <li><a href="/">Track your Order</a></li>
                        <li><a href="/">Contact Us</a></li>
                    </ul>
                </div>

                {/* Follow Us */}
                <div>
                    <h3 className="font-semibold text-md mb-2">Follow Us</h3>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <a
                                href="https://www.instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-pink-500 transition"
                            >
                                <FaInstagram /> Instagram
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://x.com/MDMehedi2027"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-blue-500 transition"
                            >
                                <FaTwitter /> Twitter
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://www.facebook.com/TanimVaiya"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-blue-700 transition"
                            >
                                <FaFacebook /> Facebook
                            </a>
                        </li>
                        <li>
                            <a
                                href="http://youtube.com/@DebugEnglish2.0"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-red-600 transition"
                            >
                                <FaYoutube /> YouTube
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://www.linkedin.com/in/md-mehedi-hasan-61a3a81a3/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-sky-600 transition"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.6v2.3h.05c.5-.95 1.75-2.3 3.6-2.3 3.85 0 4.55 2.5 4.55 5.7V24h-4v-8.2c0-2-.05-4.55-2.75-4.55-2.75 0-3.17 2.15-3.17 4.4V24h-4V8z" />
                                </svg>
                                LinkedIn
                            </a>
                        </li>
                    </ul>
                </div>

            </div>

            <div className="border-t text-center text-sm py-4 text-gray-500">
                Copyright 2025 © Mehedi Hasan All Right Reserved.
            </div>
        </footer>
    );
};

export default Footer;
