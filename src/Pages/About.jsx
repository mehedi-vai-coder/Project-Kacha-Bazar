import React from "react";
import { motion } from "framer-motion";

const About = () => {
    return (
        <section className="bg-white dark:bg-gray-950 py-16 px-6 md:px-10">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:mt-20 mt-20">

                {/* Left: Image */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full"
                >
                    <img
                        src="https://cdn.prod.website-files.com/610bede8715eba650a9f7a4d/615327829b5e400e08d8c1a9_Angle%20View%20Local%20Market%20Bryson%20City.jpeg" // 📌 Replace with your image path
                        alt="About Illustration"
                        className="rounded-2xl shadow-xl"
                    />
                </motion.div>

                {/* Right: Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-6"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">
                        About Our Project
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                        Welcome to <span className="font-semibold text-indigo-600 dark:text-indigo-400">Kacha Bazar</span> – your daily local market price tracker.
                        We built this app to make fresh market pricing transparent, real-time, and user-friendly for both vendors and buyers. Our goal is to empower local markets with modern technology.
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                        From role-based dashboards to live price tracking, we make sure your market experience is simple and smart. Whether you're a vendor, a customer, or an admin — you’ll find all the features built just for your needs.
                    </p>
                    <div>
                        <a
                            href="/contact"
                            className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition"
                        >
                            Contact Us
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
